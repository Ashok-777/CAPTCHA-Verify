// © Ashok-777
// GitHub: https://github.com/Ashok-777

document.addEventListener('DOMContentLoaded', () => {

    let captchaCode = '';
    let verified = false;
    let waitTime = 0;

    const tickBox = document.getElementById('tick-box');
    const canvas = document.getElementById('captcha-canvas');
    const captchaInput = document.getElementById('captcha-input');
    const verifyBtn = document.getElementById('verify-btn');
    const resetBtn = document.getElementById('reset-btn');
    const errorMsg = document.getElementById('error-msg');
    const waitMsg = document.getElementById('wait-msg');
    const loadingScreen = document.getElementById('loading-screen');
    const captchaContainer = document.getElementById('captcha-container');
    const secretPage = document.getElementById('secret-page');
    const secretMsg = document.getElementById('secret-msg');

    // Checkbox toggle
    tickBox.addEventListener('change', () => {
        if (tickBox.checked) {
            generateCaptcha();
            canvas.style.display = 'block';
            captchaInput.style.display = 'block';
            verifyBtn.style.display = 'block';
            resetBtn.style.display = 'block';
        } else {
            canvas.style.display = 'none';
            captchaInput.style.display = 'none';
            verifyBtn.style.display = 'none';
            resetBtn.style.display = 'none';
            errorMsg.textContent = '';
            waitMsg.textContent = '';
            verified = false;
        }
    });

    // Generate CAPTCHA
    function generateCaptcha() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}:<>?';
        let hasNumber = false;
        let hasAlphabet = false;
        let hasSymbol = false;

        while (!hasNumber || !hasAlphabet || !hasSymbol) {
            captchaCode = '';
            for (let i = 0; i < 6; i++) {
                captchaCode += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            hasNumber = /\d/.test(captchaCode);
            hasAlphabet = /[a-zA-Z]/.test(captchaCode);
            hasSymbol = /[^a-zA-Z0-9]/.test(captchaCode);
        }

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Noise background
        for (let i = 0; i < 500; i++) {
            ctx.fillStyle = `rgb(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)})`;
            ctx.fillRect(Math.floor(Math.random()*canvas.width), Math.floor(Math.random()*canvas.height), 2, 2);
        }

        // CAPTCHA text
        ctx.font = '24px Arial';
        ctx.fillStyle = 'black';
        for (let i = 0; i < captchaCode.length; i++) {
            ctx.save();
            ctx.translate(20 + i*30, 50);
            ctx.rotate(Math.floor(Math.random()*30) * Math.PI / 180);
            ctx.fillText(captchaCode[i], 0, 0);
            ctx.restore();
        }

        // Occluding lines
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.moveTo(Math.floor(Math.random()*canvas.width), Math.floor(Math.random()*canvas.height));
            ctx.lineTo(Math.floor(Math.random()*canvas.width), Math.floor(Math.random()*canvas.height));
            ctx.stroke();
        }
    }

    // Verify button
    verifyBtn.addEventListener('click', () => {
        if (waitTime > 0) return;

        const userInput = captchaInput.value.trim();

        if (userInput === captchaCode && tickBox.checked) {
            verified = true;
            loadingScreen.style.display = 'flex';

            setTimeout(() => {
                loadingScreen.style.display = 'none';
                captchaContainer.style.display = 'none';
                secretPage.style.display = 'block';
                secretMsg.textContent = 'You are a human! The secret message is: Hello World!';
            }, 3000);

        } else {
            errorMsg.textContent = 'Invalid CAPTCHA or checkbox not checked!';
            captchaInput.value = '';

            // Start wait timer
            waitTime = 10;
            captchaInput.disabled = true;
            verifyBtn.disabled = true;

            const intervalId = setInterval(() => {
                waitTime--;
                waitMsg.textContent = `Please wait ${waitTime} seconds before trying again.`;

                if (waitTime <= 0) {
                    clearInterval(intervalId);
                    waitMsg.textContent = '';
                    captchaInput.disabled = false;
                    verifyBtn.disabled = false;
                }
            }, 1000);
        }
    });

    // Reset button
    resetBtn.addEventListener('click', () => {
        generateCaptcha();
        captchaInput.value = '';
        errorMsg.textContent = '';
    });

});
 
