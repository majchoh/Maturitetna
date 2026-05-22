// Dark mode
const btn = document.getElementById('preklopTeme');

if(localStorage.getItem('tema') === 'dark'){
    document.body.classList.add('dark-mode');
}

btn?.addEventListener('click', ()=>{
    document.body.classList.toggle('dark-mode');

    if(document.body.classList.contains('dark-mode')){
        localStorage.setItem('tema','dark');
    } else {
        localStorage.setItem('tema','light');
    }
});

// Scroll animacije
const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add('animate');
        }
    });
});

document.querySelectorAll('[data-animate]').forEach(el=>{
    observer.observe(el);
});

// Smooth scroll effect 
window.addEventListener('scroll',()=>{
    const hero = document.querySelector('.hero-bg');
    hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;
});