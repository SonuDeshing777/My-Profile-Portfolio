// SIMPLIFIED EXCEL - 100% WORKING NO CDN!
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    });

    // Navbar effect
    window.addEventListener('scroll', () => {
        document.querySelector('.navbar').style.background = 
            window.scrollY > 100 ? 'rgba(0,0,0,0.95)' : 'rgba(0,0,0,0.9)';
    });

    // EXCEL FORM - SIMPLIFIED VERSION
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // STEP 1: Show success message
        alert(`✅ Thanks ${name}! Creating Excel...`);
        
        // STEP 2: Create simple CSV (WORKS EVERYWHERE)
        const csvContent = `Timestamp,Name,Email,Message,Status\n` +
                          `${new Date().toLocaleString()},${name},${email},${message},New Lead ✅\n`;
        
        // STEP 3: Download CSV (Opens in Excel AUTOMATICALLY)
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `Sohel_Portfolio_Feedback_${name}_${Date.now()}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // STEP 4: Reset form + scroll up
        form.reset();
        document.querySelector('#hero').scrollIntoView({ behavior: 'smooth' });
        
        alert('🎉 EXCEL DOWNLOADED! Open .csv file → Perfect Excel format!');
    });
});
