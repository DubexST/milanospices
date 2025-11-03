// Newsletter subscription handling
async function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    const submitButton = event.target.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    
    try {
        // Disable the button and show loading state
        submitButton.disabled = true;
        submitButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Subscribing...';

        // Add basic email validation
        if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            throw new Error('Please enter a valid email address');
        }

        const response = await fetch('http://localhost:5000/api/newsletter/subscribe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email })
        });

        if (!response.ok) {
            throw new Error('Subscription failed. Please try again later.');
        }

        const data = await response.json();
        
        // Show success message
        showNotification('success', 'Thank you for subscribing! Please check your email to confirm your subscription.');
        event.target.reset();
    } catch (error) {
        // Show error message
        showNotification('error', error.message || 'An error occurred. Please try again later.');
    } finally {
        // Re-enable the button and restore original text
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
    }
    return false;
}

// Notification display function
function showNotification(type, message) {
    const notificationDiv = document.createElement('div');
    notificationDiv.className = `alert alert-${type === 'success' ? 'success' : 'danger'} notification-toast`;
    notificationDiv.role = 'alert';
    notificationDiv.innerHTML = message;
    
    document.body.appendChild(notificationDiv);
    
    // Add the show class to trigger animation
    setTimeout(() => notificationDiv.classList.add('show'), 100);
    
    // Remove the notification after 5 seconds
    setTimeout(() => {
        notificationDiv.classList.remove('show');
        setTimeout(() => notificationDiv.remove(), 300);
    }, 5000);
}