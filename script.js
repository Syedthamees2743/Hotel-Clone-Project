// Eeden Woods Hotel Website - Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initTestimonialSlider();
    initFAQ();
    initGallery();
    initBookingForm();
    initContactForm();
    initNewsletterForm();
    initStickyHeader();
    initScrollToTop();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// Smooth Scrolling
function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}


//scrolling transparent effect 
window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Sticky Header on Scroll
function initStickyHeader() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const animationType = element.dataset.animate;
                
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                
                if (animationType === 'fade-up') {
                    element.style.animation = 'fadeInUp 0.6s ease-out';
                } else if (animationType === 'fade-left') {
                    element.style.animation = 'fadeInLeft 0.6s ease-out';
                } else if (animationType === 'fade-right') {
                    element.style.animation = 'fadeInRight 0.6s ease-out';
                }
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        observer.observe(element);
    });
}

// Testimonial Slider
function initTestimonialSlider() {
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    let currentIndex = 0;
    
    if (!testimonialItems.length || !prevBtn || !nextBtn) return;
    
    function showTestimonial(index) {
        testimonialItems.forEach((item, i) => {
            item.classList.remove('active');
        });
        
        testimonialItems[index].classList.add('active');
    }
    
    prevBtn.addEventListener('click', function() {
        currentIndex = (currentIndex - 1 + testimonialItems.length) % testimonialItems.length;
        showTestimonial(currentIndex);
    });
    
    nextBtn.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % testimonialItems.length;
        showTestimonial(currentIndex);
    });
    
    // Auto-rotate testimonials
    setInterval(() => {
        currentIndex = (currentIndex + 1) % testimonialItems.length;
        showTestimonial(currentIndex);
    }, 5000);
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = question.querySelector('i');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = '0';
                    otherItem.querySelector('.faq-question i').style.transform = 'rotate(0)';
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = '0';
                icon.style.transform = 'rotate(0)';
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });
}

// Gallery Functionality
function initGallery() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.querySelector('.lightbox-modal');
    const lightboxImage = document.querySelector('.lightbox-image');
    const lightboxCaption = document.querySelector('.lightbox-caption h3');
    const lightboxDesc = document.querySelector('.lightbox-caption p');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentImageIndex = 0;
    let filteredImages = [];
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter images
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    filteredImages.push(item);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Lightbox functionality
    const viewButtons = document.querySelectorAll('.view-btn');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const imageUrl = this.dataset.image;
            const title = this.closest('.gallery-item').querySelector('h4').textContent;
            const description = this.closest('.gallery-item').querySelector('p').textContent;
            
            openLightbox(imageUrl, title, description);
        });
    });
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h4').textContent;
            const description = this.querySelector('p').textContent;
            
            openLightbox(img.src, title, description);
            currentImageIndex = index;
        });
    });
    
    function openLightbox(imageSrc, title, description) {
        lightboxImage.src = imageSrc;
        lightboxCaption.textContent = title;
        lightboxDesc.textContent = description;
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    function navigateLightbox(direction) {
        const visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
        
        if (direction === 'next') {
            currentImageIndex = (currentImageIndex + 1) % visibleItems.length;
        } else {
            currentImageIndex = (currentImageIndex - 1 + visibleItems.length) % visibleItems.length;
        }
        
        const nextItem = visibleItems[currentImageIndex];
        const img = nextItem.querySelector('img');
        const title = nextItem.querySelector('h4').textContent;
        const description = nextItem.querySelector('p').textContent;
        
        lightboxImage.src = img.src;
        lightboxCaption.textContent = title;
        lightboxDesc.textContent = description;
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', function(e) {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });
    
    lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
    lightboxNext.addEventListener('click', () => navigateLightbox('next'));
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightboxModal.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox('prev');
            if (e.key === 'ArrowRight') navigateLightbox('next');
        }
    });
}

