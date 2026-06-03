document.addEventListener('DOMContentLoaded', () => {
    // Form and Field Elements
    const form = document.getElementById('registerForm');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const termsInput = document.getElementById('terms');
    const alertBox = document.getElementById('alertBox');
    const submitBtn = document.getElementById('submitBtn');

    // Toggle Password Buttons
    const togglePasswordBtn = document.getElementById('togglePassword');
    const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');

    // SVGs for Password Toggle Eyes
    const eyeOpenSVG = `
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" class="eye-open">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        </svg>
    `;

    const eyeClosedSVG = `
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" class="eye-closed">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
            <line x1="1" y1="1" x2="23" y2="23"></line>
        </svg>
    `;

    // --- PASSWORD VISIBILITY TOGGLERS ---
    const setupPasswordToggle = (toggleBtn, targetInput) => {
        toggleBtn.addEventListener('click', () => {
            if (targetInput.type === 'password') {
                targetInput.type = 'text';
                toggleBtn.innerHTML = eyeClosedSVG;
                toggleBtn.setAttribute('aria-label', 'Ocultar contraseña');
            } else {
                targetInput.type = 'password';
                toggleBtn.innerHTML = eyeOpenSVG;
                toggleBtn.setAttribute('aria-label', 'Mostrar contraseña');
            }
        });
    };

    setupPasswordToggle(togglePasswordBtn, passwordInput);
    setupPasswordToggle(toggleConfirmPasswordBtn, confirmPasswordInput);

    // --- FORM VALIDATION LOGIC ---

    // Regular Expression for Basic Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Helper functions to show/hide validation states
    const setError = (inputElement, errorElementId, message) => {
        const errorElement = document.getElementById(errorElementId);
        if (inputElement) {
            inputElement.classList.add('invalid');
            inputElement.classList.remove('valid');
        }
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.opacity = '1';
        }
        return false;
    };

    const setSuccess = (inputElement, errorElementId) => {
        const errorElement = document.getElementById(errorElementId);
        if (inputElement) {
            inputElement.classList.remove('invalid');
            inputElement.classList.add('valid');
        }
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.opacity = '0';
        }
        return true;
    };

    // Individual field validators
    const validateFullName = () => {
        const val = fullNameInput.value.trim();
        if (val === '') {
            return setError(fullNameInput, 'fullNameError', 'El nombre es obligatorio.');
        }
        if (val.length < 3) {
            return setError(fullNameInput, 'fullNameError', 'El nombre debe tener al menos 3 caracteres.');
        }
        return setSuccess(fullNameInput, 'fullNameError');
    };

    const validateEmail = () => {
        const val = emailInput.value.trim();
        if (val === '') {
            return setError(emailInput, 'emailError', 'El correo electrónico es obligatorio.');
        }
        if (!emailRegex.test(val)) {
            return setError(emailInput, 'emailError', 'Por favor, ingresa un correo electrónico válido.');
        }
        return setSuccess(emailInput, 'emailError');
    };

    const validatePassword = () => {
        const val = passwordInput.value;
        if (val === '') {
            return setError(passwordInput, 'passwordError', 'La contraseña es obligatoria.');
        }
        if (val.length < 6) {
            return setError(passwordInput, 'passwordError', 'La contraseña debe tener al menos 6 caracteres.');
        }
        
        // Dynamic re-validation of confirmation input if it's already filled
        if (confirmPasswordInput.value !== '') {
            validateConfirmPassword();
        }
        
        return setSuccess(passwordInput, 'passwordError');
    };

    const validateConfirmPassword = () => {
        const val = confirmPasswordInput.value;
        const passwordVal = passwordInput.value;
        if (val === '') {
            return setError(confirmPasswordInput, 'confirmPasswordError', 'Por favor, confirma tu contraseña.');
        }
        if (val !== passwordVal) {
            return setError(confirmPasswordInput, 'confirmPasswordError', 'Las contraseñas no coinciden.');
        }
        return setSuccess(confirmPasswordInput, 'confirmPasswordError');
    };

    const validateTerms = () => {
        if (!termsInput.checked) {
            return setError(null, 'termsError', 'Debes aceptar los términos y condiciones.');
        }
        return setSuccess(null, 'termsError');
    };

    // --- EVENT LISTENERS FOR LIVE/BLUR VALIDATION ---
    fullNameInput.addEventListener('blur', validateFullName);
    fullNameInput.addEventListener('input', () => {
        if (fullNameInput.classList.contains('invalid')) validateFullName();
    });

    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', () => {
        if (emailInput.classList.contains('invalid')) validateEmail();
    });

    passwordInput.addEventListener('blur', validatePassword);
    passwordInput.addEventListener('input', () => {
        if (passwordInput.classList.contains('invalid')) validatePassword();
    });

    confirmPasswordInput.addEventListener('blur', validateConfirmPassword);
    confirmPasswordInput.addEventListener('input', () => {
        if (confirmPasswordInput.classList.contains('invalid')) validateConfirmPassword();
    });

    termsInput.addEventListener('change', validateTerms);

    // --- FORM SUBMIT HANDLER ---
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop default form submit

        // Run all validations
        const isNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isTermsValid = validateTerms();

        const isFormValid = isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid && isTermsValid;

        if (!isFormValid) {
            // Display visual notification of correction needed
            alertBox.textContent = 'Por favor, corrige los errores en el formulario antes de continuar.';
            alertBox.className = 'alert-box error';
            alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            return;
        }

        // --- SUCCESS FLOW (SIMULATION) ---
        // Hide existing alerts
        alertBox.className = 'alert-box hidden';

        // Set Loading State on Button
        submitBtn.disabled = true;
        const originalBtnContent = submitBtn.innerHTML;
        submitBtn.innerHTML = `
            <span>Procesando registro...</span>
            <svg class="spinner" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="3" fill="none" style="animation: spin 1s linear infinite;">
                <circle cx="12" cy="12" r="10" stroke-dasharray="31.4 31.4"></circle>
            </svg>
        `;

        // CSS inline addition for keyframes spinner dynamically
        if (!document.getElementById('spinStyle')) {
            const style = document.createElement('style');
            style.id = 'spinStyle';
            style.textContent = `
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }

        // Simulate API call to backend (1.5 seconds)
        setTimeout(() => {
            // Restore button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnContent;

            // Display Success Alert
            alertBox.textContent = '¡Registro exitoso! Bienvenido a la plataforma de aprendizaje.';
            alertBox.className = 'alert-box success';
            alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            // Visual feedback on form reset or redirect
            form.reset();
            
            // Remove valid classes from inputs
            [fullNameInput, emailInput, passwordInput, confirmPasswordInput].forEach(input => {
                input.classList.remove('valid');
            });
        }, 1500);
    });
});
