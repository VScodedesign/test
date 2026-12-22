
document.addEventListener('scroll', function () {
    if (window.scrollY >= 240){document.querySelector('nav>ul').classList.add('fixed');}
    else{
        document.querySelector('nav>ul').classList.remove('fixed');
    }
})