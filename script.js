/* ================= DATABASE ENSIKLOPEDIA TATA SURYA ================= */
const planetData = {
    sun: {
        name: "Matahari", type: "Bintang Induk", color: "#FFD700", texture: "images/sun.jpg",
        desc: "Matahari adalah bola plasma raksasa di pusat tata surya. Energinya yang luar biasa berasal dari fusi nuklir hidrogen menjadi helium. Tanpa Matahari, Bumi akan menjadi bola es beku tanpa kehidupan.",
        stats: [
            { label: "Diameter", value: "1.392.700 km" }, { label: "Suhu Permukaan", value: "5.500 °C" },
            { label: "Massa", value: "333.000 x Bumi" }, { label: "Usia", value: "4,6 Miliar Thn" },
            { label: "Komposisi", value: "74% H, 24% He" }, { label: "Rotasi", value: "25 Hari" }
        ],
        funFact: "Matahari sangat besar sehingga sekitar 1,3 juta planet seukuran Bumi bisa masuk ke dalamnya!",
        gradient: "radial-gradient(circle, #FDB813, #F5821F)"
    },
    mercury: {
        name: "Merkurius", type: "Planet Terestrial", color: "#A9A9A9", texture: "images/mercury.jpg",
        desc: "Planet terkecil dan terdekat dengan Matahari. Permukaannya penuh kawah seperti Bulan. Karena tidak memiliki atmosfer untuk menahan panas, suhunya sangat ekstrem antara siang dan malam.",
        stats: [
            { label: "Diameter", value: "4.879 km" }, { label: "Jarak ke Matahari", value: "57,9 Juta km" },
            { label: "Revolusi", value: "88 Hari" }, { label: "Rotasi", value: "59 Hari" },
            { label: "Suhu Siang", value: "430 °C" }, { label: "Suhu Malam", value: "-180 °C" }
        ],
        funFact: "Meski paling dekat Matahari, ada es abadi di dasar kawah kutub Merkurius yang tidak pernah terkena sinar matahari.",
        gradient: "radial-gradient(circle, #E6E6E6, #787878)"
    },
    venus: {
        name: "Venus", type: "Planet Terestrial", color: "#FFC649", texture: "images/venus.jpg",
        desc: "Planet terpanas di tata surya akibat efek rumah kaca dari atmosfer CO2 yang sangat tebal. Tekanan udaranya setara dengan kedalaman 1 km di bawah laut Bumi.",
        stats: [
            { label: "Diameter", value: "12.104 km" }, { label: "Jarak ke Matahari", value: "108 Juta km" },
            { label: "Revolusi", value: "225 Hari" }, { label: "Rotasi", value: "243 Hari (Mundur)" },
            { label: "Suhu", value: "462 °C" }, { label: "Awan", value: "Asam Sulfat" }
        ],
        funFact: "Venus berputar terbalik (retrograde). Di sana Matahari terbit dari Barat dan terbenam di Timur.",
        gradient: "radial-gradient(circle, #FFF5C2, #D4A017)"
    },
    earth: {
        name: "Bumi", type: "Planet Terestrial", color: "#4A90E2", texture: "images/earth.jpg",
        desc: "Satu-satunya planet yang diketahui memiliki kehidupan. Keunikannya adalah air cair di permukaan dan atmosfer kaya oksigen yang melindungi kehidupan.",
        stats: [
            { label: "Diameter", value: "12.742 km" }, { label: "Revolusi", value: "365,25 Hari" },
            { label: "Rotasi", value: "23 Jam 56 Menit" }, { label: "Satelit", value: "1 (Bulan)" },
            { label: "Atmosfer", value: "78% N, 21% O2" }, { label: "Gravitasi", value: "9,8 m/s²" }
        ],
        funFact: "Bumi tidak bulat sempurna, melainkan 'Oblate Spheroid' (sedikit gepeng di kutub dan menggembung di khatulistiwa).",
        gradient: "radial-gradient(circle, #4F97CF, #295F8A)"
    },
    mars: {
        name: "Mars", type: "Planet Terestrial", color: "#E27B58", texture: "images/mars.jpg",
        desc: "Dijuluki Planet Merah karena tanahnya berkarat (besi oksida). Mars memiliki gunung berapi terbesar (Olympus Mons) dan ngarai terpanjang di tata surya.",
        stats: [
            { label: "Diameter", value: "6.779 km" }, { label: "Jarak ke Matahari", value: "228 Juta km" },
            { label: "Revolusi", value: "687 Hari" }, { label: "Satelit", value: "2 (Phobos, Deimos)" },
            { label: "Gunung", value: "Olympus Mons (21km)" }, { label: "Gravitasi", value: "3,7 m/s²" }
        ],
        funFact: "Di Mars, langit berwarna merah muda di siang hari, tapi saat matahari terbenam, langit di sekitarnya berwarna biru.",
        gradient: "radial-gradient(circle, #E27B58, #8B3A18)"
    },
    jupiter: {
        name: "Jupiter", type: "Raksasa Gas", color: "#D4A373", texture: "images/jupiter.jpg",
        desc: "Raja planet. Massanya 2,5 kali lebih besar dari gabungan semua planet lain. Tidak memiliki permukaan padat, hanya lautan gas yang berputar cepat.",
        stats: [
            { label: "Diameter", value: "139.820 km" }, { label: "Jarak ke Matahari", value: "778 Juta km" },
            { label: "Revolusi", value: "11,8 Tahun" }, { label: "Rotasi", value: "9 Jam 55 Menit" },
            { label: "Bulan", value: "95+" }, { label: "Ciri Khas", value: "Bintik Merah Besar" }
        ],
        funFact: "Bintik Merah Besar di Jupiter adalah badai abadi yang ukurannya lebih besar dari planet Bumi.",
        gradient: "radial-gradient(circle, #C88B3A, #754E24)"
    },
    saturn: {
        name: "Saturnus", type: "Raksasa Gas", color: "#FAD5A5", texture: "images/saturn.jpg",
        desc: "Permata tata surya dengan sistem cincin paling indah yang terbuat dari es dan batu. Saturnus adalah planet dengan massa jenis paling ringan.",
        stats: [
            { label: "Diameter", value: "116.460 km" }, { label: "Jarak ke Matahari", value: "1,4 Miliar km" },
            { label: "Revolusi", value: "29,5 Tahun" }, { label: "Bulan", value: "146 (Raja Bulan)" },
            { label: "Lebar Cincin", value: "282.000 km" }, { label: "Kepadatan", value: "0,687 g/cm³" }
        ],
        funFact: "Saturnus bisa mengapung di air! Massa jenisnya lebih ringan daripada air.",
        gradient: "radial-gradient(circle, #F4D03F, #B7950B)"
    },
    uranus: {
        name: "Uranus", type: "Raksasa Es", color: "#7EC8E3", texture: "images/uranus.jpg",
        desc: "Planet misterius yang berputar menyamping (miring 98 derajat). Warna biru mudanya berasal dari gas metana di atmosfernya.",
        stats: [
            { label: "Diameter", value: "50.724 km" }, { label: "Jarak ke Matahari", value: "2,9 Miliar km" },
            { label: "Revolusi", value: "84 Tahun" }, { label: "Suhu Min", value: "-224 °C" },
            { label: "Bulan", value: "27" }, { label: "Kemiringan", value: "98° (Guling)" }
        ],
        funFact: "Karena kemiringannya, kutub Uranus mengalami 42 tahun siang terus-menerus disusul 42 tahun malam gelap gulita.",
        gradient: "radial-gradient(circle, #A0E6FF, #0099CC)"
    },
    neptune: {
        name: "Neptunus", type: "Raksasa Es", color: "#5B7FCA", texture: "images/neptune.jpg",
        desc: "Planet terjauh, gelap, dan berangin kencang. Memiliki angin tercepat di tata surya. Ditemukan melalui perhitungan matematika.",
        stats: [
            { label: "Diameter", value: "49.244 km" }, { label: "Jarak ke Matahari", value: "4,5 Miliar km" },
            { label: "Revolusi", value: "165 Tahun" }, { label: "Angin", value: "2.100 km/jam" },
            { label: "Bulan", value: "14" }, { label: "Suhu Rata-rata", value: "-214 °C" }
        ],
        funFact: "Neptunus baru menyelesaikan satu kali putaran mengelilingi Matahari (sejak ditemukan 1846) pada tahun 2011 lalu.",
        gradient: "radial-gradient(circle, #5B7FCA, #2E4053)"
    }
};

