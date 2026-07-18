 // Mobile Navigation Toggle
 const hamburger = document.getElementById('hamburger');
 const navMenu = document.getElementById('navMenu');
 if (hamburger && navMenu) {
 hamburger.addEventListener('click', () => {
 navMenu.classList.toggle('active');
 hamburger.classList.toggle('active');
});
 // Close menu when clicking on a link
 document.querySelectorAll('.nav-menu a').forEach(link => {
 link.addEventListener('click', () => {
 navMenu.classList.remove('active');
 hamburger.classList.remove('active');
 });
 });
 }
 // Smooth Scrolling for Anchor Links
 document.querySelectorAll('a[href^="#"]').forEach(anchor => {
 anchor.addEventListener('click', function (e) {
 e.preventDefault();
 const target = document.querySelector(this.getAttribute('href'));
 if (target) {
 target.scrollIntoView({
 behavior: 'smooth',
 block: 'start'
 });
 }
 });
 });
// Animated Counter for Stats
 function animateCounter(element, target, duration = 2000) {
 let current = 0;
 const increment = target / (duration / 16);
 const timer = setInterval(() => {
 current += increment;
 if (current >= target) {
 element.textContent = target + '+';
 clearInterval(timer);
 } else {
 element.textContent = Math.floor(current) + '+';
 }
 }, 16);
 }
 // Intersection Observer for Animations
 const observerOptions = {
 threshold: 0.2,
 rootMargin: '0px 0px -50px 0px'
 };
 const observer = new IntersectionObserver((entries) => {
 entries.forEach(entry => {
 if (entry.isIntersecting) {
 entry.target.style.opacity = '1';
entry.target.style.transform = 'translateY(0)';
 }
 });
 }, observerOptions);
 // Observe all sections for scroll animations
 document.querySelectorAll('.content-section, .bio-section').forEach(section => {
 section.style.opacity = '0';
 section.style.transform = 'translateY(30px)';
 section.style.transition = 'all 0.8s ease';
 observer.observe(section);
 });
 // Active Navigation Link
 window.addEventListener('scroll', () => {
 const sections = document.querySelectorAll('section[id]');
 const scrollY = window.pageYOffset;
 sections.forEach(section => {
 const sectionHeight = section.offsetHeight;
 const sectionTop = section.offsetTop- 100;
 const sectionId = section.getAttribute('id');
 const navLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);
 if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
navLink?.classList.add('active');
 } else {
 navLink?.classList.remove('active');
 }
 });
 });
 // Scroll to Top Button
 const scrollTopBtn = document.createElement('button');
 scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
 scrollTopBtn.className = 'scroll-top-btn';
 scrollTopBtn.style.cssText = `
 position: fixed;
 bottom: 30px;
 right: 30px;
 width: 50px;
 height: 50px;
 background: linear-gradient(135deg, #667eea, #764ba2);
 color: white;
 border: none;
 border-radius: 50%;
 cursor: pointer;
 display: none;
 align-items: center;
 justify-content: center;
font-size: 1.2rem;
 box-shadow: 0 4px 6px rgba(0,0,0,0.1);
 transition: all 0.3s ease;
 z-index: 999;
 `;
 document.body.appendChild(scrollTopBtn);
 window.addEventListener('scroll', () => {
 if (window.pageYOffset > 300) {
 scrollTopBtn.style.display = 'flex';
 } else {
 scrollTopBtn.style.display = 'none';
 }
 });
 scrollTopBtn.addEventListener('click', () => {
 window.scrollTo({
 top: 0,
 behavior: 'smooth'
 });
 });
 scrollTopBtn.addEventListener('mouseenter', () => {
 scrollTopBtn.style.transform = 'translateY(-5px)';
});
 scrollTopBtn.addEventListener('mouseleave', () => {
 scrollTopBtn.style.transform = 'translateY(0)';
 });

 

