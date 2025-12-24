document.addEventListener('DOMContentLoaded', function() {
    
    // Form Submission Handling
    const form = document.getElementById('feedbackForm');
    
    if(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop page from reloading
            
            // Get values
            const name = form.querySelector('input[type="text"]').value;
            
            if(name) {
                alert("Thank you " + name + "! Your feedback has been sent successfully.");
                form.reset(); // Clear the form
            }
        });
    }

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});