/**
 * SQLPro Solutions - Main JavaScript
 */

(function() {
    'use strict';

    // DOM Elements
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    /**
     * Mobile Menu Toggle
     */
    function initMobileMenu() {
        if (!mobileMenuBtn || !navLinks) return;

        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');

            // Update ARIA attributes
            const isExpanded = navLinks.classList.contains('active');
            this.setAttribute('aria-expanded', isExpanded);
            navLinks.setAttribute('aria-hidden', !isExpanded);
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                navLinks.setAttribute('aria-hidden', 'true');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                navLinks.setAttribute('aria-hidden', 'true');
            }
        });
    }

    /**
     * Smooth Scrolling for Anchor Links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);

                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });

                    // Update focus for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus();
                }
            });
        });
    }

    /**
     * Form Validation
     */
    function validateEmail(email) {
        var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    function validateField(input) {
        var value = input.value.trim();
        var errorElement = input.parentElement.querySelector('.error-message');
        var isValid = true;

        // Remove previous states
        input.classList.remove('error', 'success');
        if (errorElement) {
            errorElement.classList.remove('visible');
        }

        // Check required
        if (input.hasAttribute('required') && !value) {
            isValid = false;
            if (errorElement) {
                errorElement.textContent = 'This field is required';
                errorElement.classList.add('visible');
            }
        }
        // Check email format
        else if (input.type === 'email' && value && !validateEmail(value)) {
            isValid = false;
            if (errorElement) {
                errorElement.textContent = 'Please enter a valid email address';
                errorElement.classList.add('visible');
            }
        }
        // Check minimum length
        else if (input.name === 'message' && value && value.length < 10) {
            isValid = false;
            if (errorElement) {
                errorElement.textContent = 'Message must be at least 10 characters';
                errorElement.classList.add('visible');
            }
        }

        // Apply visual state
        if (value) {
            input.classList.add(isValid ? 'success' : 'error');
        }

        return isValid;
    }

    /**
     * Form Submission Handler
     */
    function initContactForm() {
        if (!contactForm) return;

        // Real-time validation on blur
        var inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(function(input) {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            // Clear error on input
            input.addEventListener('input', function() {
                this.classList.remove('error');
                var errorElement = this.parentElement.querySelector('.error-message');
                if (errorElement) {
                    errorElement.classList.remove('visible');
                }
            });
        });

        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Hide previous status
            if (formStatus) {
                formStatus.className = 'form-status';
                formStatus.style.display = 'none';
            }

            // Validate all fields
            var isFormValid = true;
            inputs.forEach(function(input) {
                if (!validateField(input)) {
                    isFormValid = false;
                }
            });

            if (!isFormValid) {
                // Focus first error field
                var firstError = contactForm.querySelector('.error');
                if (firstError) {
                    firstError.focus();
                }
                return;
            }

            // Get form data
            var name = document.getElementById('name').value.trim();
            var submitBtn = contactForm.querySelector('button[type="submit"]');

            // Show loading state
            if (submitBtn) {
                submitBtn.classList.add('btn--loading');
                submitBtn.disabled = true;
            }

            // Simulate form submission (replace with actual API call)
            setTimeout(function() {
                // Remove loading state
                if (submitBtn) {
                    submitBtn.classList.remove('btn--loading');
                    submitBtn.disabled = false;
                }

                // Show success message
                if (formStatus) {
                    formStatus.textContent = 'Thanks ' + name + '! Your message has been received. We\'ll get back to you within 24 hours.';
                    formStatus.className = 'form-status success';
                    formStatus.style.display = 'block';
                }

                // Reset form
                contactForm.reset();
                inputs.forEach(function(input) {
                    input.classList.remove('success', 'error');
                });

                // Scroll to status message
                if (formStatus) {
                    formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 1500);
        });
    }

    /**
     * Keyboard Navigation Support
     */
    function initKeyboardNav() {
        // ESC key closes mobile menu
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navLinks && navLinks.classList.contains('active')) {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                navLinks.setAttribute('aria-hidden', 'true');
                mobileMenuBtn.focus();
            }
        });
    }

    /**
     * Initialize All Functions
     */
    function init() {
        initMobileMenu();
        initSmoothScroll();
        initContactForm();
        initKeyboardNav();
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
