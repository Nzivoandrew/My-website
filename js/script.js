// ==========================================
// Section Navigation and Scrolling
// ==========================================
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Optimize for passive scroll events
window.addEventListener('scroll', () => {}, { passive: true });

// Handle navigation link clicks
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        link.classList.add('active');
        
        // Close mobile menu
        navMenu.classList.remove('active');
        
        // Get the section to scroll to
        const targetSection = link.getAttribute('data-section');
        const section = document.getElementById(targetSection);
        
        if (section) {
            // Remove active class from all sections
            sections.forEach(s => s.classList.remove('active'));
            // Add active class to target section
            section.classList.add('active');
            
            // Scroll to section
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
    }
});

// ==========================================
// Handle CTA Button and Anchor Links
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;
        
        // Get section ID from href
        const sectionId = href.substring(1);
        const section = document.getElementById(sectionId);
        
        if (section) {
            e.preventDefault();
            
            // Remove active class from all sections
            sections.forEach(s => s.classList.remove('active'));
            // Add active class to target section
            section.classList.add('active');
            
            // Update nav link active state
            navLinks.forEach(navLink => {
                navLink.classList.remove('active');
                if (navLink.getAttribute('data-section') === sectionId) {
                    navLink.classList.add('active');
                }
            });
            
            // Close mobile menu
            navMenu.classList.remove('active');
            
            // Scroll to section
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==========================================
// Lazy Loading Images
// ==========================================
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('image-fade');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px',
            threshold: 0.01
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize lazy loading
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupLazyLoading);
} else {
    setupLazyLoading();
}

// Ensure scroll detection is triggered
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(updateActiveSection, 100);
});

// ==========================================
// Scroll Detection for Navigation
// ==========================================
// Scroll Detection with passive listener
let ticking = false;
let lastScrollY = 0;

function updateActiveSection() {
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    // Update nav links active state
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === currentSection) {
            link.classList.add('active');
        }
    });
    
    // Update sections active state for visibility
    sections.forEach(section => {
        section.classList.remove('active');
        if (section.getAttribute('id') === currentSection) {
            section.classList.add('active');
        }
    });
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    lastScrollY = window.pageYOffset;
    
    if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
    }
}, { passive: true });

// ==========================================
// Intersection Observer for Section Animations
// ==========================================
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// ==========================================
// Skill Progress Animation
// ==========================================
let skillsAnimated = false;

const skillsSection = document.getElementById('skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                animateSkillBars();
                skillsAnimated = true;
            }
        });
    }, { threshold: 0.5 });
    
    skillsObserver.observe(skillsSection);
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.transition = 'width 1s ease';
            bar.style.width = width;
        }, index * 100);
    });
}

// ==========================================
// Chart.js Initialization
// ==========================================
// Chart Initialization - Now using skill bar format
// ==========================================
function initializeCharts() {
    // Restore charts using polarArea for a different visual style
    const netEl = document.getElementById('networkingChart');
    if (netEl) {
        const networkingCtx = netEl.getContext('2d');
        new Chart(networkingCtx, {
            type: 'polarArea',
            data: {
                labels: ['IT Support', 'Network Setup', 'Cisco Packet Tracer', 'Linux Admin', 'Cybersecurity'],
                datasets: [{
                    data: [85, 80, 75, 80, 70],
                    backgroundColor: [
                        'rgba(0,102,204,0.85)',
                        'rgba(0,102,204,0.7)',
                        'rgba(0,102,204,0.55)',
                        'rgba(0,102,204,0.4)',
                        'rgba(0,102,204,0.25)'
                    ],
                    borderColor: 'rgba(255,255,255,0.9)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'right' }
                },
                scales: {
                    r: {
                        grid: { color: 'rgba(0,0,0,0.06)' },
                        ticks: { display: false }
                    }
                }
            }
        });
    }

    const progEl = document.getElementById('programmingChart');
    if (progEl) {
        const programmingCtx = progEl.getContext('2d');
        new Chart(programmingCtx, {
            type: 'polarArea',
            data: {
                labels: ['Web Development', 'Data Annotation', 'Data Analysis', 'Virtualization'],
                datasets: [{
                    data: [85, 80, 75, 80],
                    backgroundColor: [
                        'rgba(0,179,102,0.85)',
                        'rgba(0,179,102,0.65)',
                        'rgba(0,179,102,0.45)',
                        'rgba(0,179,102,0.25)'
                    ],
                    borderColor: 'rgba(255,255,255,0.9)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'right' }
                },
                scales: {
                    r: {
                        grid: { color: 'rgba(0,0,0,0.06)' },
                        ticks: { display: false }
                    }
                }
            }
        });
    }
}

// Initialize charts when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCharts);
} else {
    initializeCharts();
}

// ==========================================
// Contact Form Handling
// ==========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Validate form
        if (!name || !email || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showNotification('Please enter a valid email', 'error');
            return;
        }
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Here you would typically send the form data to a server
        setTimeout(() => {
            showNotification('Message sent successfully! Thank you for reaching out.', 'success');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#00b366' : '#ff4444'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-family: 'Poppins', sans-serif;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ==========================================
// Notification Animations
// ==========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// Project Card Interactions
// ==========================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ==========================================
// Smooth Scroll Behavior
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const element = document.querySelector(href);
        if (element) {
            e.preventDefault();
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// Page Load Animation
// ==========================================
window.addEventListener('load', () => {
    // Trigger initial section activation
    sections[0].classList.add('active');
    // Trigger scroll detection to activate visible sections
    updateActiveSection();
});

// ==========================================
// Dynamic Year Update in Footer
// ==========================================
const yearSpan = document.querySelector('.footer p');
if (yearSpan) {
    const currentYear = new Date().getFullYear();
    yearSpan.textContent = `© ${currentYear} Andrew Muthiani Nzivo. All rights reserved.`;
}

// ==========================================
// Add Debounce Function for Smooth Scrolling
// ==========================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced scroll handler
window.addEventListener('scroll', debounce(() => {
    // Scroll animations trigger here
}, 10), { passive: true });

console.log('Portfolio website loaded successfully!');
