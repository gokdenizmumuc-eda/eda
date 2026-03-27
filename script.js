const questions = [
    { q: "En küçük gezegen hangisidir?", choices: ["merkür", "neptün", "uranüs", "jüpiter"], ans: 0 },
    { q: "Beni seviyor musun?", choices: ["sevmiyorum", "sevmiyorum", "seviyorum", "sevmiyorum"], ans: 2 },
    { q: "Götteki kasın adı?", choices: ["semitendinosus", "gluteus maximus", "adductor longus", "gluteus medius"], ans: 1 },
    { q: "Hangi elementin atom numarası 1’dir?", choices: ["oksijen", "helyum", "hidrojen", "karbon"], ans: 2 },
    { q: "En nefret ettiğim şey", choices: ["Yalan", "ihanet", "saygısızlık", "Saçımı ıslatırken kulak çubuğu istenmesi"], ans: 3 },
    { q: "(12+8)×(6+4)−10÷2= ?", choices: ["195", "205", "40 yapar", "215"], ans: 0 },
    { q: "Osmanlı Devleti’nin ilk başkenti neresidir?", choices: ["İstanbul", "Söğüt", "Bursa", "Edirne"], ans: 1 },
    { q: "Dünyanın en güzel kokusu?", choices: ["limonlu kolanya", "lavanta", "edanur inan", "gardenya"], ans: 2 },
    { q: "3. Sorunun sevabı neydi?", choices: ["gluteus medius", "semitendinosus", "adductor longus", "gluteus maximus"], ans: 3 },
    { q: "En iyi müzik prodüktörü kim?", choices: ["nerdesin göko", "arda gezer", "dj artz", "nerdesin pango"], ans: 0 },
    { q: "Soba borusu?", choices: ["ıyy hayır", "peki madem", "ne alaka", "pas geç"], ans: 3 },
    { q: "Bana güveniyor musun?", choices: ["hayır", "hayır", "evet", "hayır"], ans: 2 },
    { q: "", choices: ["hadi yine iyisin"], ans: 0 },
    { q: "Senin en çok neyin var?", choices: ["merhametin", "mükemmelliyetin", "bana olan sevgin", "aile dostların"], ans: 3 },
    { q: "En sevdiğim meyve", choices: ["armut", "nar", "kivi", "kiraz"], ans: 0 },
    { q: ":)", choices: [""], ans: 0 },
    { q: "İlk insanlı Ay yolculuğu hangi yılda gerçekleşti?", choices: ["1959", "1975", "1969", "1980"], ans: 2 },
    { q: "Sence aşk nedir?", choices: ["Biziz", "Sadakat", "Tutku", "Arkadaşlık"], ans: 0 },
    { q: "Mutlu musun?", choices: ["hayır", "biraz", "evet", "çok mutluyum"], ans: 3 },
    { q: "Güzel, hep böyle mutlu ol olur mu", choices: ["Olmaz", "bakarız", "olur", "sanane"], ans: 2 },
    { q: "Anlaştığımıza sevindim cennetim", choices: ["❤️"], ans: 0 },
    { q: "Işığın boşluktaki hızı yaklaşık kaç km/s’dir?", choices: ["150.000", "300.000", "450.000", "600.000"], ans: 1 },
    { q: "55?", choices: ["elli beş", "50,5", "🖐️'li beş", "elli 5"], ans: 0 },
    { q: "Çocukluk hayalim?", choices: ["Asker olmak", "sporcu olmak", "savaş pilotu olmak", "gök bilimci olmak"], ans: 3 },
    { q: "Gelecekteki hayalim?", choices: ["zengin olmak", "seninle birlikte olmak", "mutlu olmak", "ölmek"], ans: 1 },
    { q: "DNA’nın çift sarmal yapısını kim keşfetmiştir?", choices: ["Newton", "Einstein", "Watson & Crick", "Tesla"], ans: 2 },
    { q: "En son işratlediğin şık", choices: ["1", "2", "3", "4"], ans: 2 },
    { q: "En sevdiğim yemek?", choices: ["plav", "lazanya", "iskender", "mantı"], ans: 3 },
    { q: "Saçlarım hangi renk", choices: ["siyah", "kapalı kahverengi", "gece mavisi", "kahverengi"], ans: 2 },
    { q: "Son Soru: İlk sorunun cevabı neydi", choices: ["merkür", "neptün", "uranüs", "jüpiter"], ans: 0 }
];

