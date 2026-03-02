// 1. 魅惑版語言包
const languages = {
    "zh-TW": { 
        text: "夜深了...", 
        sub: "今晚，你想聊些什麼？", 
        langCode: "zh-TW" 
    },
    "en-US": { 
        text: "Hello, Stranger.", 
        sub: " The night is young, and so are we.", 
        langCode: "en-US" 
    },
    "ja-JP": { 
        text: "月が綺麗ですね", // 夏目漱石經典名句，暗示「我愛你」
        sub: "今夜は帰りたくない...", 
        langCode: "ja-JP" 
    },
    "fr-FR": { 
        text: "Bonsoir, mon amour", 
        sub: "Voulez-vous danser avec moi?", 
        langCode: "fr-FR" 
    }
};

const langSelector = document.getElementById('lang-selector');
const greetingEl = document.getElementById('greeting-text');
const subGreetingEl = document.getElementById('sub-greeting');
const speakBtn = document.getElementById('speak-btn');
let currentLang = "zh-TW";

// 2. 打字機特效（稍微放慢，營造優雅感）
function typeWriter(text, element, speed = 120) {
    element.innerHTML = "";
    element.classList.add("typing");
    let i = 0;
    
    if (element.typingInterval) clearInterval(element.typingInterval);

    element.typingInterval = setInterval(() => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(element.typingInterval);
            element.classList.remove("typing");
        }
    }, speed);
}

// 3. 更新內容
function updateContent(langKey) {
    currentLang = langKey;
    const data = languages[langKey];
    
    typeWriter(data.text, greetingEl, 100);
    
    subGreetingEl.style.opacity = 0;
    subGreetingEl.textContent = data.sub;
    setTimeout(() => {
        subGreetingEl.style.transition = "opacity 2s ease"; // 慢速淡入
        subGreetingEl.style.opacity = 1;
    }, 500);
}

// 4. 低沈嗓音設定 (TTS)
function speakGreeting() {
    if (!('speechSynthesis' in window)) return;

    const data = languages[currentLang];
    const utterance = new SpeechSynthesisUtterance(data.text + "..." + data.sub); // 連在一起念
    
    utterance.lang = data.langCode;
    utterance.rate = 0.7; // 語速：很慢，慵懶的感覺
    utterance.pitch = 0.6; // 音調：低沈，更有磁性
    utterance.volume = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
}

// 事件監聽
langSelector.addEventListener('change', (e) => updateContent(e.target.value));
speakBtn.addEventListener('click', speakGreeting);

// 初始化
updateContent(currentLang);