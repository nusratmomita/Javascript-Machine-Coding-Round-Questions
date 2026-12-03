const loginForm = document.getElementById("login_form");
const signupForm = document.getElementById("signup_form");
// console.log(signupForm);

signupForm.style.display = "none";

const loginBtn = document.querySelector(".login_btn");
const signupBtn = document.querySelector(".signup_btn");
// console.log(loginBtn)
loginBtn.classList.add("active_btn");

loginBtn.addEventListener("click" , () => {
    // console.log("hi from login form")
    signupForm.style.display = "none";
    loginForm.style.display = "block";

    loginBtn.classList.add("active_btn");
    signupBtn.classList.remove("active_btn");
})

signupBtn.addEventListener("click" , () => {
    // console.log("hi from signup form")
    signupForm.style.display = "block";
    loginForm.style.display = "none";

    signupBtn.classList.add("active_btn");
    loginBtn.classList.remove("active_btn");
})

