/* ============================================
   PREMIUM PROFESSIONAL JAVASCRIPT
   DanK Research Consult - Production Ready
   ============================================ */

'use strict';

/**
 * Application Configuration
 */
const APP_CONFIG = {
  scrollOffset: 80,
  animationDuration: 300,
  scrollThreshold: 0.1,
  debounceDelay: 150,
  throttleDelay: 250
};

/**
 * Logger utility for consistent console output
 */
const Logger = {
  info: (message, data = null) => {
    console.log(`%c[INFO] ${message}`, 'color: #1e88e5; font-weight: bold;', data || '');
  },
  success: (message, data = null) => {
    console.log(`%c[SUCCESS] ${message}`, 'color: #2e7d32; font-weight: bold;', data || '');
  },
  error: (message, error = null) => {
    console.error(`%c[ERROR] ${message}`, 'color: #d32f2f; font-weight: bold;', error || '');
  },
  warn: (message, data = null) => {
    console.warn(`%c[WARN] ${message}`, 'color: #f57c00; font-weight: bold;', data || '');
  }
};

/**
 * Storage utility with error handling
 */
const StorageManager = {
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      Logger.error('Failed to set localStorage', e);
    }
  },
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      Logger.error('Failed to get localStorage', e);
      return null;
    }
  },
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      Logger.error('Failed to remove localStorage', e);
    }
  },
  clear: () => {
    try {
      localStorage.clear();
    } catch (e) {
      Logger.error('Failed to clear localStorage', e);
    }
  }
};

/**
 * Performance utilities
 */
const Debounce = (func, wait) => {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
};

const Throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * DOM Utilities
 */
const DOM = {
  select: (selector) => document.querySelector(selector),
  selectAll: (selector) => document.querySelectorAll(selector),
  create: (tag, className = '') => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    return el;
  },
  on: (element, event, handler) => {
    if (element) element.addEventListener(event, handler);
  },
  off: (element, event, handler) => {
    if (element) element.removeEventListener(event, handler);
  },
  addClass: (element, className) => {
    if (element) element.classList.add(className);
  },
  removeClass: (element, className) => {
    if (element) element.classList.remove(className);
  },
  hasClass: (element, className) => {
    return element ? element.classList.contains(className) : false;
  }
};

/**
 * Notification System
 */
const NotificationSystem = {
  show: (message, type = 'info', duration = 4000) => {
    const notification = DOM.create('div', `notification notification-${type}`);
    notification.textContent = message;
    notification.setAttribute('role', 'alert');
    document.body.appendChild(notification);
    
    requestAnimationFrame(() => {
      DOM.addClass(notification, 'show');
    });
    
    if (duration) {
      setTimeout(() => {
        DOM.removeClass(notification, 'show');
        setTimeout(() => notification.remove(), 300);
      }, duration);
    }
  },
  success: (message) => NotificationSystem.show(message, 'success'),
  error: (message) => NotificationSystem.show(message, 'error'),
  info: (message) => NotificationSystem.show(message, 'info')
};

/**
 * Form Validator
 */
const FormValidator = {
  rules: {
    required: (value) => value.trim() !== '',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    phone: (value) => /^[+]?[\d\s-()]{7,}$/.test(value),
    minLength: (value, min) => value.length >= min,
    maxLength: (value, max) => value.length <= max
  },
  
  validate: (field) => {
    const value = field.value.trim();
    const type = field.getAttribute('type') || field.tagName.toLowerCase();
    let isValid = true;
    
    if (field.hasAttribute('required') && !FormValidator.rules.required(value)) {
      isValid = false;
    } else if (type === 'email' && value) {
      isValid = FormValidator.rules.email(value);
    } else if (type === 'tel' && value) {
      isValid = FormValidator.rules.phone(value);
    }
    
    DOM.toggleClass(field, 'field-error', !isValid);
    return isValid;
  },
  
  validateForm: (form) => {
    const fields = form.querySelectorAll('[required], input[type="email"], input[type="tel"]');
    let isFormValid = true;
    
    fields.forEach(field => {
      if (!FormValidator.validate(field)) {
        isFormValid = false;
      }
    });
    
    return isFormValid;
  }
};

