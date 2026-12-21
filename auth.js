// ==========================================
// CODEQUIZ - AUTHENTICATION SYSTEM
// Registration, Login, Logout and Session
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // LOCAL STORAGE KEYS
    // ======================================

    const USERS_KEY = "codequiz_users";
    const CURRENT_USER_KEY = "codequiz_currentUser";


    // ======================================
    // GET REGISTERED USERS
    // ======================================

    function getUsers() {

        try {
            return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
        } catch (error) {
            return [];
        }

    }


    // ======================================
    // SAVE REGISTERED USERS
    // ======================================

    function saveUsers(users) {

        localStorage.setItem(
            USERS_KEY,
            JSON.stringify(users)
        );

    }


    // ======================================
    // GET CURRENT USER
    // ======================================

    function getCurrentUser() {

        try {
            return JSON.parse(
                localStorage.getItem(CURRENT_USER_KEY)
            );
        } catch (error) {
            return null;
        }

    }


    // ======================================
    // LOGOUT FUNCTION
    // ======================================

    function logout() {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) {
            return;
        }

        localStorage.removeItem(CURRENT_USER_KEY);

        window.location.href = "login.html";

    }


    // ======================================
    // LOGOUT BUTTON
    // ======================================

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", logout);

    }


    // ======================================
    // REGISTER PAGE
    // ======================================

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value
                .trim()
                .toLowerCase();

            const password = document.getElementById("password").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;


            // VALIDATION

            if (!name || !email || !password || !confirmPassword) {

                alert("Please fill all fields.");

                return;
            }


            if (password.length < 6) {

                alert("Password must contain at least 6 characters.");

                return;
            }


            if (password !== confirmPassword) {

                alert("Passwords do not match.");

                return;
            }


            // CHECK EXISTING USER

            const users = getUsers();

            const existingUser = users.find(function (user) {

                return user.email === email;

            });


            if (existingUser) {

                alert("This email is already registered. Please login.");

                return;
            }


            // CREATE NEW USER

            const newUser = {

                id: Date.now(),

                name: name,

                email: email,

                password: password,

                createdAt: new Date().toLocaleString()

            };


            users.push(newUser);

            saveUsers(users);


            alert("Registration successful! Please login.");

            window.location.href = "login.html";

        });

    }


    // ======================================
    // LOGIN PAGE
    // ======================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("email").value
                .trim()
                .toLowerCase();

            const password = document.getElementById("password").value;


            if (!email || !password) {

                alert("Please enter email and password.");

                return;
            }


            // FIND USER

            const users = getUsers();

            const loggedInUser = users.find(function (user) {

                return (
                    user.email === email &&
                    user.password === password
                );

            });


            if (!loggedInUser) {

                alert("Invalid email or password.");

                return;
            }


            // SAVE CURRENT USER

            const currentUser = {

                id: loggedInUser.id,

                name: loggedInUser.name,

                email: loggedInUser.email

            };


            localStorage.setItem(
                CURRENT_USER_KEY,
                JSON.stringify(currentUser)
            );


            alert("Login successful! Welcome to CodeQuiz.");

            window.location.href = "dashboard.html";

        });

    }


    // ======================================
    // DASHBOARD USER NAME
    // ======================================

    const userName = document.getElementById("userName");

    if (userName) {

        const currentUser = getCurrentUser();

        if (!currentUser) {

            window.location.href = "login.html";

            return;
        }

        userName.textContent = currentUser.name;

    }


    // ======================================
    // PROTECT DASHBOARD
    // ======================================

    const isDashboard =
        window.location.pathname.endsWith("dashboard.html");

    if (isDashboard && !getCurrentUser()) {

        window.location.href = "login.html";

        return;
    }


    // ======================================
    // PROTECT QUIZ PAGE
    // ======================================

    const isQuiz =
        window.location.pathname.endsWith("quiz.html");

    if (isQuiz && !getCurrentUser()) {

        window.location.href = "login.html";

        return;
    }


    // ======================================
    // PROTECT RESULT PAGE
    // ======================================

    const isResult =
        window.location.pathname.endsWith("result.html");

    if (isResult && !getCurrentUser()) {

        window.location.href = "login.html";

        return;
    }

});