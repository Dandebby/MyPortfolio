const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const body = document.body;
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section')
let ticking = false;

document.addEventListener('DOMContentLoaded', function () {
    const modeToggle = document.querySelector('.mode');
    const body = document.body;

    // Check if user has a saved preference, otherwise default to dark mode
    const savedMode = localStorage.getItem('theme-mode') || 'dark-mode';
    body.className = savedMode;

    // Update toggle button icon based on current mode
    updateToggleIcon();

    // Add click event listener to mode toggle button
    modeToggle.addEventListener('click', function (e) {
        e.preventDefault();

        if (body.classList.contains('dark-mode')) {
            body.className = 'light-mode';
            localStorage.setItem('theme-mode', 'light-mode');
        } else {
            body.className = 'dark-mode';
            localStorage.setItem('theme-mode', 'dark-mode');
        }

        updateToggleIcon();
    });

    function updateToggleIcon() {
        const modeLink = modeToggle.querySelector('a');
        if (body.classList.contains('dark-mode')) {
            modeLink.innerHTML = '☀️'; // Sun icon for switching to light mode
        } else {
            modeLink.innerHTML = '🌙'; // Moon icon for switching to dark mode
        }
    }
})

function updateActiveNavigation() {
    let currentSectionId = '';
    const scrollPosition = window.pageYOffset + 150;


    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.clientHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            currentSectionId = section.getAttribute('id');
        }
    });


    if (!currentSectionId) {
        sections.forEach(section => {
            if (scrollPosition >= section.offsetTop - 100) {
                currentSectionId = section.getAttribute('id');
            }
        });
    }


    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href');
        if (linkHref === `#${currentSectionId}`) {
            link.classList.add('active');
        }
    });

    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateActiveNavigation);
        ticking = true;
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', function () {
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
})

hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : 'auto';
});


const mobileNavItems = document.querySelectorAll('.mobile-nav a');
mobileNavItems.forEach(item => {
    item.addEventListener('click', function () {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        body.style.overflow = 'auto';
    });
});


mobileNav.addEventListener('click', function (e) {
    if (e.target === mobileNav) {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        body.style.overflow = 'auto';
    }
});
