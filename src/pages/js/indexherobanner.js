// Get every slide in the hero banner
const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

// Show one slide
function showSlide(index){

    slides.forEach(slide => {

        slide.classList.remove("active");

        // Pause any videos
        if(slide.tagName === "VIDEO"){

            slide.pause();
            slide.currentTime = 0;

        }

    });

    // Select the active slide
    const activeSlide = slides[index];

    activeSlide.classList.add("active");

    // Play video if this slide is a video
    if(activeSlide.tagName === "VIDEO"){

        activeSlide.play();

    }

}

// Move to next slide
function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

}

// When a video finishes, move to the next slide
slides.forEach(slide => {

    if(slide.tagName === "VIDEO"){

        slide.addEventListener("ended", nextSlide);

    }

});

// Start the slideshow
showSlide(currentSlide);

// Only auto-advance images
setInterval(() => {

    if(slides[currentSlide].tagName !== "VIDEO"){

        nextSlide();

    }

}, 5000);