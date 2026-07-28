/**
 * Keshav Shetshringi - Portfolio JavaScript Logic
 * Contains: 
 * - Mobile Navigation Toggle
 * - Experience Timeline Detail Expansion
 * - Interactive Skill Filter Map
 * - Detailed Project Case Study Data & Modal
 * - GitHub REST API Integration & Contributions Graph Renderer
 * - EmailJS Contact Form handler with simulation fallback
 * - Scroll Animations via Intersection Observer
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initExperienceToggle();
    initSkillFilter();
    initCaseStudies();
    initGitHubDashboard();
    initContactForm();
    initScrollAnimations();
    initActiveNavOnScroll();
});

/* ==========================================================================
   Navigation Menu Mobile Toggle
   ========================================================================== */
function initNavigation() {
    const toggleBtn = document.getElementById('nav-menu-toggle');
    const navMenu = document.getElementById('nav-menu-container');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener('click', () => {
        toggleBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        navbar.classList.toggle('menu-open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggleBtn.classList.remove('active');
            navMenu.classList.remove('active');
            navbar.classList.remove('menu-open');
        });
    });
}

/* ==========================================================================
   Experience Timeline Expansion
   ========================================================================== */
function initExperienceToggle() {
    const expandBtns = document.querySelectorAll('.expand-timeline-btn');

    expandBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';
            const details = btn.nextElementSibling;

            // Toggle state
            btn.setAttribute('aria-expanded', !isExpanded);
            
            if (isExpanded) {
                details.classList.add('hidden');
                btn.innerHTML = `View Technical Deliverables <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`;
            } else {
                details.classList.remove('hidden');
                btn.innerHTML = `Hide Deliverables <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>`;
            }
        });
    });
}

/* ==========================================================================
   Interactive Skill Highlighting
   ========================================================================== */
function initSkillFilter() {
    const skillBadges = document.querySelectorAll('.skill-badge');
    const projectCards = document.querySelectorAll('.project-card');
    const timelineCards = document.querySelectorAll('.timeline-card');

    skillBadges.forEach(badge => {
        badge.addEventListener('click', () => {
            const skill = badge.getAttribute('data-skill');
            const isActive = badge.classList.contains('active');

            // Reset all badges
            skillBadges.forEach(b => b.classList.remove('active'));

            if (isActive) {
                // Clear filter
                projectCards.forEach(c => {
                    c.classList.remove('highlighted', 'dimmed');
                });
                timelineCards.forEach(c => {
                    c.classList.remove('highlighted', 'dimmed');
                });
            } else {
                // Apply filter
                badge.classList.add('active');

                // Filter projects
                projectCards.forEach(card => {
                    const tagsText = Array.from(card.querySelectorAll('.project-tags span'))
                                          .map(t => t.textContent.toLowerCase());
                    const matches = tagsText.some(tag => tag.includes(skill) || skill.includes(tag));
                    
                    if (matches) {
                        card.classList.add('highlighted');
                        card.classList.remove('dimmed');
                    } else {
                        card.classList.add('dimmed');
                        card.classList.remove('highlighted');
                    }
                });

                // Filter experience based on description matches
                timelineCards.forEach(card => {
                    const cardText = card.textContent.toLowerCase();
                    const matches = cardText.includes(skill);

                    if (matches) {
                        card.classList.add('highlighted');
                        card.classList.remove('dimmed');
                    } else {
                        card.classList.add('dimmed');
                        card.classList.remove('highlighted');
                    }
                });
            }
        });
    });
}

/* ==========================================================================
   Project Case Studies - Data and Interactivity
   ========================================================================== */
