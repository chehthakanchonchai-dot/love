// --- ไฟล์: script.js ---

const phrases = [
      "รักนะค้าบบ 💖", "คิดถึงมาก", "รักอ้วนน", 
    "🤟", "love youuuuu", "love วารินท์", 
    "❤️", "miss you", "i love you", 
    "น่ารักที่สุด", "จุ๊บๆ", "รักที่สุด",
    "love youuuu", "วารินท์", "รักที่สุดในโลก"
];

const imageSources = [
   '1.jpg',
    'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOXQ4OGJrdzl5anJndDR6OTY2dnpub3Rhc2gwa2lreWRqeHRrbWVtNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Ie4CIIvQS0bk3zwZlM/200.webp',
    'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdjY0aDNibnM5empxMTF4d29iZzVhczJ6cnI1ODAxendmbHVkMDA2dCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/KztT2c4u8mYYUiMKdJ/200.webp', // ซ้ำได้
    'https://media1.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3anZqYXZndDB0MGZ4NHhudHlqNXR0cXN0OHR4eGsxNnY1YXF2aG16NSZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/9d3LQ6TdV2Flo8ODTU/giphy.webp', // ซ้ำได้
    'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdjY0aDNibnM5empxMTF4d29iZzVhczJ6cnI1ODAxendmbHVkMDA2dCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/qFmdpUKAFZ6rMobzzu/giphy.webp',
    'https://media0.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3d2F1czVmZmF4OTdvb2FubGx3NTB3MHhrcW5sMHkyMTJkbWZ0dTE0YiZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/1JmGiBtqTuehfYxuy9/200.webp'
];

const scene = document.getElementById('scene');

// ตัวแปรเก็บสีปัจจุบัน (เริ่มต้นที่สีขาว)
let currentGlow = "whiteGlow"; 

function init() {
    setInterval(createText, 400); 
    setInterval(createHeart, 300); 
    
    if (imageSources.length > 0) {
        setInterval(createImage, 1000); 
    }

    // --- ส่วนควบคุมเวลา ---

    // 1. วินาทีที่ 5: เปลี่ยนเป็น "สีชมพู"
    setTimeout(() => {
        currentGlow = "pinkGlow";
    }, 5000);

    // 2. วินาทีที่ 10: เปลี่ยนกลับเป็น "สีขาว" ... และเริ่มวนลูป
    setTimeout(() => {
        currentGlow = "whiteGlow"; // กลับเป็นขาว

        // ตั้งระบบวนลูปทุกๆ 5 วินาทีต่อจากนี้
        setInterval(() => {
            // เช็คว่าตอนนี้สีอะไร แล้วสลับเป็นอีกสี
            if (currentGlow === "whiteGlow") {
                currentGlow = "pinkGlow";
            } else {
                currentGlow = "whiteGlow";
            }
        }, 5000); // 5000 ms = 5 วินาที

    }, 10000);
}

function createText() {
    if (document.getElementsByClassName('love-text').length > 50) return;

    const el = document.createElement('div');
    el.classList.add('love-text');
    el.innerText = phrases[Math.floor(Math.random() * phrases.length)];

    const x = Math.random() * 80 + 10; 
    el.style.left = `${x}%`;

    const size = Math.random() * 20 + 16; 
    el.style.fontSize = `${size}px`;

    const duration = Math.random() * 5 + 5; 
    
    // ดึงค่าจาก currentGlow ที่จะเปลี่ยนไปเรื่อยๆ ตามเวลา
    el.style.animation = `floatText ${duration}s linear forwards, ${currentGlow} 1s infinite alternate`;

    scene.appendChild(el);
    setTimeout(() => { el.remove(); }, duration * 1000);
}

function createHeart() {
    if (document.getElementsByClassName('heart').length > 30) return;

    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = Math.random() > 0.5 ? '❤️' : '💖';

    const x = Math.random() * 100;
    heart.style.left = `${x}%`;

    const size = Math.random() * 20 + 10;
    heart.style.fontSize = `${size}px`;

    const duration = Math.random() * 4 + 3;
    heart.style.animation = `floatHeart ${duration}s linear forwards`;

    scene.appendChild(heart);
    setTimeout(() => { heart.remove(); }, duration * 1000);
}

function createImage() {
    if (document.getElementsByClassName('falling-image').length > 20) return;
    if (imageSources.length === 0) return;

    const img = document.createElement('img');
    img.classList.add('falling-image');
    img.src = imageSources[Math.floor(Math.random() * imageSources.length)]; 

    const size = Math.random() * 60 + 40; 
    img.style.width = `${size}px`;
    img.style.height = `${size}px`;

    const x = Math.random() * 90; 
    img.style.left = `${x}%`;

    const duration = Math.random() * 6 + 6; 
    img.style.animation = `floatImage ${duration}s linear forwards`;

    scene.appendChild(img);
    setTimeout(() => { img.remove(); }, duration * 1000);
}

init();