// Add toggleClass to DOM if not present
if (!DOM.toggleClass) {
  DOM.toggleClass = (element, className, force) => {
    if (element) element.classList.toggle(className, force);
  };
}

/**
 * Initialize Application
 */
const AppInitializer = {
  init: () => {
    Logger.info('Initializing DanK Research Consult Application');
    
    NavigationModule.init();
    ScrollModule.init();
    ServiceCardsModule.init();
    DashboardModule.init();
    ContactModule.init();
    AccessibilityModule.init();
    PerformanceModule.init();
    ErrorHandler.init();
    
    Logger.success('Application Initialized Successfully');
  }
};

/**
 * Navigation Module
 */
const NavigationModule = {
  init: () => {
    this.setupNavigation();
    this.setupSmoothScroll();
    this.setupActiveNavigation();
  },
  
  setupNavigation: () => {
    const mobileMenuBtn = DOM.select('.mobile-menu-btn');
    const navbar = DOM.select('.navbar');
    
    if (mobileMenuBtn) {
      DOM.on(mobileMenuBtn, 'click', () => this.toggleMobileMenu(navbar));
    }
    
    const navLinks = DOM.select('.nav-links');
    if (navLinks) {
      DOM.selectAll('.nav-links a').forEach(link => {
        DOM.on(link, 'click', () => this.closeMobileMenu(navbar));
      });
    }
    
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.navbar')) {
        this.closeMobileMenu(navbar);
      }
    });
  },
  
  toggleMobileMenu: (navbar) => {
    DOM.toggleClass(navbar, 'mobile-open');
  },
  
  closeMobileMenu: (navbar) => {
    DOM.removeClass(navbar, 'mobile-open');
  },
  
  setupSmoothScroll: () => {
    DOM.selectAll('a[href^="#"]').forEach(link => {
      DOM.on(link, 'click', (e) => this.handleSmoothScroll(e));
    });
  },
  
  handleSmoothScroll: (e) => {
    const href = e.target.getAttribute('href');
    if (href === '#' || !href) return;
    
    const target = DOM.select(href);
    if (!target) return;
    
    e.preventDefault();
    const headerHeight = DOM.select('header')?.offsetHeight || 0;
    const targetPosition = target.offsetTop - headerHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  },
  
  setupActiveNavigation: () => {
    const sections = DOM.selectAll('section[id], .hero, [id="approach"], .dashboard-section');
    const navLinks = DOM.selectAll('.nav-links a[href^="#"]');
    
    const updateActiveNav = Debounce(() => {
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const headerHeight = DOM.select('header')?.offsetHeight || 0;
        
        if (window.scrollY >= sectionTop - headerHeight - 100) {
          current = section.getAttribute('id');
        }
      });
      
      navLinks.forEach(link => {
        DOM.removeClass(link, 'active');
        if (current && link.getAttribute('href') === '#' + current) {
          DOM.addClass(link, 'active');
        }
      });
    }, APP_CONFIG.debounceDelay);
    
    window.addEventListener('scroll', updateActiveNav);
  }
};

/**
 * Scroll Module - Animations & Effects
 */
const ScrollModule = {
  init: () => {
    this.initIntersectionObserver();
    this.setupHeaderScroll();
  },
  
  initIntersectionObserver: () => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          DOM.addClass(entry.target, 'fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    const elementsToObserve = [
      ...DOM.selectAll('.service-card'),
      ...DOM.selectAll('.kpi-card'),
      ...DOM.selectAll('.chart-card'),
      ...DOM.selectAll('.scope-card'),
      DOM.select('.insight-row'),
      DOM.select('.commitment'),
      DOM.select('.contact-section')
    ].filter(Boolean);
    
    elementsToObserve.forEach(el => {
      DOM.addClass(el, 'fade-in-ready');
      observer.observe(el);
    });
  },
  
  setupHeaderScroll: () => {
    window.addEventListener('scroll', Throttle(() => {
      const header = DOM.select('header');
      if (window.scrollY > 50) {
        header.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
      } else {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12)';
      }
    }, APP_CONFIG.throttleDelay));
  }
};