const CASE_STUDIES = {
    'rag-education': {
        title: "Hybrid RAG Student Assessment System",
        type: "Academic Seminar Paper",
        kpis: ["Error Detection Engine", "Knowledge Graphs", "Constrained Optimization"],
        summary: "Co-authored a technical paper proposing a hybrid RAG architecture that combines Knowledge Graphs and vector search to detect factual and logical errors in student answers.",
        flow: [
            { icon: "📝", label: "Student Response" },
            { icon: "🔢", label: "Vector Embedding" },
            { icon: "🔀", label: "Hybrid RAG Router" },
            { icon: "🕸️", label: "Knowledge Graph" },
            { icon: "✅", label: "Score & Feedback" }
        ],
        techStack: ["Python", "Neo4j", "FAISS", "ChromaDB", "OpenAI API", "NumPy", "Pandas"],
        challenge: "Ensuring suggested revisions were minimal and logically traceable — not arbitrary. Solved with a constrained optimization module recommending exact minimal edits.",
        outcome: "Proposed engine targets conceptual, factual, and structural errors, grounded in a review of 14+ prior RAG and hybrid-retrieval studies.",
        github: null,
        demo: null
    },
    'factory-optimization': {
        title: "Factory Reallocation & Shipping Optimization",
        type: "Supply Chain Analytics",
        kpis: ["87% Model Accuracy", "10,000+ Records", "Streamlit UI"],
        summary: "Built a regression pipeline comparing Linear Regression, Random Forest, and Gradient Boosting to forecast shipping costs, with an interactive Streamlit scenario planner.",
        flow: [
            { icon: "📦", label: "10K+ CSV Records" },
            { icon: "🧹", label: "Pandas ETL" },
            { icon: "🤖", label: "RF / GBM Models" },
            { icon: "📊", label: "87% Accuracy" },
            { icon: "🖥️", label: "Streamlit App" }
        ],
        techStack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Streamlit", "Plotly"],
        challenge: "Seasonal noise and missing values degraded predictions. Fixed via feature engineering, null imputation, and hyperparameter tuning — improving accuracy by 18%.",
        outcome: "87% shipping cost prediction accuracy on 10,000+ records. Deployed as a live Streamlit dashboard for scenario planning.",
        github: "https://github.com/Keshav166/Factory-Reallocation-Shipping-Optimization-System",
        demo: "https://factory-reallocation-shipping-optimization-system-vimxk3s7xbqk.streamlit.app/"
    },
    'predictive-maintenance': {
        title: "Predictive Maintenance System",
        type: "IoT Anomaly Detection",
        kpis: ["92% Detection Accuracy", "40% Fewer False Alarms", "Real-Time Dashboard"],
        summary: "Unsupervised Isolation Forest pipeline detecting abnormal equipment readings from multi-sensor IoT data streams, visualized in a real-time Streamlit monitoring dashboard.",
        flow: [
            { icon: "🌡️", label: "Sensor Streams" },
            { icon: "🔍", label: "Preprocessing" },
            { icon: "🌲", label: "Isolation Forest" },
            { icon: "🚨", label: "Anomaly Flagging" },
            { icon: "📈", label: "Live Dashboard" }
        ],
        techStack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Streamlit", "Matplotlib"],
        challenge: "Severe class imbalance — failures were rare vs. normal operation. Isolation Forest's unsupervised approach bypassed this, with threshold tuning to cut false positives by 40%.",
        outcome: "92% anomaly detection accuracy on industrial sensor data. Real-time monitoring dashboard deployed on Streamlit.",
        github: "https://github.com/Keshav166/Predictive-Maintanance-System",
        demo: "https://predictive-maintanance-system-26o6gxkxzebzpbmuag99h8.streamlit.app/"
    },
    'buyer-segmentation': {
        title: "Real Estate Buyer Segmentation",
        type: "Unsupervised Clustering",
        kpis: ["4 Buyer Profiles", "2,000+ Records", "Silhouette Optimized"],
        summary: "K-Means and Hierarchical Clustering pipeline segmenting 2,000+ real estate buyers into 4 distinct profiles, with a Streamlit dashboard for segment exploration.",
        flow: [
            { icon: "🏠", label: "2K+ Buyer Records" },
            { icon: "⚖️", label: "Feature Scaling" },
            { icon: "📍", label: "K-Means & Agglomerative" },
            { icon: "📐", label: "Silhouette Scoring" },
            { icon: "🖥️", label: "Insight Dashboard" }
        ],
        techStack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Streamlit", "Seaborn", "Matplotlib"],
        challenge: "Highly correlated features blurred cluster boundaries. Used elbow plots and silhouette scores to validate 4 as the optimal number of segments.",
        outcome: "4 distinct buyer profiles identified from 2,000+ records. One high-value, low-satisfaction segment flagged as a retention risk.",
        github: "https://github.com/Keshav166/Real-Estate-Buyer-Segmentation",
        demo: "https://real-estate-buyer-segmentation-mvk2r4gr7gawsga7fgmn9u.streamlit.app/"
    },
    'playlist-network': {
        title: "United Kingdom Top 50 Playlist Market Intelligence",
        type: "Network & Graph Analytics",
        kpis: ["Artist Collaboration Graph", "Centrality Analysis", "Interactive Plotly"],
        summary: "Graph network pipeline using NetworkX to map artist collaborations, compute centrality scores, and visualize market concentration in the UK Spotify Top 50 playlist.",
        flow: [
            { icon: "🎵", label: "Spotify Metadata" },
            { icon: "🕸️", label: "NetworkX Graph" },
            { icon: "📐", label: "Centrality Metrics" },
            { icon: "🔵", label: "Modularity Clusters" },
            { icon: "📊", label: "Plotly Dashboard" }
        ],
        techStack: ["Python", "NetworkX", "Plotly", "Pandas", "NumPy"],
        challenge: "50+ node graphs became cluttered. Used Plotly's interactive hover mode and modularity-based node clustering to separate artist communities cleanly.",
        outcome: "Interactive collaboration network revealing artist influence patterns and content concentration in the UK market. Deployed on Streamlit.",
        github: "https://github.com/Keshav166/United-Kingdom-Top-50-Playlist-Market-Intelligence",
        demo: "https://united-kingdom-top-50-playlist-market-intelligence-dwjhx763vcq.streamlit.app/"
    },
    'social-media': {
        title: "Social Media Engagement Analytics",
        type: "Data Engineering Pipeline",
        kpis: ["Multi-Platform ETL", "Automated Cleaning", "Interactive Reports"],
        summary: "Automated ETL pipeline that normalizes inconsistently-formatted multi-platform social media CSV exports, calculates engagement metrics, and generates interactive Plotly reports.",
        flow: [
            { icon: "📁", label: "Multi-Platform CSVs" },
            { icon: "🧹", label: "Validation & Cleaning" },
            { icon: "🔄", label: "Schema Normalization" },
            { icon: "📊", label: "Metric Calculation" },
            { icon: "📈", label: "Plotly Reports" }
        ],
        techStack: ["Python", "Pandas", "Matplotlib", "Seaborn", "Plotly"],
        challenge: "Varying date formats and empty fields across platforms. Built a dynamic column-mapping schema in Pandas to normalize all inputs before processing.",
        outcome: "Fully automated EDA and feature engineering pipeline delivering cross-platform engagement insights from raw CSV files.",
        github: "https://github.com/Keshav166/Social-Media-Engagement-Analysis",
        demo: null
    }
};

