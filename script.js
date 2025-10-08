document.addEventListener('DOMContentLoaded', () => {
    const idiomQuestionElement = document.getElementById('idiom-question');
    const optionsContainer = document.getElementById('options-container');
    const feedbackContainer = document.getElementById('feedback-container');
    const nextButton = document.getElementById('next-button');
    const scoreElement = document.getElementById('score');

    let score = 0;
    let currentIdiomIndex = 0;

    const idioms = [
        { idiom: "一舉兩得", missing: 2, options: ["兩", "三", "四"] },
        { idiom: "畫龍點睛", missing: 3, options: ["睛", "眼", "目"] },
        { idiom: "對牛彈琴", missing: 1, options: ["牛", "馬", "羊"] },
        { idiom: "画蛇添足", missing: 2, options: ["添", "加", "增"] },
        { idiom: "守株待兔", missing: 3, options: ["兔", "鼠", "貓"] }
    ];

    function loadIdiom() {
        feedbackContainer.textContent = '';
        feedbackContainer.className = '';
        nextButton.style.visibility = 'hidden';
        optionsContainer.innerHTML = '';

        if (currentIdiomIndex >= idioms.length) {
            idiomQuestionElement.textContent = '遊戲結束！';
            return;
        }

        const current = idioms[currentIdiomIndex];
        let questionHTML = '';
        for (let i = 0; i < current.idiom.length; i++) {
            if (i === current.missing) {
                questionHTML += '<span class="placeholder"></span>';
            } else {
                questionHTML += `<span>${current.idiom[i]}</span>`;
            }
        }
        idiomQuestionElement.innerHTML = questionHTML;

        current.options.sort(() => Math.random() - 0.5).forEach(option => {
            const optionElement = document.createElement('div');
            optionElement.classList.add('option');
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => checkAnswer(option, current.idiom[current.missing]));
            optionsContainer.appendChild(optionElement);
        });
    }

    function checkAnswer(selectedOption, correctOption) {
        // Disable further clicks
        document.querySelectorAll('.option').forEach(opt => opt.style.pointerEvents = 'none');

        if (selectedOption === correctOption) {
            feedbackContainer.textContent = '正確！';
            feedbackContainer.classList.add('correct');
            score += 10;
            scoreElement.textContent = score;
            // Visually confirm the correct choice
            idiomQuestionElement.querySelector('.placeholder').outerHTML = `<span style="color: #28a745;">${correctOption}</span>`;
        } else {
            feedbackContainer.textContent = `錯誤，正確答案是: ${correctOption}`;
            feedbackContainer.classList.add('incorrect');
            // Show the correct answer
            idiomQuestionElement.querySelector('.placeholder').outerHTML = `<span style="color: #dc3545;">${correctOption}</span>`;
        }
        nextButton.style.visibility = 'visible';
    }

    nextButton.addEventListener('click', () => {
        currentIdiomIndex++;
        loadIdiom();
    });

    loadIdiom();
});
