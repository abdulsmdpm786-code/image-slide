

let slideShow = 0;
const slides = document.getElementsByClassName('mySlide');
showSlide();


function controlSlide(action) {
    switch (action) {
        case 'prev':
            slideShow--;
            break;
    }

    switch (action) {
        case 'next':
            slideShow++;
            break;

    }

    showSlide();

}

function showSlide () {


    if (slideShow >= slides.length) { slideShow = 0}
    if (slideShow < 0) { slideShow = slides.length - 1}

    for (i = 0; i <slides.length; i++) {
        slides[i].style.display = "none";
    }

    slides[slideShow].style.display = "block"
}

