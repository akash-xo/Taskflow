// ===== App Initialization =====
// Waits for the HTML document to be fully loaded before running any script
document.addEventListener('DOMContentLoaded', () => {

    // ── 1. Mobile Menu Toggle ─────────────────────────────────
    // Get the mobile menu button, navigation links, and overlay elements
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const navOverlay = document.getElementById('nav-overlay');

    // Helper: closes the mobile menu and removes all active states
    const closeMenu = () => {
        mobileMenuToggle && mobileMenuToggle.classList.remove('active');
        navLinks && navLinks.classList.remove('active');
        navOverlay && navOverlay.classList.remove('active');
        mobileMenuToggle && mobileMenuToggle.setAttribute('aria-expanded', 'false');
    };

    // Make sure both elements exist on the page before adding the event listener
    if (mobileMenuToggle && navLinks) {
        // Toggle the menu open and closed when the hamburger button is clicked
        mobileMenuToggle.addEventListener('click', () => {
            // Toggle 'active' class on button and nav links to trigger CSS visibility
            mobileMenuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            // Toggle the backdrop overlay together with the nav panel
            navOverlay && navOverlay.classList.toggle('active');
            // Update aria-expanded for screen readers
            const isExpanded = mobileMenuToggle.classList.contains('active');
            mobileMenuToggle.setAttribute('aria-expanded', isExpanded);
        });
    }

    // Close the menu when the backdrop overlay is clicked
    if (navOverlay) {
        navOverlay.addEventListener('click', closeMenu);
    }

    // ── 2. Theme Toggle (Dark / Light) ────────────────────────
    // Select the theme toggle button and the sun/moon icon elements
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');

    // ===== Apply Theme Function =====
    // Toggles the dark theme class on the body and shows/hides the icons
    const applyTheme = (isDark) => {
        // Add or remove 'dark-theme' class based on the isDark boolean
        document.body.classList.toggle('dark-theme', isDark);
        // Show sun icon if light mode, hide if dark mode
        if (sunIcon) sunIcon.style.display = isDark ? 'none' : 'block';
        // Show moon icon if dark mode, hide if light mode
        if (moonIcon) moonIcon.style.display = isDark ? 'block' : 'none';
    };

    // Load and apply the saved theme preference from local storage when page opens
    applyTheme(localStorage.getItem('theme') === 'dark');

    // Add click event listener to the toggle button if it exists
    if (themeToggle) {
        // Toggle theme and update localStorage on button click
        themeToggle.addEventListener('click', () => {
            // Determine if the current theme is NOT dark, indicating a switch to dark
            const isDark = !document.body.classList.contains('dark-theme');
            // Apply the new theme selection
            applyTheme(isDark);
            // Save the theme selection in browser storage
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }

    // ── 3. Smooth Scrolling ────────────────────────────────────
    // Find all links that point to an internal page section (starting with #)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Listen for a click event on each of these anchor links
        anchor.addEventListener('click', function (e) {
            // Get the ID of the target section from the href attribute
            const targetId = this.getAttribute('href');
            // Ignore simple placeholder links
            if (targetId === '#') return;
            // Find the target element on the page
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Prevent the default immediate jump behavior of the link
                e.preventDefault();
                // Close the mobile menu and overlay if currently open
                closeMenu();
                // Scroll smoothly to the target section
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ── 4. Active nav link on scroll ──────────────────────────
    // Find all sections on the page that have an ID attribute
    const sections = document.querySelectorAll('section[id]');
    // Find all navigation link elements
    const navLinkEls = document.querySelectorAll('.nav-link');

    // ===== Set Active Navigation Link =====
    // Compares scroll position with section positions and highlights the active link
    const setActiveNav = () => {
        let current = '';
        // Loop through sections to find which one is currently in view
        sections.forEach(section => {
            // Check if scroll height is past the top offset of the section
            if (window.scrollY >= section.offsetTop - 120) {
                current = section.getAttribute('id');
            }
        });
        // Toggle the 'active' class on navigation links matching the current section
        navLinkEls.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    };

    // Update active navigation link whenever the user scrolls
    window.addEventListener('scroll', setActiveNav, { passive: true });
    // Run once at start to set initial active nav link
    setActiveNav();

    // ── 5. Header scroll shadow ────────────────────────────────
    // Select the header element
    const header = document.getElementById('header');
    if (header) {
        // Add a shadow class to the header once the user scrolls down
        window.addEventListener('scroll', () => {
            // Toggle 'scrolled' class if window is scrolled down more than 20 pixels
            header.classList.toggle('scrolled', window.scrollY > 20);
        }, { passive: true });
    }

    // ── 6. Back-to-Top Button ──────────────────────────────────
    // Select the back-to-top button element
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        // Show button when scrolled past 500px, otherwise hide it
        window.addEventListener('scroll', () => {
            backToTopBtn.classList.toggle('visible', window.scrollY > 500);
        }, { passive: true });

        // Scroll back to the top of the page when the button is clicked
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ── 7. Scroll Reveal Animations ───────────────────────────
    // Select all elements on the page that should fade and slide in when scrolled into view
    const revealElements = document.querySelectorAll(
        '.feature-card, .pricing-card, .why-content, .contact-info, .section-header, .adv-item, .stat-card'
    );

    // ===== Reveal Elements Observer =====
    // Callback function triggers when observed elements cross into the viewport threshold
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Check if the element is currently visible in the viewport
            if (entry.isIntersecting) {
                // Apply style changes to make the element visible and slide to original position
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Stop observing the element once it has been revealed
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Set initial hidden styles and begin observing each reveal element
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        revealObserver.observe(el);
    });

    // ── 8. Animated Counters ───────────────────────────────────
    // Select all statistic number elements
    const statNumbers = document.querySelectorAll('.stat-number');
    // Flag to ensure the counters only animate once
    let countersAnimated = false;

    // ===== Animate Counters Function =====
    // Increments counter numbers from zero up to their target value over 2 seconds
    const animateCounters = () => {
        // Process and animate each statistics number individually
        statNumbers.forEach(stat => {
            // Read target count and suffix from custom HTML attributes
            const target = parseFloat(stat.getAttribute('data-target'));
            const suffix = stat.getAttribute('data-suffix') || '';
            const duration = 2000; // total duration of the animation in milliseconds
            const stepTime = 16;   // duration of each step (~60fps speed)
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            // Timer runs repeatedly to increment the current number value
            const timer = setInterval(() => {
                current += increment;
                // If target is reached, set exactly target value and clear timer
                if (current >= target) {
                    stat.innerText = (target % 1 === 0 ? target.toLocaleString() : target.toFixed(1)) + suffix;
                    clearInterval(timer);
                } else {
                    // Display current formatted step value
                    stat.innerText = (current % 1 === 0 ? Math.floor(current).toLocaleString() : current.toFixed(1)) + suffix;
                }
            }, stepTime);
        });
    };

    // Find the stats section parent container
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        // Start counting animation only when stats section is scrolled into view
        const statsObserver = new IntersectionObserver((entries) => {
            // Check if stats container has entered view and animation hasn't run yet
            if (entries[0].isIntersecting && !countersAnimated) {
                animateCounters();
                countersAnimated = true;
                // Stop observing after the first animation triggers
                statsObserver.disconnect();
            }
        });
        statsObserver.observe(statsSection);
    }

    // ── 9. Progress Bars Animation ────────────────────────────
    // Select all progress bar fills
    const progressBars = document.querySelectorAll('.progress-bar-fill');
    if (progressBars.length > 0) {
        // Animate the width of progress bars when they scroll into view
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Fill bar width to data-width value if visible
                if (entry.isIntersecting) {
                    entry.target.style.width = entry.target.getAttribute('data-width');
                    // Stop tracking once animated
                    progressObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        // Begin observing each progress bar fill
        progressBars.forEach(bar => progressObserver.observe(bar));
    }

    // ── 10. Testimonial Slider ────────────────────────────────
    // Select testimonial slider elements, indicator dots, and control buttons
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    let currentSlide = 0; // Tracks the current active slide index
    let autoSlideTimer = null; // Holds the timer for automatic slide progression

    // ===== Update Slider Function =====
    // Shifts active slide and updates indicators based on the provided index
    const updateSlider = (index) => {
        // Wrap index around standard bounds using modulo calculation
        currentSlide = ((index % slides.length) + slides.length) % slides.length;
        // Position slides horizontally next to each other based on current slide
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            slide.style.transform = `translateX(${100 * (i - currentSlide)}%)`;
        });
        // Highlight active slide and update navigation dots active state
        slides[currentSlide].classList.add('active');
        dots.forEach(dot => dot.classList.remove('active'));
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    };

    // ===== Start Auto Slide Function =====
    // Automatically advances slides every 5 seconds
    const startAutoSlide = () => {
        if (autoSlideTimer) clearInterval(autoSlideTimer);
        autoSlideTimer = setInterval(() => updateSlider(currentSlide + 1), 5000);
    };

    // Initialize and bind controls for slider if slides exist
    if (slides.length > 0) {
        // Set initial positions and styling for overlay absolute slides
        slides.forEach((slide, i) => {
            slide.style.position = i === 0 ? 'relative' : 'absolute';
            slide.style.top = '0';
            slide.style.left = '0';
            slide.style.width = '100%';
        });
        // Render first slide
        updateSlider(0);

        // Click event listener for next button
        nextBtn && nextBtn.addEventListener('click', () => { updateSlider(currentSlide + 1); startAutoSlide(); });
        // Click event listener for previous button
        prevBtn && prevBtn.addEventListener('click', () => { updateSlider(currentSlide - 1); startAutoSlide(); });

        // Bind clicks for navigation indicator dots
        dots.forEach((dot, i) => dot.addEventListener('click', () => { updateSlider(i); startAutoSlide(); }));

        // Select the slider container to enable swipe touch control
        const sliderContainer = document.querySelector('.testimonial-slider-container');
        if (sliderContainer) {
            let startX = 0;
            // Record starting coordinates of touch input
            sliderContainer.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
            // Detect swipe direction and shift slides accordingly upon touch release
            sliderContainer.addEventListener('touchend', e => {
                const diff = startX - e.changedTouches[0].clientX;
                // Trigger transition if horizontal drag distance is greater than 50 pixels
                if (Math.abs(diff) > 50) { updateSlider(diff > 0 ? currentSlide + 1 : currentSlide - 1); startAutoSlide(); }
            }, { passive: true });
        }

        // Start automatic sliding
        startAutoSlide();
    }

    // ── 11. Blog Posts via API ────────────────────────────────
    // Select blog grid container and define mock styling/details for cards
    const blogContainer = document.getElementById('blog-container');
    const blogCategories = ['Productivity', 'Team Tips', 'Updates', 'Guide', 'Case Study', 'News'];
    const blogReadTimes = ['3 min read', '5 min read', '4 min read', '7 min read', '6 min read', '2 min read'];
    const blogGradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #4f46e5 0%, #10b981 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    ];

    // ===== Render Blog Cards Function =====
    // Builds and inserts blog card HTML elements based on retrieved API posts
    const renderBlogCards = (posts) => {
        // Use document fragment to batch DOM inserts for better performance
        const fragment = document.createDocumentFragment();
        posts.forEach((post, i) => {
            const card = document.createElement('div');
            card.className = 'blog-card';
            // Capitalize first letter of title and excerpt text
            const title = post.title.charAt(0).toUpperCase() + post.title.slice(1);
            const excerpt = (post.body || '').charAt(0).toUpperCase() + (post.body || '').slice(1).replace(/\n/g, ' ');
            card.innerHTML = `
                <div class="blog-img-placeholder" style="background: ${blogGradients[i % blogGradients.length]}; position:relative;">
                    <span class="blog-category-badge">${blogCategories[i % blogCategories.length]}</span>
                </div>
                <div class="blog-content">
                    <h3 class="blog-title">${title}</h3>
                    <p class="blog-excerpt">${excerpt}</p>
                    <div class="blog-meta">
                        <span>By TaskFlow Team</span>
                        <span class="blog-read-time">${blogReadTimes[i % blogReadTimes.length]}</span>
                    </div>
                    <a href="#" class="blog-link">Read More &rarr;</a>
                </div>
            `;
            fragment.appendChild(card);
        });
        // Clear spinner and attach fully constructed fragment to container
        blogContainer.innerHTML = '';
        blogContainer.appendChild(fragment);

        // Reveal newly added cards
        // Observe newly rendered cards to apply fade-in transition
        document.querySelectorAll('.blog-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            revealObserver.observe(el);
        });
    };

    // Load blog posts from placeholder API if target container is on page
    if (blogContainer) {
        // Fetch mock posts from JSONPlaceholder API
        fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
            // Parse network response to JSON if successful, or throw error
            .then(res => { if (!res.ok) throw new Error('Network error'); return res.json(); })
            // Render fetched posts on success
            .then(renderBlogCards)
            // Fall back to hardcoded blog data if network request fails
            .catch(() => {
                renderBlogCards([
                    { title: '10 Ways to Boost Team Productivity', body: 'Discover proven strategies that high-performing teams use to stay aligned and deliver results consistently every sprint.' },
                    { title: 'Why Automation is the Future of Work', body: 'AI-driven automation is transforming workflows. Learn how to implement it in your daily operations starting today.' },
                    { title: 'How to Run Effective Standups', body: 'Standups should energize your team, not drain them. Here are best practices used by top engineering teams globally.' },
                    { title: 'Mastering Project Deadlines', body: 'Missing deadlines is often a planning problem, not a people problem. This guide shows you how to set and hit every target.' },
                    { title: 'Remote Work Best Practices in 2026', body: 'Remote teams can outperform co-located ones with the right tools, rituals, and culture. Here is what we have learned.' },
                    { title: 'Introducing TaskFlow AI Assistant', body: 'Our new AI assistant can write tasks, summarize meetings, and suggest the next best action — all inside your workflow.' },
                ]);
            });
    }

    // ── 12. Contact Form Validation ───────────────────────────
    // Select contact form and input elements
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const formSuccess = document.getElementById('form-success');
        const submitBtn = document.getElementById('submit-btn');

        // ===== Email Regex Validation Function =====
        // Checks if email matches common format requirements
        const validateEmail = (email) => /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/.test(email.toLowerCase());

        // ===== Show/Hide Input Errors Function =====
        // Adds/removes error styling and alert text depending on input validity
        const showError = (input, isValid) => {
            const errorMsg = document.getElementById(`${input.id}-error`);
            input.classList.toggle('invalid', !isValid);
            input.classList.toggle('valid', isValid);
            if (errorMsg) errorMsg.style.display = isValid ? 'none' : 'block';
        };

        // Form submission logic with full validation check
        contactForm.addEventListener('submit', (e) => {
            // Prevent immediate form action
            e.preventDefault();
            // Validate name length, email format, and message length
            const isNameValid = nameInput.value.trim().length >= 3;
            const isEmailValid = validateEmail(emailInput.value);
            const isMessageValid = messageInput.value.trim().length >= 10;

            // Trigger error feedback styling for each field
            showError(nameInput, isNameValid);
            showError(emailInput, isEmailValid);
            showError(messageInput, isMessageValid);

            // If all fields are valid, simulate network sending and show success alert
            if (isNameValid && isEmailValid && isMessageValid) {
                submitBtn.textContent = 'Sending…';
                submitBtn.disabled = true;
                // Wait 1.5 seconds to simulate server request delay
                setTimeout(() => {
                    contactForm.reset();
                    // Reset input success/error styles
                    [nameInput, emailInput, messageInput].forEach(inp => inp.classList.remove('valid', 'invalid'));
                    submitBtn.textContent = 'Send Message';
                    submitBtn.disabled = false;
                    // Display success banner
                    formSuccess.style.display = 'flex';
                    // Hide success banner after 5 seconds
                    setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
                }, 1500);
            }
        });

        // Add blur event listeners to validate fields immediately when user clicks away
        nameInput.addEventListener('blur', () => showError(nameInput, nameInput.value.trim().length >= 3));
        emailInput.addEventListener('blur', () => showError(emailInput, validateEmail(emailInput.value)));
        messageInput.addEventListener('blur', () => showError(messageInput, messageInput.value.trim().length >= 10));
    }

    // ── 13. Newsletter Form ───────────────────────────────────
    // Select the footer newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        // Handle newsletter subscription form submission
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input[type="email"]');
            const btn = newsletterForm.querySelector('button');
            // If field contains an input, display a quick success status
            if (input && input.value) {
                const orig = btn.textContent;
                btn.textContent = '✓ Subscribed!';
                btn.disabled = true;
                input.value = '';
                // Restore original button label after 3 seconds
                setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 3000);
            }
        });
    }

    // ── 14. Pricing CTA buttons ───────────────────────────────
    // Select all action buttons inside the pricing cards
    document.querySelectorAll('.pricing-card .btn').forEach(btn => {
        // Handle clicks to smoothly scroll user to the contact form
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const contact = document.getElementById('contact');
            // Scroll to the contact form section smoothly
            if (contact) contact.scrollIntoView({ behavior: 'smooth' });
            const orig = this.textContent;
            this.textContent = "✓ Let's go!";
            // Reset button text after 1.5 seconds
            setTimeout(() => { this.textContent = orig; }, 1500);
        });
    });

});
