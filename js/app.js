// ===== Load and Render Resume Data =====
document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('data/resume.json');
        const data = await response.json();
        renderResume(data);
        initNavigation();
    } catch (error) {
        console.error('Failed to load resume data:', error);
        renderError();
    }
});

// ===== Render Functions =====
function renderResume(data) {
    renderHero(data);
    renderSkills(data);
    renderProjects(data);
    renderEducation(data);
    renderExperience(data);
    renderContact(data);
    renderFooter(data);

    // Update page title
    document.title = `${data.name} - ${data.title}`;
}

function renderHero(data) {
    document.getElementById('hero-avatar').src = data.avatar || '/images/avatar.jpg';
    document.getElementById('hero-avatar').alt = data.name;
    document.getElementById('hero-name').textContent = data.name;
    document.getElementById('hero-title').textContent = data.title;
    document.getElementById('hero-bio').textContent = data.bio;

    const socialContainer = document.getElementById('hero-social');
    if (data.social) {
        if (data.social.github) {
            socialContainer.innerHTML += `<a href="${data.social.github}" class="social-link" target="_blank">GitHub</a>`;
        }
        if (data.social.linkedin) {
            socialContainer.innerHTML += `<a href="${data.social.linkedin}" class="social-link" target="_blank">LinkedIn</a>`;
        }
    }
}

function renderSkills(data) {
    const languagesContainer = document.getElementById('skills-languages');
    const frameworksContainer = document.getElementById('skills-frameworks');
    const toolsContainer = document.getElementById('skills-tools');

    if (data.skills?.languages) {
        data.skills.languages.forEach(skill => {
            languagesContainer.innerHTML += `<span class="skill-tag">${skill}</span>`;
        });
    }

    if (data.skills?.frameworks) {
        data.skills.frameworks.forEach(skill => {
            frameworksContainer.innerHTML += `<span class="skill-tag">${skill}</span>`;
        });
    }

    if (data.skills?.tools) {
        data.skills.tools.forEach(skill => {
            toolsContainer.innerHTML += `<span class="skill-tag">${skill}</span>`;
        });
    }
}

function renderProjects(data) {
    const projectsContainer = document.getElementById('projects-list');

    if (!data.projects || data.projects.length === 0) {
        projectsContainer.innerHTML = '<p class="text-secondary">暂无项目展示</p>';
        return;
    }

    data.projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';

        const techTags = project.tech
            ? project.tech.map(tech => `<span>${tech}</span>`).join('')
            : '';

        const linksHtml = [];
        if (project.demo) {
            linksHtml.push(`<a href="${project.demo}" class="project-link demo" target="_blank">在线演示</a>`);
        }
        if (project.github) {
            linksHtml.push(`<a href="${project.github}" class="project-link github" target="_blank">源码</a>`);
        }

        card.innerHTML = `
            <img src="${project.image || ''}" alt="${project.title}" class="project-image">
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">${techTags}</div>
                <div class="project-links">${linksHtml.join('')}</div>
            </div>
        `;

        projectsContainer.appendChild(card);
    });
}

function renderEducation(data) {
    const educationContainer = document.getElementById('education-list');

    if (!data.education || data.education.length === 0) {
        educationContainer.innerHTML = '<p class="text-secondary">暂无教育经历</p>';
        return;
    }

    data.education.forEach(edu => {
        const item = document.createElement('div');
        item.className = 'education-item';

        item.innerHTML = `
            <div class="education-header">
                <div>
                    <h3 class="education-school">${edu.school}</h3>
                    <p class="education-major">${edu.major} · ${edu.degree}</p>
                </div>
                <span class="education-period">${edu.period}</span>
            </div>
            ${edu.gpa ? `<p class="education-details">GPA: ${edu.gpa}</p>` : ''}
        `;

        educationContainer.appendChild(item);
    });
}

function renderExperience(data) {
    const experienceContainer = document.getElementById('experience-list');

    if (!data.experience || data.experience.length === 0) {
        experienceContainer.innerHTML = '<p class="text-secondary">暂无工作经历</p>';
        return;
    }

    data.experience.forEach(exp => {
        const item = document.createElement('div');
        item.className = 'experience-item';

        item.innerHTML = `
            <div class="experience-header">
                <div>
                    <h3 class="experience-company">${exp.company}</h3>
                    <p class="experience-position">${exp.position}</p>
                </div>
                <span class="experience-period">${exp.period}</span>
            </div>
            <p class="experience-description">${exp.description}</p>
        `;

        experienceContainer.appendChild(item);
    });
}

function renderContact(data) {
    const emailEl = document.getElementById('contact-email');
    emailEl.href = `mailto:${data.email}`;
    emailEl.textContent = data.email;

    document.getElementById('contact-phone').textContent = data.phone || '暂无';
    document.getElementById('contact-location').textContent = data.location || '暂无';

    const socialContainer = document.getElementById('contact-social');
    if (data.social) {
        if (data.social.github) {
            socialContainer.innerHTML += `<a href="${data.social.github}" class="social-link" target="_blank">GitHub</a>`;
        }
        if (data.social.linkedin) {
            socialContainer.innerHTML += `<a href="${data.social.linkedin}" class="social-link" target="_blank">LinkedIn</a>`;
        }
    }
}

function renderFooter(data) {
    document.getElementById('footer-year').textContent = new Date().getFullYear();
    document.getElementById('footer-name').textContent = data.name;
}

function renderError() {
    document.querySelector('.hero-info .name').textContent = '加载失败';
    document.querySelector('.hero-info .bio').textContent = '无法加载简历数据，请检查 data/resume.json 文件是否存在。';
}

// ===== Navigation Toggle =====
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}
