document.addEventListener('DOMContentLoaded', function() {
    const progressBar = document.querySelector('.progress-bar');
    const progressText = document.querySelector('.progress-text');
    
    if (progressBar && progressText) {
        const percentage = 33;
        const circumference = 2 * Math.PI * 32;
        const offset = circumference - (percentage / 100) * circumference;
        
        setTimeout(() => {
            progressBar.style.strokeDashoffset = offset;
        }, 500);
    }

    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach((item, index) => {
        item.style.animationDelay = `${0.5 + index * 0.1}s`;
    });

    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (!this.classList.contains('active')) {
                navItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Only prevent default for placeholder links (href="#")
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    const greetingSection = document.querySelector('.greeting-section');
    if (greetingSection) {
        const hours = new Date().getHours();
        let greeting = 'Halo';
        
        if (hours < 12) {
            greeting = 'Selamat Pagi';
        } else if (hours < 15) {
            greeting = 'Selamat Siang';
        } else if (hours < 18) {
            greeting = 'Selamat Sore';
        } else {
            greeting = 'Selamat Malam';
        }
    }
});
