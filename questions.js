// ============================================
// CODEQUIZ - COMPLETE QUESTION BANK
// PART 1: JAVA AND PYTHON
// ============================================

window.questionBank = {

    // ========================================
    // JAVA - EASY (20 QUESTIONS)
    // ========================================

    Java: {

        Easy: [

            {
                id: "java_e1",
                question: "Who developed Java?",
                options: ["Dennis Ritchie", "James Gosling", "Guido van Rossum", "Bjarne Stroustrup"],
                answer: 1,
                explanation: "James Gosling developed Java."
            },
            {
                id: "java_e2",
                question: "Which keyword is used to create a class?",
                options: ["function", "define", "class", "struct"],
                answer: 2,
                explanation: "The class keyword declares a class."
            },
            {
                id: "java_e3",
                question: "Which method is the entry point of Java?",
                options: ["start()", "main()", "run()", "init()"],
                answer: 1,
                explanation: "The main method is the entry point."
            },
            {
                id: "java_e4",
                question: "Which data type stores true or false?",
                options: ["int", "char", "boolean", "float"],
                answer: 2,
                explanation: "Boolean stores true or false."
            },
            {
                id: "java_e5",
                question: "Which symbol terminates a Java statement?",
                options: [".", ":", ";", ","],
                answer: 2,
                explanation: "A semicolon terminates most Java statements."
            },
            {
                id: "java_e6",
                question: "Which keyword creates an object?",
                options: ["new", "this", "static", "void"],
                answer: 0,
                explanation: "The new keyword creates an object."
            },
            {
                id: "java_e7",
                question: "Which is not a primitive data type?",
                options: ["int", "boolean", "String", "char"],
                answer: 2,
                explanation: "String is a class, not a primitive type."
            },
            {
                id: "java_e8",
                question: "Which operator performs addition?",
                options: ["-", "*", "+", "/"],
                answer: 2,
                explanation: "The plus operator performs addition."
            },
            {
                id: "java_e9",
                question: "Which keyword is used for inheritance?",
                options: ["implements", "extends", "inherits", "super"],
                answer: 1,
                explanation: "The extends keyword is used for class inheritance."
            },
            {
                id: "java_e10",
                question: "Scanner class belongs to which package?",
                options: ["java.io", "java.util", "java.lang", "java.net"],
                answer: 1,
                explanation: "Scanner belongs to java.util."
            },
            {
                id: "java_e11",
                question: "Which loop executes at least once?",
                options: ["for", "while", "do-while", "foreach"],
                answer: 2,
                explanation: "The do-while loop executes before checking its condition."
            },
            {
                id: "java_e12",
                question: "Default value of an int instance variable?",
                options: ["1", "0", "null", "-1"],
                answer: 1,
                explanation: "The default value of an int instance variable is zero."
            },
            {
                id: "java_e13",
                question: "Which keyword prevents class inheritance?",
                options: ["static", "private", "final", "abstract"],
                answer: 2,
                explanation: "A final class cannot be extended."
            },
            {
                id: "java_e14",
                question: "Which method prints output?",
                options: ["System.out.println()", "print.system()", "Console.write()", "echo()"],
                answer: 0,
                explanation: "System.out.println() prints output."
            },
            {
                id: "java_e15",
                question: "Which access modifier gives the widest visibility?",
                options: ["private", "protected", "public", "default"],
                answer: 2,
                explanation: "Public members can be accessed from anywhere."
            },
            {
                id: "java_e16",
                question: "Which keyword refers to the current object?",
                options: ["super", "this", "self", "current"],
                answer: 1,
                explanation: "This refers to the current object."
            },
            {
                id: "java_e17",
                question: "What is the Java source file extension?",
                options: [".class", ".java", ".js", ".jar"],
                answer: 1,
                explanation: "Java source files use the .java extension."
            },
            {
                id: "java_e18",
                question: "Which keyword makes a variable non-reassignable?",
                options: ["const", "fixed", "final", "static"],
                answer: 2,
                explanation: "Final prevents reassignment of a variable."
            },
            {
                id: "java_e19",
                question: "Which is a valid single-line comment?",
                options: ["<!-- comment -->", "// comment", "# comment", "** comment"],
                answer: 1,
                explanation: "Double slash starts a single-line Java comment."
            },
            {
                id: "java_e20",
                question: "Which component executes Java bytecode?",
                options: ["JVM", "JDK", "Compiler", "Editor"],
                answer: 0,
                explanation: "JVM executes Java bytecode."
            }

        ],

        // ========================================
        // JAVA - MEDIUM (20 QUESTIONS)
        // ========================================

        Medium: [

            {
                id: "java_m1",
                question: "Which concept allows many forms of an object?",
                options: ["Encapsulation", "Polymorphism", "Compilation", "Iteration"],
                answer: 1,
                explanation: "Polymorphism allows one interface to have different implementations."
            },
            {
                id: "java_m2",
                question: "Which collection does not allow duplicates?",
                options: ["ArrayList", "LinkedList", "HashSet", "Vector"],
                answer: 2,
                explanation: "HashSet stores unique elements."
            },
            {
                id: "java_m3",
                question: "Which is a checked exception?",
                options: ["ArithmeticException", "NullPointerException", "IOException", "ArrayIndexOutOfBoundsException"],
                answer: 2,
                explanation: "IOException is a checked exception."
            },
            {
                id: "java_m4",
                question: "What is method overloading?",
                options: ["Same name with different parameters", "Same method in different packages", "Changing a variable", "Creating an object"],
                answer: 0,
                explanation: "Overloading uses the same method name with different parameter lists."
            },
            {
                id: "java_m5",
                question: "Which keyword implements an interface?",
                options: ["extends", "implements", "interface", "super"],
                answer: 1,
                explanation: "A class uses implements to implement an interface."
            },
            {
                id: "java_m6",
                question: "Which is the superclass of all Java classes?",
                options: ["System", "Object", "Class", "Main"],
                answer: 1,
                explanation: "Object is the root superclass."
            },
            {
                id: "java_m7",
                question: "Which collection maintains insertion order and allows duplicates?",
                options: ["HashSet", "TreeSet", "ArrayList", "HashMap"],
                answer: 2,
                explanation: "ArrayList maintains insertion order and permits duplicates."
            },
            {
                id: "java_m8",
                question: "What is the full form of JVM?",
                options: ["Java Variable Method", "Java Virtual Machine", "Java Verified Mode", "Joint Virtual Memory"],
                answer: 1,
                explanation: "JVM means Java Virtual Machine."
            },
            {
                id: "java_m9",
                question: "Which block is generally used for cleanup?",
                options: ["try", "catch", "finally", "throw"],
                answer: 2,
                explanation: "The finally block is commonly used for cleanup."
            },
            {
                id: "java_m10",
                question: "Which keyword calls the parent constructor?",
                options: ["this", "super", "parent", "base"],
                answer: 1,
                explanation: "Super can call a parent class constructor."
            },
            {
                id: "java_m11",
                question: "Which method compares String contents?",
                options: ["==", "compare", "equals()", "same()"],
                answer: 2,
                explanation: "equals() compares String contents."
            },
            {
                id: "java_m12",
                question: "Which interface is commonly used to define a thread task?",
                options: ["Runnable", "Serializable", "Comparable", "Cloneable"],
                answer: 0,
                explanation: "Runnable defines a task that a thread can execute."
            },
            {
                id: "java_m13",
                question: "Which keyword makes a member belong to the class?",
                options: ["final", "static", "private", "abstract"],
                answer: 1,
                explanation: "Static members belong to the class."
            },
            {
                id: "java_m14",
                question: "Which class is used for mutable strings?",
                options: ["String", "StringBuilder", "Character", "Text"],
                answer: 1,
                explanation: "StringBuilder allows modification of its contents."
            },
            {
                id: "java_m15",
                question: "What is the purpose of a constructor?",
                options: ["Destroy an object", "Initialize an object", "Import a package", "Handle exceptions"],
                answer: 1,
                explanation: "A constructor initializes a newly created object."
            },
            {
                id: "java_m16",
                question: "Which keyword explicitly throws an exception?",
                options: ["throws", "throw", "catch", "try"],
                answer: 1,
                explanation: "The throw keyword explicitly throws an exception."
            },
            {
                id: "java_m17",
                question: "Which map permits one null key?",
                options: ["TreeMap", "HashMap", "Hashtable", "ConcurrentHashMap"],
                answer: 1,
                explanation: "HashMap permits one null key."
            },
            {
                id: "java_m18",
                question: "What is encapsulation?",
                options: ["Combining data and methods in a unit", "Executing multiple threads", "Converting code to bytecode", "Repeating a loop"],
                answer: 0,
                explanation: "Encapsulation bundles data and methods and controls access."
            },
            {
                id: "java_m19",
                question: "Which keyword declares an abstract class?",
                options: ["virtual", "abstract", "interface", "final"],
                answer: 1,
                explanation: "The abstract keyword declares an abstract class."
            },
            {
                id: "java_m20",
                question: "Which statement exits a loop immediately?",
                options: ["continue", "skip", "break", "return only"],
                answer: 2,
                explanation: "Break terminates the nearest enclosing loop."
            }

        ],

        // ========================================
        // JAVA - HARD (20 QUESTIONS)
        // ========================================

        Hard: [

            {
                id: "java_h1",
                question: "Which principle gives a class one primary responsibility?",
                options: ["Open-Closed Principle", "Single Responsibility Principle", "Liskov Substitution Principle", "Dependency Inversion Principle"],
                answer: 1,
                explanation: "Single Responsibility Principle gives a class one primary responsibility."
            },
            {
                id: "java_h2",
                question: "What is the result of 7 / 2 using integer operands?",
                options: ["3.5", "3", "4", "2"],
                answer: 1,
                explanation: "Integer division discards the fractional part."
            },
            {
                id: "java_h3",
                question: "Which keyword prevents method overriding?",
                options: ["static only", "final", "protected", "native"],
                answer: 1,
                explanation: "A final method cannot be overridden."
            },
            {
                id: "java_h4",
                question: "Which collection stores key-value pairs?",
                options: ["ArrayList", "HashSet", "HashMap", "LinkedList"],
                answer: 2,
                explanation: "HashMap stores key-value mappings."
            },
            {
                id: "java_h5",
                question: "Average lookup complexity of HashMap?",
                options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
                answer: 2,
                explanation: "HashMap lookup is typically O(1) on average."
            },
            {
                id: "java_h6",
                question: "Where are objects generally allocated?",
                options: ["Stack", "Heap", "Program counter", "Method parameter list"],
                answer: 1,
                explanation: "Objects are generally allocated in heap memory."
            },
            {
                id: "java_h7",
                question: "Which feature lets a subclass redefine an inherited method?",
                options: ["Overloading", "Overriding", "Casting", "Autoboxing"],
                answer: 1,
                explanation: "Method overriding lets a subclass provide its implementation."
            },
            {
                id: "java_h8",
                question: "Which feature can modern Java interfaces contain?",
                options: ["Only fields", "Default methods", "Constructors", "Instance state"],
                answer: 1,
                explanation: "Modern interfaces can contain default methods."
            },
            {
                id: "java_h9",
                question: "Calling an instance method through null causes which exception?",
                options: ["IOException", "NullPointerException", "ClassNotFoundException", "NumberFormatException"],
                answer: 1,
                explanation: "A null reference used for an instance call causes NullPointerException."
            },
            {
                id: "java_h10",
                question: "Which mechanism reclaims unreachable object memory?",
                options: ["Serialization", "Garbage collection", "Compilation", "Inheritance"],
                answer: 1,
                explanation: "Garbage collection reclaims memory used by unreachable objects."
            },
            {
                id: "java_h11",
                question: "What does synchronized help control?",
                options: ["Class inheritance", "Thread access to shared resources", "String conversion", "Package imports"],
                answer: 1,
                explanation: "Synchronization coordinates access to shared resources."
            },
            {
                id: "java_h12",
                question: "Which is an unchecked exception?",
                options: ["SQLException", "IOException", "IllegalArgumentException", "ClassNotFoundException"],
                answer: 2,
                explanation: "IllegalArgumentException is an unchecked runtime exception."
            },
            {
                id: "java_h13",
                question: "What is autoboxing?",
                options: ["Wrapper-to-primitive conversion", "Primitive-to-wrapper conversion", "Class-to-interface conversion", "Object deletion"],
                answer: 1,
                explanation: "Autoboxing converts a primitive value to its wrapper type."
            },
            {
                id: "java_h14",
                question: "Which interface defines natural ordering?",
                options: ["Runnable", "Comparable", "Serializable", "AutoCloseable"],
                answer: 1,
                explanation: "Comparable defines compareTo() for natural ordering."
            },
            {
                id: "java_h15",
                question: "What are Java records primarily designed to model?",
                options: ["Data-carrier objects", "Operating systems", "Threads only", "Database servers"],
                answer: 0,
                explanation: "Records provide concise data-carrier classes."
            },
            {
                id: "java_h16",
                question: "Which method starts a new thread?",
                options: ["run()", "execute()", "start()", "begin()"],
                answer: 2,
                explanation: "start() starts a new thread of execution."
            },
            {
                id: "java_h17",
                question: "What does transient indicate?",
                options: ["Skip field in default serialization", "Field is constant", "Method is synchronized", "Class cannot be extended"],
                answer: 0,
                explanation: "Transient fields are excluded from default serialization."
            },
            {
                id: "java_h18",
                question: "Which legacy collection is synchronized?",
                options: ["ArrayList", "Vector", "HashSet", "StringBuilder"],
                answer: 1,
                explanation: "Vector is a synchronized legacy collection."
            },
            {
                id: "java_h19",
                question: "Which concept hides implementation details?",
                options: ["Abstraction", "Iteration", "Compilation", "Recursion"],
                answer: 0,
                explanation: "Abstraction exposes essential behavior and hides details."
            },
            {
                id: "java_h20",
                question: "Which feature accepts a variable number of arguments?",
                options: ["Generics", "Varargs", "Overriding", "Packages"],
                answer: 1,
                explanation: "Varargs use ... to accept a variable number of arguments."
            }

        ]

    },

    // ========================================
    // PYTHON - EASY (20 QUESTIONS)
    // ========================================

    Python: {

        Easy: [

            {
                id: "python_e1",
                question: "Who developed Python?",
                options: ["James Gosling", "Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"],
                answer: 1,
                explanation: "Guido van Rossum created Python."
            },
            {
                id: "python_e2",
                question: "Which symbol is used for comments in Python?",
                options: ["//", "#", "/*", "<!--"],
                answer: 1,
                explanation: "The # symbol starts a single-line comment."
            },
            {
                id: "python_e3",
                question: "Which function displays output in Python?",
                options: ["echo()", "display()", "print()", "show()"],
                answer: 2,
                explanation: "print() displays output."
            },
            {
                id: "python_e4",
                question: "Which keyword defines a function?",
                options: ["function", "def", "fun", "define"],
                answer: 1,
                explanation: "The def keyword defines a function."
            },
            {
                id: "python_e5",
                question: "Which extension is used for Python files?",
                options: [".java", ".py", ".cpp", ".html"],
                answer: 1,
                explanation: "Python files use the .py extension."
            },
            {
                id: "python_e6",
                question: "Which data type stores whole numbers?",
                options: ["float", "str", "int", "bool"],
                answer: 2,
                explanation: "The int type stores integers."
            },
            {
                id: "python_e7",
                question: "Which data type stores text?",
                options: ["int", "str", "float", "bool"],
                answer: 1,
                explanation: "The str type stores text."
            },
            {
                id: "python_e8",
                question: "Which keyword is used for a condition?",
                options: ["if", "when", "check", "condition"],
                answer: 0,
                explanation: "The if keyword checks a condition."
            },
            {
                id: "python_e9",
                question: "Which keyword is used for an alternative condition?",
                options: ["else if", "elseif", "elif", "otherwise"],
                answer: 2,
                explanation: "Python uses elif for additional conditions."
            },
            {
                id: "python_e10",
                question: "Which brackets are used to create a list?",
                options: ["{}", "[]", "()", "<>"],
                answer: 1,
                explanation: "Square brackets create a list."
            },
            {
                id: "python_e11",
                question: "Which collection stores key-value pairs?",
                options: ["List", "Tuple", "Dictionary", "Set"],
                answer: 2,
                explanation: "A dictionary stores key-value pairs."
            },
            {
                id: "python_e12",
                question: "Which keyword represents a loop?",
                options: ["repeat", "for", "looping", "iterate"],
                answer: 1,
                explanation: "The for keyword creates a loop."
            },
            {
                id: "python_e13",
                question: "Which function finds the length of a list?",
                options: ["size()", "count()", "len()", "length()"],
                answer: 2,
                explanation: "len() returns the number of elements."
            },
            {
                id: "python_e14",
                question: "Which value represents no value in Python?",
                options: ["null", "None", "nil", "undefined"],
                answer: 1,
                explanation: "None represents the absence of a value."
            },
            {
                id: "python_e15",
                question: "Which operator performs exponentiation?",
                options: ["^", "**", "//", "%"],
                answer: 1,
                explanation: "The ** operator performs exponentiation."
            },
            {
                id: "python_e16",
                question: "Which function takes user input?",
                options: ["get()", "scan()", "input()", "read()"],
                answer: 2,
                explanation: "input() reads user input."
            },
            {
                id: "python_e17",
                question: "Which data type stores True or False?",
                options: ["int", "bool", "str", "list"],
                answer: 1,
                explanation: "The bool type stores True or False."
            },
            {
                id: "python_e18",
                question: "Which keyword stops a loop?",
                options: ["stop", "exit", "break", "close"],
                answer: 2,
                explanation: "break immediately exits the loop."
            },
            {
                id: "python_e19",
                question: "Which keyword skips the current loop iteration?",
                options: ["skip", "continue", "pass", "next"],
                answer: 1,
                explanation: "continue skips the current iteration."
            },
            {
                id: "python_e20",
                question: "Is Python case-sensitive?",
                options: ["Yes", "No", "Only for variables", "Only for functions"],
                answer: 0,
                explanation: "Python distinguishes uppercase and lowercase names."
            }

        ],

        // ========================================
        // PYTHON - MEDIUM (20 QUESTIONS)
        // ========================================

        Medium: [

            {
                id: "python_m1",
                question: "Which collection is immutable?",
                options: ["List", "Dictionary", "Tuple", "Set"],
                answer: 2,
                explanation: "A tuple cannot be modified after creation."
            },
            {
                id: "python_m2",
                question: "What is the output of len('Python')?",
                options: ["5", "6", "7", "Error"],
                answer: 1,
                explanation: "Python contains six characters."
            },
            {
                id: "python_m3",
                question: "Which keyword handles exceptions?",
                options: ["try", "check", "error", "handle"],
                answer: 0,
                explanation: "The try block contains code that may raise an exception."
            },
            {
                id: "python_m4",
                question: "Which block handles an exception?",
                options: ["try", "except", "finally", "raise"],
                answer: 1,
                explanation: "The except block handles exceptions."
            },
            {
                id: "python_m5",
                question: "What does the range(5) function generate?",
                options: ["1 to 5", "0 to 5", "0 to 4", "1 to 4"],
                answer: 2,
                explanation: "range(5) generates numbers from 0 to 4."
            },
            {
                id: "python_m6",
                question: "Which method adds an item to a list?",
                options: ["add()", "append()", "insertEnd()", "push()"],
                answer: 1,
                explanation: "append() adds an item at the end of a list."
            },
            {
                id: "python_m7",
                question: "Which method removes an item by value from a list?",
                options: ["delete()", "remove()", "discard()", "popValue()"],
                answer: 1,
                explanation: "remove() deletes the first matching value."
            },
            {
                id: "python_m8",
                question: "What is the result of 10 // 3?",
                options: ["3.33", "3", "1", "4"],
                answer: 1,
                explanation: "Floor division returns 3."
            },
            {
                id: "python_m9",
                question: "Which keyword creates a class?",
                options: ["object", "class", "struct", "define"],
                answer: 1,
                explanation: "The class keyword defines a class."
            },
            {
                id: "python_m10",
                question: "What is the first parameter of an instance method conventionally called?",
                options: ["this", "self", "cls", "object"],
                answer: 1,
                explanation: "self refers to the current instance."
            },
            {
                id: "python_m11",
                question: "Which function converts a value to an integer?",
                options: ["str()", "float()", "int()", "bool()"],
                answer: 2,
                explanation: "int() converts a compatible value to an integer."
            },
            {
                id: "python_m12",
                question: "Which operator checks equality?",
                options: ["=", "==", "!=", "==="],
                answer: 1,
                explanation: "The == operator checks equality."
            },
            {
                id: "python_m13",
                question: "Which method converts a string to lowercase?",
                options: ["lower()", "small()", "tolower()", "case()"],
                answer: 0,
                explanation: "lower() returns a lowercase version of a string."
            },
            {
                id: "python_m14",
                question: "Which keyword imports a module?",
                options: ["include", "using", "import", "package"],
                answer: 2,
                explanation: "The import keyword loads a module."
            },
            {
                id: "python_m15",
                question: "Which statement opens a file?",
                options: ["file()", "open()", "read()", "load()"],
                answer: 1,
                explanation: "open() opens a file."
            },
            {
                id: "python_m16",
                question: "Which data structure stores unique elements?",
                options: ["List", "Tuple", "Set", "String"],
                answer: 2,
                explanation: "A set stores unique elements."
            },
            {
                id: "python_m17",
                question: "What does the pass keyword do?",
                options: ["Stops the program", "Does nothing", "Skips the entire function", "Raises an error"],
                answer: 1,
                explanation: "pass is a placeholder statement that does nothing."
            },
            {
                id: "python_m18",
                question: "Which operator checks membership?",
                options: ["is", "in", "==", "not"],
                answer: 1,
                explanation: "The in operator checks membership."
            },
            {
                id: "python_m19",
                question: "What does enumerate() provide?",
                options: ["Only values", "Only indexes", "Index-value pairs", "Sorted values"],
                answer: 2,
                explanation: "enumerate() provides an index and its corresponding value."
            },
            {
                id: "python_m20",
                question: "Which function returns the largest item?",
                options: ["min()", "max()", "large()", "top()"],
                answer: 1,
                explanation: "max() returns the largest item."
            }

        ],

        // ========================================
        // PYTHON - HARD (20 QUESTIONS)
        // ========================================

        Hard: [

            {
                id: "python_h1",
                question: "What is a lambda function?",
                options: ["A named class", "An anonymous function", "A loop", "A module"],
                answer: 1,
                explanation: "A lambda is a small anonymous function."
            },
            {
                id: "python_h2",
                question: "Which keyword creates a generator function?",
                options: ["return", "yield", "generate", "async"],
                answer: 1,
                explanation: "yield produces values from a generator."
            },
            {
                id: "python_h3",
                question: "What is a decorator?",
                options: ["A loop type", "A function that modifies another function's behavior", "A data type", "A file format"],
                answer: 1,
                explanation: "A decorator wraps or modifies a callable's behavior."
            },
            {
                id: "python_h4",
                question: "Which method is called when an object is initialized?",
                options: ["__start__", "__init__", "__main__", "__create__"],
                answer: 1,
                explanation: "__init__ initializes a newly created instance."
            },
            {
                id: "python_h5",
                question: "What is list comprehension?",
                options: ["A way to create lists concisely", "A sorting algorithm", "A class method", "A file operation"],
                answer: 0,
                explanation: "List comprehension creates lists using a compact expression."
            },
            {
                id: "python_h6",
                question: "What does *args collect in a function?",
                options: ["Keyword arguments", "Extra positional arguments", "Only integers", "Return values"],
                answer: 1,
                explanation: "*args collects extra positional arguments into a tuple."
            },
            {
                id: "python_h7",
                question: "What does **kwargs collect?",
                options: ["Positional arguments", "Keyword arguments", "List elements", "Class variables"],
                answer: 1,
                explanation: "**kwargs collects extra keyword arguments into a dictionary."
            },
            {
                id: "python_h8",
                question: "Which statement is used to raise an exception manually?",
                options: ["throw", "raise", "except", "error"],
                answer: 1,
                explanation: "The raise statement raises an exception."
            },
            {
                id: "python_h9",
                question: "What is the result of bool([])?",
                options: ["True", "False", "None", "Error"],
                answer: 1,
                explanation: "An empty list is falsy."
            },
            {
                id: "python_h10",
                question: "Which module supports regular expressions?",
                options: ["math", "re", "random", "os"],
                answer: 1,
                explanation: "The re module provides regular expression operations."
            },
            {
                id: "python_h11",
                question: "What is the purpose of __name__ == '__main__'?",
                options: ["Creates a class", "Checks direct script execution", "Imports all modules", "Starts a loop"],
                answer: 1,
                explanation: "It checks whether the file is being run as the main program."
            },
            {
                id: "python_h12",
                question: "Which feature allows a class to inherit from multiple classes?",
                options: ["Single inheritance", "Multiple inheritance", "Encapsulation", "Overloading"],
                answer: 1,
                explanation: "Python supports multiple inheritance."
            },
            {
                id: "python_h13",
                question: "What does the map() function do?",
                options: ["Sorts a list", "Applies a function to iterable elements", "Deletes elements", "Creates a dictionary"],
                answer: 1,
                explanation: "map() applies a function to each item in an iterable."
            },
            {
                id: "python_h14",
                question: "Which function combines iterable elements into one value?",
                options: ["map()", "filter()", "reduce()", "zip()"],
                answer: 2,
                explanation: "reduce() repeatedly combines items into one result."
            },
            {
                id: "python_h15",
                question: "Which keyword defines an asynchronous function?",
                options: ["async", "await", "yield", "thread"],
                answer: 0,
                explanation: "async def declares an asynchronous function."
            },
            {
                id: "python_h16",
                question: "What does the GIL commonly refer to in CPython?",
                options: ["Global Import List", "Global Interpreter Lock", "General Integer Logic", "Graphical Interface Layer"],
                answer: 1,
                explanation: "GIL stands for Global Interpreter Lock."
            },
            {
                id: "python_h17",
                question: "Which method is commonly used to customize object string representation for users?",
                options: ["__repr__", "__str__", "__len__", "__call__"],
                answer: 1,
                explanation: "__str__ provides an informal string representation."
            },
            {
                id: "python_h18",
                question: "What does zip() do?",
                options: ["Compresses files", "Combines corresponding iterable elements", "Sorts dictionaries", "Creates generators only"],
                answer: 1,
                explanation: "zip() pairs corresponding elements from iterables."
            },
            {
                id: "python_h19",
                question: "Which built-in type is commonly used for immutable key-value mappings?",
                options: ["dict", "list", "No built-in immutable mapping type", "set"],
                answer: 2,
                explanation: "Python's standard dict is mutable; immutable mapping options are available through other tools."
            },
            {
                id: "python_h20",
                question: "What is the purpose of the with statement when working with files?",
                options: ["Automatically manages resource cleanup", "Deletes the file", "Changes file extension", "Compiles the file"],
                answer: 0,
                explanation: "with uses a context manager to manage resources and close files reliably."
            }

        ]

    },
        // ========================================
    // C PROGRAMMING - EASY (20 QUESTIONS)
    // ========================================

    C: {

        Easy: [

            {
                id: "c_e1",
                question: "Who developed the C programming language?",
                options: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"],
                answer: 1,
                explanation: "Dennis Ritchie developed C at Bell Labs."
            },
            {
                id: "c_e2",
                question: "Which symbol ends a C statement?",
                options: [".", ":", ";", ","],
                answer: 2,
                explanation: "A semicolon terminates a C statement."
            },
            {
                id: "c_e3",
                question: "Which function is the entry point of a C program?",
                options: ["start()", "main()", "run()", "begin()"],
                answer: 1,
                explanation: "Execution of a standard C program begins at main()."
            },
            {
                id: "c_e4",
                question: "Which header file is used for printf()?",
                options: ["stdlib.h", "string.h", "stdio.h", "math.h"],
                answer: 2,
                explanation: "stdio.h declares printf() and scanf()."
            },
            {
                id: "c_e5",
                question: "Which format specifier is used for an integer?",
                options: ["%f", "%c", "%d", "%s"],
                answer: 2,
                explanation: "%d is commonly used for int values."
            },
            {
                id: "c_e6",
                question: "Which data type stores a single character?",
                options: ["int", "char", "float", "double"],
                answer: 1,
                explanation: "char stores a character value."
            },
            {
                id: "c_e7",
                question: "Which operator is used for multiplication?",
                options: ["+", "*", "/", "%"],
                answer: 1,
                explanation: "The * operator performs multiplication."
            },
            {
                id: "c_e8",
                question: "Which keyword declares an integer variable?",
                options: ["integer", "number", "int", "var"],
                answer: 2,
                explanation: "int declares an integer variable."
            },
            {
                id: "c_e9",
                question: "Which loop executes at least once?",
                options: ["for", "while", "do-while", "nested for"],
                answer: 2,
                explanation: "A do-while loop executes its body before checking the condition."
            },
            {
                id: "c_e10",
                question: "Which statement displays output?",
                options: ["scanf()", "printf()", "input()", "read()"],
                answer: 1,
                explanation: "printf() displays formatted output."
            },
            {
                id: "c_e11",
                question: "Which operator checks equality?",
                options: ["=", "==", "!=", ">"],
                answer: 1,
                explanation: "== checks whether two values are equal."
            },
            {
                id: "c_e12",
                question: "Which keyword is used to return a value from a function?",
                options: ["break", "return", "continue", "exit"],
                answer: 1,
                explanation: "return sends a value back from a function."
            },
            {
                id: "c_e13",
                question: "Array indexing in C starts from which number?",
                options: ["1", "-1", "0", "2"],
                answer: 2,
                explanation: "The first array element has index zero."
            },
            {
                id: "c_e14",
                question: "Which operator gives the remainder?",
                options: ["/", "*", "%", "+"],
                answer: 2,
                explanation: "The modulus operator % gives the remainder."
            },
            {
                id: "c_e15",
                question: "Which keyword defines a constant variable?",
                options: ["fixed", "const", "constant", "static"],
                answer: 1,
                explanation: "const makes an object non-modifiable through that identifier."
            },
            {
                id: "c_e16",
                question: "Which symbol is used to access the address of a variable?",
                options: ["*", "&", "#", "@"],
                answer: 1,
                explanation: "The address-of operator is &."
            },
            {
                id: "c_e17",
                question: "Which keyword is used for decision making?",
                options: ["if", "loop", "caseonly", "repeat"],
                answer: 0,
                explanation: "The if statement performs conditional execution."
            },
            {
                id: "c_e18",
                question: "Which function reads formatted input?",
                options: ["printf()", "scanf()", "puts()", "strlen()"],
                answer: 1,
                explanation: "scanf() reads formatted input."
            },
            {
                id: "c_e19",
                question: "Which data type stores decimal numbers?",
                options: ["int", "char", "float", "void"],
                answer: 2,
                explanation: "float stores floating-point values."
            },
            {
                id: "c_e20",
                question: "Which symbol begins a preprocessor directive?",
                options: ["$", "#", "&", "%"],
                answer: 1,
                explanation: "Preprocessor directives begin with #."
            }

        ],

        // ========================================
        // C - MEDIUM (20 QUESTIONS)
        // ========================================

        Medium: [

            {
                id: "c_m1",
                question: "What is a pointer in C?",
                options: ["A variable storing an address", "A loop", "A data type only for text", "A header file"],
                answer: 0,
                explanation: "A pointer stores the address of another object or function."
            },
            {
                id: "c_m2",
                question: "Which operator dereferences a pointer?",
                options: ["&", "*", "%", "#"],
                answer: 1,
                explanation: "The unary * operator accesses the pointed-to object."
            },
            {
                id: "c_m3",
                question: "Which function allocates memory dynamically?",
                options: ["printf()", "malloc()", "strlen()", "fopen()"],
                answer: 1,
                explanation: "malloc() allocates a block of memory."
            },
            {
                id: "c_m4",
                question: "Which function releases dynamically allocated memory?",
                options: ["delete()", "remove()", "free()", "clear()"],
                answer: 2,
                explanation: "free() releases memory allocated by functions such as malloc()."
            },
            {
                id: "c_m5",
                question: "Which header file declares strlen()?",
                options: ["stdio.h", "stdlib.h", "string.h", "math.h"],
                answer: 2,
                explanation: "strlen() is declared in string.h."
            },
            {
                id: "c_m6",
                question: "What is a NULL pointer?",
                options: ["A pointer that points to no valid object", "A pointer to integer zero", "An uninitialized array", "A constant string"],
                answer: 0,
                explanation: "A null pointer does not point to a valid object or function."
            },
            {
                id: "c_m7",
                question: "Which keyword defines a structure?",
                options: ["class", "struct", "record", "object"],
                answer: 1,
                explanation: "struct defines a structure type."
            },
            {
                id: "c_m8",
                question: "Which operator accesses a structure member through a structure variable?",
                options: ["->", ".", "::", "&"],
                answer: 1,
                explanation: "The dot operator accesses a member through a structure object."
            },
            {
                id: "c_m9",
                question: "Which operator accesses a structure member through a pointer?",
                options: [".", "->", "::", "*."],
                answer: 1,
                explanation: "The arrow operator accesses a member through a structure pointer."
            },
            {
                id: "c_m10",
                question: "What does recursion mean?",
                options: ["A function calling itself", "A variable changing type", "A loop without a condition", "A file operation"],
                answer: 0,
                explanation: "Recursion occurs when a function calls itself."
            },
            {
                id: "c_m11",
                question: "Which storage class can preserve a local variable's value between function calls?",
                options: ["auto", "register", "static", "extern"],
                answer: 2,
                explanation: "A static local variable retains its value between calls."
            },
            {
                id: "c_m12",
                question: "What does sizeof return?",
                options: ["Number of elements", "Size in bytes", "Memory address", "Variable value"],
                answer: 1,
                explanation: "sizeof returns the size in bytes of a type or object."
            },
            {
                id: "c_m13",
                question: "Which function opens a file?",
                options: ["fopen()", "openfile()", "read()", "file()"],
                answer: 0,
                explanation: "fopen() opens a file stream."
            },
            {
                id: "c_m14",
                question: "Which function closes a file stream?",
                options: ["end()", "close()", "fclose()", "stop()"],
                answer: 2,
                explanation: "fclose() closes an open file stream."
            },
            {
                id: "c_m15",
                question: "What is the result of 9 % 4?",
                options: ["1", "2", "3", "4"],
                answer: 0,
                explanation: "9 divided by 4 leaves remainder 1."
            },
            {
                id: "c_m16",
                question: "Which keyword introduces an enumeration?",
                options: ["enum", "union", "struct", "typedef"],
                answer: 0,
                explanation: "enum defines an enumeration type."
            },
            {
                id: "c_m17",
                question: "What is the purpose of typedef?",
                options: ["Allocate memory", "Create a type alias", "Print output", "End a function"],
                answer: 1,
                explanation: "typedef creates an alternative name for a type."
            },
            {
                id: "c_m18",
                question: "Which function compares two strings?",
                options: ["strcpy()", "strcmp()", "strcat()", "strlen()"],
                answer: 1,
                explanation: "strcmp() compares two strings lexicographically."
            },
            {
                id: "c_m19",
                question: "What is the purpose of break in a switch statement?",
                options: ["Starts a case", "Exits the switch", "Repeats the switch", "Declares a variable"],
                answer: 1,
                explanation: "break exits the switch statement."
            },
            {
                id: "c_m20",
                question: "Which preprocessor directive includes a header file?",
                options: ["#define", "#include", "#ifdef", "#endif"],
                answer: 1,
                explanation: "#include requests inclusion of a header."
            }

        ],

        // ========================================
        // C - HARD (20 QUESTIONS)
        // ========================================

        Hard: [

            {
                id: "c_h1",
                question: "What is a dangling pointer?",
                options: ["A pointer to a valid object", "A pointer referring to an object whose lifetime has ended", "A pointer to a function", "A null pointer"],
                answer: 1,
                explanation: "A dangling pointer refers to an object that is no longer alive."
            },
            {
                id: "c_h2",
                question: "What is a memory leak?",
                options: ["Reading a file", "Allocated memory that is no longer reachable but not released", "Using a pointer", "Declaring an array"],
                answer: 1,
                explanation: "A memory leak occurs when allocated memory is not properly released."
            },
            {
                id: "c_h3",
                question: "What does calloc() do?",
                options: ["Allocates uninitialized bytes", "Allocates and zero-initializes memory", "Frees memory", "Copies a string"],
                answer: 1,
                explanation: "calloc() allocates memory for an array and initializes its bytes to zero."
            },
            {
                id: "c_h4",
                question: "What does realloc() do?",
                options: ["Changes the size of an allocated memory block", "Deletes a pointer variable", "Prints memory", "Creates a file"],
                answer: 0,
                explanation: "realloc() resizes a previously allocated memory block."
            },
            {
                id: "c_h5",
                question: "What is pointer arithmetic?",
                options: ["Adding or subtracting integers from pointers", "Multiplying two addresses", "Printing pointers", "Comparing strings"],
                answer: 0,
                explanation: "Pointer arithmetic moves between elements of an array."
            },
            {
                id: "c_h6",
                question: "What is the purpose of a union?",
                options: ["Separate memory for every member", "Share storage among members", "Create a loop", "Define a function"],
                answer: 1,
                explanation: "Union members share the same storage area."
            },
            {
                id: "c_h7",
                question: "What is a function pointer?",
                options: ["A pointer that stores a function address", "A pointer to an array only", "A function returning a pointer only", "A pointer to a file"],
                answer: 0,
                explanation: "A function pointer can refer to a function."
            },
            {
                id: "c_h8",
                question: "Which keyword declares an object whose value may change unexpectedly outside normal program flow?",
                options: ["static", "volatile", "const", "extern"],
                answer: 1,
                explanation: "volatile tells the compiler that accesses are significant and the value may change unexpectedly."
            },
            {
                id: "c_h9",
                question: "What is the result of sizeof(char) in C?",
                options: ["Always 1", "Always 2", "Always 4", "Depends on compiler"],
                answer: 0,
                explanation: "sizeof(char) is defined to be 1 byte."
            },
            {
                id: "c_h10",
                question: "What does the const qualifier indicate?",
                options: ["The object is inaccessible", "The object cannot be modified through that const-qualified lvalue", "The object is always global", "The object is dynamically allocated"],
                answer: 1,
                explanation: "const restricts modification through the qualified access path."
            },
            {
                id: "c_h11",
                question: "What is undefined behavior?",
                options: ["Behavior fully specified by C", "Behavior for which the C standard imposes no requirements", "A compiler warning", "A syntax error"],
                answer: 1,
                explanation: "The C standard imposes no requirements for undefined behavior."
            },
            {
                id: "c_h12",
                question: "Which operator has higher precedence?",
                options: ["Addition +", "Multiplication *", "Assignment =", "Logical OR ||"],
                answer: 1,
                explanation: "Multiplication has higher precedence than addition and assignment."
            },
            {
                id: "c_h13",
                question: "What does the restrict qualifier primarily communicate?",
                options: ["A pointer-based aliasing promise", "A constant value", "A global variable", "A function return type"],
                answer: 0,
                explanation: "restrict communicates an aliasing assumption to the compiler."
            },
            {
                id: "c_h14",
                question: "What is a segmentation fault commonly associated with?",
                options: ["Invalid memory access", "Correct arithmetic", "A successful file close", "A valid loop"],
                answer: 0,
                explanation: "It commonly results from accessing memory in an invalid way."
            },
            {
                id: "c_h15",
                question: "Which function can copy a block of memory?",
                options: ["strcpy()", "memcpy()", "strlen()", "strcmp()"],
                answer: 1,
                explanation: "memcpy() copies a specified number of bytes."
            },
            {
                id: "c_h16",
                question: "Which function safely handles overlapping memory regions?",
                options: ["memcpy()", "memmove()", "strcmp()", "strcat()"],
                answer: 1,
                explanation: "memmove() supports overlapping source and destination regions."
            },
            {
                id: "c_h17",
                question: "What is the purpose of a header guard?",
                options: ["Prevent repeated header inclusion", "Allocate memory", "Start program execution", "Define a loop"],
                answer: 0,
                explanation: "Header guards prevent repeated inclusion of a header's contents."
            },
            {
                id: "c_h18",
                question: "Which function converts a string to a long integer?",
                options: ["atoi()", "atof()", "strtol()", "strlen()"],
                answer: 2,
                explanation: "strtol() converts a string to a long integer with error handling support."
            },
            {
                id: "c_h19",
                question: "What is the purpose of the extern keyword?",
                options: ["Declare an external linkage reference", "Create a constant", "Allocate heap memory", "Define a structure"],
                answer: 0,
                explanation: "extern declares an object or function with external linkage in common use."
            },
            {
                id: "c_h20",
                question: "Which standard library facility sorts an array in C?",
                options: ["sort()", "qsort()", "arrange()", "order()"],
                answer: 1,
                explanation: "qsort() sorts an array using a comparison function."
            }

        ]

    },

    // ========================================
    // C++ - EASY (20 QUESTIONS)
    // ========================================

    "C++": {

        Easy: [

            {
                id: "cpp_e1",
                question: "Who developed C++?",
                options: ["Dennis Ritchie", "James Gosling", "Bjarne Stroustrup", "Guido van Rossum"],
                answer: 2,
                explanation: "Bjarne Stroustrup developed C++."
            },
            {
                id: "cpp_e2",
                question: "Which header is commonly used for cout?",
                options: ["stdio.h", "iostream", "string.h", "math.h"],
                answer: 1,
                explanation: "The iostream header declares standard input and output streams."
            },
            {
                id: "cpp_e3",
                question: "Which object displays output in C++?",
                options: ["cin", "cout", "cerrin", "scanf"],
                answer: 1,
                explanation: "cout is used for standard output."
            },
            {
                id: "cpp_e4",
                question: "Which object reads input in C++?",
                options: ["cout", "cin", "print", "read"],
                answer: 1,
                explanation: "cin reads standard input."
            },
            {
                id: "cpp_e5",
                question: "Which operator is used with cout?",
                options: ["<<", ">>", "->", "::"],
                answer: 0,
                explanation: "The insertion operator << sends data to cout."
            },
            {
                id: "cpp_e6",
                question: "Which operator is used with cin?",
                options: ["<<", ">>", "::", "&&"],
                answer: 1,
                explanation: "The extraction operator >> reads input from cin."
            },
            {
                id: "cpp_e7",
                question: "Which keyword declares a class?",
                options: ["structonly", "class", "object", "define"],
                answer: 1,
                explanation: "The class keyword declares a class."
            },
            {
                id: "cpp_e8",
                question: "Which concept combines data and functions?",
                options: ["Encapsulation", "Iteration", "Compilation", "Recursion"],
                answer: 0,
                explanation: "Encapsulation bundles data and related functions."
            },
            {
                id: "cpp_e9",
                question: "Which keyword creates an object dynamically?",
                options: ["malloc", "new", "create", "object"],
                answer: 1,
                explanation: "new creates objects dynamically in C++."
            },
            {
                id: "cpp_e10",
                question: "Which keyword releases memory allocated with new?",
                options: ["free", "remove", "delete", "clear"],
                answer: 2,
                explanation: "delete releases an object allocated with new."
            },
            {
                id: "cpp_e11",
                question: "Which access specifier hides class members from outside access?",
                options: ["public", "private", "protected", "global"],
                answer: 1,
                explanation: "Private members cannot normally be accessed directly from outside the class."
            },
            {
                id: "cpp_e12",
                question: "Which concept allows code reuse through a parent class?",
                options: ["Inheritance", "Abstraction", "Compilation", "Iteration"],
                answer: 0,
                explanation: "Inheritance allows a class to derive from another class."
            },
            {
                id: "cpp_e13",
                question: "Which symbol is used for scope resolution?",
                options: [".", "->", "::", "#"],
                answer: 2,
                explanation: "The :: operator is the scope resolution operator."
            },
            {
                id: "cpp_e14",
                question: "Which function has the same name as the class?",
                options: ["Destructor", "Constructor", "Main", "Friend"],
                answer: 1,
                explanation: "A constructor has the same name as its class."
            },
            {
                id: "cpp_e15",
                question: "Which symbol begins a single-line comment?",
                options: ["#", "//", "<!--", "**"],
                answer: 1,
                explanation: "Double slash begins a single-line comment."
            },
            {
                id: "cpp_e16",
                question: "Which data type stores a true or false value?",
                options: ["int", "char", "bool", "float"],
                answer: 2,
                explanation: "bool stores true or false."
            },
            {
                id: "cpp_e17",
                question: "Which keyword declares an inheritance relationship?",
                options: ["inherits", "extends", "class with", "A base class is named after a colon"],
                answer: 3,
                explanation: "C++ specifies base classes after a colon in a derived class declaration."
            },
            {
                id: "cpp_e18",
                question: "Which keyword can declare a constant variable?",
                options: ["fixed", "const", "final", "staticonly"],
                answer: 1,
                explanation: "const declares a read-only object through that name."
            },
            {
                id: "cpp_e19",
                question: "Which function is the usual entry point?",
                options: ["start()", "main()", "run()", "init()"],
                answer: 1,
                explanation: "main() is the usual entry point of a C++ program."
            },
            {
                id: "cpp_e20",
                question: "Which file extension is commonly used for C++ source files?",
                options: [".py", ".java", ".cpp", ".html"],
                answer: 2,
                explanation: ".cpp is a common C++ source file extension."
            }

        ],

        // ========================================
        // C++ - MEDIUM (20 QUESTIONS)
        // ========================================

        Medium: [

            {
                id: "cpp_m1",
                question: "What is function overloading?",
                options: ["Same function name with different parameter lists", "Deleting a function", "Calling a function twice", "Changing a variable"],
                answer: 0,
                explanation: "Function overloading uses the same name with different parameter lists."
            },
            {
                id: "cpp_m2",
                question: "What is a virtual function?",
                options: ["A function supporting runtime polymorphism", "A function without a name", "A private variable", "A constructor"],
                answer: 0,
                explanation: "Virtual functions support dynamic dispatch through base-class interfaces."
            },
            {
                id: "cpp_m3",
                question: "Which keyword declares a virtual function?",
                options: ["static", "virtual", "dynamic", "overrideonly"],
                answer: 1,
                explanation: "The virtual keyword enables virtual dispatch."
            },
            {
                id: "cpp_m4",
                question: "Which container provides dynamic array functionality?",
                options: ["std::vector", "std::stack", "std::queue", "std::set"],
                answer: 0,
                explanation: "std::vector is a dynamic array container."
            },
            {
                id: "cpp_m5",
                question: "Which header provides std::string?",
                options: ["<iostream>", "<string>", "<vector>", "<cmath>"],
                answer: 1,
                explanation: "The string header declares std::string."
            },
            {
                id: "cpp_m6",
                question: "What is a destructor?",
                options: ["A special member function used during object destruction", "A function that creates objects", "A loop", "A namespace"],
                answer: 0,
                explanation: "A destructor performs cleanup when an object is destroyed."
            },
            {
                id: "cpp_m7",
                question: "Which symbol begins a destructor name?",
                options: ["!", "~", "#", "&"],
                answer: 1,
                explanation: "A destructor name begins with a tilde."
            },
            {
                id: "cpp_m8",
                question: "Which keyword refers to the current object?",
                options: ["self", "this", "current", "super"],
                answer: 1,
                explanation: "this points to the current object."
            },
            {
                id: "cpp_m9",
                question: "Which access level allows derived classes to access members?",
                options: ["private", "protected", "local", "hidden"],
                answer: 1,
                explanation: "Protected members are accessible within derived classes."
            },
            {
                id: "cpp_m10",
                question: "Which feature allows one function to work with different data types?",
                options: ["Templates", "Destructors", "Namespaces", "Comments"],
                answer: 0,
                explanation: "Templates support generic programming."
            },
            {
                id: "cpp_m11",
                question: "Which keyword defines a template?",
                options: ["generic", "template", "typenameonly", "classonly"],
                answer: 1,
                explanation: "The template keyword introduces a template declaration."
            },
            {
                id: "cpp_m12",
                question: "Which operator accesses a member through a pointer?",
                options: [".", "->", "::", "&"],
                answer: 1,
                explanation: "The arrow operator accesses members through pointers."
            },
            {
                id: "cpp_m13",
                question: "What is a namespace used for?",
                options: ["Avoiding name conflicts", "Allocating memory", "Creating loops", "Deleting objects"],
                answer: 0,
                explanation: "Namespaces organize names and help prevent naming conflicts."
            },
            {
                id: "cpp_m14",
                question: "Which keyword declares a namespace?",
                options: ["package", "namespace", "moduleonly", "scope"],
                answer: 1,
                explanation: "The namespace keyword declares a namespace."
            },
            {
                id: "cpp_m15",
                question: "Which STL container stores unique sorted keys?",
                options: ["vector", "list", "set", "deque"],
                answer: 2,
                explanation: "std::set stores unique keys in sorted order."
            },
            {
                id: "cpp_m16",
                question: "Which STL container stores key-value pairs in sorted key order?",
                options: ["vector", "map", "stack", "queue"],
                answer: 1,
                explanation: "std::map stores sorted key-value pairs."
            },
            {
                id: "cpp_m17",
                question: "Which keyword can prevent a virtual method from being overridden further?",
                options: ["final", "const", "static", "friend"],
                answer: 0,
                explanation: "The final specifier prevents further overriding."
            },
            {
                id: "cpp_m18",
                question: "What does the override specifier indicate?",
                options: ["A function overrides a virtual base function", "A function is static", "A class is abstract", "A variable is constant"],
                answer: 0,
                explanation: "override checks that a virtual function is being overridden."
            },
            {
                id: "cpp_m19",
                question: "Which header provides std::sort?",
                options: ["<vector>", "<algorithm>", "<iostream>", "<string>"],
                answer: 1,
                explanation: "std::sort is declared in the algorithm header."
            },
            {
                id: "cpp_m20",
                question: "Which operator is used to allocate an array dynamically?",
                options: ["new", "new[]", "malloc[]", "create[]"],
                answer: 1,
                explanation: "new[] allocates a dynamically sized array."
            }

        ],

        // ========================================
        // C++ - HARD (20 QUESTIONS)
        // ========================================

        Hard: [

            {
                id: "cpp_h1",
                question: "What is an abstract class?",
                options: ["A class that cannot be instantiated directly", "A class with no methods", "A class with only static members", "A final class"],
                answer: 0,
                explanation: "An abstract class has at least one pure virtual function."
            },
            {
                id: "cpp_h2",
                question: "How is a pure virtual function declared?",
                options: ["virtual void f();", "virtual void f() = 0;", "void f() = pure;", "abstract void f();"],
                answer: 1,
                explanation: "A pure virtual function uses = 0 in its declaration."
            },
            {
                id: "cpp_h3",
                question: "What is RAII?",
                options: ["Resource Acquisition Is Initialization", "Runtime Array Indexing Interface", "Random Access Integer Input", "Resource Allocation Is Iterative"],
                answer: 0,
                explanation: "RAII ties resource lifetime to object lifetime."
            },
            {
                id: "cpp_h4",
                question: "Which smart pointer represents exclusive ownership?",
                options: ["shared_ptr", "weak_ptr", "unique_ptr", "auto_ptr only"],
                answer: 2,
                explanation: "unique_ptr represents exclusive ownership of a resource."
            },
            {
                id: "cpp_h5",
                question: "Which smart pointer supports shared ownership?",
                options: ["unique_ptr", "shared_ptr", "weak_ptr", "raw_ptr"],
                answer: 1,
                explanation: "shared_ptr uses reference counting for shared ownership."
            },
            {
                id: "cpp_h6",
                question: "What is the purpose of weak_ptr?",
                options: ["Own an object exclusively", "Observe an object managed by shared_ptr without extending its lifetime", "Allocate arrays", "Replace all pointers"],
                answer: 1,
                explanation: "weak_ptr does not increase the shared ownership count."
            },
            {
                id: "cpp_h7",
                question: "What is move semantics primarily used for?",
                options: ["Transfer resources efficiently", "Sort objects", "Create namespaces", "Prevent inheritance"],
                answer: 0,
                explanation: "Move semantics can transfer resources instead of copying them."
            },
            {
                id: "cpp_h8",
                question: "Which operator is used to define a move constructor?",
                options: ["&", "&&", "*", "::"],
                answer: 1,
                explanation: "A move constructor commonly accepts an rvalue reference, written &&."
            },
            {
                id: "cpp_h9",
                question: "What is an lvalue?",
                options: ["An expression identifying an object or function", "Only a temporary value", "A class template", "A namespace"],
                answer: 0,
                explanation: "An lvalue identifies an object or function with identity."
            },
            {
                id: "cpp_h10",
                question: "What is an rvalue reference declared with?",
                options: ["&", "&&", "**", "::"],
                answer: 1,
                explanation: "The && syntax declares an rvalue reference."
            },
            {
                id: "cpp_h11",
                question: "Which cast is designed for checked downcasting in a polymorphic hierarchy?",
                options: ["static_cast", "reinterpret_cast", "dynamic_cast", "const_cast"],
                answer: 2,
                explanation: "dynamic_cast performs runtime-checked casts for suitable polymorphic types."
            },
            {
                id: "cpp_h12",
                question: "Which cast removes const qualification?",
                options: ["static_cast", "dynamic_cast", "const_cast", "reinterpret_cast"],
                answer: 2,
                explanation: "const_cast changes cv-qualification."
            },
            {
                id: "cpp_h13",
                question: "What is template specialization?",
                options: ["Providing a specific implementation for selected template arguments", "Deleting a template", "Creating a namespace", "Overloading constructors only"],
                answer: 0,
                explanation: "Specialization provides customized behavior for particular template arguments."
            },
            {
                id: "cpp_h14",
                question: "What is the purpose of constexpr?",
                options: ["Enable constant-expression evaluation when possible", "Create threads", "Allocate heap memory", "Disable templates"],
                answer: 0,
                explanation: "constexpr allows suitable expressions and functions to participate in constant evaluation."
            },
            {
                id: "cpp_h15",
                question: "What does noexcept indicate?",
                options: ["A function is declared not to throw exceptions", "A function always throws", "A function is virtual", "A function is private"],
                answer: 0,
                explanation: "noexcept specifies a non-throwing exception specification."
            },
            {
                id: "cpp_h16",
                question: "What is the purpose of std::optional?",
                options: ["Represent a value that may be absent", "Store sorted keys", "Create threads", "Manage file permissions"],
                answer: 0,
                explanation: "std::optional represents an optional contained value."
            },
            {
                id: "cpp_h17",
                question: "Which container provides constant-time insertion and removal at both ends?",
                options: ["std::vector", "std::deque", "std::set", "std::map"],
                answer: 1,
                explanation: "std::deque supports efficient insertion and removal at both ends."
            },
            {
                id: "cpp_h18",
                question: "What is iterator invalidation?",
                options: ["An iterator becoming unusable after certain container changes", "An iterator sorting data", "A loop ending normally", "A pointer being initialized"],
                answer: 0,
                explanation: "Some container operations invalidate existing iterators."
            },
            {
                id: "cpp_h19",
                question: "Which feature allows a lambda to capture local variables?",
                options: ["Capture list", "Inheritance list", "Namespace list", "Template list"],
                answer: 0,
                explanation: "A lambda capture list specifies which local variables it captures."
            },
            {
                id: "cpp_h20",
                question: "What does std::move do?",
                options: ["Immediately moves an object", "Casts an expression to an rvalue reference", "Copies an object", "Deletes an object"],
                answer: 1,
                explanation: "std::move enables move operations by casting to an rvalue reference."
            }

        ]

    },
        // ========================================
    // DSA - EASY (20 QUESTIONS)
    // ========================================

    DSA: {

        Easy: [

            {
                id: "dsa_e1",
                question: "What is a data structure?",
                options: ["A way to organize data", "A programming language", "An operating system", "A compiler"],
                answer: 0,
                explanation: "A data structure organizes and stores data efficiently."
            },
            {
                id: "dsa_e2",
                question: "Which data structure follows FIFO?",
                options: ["Stack", "Queue", "Tree", "Graph"],
                answer: 1,
                explanation: "Queue follows First In First Out."
            },
            {
                id: "dsa_e3",
                question: "Which data structure follows LIFO?",
                options: ["Queue", "Array", "Stack", "Graph"],
                answer: 2,
                explanation: "Stack follows Last In First Out."
            },
            {
                id: "dsa_e4",
                question: "What is the first index of an array in most common programming languages?",
                options: ["0", "1", "-1", "2"],
                answer: 0,
                explanation: "Most common programming languages use zero-based array indexing."
            },
            {
                id: "dsa_e5",
                question: "Which operation adds an element to a stack?",
                options: ["Pop", "Push", "Delete", "Search"],
                answer: 1,
                explanation: "Push inserts an element into a stack."
            },
            {
                id: "dsa_e6",
                question: "Which operation removes the top element from a stack?",
                options: ["Push", "Insert", "Pop", "Peek"],
                answer: 2,
                explanation: "Pop removes the top stack element."
            },
            {
                id: "dsa_e7",
                question: "Which data structure consists of nodes and links?",
                options: ["Array", "Linked List", "Variable", "Matrix"],
                answer: 1,
                explanation: "A linked list consists of nodes connected through links."
            },
            {
                id: "dsa_e8",
                question: "Which algorithm is used to find an element in sorted data efficiently?",
                options: ["Linear Search", "Binary Search", "Bubble Sort", "Selection Sort"],
                answer: 1,
                explanation: "Binary search repeatedly divides the sorted search range."
            },
            {
                id: "dsa_e9",
                question: "What is the time complexity of linear search in the worst case?",
                options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                answer: 2,
                explanation: "Linear search may inspect every element."
            },
            {
                id: "dsa_e10",
                question: "Which sorting algorithm repeatedly compares adjacent elements?",
                options: ["Merge Sort", "Bubble Sort", "Quick Sort", "Heap Sort"],
                answer: 1,
                explanation: "Bubble sort compares adjacent elements and swaps them when needed."
            },
            {
                id: "dsa_e11",
                question: "Which data structure represents hierarchical relationships?",
                options: ["Stack", "Queue", "Tree", "Array"],
                answer: 2,
                explanation: "A tree represents hierarchical relationships."
            },
            {
                id: "dsa_e12",
                question: "What is the topmost node of a tree called?",
                options: ["Leaf", "Root", "Child", "Parent"],
                answer: 1,
                explanation: "The topmost node is called the root."
            },
            {
                id: "dsa_e13",
                question: "Which node has no children?",
                options: ["Root", "Parent", "Leaf", "Internal"],
                answer: 2,
                explanation: "A leaf node has no children."
            },
            {
                id: "dsa_e14",
                question: "Which traversal visits the root between left and right subtrees?",
                options: ["Preorder", "Inorder", "Postorder", "Level order"],
                answer: 1,
                explanation: "Inorder traversal follows Left, Root, Right."
            },
            {
                id: "dsa_e15",
                question: "Which data structure is commonly used in BFS?",
                options: ["Stack", "Queue", "Heap", "Array only"],
                answer: 1,
                explanation: "Breadth First Search commonly uses a queue."
            },
            {
                id: "dsa_e16",
                question: "Which data structure is commonly used in iterative DFS?",
                options: ["Queue", "Stack", "Heap", "Hash table only"],
                answer: 1,
                explanation: "Iterative Depth First Search commonly uses a stack."
            },
            {
                id: "dsa_e17",
                question: "What is a graph made up of?",
                options: ["Only arrays", "Vertices and edges", "Only nodes", "Only pointers"],
                answer: 1,
                explanation: "A graph consists of vertices and edges."
            },
            {
                id: "dsa_e18",
                question: "Which structure stores elements in contiguous memory locations?",
                options: ["Linked List", "Array", "Tree", "Graph"],
                answer: 1,
                explanation: "An array stores elements contiguously."
            },
            {
                id: "dsa_e19",
                question: "Which sorting algorithm repeatedly selects the minimum element?",
                options: ["Selection Sort", "Bubble Sort", "Merge Sort", "Insertion Sort"],
                answer: 0,
                explanation: "Selection sort repeatedly selects the minimum remaining element."
            },
            {
                id: "dsa_e20",
                question: "What does Big O notation describe?",
                options: ["Program color", "Algorithm growth rate", "Variable name", "Programming syntax"],
                answer: 1,
                explanation: "Big O describes an algorithm's asymptotic growth rate."
            }

        ],

        // ========================================
        // DSA - MEDIUM (20 QUESTIONS)
        // ========================================

        Medium: [

            {
                id: "dsa_m1",
                question: "What is the average time complexity of searching in a balanced BST?",
                options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                answer: 1,
                explanation: "A balanced binary search tree supports search in O(log n) time."
            },
            {
                id: "dsa_m2",
                question: "Which traversal of a BST produces sorted order?",
                options: ["Preorder", "Inorder", "Postorder", "Level order"],
                answer: 1,
                explanation: "Inorder traversal of a BST visits keys in sorted order."
            },
            {
                id: "dsa_m3",
                question: "What is the worst-case time complexity of binary search?",
                options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
                answer: 1,
                explanation: "Binary search halves the search range each step."
            },
            {
                id: "dsa_m4",
                question: "Which sorting algorithm uses divide and conquer?",
                options: ["Bubble Sort", "Merge Sort", "Selection Sort", "Counting Sort"],
                answer: 1,
                explanation: "Merge sort divides the input and merges sorted parts."
            },
            {
                id: "dsa_m5",
                question: "What is the time complexity of merge sort?",
                options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"],
                answer: 2,
                explanation: "Merge sort has O(n log n) time complexity."
            },
            {
                id: "dsa_m6",
                question: "Which data structure is used to implement recursion internally?",
                options: ["Queue", "Call Stack", "Heap", "Graph"],
                answer: 1,
                explanation: "Function calls are managed using the call stack."
            },
            {
                id: "dsa_m7",
                question: "What is the balance factor of an AVL tree node?",
                options: ["Left height minus right height", "Left height plus right height", "Number of children", "Total tree height"],
                answer: 0,
                explanation: "AVL balance factor is the left subtree height minus the right subtree height."
            },
            {
                id: "dsa_m8",
                question: "Which tree is a self-balancing binary search tree?",
                options: ["Binary Heap", "AVL Tree", "Expression Tree", "Threaded List"],
                answer: 1,
                explanation: "An AVL tree maintains height balance through rotations."
            },
            {
                id: "dsa_m9",
                question: "Which rotation fixes an LL imbalance in an AVL tree?",
                options: ["Left Rotation", "Right Rotation", "Left-Right Rotation", "Right-Left Rotation"],
                answer: 1,
                explanation: "A single right rotation fixes an LL imbalance."
            },
            {
                id: "dsa_m10",
                question: "Which data structure is commonly used to implement a priority queue efficiently?",
                options: ["Heap", "Stack", "Linked List only", "Graph"],
                answer: 0,
                explanation: "A heap efficiently supports priority queue operations."
            },
            {
                id: "dsa_m11",
                question: "In a max heap, which element is stored at the root?",
                options: ["Minimum", "Maximum", "Middle", "Last inserted"],
                answer: 1,
                explanation: "The maximum element is at the root of a max heap."
            },
            {
                id: "dsa_m12",
                question: "What is the time complexity of inserting into a binary heap?",
                options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                answer: 1,
                explanation: "Insertion may move an element along the heap height."
            },
            {
                id: "dsa_m13",
                question: "Which algorithm finds shortest paths from a source in a graph with non-negative edge weights?",
                options: ["DFS", "BFS", "Dijkstra's Algorithm", "Prim's Algorithm"],
                answer: 2,
                explanation: "Dijkstra's algorithm solves this shortest-path problem."
            },
            {
                id: "dsa_m14",
                question: "Which algorithm finds a minimum spanning tree?",
                options: ["Dijkstra", "Prim", "Binary Search", "DFS only"],
                answer: 1,
                explanation: "Prim's algorithm finds a minimum spanning tree."
            },
            {
                id: "dsa_m15",
                question: "What is the average-case lookup time of a well-distributed hash table?",
                options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                answer: 0,
                explanation: "Hash table lookup is O(1) on average under suitable assumptions."
            },
            {
                id: "dsa_m16",
                question: "What is a collision in hashing?",
                options: ["Two keys map to the same hash location", "A sorting error", "A tree rotation", "A queue overflow"],
                answer: 0,
                explanation: "A collision occurs when different keys map to the same hash location."
            },
            {
                id: "dsa_m17",
                question: "Which technique resolves hash collisions by storing multiple entries in a bucket?",
                options: ["Chaining", "Binary search", "Recursion", "Traversal"],
                answer: 0,
                explanation: "Separate chaining stores colliding entries in a bucket structure."
            },
            {
                id: "dsa_m18",
                question: "Which data structure is suitable for implementing undo operations?",
                options: ["Queue", "Stack", "Heap", "Graph"],
                answer: 1,
                explanation: "A stack naturally supports last-in-first-out undo behavior."
            },
            {
                id: "dsa_m19",
                question: "Which traversal visits nodes level by level?",
                options: ["Inorder", "Preorder", "Postorder", "Level order"],
                answer: 3,
                explanation: "Level-order traversal visits nodes level by level."
            },
            {
                id: "dsa_m20",
                question: "What is the time complexity of inserting at the beginning of a singly linked list?",
                options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                answer: 0,
                explanation: "Insertion at the head takes constant time."
            }

        ],

        // ========================================
        // DSA - HARD (20 QUESTIONS)
        // ========================================

        Hard: [

            {
                id: "dsa_h1",
                question: "What is the worst-case time complexity of quicksort?",
                options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
                answer: 2,
                explanation: "Quicksort can take O(n²) time with highly unbalanced partitions."
            },
            {
                id: "dsa_h2",
                question: "What is the auxiliary space complexity of merge sort on arrays?",
                options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                answer: 2,
                explanation: "Array-based merge sort generally requires O(n) auxiliary storage."
            },
            {
                id: "dsa_h3",
                question: "Which algorithm finds a minimum spanning tree using sorted edges?",
                options: ["Dijkstra", "Kruskal", "Floyd-Warshall", "Binary Search"],
                answer: 1,
                explanation: "Kruskal's algorithm processes edges in increasing weight order."
            },
            {
                id: "dsa_h4",
                question: "Which data structure efficiently supports disjoint-set operations?",
                options: ["Queue", "Union-Find", "Stack", "Binary Heap"],
                answer: 1,
                explanation: "Union-Find supports disjoint-set union and find operations."
            },
            {
                id: "dsa_h5",
                question: "Which algorithm computes all-pairs shortest paths?",
                options: ["Floyd-Warshall", "Binary Search", "Prim", "Kruskal"],
                answer: 0,
                explanation: "Floyd-Warshall computes shortest paths between all vertex pairs."
            },
            {
                id: "dsa_h6",
                question: "What is the time complexity of Floyd-Warshall?",
                options: ["O(V)", "O(V²)", "O(V³)", "O(E log V)"],
                answer: 2,
                explanation: "Floyd-Warshall uses three nested loops over vertices."
            },
            {
                id: "dsa_h7",
                question: "Which traversal is commonly used for topological sorting?",
                options: ["BFS or DFS", "Inorder only", "Heapify", "Binary Search"],
                answer: 0,
                explanation: "Topological sorting can be performed using DFS or Kahn's BFS-based algorithm."
            },
            {
                id: "dsa_h8",
                question: "Topological ordering is defined for which type of graph?",
                options: ["Undirected cyclic graph", "Directed acyclic graph", "Complete graph only", "Weighted tree only"],
                answer: 1,
                explanation: "A directed acyclic graph (DAG) has a topological ordering."
            },
            {
                id: "dsa_h9",
                question: "Which data structure supports efficient prefix searching?",
                options: ["Trie", "Stack", "Queue", "Heap"],
                answer: 0,
                explanation: "A trie stores strings by shared prefixes."
            },
            {
                id: "dsa_h10",
                question: "What is the main property of a B-tree?",
                options: ["Every node has exactly two children", "It is a balanced multiway search tree", "It is always a complete binary tree", "It stores only one key"],
                answer: 1,
                explanation: "A B-tree is a balanced multiway search tree."
            },
            {
                id: "dsa_h11",
                question: "Which data structure is used in A* search to select the next candidate?",
                options: ["Priority Queue", "Stack only", "Linked List only", "Circular Queue"],
                answer: 0,
                explanation: "A priority queue selects candidates according to their estimated total cost."
            },
            {
                id: "dsa_h12",
                question: "Which technique stores results of overlapping subproblems?",
                options: ["Greedy", "Dynamic Programming", "Linear Search", "Selection Sort"],
                answer: 1,
                explanation: "Dynamic programming stores and reuses subproblem results."
            },
            {
                id: "dsa_h13",
                question: "What is memoization?",
                options: ["Caching function results", "Deleting recursion", "Sorting an array", "Creating a graph"],
                answer: 0,
                explanation: "Memoization caches results to avoid repeated calculations."
            },
            {
                id: "dsa_h14",
                question: "Which technique explores possibilities and abandons invalid partial solutions?",
                options: ["Backtracking", "Bubble Sort", "Hashing", "Indexing"],
                answer: 0,
                explanation: "Backtracking explores choices and abandons paths that cannot lead to a solution."
            },
            {
                id: "dsa_h15",
                question: "Which algorithm is used to find strongly connected components?",
                options: ["Kosaraju's Algorithm", "Prim's Algorithm", "Binary Search", "Heap Sort"],
                answer: 0,
                explanation: "Kosaraju's algorithm finds strongly connected components."
            },
            {
                id: "dsa_h16",
                question: "What is the height of a perfectly balanced binary tree with n nodes asymptotically?",
                options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                answer: 1,
                explanation: "A balanced binary tree has logarithmic height."
            },
            {
                id: "dsa_h17",
                question: "Which data structure is commonly used for range minimum queries with updates?",
                options: ["Segment Tree", "Stack", "Simple Queue", "Trie"],
                answer: 0,
                explanation: "A segment tree supports range queries and updates efficiently."
            },
            {
                id: "dsa_h18",
                question: "What is the purpose of a Fenwick Tree?",
                options: ["Efficient prefix-sum queries and updates", "String matching only", "Graph coloring", "Sorting linked lists"],
                answer: 0,
                explanation: "A Fenwick tree supports prefix-sum queries and point updates efficiently."
            },
            {
                id: "dsa_h19",
                question: "Which string-matching algorithm uses a prefix function to avoid redundant comparisons?",
                options: ["KMP", "Dijkstra", "Prim", "Kruskal"],
                answer: 0,
                explanation: "KMP uses prefix information to skip redundant comparisons."
            },
            {
                id: "dsa_h20",
                question: "What is the average-case time complexity of randomized quicksort?",
                options: ["O(1)", "O(log n)", "O(n log n)", "O(n²)"],
                answer: 2,
                explanation: "Randomized quicksort has expected O(n log n) time complexity."
            }

        ]

    },
      "HTML/CSS": {
    Easy: [
      {
        id: "hc_e1",
        question: "HTML ka full form kya hai?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
        answer: 0,
        explanation: "HTML ka full form Hyper Text Markup Language hai."
      },
      {
        id: "hc_e2",
        question: "HTML document ka main/root element kaun sa hai?",
        options: ["<body>", "<html>", "<head>", "<main>"],
        answer: 1,
        explanation: "<html> poore HTML document ka root element hota hai."
      },
      {
        id: "hc_e3",
        question: "HTML mein heading ke liye kaun sa tag use hota hai?",
        options: ["<p>", "<h1>", "<head>", "<title>"],
        answer: 1,
        explanation: "<h1> sabse important aur badi heading ke liye use hota hai."
      },
      {
        id: "hc_e4",
        question: "HTML mein paragraph banane ke liye kaun sa tag hai?",
        options: ["<para>", "<p>", "<text>", "<pg>"],
        answer: 1,
        explanation: "<p> tag paragraph create karta hai."
      },
      {
        id: "hc_e5",
        question: "HTML mein line break ke liye kaun sa tag use hota hai?",
        options: ["<break>", "<lb>", "<br>", "<hr>"],
        answer: 2,
        explanation: "<br> tag line break create karta hai."
      },
      {
        id: "hc_e6",
        question: "HTML mein hyperlink banane ke liye kaun sa tag use hota hai?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1,
        explanation: "<a> tag hyperlink create karta hai."
      },
      {
        id: "hc_e7",
        question: "HTML mein image add karne ke liye kaun sa tag use hota hai?",
        options: ["<picture>", "<img>", "<image>", "<src>"],
        answer: 1,
        explanation: "<img> tag webpage par image display karta hai."
      },
      {
        id: "hc_e8",
        question: "HTML mein unordered list ke liye kaun sa tag hai?",
        options: ["<ol>", "<ul>", "<li>", "<list>"],
        answer: 1,
        explanation: "<ul> unordered list create karta hai."
      },
      {
        id: "hc_e9",
        question: "HTML mein ordered list ke liye kaun sa tag hai?",
        options: ["<ul>", "<ol>", "<li>", "<dl>"],
        answer: 1,
        explanation: "<ol> numbered list create karta hai."
      },
      {
        id: "hc_e10",
        question: "HTML mein table banane ke liye kaun sa tag hai?",
        options: ["<tab>", "<table>", "<tr>", "<td>"],
        answer: 1,
        explanation: "<table> HTML table create karta hai."
      },
      {
        id: "hc_e11",
        question: "CSS ka full form kya hai?",
        options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"],
        answer: 1,
        explanation: "CSS ka full form Cascading Style Sheets hai."
      },
      {
        id: "hc_e12",
        question: "CSS ka main purpose kya hai?",
        options: ["Database banana", "Webpage ko style karna", "Server banana", "Programming compile karna"],
        answer: 1,
        explanation: "CSS webpage ka layout, colors aur appearance control karta hai."
      },
      {
        id: "hc_e13",
        question: "CSS mein text ka color change karne ke liye kaunsi property hai?",
        options: ["font-color", "text-color", "color", "background"],
        answer: 2,
        explanation: "color property text ka color set karti hai."
      },
      {
        id: "hc_e14",
        question: "CSS mein background color ke liye kaunsi property hai?",
        options: ["bgcolor", "background-color", "color-background", "bg"],
        answer: 1,
        explanation: "background-color element ka background color set karti hai."
      },
      {
        id: "hc_e15",
        question: "CSS mein ID selector kis symbol se start hota hai?",
        options: [".", "#", "*", "&"],
        answer: 1,
        explanation: "ID selector # symbol se start hota hai."
      },
      {
        id: "hc_e16",
        question: "CSS mein class selector kis symbol se start hota hai?",
        options: ["#", ".", "@", "$"],
        answer: 1,
        explanation: "Class selector dot (.) symbol se start hota hai."
      },
      {
        id: "hc_e17",
        question: "CSS mein text bold karne ke liye kaunsi property use hoti hai?",
        options: ["font-style", "font-weight", "text-bold", "weight"],
        answer: 1,
        explanation: "font-weight property text ki thickness control karti hai."
      },
      {
        id: "hc_e18",
        question: "CSS file ka extension kya hota hai?",
        options: [".html", ".js", ".css", ".java"],
        answer: 2,
        explanation: "CSS files ka extension .css hota hai."
      },
      {
        id: "hc_e19",
        question: "HTML mein form banane ke liye kaun sa tag use hota hai?",
        options: ["<input>", "<form>", "<button>", "<label>"],
        answer: 1,
        explanation: "<form> tag user input collect karne ke liye use hota hai."
      },
      {
        id: "hc_e20",
        question: "HTML mein comment likhne ka correct syntax kya hai?",
        options: ["// comment", "/* comment */", "<!-- comment -->", "# comment"],
        answer: 2,
        explanation: "HTML comments <!-- aur --> ke beech likhe jaate hain."
      }
    ],

    Medium: [
      {
        id: "hc_m1",
        question: "HTML5 mein semantic element ka example kaun sa hai?",
        options: ["<div>", "<span>", "<article>", "<b>"],
        answer: 2,
        explanation: "<article> semantic element hai jo meaningful content represent karta hai."
      },
      {
        id: "hc_m2",
        question: "HTML mein external CSS file connect karne ke liye kaun sa tag use hota hai?",
        options: ["<style>", "<css>", "<link>", "<script>"],
        answer: 2,
        explanation: "<link> tag external CSS file connect karta hai."
      },
      {
        id: "hc_m3",
        question: "CSS mein Flexbox activate karne ke liye kaunsi property use hoti hai?",
        options: ["position: flex", "display: flex", "flex: display", "layout: flex"],
        answer: 1,
        explanation: "display: flex; element ko flex container banata hai."
      },
      {
        id: "hc_m4",
        question: "CSS Grid activate karne ke liye kaunsi declaration use hoti hai?",
        options: ["display: grid", "position: grid", "grid: display", "layout: grid"],
        answer: 0,
        explanation: "display: grid; CSS Grid layout activate karta hai."
      },
      {
        id: "hc_m5",
        question: "CSS Box Model mein kaun-kaun se parts hote hain?",
        options: ["Content, Padding, Border, Margin", "Width, Height, Color, Font", "Top, Left, Right, Bottom", "Header, Body, Footer, Main"],
        answer: 0,
        explanation: "CSS Box Model mein content, padding, border aur margin hote hain."
      },
      {
        id: "hc_m6",
        question: "CSS mein element ke andar space dene ke liye kya use hota hai?",
        options: ["Margin", "Padding", "Border", "Outline"],
        answer: 1,
        explanation: "Padding content aur border ke beech ki space hoti hai."
      },
      {
        id: "hc_m7",
        question: "CSS mein elements ke bahar space dene ke liye kya use hota hai?",
        options: ["Padding", "Margin", "Width", "Height"],
        answer: 1,
        explanation: "Margin element ke bahar space create karta hai."
      },
      {
        id: "hc_m8",
        question: "CSS mein position property ki default value kya hai?",
        options: ["relative", "absolute", "static", "fixed"],
        answer: 2,
        explanation: "CSS elements ki default position static hoti hai."
      },
      {
        id: "hc_m9",
        question: "CSS mein responsive design ke liye kaun sa feature use hota hai?",
        options: ["Media Queries", "Text Transform", "Box Shadow", "Font Weight"],
        answer: 0,
        explanation: "Media Queries screen size ke according styles apply karti hain."
      },
      {
        id: "hc_m10",
        question: "HTML mein input field ka default type kya hota hai?",
        options: ["text", "number", "email", "password"],
        answer: 0,
        explanation: "Agar type specify nahi hota, input ka default type text hota hai."
      },
      {
        id: "hc_m11",
        question: "HTML mein form data server ko bhejne ke liye kaun se attribute use hote hain?",
        options: ["src and href", "action and method", "name and id", "class and style"],
        answer: 1,
        explanation: "action destination batata hai aur method request method specify karta hai."
      },
      {
        id: "hc_m12",
        question: "HTML mein navigation section ke liye kaun sa semantic tag hai?",
        options: ["<section>", "<nav>", "<aside>", "<footer>"],
        answer: 1,
        explanation: "<nav> navigation links ke section ko represent karta hai."
      },
      {
        id: "hc_m13",
        question: "CSS mein hover effect ke liye kaun sa pseudo-class use hota hai?",
        options: [":focus", ":active", ":hover", ":visited"],
        answer: 2,
        explanation: ":hover mouse pointer element ke upar aane par style apply karta hai."
      },
      {
        id: "hc_m14",
        question: "CSS mein stacking order control karne ke liye kaunsi property use hoti hai?",
        options: ["display", "z-index", "overflow", "float"],
        answer: 1,
        explanation: "z-index overlapping elements ka stacking order control karta hai."
      },
      {
        id: "hc_m15",
        question: "CSS mein element ko completely hide karne ke liye kya use kar sakte hain?",
        options: ["display: none", "font-size: bold", "color: none", "position: text"],
        answer: 0,
        explanation: "display: none element ko layout se bhi remove kar deta hai."
      },
      {
        id: "hc_m16",
        question: "CSS mein rounded corners ke liye kaunsi property hai?",
        options: ["border-style", "border-radius", "corner-radius", "border-round"],
        answer: 1,
        explanation: "border-radius element ke corners ko round karta hai."
      },
      {
        id: "hc_m17",
        question: "HTML mein character encoding specify karne ke liye kya use hota hai?",
        options: ["<meta charset='UTF-8'>", "<encoding>", "<code>", "<text>"],
        answer: 0,
        explanation: "meta charset UTF-8 document ki character encoding specify karta hai."
      },
      {
        id: "hc_m18",
        question: "CSS mein transition property ka use kya hai?",
        options: ["Page reload karna", "Property changes ko smoothly animate karna", "HTML create karna", "Image insert karna"],
        answer: 1,
        explanation: "transition CSS property changes ko smooth banata hai."
      },
      {
        id: "hc_m19",
        question: "HTML mein label ko input field se connect karne ke liye kya use hota hai?",
        options: ["Label ka for aur input ka id", "Dono ka class same", "Dono ka name same", "Sirf placeholder"],
        answer: 0,
        explanation: "label ka for attribute input ke id se match hona chahiye."
      },
      {
        id: "hc_m20",
        question: "CSS mein variable define karne ke liye custom property kis prefix se start hoti hai?",
        options: ["@@", "$$", "--", "##"],
        answer: 2,
        explanation: "CSS custom properties double hyphen (--) se start hoti hain."
      }
    ],

    Hard: [
      {
        id: "hc_h1",
        question: "CSS specificity mein generally sabse high priority kis selector ki hoti hai?",
        options: ["Element selector", "Class selector", "ID selector", "Universal selector"],
        answer: 2,
        explanation: "Normal selector specificity mein ID selector class aur element selectors se zyada specific hota hai."
      },
      {
        id: "hc_h2",
        question: "CSS mein box-sizing: border-box ka kya effect hota hai?",
        options: ["Padding aur border width/height ke andar include hote hain", "Margin remove ho jata hai", "Element hide ho jata hai", "Width automatically zero ho jati hai"],
        answer: 0,
        explanation: "border-box mein declared width aur height ke andar content, padding aur border include hote hain."
      },
      {
        id: "hc_h3",
        question: "CSS mein position: absolute element normally kis reference ke according position hota hai?",
        options: ["Hamesha viewport", "Nearest positioned ancestor", "Hamesha body", "Nearest sibling"],
        answer: 1,
        explanation: "Absolute element nearest positioned ancestor ke relative place hota hai; agar aisa ancestor na ho to initial containing block use hota hai."
      },
      {
        id: "hc_h4",
        question: "CSS mein 1rem unit kis ke font size par based hota hai?",
        options: ["Parent element", "Root element", "Current element", "Viewport width"],
        answer: 1,
        explanation: "rem unit root HTML element ke font size par based hota hai."
      },
      {
        id: "hc_h5",
        question: "CSS Grid mein repeat(3, 1fr) ka kya meaning hai?",
        options: ["3 rows create karna", "3 equal columns create karna", "3 pixels ka gap", "3 elements hide karna"],
        answer: 1,
        explanation: "repeat(3, 1fr) teen equal fraction-width tracks create karta hai."
      },
      {
        id: "hc_h6",
        question: "CSS mein flex-shrink property ka default value kya hota hai?",
        options: ["0", "1", "2", "auto"],
        answer: 1,
        explanation: "flex items ka default flex-shrink value 1 hota hai."
      },
      {
        id: "hc_h7",
        question: "CSS mein pseudo-element ka example kaun sa hai?",
        options: [":hover", "::before", ":focus", ":active"],
        answer: 1,
        explanation: "::before ek pseudo-element hai jo selected element ke content se pehle generated content add karta hai."
      },
      {
        id: "hc_h8",
        question: "CSS mein overflow: hidden ka kya effect hota hai?",
        options: ["Content delete ho jata hai", "Extra overflowing content clip ho jata hai", "Element bold ho jata hai", "Page reload hota hai"],
        answer: 1,
        explanation: "overflow: hidden box ke bahar jaane wale content ko clip karta hai."
      },
      {
        id: "hc_h9",
        question: "HTML mein defer attribute ka use kya hai?",
        options: ["Script ko remove karna", "HTML parsing ke baad script execute karna", "CSS load karna", "Page ko hide karna"],
        answer: 1,
        explanation: "defer external script ko HTML parsing complete hone ke baad execute karta hai."
      },
      {
        id: "hc_h10",
        question: "HTML mein async aur defer ka main difference kya hai?",
        options: ["Dono bilkul same hain", "async download ke baad jaldi execute hota hai, defer parsing ke baad", "defer CSS ke liye hai", "async HTML tag hai"],
        answer: 1,
        explanation: "async script download hote hi execute ho sakta hai, jabki defer parsing complete hone ke baad execute hota hai."
      },
      {
        id: "hc_h11",
        question: "CSS mein transform: translateX(50px) kya karta hai?",
        options: ["Element ko horizontally move karta hai", "Element rotate karta hai", "Text ko bold karta hai", "Element delete karta hai"],
        answer: 0,
        explanation: "translateX element ko horizontal direction mein move karta hai."
      },
      {
        id: "hc_h12",
        question: "CSS mein @keyframes ka use kis liye hota hai?",
        options: ["Grid create karne ke liye", "Animation define karne ke liye", "HTML form banane ke liye", "Font import karne ke liye"],
        answer: 1,
        explanation: "@keyframes animation ke different stages define karta hai."
      },
      {
        id: "hc_h13",
        question: "CSS mein minmax() function primarily kis layout mein use hota hai?",
        options: ["CSS Grid", "HTML Forms", "JavaScript", "SVG"],
        answer: 0,
        explanation: "minmax() CSS Grid track ke minimum aur maximum size define karta hai."
      },
      {
        id: "hc_h14",
        question: "CSS mein clamp() function ka purpose kya hai?",
        options: ["Value ko minimum aur maximum ke beech responsive rakhna", "Element remove karna", "Image crop karna", "Text translate karna"],
        answer: 0,
        explanation: "clamp() minimum, preferred aur maximum values ke basis par responsive value set karta hai."
      },
      {
        id: "hc_h15",
        question: "HTML mein aria-label ka use kis liye hota hai?",
        options: ["Image resize karna", "Accessible name provide karna", "CSS load karna", "Form submit karna"],
        answer: 1,
        explanation: "aria-label assistive technologies ko element ka accessible name provide karta hai."
      },
      {
        id: "hc_h16",
        question: "CSS mein !important ka use kya karta hai?",
        options: ["Declaration ki priority badhata hai", "Element hide karta hai", "Animation stop karta hai", "HTML validate karta hai"],
        answer: 0,
        explanation: "!important declaration ko cascade mein higher priority deta hai, subject to cascade rules."
      },
      {
        id: "hc_h17",
        question: "CSS mein :nth-child(2) kya select karta hai?",
        options: ["Second child element", "Second parent element", "Second class", "Second page"],
        answer: 0,
        explanation: ":nth-child(2) apne parent ka second child select karta hai."
      },
      {
        id: "hc_h18",
        question: "CSS mein position: sticky ka behavior kya hai?",
        options: ["Element hamesha hidden rahta hai", "Element scroll ke dauran threshold par stick ho sakta hai", "Element document se remove hota hai", "Element hamesha center hota hai"],
        answer: 1,
        explanation: "Sticky positioning normal flow mein rehti hai aur scroll threshold par container ke andar stick kar sakti hai."
      },
      {
        id: "hc_h19",
        question: "HTML mein loading='lazy' ka use kya hai?",
        options: ["Image ko immediately load karna", "Off-screen image loading ko delay karna", "Image ko delete karna", "Image ko compress karna"],
        answer: 1,
        explanation: "Lazy loading off-screen images ko zarurat ke kareeb load karne mein help karta hai."
      },
      {
        id: "hc_h20",
        question: "CSS mein object-fit: cover ka kya effect hota hai?",
        options: ["Image ko container mein stretch karke distort karna", "Image ko aspect ratio maintain karte hue fill karna, zarurat par crop karke", "Image ko hide karna", "Image ko grayscale karna"],
        answer: 1,
        explanation: "object-fit: cover image ko aspect ratio maintain karte hue container fill karata hai; extra part crop ho sakta hai."
      }
    ]
  },
    JavaScript: {
    Easy: [
      {
        id: "js_e1",
        question: "JavaScript ka use mainly kis liye hota hai?",
        options: ["Webpage ko interactive banane ke liye", "Database create karne ke liye", "Operating system banane ke liye", "Hardware design karne ke liye"],
        answer: 0,
        explanation: "JavaScript webpage ko interactive aur dynamic banata hai."
      },
      {
        id: "js_e2",
        question: "JavaScript file ka extension kya hota hai?",
        options: [".java", ".js", ".html", ".css"],
        answer: 1,
        explanation: "JavaScript file ka extension .js hota hai."
      },
      {
        id: "js_e3",
        question: "JavaScript mein variable declare karne ke liye kaun se keywords hain?",
        options: ["int, float", "var, let, const", "define, variable", "string, number"],
        answer: 1,
        explanation: "JavaScript mein var, let aur const se variables declare kar sakte hain."
      },
      {
        id: "js_e4",
        question: "JavaScript mein single-line comment ka syntax kya hai?",
        options: ["<!-- -->", "//", "/* */", "#"],
        answer: 1,
        explanation: "// JavaScript mein single-line comment ke liye use hota hai."
      },
      {
        id: "js_e5",
        question: "JavaScript mein output console par dikhane ke liye kya use hota hai?",
        options: ["print()", "echo()", "console.log()", "display()"],
        answer: 2,
        explanation: "console.log() console mein output display karta hai."
      },
      {
        id: "js_e6",
        question: "JavaScript mein strict equality operator kaun sa hai?",
        options: ["=", "==", "===", "!="],
        answer: 2,
        explanation: "=== value aur data type dono compare karta hai."
      },
      {
        id: "js_e7",
        question: "JavaScript mein array create karne ke liye kaun se brackets use hote hain?",
        options: ["{}", "[]", "()", "<>"],
        answer: 1,
        explanation: "Square brackets [] se array create hota hai."
      },
      {
        id: "js_e8",
        question: "JavaScript mein function declare karne ke liye kaun sa keyword use hota hai?",
        options: ["method", "function", "define", "func"],
        answer: 1,
        explanation: "function keyword se function declare hota hai."
      },
      {
        id: "js_e9",
        question: "JavaScript mein string ko kis type ke data ke roop mein use kiya jata hai?",
        options: ["Text", "Number", "Boolean", "Object only"],
        answer: 0,
        explanation: "String text data represent karti hai."
      },
      {
        id: "js_e10",
        question: "JavaScript mein Boolean ki possible values kya hain?",
        options: ["0 and 1 only", "Yes and No", "true and false", "On and Off"],
        answer: 2,
        explanation: "Boolean data type ki values true aur false hoti hain."
      },
      {
        id: "js_e11",
        question: "JavaScript mein remainder find karne ke liye kaun sa operator hai?",
        options: ["/", "*", "%", "+"],
        answer: 2,
        explanation: "% operator division ka remainder return karta hai."
      },
      {
        id: "js_e12",
        question: "JavaScript mein array ki length find karne ke liye kya use hota hai?",
        options: [".size", ".count", ".length", ".total"],
        answer: 2,
        explanation: "array.length array mein elements ki count return karta hai."
      },
      {
        id: "js_e13",
        question: "JavaScript mein decision making ke liye kaun sa statement use hota hai?",
        options: ["if", "repeat", "print", "include"],
        answer: 0,
        explanation: "if statement condition ke basis par code execute karta hai."
      },
      {
        id: "js_e14",
        question: "JavaScript mein loop ka example kaun sa hai?",
        options: ["for", "class", "return", "const"],
        answer: 0,
        explanation: "for loop code ko repeatedly execute karta hai."
      },
      {
        id: "js_e15",
        question: "JavaScript mein user se input lene ke liye browser kaun sa function provide karta hai?",
        options: ["alert()", "prompt()", "console.log()", "confirm()"],
        answer: 1,
        explanation: "prompt() browser dialog ke through user se input leta hai."
      },
      {
        id: "js_e16",
        question: "JavaScript mein alert message dikhane ke liye kya use hota hai?",
        options: ["alert()", "message()", "show()", "print()"],
        answer: 0,
        explanation: "alert() browser mein message dialog display karta hai."
      },
      {
        id: "js_e17",
        question: "JavaScript mein object kis format mein data store karta hai?",
        options: ["Key-value pairs", "Only numbers", "Only strings", "Rows and columns"],
        answer: 0,
        explanation: "JavaScript objects properties ko key-value pairs mein store karte hain."
      },
      {
        id: "js_e18",
        question: "JavaScript mein string ko number mein convert karne ke liye kya use kar sakte hain?",
        options: ["Number()", "String()", "Boolean()", "Array()"],
        answer: 0,
        explanation: "Number() value ko number mein convert karne ki koshish karta hai."
      },
      {
        id: "js_e19",
        question: "JavaScript mein DOM ka full form kya hai?",
        options: ["Data Object Method", "Document Object Model", "Digital Ordinance Model", "Document Oriented Method"],
        answer: 1,
        explanation: "DOM ka full form Document Object Model hai."
      },
      {
        id: "js_e20",
        question: "JavaScript ko HTML mein commonly kaun se tag se include karte hain?",
        options: ["<style>", "<script>", "<javascript>", "<code>"],
        answer: 1,
        explanation: "<script> tag JavaScript code include karne ke liye use hota hai."
      }
    ],

    Medium: [
      {
        id: "js_m1",
        question: "JavaScript mein let aur const ka scope generally kya hota hai?",
        options: ["Global only", "Function scope only", "Block scope", "Class scope only"],
        answer: 2,
        explanation: "let aur const block-scoped declarations hain."
      },
      {
        id: "js_m2",
        question: "JavaScript mein typeof operator ka use kya hai?",
        options: ["Variable delete karna", "Data type check karna", "Value increment karna", "Function create karna"],
        answer: 1,
        explanation: "typeof operator operand ka type batata hai."
      },
      {
        id: "js_m3",
        question: "JavaScript mein push() method kya karta hai?",
        options: ["Array ke end mein element add karta hai", "First element remove karta hai", "Array reverse karta hai", "Array sort karta hai"],
        answer: 0,
        explanation: "push() array ke end mein ek ya adhik elements add karta hai."
      },
      {
        id: "js_m4",
        question: "JavaScript mein pop() method kya karta hai?",
        options: ["Start mein element add karta hai", "Last element remove karta hai", "Array copy karta hai", "Array search karta hai"],
        answer: 1,
        explanation: "pop() array ka last element remove karke return karta hai."
      },
      {
        id: "js_m5",
        question: "JavaScript mein map() method ka main purpose kya hai?",
        options: ["Array ko delete karna", "Har element par function apply karke new array banana", "Array ko freeze karna", "Only last element return karna"],
        answer: 1,
        explanation: "map() har element par callback chalakar new array return karta hai."
      },
      {
        id: "js_m6",
        question: "JavaScript mein filter() method kya return karta hai?",
        options: ["Original array only", "Condition pass karne wale elements ka new array", "Always Boolean", "Single number"],
        answer: 1,
        explanation: "filter() condition satisfy karne wale elements ka new array banata hai."
      },
      {
        id: "js_m7",
        question: "JavaScript mein === aur == mein kya difference hai?",
        options: ["Koi difference nahi", "=== type bhi check karta hai, == coercion ke saath compare kar sakta hai", "== type check karta hai aur === nahi", "Dono assignment operators hain"],
        answer: 1,
        explanation: "Strict equality === type conversion kiye bina value aur type compare karta hai."
      },
      {
        id: "js_m8",
        question: "JavaScript mein NaN ka full form kya hai?",
        options: ["Not a Number", "New and Number", "Null as Number", "Negative and Null"],
        answer: 0,
        explanation: "NaN ka matlab Not-a-Number hota hai."
      },
      {
        id: "js_m9",
        question: "JavaScript mein DOM element select karne ke liye ID ke through kaunsa method use hota hai?",
        options: ["getElementById()", "getElementsByClass()", "queryAll()", "selectId()"],
        answer: 0,
        explanation: "document.getElementById() specified ID wala element return karta hai."
      },
      {
        id: "js_m10",
        question: "JavaScript mein addEventListener() ka use kya hai?",
        options: ["CSS add karna", "Event handler register karna", "Array sort karna", "Variable declare karna"],
        answer: 1,
        explanation: "addEventListener() element par event listener register karta hai."
      },
      {
        id: "js_m11",
        question: "JavaScript mein JSON ka full form kya hai?",
        options: ["Java Standard Object Notation", "JavaScript Object Notation", "Java Source Open Network", "JavaScript Online Network"],
        answer: 1,
        explanation: "JSON ka full form JavaScript Object Notation hai."
      },
      {
        id: "js_m12",
        question: "JavaScript mein template literals ke liye kaun se symbols use hote hain?",
        options: ["Single quotes", "Double quotes", "Backticks", "Parentheses"],
        answer: 2,
        explanation: "Template literals backticks (`) ke andar likhe jaate hain."
      },
      {
        id: "js_m13",
        question: "JavaScript mein arrow function ka correct syntax kaun sa hai?",
        options: ["function => {}", "() => {}", "-> {}", "arrow() {}"],
        answer: 1,
        explanation: "() => {} arrow function ka basic syntax hai."
      },
      {
        id: "js_m14",
        question: "JavaScript mein Math.random() kis range mein number deta hai?",
        options: ["0 se 1 tak, 1 excluded", "1 se 10 tak", "-1 se 1 tak", "0 se 100 tak"],
        answer: 0,
        explanation: "Math.random() 0 inclusive aur 1 exclusive range mein pseudo-random number deta hai."
      },
      {
        id: "js_m15",
        question: "JavaScript mein setTimeout() ka use kya hai?",
        options: ["Repeatedly function run karna", "Specified delay ke baad function schedule karna", "Page close karna", "Variable reset karna"],
        answer: 1,
        explanation: "setTimeout() specified delay ke baad callback execute karne ke liye schedule karta hai."
      },
      {
        id: "js_m16",
        question: "JavaScript mein setInterval() ka use kya hai?",
        options: ["Function ko interval par repeatedly schedule karna", "Function ko delete karna", "Array create karna", "HTML parse karna"],
        answer: 0,
        explanation: "setInterval() callback ko specified interval par repeatedly schedule karta hai."
      },
      {
        id: "js_m17",
        question: "JavaScript mein Promise ki common states kaun si hain?",
        options: ["Start, Stop, Pause", "Pending, Fulfilled, Rejected", "Open, Close, Wait", "True, False, Null"],
        answer: 1,
        explanation: "Promise ki states pending, fulfilled aur rejected hoti hain."
      },
      {
        id: "js_m18",
        question: "JavaScript mein localStorage ka use kya hai?",
        options: ["Temporary variable store karna", "Browser mein data persistently store karna", "Server create karna", "CSS apply karna"],
        answer: 1,
        explanation: "localStorage browser mein key-value data ko sessions ke across store karta hai."
      },
      {
        id: "js_m19",
        question: "JavaScript mein preventDefault() ka use kya hai?",
        options: ["Default browser action rokna", "Event create karna", "Element delete karna", "Page reload force karna"],
        answer: 0,
        explanation: "preventDefault() event ka default browser behavior prevent karta hai."
      },
      {
        id: "js_m20",
        question: "JavaScript mein spread operator ka symbol kya hai?",
        options: ["**", "...", "&&", "??"],
        answer: 1,
        explanation: "Three dots (...) spread syntax ke liye use hote hain."
      }
    ],

    Hard: [
      {
        id: "js_h1",
        question: "JavaScript mein closure kya hota hai?",
        options: ["Function ke saath uska lexical environment yaad rehna", "Loop ko stop karna", "Object delete karna", "Variable ko null karna"],
        answer: 0,
        explanation: "Closure function ko uske outer lexical scope ke variables access karne deta hai, even after outer function has finished."
      },
      {
        id: "js_h2",
        question: "JavaScript mein hoisting ka kya meaning hai?",
        options: ["Code ko delete karna", "Declarations ko execution se pehle process karna", "Function ko repeat karna", "HTML ko style karna"],
        answer: 1,
        explanation: "Hoisting JavaScript execution context mein declarations ko unke scope ke start par process karne ke behavior ko describe karta hai."
      },
      {
        id: "js_h3",
        question: "JavaScript mein event bubbling kya hai?",
        options: ["Event child se parent ki taraf propagate hota hai", "Event sirf window par hota hai", "Event delete ho jata hai", "Event network par send hota hai"],
        answer: 0,
        explanation: "Event bubbling mein event target se ancestor elements ki taraf propagate hota hai."
      },
      {
        id: "js_h4",
        question: "JavaScript mein event delegation ka main benefit kya hai?",
        options: ["Har child par separate listener zaroori hota hai", "Parent listener se multiple child events handle kar sakte hain", "Events automatically delete hote hain", "DOM ki zarurat nahi hoti"],
        answer: 1,
        explanation: "Event delegation parent par listener laga kar child events handle karne deta hai."
      },
      {
        id: "js_h5",
        question: "JavaScript mein async function kya return karta hai?",
        options: ["Always string", "Promise", "Only Boolean", "DOM element"],
        answer: 1,
        explanation: "Async function hamesha Promise return karta hai."
      },
      {
        id: "js_h6",
        question: "JavaScript mein await keyword kahan valid hota hai?",
        options: ["Har CSS file mein", "Async function mein aur supported module contexts mein", "Only loops mein", "Only objects mein"],
        answer: 1,
        explanation: "await async functions ke andar aur supported top-level module context mein use ho sakta hai."
      },
      {
        id: "js_h7",
        question: "JavaScript mein Promise.all() kab reject hota hai?",
        options: ["Jab sab promises fulfill ho jaayein", "Jab input ka koi promise reject ho", "Jab input empty ho", "Kabhi reject nahi hota"],
        answer: 1,
        explanation: "Promise.all() fail-fast behavior rakhta hai aur kisi input promise ke reject hone par reject ho jata hai."
      },
      {
        id: "js_h8",
        question: "JavaScript mein shallow copy ka matlab kya hai?",
        options: ["Nested objects bhi deeply copy hote hain", "Top-level properties copy hoti hain, nested references shared reh sakte hain", "Object delete ho jata hai", "Sirf first property copy hoti hai"],
        answer: 1,
        explanation: "Shallow copy nested objects ko recursively copy nahi karti; unke references shared reh sakte hain."
      },
      {
        id: "js_h9",
        question: "JavaScript mein Object.freeze() ka basic purpose kya hai?",
        options: ["Object ki existing properties ko modify karne se rokna", "Object ko array banana", "Object ko JSON banana", "Object ko delete karna"],
        answer: 0,
        explanation: "Object.freeze() object ko shallowly freeze karta hai, jisse existing properties add, remove ya reassign nahi ki ja sakti."
      },
      {
        id: "js_h10",
        question: "JavaScript mein this keyword ka value generally kis par depend karta hai?",
        options: ["Only variable name", "Function ke call context par", "Only file extension", "Only HTML title"],
        answer: 1,
        explanation: "Normal functions mein this ka value call-site par depend karta hai; arrow functions surrounding this inherit karte hain."
      },
      {
        id: "js_h11",
        question: "JavaScript mein prototype ka use kya hai?",
        options: ["Inheritance aur shared properties/methods provide karna", "CSS compile karna", "Database delete karna", "HTML comments create karna"],
        answer: 0,
        explanation: "Prototype chain JavaScript objects ko properties aur methods inherit karne deti hai."
      },
      {
        id: "js_h12",
        question: "JavaScript mein debouncing ka purpose kya hai?",
        options: ["Har event par immediately function chalana", "Events rukne ke baad function ko chalana", "Function ko permanently stop karna", "Promise reject karna"],
        answer: 1,
        explanation: "Debouncing rapid events ke baad quiet period milne par function execute karta hai."
      },
      {
        id: "js_h13",
        question: "JavaScript mein throttling ka purpose kya hai?",
        options: ["Function execution ko time interval ke hisaab se limit karna", "Function ko copy karna", "Array ko reverse karna", "Variable ko freeze karna"],
        answer: 0,
        explanation: "Throttling ensure karta hai ki function ek specified time interval mein limited baar execute ho."
      },
      {
        id: "js_h14",
        question: "JavaScript mein event loop ka role kya hai?",
        options: ["CSS properties change karna", "Call stack aur queued callbacks ke execution ko coordinate karna", "HTML tags create karna", "Database connection banana"],
        answer: 1,
        explanation: "Event loop call stack aur task queues ke beech coordination karta hai."
      },
      {
        id: "js_h15",
        question: "JavaScript mein Symbol data type ki important property kya hai?",
        options: ["Har Symbol unique hota hai", "Symbol hamesha number hota hai", "Symbol array hota hai", "Symbol sirf string store karta hai"],
        answer: 0,
        explanation: "Symbol primitive values hote hain aur separately created symbols unique hote hain."
      },
      {
        id: "js_h16",
        question: "JavaScript mein Map object kya store karta hai?",
        options: ["Only strings", "Key-value pairs", "Only array indexes", "Only functions"],
        answer: 1,
        explanation: "Map key-value pairs store karta hai aur keys ke roop mein different value types allow karta hai."
      },
      {
        id: "js_h17",
        question: "JavaScript mein Set object ki main property kya hai?",
        options: ["Duplicate values automatically store karta hai", "Unique values store karta hai", "Only key-value pairs rakhta hai", "Only strings accept karta hai"],
        answer: 1,
        explanation: "Set collection mein each value unique hoti hai."
      },
      {
        id: "js_h18",
        question: "JavaScript mein optional chaining operator kaun sa hai?",
        options: ["??", "?.", "!!", "=>"],
        answer: 1,
        explanation: "Optional chaining ?. null ya undefined reference par property access ke dauran error se bachata hai."
      },
      {
        id: "js_h19",
        question: "JavaScript mein nullish coalescing operator kaun sa hai?",
        options: ["||", "&&", "??", "==="],
        answer: 2,
        explanation: "?? operator right-hand value tab return karta hai jab left-hand value null ya undefined ho."
      },
      {
        id: "js_h20",
        question: "JavaScript mein ES Modules mein named export ko import karne ka syntax kya hai?",
        options: ["import { name } from './file.js';", "include name from './file.js';", "require { name } './file.js';", "load name from './file.js';"],
        answer: 0,
        explanation: "Named exports ko curly braces ke saath import kiya jata hai."
      }
    ]
  }
};

window.questionBank = questionBank;
