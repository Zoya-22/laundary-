document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const href = this.getAttribute('href');

    // If it's an external link (like contact.html or index.html), navigate to it
    if (href.includes('.html')) {
      window.location.href = href;
      return;
    }

    // For in-page links, scroll to the section
    const targetId = href.substring(1);
    const targetSection = document.getElementById(targetId);
    
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 80, 
        behavior: 'smooth'
      });
    }
  });
});