// ArenaGamingCI - Gaming Universe Interactive Script

// Toggle mobile menu
document.addEventListener('DOMContentLoaded', function() {
    const menuButton = document.querySelector('.md\\:hidden');
    
    if (menuButton) {
        menuButton.addEventListener('click', function() {
            alert('Mobile Menu Coming Soon! 🎮');
        });
    }

    // Handle form submission
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            alert(`🎮 Thanks for subscribing! Welcome to ArenaGamingCI with: ${email}`);
            this.reset();
        });
    }

    // Scroll animation for cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease-in';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe game cards
    document.querySelectorAll('.hover\\:shadow-xl').forEach(card => {
        observer.observe(card);
    });
});

// Inject CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.5;
        }
    }
`;
document.head.appendChild(style);

console.log('🎮 ArenaGamingCI - Welcome to the Gaming Universe! 🎮');
