let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide) => {
        slide.classList.remove("active");
        slide.pause();
        slide.currentTime = 0;
    });
    slides[index].classList.add("active");
    slides[index].play();
}

showSlide(currentSlide);


let autoSlide = setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}, 5000);

document.querySelector(".prev").addEventListener("click", () => {
    clearInterval(autoSlide);
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
});

document.querySelector(".next").addEventListener("click", () => {
    clearInterval(autoSlide);
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
});

document.addEventListener('DOMContentLoaded', function () {


    const form = document.getElementById('feedbackForm');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();


            const name = form.querySelector('input[type="text"]').value;

            if (name) {
                alert("Thank you " + name + "! Your feedback has been sent successfully.");
                form.reset();
            }
        });
    }


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});