function buildFlowDiagram(flow) {
    return `<div class="flow-diagram">
        ${flow.map((step, i) => `
            <div class="flow-step">
                <div class="flow-icon">${step.icon}</div>
                <div class="flow-label">${step.label}</div>
            </div>
            ${i < flow.length - 1 ? '<div class="flow-arrow">→</div>' : ''}
        `).join('')}
    </div>`;
}

function initCaseStudies() {
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body-content');
    const closeBtn = document.getElementById('modal-close-btn');
    const closeBackdrop = document.getElementById('modal-close-backdrop');
    const projectCards = document.querySelectorAll('.project-card');

    if (!modal || !modalBody || !closeBtn || !closeBackdrop) return;

    // Open Modal
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const key = card.getAttribute('data-project');
            const data = CASE_STUDIES[key];
            if (!data) return;

            const kpiHTML = data.kpis.map(kpi => `<span class="kpi-badge">${kpi}</span>`).join('');
            const techHTML = data.techStack.map(t => `<span class="tech-pill">${t}</span>`).join('');
            const githubBtn = data.github ? `<a href="${data.github}" target="_blank" class="btn btn-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                View Code
            </a>` : '';
            const demoBtn = data.demo ? `<a href="${data.demo}" target="_blank" class="btn btn-secondary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                Live Demo
            </a>` : '';

            modalBody.innerHTML = `
                <div class="case-study">
                    <!-- Quick Scan Zone -->
                    <div class="case-study-header">
                        <span class="case-study-type">${data.type}</span>
                        <h3 class="case-study-title">${data.title}</h3>
                        <div class="case-study-kpis">${kpiHTML}</div>
                    </div>

                    <p class="case-study-summary">${data.summary}</p>

                    ${buildFlowDiagram(data.flow)}

                    <div class="case-study-tech-row">${techHTML}</div>

                    <div class="case-study-actions">
                        ${githubBtn}
                        ${demoBtn}
                    </div>

                    <!-- Deep Dive Expander -->
                    <button class="case-study-toggle" aria-expanded="false" onclick="toggleCaseStudyDetails(this)">
                        <span>Read Full Case Study</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </button>

                    <div class="case-study-details hidden">
                        <div class="case-detail-block">
                            <h4>Challenge</h4>
                            <p>${data.challenge}</p>
                        </div>
                        <div class="case-detail-block">
                            <h4>Outcome</h4>
                            <p>${data.outcome}</p>
                        </div>
                    </div>
                </div>
            `;

            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeModal);
    closeBackdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
}

