// Smooth scrolling for navigation links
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

// Animate skill progress bars on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                bar.classList.add('loaded');
            });
        }
    });
}, observerOptions);

const skillsSection = document.getElementById('skills');
if (skillsSection) {
    observer.observe(skillsSection);
}

// Download Resume Function
function downloadResume(e) {
    e.preventDefault();
    
    const resumeContent = `
SAI PRASANNA CHALUVADI
Computer Science Engineering Student
Sri Vasavi Engineering College, Tadepalligudem

PROFESSIONAL SUMMARY
Motivated Computer Science student seeking opportunities to apply programming skills and gain practical experience in software development, cloud technologies, and AI.

EDUCATION
Bachelor of Technology (B.Tech) - Computer Science Engineering
Sri Vasavi Engineering College, Tadepalligudem

TECHNICAL SKILLS
Programming Languages:
- C
- Core Java
- Python

Data Structures & Algorithms:
- Arrays
- Strings
- Algorithms

Web Development:
- HTML
- CSS
- JavaScript (Learning)

Cloud Technologies:
- AWS (EC2, S3, IAM, VPC – Basic)

PROJECTS
1. AWS S3 Event Trigger with Lambda
   - Created an event trigger using AWS S3 to invoke Lambda function
   - Technologies: AWS S3, Lambda, Cloud Computing

2. Mobile App UI/UX Prototype
   - Designed a mobile app interface during a UI/UX workshop
   - Technologies: Figma, UI/UX Design

3. AI Chatbot using Agentic AI
   - Developed a basic chatbot during an Agentic AI workshop
   - Technologies: AI, NLP, Python

CERTIFICATIONS & ACHIEVEMENTS
- Cyber Virtual Experience Program – Deloitte
- Data Structures & Algorithms – NPTEL
- Introduction to IoT – Cisco Networking Academy
- Oracle Cloud Infrastructure – Oracle
- Generative AI – Beginner, Leader & Advanced Levels

SOFT SKILLS
- Problem-solving
- Team Work
- Communication
- Time Management
- Quick Learning
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resumeContent));
    element.setAttribute('download', 'Sai_Prasanna_Resume.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    // Show confirmation
    showNotification('Resume downloaded successfully!');
}

// Notification Function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 8px 20px rgba(99, 102, 241, 0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.5s ease reverse';
        setTimeout(() => document.body.removeChild(notification), 500);
    }, 3000);
}

// Add scroll animation to sections
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    observer.observe(section);
});

// Parallax effect on hero image
window.addEventListener('scroll', () => {
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        const scrollY = window.scrollY;
        heroImage.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('nav a').forEach(link => {
        link.style.borderBottom = 'none';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.borderBottom = '3px solid white';
        }
    });
});