// Booking Form
function initBookingForm() {
    const bookingForm = document.getElementById('booking-form');
    const guestForm = document.getElementById('guest-info-form');
    const paymentForm = document.getElementById('payment-form');
    
    if (bookingForm) {
        // Initialize date pickers
        initDatePickers();
        
        // Form submission
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateBookingForm()) {
                // Show available rooms
                showAvailableRooms();
                // Scroll to rooms section
                document.querySelector('.available-rooms-section').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    if (guestForm) {
        guestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateGuestForm()) {
                // Show payment section
                document.querySelector('.guest-info-section').style.display = 'none';
                document.querySelector('.payment-section').style.display = 'block';
                document.querySelector('.payment-section').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    if (paymentForm) {
        initPaymentMethods();
        
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validatePaymentForm()) {
                // Process payment and show confirmation
                processPayment();
            }
        });
    }
}

// Date Pickers
function initDatePickers() {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput && checkoutInput) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        checkinInput.min = today;
        checkoutInput.min = today;
        
        // Update checkout minimum date when checkin changes
        checkinInput.addEventListener('change', function() {
            const checkinDate = new Date(this.value);
            const minCheckout = new Date(checkinDate);
            minCheckout.setDate(minCheckout.getDate() + 1);
            checkoutInput.min = minCheckout.toISOString().split('T')[0];
            
            // Clear checkout if it's before new minimum
            if (checkoutInput.value && new Date(checkoutInput.value) <= checkinDate) {
                checkoutInput.value = '';
            }
        });
        
        // Calculate nights and update summary
        checkoutInput.addEventListener('change', updateBookingSummary);
        checkinInput.addEventListener('change', updateBookingSummary);
    }
}

// Update Booking Summary
function updateBookingSummary() {
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const roomType = document.getElementById('room-type').value;
    const adults = document.getElementById('adults').value;
    const children = document.getElementById('children').value;
    
    if (checkin && checkout && roomType) {
        const checkinDate = new Date(checkin);
        const checkoutDate = new Date(checkout);
        const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
        
        // Get room price
        const roomPrices = {
            'deluxe': 8500,
            'cottage': 12500,
            'suite': 18000
        };
        
        const roomPrice = roomPrices[roomType] || 0;
        const subtotal = roomPrice * nights;
        const taxes = Math.round(subtotal * 0.18);
        const total = subtotal + taxes;
        
        // Update summary display
        document.getElementById('summary-checkin').textContent = formatDate(checkin);
        document.getElementById('summary-checkout').textContent = formatDate(checkout);
        document.getElementById('summary-nights').textContent = nights;
        document.getElementById('summary-room-type').textContent = getRoomTypeName(roomType);
        document.getElementById('summary-guests').textContent = `${adults} Adults${children > 0 ? `, ${children} Children` : ''}`;
        document.getElementById('summary-room-rate').textContent = `₹${roomPrice.toLocaleString('en-IN')}`;
        document.getElementById('summary-taxes').textContent = `₹${taxes.toLocaleString('en-IN')}`;
        document.getElementById('summary-total').textContent = `₹${total.toLocaleString('en-IN')}`;
    }
}

// Format Date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// Get Room Type Name
function getRoomTypeName(roomType) {
    const roomNames = {
        'deluxe': 'Deluxe Room',
        'cottage': 'Mountain View Cottage',
        'suite': 'Premium Suite'
    };
    return roomNames[roomType] || 'Select Room';
}

// Validate Booking Form
function validateBookingForm() {
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const roomType = document.getElementById('room-type').value;
    
    if (!checkin || !checkout || !roomType) {
        showNotification('Please fill in all required fields', 'error');
        return false;
    }
    
    return true;
}

// Validate Guest Form
function validateGuestForm() {
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    if (!firstName || !lastName || !email || !phone) {
        showNotification('Please fill in all required fields', 'error');
        return false;
    }
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
    
    return true;
}

