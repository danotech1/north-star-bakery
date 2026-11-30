/* =============================================
   North Star Bakery — Contact Form Validation
   Runs on contact.html
   ============================================= */

const FAVORITES_KEY = 'northStarFavorites';
const CONTACT_KEY = 'northStarContact';

/* ---------- Validation rules ---------- */
/* Each rule: field id, check function, error message */
const validationRules = [
    {
        field: 'name',
        check: function (value) { return value.trim().length >= 2; },
        message: 'Please enter your full name (at least 2 characters).'
    },
    {
        field: 'email',
        check: function (value) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
        },
        message: 'Please enter a valid email address (e.g., name@example.com).'
    },
    {
        field: 'request-type',
        check: function (value) { return value !== ''; },
        message: 'Please choose a request type.'
    },
    {
        field: 'pickup-date',
        check: function (value, form) {
            const type = form.querySelector('#request-type').value;
            if (type !== 'pre-order') return true; // only required for pre-orders
            if (!value) return false;
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const chosen = new Date(value + 'T00:00:00');
            return chosen >= today;
        },
        message: 'Please choose a pickup date for your pre-order (today or later).'
    }
];

/* ---------- Error helpers ---------- */
function showError(field, message) {
    const errorSpan = document.getElementById(field.id + '-error');
    if (errorSpan) {
        errorSpan.textContent = message;
        errorSpan.classList.add('is-visible');
    }
    field.classList.add('input-error');
    field.setAttribute('aria-invalid', 'true');
}

function clearError(field) {
    const errorSpan = document.getElementById(field.id + '-error');
    if (errorSpan) {
        errorSpan.textContent = '';
        errorSpan.classList.remove('is-visible');
    }
    field.classList.remove('input-error');
    field.setAttribute('aria-invalid', 'false');
}

/* ---------- Validation ---------- */
function validateRule(rule, form) {
    const field = form.querySelector('#' + rule.field);
    if (!field) return true;
    const isValid = rule.check(field.value, form);
    if (isValid) {
        clearError(field);
        return true;
    }
    showError(field, rule.message);
    return false;
}

function validateAll(form) {
    let allValid = true;
    validationRules.forEach(function (rule) {
        if (!validateRule(rule, form)) {
            allValid = false;
        }
    });
    return allValid;
}

/* ---------- Pre-fill from favorites ---------- */
function prefillFromFavorites() {
    const itemsField = document.getElementById('items');
    if (!itemsField || itemsField.value.trim() !== '') return;

    const stored = localStorage.getItem(FAVORITES_KEY);
    if (!stored) return;

    let favorites;
    try { favorites = JSON.parse(stored); } catch (e) { return; }
    if (!Array.isArray(favorites) || favorites.length === 0) return;

    const names = favorites
        .map(function (id) {
            const p = findProductById(id);
            return p ? p.name : null;
        })
        .filter(Boolean);

    if (names.length > 0) {
        itemsField.value = 'I would like to pre-order: ' + names.join(', ') + '.';
    }
}

/* ---------- Pre-fill saved contact info ---------- */
function prefillContactInfo() {
    const stored = localStorage.getItem(CONTACT_KEY);
    if (!stored) return;
    let info;
    try { info = JSON.parse(stored); } catch (e) { return; }
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    if (nameField && info.name) nameField.value = info.name;
    if (emailField && info.email) emailField.value = info.email;
}

/* ---------- Submit handler ---------- */
function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const successBox = document.getElementById('form-success');

    if (!validateAll(form)) {
        successBox.hidden = true;
        // Focus the first field with an error
        const firstError = form.querySelector('.input-error');
        if (firstError) firstError.focus();
        return;
    }

    // Save contact info for next visit
    localStorage.setItem(CONTACT_KEY, JSON.stringify({
        name: form.querySelector('#name').value.trim(),
        email: form.querySelector('#email').value.trim()
    }));

    successBox.hidden = false;
    form.reset();

    // Clear all error states after reset
    validationRules.forEach(function (rule) {
        const field = form.querySelector('#' + rule.field);
        if (field) clearError(field);
    });

    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ---------- Init ---------- */
function initForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    prefillFromFavorites();
    prefillContactInfo();

    // Real-time validation: check a field as the user leaves it
    validationRules.forEach(function (rule) {
        const field = form.querySelector('#' + rule.field);
        if (!field) return;
        field.addEventListener('blur', function () {
            validateRule(rule, form);
        });
        field.addEventListener('input', function () {
            // Clear the error as soon as the field becomes valid
            if (rule.check(field.value, form)) clearError(field);
        });
    });

    form.addEventListener('submit', handleSubmit);
}

document.addEventListener('DOMContentLoaded', initForm);
