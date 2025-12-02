let slideIndex = 0;
let ruleazaSlideshow = false;

function activeazaSlideshow() {
    if (ruleazaSlideshow === true) 
        return; 
    
    ruleazaSlideshow = true;
    let staticImages = document.getElementById("imagini-statice");

    if (staticImages) 
        staticImages.style.display = "none";

    let slideshow = document.getElementById("slideshow-container");

    if (slideshow) 
        slideshow.style.display = "block";

    showSlidesAuto();
}

function showSlidesAuto() {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    
    if (slides.length === 0) 
        return;

    for (i = 0; i < slides.length; i++) 
        slides[i].style.display = "none";
    
    slideIndex++;

    if (slideIndex > slides.length) 
        slideIndex = 1;  

    slides[slideIndex-1].style.display = "block";  

    setTimeout(showSlidesAuto, 3000); ///////3 secunde;
}