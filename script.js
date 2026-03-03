// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // Navigation Scrolled Effect
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));
});

// Menu Tabs Switching Logic
function openMenu(evt, menuName) {
    // Get all elements with class="menu-content" and hide them
    let tabcontent = document.getElementsByClassName("menu-content");
    for (let i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
        tabcontent[i].classList.remove("tab-active");
    }

    // Get all elements with class="tab-btn" and remove the class "active"
    let tablinks = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }

    // Show the current tab, and add an "active" class to the button that opened the tab
    let selectedTab = document.getElementById(menuName);
    selectedTab.style.display = "block";
    selectedTab.classList.add("tab-active");
    evt.currentTarget.classList.add("active");
}

// Initialize the first tab to be visible
document.addEventListener('DOMContentLoaded', () => {
    // Default open First Tab
    let firstContent = document.getElementsByClassName("menu-content")[0];
    if (firstContent) {
        firstContent.style.display = "block";
        firstContent.classList.add("tab-active");
    }
});
