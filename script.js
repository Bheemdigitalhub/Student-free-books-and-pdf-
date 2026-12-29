
/* ==================================
   1. COURSE DATA
================================== */

const courses = [

    {
        name: "UPSSSC PET Preparation",
        icon: "📚",
        description: "Complete PET preparation with notes and MCQs."
    },

    {
        name: "Mathematics",
        icon: "📐",
        description: "Maths formulas, concepts and practice questions."
    },

    {
        name: "Reasoning",
        icon: "🧠",
        description: "Logical reasoning and problem solving."
    },

    {
        name: "General Knowledge",
        icon: "🌍",
        description: "History, Geography and General Awareness."
    },

    {
        name: "General Science",
        icon: "🔬",
        description: "Physics, Chemistry and Biology."
    },

    {
        name: "English Grammar",
        icon: "📘",
        description: "English grammar and vocabulary."
    },

    {
        name: "Hindi Grammar",
        icon: "📖",
        description: "Hindi grammar and literature."
    },

    {
        name: "Computer Science",
        icon: "💻",
        description: "Computer fundamentals and programming."
    },

    {
        name: "Web Development",
        icon: "🌐",
        description: "Learn HTML, CSS and JavaScript."
    }

];


/* ==================================
   2. DISPLAY COURSES
================================== */

const courseGrid =
    document.getElementById("courseGrid");

const noCourses =
    document.getElementById("noCourses");


function displayCourses(courseList) {

    courseGrid.innerHTML = "";

    noCourses.hidden = courseList.length !== 0;

    courseList.forEach(function(course) {

        const card = document.createElement("div");

        card.className = "course-card";

        const icon = document.createElement("div");
        icon.className = "course-icon";
        icon.textContent = course.icon;

        const title = document.createElement("h3");
        title.textContent = course.name;

        const description = document.createElement("p");
        description.textContent = course.description;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Explore Course →";

        button.addEventListener("click", function() {

            alert(
                course.name +
                " course will be available here soon!"
            );

        });

        card.appendChild(icon);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(button);

        courseGrid.appendChild(card);

    });

}


/* ==================================
   3. COURSE SEARCH
================================== */

const searchInput =
    document.getElementById("courseSearch");

const searchButton =
    document.getElementById("searchBtn");


function searchCourses() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const filteredCourses = courses.filter(function(course) {

        return (
            course.name.toLowerCase().includes(searchText) ||
            course.description.toLowerCase().includes(searchText)
        );

    });

    displayCourses(filteredCourses);

}


searchButton.addEventListener("click", searchCourses);

searchInput.addEventListener("input", searchCourses);


// Show all courses when page opens

displayCourses(courses);


/* ==================================
   4. BOOKS AND NOTES BUTTONS
================================== */

const resourceButtons =
    document.querySelectorAll(".resource-btn");


resourceButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const resourceName =
            button.dataset.resource;

        alert(
            resourceName +
            " will be available for free soon!"
        );

    });

});


/* ==================================
   5. QUIZ QUESTIONS
================================== */

const questions = [

    {
        question: "भारत का संविधान कब लागू हुआ था?",

        options: [
            "15 अगस्त 1947",
            "26 जनवरी 1950",
            "26 नवंबर 1949",
            "2 अक्टूबर 1950"
        ],

        answer: 1
    },

    {
        question: "भारत की राजधानी क्या है?",

        options: [
            "Mumbai",
            "Kolkata",
            "New Delhi",
            "Chennai"
        ],

        answer: 2
    },

    {
        question: "HTML का पूरा नाम क्या है?",

        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],

        answer: 0
    },

    {
        question: "भारत का राष्ट्रीय पशु कौन है?",

        options: [
            "शेर",
            "हाथी",
            "बाघ",
            "घोड़ा"
        ],

        answer: 2
    },

    {
        question: "JavaScript का मुख्य उपयोग क्या है?",

        options: [
            "वेबसाइट को Interactive बनाना",
            "केवल फोटो बनाना",
            "केवल वीडियो देखना",
            "केवल प्रिंट करना"
        ],

        answer: 0
    }

];


/* ==================================
   6. QUIZ VARIABLES
================================== */

let currentQuestion = 0;

let score = 0;

let answered = false;


const questionElement =
    document.getElementById("question");

const optionsElement =
    document.getElementById("options");

const resultElement =
    document.getElementById("quizResult");

const nextButton =
    document.getElementById("nextBtn");

const questionCount =
    document.getElementById("questionCount");


/* ==================================
   7. SHOW QUESTION
================================== */

function showQuestion() {

    answered = false;

    const current =
        questions[currentQuestion];

    questionCount.textContent =
        "Question " + (currentQuestion + 1) +
        " / " + questions.length;

    questionElement.textContent =
        current.question;

    optionsElement.innerHTML = "";

    resultElement.textContent = "";

    nextButton.hidden = true;

    current.options.forEach(function(option, index) {

        const button =
            document.createElement("button");

        button.className = "option-btn";

        button.textContent = option;

        button.addEventListener("click", function() {

            checkAnswer(index);

        });

        optionsElement.appendChild(button);

    });

}


/* ==================================
   8. CHECK ANSWER
================================== */

function checkAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const correctAnswer =
        questions[currentQuestion].answer;

    const buttons =
        optionsElement.querySelectorAll("button");


    buttons.forEach(function(button, index) {

        button.disabled = true;

        if (index === correctAnswer) {

            button.classList.add("correct");

        }

        if (
            index === selectedIndex &&
            index !== correctAnswer
        ) {

            button.classList.add("wrong");

        }

    });


    if (selectedIndex === correctAnswer) {

        score++;

        resultElement.textContent =
            "Correct Answer! 🎉";

    } else {

        resultElement.textContent =
            "Wrong Answer! सही उत्तर हरे रंग में है।";

    }


    nextButton.hidden = false;

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "View Final Result"
        : "Next Question →";

}


/* ==================================
   9. NEXT QUESTION
================================== */

nextButton.addEventListener("click", function() {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        showResult();

    }

});


/* ==================================
   10. SHOW FINAL RESULT
================================== */

function showResult() {

    questionCount.textContent = "Quiz Completed";

    questionElement.textContent =
        "Congratulations! 🏆";

    optionsElement.innerHTML = "";

    const scoreHeading =
        document.createElement("h2");

    scoreHeading.textContent =
        "Your Score: " + score + " / " + questions.length;

    const percentage =
        Math.round((score / questions.length) * 100);

    const percentageText =
        document.createElement("p");

    percentageText.textContent =
        "Percentage: " + percentage + "%";

    optionsElement.appendChild(scoreHeading);

    optionsElement.appendChild(percentageText);

    resultElement.textContent =
        "Keep Learning and Keep Growing!";


    nextButton.textContent = "Try Again";

    nextButton.hidden = false;

    nextButton.onclick = function() {

        currentQuestion = 0;

        score = 0;

        nextButton.onclick = null;

        showQuestion();

    };

}


/* ==================================
   11. MOBILE NAVIGATION
================================== */

const menuBtn =
    document.getElementById("menuBtn");

const navigation =
    document.getElementById("navigation");


menuBtn.addEventListener("click", function() {

    navigation.classList.toggle("active");

});


navigation.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navigation.classList.remove("active");

    });

});


/* ==================================
   12. WEBSITE LOADED
================================== */

console.log(
    "Student Free Book Website Loaded Successfully!"
);

console.log(
    "Welcome to Free Education for Every Student!"
);