// Validate Payment Form
function validatePaymentForm() {
    const paymentMethod = document.querySelector('.payment-method.active').dataset.method;
    
    if (paymentMethod === 'card') {
        const cardNumber = document.getElementById('card-number').value;
        const cardName = document.getElementById('card-name').value;
        const cardExpiry = document.getElementById('card-expiry').value;
        const cardCvv = document.getElementById('card-cvv').value;
        
        if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
            showNotification('Please fill in all card details', 'error');
            return false;
        }
    }
    
    return true;
}

// Payment Methods
function initPaymentMethods() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    const paymentForms = document.querySelectorAll('.payment-form-content');
    
    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            // Update active state
            paymentMethods.forEach(m => m.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding form
            const selectedMethod = this.dataset.method;
            paymentForms.forEach(form => {
                if (form.id === `${selectedMethod}-form`) {
                    form.classList.add('active');
                } else {
                    form.classList.remove('active');
                }
            });
        });
    });
}

// Process Payment
function processPayment() {
    // Show loading state
    const submitBtn = document.querySelector('#payment-form button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // Show confirmation
        document.querySelector('.payment-section').style.display = 'none';
        document.querySelector('.booking-confirmation-section').style.display = 'block';
        document.querySelector('.booking-confirmation-section').scrollIntoView({ behavior: 'smooth' });
        
        // Generate confirmation number
        const confirmationNumber = 'EW' + Math.random().toString(36).substr(2, 9).toUpperCase();
        document.getElementById('confirmation-number').textContent = confirmationNumber;
        
        // Update confirmation details
        updateConfirmationDetails();
        
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Update Confirmation Details
function updateConfirmationDetails() {
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const roomType = document.getElementById('room-type').value;
    const total = document.getElementById('summary-total').textContent;
    
    document.getElementById('guest-name').textContent = `${firstName} ${lastName}`;
    document.getElementById('confirm-checkin').textContent = formatDate(checkin);
    document.getElementById('confirm-checkout').textContent = formatDate(checkout);
    document.getElementById('confirm-room-type').textContent = getRoomTypeName(roomType);
    document.getElementById('confirm-total').textContent = total;
}

// Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                // Show success message
                showNotification('Thank you for your message! We will get back to you soon.', 'success');
                contactForm.reset();
            }
        });
    }
}

// Validate Contact Form
function validateContactForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    if (!name || !email || !phone || !subject || !message) {
        showNotification('Please fill in all required fields', 'error');
        return false;
    }
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
    
    return true;
}

// Newsletter Form
function initNewsletterForm() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (!email) {
                showNotification('Please enter your email address', 'error');
                return;
            }
            
            if (!validateEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Show success message
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            this.reset();
        });
    });
}

// Email Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show Available Rooms
function showAvailableRooms() {
    const availableSection = document.querySelector('.available-rooms-section');
    const roomsList = document.getElementById('rooms-list');
    
    if (availableSection && roomsList) {
        // Simulate room availability check
        const roomsHTML = `
            <div class="room-card">
                <div class="room-image">
                    <img src="images/deluxe-room.jpg" alt="Deluxe Room">
                    <div class="room-price">
                        <span class="price-label">Available</span>
                        <span class="price-value">₹8,500</span>
                        <span class="price-unit">/night</span>
                    </div>
                </div>
                <div class="room-content">
                    <h3>Deluxe Room</h3>
                    <p>Comfortable room with modern amenities</p>
                    <button class="btn btn-primary" onclick="selectRoom('deluxe')">Select This Room</button>
                </div>
            </div>
        `;
        
        roomsList.innerHTML = roomsHTML;
        availableSection.style.display = 'block';
    }
}

// Select Room
function selectRoom(roomType) {
    document.getElementById('room-type').value = roomType;
    updateBookingSummary();
    
    // Scroll to booking form
    document.querySelector('.booking-form-section').scrollIntoView({ behavior: 'smooth' });
    
    showNotification('Room selected! Please complete your booking details.', 'success');
}

