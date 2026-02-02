export function initProgressAnimation() {
    const skillsSection = document.querySelector('.about__skills');
    const skillItems = document.querySelectorAll('.skill-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillItems.forEach(item => {
                    const progress = item.getAttribute('data-progress');
                    
                    const progressBar = item.querySelector('.skill-info');

                    if (progressBar) {
                        progressBar.style.width = progress + '%';
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 1 });

    if (skillsSection) {
        observer.observe(skillsSection);
    }
}