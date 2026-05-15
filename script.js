let currentIndex = 0;
const images = document.querySelectorAll('.gallery-item');
const totalImages = images.length;
const gallery = document.querySelector('.gallery');
const galleryContainer = document.querySelector('.gallery-container');
let autoScrollInterval;

function updateGallery() {
    const offset = -currentIndex * 100;
    gallery.style.transform = `translateX(${offset}%)`;
}

function nextImage() {
    if (currentIndex < totalImages - 1) {
        currentIndex++;
    }
    else {
        currentIndex = 0;
    }
    updateGallery();
}

function prevImage() {
    if (currentIndex > 0) {
        currentIndex--;
    }
    else {
        currentIndex = totalImages - 1;
    }
    updateGallery();
}

document.getElementById('nextButton').addEventListener('click', nextImage);
document.getElementById('prevButton').addEventListener('click', prevImage);

function startAutoScroll() {
    autoScrollInterval = setInterval(() => {
        nextImage();
    }, 2000);
}

function stopAutoScroll() {
    clearInterval(autoScrollInterval)
}

startAutoScroll();

galleryContainer.addEventListener('mouseenter', () => {
    stopAutoScroll();
});

galleryContainer.addEventListener('mouseleave', () => {
    startAutoScroll();
});

document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let userword = document.getElementById("userword").value;

    let isValid = true;

    if (username == "") {
        document.getElementById("usernameError").textContent = "Имя пользователя обязательно."
        isValid = false
    }
    else {
        document.getElementById("usernameError").textContent = ""
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById("emailError").textContent = "Некорректный email.";
        isValid = false
    }
    else {
        document.getElementById("emailError").textContent = ""
    }

    if (userword == "") {
        document.getElementById("userwordError").textContent = "Сообщение пользователя обязательно."
        isValid = false
    }
    else {
        document.getElementById("userwordError").textContent = ""
    }

    if (isValid ==true) {
        alert("Форма успешно отправлена!")
        document.getElementById("username").value = ""
        document.getElementById("email").value = ""
        document.getElementById("userword").value = ""
    }
})