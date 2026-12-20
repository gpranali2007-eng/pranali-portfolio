// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(event) {

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});


// Active navigation link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

    let currentSection = '';

    sections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.getAttribute('id');
        }

    });

    navLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }

    });

});


// Welcome message
console.log("Welcome to Pranali's Portfolio!");


// Dynamic copyright year
const footer = document.querySelector('footer p');

if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} Pranali Gaikwad | All Rights Reserved.`;
}