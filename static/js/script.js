// Auto-hide flash messages after 5 seconds
document.addEventListener('DOMContentLoaded', function() {
    const flashMessages = document.querySelectorAll('.flash-message');
    
    flashMessages.forEach(function(message) {
        setTimeout(function() {
            message.style.opacity = '0';
            message.style.transition = 'opacity 0.5s';
            
            setTimeout(function() {
                message.style.display = 'none';
            }, 500);
        }, 5000);
    });
});

// Form validation helpers
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(function(input) {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#e74c3c';
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    return isValid;
}

// Confirm dialog helper
function confirmAction(message) {
    return confirm(message);
}

// Date validation for appointments
function validateAppointmentDate(dateInput) {
    const selectedDate = new Date(dateInput.value);
    const now = new Date();
    
    if (selectedDate < now) {
        alert('Please select a future date and time');
        dateInput.value = '';
        return false;
    }
    
    return true;
}

// Add event listeners to datetime-local inputs
document.addEventListener('DOMContentLoaded', function() {
    const dateInputs = document.querySelectorAll('input[type="datetime-local"]');
    
    dateInputs.forEach(function(input) {
        input.addEventListener('change', function() {
            validateAppointmentDate(this);
        });
    });
});
