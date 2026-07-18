class ContactForm {
    constructor() {
    this.form = document.getElementById('contactForm');
    this.init();
    }
    init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    // Real-time validation
    this.form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('blur', () => this.validateField(field));
    field.addEventListener('input', () => this.clearError(field));
    });
    }
    handleSubmit(e) {
   e.preventDefault();
    // Reset all errors
    this.clearAllErrors();
    // Get form values
    const formData = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    subject: document.getElementById('subject').value.trim(),
    message: document.getElementById('message').value.trim()
    };
    // Validate all fields
    let isValid = true;
    if (!this.validateName(formData.name)) isValid = false;
    if (!this.validateEmail(formData.email)) isValid = false;
    if (!this.validatePhone(formData.phone)) isValid = false;
    if (!this.validateMessage(formData.message)) isValid = false;
    if (isValid) {
    this.submitForm(formData);
    } else {
   this.showError('Please fix the errors above before submitting.');
    }
    }
    validateField(field) {
    const value = field.value.trim();
    const fieldId = field.id;
    switch(fieldId) {
    case 'name':
    return this.validateName(value);
    case 'email':
    return this.validateEmail(value);
    case 'phone':
    return this.validatePhone(value);
    case 'message':
    return this.validateMessage(value);
    default:
    return true; 
    }
    }
    validateName(name) {
    const nameField = document.getElementById('name');
    const errorElement = document.getElementById('nameError');
   if (name === '') {
    this.showFieldError(nameField, errorElement, 'Name is required');
    return false;
    }
    if (name.length < 2) {
    this.showFieldError(nameField, errorElement, 'Name must be at least 2 characters');
    return false;
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
    this.showFieldError(nameField, errorElement, 'Name can only contain letters and spaces');
    return false;
    }
    this.clearFieldError(nameField, errorElement);
    return true;
    }
    validateEmail(email) {
    const emailField = document.getElementById('email');
    const errorElement = document.getElementById('emailError');
    if (email === '') {
   this.showFieldError(emailField, errorElement, 'Email is required');
    return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
    this.showFieldError(emailField, errorElement, 'Please enter a valid email address');
    return false;
    }
    this.clearFieldError(emailField, errorElement);
    return true;
    }
    validatePhone(phone) {
    const phoneField = document.getElementById('phone');
    const errorElement = document.getElementById('phoneError');
    if (phone === '') {
    this.showFieldError(phoneField, errorElement, 'Phone number is required');
    return false;
    }
    // Remove spaces, dashes, and parentheses
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
   if (!/^\d+$/.test(cleanPhone)) {
    this.showFieldError(phoneField, errorElement, 'Phone number can only contain digits');
    return false;
    }
    if (cleanPhone.length < 10 || cleanPhone.length > 15) {
    this.showFieldError(phoneField, errorElement, 'Phone number must be between 10-15 digits');
    return false;
    }
    this.clearFieldError(phoneField, errorElement);
    return true;
    }
    validateMessage(message) {
    const messageField = document.getElementById('message');
    const errorElement = document.getElementById('messageError');
    if (message === '') {
    this.showFieldError(messageField, errorElement, 'Message is required');
    return false;
    }
    if (message.length < 10) {
   this.showFieldError(messageField, errorElement, 'Message must be at least 10 characters');
    return false;
    }
    this.clearFieldError(messageField, errorElement);
    return true;
    }
    showFieldError(field, errorElement, message) {
    field.classList.add('error');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    }
    clearFieldError(field, errorElement) {
    field.classList.remove('error');
    if (errorElement){
        errorElement.textContent ='';
        errorElement.style.display = 'none';

    }
    }
    clearError(field) {
    field.classList.remove('error');
    }
    clearAllErrors() {
   this.form.querySelectorAll('.error-message').forEach(error => {
    error.textContent = '';
    error.style.display = 'none';
    });
    this.form.querySelectorAll('input, textarea').forEach(field => {
    field.classList.remove('error');
    });
    }
    showError(message) {
    const notification = document.createElement('div');
    notification.className = 'error-notification';
    notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: #f56565;
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    z-index: 9999;
    animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
   document.body.appendChild(notification);
    setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
    }, 4000);
    }
    submitForm(formData) {
    // Simulate form submission
    console.log('Form submitted:', formData);
    // Hide form and show success message
    this.form.style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';
    // In a real application, you would send this data to a server
    // Example: fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
    // Reset form after 5 seconds
    setTimeout(() => {
    this.form.reset();
    this.form.style.display = 'block';
    document.getElementById('successMessage').style.display = 'none';
    }, 5000);
   }
    }
    // Initialize Contact Form
    const contactForm = new ContactForm();
    // Add CSSanimations
    const style = document.createElement('style');
    style.textContent = `
    @keyframes slideIn {
    from {
    transform: translateX(400px);
    opacity: 0;
    }
    to {
    transform: translateX(0);
    opacity: 1;
    }
    }
    @keyframes slideOut {
    from {
    transform: translateX(0);
    opacity: 1;
    }
   to {
    transform: translateX(400px);
    opacity: 0;
    }
    }
    `;
    document.head.appendChild(style)