const praises = ["Şifre Çözülüyor!", "Güvenlik Aşıldı!", "Harika Gidiyorsun!", "Hackerlar Geri Çekiliyor!", "Sistem Erişimi Sağlanıyor!"];
const fails = ["Sistem Hatası!", "Hackerlar Güçleniyor!", "Erişim Engellendi!", "Veri Sızıntısı!", "Dikkatli Ol Eda Hanım! ❤️"];

let currentQuestionIndex = 0;
let timer;
let timeLeft = 30;
let lives = 3;
let canClick = false;

const introScreen = document.getElementById('intro-screen');
const startIntroBtn = document.getElementById('start-intro-btn');
const countdownOverlay = document.getElementById('countdown-overlay');
const countdownNum = document.getElementById('countdown-number');
const gameContainer = document.getElementById('game-container');
const questionText = document.getElementById('question-text');
const optBtns = document.querySelectorAll('.opt-btn');
const timerBar = document.getElementById('timer-bar');
const timerText = document.getElementById('timer-text');
const currentQSpan = document.getElementById('current-q');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlayMsg = document.getElementById('overlay-msg');
const retryBtn = document.getElementById('retry-btn');
const finalScreen = document.getElementById('final-screen');
const heartIcons = document.querySelectorAll('.heart');

const preIntro = document.getElementById('pre-intro');
const preIntroText = document.getElementById('pre-intro-text');
const preIntroFace = document.getElementById('pre-intro-face');
let eyeTrackingAllowed = false;

// Bekleme yardımcısı
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function runPreIntro() {
    // Stage 1: Siyah Ekran Delay (1sn)
    preIntro.style.opacity = '1';
    await sleep(1000);

    const sequence = [
        { text: "Vay canına", duration: 3000 },
        { text: "Gökdenizin bahsettiği kadar <br> güzelsin", duration: 3000 },
        { text: "Neyse konumuza dönelim", duration: 3000, showFace: true }
    ];

    for (let i = 0; i < sequence.length; i++) {
        const step = sequence[i];
        const isLast = (i === sequence.length - 1);

        // 1. Yazıyı/Gözü Hazırla (Görünmezken)
        preIntroText.innerHTML = step.text;
        
        // 2. Fade IN (1sn sürer)
        preIntroText.classList.add('visible');
        if (step.showFace) preIntroFace.style.opacity = '1';
        await sleep(1000);

        // 3. Bekleme Süresi (duration)
        await sleep(step.duration);

        // 4. Fade OUT (1sn sürer)
        preIntroText.classList.remove('visible');
        // Kullanıcı isteği: Göz giderken solmasın, kalsın
        if (step.showFace && !isLast) {
            preIntroFace.style.opacity = '0';
        } else if (!step.showFace) {
            preIntroFace.style.opacity = '0';
        }
        
        await sleep(1100); // Tamamen kaybolmasını bekle
    }

    // Final Stage: Siyah Katman Solarak Gider
    preIntro.style.opacity = '0';
    await sleep(1500);
    preIntro.style.display = 'none';
}

function initGame() {
    // Stage 2 (Intro) arkada hazır beklesin
    introScreen.classList.remove('hidden');
    
    // Pre-intro reset
    preIntro.style.display = 'flex';
    preIntro.style.opacity = '1';
    preIntroFace.style.opacity = '0'; // Başlangıçta gizli
    preIntroText.classList.remove('visible');
    
    eyeTrackingAllowed = false;
    setTimeout(() => {
        eyeTrackingAllowed = true;
    }, 17000); // 17 saniye sonra başlasın
    
    gameContainer.classList.add('hidden');
    overlay.classList.add('hidden');
    finalScreen.classList.add('hidden');
    
    runPreIntro();
}

function startCountdown() {
    introScreen.classList.add('hidden');
    overlay.classList.add('hidden');
    countdownOverlay.classList.remove('hidden');
    
    let count = 3;
    countdownNum.innerText = count;
    
    const countInterval = setInterval(() => {
        count--;
        if (count > 0) {
            countdownNum.innerText = count;
        } else {
            clearInterval(countInterval);
            countdownOverlay.classList.add('hidden');
            startGame();
        }
    }, 1000);
}

