document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Active Link Handler
    const navLinks = document.querySelectorAll('.nav-link');
    const currentLocation = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentLocation) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 2. Login Form Validation & UX
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = loginForm.querySelector('#email').value;
            const password = loginForm.querySelector('#password').value;

            if (email.includes('@') && password.length >= 8) {
                loginForm.innerHTML = '<p class="success-msg">Redirecting to your dashboard...</p>';
                setTimeout(() => window.location.href = 'profile.html', 1500);
            } else {
                alert('Please enter a valid email and a password of at least 8 characters.');
            }
        });
    }

    // 3. Browse Page Filters (Mock interactivity)
    const browseForm = document.querySelector('.browse-filters');
    if (browseForm) {
        browseForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(browseForm);
            const params = Object.fromEntries(formData.entries());
            console.log('Filtering profiles with:', params);
            // Simulate results loading
            const grid = document.querySelector('.profiles-grid');
            grid.style.opacity = '0.5';
            setTimeout(() => grid.style.opacity = '1', 500);
        });
    }

    // 4. Like/Message Button Interaction
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('action-like')) {
            e.target.classList.toggle('active');
            e.target.style.color = e.target.classList.contains('active') ? '#EB6F92' : '#ccc';
        }
        
        if (e.target.classList.contains('action-message')) {
            alert('Opening secure chat window...');
        }
    });

    // 5. Smooth Scroll for "Edit Profile" link
    const editLink = document.querySelector('a[href="#edit-profile"]');
    if (editLink) {
        editLink.addEventListener('click', (e) => {
            e.preventDefault();
            const section = document.querySelector('.profile-details-section');
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // 6. Intersection Observer for subtle animations on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card, .profile-card, .story-highlight').forEach(el => {
        el.classList.add('fade-el');
        observer.observe(el);
    });
});

// CSS Injection for dynamic states
const style = document.createElement('style');
style.innerHTML = `
    .fade-el { opacity: 0; transform: translateY(20px); transition: all 0.6s ease-out; }
    .fade-in { opacity: 1; transform: translateY(0); }
    .action-like.active { transform: scale(1.2); }
    .success-msg { text-align: center; font-weight: bold; padding: 2rem; color: #EB6F92; }
`;
document.head.appendChild(style);