// Oyun Verileri (BrainBox Türkiye)
const cards = [
    {
        id: 1,
        city: "Ankara",
        image: "dosyalar/iller/ankara.png",
        info: "Türkiye'nin başkentidir.",
        question: "Kartta hangi tarihi yapının resmi vardı?",
        options: ["Ayasofya", "Anıtkabir", "Galata Kulesi"],
        answer: "Anıtkabir"
    },
    {
        id: 2,
        city: "İstanbul",
        image: "dosyalar/iller/istanbul.png",
        info: "İki kıtayı birleştirir.",
        question: "Kartta hangi ulaşım aracı resmi vardı?",
        options: ["Uçak", "Vapur", "Tren"],
        answer: "Vapur"
    },
    {
        id: 3,
        city: "İzmir",
        image: "dosyalar/iller/izmir.png",
        info: "Ege'nin incisidir.",
        question: "Bu ilimiz hangi bölgemizdedir?",
        options: ["Akdeniz", "Ege", "Karadeniz"],
        answer: "Ege"
    },
    {
        id: 4,
        city: "Trabzon",
        image: "dosyalar/iller/trabzon.png",
        info: "Karadeniz'in önemli limanıdır.",
        question: "Kartta hangi deniz ürünü resmi vardı?",
        options: ["Palamut", "Hamsi", "Levrek"],
        answer: "Hamsi"
    },
    {
        id: 5,
        city: "Adana",
        image: "dosyalar/iller/adana.png",
        info: "Sıcak ve lezzetli bir şehrimiz.",
        question: "Kartta hangi yemek resmi vardı?",
        options: ["İskender", "Adana Kebabı", "Lahmacun"],
        answer: "Adana Kebabı"
    }
];

// DOM Elementleri
const introScreen = document.getElementById('intro-screen');
const cardContainer = document.getElementById('card-container');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const startGameBtn = document.getElementById('start-game-btn');
const nextCardBtn = document.getElementById('next-card-btn');
const restartGameBtn = document.getElementById('restart-game-btn');
const cardImage = document.getElementById('card-image');
const cardInfo = document.getElementById('card-info');
const timerBar = document.getElementById('timer-bar');
const cardFlipper = document.querySelector('.card-flipper');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final-score');

// Ses Elementleri
const bgMusic = document.getElementById('bg-music');
const correctSfx = document.getElementById('correct-sfx');
const wrongSfx = document.getElementById('wrong-sfx');

// Ses Çalma Fonksiyonu
function playSfx(audioElement) {
    audioElement.currentTime = 0; // Sesi baştan başlat
    audioElement.play();
}

// Oyun Durumu
let currentCardIndex = 0;
let score = 0;
let timer;
const OBSERVATION_TIME = 10000; // 10 saniye

// Ekran Değiştirme Fonksiyonu
function switchScreen(activeScreen) {
    [introScreen, cardContainer, questionScreen, resultScreen].forEach(screen => {
        screen.classList.remove('active');
    });
    activeScreen.classList.add('active');
}

// Oyunu Başlat
function startGame() {
    // Arka plan müziğini başlat
    bgMusic.play().catch(e => console.log("Müzik çalma hatası:", e)); // Kullanıcı etkileşimi olmadan otomatik çalma engellenebilir

    score = 0;
    currentCardIndex = 0;
    scoreSpan.textContent = score;
    switchScreen(cardContainer);
    loadCard();
}

// Kartı Yükle ve Gözlem Süresini Başlat
function loadCard() {
    if (currentCardIndex >= cards.length) {
        endGame();
        return;
    }

    const card = cards[currentCardIndex];

    // Kartı ön yüze çevir
    cardFlipper.classList.remove('flipped');
    cardContainer.classList.add('active');
    questionScreen.classList.remove('active');

    // Kart bilgilerini doldur
    cardImage.src = card.image;
    cardInfo.textContent = `${card.city} - ${card.info}`;
    
    // Zamanlayıcıyı sıfırla ve başlat
    timerBar.style.transition = 'none';
    timerBar.style.transform = 'scaleX(1)';
    
    // Kısa bir gecikme ile animasyonu başlat (CSS transition'ın çalışması için)
    setTimeout(() => {
        timerBar.style.transition = `transform ${OBSERVATION_TIME / 1000}s linear`;
        timerBar.style.transform = 'scaleX(0)';
    }, 50);

    // Gözlem süresi bitince kartı çevir
    timer = setTimeout(showQuestion, OBSERVATION_TIME);
}

// Kartı Çevir ve Soruyu Göster
function showQuestion() {
    // Kartı çevir
    cardFlipper.classList.add('flipped');

    // Soru ekranını hazırla
    const card = cards[currentCardIndex];
    questionText.textContent = card.question;
    optionsContainer.innerHTML = '';
    nextCardBtn.classList.add('hidden');

    // Seçenekleri karıştır (zeka geliştirme için önemli)
    const shuffledOptions = shuffleArray([...card.options]);

    shuffledOptions.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = option;
        button.onclick = () => checkAnswer(button, option, card.answer);
        optionsContainer.appendChild(button);
    });
    
    // Ekranı değiştir
    setTimeout(() => {
        switchScreen(questionScreen);
    }, 600); // Kart çevirme süresi kadar bekle
}

// Cevabı Kontrol Et
function checkAnswer(selectedButton, selectedOption, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(optionsContainer.children).forEach(btn => btn.disabled = true);

    if (selectedOption === correctAnswer) {
        selectedButton.classList.add('correct');
        playSfx(correctSfx);
        score++;
        scoreSpan.textContent = score;
    } else {
        selectedButton.classList.add('wrong');
        playSfx(wrongSfx);
        // Doğru cevabı işaretle
        Array.from(optionsContainer.children).find(btn => btn.textContent === correctAnswer).classList.add('correct');
    }

    nextCardBtn.classList.remove('hidden');
}

// Sonraki Karta Geç
function nextCard() {
    currentCardIndex++;
    loadCard();
}

// Oyunu Bitir
function endGame() {
    bgMusic.pause();
    bgMusic.currentTime = 0;

    finalScoreSpan.textContent = score;
    switchScreen(resultScreen);
}

// Diziyi Karıştırma Fonksiyonu (Fisher-Yates algoritması)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Olay Dinleyicileri
startGameBtn.addEventListener('click', startGame);
nextCardBtn.addEventListener('click', nextCard);
restartGameBtn.addEventListener('click', startGame);

// Başlangıçta intro ekranını göster
switchScreen(introScreen);

