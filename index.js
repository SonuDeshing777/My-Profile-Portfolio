document.addEventListener('DOMContentLoaded', function() {
    
    // 🔥 AUTO CLICK → LARGE MODAL OPENS
    document.querySelectorAll('.cert-img').forEach((img, index) => {
        img.addEventListener('click', function(e) {
            e.stopPropagation(); // Don't interfere with moving
            
            const modal = document.getElementById('certModal');
            const modalImg = document.getElementById('modalCertImg');
            const modalTitle = document.getElementById('modalCertTitle');
            
            // Show modal INSTANTLY
            modal.style.display = 'block';
            modalImg.src = this.getAttribute('data-large') || this.src.replace('140', '800');
            modalTitle.textContent = this.getAttribute('data-cert-en') || 'Certificate';
            
            // Lock scroll
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal
    const closeBtn = document.querySelector('.close-modal');
    const modal = document.getElementById('certModal');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        document.querySelector('.navbar').style.background = 
            window.scrollY > 100 ? 'rgba(0,0,0,0.95)' : 'rgba(0,0,0,0.9)';
    });

    // CSV Excel form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            const csvContent = `Timestamp,Name,Email,Message,Status\n` +
                              `${new Date().toLocaleString()},${name},${email},${message},New Lead ✅`;
            
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `Sohel_Portfolio_${name}_${Date.now()}.csv`);
            link.click();
            
            alert(`✅ Thanks ${name}! CSV Excel downloaded! 🎉`);
            this.reset();
        });
    }
});
