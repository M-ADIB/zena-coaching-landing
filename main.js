document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll visual transformation
  const headerNav = document.getElementById('header-nav');
  if (headerNav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        headerNav.classList.add('scrolled');
      } else {
        headerNav.classList.remove('scrolled');
      }
    });
  }

  // 2. Theme Toggle handler
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // 3. Strict Lead Form Validation
  const demoForm = document.getElementById('demo-form');
  const formFields = document.getElementById('form-fields');
  const formSuccess = document.getElementById('form-success');
  const successEmail = document.getElementById('success-email');

  if (demoForm && formFields && formSuccess) {
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const phoneInput = document.getElementById('form-phone');
    const instagramInput = document.getElementById('form-instagram');
    const typeSelect = document.getElementById('form-type');

    // Validation definitions
    const validators = {
      name: (val) => val.trim().length >= 2,
      email: (val) => {
        // RFC 5322 standard compliant email regex
        const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
        return emailRegex.test(val.trim());
      },
      phone: (val) => {
        // Standard phone validation regex
        const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;
        return phoneRegex.test(val.trim());
      },
      instagram: (val) => {
        const trimmed = val.trim();
        // Match @handle (e.g. @username) or instagram.com link
        const instaHandleRegex = /^@?[a-zA-Z0-9_\.]{1,30}$/;
        const instaUrlRegex = /^(https?:\/\/)?(www\.)?instagram\.com\/[a-zA-Z0-9_\.]+\/?$/i;
        return instaHandleRegex.test(trimmed) || instaUrlRegex.test(trimmed);
      },
      type: (val) => val !== null && val !== ""
    };

    function validateField(input, validator) {
      const isValid = validator(input.value);
      if (isValid) {
        input.classList.remove('user-invalid-fallback');
        input.classList.add('user-valid-fallback');
        input.setAttribute('aria-invalid', 'false');
      } else {
        input.classList.remove('user-valid-fallback');
        input.classList.add('user-invalid-fallback');
        input.setAttribute('aria-invalid', 'true');
      }
      return isValid;
    }

    // Set up real-time validation on blur & input (if already invalidated)
    const setupValidationListeners = (input, validator) => {
      input.addEventListener('blur', () => {
        validateField(input, validator);
      });

      input.addEventListener('input', () => {
        // If the user has already seen an error, re-evaluate as they correct it
        if (input.classList.contains('user-invalid-fallback')) {
          validateField(input, validator);
        }
      });
    };

    if (nameInput) setupValidationListeners(nameInput, validators.name);
    if (emailInput) setupValidationListeners(emailInput, validators.email);
    if (phoneInput) setupValidationListeners(phoneInput, validators.phone);
    if (instagramInput) setupValidationListeners(instagramInput, validators.instagram);
    if (typeSelect) setupValidationListeners(typeSelect, validators.type);

    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;
      let firstInvalidElement = null;

      // Validate all fields on submit
      const fieldsToValidate = [
        { el: nameInput, validator: validators.name },
        { el: emailInput, validator: validators.email },
        { el: phoneInput, validator: validators.phone },
        { el: instagramInput, validator: validators.instagram },
        { el: typeSelect, validator: validators.type }
      ];

      fieldsToValidate.forEach(({ el, validator }) => {
        if (el) {
          const isValid = validateField(el, validator);
          if (!isValid) {
            isFormValid = false;
            if (!firstInvalidElement) {
              firstInvalidElement = el;
            }
          }
        }
      });

      if (!isFormValid) {
        if (firstInvalidElement) {
          firstInvalidElement.focus();
        }
        return;
      }

      // Show success container with transition
      if (successEmail) {
        successEmail.textContent = emailInput.value.trim();
      }
      formFields.style.display = 'none';
      formSuccess.style.display = 'flex';
      
      // Clean inputs
      fieldsToValidate.forEach(({ el }) => {
        if (el) {
          el.value = '';
          el.classList.remove('user-valid-fallback', 'user-invalid-fallback');
          el.removeAttribute('aria-invalid');
        }
      });
    });
  }
});
