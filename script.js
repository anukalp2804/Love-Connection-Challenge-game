let questions = [];
        let currentQuestionIndex = 0;
        let score = 0;

        const themes = {
            red: { bg: '#ffebee', border: '#d32f2f', button: '#d32f2f' },
            green: { bg: '#e8f5e9', border: '#4caf50', button: '#4caf50' },
            blue: { bg: '#e3f2fd', border: '#2196f3', button: '#2196f3' },
            pink: { bg: '#fce4ec', border: '#e91e63', button: '#e91e63' },
            purple: { bg: '#f3e5f5', border: '#9c27b0', button: '#9c27b0' }
        };

        function changeTheme() {
            const theme = document.getElementById('theme').value;
            document.body.style.backgroundColor = themes[theme].bg;
            document.querySelectorAll('.question').forEach(q => {
                q.style.borderColor = themes[theme].border;
            });
            document.querySelectorAll('button').forEach(btn => {
                btn.style.backgroundColor = themes[theme].button;
            });
            document.querySelectorAll('input').forEach(input => {
                input.style.borderColor = themes[theme].border;
            });
        }

        function addQuestion() {
            const container = document.getElementById('questionsContainer');
            const newQuestion = document.createElement('div');
            newQuestion.className = 'question';
            newQuestion.innerHTML = `
                <p>Player 1: Enter a question about Player 2:</p>
                <input type="text" class="questionInput" placeholder="e.g., What’s my favorite dessert?">
                <p>Player 2: Enter the correct answer:</p>
                <input type="text" class="answerInput" placeholder="e.g., Ice cream">
            `;
            container.appendChild(newQuestion);
            container.scrollTop = container.scrollHeight; // Scroll to the bottom
        }

        function removeLastQuestion() {
            const container = document.getElementById('questionsContainer');
            const questions = container.querySelectorAll('.question');
            if (questions.length > 1) {
                questions[questions.length - 1].remove();
            } else {
                alert("You need at least one question to play!");
            }
        }

        function startGame() {
            // Collect all questions and answers
            const questionInputs = document.querySelectorAll('.questionInput');
            const answerInputs = document.querySelectorAll('.answerInput');
            questions = []; // Reset questions array
            for (let i = 0; i < questionInputs.length; i++) {
                questions.push({
                    question: questionInputs[i].value,
                    answer: answerInputs[i].value.toLowerCase()
                });
            }

            if (questions.length === 0) {
                alert("Please add at least one question to start the game!");
                return;
            }

            // Hide setup and show game
            document.getElementById('setup').classList.add('hidden');
            document.getElementById('game').classList.remove('hidden');

            // Reset game state
            currentQuestionIndex = 0;
            score = 0;
            showNextQuestion();
        }

        function showNextQuestion() {
            if (currentQuestionIndex < questions.length) {
                document.getElementById('questionText').innerText = questions[currentQuestionIndex].question;
            } else {
                endGame();
            }
        }

        function submitAnswer() {
            const playerAnswer = document.getElementById('playerAnswer').value.toLowerCase();
            const correctAnswer = questions[currentQuestionIndex].answer;

            if (playerAnswer === correctAnswer) {
                score += 1;
                document.getElementById('correctSound').play();
                showHearts();
                document.getElementById('questionText').innerHTML = "Correct! 🎉<br>You're a love genius! 💖";
            } else {
                document.getElementById('incorrectSound').play();
                document.getElementById('questionText').innerHTML = "Oops! Did you even try? 😂<br>Correct answer: " + correctAnswer;
            }

            currentQuestionIndex += 1;
            document.getElementById('playerAnswer').value = ''; // Clear input
            setTimeout(showNextQuestion, 2000); // Show next question after 2 seconds
        }

        function showHearts() {
            for (let i = 0; i < 10; i++) {
                const heart = document.createElement('div');
                heart.className = 'heart';
                heart.innerText = '❤️';
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animationDuration = Math.random() * 3 + 2 + 's';
                document.body.appendChild(heart);
                setTimeout(() => heart.remove(), 5000);
            }
        }

        function endGame() {
            document.getElementById('game').classList.add('hidden');
            document.getElementById('result').classList.remove('hidden');

            const totalQuestions = questions.length;
            const percentage = Math.round((score / totalQuestions) * 100);

            document.getElementById('finalScore').innerText = percentage;

            let message = "";
            if (percentage < 30) message = "Just Friends! 😐<br>Maybe stick to texting? 📱";
            else if (percentage < 70) message = "Cupid’s in Training! 😊<br>You're getting there! 💘";
            else message = "Soulmates! 💖<br>You're a match made in heaven! 🌟";

            document.getElementById('resultMessage').innerHTML = message;
        }

        function restartGame() {
            // Reset everything
            document.getElementById('result').classList.add('hidden');
            document.getElementById('setup').classList.remove('hidden');
            document.getElementById('questionsContainer').innerHTML = `
                <div class="question">
                    <p>Player 1: Enter a question about Player 2:</p>
                    <input type="text" class="questionInput" placeholder="e.g., What’s my favorite dessert?">
                    <p>Player 2: Enter the correct answer:</p>
                    <input type="text" class="answerInput" placeholder="e.g., Ice cream">
                </div>
            `;
            questions = [];
            currentQuestionIndex = 0;
            score = 0;
        }