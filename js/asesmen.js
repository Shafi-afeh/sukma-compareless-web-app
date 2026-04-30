document.addEventListener('DOMContentLoaded', function() {
    const questions = [
        { id: 1, text: "Saya sering membandingkan diri saya dengan orang lain tentang apa yang saya capai dalam hidup", reverse: false },
        { id: 2, text: "Jika saya mau belajar lebih tentang sesuatu, saya mencoba untuk mencari tahu dulu apa yang orang pikirkan tentang hal itu", reverse: false },
        { id: 3, text: "Saya selalu memperhatikan bagaimana saya melakukan sesuatu dan membandingkan dengan orang lain", reverse: false },
        { id: 4, text: "Saya sering membandingkan apa yang dilakukan orang yang saya sayangi (misalnya, pacar, anggota keluarga, dll.) dengan apa yang dilakukan orang lain", reverse: false },
        { id: 5, text: "Saya selalu ingin tahu apa yang orang lain akan lakukan jika berada di situasi yang sama", reverse: false },
        { id: 6, text: "Saya bukan tipe orang yang sering membanding-bandingkan diri saya dengan orang lain", reverse: true },
        { id: 7, text: "Jika saya ingin mencari tahu seberapa baik saya melakukan sesuatu, saya membandingkan apa yang telah saya lakukan dengan apa yang telah orang lain lakukan", reverse: false },
        { id: 8, text: "Saya selalu mencoba untuk mencari tahu mengenai permasalahan orang lain yang sama seperti saya", reverse: false },
        { id: 9, text: "Saya suka saling berbincang dengan orang lain tentang opini dan pengalaman", reverse: false },
        { id: 10, text: "Saya tidak pernah mempertimbangkan situasi hidup saya yang berhubungan dengan orang lain", reverse: true },
        { id: 11, text: "Saya sering membandingkan kinerja sosial saya (seperti kemampuan bersosialisasi, popularitas) dengan orang lain", reverse: false }
    ];

    let currentQuestion = 0;
    let answers = {};

    const questionText = document.getElementById('questionText');
    const pageInfo = document.getElementById('pageInfo');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const btnSelanjutnya = document.getElementById('btnSelanjutnya');
    const optionInputs = document.querySelectorAll('.option-input');

    function renderQuestion() {
        const q = questions[currentQuestion];
        questionText.textContent = q.text;
        pageInfo.textContent = `${currentQuestion + 1} dari ${questions.length}`;
        
        prevBtn.disabled = currentQuestion === 0;
        nextBtn.disabled = currentQuestion === questions.length - 1;
        
        // Reset all radio buttons and remove selected styling
        optionInputs.forEach(input => {
            input.checked = false;
        });
        document.querySelectorAll('.option-item').forEach(item => {
            item.classList.remove('selected');
        });
        
        // Check previously selected answer and restore styling
        if (answers[q.id]) {
            const savedValue = answers[q.id];
            optionInputs.forEach(input => {
                if (parseInt(input.value) === savedValue) {
                    input.checked = true;
                    input.closest('.option-item').classList.add('selected');
                }
            });
        }
        
        // Update button text for last question
        if (currentQuestion === questions.length - 1) {
            btnSelanjutnya.textContent = 'Lihat Hasil';
        } else {
            btnSelanjutnya.textContent = 'Selanjutnya';
        }
    }

    function selectAnswer(value) {
        answers[questions[currentQuestion].id] = parseInt(value);
        
        // Visual feedback - add selected class to parent
        document.querySelectorAll('.option-item').forEach(item => {
            item.classList.remove('selected');
        });
        const selectedInput = document.querySelector(`input[value="${value}"]`);
        if (selectedInput) {
            selectedInput.closest('.option-item').classList.add('selected');
            selectedInput.checked = true;
        }
    }

    function goNext() {
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            renderQuestion();
        } else {
            showResults();
        }
    }

    function goPrev() {
        if (currentQuestion > 0) {
            currentQuestion--;
            renderQuestion();
        }
    }

    function calculateScore() {
        let total = 0;
        for (let q of questions) {
            let score = answers[q.id] || 3; // default to neutral if unanswered
            if (q.reverse) {
                score = 6 - score; // reverse: 1→5, 2→4, 3→3, 4→2, 5→1
            }
            total += score;
        }
        return total;
    }

    function showResults() {
        const totalScore = calculateScore();
        const maxScore = questions.length * 5;
        const percentage = (totalScore / maxScore) * 100;
        
        localStorage.setItem('asesmenScore', totalScore);
        localStorage.setItem('asesmenPercentage', percentage.toFixed(1));
        localStorage.setItem('asesmenDate', new Date().toISOString());
        
        window.location.href = 'hasil-asesmen.html';
    }

    // Event listeners
    optionInputs.forEach(input => {
        input.addEventListener('change', function() {
            selectAnswer(this.value);
        });
    });

    prevBtn.addEventListener('click', goPrev);
    nextBtn.addEventListener('click', goNext);
    btnSelanjutnya.addEventListener('click', function() {
        if (!answers[questions[currentQuestion].id]) {
            // Shake animation to indicate selection needed
            const optionsList = document.getElementById('optionsList');
            optionsList.style.animation = 'shake 0.4s ease';
            setTimeout(() => {
                optionsList.style.animation = '';
            }, 400);
            return;
        }
        goNext();
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key >= '1' && e.key <= '5') {
            const value = parseInt(e.key);
            optionInputs.forEach(input => {
                if (parseInt(input.value) === value) {
                    input.checked = true;
                    selectAnswer(value);
                }
            });
        } else if (e.key === 'ArrowLeft') {
            goPrev();
        } else if (e.key === 'ArrowRight') {
            goNext();
        }
    });

    // Initial render
    renderQuestion();
});
