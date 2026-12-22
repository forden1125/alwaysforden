
window.addEventListener('scroll', function(){
    if(window.scrollY>= 240){
        document.querySelector('ul').classList.add('fixed');
    }else{
        document.querySelector('ul').classList.remove('fixed');
    }
})