/**
 * Service Cards Module
 */
const ServiceCardsModule = {
  init: () => {
    this.setupServiceCards();
  },
  
  setupServiceCards: () => {
    DOM.selectAll('.service-card').forEach((card, index) => {
      card.style.animationDelay = `${index * 100}ms`;
      
      DOM.on(card, 'mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
      });
      
      DOM.on(card, 'mouseleave', () => {
        card.style.transform = 'translateY(0)';
      });
    });
  }
};

/**
 * Dashboard Module - KPI Animations
 */
const DashboardModule = {
  init: () => {
    this.animateKPIs();
    this.setupChartInteractions();
  },
  
  animateKPIs: () => {
    const kpiCards = DOM.selectAll('.kpi-card');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
          this.countUpNumber(entry.target);
          DOM.addClass(entry.target, 'animated');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    kpiCards.forEach(card => observer.observe(card));
  },
  
  countUpNumber: (element) => {
    const numberEl = element.querySelector('.kpi-number');
    if (!numberEl) return;
    
    const text = numberEl.textContent;
    const isPercentage = text.includes('%');
    const isPlus = text.includes('+');
    
    let finalNumber = 0;
    if (isPercentage) {
      finalNumber = parseInt(text);
    } else if (isPlus) {
      finalNumber = parseInt(text);
    } else {
      finalNumber = parseInt(text.replace(/\D/g, '')) * 1000000;
    }
    
    let currentNumber = 0;
    const increment = finalNumber / 50;
    
    const counter = setInterval(() => {
      currentNumber += increment;
      if (currentNumber >= finalNumber) {
        clearInterval(counter);
        numberEl.textContent = text;
      } else {
        if (isPercentage || isPlus) {
          numberEl.textContent = Math.floor(currentNumber) + (isPercentage ? '%' : '+');
        } else {
          numberEl.textContent = Math.floor(currentNumber / 1000000) + 'M+';
        }
      }
    }, 30);
  },
  
  setupChartInteractions: () => {
    const chartCards = DOM.selectAll('.chart-card');
    
    chartCards.forEach(card => {
      DOM.on(card, 'mouseenter', () => {
        const bars = card.querySelectorAll('.bar, .pie-segment');
        bars.forEach((bar, index) => {
          setTimeout(() => {
            bar.style.opacity = '0.8';
            bar.style.transform = 'scale(1.05)';
          }, index * 50);
        });
      });
      
      DOM.on(card, 'mouseleave', () => {
        const bars = card.querySelectorAll('.bar, .pie-segment');
        bars.forEach(bar => {
          bar.style.opacity = '1';
          bar.style.transform = 'scale(1)';
        });
      });
    });
  }
};

/**
 * Contact Module
 */
const ContactModule = {
  init: () => {
    this.setupContactForm();
    this.setupContactInteractions();
  },
  
  setupContactForm: () => {
    const forms = DOM.selectAll('form');
    
    forms.forEach(form => {
      DOM.on(form, 'submit', (e) => this.handleFormSubmit(e));
      
      const inputs = form.querySelectorAll('input, textarea');
      inputs.forEach(input => {
        DOM.on(input, 'blur', () => FormValidator.validate(input));
        DOM.on(input, 'input', () => {
          if (DOM.hasClass(input, 'field-error')) {
            DOM.removeClass(input, 'field-error');
          }
        });
      });
    });
  },
  
  handleFormSubmit: (e) => {
    e.preventDefault();
    const form = e.target;
    
    if (!FormValidator.validateForm(form)) {
      NotificationSystem.error('Please fill in all required fields correctly');
      return;
    }
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // Simulate form submission
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      
      NotificationSystem.success('Thank you! We\'ll be in touch shortly.');
      form.reset();
      
      Logger.info('Form submitted successfully');
    }, 1500);
  },
  
  setupContactInteractions: () => {
    const contactItems = DOM.selectAll('.contact-item');
    
    contactItems.forEach(item => {
      DOM.on(item, 'mouseenter', () => {
        item.style.transform = 'translateX(8px)';
      });
      
      DOM.on(item, 'mouseleave', () => {
        item.style.transform = 'translateX(0)';
      });
    });
    
    // Phone copy functionality
    DOM.selectAll('.contact-item span').forEach(span => {
      if (span.textContent.includes('+233')) {
        span.style.cursor = 'pointer';
        DOM.on(span, 'click', () => {
          const phone = span.textContent.match(/\+233[\d\s]+/);
          if (phone) {
            this.copyToClipboard(phone[0].trim(), span);
          }
        });
      }
    });
  },
  
  copyToClipboard: (text, element) => {
    navigator.clipboard.writeText(text).then(() => {
      const originalText = element.textContent;
      element.textContent = '✓ Copied!';
      element.style.color = '#2e7d32';
      
      setTimeout(() => {
        element.textContent = originalText;
        element.style.color = '';
      }, 2000);
    }).catch(err => {
      Logger.error('Failed to copy to clipboard', err);
    });
  }
};