function startGame() {
    generateDynamicPin(); // Her oyun başında yeni şifre ve dağıtım takvimi
    currentQuestionIndex = 0;
    lives = 3;
    timeLeft = 30;
    
    heartIcons.forEach(h => h.classList.remove('lost'));
    gameContainer.classList.remove('hidden', 'exit');
    gameContainer.classList.add('enter');
    
    showQuestion();
    startTimer();
}

function showQuestion() {
    const q = questions[currentQuestionIndex];
    questionText.innerText = q.q;
    optBtns.forEach((btn, index) => {
        if (q.choices[index]) {
            btn.innerText = q.choices[index];
            btn.classList.remove('hidden');
            btn.classList.remove('correct', 'wrong');
            btn.style.pointerEvents = 'auto';
        } else {
            btn.classList.add('hidden');
        }
    });
    currentQSpan.innerText = currentQuestionIndex + 1;
    timeLeft = 30;
    canClick = true;
    updateTimerUI();
}

function updateTimerUI() {
    timerText.innerText = timeLeft;
    const widthPercent = (timeLeft / 30) * 100;
    timerBar.style.width = widthPercent + '%';
    
    // 14. saniyeden sonra (beyaz bar sayacın gerisinde kaldığında) yazıyı beyaz yap
    if (timeLeft <= 14) {
        timerText.classList.add('low-time');
    } else {
        timerText.classList.remove('low-time');
    }
}

function handleAnswer(selectedIndex) {
    if (!canClick) return;
    canClick = false;
    
    optBtns.forEach(btn => btn.style.pointerEvents = 'none');
    clearInterval(timer);

    const q = questions[currentQuestionIndex];
    const isCorrect = selectedIndex === q.ans;
    const selectedBtn = optBtns[selectedIndex];

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        setTimeout(() => {
            const isLastQuestion = currentQuestionIndex === questions.length - 1; // 29. index (30. Soru)
            const isNearLast = currentQuestionIndex === questions.length - 2; // 28. index (29. Soru)

            // Bu soru için bir PIN rakamı var mı?
            const assignedDigit = pinDeliverySchedule[currentQuestionIndex];

            if (isLastQuestion) {
                // 30. Soru doğru bilinince
                triggerFinalTransition("Başardın!", "Erişim sağlandı Eda Hanım. Şifre artık çözüldü.");
            } else if (isNearLast) {
                // 29. Soru doğru bilinince
                triggerTransition("SON SORU!", "Hazır mısın? Son aşamaya geçiyoruz...", assignedDigit);
            } else {
                triggerTransition(praises[Math.floor(Math.random() * praises.length)], "Sıradaki soru geliyor...", assignedDigit);
            }
        }, 500);
    } else {
        selectedBtn.classList.add('wrong');
        lives--;
        heartIcons[lives].classList.add('lost');
        
        setTimeout(() => {
            if (lives <= 0) {
                handleLose("Canların bitti!");
            } else {
                triggerTransition(fails[Math.floor(Math.random() * fails.length)], "Üzülme, devam ediyoruz!");
            }
        }, 500);
    }
}

function triggerTransition(title, msg, digit = null) {
    gameContainer.classList.remove('enter');
    gameContainer.classList.add('exit');
    
    const pinDigitDisplay = document.getElementById('pin-digit-display');
    
    setTimeout(() => {
        gameContainer.classList.add('hidden');
        
        // PIN rakamı varsa sadece rakamı göster, yazıları boşalt
        if (digit !== null) {
            overlayTitle.innerText = "";
            overlayMsg.innerText = "";
            pinDigitDisplay.innerText = digit;
            pinDigitDisplay.classList.remove('hidden');
        } else {
            overlayTitle.innerText = title;
            overlayMsg.innerText = msg;
            pinDigitDisplay.classList.add('hidden');
        }

        overlay.classList.remove('hidden', 'exit');
        overlay.classList.add('enter');

        setTimeout(() => {
            overlay.classList.remove('enter');
            overlay.classList.add('exit');
            
            // Gizle
            setTimeout(() => {
                pinDigitDisplay.classList.add('hidden');
                overlayTitle.innerText = ""; // Bir sonraki geçiş için temizle
                overlayMsg.innerText = "";
            }, 500);

            setTimeout(() => {
                currentQuestionIndex++;
                if (currentQuestionIndex < questions.length) {
                    overlay.classList.add('hidden');
                    gameContainer.classList.remove('hidden', 'exit');
                    gameContainer.classList.add('enter');
                    showQuestion();
                    startTimer();
                } else {
                    // Bu kısıma artık normal akışta girmez (handleAnswer hallediyor)
                }
            }, 500);
        }, 1200);
    }, 500);
}

