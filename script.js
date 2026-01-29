const compliments = [
    "Chioma, you have a heart of gold that brightens everyone's day 💙✨",
    "Your creativity isn't just talent, it's pure magic that touches souls 🎨💫",
    "The world is a better place because you're in it, Chioma 🌟",
    "Your smile has the power to turn someone's worst day into their best 😊💙",
    "You don't just dance, you bring joy to life itself 💃✨",
    "Your presence is a gift that people cherish more than you know 🎁💙",
    "The way you see beauty in everything inspires me to be better 🎨✨",
    "You have this incredible way of making people feel special and valued 💙",
    "Your energy doesn't just lift spirits, it transforms lives 🌟⚡",
    "Chioma, you're not just amazing - you're unforgettable 💙✨",
    "Every moment with you is a blessing I'm grateful for 🙏💙",
    "You have a rare kind of beauty - the kind that radiates from within ✨💫"
];

const fortunes = [
    "Something amazing is about to happen to you, Chioma! ✨",
    "Your creative energy will inspire someone today 🎨💙",
    "A surprise blessing is coming your way very soon! 🎁",
    "Someone is thinking about how wonderful you are right now 💙",
    "Your next artwork will be your masterpiece! 🎨✨",
    "Adventure and joy are heading straight to you! 🌈",
    "Your kindness will create a ripple effect today 💙🌊",
    "A beautiful memory is about to be created! 📸✨",
    "Your dreams are closer than you think! 🌟",
    "You're about to make someone's day unforgettable! 😊💙"
];

const moodColors = [
    { color: '#FF69B4', mood: 'Radiant & Loving', emoji: '💖' },
    { color: '#4169E1', mood: 'Calm & Creative', emoji: '🎨' },
    { color: '#FFD700', mood: 'Happy & Energetic', emoji: '✨' },
    { color: '#9370DB', mood: 'Mystical & Inspired', emoji: '🔮' },
    { color: '#FF6347', mood: 'Passionate & Bold', emoji: '🔥' },
    { color: '#00CED1', mood: 'Peaceful & Flowing', emoji: '🌊' },
    { color: '#32CD32', mood: 'Fresh & Vibrant', emoji: '🌿' },
    { color: '#FF1493', mood: 'Magical & Dreamy', emoji: '✨💙' }
];

const magic8BallAnswers = [
    "Yes, absolutely! ✨",
    "The stars say yes! 🌟",
    "Without a doubt! 💙",
    "Signs point to yes! ✨",
    "Definitely yes! 😊",
    "Ask again later... 🔮",
    "Better not tell you now... 🤫",
    "Cannot predict now 🌀",
    "Concentrate and ask again 💭",
    "Don't count on it 😕",
    "My reply is no 😔",
    "Outlook not so good... 🌧️",
    "Very doubtful 🤔",
    "Maybe... trust your heart! 💙",
    "The universe has other plans! ✨"
];

const motivations = [
    "You're amazing, Chioma! Keep shining! ✨",
    "Today is YOUR day to be awesome! 💙",
    "Your creativity can change the world! 🎨",
    "Dance like nobody's watching! 💃",
    "Keep being the incredible person you are! 🌟",
    "Your artistic vision is beautiful! 🎨",
    "Every day is a new canvas! Paint it blue! 💙",
    "You inspire everyone around you! ⚡",
    "Keep dancing through life! 💃✨",
    "You're destined for greatness! 🚀"
];

const photos = [
    "IMG_9491.JPG",
    "IMG_9492.JPG",
    "IMG_9493.JPG",
    "IMG_9494.JPG",
    "IMG_9495.JPG"
];

let currentPhoto = 0;

document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupCanvas();
});

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            const target = link.getAttribute('href');
            document.querySelector(target).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

function getCompliment() {
    const compliment = compliments[Math.floor(Math.random() * compliments.length)];
    const elem = document.getElementById('compliment');
    elem.style.animation = 'none';
    setTimeout(() => {
        elem.textContent = compliment;
        elem.style.animation = 'fadeIn 0.5s ease';
    }, 10);
}

function randomColor() {
    const color = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    const display = document.getElementById('colorDisplay');
    display.style.background = color;
    display.textContent = color.toUpperCase();
    display.style.animation = 'none';
    setTimeout(() => {
        display.style.animation = 'fadeIn 0.3s ease';
    }, 10);
}

let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval;

function startMemoryGame() {
    document.getElementById('memoryGameModal').style.display = 'block';
    resetMemoryGame();
}

function closeMemoryGame() {
    document.getElementById('memoryGameModal').style.display = 'none';
    clearInterval(timerInterval);
}

function resetMemoryGame() {
    const symbols = ['💙', '🎨', '💃', '🎵', '✨', '⚡', '🌟', '💫'];
    memoryCards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    timer = 0;
    document.getElementById('moves').textContent = moves;
    document.getElementById('timer').textContent = timer;
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timer++;
        document.getElementById('timer').textContent = timer;
    }, 1000);
    
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    memoryCards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.symbol = symbol;
        card.dataset.index = index;
        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

function flipCard() {
    if (flippedCards.length === 2) return;
    if (this.classList.contains('flipped') || this.classList.contains('matched')) return;
    
    this.classList.add('flipped');
    this.textContent = this.dataset.symbol;
    flippedCards.push(this);
    
    if (flippedCards.length === 2) {
        moves++;
        document.getElementById('moves').textContent = moves;
        setTimeout(checkMatch, 600);
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.symbol === card2.dataset.symbol) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        if (matchedPairs === 8) {
            clearInterval(timerInterval);
            setTimeout(() => {
                alert(`🎉 You won! Time: ${timer}s, Moves: ${moves}`);
            }, 500);
        }
    } else {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        card1.textContent = '';
        card2.textContent = '';
    }
    flippedCards = [];
}

