// Basic interactivity: active nav on scroll, animate skill bars & circles, smooth scroll handling

document.addEventListener('DOMContentLoaded', function () {
  // smooth scroll handled by CSS scroll-behavior, but we set active links on scroll
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActiveNav() {
    let index = sections.length;
    while(--index && window.scrollY + 150 < sections[index].offsetTop) {}
    navLinks.forEach(link => link.classList.remove('active'));
    const id = sections[index].id;
    const activeLink = document.querySelector('.nav-link[href="#' + id + '"]');
    if(activeLink) activeLink.classList.add('active');
  }

  setActiveNav();
  window.addEventListener('scroll', setActiveNav);

  // Animate skill bars when skills section becomes visible
  const skillBars = document.querySelectorAll('.skill-bar > div');
  const circleSkills = document.querySelectorAll('.circle-skill');

  function animateSkills() {
    const skillsSection = document.getElementById('skills');
    const rect = skillsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      skillBars.forEach(bar => {
        const p = bar.getAttribute('data-percent') || bar.dataset.percent;
        const percent = p || bar.getAttribute('data-percent');
        // fallback: if not set, try parent data
        const val = bar.getAttribute('data-percent') || bar.style.width;
        // but our bars use inner divs having data-percent
        const target = bar.getAttribute('data-percent') || bar.dataset.percent || bar.parentElement.querySelector('div').getAttribute('data-percent');
        const final = bar.getAttribute('data-percent') || bar.dataset.percent || bar.parentElement.querySelector('div').dataset.percent || 80;
        const widthVal = bar.getAttribute('data-percent') || bar.dataset.percent || bar.parentElement.querySelector('div').dataset.percent || final;
        bar.style.width = widthVal + '%';
      });

      // animate circular skills
      circleSkills.forEach(cs => {
        const svgPath = cs.querySelector('.circle');
        const text = cs.querySelector('.percentage');
        const percent = +cs.getAttribute('data-percent') || 0;
        const circumference = 100; // stroke-dasharray is in percent units we will set dynamically
        const dash = (percent / 100) * 100;
        // set stroke-dasharray (value, remainder)
        svgPath.setAttribute('stroke-dasharray', `${dash}, 100`);
        text.textContent = percent + '%';
      });

      // remove event after animation to avoid repetition
      window.removeEventListener('scroll', animateSkills);
    }
  }

  window.addEventListener('scroll', animateSkills);
  // trigger on load in case already visible
  animateSkills();

  // contact form dummy submit
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Thank you! Message sent (demo).');
      contactForm.reset();
    });
  }
});