const quizQuestions = [
    {q: "Pusat tata surya?", opts: ["Bumi", "Matahari", "Jupiter", "Bulan"], a: 1},
    {q: "Planet terdekat Matahari?", opts: ["Venus", "Bumi", "Merkurius", "Mars"], a: 2},
    {q: "Planet Merah?", opts: ["Mars", "Jupiter", "Saturnus", "Venus"], a: 0},
    {q: "Planet terbesar?", opts: ["Bumi", "Saturnus", "Jupiter", "Neptunus"], a: 2},
    {q: "Planet bercincin indah?", opts: ["Jupiter", "Saturnus", "Uranus", "Neptunus"], a: 1},
    {q: "Planet berpenghuni?", opts: ["Mars", "Bumi", "Venus", "Europa"], a: 1},
    {q: "Planet terpanas?", opts: ["Merkurius", "Venus", "Mars", "Matahari"], a: 1},
    {q: "Planet miring?", opts: ["Neptunus", "Uranus", "Saturnus", "Bumi"], a: 1},
    {q: "Satelit Bumi?", opts: ["Titan", "Phobos", "Bulan", "Ganymede"], a: 2},
    {q: "Planet terjauh?", opts: ["Uranus", "Neptunus", "Saturnus", "Pluto"], a: 1}
];