function triggerFinalTransition(title, msg) {
    gameContainer.classList.remove('enter');
    gameContainer.classList.add('exit');
    
    setTimeout(() => {
        gameContainer.classList.add('hidden');
        overlayTitle.innerText = title;
        overlayMsg.innerText = msg;
        overlay.classList.remove('hidden', 'exit');
        overlay.classList.add('enter');
        document.getElementById('continue-btn').classList.remove('hidden');
    }, 500);
}

// PIN SISTEMI
const pinScreen = document.getElementById('pin-screen');
const keypad = document.getElementById('keypad');
const pinDots = document.querySelectorAll('.pin-dot');
const continueBtn = document.getElementById('continue-btn');
const unlockScreen = document.getElementById('unlock-screen');
const finalRevealBtn = document.getElementById('final-reveal-btn');
let enteredPin = "";
let correctPin = "1213";
let pinDeliverySchedule = {}; // { questionIndex: digit }

function generateDynamicPin() {
    correctPin = "";
    for(let i=0; i<4; i++) {
        correctPin += Math.floor(Math.random() * 10);
    }
    
    // Rastgeleliği artırmak için tüm soru havuzunu (0-27) karıştır ve ilk 4'ü al
    const pool = Array.from({length: 28}, (_, i) => i);
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    
    const selectedIndices = pool.slice(0, 4).sort((a, b) => a - b);
    
    pinDeliverySchedule = {};
    selectedIndices.forEach((qIndex, i) => {
        pinDeliverySchedule[qIndex] = correctPin[i];
    });
    
    console.log("BU OYUNUN ŞİFRESİ: " + correctPin);
}

function showPinScreen() {
    overlay.classList.add('hidden');
    pinScreen.classList.remove('hidden', 'exit');
    pinScreen.classList.add('enter');
    createKeypad();
}

function createKeypad() {
    keypad.innerHTML = "";
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "C"];
    numbers.forEach(num => {
        const key = document.createElement('div');
        key.className = "key";
        key.innerText = num;
        if (num === "") key.style.visibility = "hidden";
        key.addEventListener('click', () => handleKeyClick(num));
        keypad.appendChild(key);
    });
}

function handleKeyClick(num) {
    if (num === "") return;
    if (num === "C") {
        enteredPin = "";
    } else if (enteredPin.length < 4) {
        enteredPin += num;
    }

    updatePinUI();

    if (enteredPin.length === 4) {
        if (enteredPin === correctPin) {
            setTimeout(showUnlockScreen, 300);
        } else {
            // Yanlış PIN durumunda noktaları kırmızı yap
            pinDots.forEach(dot => dot.classList.add('wrong'));
            // Sallanma animasyonu iptal edildi (kullanıcı talebi)
            
            setTimeout(() => {
                // PIN ekranını gizle ve GameOver overlay'ini göster
                pinScreen.classList.add('hidden');
                overlayTitle.innerText = "Sistem Kilitlendi";
                overlayMsg.innerText = "Şifreyi yanlış girdiniz. Güvenlik protokolü gereği baştan başlamanız gerekiyor.";
                overlay.classList.remove('hidden');
                retryBtn.classList.remove('hidden');
                document.getElementById('continue-btn').classList.add('hidden'); // Sadece tekrar dene kalsın
                
                // Temizlik
                enteredPin = "";
                updatePinUI();
            }, 1000); // 1 saniye bekleme
        }
    }
}

function updatePinUI() {
    pinDots.forEach((dot, i) => {
        dot.classList.remove('wrong'); // Her girişte kırmızılığı temizle
        if (i < enteredPin.length) dot.classList.add('filled');
        else dot.classList.remove('filled');
    });
}

function showUnlockScreen() {
    pinScreen.classList.remove('enter');
    pinScreen.classList.add('exit');
    
    setTimeout(() => {
        pinScreen.classList.add('hidden');
        unlockScreen.classList.remove('hidden', 'exit');
        unlockScreen.classList.add('enter');
    }, 500); // Wait for pinScreen exit animation
}

