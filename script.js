// Sticky Header
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu
function toggleMobileMenu() {
    const nav = document.getElementById('mobile-nav');
    nav.classList.toggle('active');
}

// Modal Logic
const modalOverlay = document.getElementById('tourModal');
const tourForm = document.getElementById('tourForm');
const tourSuccess = document.getElementById('tourSuccess');

function openTourModal() {
    modalOverlay.classList.add('active');
    tourForm.classList.remove('hidden');
    tourSuccess.classList.add('hidden');
    tourForm.reset();
}

function closeTourModal() {
    modalOverlay.classList.remove('active');
}

// Close modal when clicking outside
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeTourModal();
    }
});

// Handle Form Submission
function handleTourSubmit(e) {
    e.preventDefault();
    
    // Simulate API call for form submission
    const submitBtn = tourForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    
    submitBtn.innerText = 'Submitting...';
    submitBtn.disabled = true;

    setTimeout(() => {
        // Show success state
        tourForm.classList.add('hidden');
        tourSuccess.classList.remove('hidden');
        
        // Reset button
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
    }, 1200);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if(this.getAttribute('href') === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if(target) {
            // Close mobile menu if open
            document.getElementById('mobile-nav').classList.remove('active');
            
            // Calculate header offset
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});
