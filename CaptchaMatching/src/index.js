
const captchaInput = document.querySelector(".captcha_text_field");
const captchaDisplay = document.getElementById("captcha_code");
const refreshBtn = document.querySelector(".reload_btn");
const submitBtn = document.querySelector(".submit_btn");
const message = document.querySelector(".message_to_show");

const captchaCharacters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

let captcha = "";

// Generate a random CAPTCHA code
const generateCaptchaCode = () => {
    captcha = "";

    for (let i = 0; i < 5; i++) {
        const randomIndex = Math.floor(
            Math.random() * captchaCharacters.length
        );

        captcha += captchaCharacters[randomIndex];
    }

    captchaDisplay.textContent = captcha;

    // Reset the input and message
    captchaInput.value = "";
    message.textContent = "Enter the CAPTCHA code above.";
    message.className = "message_to_show";
};

// Check the user's answer
const matchCaptchaCode = (event) => {
    event.preventDefault();

    const userInput = captchaInput.value.trim();

    if (userInput === "") {
        message.textContent = "Please enter the CAPTCHA code.";
        message.className = "message_to_show error";
        captchaInput.focus();
        return;
    }

    if (userInput === captcha) {
        message.textContent = "Code matched successfully!";
        message.className = "message_to_show success";
    } else {
        message.textContent = "Incorrect code. Please try again.";
        message.className = "message_to_show error";
        captchaInput.value = "";
        captchaInput.focus();
    }
};

// Event listeners
refreshBtn.addEventListener("click", generateCaptchaCode);

document.querySelector(".captcha_form").addEventListener(
    "submit",
    matchCaptchaCode
);

// Generate CAPTCHA when the page loads
generateCaptchaCode();