// Show Available Rooms
function showAvailableRooms() {
    const availableSection = document.querySelector('.available-rooms-section');
    const roomsList = document.getElementById('rooms-list');
    
    if (availableSection && roomsList) {
        // Simulate room availability check
        const roomsHTML = `
            <div class="room-card">
                <div class="room-image">
                    <img src="images/deluxe-room.jpg" alt="Deluxe Room">
                    <div class="room-price">
                        <span class="price-label">Available</span>
                        <span class="price-value">₹8,500</span>
                        <span class="price-unit">/night</span>
                    </div>
                </div>
                <div class="room-content">
                    <h3>Deluxe Room</h3>
                    <p>Comfortable room with modern amenities</p>
                    <button class="btn btn-primary" onclick="selectRoom('deluxe')">Select This Room</button>
                </div>
            </div>
        `;
        
        roomsList.innerHTML = roomsHTML;
        availableSection.style.display = 'block';
    }
}

// Select Room
function selectRoom(roomType) {
    document.getElementById('room-type').value = roomType;
    updateBookingSummary();
    
    // Scroll to booking form
    document.querySelector('.booking-form-section').scrollIntoView({ behavior: 'smooth' });
    
    showNotification('Room selected! Please complete your booking details.', 'success');
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? 'var(--accent-green)' : type === 'error' ? '#e74c3c' : 'var(--primary-green)'};
        color: white;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Scroll to Top Button
function initScrollToTop() {
    // Create scroll to top button
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--primary-green);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: var(--shadow-md);
    `;
    
    document.body.appendChild(scrollButton);
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollButton.style.opacity = '1';
            scrollButton.style.visibility = 'visible';
        } else {
            scrollButton.style.opacity = '0';
            scrollButton.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top on click
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Package Details Modal
function initPackageDetails() {
    const viewButtons = document.querySelectorAll('.view-package-details');
    const modal = document.querySelector('.package-details-modal');
    const closeBtn = document.querySelector('.package-details-close');
    
    if (!viewButtons || !modal || !closeBtn) return;
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    closeBtn.addEventListener('click', function() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Load More Functionality
function initLoadMore() {
    const loadMoreBtn = document.querySelector('.load-more button');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Simulate loading more images
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                // Add more gallery items (simulation)
                const galleryGrid = document.querySelector('.gallery-grid');
                const newItems = generateGalleryItems(6); // Generate 6 more items
                
                galleryGrid.insertAdjacentHTML('beforeend', newItems);
                
                this.textContent = 'Load More Images';
                this.disabled = false;
                
                // Hide button if all items are loaded
                if (galleryGrid.children.length >= 30) { // Assuming max 30 items
                    this.style.display = 'none';
                }
            }, 1000);
        });
    }
}

// Generate Gallery Items (Simulation)
function generateGalleryItems(count) {
    let itemsHTML = '';
    
    for (let i = 0; i < count; i++) {
        const randomNumber = Math.floor(Math.random() * 6) + 1;
        itemsHTML += `
            <div class="gallery-item" data-category="rooms">
                <img src="images/gallery/room-${randomNumber}.jpg" alt="Gallery Image">
                <div class="gallery-overlay">
                    <div class="overlay-content">
                        <h4>Room View ${randomNumber}</h4>
                        <p>Luxury accommodation</p>
                        <button class="view-btn" data-image="images/gallery/room-${randomNumber}.jpg">
                            <i class="fas fa-search-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    return itemsHTML;
}

// Initialize additional components
document.addEventListener('DOMContentLoaded', function() {
    initPackageDetails();
    initLoadMore();
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fadeInRight {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .scroll-to-top:hover {
        background-color: var(--light-green) !important;
        transform: translateY(-3px) !important;
    }
`;
document.head.appendChild(style);