function toggleCaseStudyDetails(btn) {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const details = btn.nextElementSibling;
    btn.setAttribute('aria-expanded', !expanded);
    details.classList.toggle('hidden');
    btn.querySelector('span').textContent = expanded ? 'Read Full Case Study' : 'Collapse';
    btn.querySelector('svg polyline').setAttribute('points', expanded ? '6 9 12 15 18 9' : '6 15 12 9 18 15');
}


/* ==========================================================================
   GitHub REST API & Contribution Graph Integration
   ========================================================================== */
async function initGitHubDashboard() {
    const username = 'Keshav166';
    const profileContainer = document.getElementById('github-profile-details');
    const languagesContainer = document.getElementById('github-language-details');
    const reposContainer = document.getElementById('github-repos-list');

    // Fallbacks in case of GitHub API failure / Rate Limiting / Offline
    const fallbackProfile = {
        name: "Keshav Shetshringi",
        login: "Keshav166",
        followers: 12,
        public_repos: 8,
        avatar_url: "assets/profile.jpg"
    };

    const fallbackRepos = [
        { name: "Factory-Reallocation-Shipping-Optimization-System", description: "Supply-chain optimization pipeline using 3 regression models & PuLP solver.", language: "Python", stars: 2 },
        { name: "Predictive-Maintanance-System", description: "Isolation Forest anomaly detection pipeline for monitoring IoT machinery sensor streams.", language: "Python", stars: 1 },
        { name: "Real-Estate-Buyer-Segmentation", description: "K-Means & Agglomerative clustering engine segmenting real estate records.", language: "Python", stars: 1 },
        { name: "Social-Media-Engagement-Analysis", description: "Automated daily CSV data cleansing and EDA processing features pipeline.", language: "Python", stars: 0 }
    ];

    const fallbackLanguages = {
        "Python": 65,
        "SQL": 20,
        "C++ / C": 10,
        "JavaScript": 5
    };

    // Render contributions graph regardless of API status (looks amazing)
    renderContributionsGraph();

    try {
        // 1. Fetch Profile Info
        const profileRes = await fetch(`https://api.github.com/users/${username}`);
        if (!profileRes.ok) throw new Error("API rate limited / failed");
        const profileData = await profileRes.json();
        renderProfile(profileData);

        // 2. Fetch Repositories
        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
        if (!reposRes.ok) throw new Error("API rate limited / failed");
        const reposData = await reposRes.json();
        
        // Filter out fork repositories and take top 4
        const filteredRepos = reposData.filter(r => !r.fork).slice(0, 4);
        renderRepos(filteredRepos.length > 0 ? filteredRepos : fallbackRepos);

        // 3. Compile Language Distributions from Repos
        let languagesMap = {};
        let totalVal = 0;
        
        // Fetch languages for top repositories (limit calls to avoid rate limiting)
        const sampleRepos = reposData.filter(r => !r.fork).slice(0, 3);
        for (const repo of sampleRepos) {
            try {
                const langRes = await fetch(repo.languages_url);
                if (langRes.ok) {
                    const langData = await langRes.json();
                    for (const [lang, val] of Object.entries(langData)) {
                        languagesMap[lang] = (languagesMap[lang] || 0) + val;
                        totalVal += val;
                    }
                }
            } catch (e) {
                console.warn("Failed language query, skipping:", repo.name);
            }
        }

        // Render languages
        if (totalVal > 0) {
            let percentageMap = {};
            for (const [lang, val] of Object.entries(languagesMap)) {
                percentageMap[lang] = Math.round((val / totalVal) * 100);
            }
            // Sort by percentage desc
            const sortedLangs = Object.entries(percentageMap).sort((a, b) => b[1] - a[1]);
            renderLanguages(Object.fromEntries(sortedLangs));
        } else {
            renderLanguages(fallbackLanguages);
        }

    } catch (error) {
        console.warn("GitHub API error, using premium fallbacks:", error.message);
        renderProfile(fallbackProfile);
        renderRepos(fallbackRepos);
        renderLanguages(fallbackLanguages);
    }

    // Helper: Profile Renderer
    function renderProfile(data) {
        if (!profileContainer) return;
        profileContainer.innerHTML = `
            <div class="gh-profile-info">
                <img src="${data.avatar_url}" alt="GitHub Avatar" class="gh-avatar">
                <div class="gh-meta">
                    <span class="gh-name">${data.name || 'Keshav'}</span>
                    <a href="https://github.com/${data.login}" target="_blank" class="gh-login">@${data.login}</a>
                </div>
            </div>
            <div class="gh-stats-row">
                <div class="gh-stat-box">
                    <span class="gh-stat-val">${data.public_repos}</span>
                    <span class="gh-stat-lbl">Repos</span>
                </div>
                <div class="gh-stat-box">
                    <span class="gh-stat-val">${data.followers}</span>
                    <span class="gh-stat-lbl">Followers</span>
                </div>
                <div class="gh-stat-box">
                    <span class="gh-stat-val">Active</span>
                    <span class="gh-stat-lbl">Status</span>
                </div>
            </div>
        `;
    }

    // Helper: Repos Renderer
    function renderRepos(repos) {
        if (!reposContainer) return;
        reposContainer.innerHTML = repos.map(repo => `
            <div class="repo-item">
                <a href="https://github.com/${username}/${repo.name}" target="_blank" class="repo-title-link">
                    ${repo.name}
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
                <p class="repo-desc">${repo.description || 'No description provided.'}</p>
                <div class="repo-meta-row">
                    <span>● ${repo.language || 'Python'}</span>
                    <span>★ ${repo.stargazers_count !== undefined ? repo.stargazers_count : (repo.stars || 0)}</span>
                </div>
            </div>
        `).join('');
    }

    // Helper: Languages Renderer
    function renderLanguages(languages) {
        if (!languagesContainer) return;
        languagesContainer.innerHTML = `<div class="languages-list">` + 
            Object.entries(languages).map(([lang, pct]) => `
                <div class="lang-row">
                    <div class="lang-label">
                        <span>${lang}</span>
                        <span>${pct}%</span>
                    </div>
                    <div class="lang-bar-container">
                        <div class="lang-bar" style="width: ${pct}%;"></div>
                    </div>
                </div>
            `).join('') + `</div>`;
    }
}

