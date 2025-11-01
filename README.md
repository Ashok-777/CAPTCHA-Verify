# CAPTCHA-Verify

A secure, client-side CAPTCHA verification system for personal websites. It combines a "I'm not a robot" checkbox with a 6-character alphanumeric CAPTCHA rendered on a canvas using distortion techniques making it highly resistant to bots. On successful verification, it reveals a hidden message or section of the site.


# 🔐 Advanced CAPTCHA Verification System

This CAPTCHA verification system is specifically designed for personal or portfolio websites to protect against automated bot attacks. It employs a simple two-step verification process:

- A human-verification checkbox ("I'm not a robot")  
- A secure CAPTCHA challenge rendered using the HTML5 Canvas API

The CAPTCHA code is a complex 6-character string that includes **uppercase and lowercase letters, numbers, and special characters**. To make it very hard for bots and OCR (Optical Character Recognition) tools to solve, the CAPTCHA uses multiple **visual distortion techniques**, such as:

- Occluding lines  
- Negative kerning (tight spacing)  
- Character rotation  
- Waving and warping distortions  
- Random color noise background  

This combination ensures the CAPTCHA is very difficult for bots to bypass, while still being readable by humans. Only when the checkbox is ticked **and** the correct CAPTCHA is entered, users gain access to a hidden message or secret section of the website — acting as a secure gateway or fun easter egg.

---

## ✅ Key Features

- ✔️ Human-verification checkbox  
- 🔒 Secure 6-character CAPTCHA: alphanumeric (upper and lowercase) + special characters  
- 🖼️ CAPTCHA rendered on HTML5 Canvas with layered visual distortions  
- ⛔ Lockout timer after incorrect attempts (10 seconds)  
- 🔁 CAPTCHA reset button to generate a new challenge  
- 🎉 Reveals hidden message or content upon successful verification  

---

## 🧠 Why This CAPTCHA?

Unlike simple text CAPTCHAs, this system uses layered distortion techniques that defeat most automated OCR bots. While fully client-side, it provides a decent level of bot protection for static or personal sites without needing a backend.

---

## 💡 Use Cases

- Personal or portfolio websites  
- Easter eggs or hidden site sections  
- Front-end coding practice and challenges  
- Lightweight protection for static sites  

---

## 🧪 How It Works

1. User ticks the "I'm not a robot" checkbox.  
2. CAPTCHA appears showing a 6-character distorted code.  
3. User enters the CAPTCHA code and clicks "Verify".  
4. If correct, a loading screen appears, then a secret message is revealed.  
5. If incorrect, input is disabled for 10 seconds to prevent spamming.  
6. User can reset the CAPTCHA anytime to get a new challenge.  

---
Here’s a clear **Installation & Execution** guide for your CAPTCHA Verification system so users can easily run it locally:

---
## License

This project is licensed under the MIT License. See the License file for details.

---

## 💻 Installation & Execution

Follow these steps to run the **CAPTCHA Verification** system on your local machine:

---


### 1. Download or Clone the Project

You can either:

**Option A – Download ZIP:**

1. Go to your [CAPTCHA Verification GitHub Repository](https://github.com/yourusername/captcha-verification)
2. Click **Code → Download ZIP**
3. Extract the ZIP to a folder on your computer

**Option B – Clone with Git:**

```bash
git clone https://github.com/yourusername/captcha-verification.git
cd captcha-verification
```

---

### 2. Open the Project

1. Inside the project folder, locate the `index.html` file.
2. Double-click `index.html` **or** right-click → **Open with** → choose your preferred modern browser (Chrome, Firefox, Edge, etc.).

> ✅ The CAPTCHA system will load. Tick the checkbox to generate a CAPTCHA, enter the code, and verify to unlock the secret message.

---

### 3. Optional: Run via Local Server (Recommended for Development)

Using a local server is useful if you plan to edit the files and want automatic refresh:

```bash
# Install live-server globally (requires Node.js)
npm install -g live-server

# Start the server in the project folder
live-server
```

This will automatically open the project in your default browser and reload on code changes.

---

### 4. How to Use

1. Tick the **“I’m not a robot”** checkbox.
2. Enter the 6-character CAPTCHA displayed on the canvas.
3. Click **Verify**.
4. If correct, a loading screen will appear, then the secret message will be revealed.
5. If incorrect, the input will be locked for 10 seconds. You can click **Reset CAPTCHA** to try a new code.

---

This approach allows any user—even without coding knowledge—to run and explore your CAPTCHA system safely.

---

If you want, I can also **write a concise Markdown README.md** with screenshots and this installation guide ready for GitHub, so users can directly copy and paste it. Do you want me to do that?