/* ================= SYSTEM VARIABLES ================= */
let currentPage = 0;
let rotationAnimationId, currentBgX = 0, isDragging = false, startX = 0;
const AUTO_SPEED = 0.15;
const audioFiles = { bgm: new Audio('audio/bgm.mp3'), correct: new Audio('audio/correct.mp3'), wrong: new Audio('audio/wrong.mp3') };
audioFiles.bgm.loop = true;
let isMusicPlaying = false;

/* ================= INIT ================= */
document.addEventListener('DOMContentLoaded', () => {
    // Buttons
    document.getElementById('startJourneyBtn').onclick = startGame;
    document.getElementById('prevBtn').onclick = () => navigatePage(-1);
    document.getElementById('nextBtn').onclick = () => navigatePage(1);
    document.getElementById('backBtnDetail').onclick = () => { stopRotationLoop(); showPage(1); };
    document.getElementById('musicToggle').onclick = toggleMusic;
    document.getElementById('finishQuizBtn').onclick = showFinalScore;

    // Solar Interactions
    document.getElementById('sun-center').onclick = () => showDetail('sun');
    Object.keys(planetData).forEach(k => {
        const el = document.getElementById(`p-${k}`);
        if(el) el.onclick = () => showDetail(k);
    });

    renderQuiz();
    createStars();
    loadTextures();
    showPage(0); // Start at Landing Page
});

/* ================= LANDING PAGE LOGIC ================= */
function startGame() {
    const name = document.getElementById('usernameInput').value.trim();
    if (!name) { alert("Mohon masukkan nama!"); return; }
    document.getElementById('displayUsername').textContent = name;
    toggleMusic();
    showPage(1);
}

function changeLandingTexture(p) { document.getElementById('landingPlanet').style.backgroundImage = `url('images/${p}.jpg')`; }
function changeAstro(t) {
    const el = document.getElementById('landingAstro');
    if(t==='1') el.style.filter="drop-shadow(0 0 10px white)";
    if(t==='2') el.style.filter="hue-rotate(45deg) drop-shadow(0 0 10px orange)";
    if(t==='3') el.style.filter="hue-rotate(180deg) drop-shadow(0 0 10px cyan)";
}

/* ================= NAVIGATION ================= */
function navigatePage(dir) {
    if (currentPage === 1 && dir === 1) currentPage = 3; 
    else if (currentPage === 3 && dir === -1) currentPage = 1;
    else currentPage += dir;
    if (currentPage < 1) currentPage = 1;
    if (currentPage > 3) currentPage = 3;
    showPage(currentPage);
}

