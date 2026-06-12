

const glow = document.querySelector(".cursor-glow");

if (glow) {
    document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });
}



const hiddenElements = document.querySelectorAll(".hidden");

if (hiddenElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            } else {
                entry.target.classList.remove("show");
            }
        });
    }, { threshold: 0.1 });

    hiddenElements.forEach((el) => observer.observe(el));

    window.addEventListener("load", () => {
        hiddenElements.forEach((el) => el.classList.add("show"));
    });
}



const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    });
}



const textElement = document.querySelector(".typing-text");

if (textElement) {

    const texts = [
        "Unlock Your Cosmic Destiny ",
        "Discover Your Zodiac Power ",
        "The Universe Has A Message ",
        "Reveal Your Future With AstroSwami "
    ];

    let textIndex = 0;
    let charIndex = 0;

    function typeText() {
        if (charIndex < texts[textIndex].length) {
            textElement.textContent += texts[textIndex].charAt(charIndex);
            charIndex++;
            setTimeout(typeText, 100);
        } else {
            setTimeout(eraseText, 2000);
        }
    }

    function eraseText() {
        if (charIndex > 0) {
            textElement.textContent =
                texts[textIndex].substring(0, charIndex - 1);

            charIndex--;
            setTimeout(eraseText, 50);
        } else {
            textIndex = (textIndex + 1) % texts.length;
            setTimeout(typeText, 500);
        }
    }

    typeText();
}



const generateBtn = document.getElementById("generate-btn");
const result = document.getElementById("horoscope-result");
const zodiacSelect = document.getElementById("zodiac-select");

const horoscopes = {
    Aries: "Today is the perfect day to take bold action.",
    Taurus: "Patience will bring success.",
    Gemini: "A surprising conversation may shift your mood.",
    Cancer: "Trust your intuition.",
    Leo: "Confidence opens new doors.",
    Virgo: "Focus on small details.",
    Libra: "Balance your emotions.",
    Scorpio: "Transformation is near.",
    Sagittarius: "Adventure is coming.",
    Capricorn: "Hard work is paying off.",
    Aquarius: "Creative ideas will shine.",
    Pisces: "Emotional energy inspires others."
};

if (generateBtn && result && zodiacSelect) {
    generateBtn.addEventListener("click", () => {

        const selected = zodiacSelect.value;

        if (!selected) {
            result.innerHTML = "Please choose your zodiac sign ✦";
        } else {
            result.innerHTML = horoscopes[selected];
        }
    });
}



const chatbot = document.querySelector(".chatbot");
const chatbotToggle = document.querySelector(".chatbot-toggle");
const sendBtn = document.getElementById("send-btn");
const chatInput = document.getElementById("chat-input");
const chatBody = document.getElementById("chat-body");

const replies = [
    "The stars suggest transformation ✦",
    "A hidden opportunity is near ☾",
    "Your cosmic energy is strong 🔮",
    "Trust your intuition ★",
    "A new beginning is coming ☼"
];

if (chatbot && chatbotToggle) {

    chatbotToggle.addEventListener("click", () => {
        chatbot.style.display =
            chatbot.style.display === "flex" ? "none" : "flex";
    });
}

if (sendBtn && chatInput && chatBody) {

    sendBtn.addEventListener("click", () => {

        const message = chatInput.value.trim();
        if (!message) return;

        const userMsg = document.createElement("div");
        userMsg.classList.add("user-message");
        userMsg.textContent = message;
        chatBody.appendChild(userMsg);

        setTimeout(() => {

            const botMsg = document.createElement("div");
            botMsg.classList.add("bot-message");

            botMsg.textContent =
                replies[Math.floor(Math.random() * replies.length)];

            chatBody.appendChild(botMsg);
            chatBody.scrollTop = chatBody.scrollHeight;

        }, 800);

        chatInput.value = "";
    });
}



const readingBtn = document.querySelector(".hero-btn");
const msgBox = document.getElementById("reading-message");

if (readingBtn && msgBox) {

    readingBtn.addEventListener("click", () => {

        msgBox.textContent =
            "🔮 Go to Horoscope section and select your zodiac sign!";

        msgBox.style.opacity = "1";

        setTimeout(() => {
            msgBox.style.opacity = "0";
        }, 4000);
    });
}



const bookBtn = document.getElementById("book-btn");
const popup = document.getElementById("booking-popup");

if (bookBtn && popup) {

    bookBtn.addEventListener("click", () => {

        const name = document.getElementById("user-name")?.value;
        const date = document.getElementById("user-date")?.value;
        const time = document.getElementById("user-time")?.value;
        const type = document.getElementById("consult-type")?.value;

        if (!name || !date || !time || !type) {
            alert("⚠️ Please fill all details first");
            return;
        }

        popup.classList.add("show");

        setTimeout(() => {
            popup.classList.remove("show");

            const message = `🟄 AstroSwami Consultation Booking 🟄\nName: ${name}\nDate: ${date}\nTime: ${time}\nType: ${type}`;

            const phoneNumber = "918800153888";
            const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

            window.open(url, "_blank");

        }, 1500);

    });
}


const loginForm = document.getElementById("login-form");
const createBtn = document.getElementById("create-account");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const usernameInput = document.getElementById("username");

if (createBtn && emailInput && passwordInput && usernameInput) {

    createBtn.addEventListener("click", () => {

        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (!username || !email || !password) {
            alert("Please fill all fields");
            return;
        }

        localStorage.setItem("astroUser", username);
        localStorage.setItem("astroEmail", email);
        localStorage.setItem("astroPassword", password);

        alert("Account Created Successfully ✨");
    });
}

if (loginForm) {

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = emailInput?.value.trim();
        const password = passwordInput?.value.trim();

        const savedEmail = localStorage.getItem("astroEmail");
        const savedPassword = localStorage.getItem("astroPassword");

        if (email === savedEmail && password === savedPassword) {

            alert("Login Successful ✨");
            window.location.href = "index.html";

        } else {
            alert("Incorrect Email or Password");
        }
    });
}



window.addEventListener("DOMContentLoaded", () => {

    const user = localStorage.getItem("astroUser");
    const greeting = document.getElementById("user-greeting");

    if (user && greeting) {
        greeting.textContent = `🔮 Hi, ${user}`;
    }

});