/**
 * Accessibility Module
 */
const AccessibilityModule = {
  init: () => {
    this.setupKeyboardNavigation();
    this.addSkipLink();
    this.setupRippleEffects();
  },
  
  setupKeyboardNavigation: () => {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const navbar = DOM.select('.navbar');
        DOM.removeClass(navbar, 'mobile-open');
      }
    });
  },
  
  addSkipLink: () => {
    const skipLink = DOM.create('a', 'skip-link');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);
  },
  
  setupRippleEffects: () => {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('.btn-ghost');
      
      if (target) {
        const ripple = DOM.create('span', 'ripple');
        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        target.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
      }
    });
  }
};

/**
 * Performance Module
 */
const PerformanceModule = {
  init: () => {
    this.logPerformanceMetrics();
    this.setupLazyLoading();
  },
  
  logPerformanceMetrics: () => {
    window.addEventListener('load', () => {
      setTimeout(() => {
        if (window.performance && window.performance.timing) {
          const timing = window.performance.timing;
          const metrics = {
            dns: timing.domainLookupEnd - timing.domainLookupStart,
            tcp: timing.connectEnd - timing.connectStart,
            request: timing.responseStart - timing.requestStart,
            render: timing.domInteractive - timing.responseEnd,
            total: timing.loadEventEnd - timing.navigationStart
          };
          Logger.info('Performance Metrics (ms)', metrics);
        }
      }, 0);
    });
  },
  
  setupLazyLoading: () => {
    if ('IntersectionObserver' in window) {
      const images = DOM.selectAll('img[data-src]');
      
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.getAttribute('data-src');
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        });
      });
      
      images.forEach(img => imageObserver.observe(img));
    }
  }
};

/**
 * Error Handler
 */
const ErrorHandler = {
  init: () => {
    window.addEventListener('error', (event) => {
      Logger.error('Global Error', event.error);
    });
    
    window.addEventListener('unhandledrejection', (event) => {
      Logger.error('Unhandled Promise Rejection', event.reason);
    });
  }
};

/**
 * Application Entry Point
 */
document.addEventListener('DOMContentLoaded', () => {
  AppInitializer.init();
});

// Expose debug mode
window.DankResearch = {
  logger: Logger,
  storage: StorageManager,
  notify: NotificationSystem
};

Logger.success('DanK Research Consult - Premium JavaScript Loaded');
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe service cards
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.classList.add('fade-in-ready');
    observer.observe(card);
  });
  
  // Observe insight row
  const insightRow = document.querySelector('.insight-row');
  if (insightRow) {
    insightRow.classList.add('fade-in-ready');
    observer.observe(insightRow);
  }
  
  // Observe commitment section
  const commitment = document.querySelector('.commitment');
  if (commitment) {
    commitment.classList.add('fade-in-ready');
    observer.observe(commitment);
  }
}

// ============================================
// 4. SERVICE CARDS - INTERACTIVE HOVER EFFECTS
// ============================================
function initializeServiceCards() {
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach((card, index) => {
    // Add staggered animation delay
    card.style.animationDelay = `${index * 100}ms`;
    
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
}

// ============================================
// 5. CONTACT FORM HANDLING
// ============================================
function initializeContactForm() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', handleFormSubmit);
  });
  
  // Add real-time validation
  const inputs = document.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', validateField);
    input.addEventListener('input', clearFieldError);
  });
}