function showFinalScreen() {
    unlockScreen.classList.remove('enter');
    unlockScreen.classList.add('exit');

    setTimeout(() => {
        unlockScreen.classList.add('hidden');
        pinScreen.classList.add('hidden'); // Ensure pinScreen is hidden
        overlay.classList.add('hidden');
        gameContainer.classList.add('hidden');
        finalScreen.classList.remove('hidden', 'exit');
        finalScreen.classList.add('enter');
        
        // Gözleri mutlu/gülen/kızaran moda geçir
        const finalEyes = finalScreen.querySelector('.eyes-wrapper');
        if (finalEyes) {
            finalEyes.classList.add('happy');
        }
    }, 500); // Wait for unlockScreen exit animation
}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        updateTimerUI();
        if (timeLeft <= 0) {
            canClick = false;
            handleTimeOut();
        }
    }, 1000);
}

function handleTimeOut() {
    clearInterval(timer);
    lives--;
    heartIcons[lives].classList.add('lost');
    
    setTimeout(() => {
        if (lives <= 0) {
            handleLose("Zaman doldu!");
        } else {
            triggerTransition(fails[Math.floor(Math.random() * fails.length)], "Zaman bitti, devam ediyoruz!");
        }
    }, 500);
}

function handleLose(reason) {
    gameContainer.classList.remove('enter');
    gameContainer.classList.add('exit');
    
    setTimeout(() => {
        gameContainer.classList.add('hidden');
        overlayTitle.innerText = "Kaybettin!";
        overlayMsg.innerText = reason;
        overlay.classList.remove('hidden', 'exit');
        overlay.classList.add('enter');
        retryBtn.classList.remove('hidden');
    }, 500);
}

continueBtn.addEventListener('click', showPinScreen);
finalRevealBtn.addEventListener('click', showFinalScreen);

startIntroBtn.addEventListener('click', startCountdown);

optBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        handleAnswer(parseInt(btn.dataset.index));
    });
});

retryBtn.addEventListener('click', () => {
    retryBtn.classList.add('hidden');
    startCountdown(); // Direkt geri sayıma atlar (Introyu geçer)
});

// GÖZ HAREKET SİSTEMİ (JS TABANLI - SENKRONİZE)
function getActivePupils() {
    if (!eyeTrackingAllowed) return []; // Takip izni yoksa boş dön
    
    // Görünür olan ve PRE-INTRO İÇİNDE OLMAYAN pupil'leri al
    return Array.from(document.querySelectorAll('.pupil')).filter(p => {
        const container = p.closest('.center-content');
        const isPreIntro = p.closest('#pre-intro');
        return container && !container.classList.contains('hidden') && container.style.display !== 'none' && !isPreIntro;
    });
}

function moveEyesRandomly() {
    const activePupils = getActivePupils();
    if (activePupils.length === 0) return;

    // Her iki göz için de AYNI rastgele hedefi bir kez hesapla
    const maxMove = 12;
    const randomX = (Math.random() - 0.5) * maxMove * 2;
    const randomY = (Math.random() - 0.5) * maxMove * 2;

    activePupils.forEach(pupil => {
        if (pupil.getAttribute('data-tracking') === 'true') return;
        pupil.style.transform = `translate(${randomX}px, ${randomY}px)`;
    });
}

// 2.5 saniyede bir yavaşça hedef değiştir
setInterval(moveEyesRandomly, 2500);

document.addEventListener('mousedown', (e) => {
    const activePupils = getActivePupils();
    if (activePupils.length === 0) return;

    activePupils.forEach(pupil => {
        const eye = pupil.parentElement;
        const rect = eye.getBoundingClientRect();
        const eyeCenterX = rect.left + rect.width / 2;
        const eyeCenterY = rect.top + rect.height / 2;
        
        const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
        const distance = 15;
        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;

        pupil.setAttribute('data-tracking', 'true');
        pupil.style.transition = 'transform 0.4s ease-out';
        pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
        
        clearTimeout(pupil.trackingTimeout);
        pupil.trackingTimeout = setTimeout(() => {
            pupil.setAttribute('data-tracking', 'false');
            pupil.style.transition = 'transform 1.5s ease-out';
            moveEyesRandomly();
        }, 800);
    });
});

initGame();

