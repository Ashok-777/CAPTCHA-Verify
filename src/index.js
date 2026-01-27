// your code goes here
// © Ashok-777
// GitHub: https://github.com/Ashok-777
let captchaCode = '';
let verified = false;
let waitTime = 0;

document.getElementById('tick-box').addEventListener('change', () => {
    if (document.getElementById('tick-box').checked) {
        generateCaptcha();
        document.getElementById('captcha-canvas').style.display = 'block';
        document.getElementById('captcha-input').style.display = 'block';
        document.getElementById('verify-btn').style.display = 'block';
        document.getElementById('reset-btn').style.display = 'block';
    } else {
        document.getElementById('captcha-canvas').style.display = 'none';
        document.getElementById('captcha-input').style.display = 'none';
        document.getElementById('verify-btn').style.display = 'none';
        document.getElementById('reset-btn').style.display = 'none';
        verified = false;
    }
});

function generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}:<>?';
    captchaCode = '';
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
    const canvas = document.getElementById('captcha-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Add noisy background
    for (let i = 0; i < 500; i++) {
        ctx.fillStyle = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
        ctx.fillRect(Math.floor(Math.random() * canvas.width), Math.floor(Math.random() * canvas.height), 2, 2);
    }
    // Draw CAPTCHA code with distortion and rotation
    ctx.font = '24px Arial';
    ctx.fillStyle = 'rgb(0, 0, 0)';
    for (let i = 0; i < captchaCode.length; i++) {
        ctx.save();
        ctx.translate(20 + i * 30, 50);
        ctx.rotate(Math.floor(Math.random() * 30) * Math.PI / 180);
        ctx.fillText(captchaCode[i], 0, 0);
        ctx.restore();
    }
    // Add occluding lines
    for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(Math.floor(Math.random() * canvas.width), Math.floor(Math.random() * canvas.height));
        ctx.lineTo(Math.floor(Math.random() * canvas.width), Math.floor(Math.random() * canvas.height));
        ctx.stroke();
    }
}

document.getElementById('verify-btn').addEventListener('click', () => {
    if (waitTime > 0) {
        return;
    }
    const userInput = document.getElementById('captcha-input').value;
    if (userInput === captchaCode && document.getElementById('tick-box').checked) {
        verified = true;
        document.getElementById('loading-screen').style.display = 'flex';
        setTimeout(() => {
            document.getElementById('loading-screen').style.display = 'none';
            document.getElementById('captcha-container').style.display = 'none';
            document.getElementById('secret-page').style.display = 'block';
            document.getElementById('secret-msg').textContent = 'You are a human! The secret message is: Hello World!';
        }, 3000);
    } else {
        document.getElementById('error-msg').textContent = 'Invalid CAPTCHA or checkbox not checked!';
        document.getElementById('secret-msg').textContent = '';
        waitTime = 10;
        const intervalId = setInterval(() => {
            waitTime--;
            document.getElementById('wait-msg').textContent = `Please wait ${waitTime} seconds before trying again.`;
            if (waitTime === 0) {
                clearInterval(intervalId);
                document.getElementById('wait-msg').textContent = '';
                document.getElementById('captcha-input').disabled = false;
                document.getElementById('verify-btn').disabled = false;
            } else {
                document.getElementById('captcha-input').disabled = true;
                document.getElementById('verify-btn').disabled = true;
            }
        }, 1000);
    }
});

document.getElementById('reset-btn').addEventListener('click', () => {
    generateCaptcha();
    document.getElementById('captcha-input').value = '';
    document.getElementById('error-msg').textContent = '';
});
// © Ashok-777
// GitHub: https://github.com/Ashok-777