let ticTacToeBoard = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = '💙';
let gameActive = true;

function startTicTacToe() {
    document.getElementById('ticTacToeModal').style.display = 'block';
    resetTicTacToe();
}

function closeTicTacToe() {
    document.getElementById('ticTacToeModal').style.display = 'none';
}

function resetTicTacToe() {
    ticTacToeBoard = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = '💙';
    gameActive = true;
    document.getElementById('gameStatus').textContent = 'Your turn!';
    
    const grid = document.getElementById('ticTacToeGrid');
    grid.innerHTML = '';
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.className = 'tictactoe-cell';
        cell.dataset.index = i;
        cell.addEventListener('click', handleCellClick);
        grid.appendChild(cell);
    }
}

function handleCellClick() {
    const index = this.dataset.index;
    if (ticTacToeBoard[index] !== '' || !gameActive) return;
    
    ticTacToeBoard[index] = currentPlayer;
    this.textContent = currentPlayer;
    this.classList.add('taken');
    
    if (checkWinner()) {
        document.getElementById('gameStatus').textContent = `${currentPlayer} wins! 🎉`;
        gameActive = false;
        return;
    }
    
    if (ticTacToeBoard.every(cell => cell !== '')) {
        document.getElementById('gameStatus').textContent = "It's a tie! 🤝";
        gameActive = false;
        return;
    }
    
    currentPlayer = currentPlayer === '💙' ? '✨' : '💙';
    document.getElementById('gameStatus').textContent = `${currentPlayer === '💙' ? 'Your' : "Computer's"} turn!`;
    
    if (currentPlayer === '✨') {
        setTimeout(computerMove, 500);
    }
}

function computerMove() {
    if (!gameActive) return;
    
    const availableCells = ticTacToeBoard
        .map((cell, index) => cell === '' ? index : null)
        .filter(val => val !== null);
    
    if (availableCells.length === 0) return;
    
    const randomIndex = availableCells[Math.floor(Math.random() * availableCells.length)];
    const cells = document.querySelectorAll('.tictactoe-cell');
    cells[randomIndex].click();
}

function checkWinner() {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    
    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return ticTacToeBoard[a] && 
               ticTacToeBoard[a] === ticTacToeBoard[b] && 
               ticTacToeBoard[a] === ticTacToeBoard[c];
    });
}

function openLightbox(index) {
    currentPhoto = index;
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    img.src = photos[currentPhoto];
    lightbox.style.display = 'block';
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

function changeLightbox(direction) {
    currentPhoto = (currentPhoto + direction + photos.length) % photos.length;
    document.getElementById('lightboxImg').src = photos[currentPhoto];
}

let canvas, ctx;
let isDrawing = false;

function setupCanvas() {
    canvas = document.getElementById('drawingCanvas');
    ctx = canvas.getContext('2d');
    
    canvas.width = Math.min(800, window.innerWidth - 40);
    canvas.height = 500;
    
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);
}

function startDrawing(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
}

function draw(e) {
    if (!isDrawing) return;
    
    const rect = canvas.getBoundingClientRect();
    const color = document.getElementById('colorPicker').value;
    const size = document.getElementById('brushSize').value;
    
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = 'round';
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
}

function stopDrawing() {
    isDrawing = false;
}

function handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 'mousemove', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function saveDrawing() {
    const link = document.createElement('a');
    link.download = 'chioma-art.png';
    link.href = canvas.toDataURL();
    link.click();
}

function getFortune() {
    const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    const display = document.getElementById('fortuneDisplay');
    display.style.animation = 'none';
    setTimeout(() => {
        display.textContent = fortune;
        display.style.animation = 'fadeIn 0.5s ease';
    }, 10);
}

function checkMoodRing() {
    const moodData = moodColors[Math.floor(Math.random() * moodColors.length)];
    const display = document.getElementById('moodRingDisplay');
    const ring = document.getElementById('moodRingIcon');
    
    ring.style.animation = 'spin 1s ease';
    setTimeout(() => {
        ring.style.color = moodData.color;
        ring.style.textShadow = `0 0 20px ${moodData.color}`;
        display.textContent = `${moodData.emoji} Your aura is ${moodData.mood}!`;
        display.style.animation = 'fadeIn 0.5s ease';
    }, 500);
}

function askMagic8Ball() {
    const question = document.getElementById('questionInput').value;
    const display = document.getElementById('magicAnswer');
    const ball = document.getElementById('magicBall');
    
    if (!question.trim()) {
        display.textContent = "Ask a question first! 🔮";
        display.style.color = '#FF6B6B';
        return;
    }
    
    ball.style.animation = 'shake 0.5s ease';
    display.textContent = "The spirits are consulting...";
    
    setTimeout(() => {
        const answer = magic8BallAnswers[Math.floor(Math.random() * magic8BallAnswers.length)];
        display.textContent = answer;
        display.style.color = '#4169E1';
        display.style.animation = 'fadeIn 0.5s ease';
        ball.style.animation = '';
    }, 1500);
}

window.onclick = function(event) {
    const memoryModal = document.getElementById('memoryGameModal');
    const ticTacToeModal = document.getElementById('ticTacToeModal');
    
    if (event.target == memoryModal) {
        closeMemoryGame();
    }
    if (event.target == ticTacToeModal) {
        closeTicTacToe();
    }
}
