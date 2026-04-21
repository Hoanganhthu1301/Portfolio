const toggle = document.getElementById('themeToggle');
    const navbarWrap = document.getElementById('navbarWrap');
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const reveals = document.querySelectorAll('.reveal');
    const navLinks = document.querySelectorAll('.nav-center a');

    const filterButtons = document.querySelectorAll('.project-filters .chip');
    const projectCards = document.querySelectorAll('.projects-grid .project-card');
    const viewAllBtn = document.getElementById('viewAllBtn');

    toggle.addEventListener('click', () => {
      document.body.classList.toggle('light');
      const isLight = document.body.classList.contains('light');
      toggle.textContent = isLight ? '\u263E' : '\u263C';
    });

    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navbarWrap.classList.add('scrolled');
      } else {
        navbarWrap.classList.remove('scrolled');
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(item => observer.observe(item));

    form.addEventListener('submit', function(e){
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const service = form.service.value.trim();
      const message = form.message.value.trim();

      if(!name || !email || !service || !message){
        formMessage.textContent = 'Please fill in all fields.';
        formMessage.style.color = 'var(--danger)';
        formMessage.classList.add('show');
        return;
      }

      formMessage.textContent = 'Submitted successfully. Your message has been saved.';
      formMessage.style.color = 'var(--success)';
      formMessage.classList.add('show');
      form.reset();

      setTimeout(() => {
        formMessage.classList.remove('show');
      }, 3000);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', function(){
        navLinks.forEach(item => item.classList.remove('active'));
        this.classList.add('active');
      });
    });

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filterValue = button.getAttribute('data-filter');

        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');

          if (filterValue === 'all' || category === filterValue) {
            card.classList.remove('hide');
          } else {
            card.classList.add('hide');
          }
        });
      });
    });

    viewAllBtn.addEventListener('click', () => {
      projectCards.forEach(card => card.classList.remove('hide'));
      filterButtons.forEach(btn => btn.classList.remove('active'));

      const allBtn = document.querySelector('[data-filter="all"]');
      if (allBtn) allBtn.classList.add('active');
    });
