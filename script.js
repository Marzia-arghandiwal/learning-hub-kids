document.addEventListener('DOMContentLoaded', function () {

    const localQuestionBank = [
        {
            id: 1,
            category: "Qur'an Recitation",
            question: "Which letter is pronounced from the lips?",
            options: [
                { text: "Ba (ب)", correct: true },
                { text: "Kha (خ)", correct: false },
                { text: "Ain (ع)", correct: false },
                { text: "Tha (ث)", correct: false }
            ],
            explanation: "The letter Ba (ب) is pronounced using the lips."
        },

        {
            id: 2,
            category: "Short Surahs",
            question: "Which Surah begins with 'Qul Huwa Allahu Ahad'?",
            options: [
                { text: "Surah Al-Falaq", correct: false },
                { text: "Surah An-Naas", correct: false },
                { text: "Surah Al-Ikhlas", correct: true },
                { text: "Surah Al-Fatiha", correct: false }
            ],
            explanation: "Surah Al-Ikhlas begins with 'Qul Huwa Allahu Ahad'."
        },

        {
            id: 3,
            category: "Islamic Manners",
            question: "What should you say when receiving a gift?",
            options: [
                { text: "Please", correct: false },
                { text: "Thank you", correct: false },
                { text: "JazakAllahu Khairan", correct: true },
                { text: "Bye", correct: false }
            ],
            explanation: "Muslims say 'JazakAllahu Khairan'."
        },

        {
            id: 4,
            category: "Qur'an Knowledge",
            question: "How many Surahs are in the Qur'an?",
            options: [
                { text: "99", correct: false },
                { text: "114", correct: true },
                { text: "120", correct: false },
                { text: "80", correct: false }
            ],
            explanation: "The Qur'an has 114 Surahs."
        },

        {
            id: 5,
            category: "Prophets",
            question: "Who was the last Prophet?",
            options: [
                { text: "Prophet Isa (AS)", correct: false },
                { text: "Prophet Musa (AS)", correct: false },
                { text: "Prophet Muhammad ﷺ", correct: true },
                { text: "Prophet Nuh (AS)", correct: false }
            ],
            explanation: "Prophet Muhammad ﷺ is the final messenger."
        }
    ];

    let questions = [...localQuestionBank];
    let currentQuestionIndex = 0;
    let userAnswers = [];
    let score = 0;

    // DOM
    const generateBtn = document.getElementById('generateQuestions');
    const questionsSection = document.getElementById('questionsSection');
    const questionNumber = document.querySelector('.question-number');
    const questionCategory = document.querySelector('.question-category');
    const questionText = document.querySelector('.question-text');
    const optionsContainer = document.querySelector('.options-container');
    const feedbackCorrect = document.querySelector('.feedback.correct');
    const feedbackIncorrect = document.querySelector('.feedback.incorrect');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const scoreContainer = document.getElementById('scoreContainer');
    const scoreValue = document.querySelector('.score-value');
    const tryAgainBtn = document.getElementById('tryAgainBtn');

    function initQuiz() {
        currentQuestionIndex = 0;
        userAnswers = new Array(questions.length).fill(null);
        score = 0;
        updateQuestion();
        questionsSection.classList.remove('hidden');
        scoreContainer.classList.add('hidden');
    }

    function updateQuestion() {
        const q = questions[currentQuestionIndex];

        questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
        questionCategory.textContent = q.category;
        questionText.textContent = q.question;

        optionsContainer.innerHTML = '';
        q.options.forEach((opt, idx) => {
            const el = document.createElement('div');
            el.className = 'option';
            el.textContent = opt.text;
            el.dataset.correct = opt.correct;

            el.addEventListener('click', () => selectOption(el));
            optionsContainer.appendChild(el);
        });

        feedbackCorrect.style.display = 'none';
        feedbackIncorrect.style.display = 'none';

        prevBtn.disabled = currentQuestionIndex === 0;
        nextBtn.disabled = currentQuestionIndex === questions.length - 1;

        if (userAnswers[currentQuestionIndex] !== null) {
            const ops = document.querySelectorAll('.option');
            ops[userAnswers[currentQuestionIndex]].classList.add('selected');
        }
    }

    function selectOption(selected) {
        const ops = document.querySelectorAll('.option');
        ops.forEach(o => o.classList.remove('selected'));
        selected.classList.add('selected');
        userAnswers[currentQuestionIndex] = Array.from(ops).indexOf(selected);
    }

    function showFeedback() {
        const q = questions[currentQuestionIndex];
        const selectedIndex = userAnswers[currentQuestionIndex];

        if (selectedIndex === null) return;

        const correct = q.options[selectedIndex].correct;

        if (correct) {
            feedbackCorrect.style.display = 'block';
            feedbackIncorrect.style.display = 'none';
        } else {
            feedbackCorrect.style.display = 'none';
            feedbackIncorrect.style.display = 'block';
            feedbackIncorrect.innerHTML =
                `<strong>Not quite!</strong> Correct: ${q.options.find(o => o.correct).text}. ${q.explanation}`;
        }

        document.querySelectorAll('.option').forEach(option => {
            if (option.dataset.correct === "true") option.classList.add('correct');
            else if (option.classList.contains('selected')) option.classList.add('incorrect');
        });
    }

    function showScore() {
        score = questions.filter((q, i) =>
            userAnswers[i] !== null && q.options[userAnswers[i]].correct
        ).length;

        scoreValue.textContent = `${score}/${questions.length}`;
        scoreContainer.classList.remove('hidden');
    }

    function generateLocalQuestions() {
        questions = [...localQuestionBank].sort(() => Math.random() - 0.5).slice(0, 5);
        initQuiz();
    }

    generateBtn.addEventListener('click', generateLocalQuestions);
    prevBtn.addEventListener('click', () => {
        if (currentQuestionIndex > 0) { currentQuestionIndex--; updateQuestion(); }
    });

    nextBtn.addEventListener('click', () => {
        if (currentQuestionIndex < questions.length - 1) { currentQuestionIndex++; updateQuestion(); }
    });

    submitBtn.addEventListener('click', () => {
        if (userAnswers[currentQuestionIndex] === null) {
            alert("Select an answer first!");
            return;
        }
        showFeedback();
        if (currentQuestionIndex === questions.length - 1) showScore();
    });

    tryAgainBtn.addEventListener('click', generateLocalQuestions);

    initQuiz();
});