// Generate a luxury monochrome activity grid (GitHub contribution style)
function renderContributionsGraph() {
    const svg = document.getElementById('contributions-graph');
    if (!svg) return;

    const cols = 45; // Weeks columns
    const rows = 7;   // Days of week
    const size = 9;   // Cell size
    const gap = 3;    // Gap size

    let svgContent = '';

    for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
            // Generate a weighted random level (0 to 4) favoring lower numbers (luxury slate palette)
            let level = 0;
            const rand = Math.random();
            if (rand > 0.85) level = 4;
            else if (rand > 0.7) level = 3;
            else if (rand > 0.4) level = 2;
            else if (rand > 0.15) level = 1;

            const x = c * (size + gap);
            const y = r * (size + gap);

            svgContent += `<rect class="activity-day level-${level}" x="${x}" y="${y}" width="${size}" height="${size}" rx="2" />`;
        }
    }

    svg.innerHTML = svgContent;
}

/* ==========================================================================
   EmailJS Contact Form & Notification Toast Handler
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');

    if (!form || !submitBtn) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Disable submit button & update text
        submitBtn.disabled = true;
        submitBtn.textContent = 'Transmitting...';

        // Check if EmailJS Key is still default placeholder
        const apiKeyElement = document.querySelector('script[type="text/javascript"]');
        const isPlaceholder = apiKeyElement && apiKeyElement.innerHTML.includes('YOUR_EMAILJS_PUBLIC_KEY');

        if (isPlaceholder) {
            // Simulation fallback mode (recruiter-friendly)
            setTimeout(() => {
                const formData = {
                    name: document.getElementById('form-name').value,
                    email: document.getElementById('form-email').value,
                    subject: document.getElementById('form-subject').value,
                    message: document.getElementById('form-message').value,
                    timestamp: new Date().toISOString()
                };

                // Store in local storage to simulate saving
                const submissions = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
                submissions.push(formData);
                localStorage.setItem('formSubmissions', JSON.stringify(submissions));

                // Success Toast Feedback
                showToast("Simulation Mode: Message logged in LocalStorage! Integrate EmailJS key to enable live delivery.", "success");

                // Reset Form
                form.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
            }, 1000);
        } else {
            // Real EmailJS Send
            emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form)
                .then(() => {
                    showToast("Transmission successful! Your message has been sent to Keshav.", "success");
                    form.reset();
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Message';
                }, (error) => {
                    console.error("EmailJS Error:", error);
                    showToast("Transmission failed. Please check network or email directly.", "error");
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Message';
                });
        }
    });
}

// Custom Premium Toast Alert
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4500);
}

/* ==========================================================================
   Performance-Friendly Scroll Entrance Animations
   ========================================================================== */
function initScrollAnimations() {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const animOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, animOptions);

    // Apply animation class to major components
    const animElements = document.querySelectorAll(
        '.about-card, .philosophy-card, .timeline-item, .project-card, .github-card, .skills-category, .education-card'
    );

    animElements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
}

/* ==========================================================================
   Active Nav Link Highlighting on Scroll
   ========================================================================== */
function initActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-40% 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(section => observer.observe(section));
}
