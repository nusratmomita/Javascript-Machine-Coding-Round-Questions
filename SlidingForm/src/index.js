const loginForm = document.getElementById("login_form");
const signupForm = document.getElementById("signup_form");
// console.log(signupForm);

signupForm.classList.add("hidden");

const loginBtn = document.querySelector(".login_btn");
const signupBtn = document.querySelector(".signup_btn");
// console.log(loginBtn)
loginBtn.classList.add("active_btn");

const slider = document.querySelector(".slider");

loginBtn.addEventListener("click" , () => {
    // console.log("hi from login form")
    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

    loginBtn.classList.add("active_btn");
    signupBtn.classList.remove("active_btn");

    slider.classList.remove("moveSlider");
})

signupBtn.addEventListener("click" , () => {
    // console.log("hi from signup form")
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    signupBtn.classList.add("active_btn");
    loginBtn.classList.remove("active_btn");

    slider.classList.add("moveSlider");
})

