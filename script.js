const storageInfo = document.getElementById("storageInfo");
const commentsContainer = document.getElementById("commentsContainer");
const themeToggle = document.getElementById("themeToggle");
const modalWindow = document.getElementById("modalWindow");
const closeModal = document.getElementById("closeModal");

const browserData = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    cookieEnabled: navigator.cookieEnabled,
    online: navigator.onLine,
    screenWidth: screen.width,
    screenHeight: screen.height,
    windowWidth: window.innerWidth,
    windowHeight: window.innerHeight
};

localStorage.setItem("browserData", JSON.stringify(browserData));
localStorage.setItem("resumeOwner", "Кулька Юрій Степанович");
localStorage.setItem("variant", "15");

function showLocalStorageInfo() {
    storageInfo.innerHTML = "";

    for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        const value = localStorage.getItem(key);
        const paragraph = document.createElement("p");

        paragraph.textContent = `${key}: ${value}`;
        storageInfo.appendChild(paragraph);
    }
}

async function loadComments() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/15/comments");
        const comments = await response.json();

        commentsContainer.innerHTML = "";

        comments.forEach(function (comment) {
            const card = document.createElement("article");
            const title = document.createElement("h3");
            const email = document.createElement("p");
            const text = document.createElement("p");

            card.className = "comment-card";
            title.textContent = comment.name;
            email.textContent = comment.email;
            text.textContent = comment.body;

            card.appendChild(title);
            card.appendChild(email);
            card.appendChild(text);
            commentsContainer.appendChild(card);
        });
    } catch (error) {
        commentsContainer.innerHTML = "<p>Не вдалося завантажити коментарі.</p>";
    }
}

function setThemeByTime() {
    const currentHour = new Date().getHours();

    if (currentHour >= 7 && currentHour < 21) {
        document.body.classList.remove("dark-theme");
        localStorage.setItem("theme", "day");
    } else {
        document.body.classList.add("dark-theme");
        localStorage.setItem("theme", "night");
    }
}

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        localStorage.setItem("theme", "night");
    } else {
        localStorage.setItem("theme", "day");
    }

    showLocalStorageInfo();
});

setTimeout(function () {
    modalWindow.style.display = "flex";
}, 60000);

closeModal.addEventListener("click", function () {
    modalWindow.style.display = "none";
});

window.addEventListener("click", function (event) {
    if (event.target === modalWindow) {
        modalWindow.style.display = "none";
    }
});

setThemeByTime();
showLocalStorageInfo();
loadComments();