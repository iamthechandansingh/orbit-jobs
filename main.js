import { JOBS_DATA, PREP_DATA, COMPANY_RESOURCES, DSA_TOPICS } from './data.js';

function init() {
    renderJobs();
    renderPrep();
    renderCompanyGuides();
    renderDSA();
    lucide.createIcons();
}

function renderJobs() {
    const jobList = document.getElementById('job-list');
    jobList.innerHTML = JOBS_DATA.map(job => `
        <div class="glass-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                <div>
                    <h4 style="font-size: 1.25rem; margin-bottom: 0.25rem;">${job.title}</h4>
                    <p style="color: var(--accent-primary); font-size: 0.9rem; font-weight: 500;">${job.company}</p>
                </div>
                <span class="job-badge">${job.type}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 1rem; color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1rem;">
                <span style="display: flex; align-items: center; gap: 0.3rem;"><i data-lucide="map-pin" style="width: 14px;"></i> ${job.location}</span>
                <span style="display: flex; align-items: center; gap: 0.3rem;"><i data-lucide="wallet" style="width: 14px;"></i> ${job.salary}</span>
            </div>
            <div class="tag-list">
                ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <div style="margin-top: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
                <span style="color: var(--text-muted); font-size: 0.75rem;">${job.posted}</span>
                <button class="btn btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.8rem;">Apply Now</button>
            </div>
        </div>
    `).join('');
}

function renderPrep() {
    const techList = document.getElementById('tech-list');
    const aptitudeList = document.getElementById('aptitude-list');
    const hrList = document.getElementById('hr-list');

    const renderCategory = (data) => data.map(item => `
        <div class="glass-card">
            <h4 style="font-size: 1.2rem; margin-bottom: 1rem;">${item.title}</h4>
            <ul style="list-style: none; margin-bottom: 1.5rem;">
                ${item.topics.map(topic => `
                    <li style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.4rem;">
                        <i data-lucide="check-circle" style="width: 14px; color: var(--accent-primary)"></i> ${topic}
                    </li>
                `).join('')}
            </ul>
            <div class="prep-info">
                <span style="font-size: 0.8rem; color: var(--text-muted)">${item.count}+ Practice Problems</span>
                <button class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;">Learn More</button>
            </div>
        </div>
    `).join('');

    techList.innerHTML = renderCategory(PREP_DATA.technical);
    aptitudeList.innerHTML = renderCategory(PREP_DATA.aptitude);
    hrList.innerHTML = renderCategory(PREP_DATA.hr);
}

function renderCompanyGuides() {
    const companyList = document.getElementById('company-list');
    companyList.innerHTML = COMPANY_RESOURCES.map(company => `
        <div class="glass-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h4 style="font-size: 1.4rem;">${company.name}</h4>
                <span style="font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 4px; background: rgba(255,255,255,0.05)">${company.difficulty}</span>
            </div>
            <div style="margin-bottom: 1.5rem;">
                <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">Exam Pattern:</p>
                <p style="font-size: 0.95rem;">${company.pattern}</p>
            </div>
            <div style="margin-bottom: 1.5rem;">
                <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">Key Focus:</p>
                <div class="tag-list">
                    ${company.topics.map(t => `<span class="tag" style="background: rgba(139, 92, 246, 0.1); color: var(--accent-primary)">${t}</span>`).join('')}
                </div>
            </div>
            <div style="padding-top: 1rem; border-top: 1px solid var(--glass-border); font-size: 0.8rem; color: var(--text-muted);">
                Eligibility: ${company.eligibility}
            </div>
        </div>
    `).join('');
}

function renderDSA() {
    const dsaContainer = document.getElementById('dsa-container');
    dsaContainer.innerHTML = DSA_TOPICS.map(section => `
        <div class="dsa-section">
            <h3 style="margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.8rem;">
                <span style="width: 32px; height: 32px; background: var(--accent-primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1rem;">
                    ${section.category[0]}
                </span>
                ${section.category}
            </h3>
            ${section.topics.map(topic => `
                <div class="dsa-row">
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <input type="checkbox" ${topic.status === 'Done' ? 'checked' : ''} style="cursor: pointer;">
                        <span style="font-weight: 500;">${topic.name}</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 2rem;">
                        <span style="color: var(--text-muted); font-size: 0.85rem;">${topic.problems} Problems</span>
                        <span class="status-badge status-${topic.status.toLowerCase().replace(' ', '-')}">${topic.status}</span>
                        <i data-lucide="chevron-right" style="width: 18px; color: var(--text-muted); cursor: pointer;"></i>
                    </div>
                </div>
            `).join('')}
        </div>
    `).join('');
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
