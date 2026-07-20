document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('.header-site-menu a');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        
        if (currentPath === linkPath || (currentPath === "" && linkPath === "index.html")) {
            link.classList.add('active');
        }
    });

    const menuButton = document.querySelector('.toggle-menu-button');
    const siteMenu = document.querySelector('.header-site-menu');

    if (menuButton && siteMenu) {
        menuButton.addEventListener('click', () => {
            menuButton.classList.toggle('is-active');
            siteMenu.classList.toggle('is-show');
        });
    }
});