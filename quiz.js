// ======================================
// CODEQUIZ - FINAL QUIZ JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // ---------- USER LOGIN CHECK ----------

    const currentUser = JSON.parse(
        localStorage.getItem("codequiz_currentUser") || "null"
    );

    if (!currentUser || !currentUser.email) {
        window.location.href = "login.html";
        return;
    }

    // ---------- GET QUIZ DETAILS ----------

    const params = new URLSearchParams(window.location.search);

    const category = params.get("category");
    const difficulty = params.get("difficulty");

    if (!category || !difficulty) {
        alert("Please select a quiz first.");
        window.location.href = "dashboard.html";
        return;
    }

    // ---------- GET QUESTION BANK ----------

    if (
        !window.questionBank ||
        !window.questionBank[category] ||
        !window.questionBank[category][difficulty]
    ) {
        alert("Questions not found. Please check questions.js.");
        window.location.href = "dashboard.html";
        return;
    }

    const allQuestions = window.questionBank[category][difficulty];

    // ---------- HTML ELEMENTS ----------

    const questionText = document.getElementById("questionText");
    const optionsContainer = document.getElementById("optionsContainer");

    const timerElement = document.getElementById("timer");
    const questionNumber = document.getElementById("questionNumber");
    const progressBar = document.getElementById("progressBar");

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const submitBtn = document.getElementById("submitBtn");

    if (
        !questionText ||
        !optionsContainer ||
        !timerElement ||
        !prevBtn ||
        !nextBtn ||
        !submitBtn
    ) {
        alert("Quiz page elements are missing. Please check quiz.html.");
        return;
    }

    // ---------- QUIZ SETTINGS ----------

    const TOTAL_QUESTIONS = 20;
    const TOTAL_TIME = 15 * 60;

    if (allQuestions.length < TOTAL_QUESTIONS) {
        alert("Not enough questions available for this quiz.");
        window.location.href = "dashboard.html";
        return;
    }

    let timeLeft = TOTAL_TIME;
    let currentQuestionIndex = 0;
    let timerInterval = null;
    let submitted = false;

    let selectedQuestions = [];
    let userAnswers = {};

    // ---------- SHUFFLE QUESTIONS ----------

    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }

    // ---------- SELECT RANDOM QUESTIONS ----------

    // Every attempt selects 20 random questions.
    // Previous attempts do not block the user.

    selectedQuestions = shuffleArray(allQuestions)
        .slice(0, TOTAL_QUESTIONS);

    // ---------- QUESTION DATA HELPERS ----------

    function getQuestionText(question) {

        return (
            question.question ??
            question.questionText ??
            question.text ??
            question.title ??
            "Question not available"
        );
    }

    function getOptions(question) {

        return (
            question.options ??
            question.answers ??
            question.choices ??
            []
        );
    }

    function getCorrectAnswer(question) {

        return (
            question.correctAnswer ??
            question.answer ??
            question.correct ??
            question.correctOption
        );
    }

    function getExplanation(question) {

        return (
            question.explanation ??
            question.solution ??
            "No explanation available."
        );
    }

    // ---------- CHECK CORRECT ANSWER ----------

    function isCorrect(question, selectedIndex) {

        const correctAnswer = getCorrectAnswer(question);
        const options = getOptions(question);

        // Answer stored as option index: 0, 1, 2, 3
        if (typeof correctAnswer === "number") {
            return selectedIndex === correctAnswer;
        }

        // Answer stored as option text or A/B/C/D
        if (typeof correctAnswer === "string") {

            const correctText = correctAnswer.trim().toLowerCase();

            const selectedText = String(
                options[selectedIndex]
            ).trim().toLowerCase();

            if (correctText === selectedText) {
                return true;
            }

            const letterIndex = ["A", "B", "C", "D"]
                .indexOf(correctAnswer.trim().toUpperCase());

            if (
                letterIndex !== -1 &&
                options[letterIndex] !== undefined
            ) {
                return selectedIndex === letterIndex;
            }
        }

        return false;
    }

    // ---------- DISPLAY QUESTION ----------

    function displayQuestion() {

        const question = selectedQuestions[currentQuestionIndex];

        questionText.textContent = getQuestionText(question);

        if (questionNumber) {
            questionNumber.textContent =
                "Question " + (currentQuestionIndex + 1) +
                " / " + TOTAL_QUESTIONS;
        }

        if (progressBar) {
            progressBar.style.width =
                ((currentQuestionIndex + 1) / TOTAL_QUESTIONS * 100) + "%";
        }

        optionsContainer.innerHTML = "";

        const options = getOptions(question);

        options.forEach(function (option, index) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "option-btn";
            button.textContent = option;

            if (userAnswers[currentQuestionIndex] === index) {
                button.classList.add("selected");
            }

            button.addEventListener("click", function () {

                userAnswers[currentQuestionIndex] = index;

                displayQuestion();
            });

            optionsContainer.appendChild(button);

        });

        prevBtn.disabled = currentQuestionIndex === 0;

        nextBtn.disabled =
            currentQuestionIndex === TOTAL_QUESTIONS - 1;

        submitBtn.style.display =
            currentQuestionIndex === TOTAL_QUESTIONS - 1
                ? "inline-block"
                : "none";
    }

    // ---------- NEXT BUTTON ----------

    nextBtn.addEventListener("click", function () {

        if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {

            currentQuestionIndex++;

            displayQuestion();
        }

    });

    // ---------- PREVIOUS BUTTON ----------

    prevBtn.addEventListener("click", function () {

        if (currentQuestionIndex > 0) {

            currentQuestionIndex--;

            displayQuestion();
        }

    });

    // ---------- TIMER ----------

    function startTimer() {

        updateTimer();

        timerInterval = setInterval(function () {

            timeLeft--;

            updateTimer();

            if (timeLeft <= 0) {

                clearInterval(timerInterval);

                alert("Time is over! Your quiz is being submitted.");

                submitQuiz(true);
            }

        }, 1000);
    }

    function updateTimer() {

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        timerElement.textContent =
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");

        if (timeLeft <= 60) {
            timerElement.classList.add("warning");
        }
    }

    // ---------- SUBMIT BUTTON ----------

    submitBtn.addEventListener("click", function () {

        const unanswered = TOTAL_QUESTIONS -
            Object.keys(userAnswers).length;

        if (unanswered > 0) {

            const confirmSubmit = confirm(
                "You have " + unanswered +
                " unanswered questions. Do you want to submit?"
            );

            if (!confirmSubmit) {
                return;
            }

        } else {

            if (!confirm("Are you sure you want to submit the quiz?")) {
                return;
            }
        }

        submitQuiz(false);
    });

    // ---------- CALCULATE RESULT ----------

    function submitQuiz(autoSubmitted) {

        if (submitted) return;

        submitted = true;

        clearInterval(timerInterval);

        let correct = 0;
        let wrong = 0;
        let unanswered = 0;

        const answerReview = [];

        selectedQuestions.forEach(function (question, index) {

            const selectedIndex = userAnswers[index];

            const options = getOptions(question);

            const selectedAnswer =
                selectedIndex !== undefined
                    ? options[selectedIndex]
                    : "Not Answered";

            const correctAnswer = getCorrectAnswer(question);

            let correctOption = correctAnswer;

            if (typeof correctAnswer === "number") {
                correctOption = options[correctAnswer];
            } else if (
                typeof correctAnswer === "string" &&
                ["A", "B", "C", "D"].includes(
                    correctAnswer.trim().toUpperCase()
                )
            ) {
                const answerIndex = ["A", "B", "C", "D"]
                    .indexOf(correctAnswer.trim().toUpperCase());

                correctOption = options[answerIndex];
            }

            const result =
                selectedIndex !== undefined &&
                isCorrect(question, selectedIndex);

            if (selectedIndex === undefined) {

                unanswered++;

            } else if (result) {

                correct++;

            } else {

                wrong++;
            }

            answerReview.push({

                question: getQuestionText(question),

                selectedAnswer: selectedAnswer,

                correctAnswer: correctOption,

                isCorrect: result,

                explanation: getExplanation(question)

            });

        });

        // ---------- SCORE ----------

        const score = correct;

        const percentage = Math.round(
            (correct / TOTAL_QUESTIONS) * 100
        );

        // ---------- RESULT OBJECT ----------

        const resultData = {

            category: category,

            difficulty: difficulty,

            score: score,

            correct: correct,

            wrong: wrong,

            unanswered: unanswered,

            percentage: percentage,

            totalQuestions: TOTAL_QUESTIONS,

            date: new Date().toISOString(),

            autoSubmitted: autoSubmitted,

            answers: answerReview

        };

        // ---------- SAVE LAST RESULT ----------

        localStorage.setItem(
            "codequiz_lastResult",
            JSON.stringify(resultData)
        );

        // ---------- SAVE QUIZ HISTORY ----------

        const historyKey =
            "codequiz_history_" +
            encodeURIComponent(currentUser.email);

        const history = JSON.parse(
            localStorage.getItem(historyKey) || "[]"
        );

        history.push(resultData);

        localStorage.setItem(
            historyKey,
            JSON.stringify(history)
        );

        // ---------- OPEN RESULT PAGE ----------

        window.location.href = "result.html";
    }

    // ---------- START QUIZ ----------

    displayQuestion();

    startTimer();

});