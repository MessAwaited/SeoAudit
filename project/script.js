// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('audit-form');
    const modal = document.getElementById('success-modal');
    
    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Validate form
        if (validateForm()) {
            // Show success modal
            showModal();
            // Reset form
            form.reset();
        }
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
});

// Validate entire form
function validateForm() {
    const name = document.getElementById('name');
    const website = document.getElementById('website');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    
    let isValid = true;
    
    // Validate name
    if (!name.value.trim()) {
        showError('name', 'Пожалуйста, введите ваше имя');
        isValid = false;
    } else if (name.value.trim().length < 2) {
        showError('name', 'Имя должно содержать минимум 2 символа');
        isValid = false;
    }
    
    // Validate website
    if (!website.value.trim()) {
        showError('website', 'Пожалуйста, введите адрес сайта');
        isValid = false;
    } else if (!isValidWebsite(website.value.trim())) {
        showError('website', 'Пожалуйста, введите корректный адрес сайта');
        isValid = false;
    }
    
    // Validate email
    if (!email.value.trim()) {
        showError('email', 'Пожалуйста, введите email');
        isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
        showError('email', 'Пожалуйста, введите корректный email');
        isValid = false;
    }
    
    // Validate phone (optional, but if provided should be valid)
    if (phone.value.trim() && !isValidPhone(phone.value.trim())) {
        showError('phone', 'Пожалуйста, введите корректный номер телефона');
        isValid = false;
    }
    
    return isValid;
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();
    const fieldId = field.id;
    
    switch(fieldId) {
        case 'name':
            if (!value) {
                showError(fieldId, 'Пожалуйста, введите ваше имя');
                return false;
            } else if (value.length < 2) {
                showError(fieldId, 'Имя должно содержать минимум 2 символа');
                return false;
            }
            break;
            
        case 'website':
            if (!value) {
                showError(fieldId, 'Пожалуйста, введите адрес сайта');
                return false;
            } else if (!isValidWebsite(value)) {
                showError(fieldId, 'Пожалуйста, введите корректный адрес сайта');
                return false;
            }
            break;
            
        case 'email':
            if (!value) {
                showError(fieldId, 'Пожалуйста, введите email');
                return false;
            } else if (!isValidEmail(value)) {
                showError(fieldId, 'Пожалуйста, введите корректный email');
                return false;
            }
            break;
            
        case 'phone':
            if (value && !isValidPhone(value)) {
                showError(fieldId, 'Пожалуйста, введите корректный номер телефона');
                return false;
            }
            break;
    }
    
    clearFieldError(field);
    return true;
}

// Validation helper functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidWebsite(website) {
    // Remove protocol if present
    const cleanWebsite = website.replace(/^https?:\/\//, '');
    
    // Basic domain validation
    const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*$/;
    
    return domainRegex.test(cleanWebsite) && cleanWebsite.includes('.');
}

function isValidPhone(phone) {
    // Remove all non-digit characters for validation
    const cleanPhone = phone.replace(/\D/g, '');
    
    // Check if it's a valid Russian phone number (10-11 digits)
    return cleanPhone.length >= 10 && cleanPhone.length <= 11;
}

// Error handling functions
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + '-error');
    
    field.style.borderColor = '#ef4444';
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function clearFieldError(field) {
    const errorElement = document.getElementById(field.id + '-error');
    field.style.borderColor = '#e5e7eb';
    errorElement.style.display = 'none';
}

function clearErrors() {
    const errors = document.querySelectorAll('.form-error');
    const inputs = document.querySelectorAll('.form-group input');
    
    errors.forEach(error => {
        error.style.display = 'none';
    });
    
    inputs.forEach(input => {
        input.style.borderColor = '#e5e7eb';
    });
}

// Modal functions
function showModal() {
    const modal = document.getElementById('success-modal');
    modal.style.display = 'block';
    
    // Auto-close modal after 5 seconds
    setTimeout(() => {
        closeModal();
    }, 5000);
}

function closeModal() {
    const modal = document.getElementById('success-modal');
    modal.style.display = 'none';
}

// Smooth scroll to form
function scrollToForm() {
    const form = document.getElementById('contact-form');
    form.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
    
    // Focus on first input after scroll
    setTimeout(() => {
        document.getElementById('name').focus();
    }, 1000);
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('success-modal');
    if (event.target === modal) {
        closeModal();
    }
});

// Phone number formatting (optional enhancement)
document.getElementById('phone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value[0] === '8') {
            value = '7' + value.slice(1);
        }
        
        let formatted = '+7';
        if (value.length > 1) {
            formatted += ' (' + value.slice(1, 4);
        }
        if (value.length >= 5) {
            formatted += ') ' + value.slice(4, 7);
        }
        if (value.length >= 8) {
            formatted += '-' + value.slice(7, 9);
        }
        if (value.length >= 10) {
            formatted += '-' + value.slice(9, 11);
        }
        
        e.target.value = formatted;
    }
});

// Add smooth animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideIn 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe all cards for animation
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.benefit-card, .case-card');
    cards.forEach(card => {
        observer.observe(card);
    });
});

// Add loading state to submit button
function setLoadingState(button, loading) {
    if (loading) {
        button.disabled = true;
        button.textContent = 'Отправка...';
    } else {
        button.disabled = false;
        button.textContent = 'Отправить заявку';
    }
}