function showPage(num) {
    currentPage = num;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page${num}`).classList.add('active');
    
    const prev = document.getElementById('prevBtn');
    const next = document.getElementById('nextBtn');
    
    // Tombol Navigasi Bawah logic
    if (num === 0) { prev.style.display = 'none'; next.style.display = 'none'; }
    else if (num === 1) { prev.style.display = 'none'; next.style.display = 'block'; next.textContent = "Mulai Kuis →"; }
    else if (num === 2) { prev.style.display = 'none'; next.style.display = 'none'; }
    else if (num === 3) { prev.style.display = 'block'; prev.textContent = "← Kembali"; next.style.display = 'none'; }
    
    window.scrollTo(0,0);
}

/* ================= DETAIL & ROTASI ================= */
function showDetail(key) {
    const data = planetData[key];
    document.getElementById('planetName').textContent = data.name;
    document.getElementById('planetName').style.color = data.color;
    document.getElementById('planetType').textContent = data.type;
    document.getElementById('planetDescription').textContent = data.desc;
    document.getElementById('planetFunFact').textContent = data.funFact;
    
    const statsGrid = document.getElementById('statsGrid');
    statsGrid.innerHTML = '';
    data.stats.forEach(s => {
        statsGrid.innerHTML += `<div class="stat-box"><span class="stat-label">${s.label}</span><span class="stat-value">${s.value}</span></div>`;
    });

    const visual = document.getElementById('planetVisual');
    currentBgX = 0; visual.style.backgroundImage = 'none';
    const img = new Image(); img.src = data.texture;
    img.onload = () => { visual.style.backgroundImage = `url('${data.texture}')`; };
    img.onerror = () => { visual.style.background = data.gradient; };
    visual.style.boxShadow = `inset -60px -20px 100px rgba(0,0,0,0.9), 0 0 50px ${data.color}`;

    if (key === 'saturn') visual.classList.add('has-ring'); else visual.classList.remove('has-ring');

    setupDragInteraction(visual);
    startRotationLoop(visual);
    showPage(2);
}

function startRotationLoop(el) {
    if (rotationAnimationId) cancelAnimationFrame(rotationAnimationId);
    function update() {
        if (!isDragging) currentBgX -= AUTO_SPEED;
        el.style.backgroundPositionX = `${currentBgX}%`;
        rotationAnimationId = requestAnimationFrame(update);
    }
    update();
}
function stopRotationLoop() { if (rotationAnimationId) cancelAnimationFrame(rotationAnimationId); }

function setupDragInteraction(el) {
    el.onmousedown = (e) => { isDragging = true; startX = e.clientX; el.style.cursor = 'grabbing'; };
    el.ontouchstart = (e) => { isDragging = true; startX = e.touches[0].clientX; };
    window.onmouseup = window.ontouchend = () => { isDragging = false; el.style.cursor = 'grab'; };
    window.onmousemove = (e) => { if (!isDragging) return; const delta = e.clientX - startX; startX = e.clientX; currentBgX += delta * 0.3; };
    window.ontouchmove = (e) => { if (!isDragging) return; const clientX = e.touches[0].clientX; const delta = clientX - startX; startX = clientX; currentBgX += delta * 0.5; };
}

/* ================= KUIS & UTILS ================= */
let score = 0; let answered = 0;
function renderQuiz() {
    const cont = document.getElementById('quizContainer'); cont.innerHTML = ''; score = 0; answered = 0;
    document.getElementById('score-card').style.display = 'none'; document.getElementById('finishQuizBtn').style.display = 'none';
    quizQuestions.forEach((q, idx) => {
        const d = document.createElement('div'); d.className = 'quiz-question';
        d.innerHTML = `<div class="question-text">${idx+1}. ${q.q}</div>`;
        const oDiv = document.createElement('div'); oDiv.className = 'quiz-options';
        q.opts.forEach((opt, optIdx) => {
            const b = document.createElement('button'); b.className = 'quiz-option'; b.textContent = opt;
            b.onclick = function() { checkAnswer(this, idx, optIdx, oDiv); };
            oDiv.appendChild(b);
        });
        d.appendChild(oDiv); d.appendChild(document.createElement('div')).className = `feedback`; d.lastChild.id = `f-${idx}`;
        cont.appendChild(d);
    });
}

function checkAnswer(btn, qIdx, optIdx, parent) {
    if (parent.classList.contains('locked')) return; parent.classList.add('locked');
    const correctIdx = quizQuestions[qIdx].a;
    const btns = parent.querySelectorAll('.quiz-option'); btns.forEach(b => b.style.cursor = 'default');
    const feed = document.getElementById(`f-${qIdx}`);
    if (optIdx === correctIdx) {
        btn.classList.add('correct'); feed.textContent = "✅ Benar!"; feed.className="feedback show"; feed.style.color="#2ecc71"; playSound('correct'); score++;
    } else {
        btn.classList.add('incorrect'); btns[correctIdx].classList.add('correct'); feed.textContent = "❌ Salah!"; feed.className="feedback show"; feed.style.color="#e74c3c"; playSound('wrong');
    }
    answered++; if (answered === quizQuestions.length) document.getElementById('finishQuizBtn').style.display = 'inline-block';
}

function showFinalScore() {
    document.getElementById('quizContainer').style.display = 'none'; document.getElementById('finishQuizBtn').style.display = 'none';
    const final = score * 10;
    document.getElementById('finalScoreText').textContent = final;
    document.getElementById('score-card').style.display = 'block';
}

function playSound(type) { try { const s=audioFiles[type]; if(s){s.currentTime=0;s.play().catch(()=>{});} }catch(e){} }
function toggleMusic() {
    const btn = document.getElementById('musicToggle');
    if (!isMusicPlaying) { audioFiles.bgm.play().then(()=>{ btn.textContent="🔊 Musik: On"; btn.classList.add('playing'); isMusicPlaying=true; }).catch(()=>{}); }
    else { audioFiles.bgm.pause(); btn.textContent="🔇 Musik: Off"; btn.classList.remove('playing'); isMusicPlaying=false; }
}
function createStars() {
    const c = document.getElementById('stars'); for(let i=0; i<300; i++){
        const s = document.createElement('div'); s.className='star';
        s.style.left=Math.random()*100+'%'; s.style.top=Math.random()*100+'%';
        const sz = Math.random()*2; s.style.width=sz+'px'; s.style.height=sz+'px';
        s.style.animationDelay=Math.random()*2+'s'; c.appendChild(s);
    }
}
function loadTextures() {
    Object.keys(planetData).forEach(k => {
        const el = document.getElementById(`p-${k}`);
        if(el) { const i=new Image(); i.src=planetData[k].texture; i.onload=()=>el.style.backgroundImage=`url('${planetData[k].texture}')`; }
    });
}