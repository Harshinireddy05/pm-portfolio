// =====================================================
// PORTFOLIO DATA - EDIT YOUR LINKS HERE
// =====================================================
// All your portfolio links are centralized here.
// Update any link and it will reflect everywhere.

const portfolioData = {
  // Your profile info
  profile: {
    name: "Your Name",
    title: "Product Manager",
    tagline: "Building products that matter",
    email: "your.email@example.com",
    linkedin: "https://linkedin.com/in/YOUR_LINKEDIN",
    resume: "https://docs.google.com/document/d/YOUR_RESUME"
  },

  // Your case studies - EDIT LINKS HERE
  caseStudies: [
    {
      id: "1",
      title: "E-commerce Checkout Optimization",
      description: "Redesigned the checkout flow, reducing cart abandonment by 23% and increasing conversions.",
      category: "case-study",
      categoryLabel: "Case Study",
      tags: ["UX Research", "A/B Testing", "Conversion"],
      link: "https://docs.google.com/document/d/YOUR_CASE_STUDY_1",
      date: "2024",
      featured: true
    },
    {
      id: "2",
      title: "Feature Prioritization Framework PRD",
      description: "Developed a comprehensive PRD for implementing a new prioritization system using RICE methodology.",
      category: "prd",
      categoryLabel: "PRD",
      tags: ["PRD", "Strategy", "Framework"],
      link: "https://docs.google.com/document/d/YOUR_PRD_1",
      date: "2024",
      featured: true
    },
    {
      id: "3",
      title: "Mobile App Onboarding Redesign",
      description: "Led the redesign of mobile onboarding experience, improving user activation by 40%.",
      category: "design",
      categoryLabel: "Product Design",
      tags: ["Mobile", "Onboarding", "Figma"],
      link: "https://figma.com/YOUR_DESIGN_1",
      date: "2024"
    },
    {
      id: "4",
      title: "Product Strategy: Market Expansion",
      description: "Strategic analysis and roadmap for expanding into new market segments.",
      category: "strategy",
      categoryLabel: "Strategy",
      tags: ["Strategy", "Market Research", "Roadmap"],
      link: "https://docs.google.com/document/d/YOUR_STRATEGY_1",
      date: "2023"
    },
    {
      id: "5",
      title: "User Research & Persona Development",
      description: "Comprehensive user research study with persona development and journey mapping.",
      category: "case-study",
      categoryLabel: "Case Study",
      tags: ["User Research", "Personas", "Journey Map"],
      link: "https://docs.google.com/document/d/YOUR_CASE_STUDY_2",
      date: "2023"
    },
    {
      id: "6",
      title: "Analytics Dashboard PRD",
      description: "Product requirements document for building an internal analytics dashboard.",
      category: "prd",
      categoryLabel: "PRD",
      tags: ["PRD", "Analytics", "Dashboard"],
      link: "https://docs.google.com/document/d/YOUR_PRD_2",
      date: "2023"
    }
  ]
};

// =====================================================
// DOM ELEMENTS
// =====================================================

const caseStudiesGrid = document.getElementById('caseStudiesGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const currentYearSpan = document.getElementById('currentYear');

// =====================================================
// INITIALIZE
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
  // Set current year
  currentYearSpan.textContent = new Date().getFullYear();
  
  // Render case studies
  renderCaseStudies('all');
  
  // Setup filter buttons
  setupFilters();
  
  // Setup smooth scroll
  setupSmoothScroll();
  
  // Setup intersection observer for animations
  setupScrollAnimations();
});

// =====================================================
// RENDER CASE STUDIES
// =====================================================

function renderCaseStudies(filter) {
  const filteredStudies = filter === 'all' 
    ? portfolioData.caseStudies 
    : portfolioData.caseStudies.filter(study => study.category === filter);

  if (filteredStudies.length === 0) {
    caseStudiesGrid.innerHTML = '<p class="no-results">No work items in this category yet.</p>';
    return;
  }

  caseStudiesGrid.innerHTML = filteredStudies.map((study, index) => `
    <a href="${study.link}" target="_blank" rel="noopener noreferrer" class="case-card fade-in-up" style="animation-delay: ${0.1 + index * 0.1}s">
      <div class="case-card-header">
        <div class="case-card-content">
          <div class="case-card-meta">
            <span class="case-category">${study.categoryLabel}</span>
            <span class="case-date">${study.date}</span>
          </div>
          <h3 class="case-card-title">${study.title}</h3>
          <p class="case-card-description">${study.description}</p>
          <div class="case-tags">
            ${study.tags.map(tag => `<span class="case-tag">${tag}</span>`).join('')}
          </div>
        </div>
        <svg class="case-card-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="7" y1="17" x2="17" y2="7"/>
          <polyline points="7 7 17 7 17 17"/>
        </svg>
      </div>
    </a>
  `).join('');
}

// =====================================================
// FILTER FUNCTIONALITY
// =====================================================

function setupFilters() {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filter case studies
      const filter = btn.dataset.filter;
      renderCaseStudies(filter);
    });
  });
}

// =====================================================
// SMOOTH SCROLL
// =====================================================

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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
}

// =====================================================
// SCROLL ANIMATIONS
// =====================================================

function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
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

  // Observe sections for animation
  document.querySelectorAll('.section-header, .about-content, .skills-content, .contact-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
}

document.addEventListener('mousemove', (e) => {
  const bubbles = document.querySelectorAll('.bubble');
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;
  
  bubbles.forEach((bubble, index) => {
    const speed = (index + 1) * 0.5;
    const x = (mouseX - 0.5) * speed * 20;
    const y = (mouseY - 0.5) * speed * 20;
    
    bubble.style.transform = `translate(${x}px, ${y}px)`;
  });
});