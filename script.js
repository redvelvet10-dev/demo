const imageInput = document.getElementById('imageInput');
const displayImage = document.getElementById('displayImage');
const typingText = document.getElementById('typing-text');

// Show uploaded image
imageInput.addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            displayImage.src = e.target.result;
            displayImage.style.display = 'block';
        }
        reader.readAsDataURL(file);
    }
});

// Typing animation
const message = "You’re the reason my heart beats a little faster ❤️\nEvery moment with you is magic.";
let index = 0;

function typeMessage() {
    if (index < message.length) {
        typingText.textContent += message.charAt(index);
        index++;
        setTimeout(typeMessage, 80);
    }
}

typeMessage();