function handleFormSubmit(e) {
  e.preventDefault();
  
  // Validate form
  if (!validateForm(this)) {
    showNotification('Please fill in all required fields correctly', 'error');
    return;
  }
  
  // Get form data
  const formData = new FormData(this);
  const data = Object.fromEntries(formData);
  
  // Show loading state
  const submitBtn = this.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  
  // Simulate form submission (replace with actual API call)
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
    
    // Show success message
    showNotification('Thank you! We\'ll be in touch shortly.', 'success');
    
    // Reset form
    this.reset();
    
    console.log('Form submitted with data:', data);
  }, 1500);
}

function validateForm(form) {
  let isValid = true;
  const requiredFields = form.querySelectorAll('[required]');
  
  requiredFields.forEach(field => {
    if (!validateField.call(field)) {
      isValid = false;
    }
  });
  
  return isValid;
}

function validateField() {
  const field = this;
  const value = field.value.trim();
  const type = field.getAttribute('type') || field.tagName.toLowerCase();
  let isValid = true;
  
  // Check if empty
  if (field.hasAttribute('required') && !value) {
    isValid = false;
  }
  
  // Validate email
  if (type === 'email' && value) {
    isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
  
  // Validate phone (optional basic validation)
  if (type === 'tel' && value) {
    isValid = /^[+]?[\d\s-()]{7,}$/.test(value);
  }
  
  // Update field styling
  field.classList.toggle('field-error', !isValid);
  
  return isValid;
}

function clearFieldError() {
  this.classList.remove('field-error');
}

// ============================================
// 6. NOTIFICATIONS & USER FEEDBACK
// ============================================
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.setAttribute('role', 'alert');
  
  document.body.appendChild(notification);
  
  // Trigger animation
  setTimeout(() => notification.classList.add('show'), 10);
  
  // Auto remove
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// ============================================
// 7. MOBILE MENU HANDLING
// ============================================
function initializeNavigation() {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  }
  
  // Close mobile menu on link click
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }
  
  // Close menu on outside click
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.navbar')) {
      closeMobileMenu();
    }
  });
}

function toggleMobileMenu() {
  const navbar = document.querySelector('.navbar');
  navbar.classList.toggle('mobile-open');
}

function closeMobileMenu() {
  const navbar = document.querySelector('.navbar');
  navbar.classList.remove('mobile-open');
}

// ============================================
// 8. ACCESSIBILITY ENHANCEMENTS
// ============================================
function initializeAccessibility() {
  // Add keyboard navigation
  document.addEventListener('keydown', handleKeyboardNav);
  
  // Skip to main content link
  addSkipLink();
}

function handleKeyboardNav(e) {
  if (e.key === 'Escape') {
    closeMobileMenu();
  }
}

function addSkipLink() {
  const skipLink = document.createElement('a');
  skipLink.href = '#main';
  skipLink.className = 'skip-link';
  skipLink.textContent = 'Skip to main content';
  document.body.insertBefore(skipLink, document.body.firstChild);
}

// ============================================
// 9. UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

// Throttle function
function throttle(func, limit) {
  let timedOut = false;
  return function(...args) {
    if (!timedOut) {
      func.apply(this, args);
      timedOut = true;
      setTimeout(() => timedOut = false, limit);
    }
  };
}

// Local storage utilities
const Storage = {
  set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
  get: (key) => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  },
  remove: (key) => localStorage.removeItem(key),
  clear: () => localStorage.clear()
};

// ============================================
// 10. PERFORMANCE & ANALYTICS
// ============================================

// Page performance monitoring
function logPerformanceMetrics() {
  if (window.performance && window.performance.timing) {
    const timing = performance.timing;
    const loadTime = timing.loadEventEnd - timing.navigationStart;
    console.log(`📊 Page Load Time: ${loadTime}ms`);
  }
}

// Log when page is ready
window.addEventListener('load', logPerformanceMetrics);

