function myClick(x) {
    const activeSlide = document.querySelector('.active'),
       slides = [...document.querySelectorAll('.pic')],
       currentSlide = slides.indexOf(activeSlide);

    let newIndex = currentSlide + x;


    slides[newIndex].classList.add('active');
    activeSlide.classList.remove('active');
}

const btnAll = document.querySelectorAll('.btn');

btnAll[1].addEventListener('click', () => myClick(1));
btnAll[0].addEventListener('click', () => myClick(-1));