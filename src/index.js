document.addEventListener('DOMContentLoaded', () => {

    let captchaCode = '';
    let waitTime = 0;

    const tickBox = document.getElementById('tick-box');
    const canvas = document.getElementById('captcha-canvas');
    const input = document.getElementById('captcha-input');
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
            input.style.display = 'block';
            verifyBtn.style.display = 'block';
            resetBtn.style.display = 'block';
        } else {
            canvas.style.display = 'none';
            input.style.display = 'none';
            verifyBtn.style.display = 'none';
            resetBtn.style.display = 'none';
            errorMsg.textContent = '';
            waitMsg.textContent = '';
        }
    });

    function generateCaptcha() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}:<>?';
        let hasNumber=false, hasLetter=false, hasSymbol=false;

        while(!hasNumber || !hasLetter || !hasSymbol){
            captchaCode = '';
            for(let i=0;i<6;i++){
                captchaCode += chars.charAt(Math.floor(Math.random()*chars.length));
            }
            hasNumber = /\d/.test(captchaCode);
            hasLetter = /[a-zA-Z]/.test(captchaCode);
            hasSymbol = /[^a-zA-Z0-9]/.test(captchaCode);
        }

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0,0,canvas.width,canvas.height);

        for(let i=0;i<500;i++){
            ctx.fillStyle = `rgb(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)})`;
            ctx.fillRect(Math.floor(Math.random()*canvas.width), Math.floor(Math.random()*canvas.height), 2,2);
        }

        ctx.font = '24px Arial';
        ctx.fillStyle = 'black';
        for(let i=0;i<captchaCode.length;i++){
            ctx.save();
            ctx.translate(20+i*30,50);
            ctx.rotate(Math.random()*0.5-0.25);
            ctx.fillText(captchaCode[i],0,0);
            ctx.restore();
        }

        for(let i=0;i<5;i++){
            ctx.beginPath();
            ctx.moveTo(Math.floor(Math.random()*canvas.width),Math.floor(Math.random()*canvas.height));
            ctx.lineTo(Math.floor(Math.random()*canvas.width),Math.floor(Math.random()*canvas.height));
            ctx.stroke();
        }
    }

    verifyBtn.addEventListener('click', () => {
        if(waitTime>0) return;
        const val = input.value.trim();
        if(val===captchaCode && tickBox.checked){
            loadingScreen.style.display='flex';
            setTimeout(()=>{
                loadingScreen.style.display='none';
                captchaContainer.style.display='none';
                secretPage.style.display='block';
                secretMsg.textContent='You are a human! The secret message is: Hello World!';
            },3000);
        } else {
            errorMsg.textContent='Invalid CAPTCHA or checkbox not checked!';
            input.value='';
            waitTime=10;
            input.disabled=true;
            verifyBtn.disabled=true;
            const interval = setInterval(()=>{
                waitTime--;
                waitMsg.textContent=`Please wait ${waitTime} seconds before trying again.`;
                if(waitTime<=0){
                    clearInterval(interval);
                    input.disabled=false;
                    verifyBtn.disabled=false;
                    waitMsg.textContent='';
                }
            },1000);
        }
    });

    resetBtn.addEventListener('click', ()=>{
        generateCaptcha();
        input.value='';
        errorMsg.textContent='';
    });

});