// ============================================
// ERROR HANDLING
// ============================================
window.addEventListener('error', function(event) {
  console.error('❌ Global Error:', event.error);
  // In production, send to error logging service
});

// Unhandled promise rejections
window.addEventListener('unhandledrejection', function(event) {
  console.error('❌ Unhandled Promise Rejection:', event.reason);
});
  
  const commitment = document.querySelector('.commitment');
  if (commitment) {
    commitment.classList.add('fade-in-ready');
    observer.observe(commitment);
  }
  
  const contactSection = document.querySelector('.contact-section');
  if (contactSection) {
    contactSection.classList.add('fade-in-ready');
    observer.observe(contactSection);
  }
}

// ============================================
// SERVICE CARD INTERACTIONS
// ============================================
function initializeServiceCards() {
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach((card, index) => {
    card.addEventListener('mouseenter', function() {
      this.style.zIndex = 10;
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.zIndex = 3;
    });
    
    // Add staggered animation delay
    card.style.animationDelay = (index * 0.2) + 's';
  });
}

// ============================================
// CONTACT LINK INTERACTIONS
// ============================================
function initializeContactLinks() {
  const contactItems = document.querySelectorAll('.contact-item');
  
  contactItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      this.style.transform = 'translateX(8px)';
    });
    
    item.addEventListener('mouseleave', function() {
      this.style.transform = 'translateX(0)';
    });
  });
  
  // Phone number copy functionality
  const phoneNumbers = document.querySelectorAll('.contact-item span');
  phoneNumbers.forEach(element => {
    const text = element.textContent;
    if (text.includes('+233')) {
      element.style.cursor = 'pointer';
      element.addEventListener('click', function(e) {
        const phone = text.match(/\+233 \d+/);
        if (phone) {
          copyToClipboard(phone[0], element);
        }
      });
    }
  });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function copyToClipboard(text, element) {
  navigator.clipboard.writeText(text).then(function() {
    const originalText = element.textContent;
    element.textContent = '✓ Copied!';
    element.style.color = '#2e7d32';
    
    setTimeout(function() {
      element.textContent = originalText;
      element.style.color = '';
    }, 2000);
  }).catch(function(err) {
    console.error('Failed to copy:', err);
  });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
  } else {
    header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12)';
  }
});

// ============================================
// NAVIGATION LINKS ACTIVE STATE STYLING
// ============================================
const style = document.createElement('style');
style.textContent = `
  .nav-links a.active {
    border-bottom-color: var(--accent-light, #42a5f5) !important;
    opacity: 1;
  }
  
  .fade-in-ready {
    opacity: 0;
    transform: translateY(20px);
  }
  
  .fade-in {
    animation: fadeInUp 0.6s ease-out forwards;
  }
  
  @keyframes fadeInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);

// ============================================
// MOBILE MENU TOGGLE (If needed)
// ============================================
function initializeNavigation() {
  // Check if mobile menu is needed
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelector('.nav-links');
  
  // Responsive behavior
  window.addEventListener('resize', function() {
    if (window.innerWidth < 768) {
      // Mobile adjustments if needed
    }
  });
}

// ============================================
// BUTTON RIPPLE EFFECT
// ============================================
document.addEventListener('click', function(e) {
  const target = e.target.closest('.btn-ghost');
  
  if (target) {
    const ripple = document.createElement('span');
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    target.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  }
});

// ============================================
// PERFORMANCE & OPTIMIZATION
// ============================================
// Lazy load performance monitoring
if (window.performance && window.performance.timing) {
  window.addEventListener('load', function() {
    setTimeout(function() {
      const timing = window.performance.timing;
      const perf = {
        dns: timing.domainLookupEnd - timing.domainLookupStart,
        tcp: timing.connectEnd - timing.connectStart,
        request: timing.responseStart - timing.requestStart,
        render: timing.domInteractive - timing.responseEnd,
        total: timing.loadEventEnd - timing.fetchStart
      };
      console.log('Page Performance Metrics:', perf);
    }, 0);
  });
}

console.log('DanK Research Consult - Premium Website Loaded Successfully ✨');
