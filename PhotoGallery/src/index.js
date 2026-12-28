const sliderImages = document.querySelectorAll('.slide');

const leftArrow = document.querySelector('.left_arrow');
const rightArrow = document.querySelector('.right_arrow');

let currentImage = 0;

function reset(){
    for(let i=0;i<sliderImages.length;i++){
        sliderImages[i].style.display = 'none';
    }
}

function startSlide(){
    reset();
    sliderImages[currentImage].style.display = 'block';
}

// (+ sliderImages.length) -> to avoid negative bound
function slideLeft(){
    currentImage = (currentImage - 1 + sliderImages.length) % sliderImages.length;
    startSlide();
}

function slideRight(){
    currentImage = (currentImage + 1) % sliderImages.length;
    startSlide();
}

leftArrow.addEventListener("click" , slideLeft)

rightArrow.addEventListener("click" , slideRight)

startSlide();