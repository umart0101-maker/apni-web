document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    if (mobileMenuBtn && mobileNav && closeMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileNav.classList.add('open');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            document.body.style.overflow = '';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }


    // --- Sticky Navbar ---
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    // --- Video Modal ---
    const videoTrigger = document.getElementById('videoTrigger');
    const playVideoBtn = document.getElementById('playVideoBtn');
    const videoModal = document.getElementById('videoModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const youtubePlayer = document.getElementById('youtubePlayer');

    // Store the original src to stop video on close
    let originalVideoSrc = '';
    if(youtubePlayer) {
        originalVideoSrc = youtubePlayer.src;
    }

    const openModal = () => {
        if(videoModal) {
            videoModal.classList.add('active');
            // Auto play if it's a youtube embed with parameters
            if(youtubePlayer && !originalVideoSrc.includes('autoplay=1')) {
                youtubePlayer.src = originalVideoSrc + (originalVideoSrc.includes('?') ? '&' : '?') + 'autoplay=1';
            }
        }
    };

    const closeModal = () => {
        if(videoModal) {
            videoModal.classList.remove('active');
            if(youtubePlayer) {
                // Reset src to stop playback
                youtubePlayer.src = originalVideoSrc;
            }
        }
    };

    if (videoTrigger) videoTrigger.addEventListener('click', openModal);
    if (playVideoBtn) playVideoBtn.addEventListener('click', openModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    
    // Close modal on outside click
    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeModal();
            }
        });
    }

    // --- Form Validation and Submission ---
    const admissionForm = document.getElementById('admissionForm');
    const formMessage = document.getElementById('formMessage');

    if (admissionForm) {
        admissionForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            // Get values
            const name = document.getElementById('studentName').value.trim();
            const age = document.getElementById('studentAge').value.trim();
            const gender = document.getElementById('gender').value;
            const country = document.getElementById('country').value;
            const course = document.getElementById('course').value;
            const contact = document.getElementById('contact').value.trim();

            // Simple validation
            if (!name || !age || !gender || !country || !course || !contact) {
                showFormMessage('Please fill all required fields.', 'error');
                return;
            }

            // Simulate API Call / Submission Delay
            const submitBtn = admissionForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Success Scenario
                showFormMessage('JazakAllah! Your application has been submitted. We will contact you soon on WhatsApp.', 'success');
                admissionForm.reset();
                
                // Reset Button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                    formMessage.className = 'form-message';
                }, 5000);
            }, 1500);
        });
    }

    function showFormMessage(msg, type) {
        if (formMessage) {
            formMessage.textContent = msg;
            formMessage.className = `form-message ${type}`;
            formMessage.style.display = 'block';
        }
    }

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                // Account for fixed navbar height
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
