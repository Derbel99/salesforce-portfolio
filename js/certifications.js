// Certifications loading and display

const certificationsData = [
    {
        id: 'cert-1',
        name: 'Salesforce Administrator',
        organization: 'Salesforce',
        date: '2020-05',
        credentialId: 'SF-2020-ADMIN-12345',
        verifyUrl: 'https://trailhead.salesforce.com',
        description: 'Comprehensive knowledge of Salesforce platform administration, configuration, and best practices',
        icon: '📋',
        isActive: true,
        renewalDate: '2025-05'
    },
    {
        id: 'cert-2',
        name: 'Salesforce Platform Developer I',
        organization: 'Salesforce',
        date: '2021-08',
        credentialId: 'SF-2021-PDI-67890',
        verifyUrl: 'https://trailhead.salesforce.com',
        description: 'Advanced Apex development, REST APIs, Lightning Web Components, and Salesforce customization',
        icon: '💻',
        isActive: true,
        renewalDate: '2024-08'
    },
    {
        id: 'cert-3',
        name: 'Salesforce Lightning Web Components',
        organization: 'Salesforce',
        date: '2023-03',
        credentialId: 'SF-2023-LWC-11111',
        verifyUrl: 'https://trailhead.salesforce.com',
        description: 'Specialization in Lightning Web Components development, modern JavaScript, and component architecture',
        icon: '⚡',
        isActive: true,
        renewalDate: '2026-03'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    loadCertifications();
});

function loadCertifications() {
    const container = document.getElementById('certifications-container');

    if (!container) return;

    // Clear container
    container.innerHTML = '';

    // Render certifications
    certificationsData.forEach((cert, index) => {
        const certCard = createCertificationCard(cert, index);
        container.appendChild(certCard);
    });

    // Trigger animations
    container.querySelectorAll('[class*="animate-"]').forEach((el, idx) => {
        el.style.animationDelay = `${idx * 100}ms`;
    });
}

function createCertificationCard(cert, index) {
    const card = document.createElement('div');
    card.className = `card animate-fade-in animation-delay-${(index * 100)}`;

    const dateObj = new Date(cert.date);
    const formattedDate = dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });

    // Determine badge color based on certification
    let badgeColor = 'from-primary-500 to-primary-600';
    if (cert.name.includes('Platform Developer')) {
        badgeColor = 'from-accent-500 to-accent-600';
    } else if (cert.name.includes('Lightning')) {
        badgeColor = 'from-yellow-500 to-yellow-600';
    }

    card.innerHTML = `
        <div class="flex items-start mb-6">
            <div class="w-20 h-20 bg-gradient-to-br ${badgeColor} rounded-lg flex items-center justify-center text-white text-4xl flex-shrink-0 mr-4">
                ${cert.icon}
            </div>
            <div class="flex-grow">
                <h3 class="text-xl font-bold text-neutral-900 dark:text-white">${cert.name}</h3>
                <p class="text-sm text-neutral-600 dark:text-neutral-400">${cert.organization}</p>
            </div>
            ${cert.isActive ? '<span class="px-3 py-1 bg-success/20 text-success text-xs font-semibold rounded-full flex-shrink-0">Active</span>' : '<span class="px-3 py-1 bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 text-xs font-semibold rounded-full flex-shrink-0">Expired</span>'}
        </div>

        <p class="text-neutral-600 dark:text-neutral-400 mb-4">
            ${cert.description}
        </p>

        <div class="bg-neutral-50 dark:bg-neutral-700 rounded-lg p-4 mb-4">
            <div class="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <p class="text-neutral-600 dark:text-neutral-400 text-xs uppercase tracking-wide">Earned</p>
                    <p class="font-semibold text-neutral-900 dark:text-white">${formattedDate}</p>
                </div>
                <div>
                    <p class="text-neutral-600 dark:text-neutral-400 text-xs uppercase tracking-wide">Credential ID</p>
                    <p class="font-mono text-xs text-neutral-900 dark:text-white">${cert.credentialId}</p>
                </div>
            </div>
        </div>

        <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary w-full text-center text-sm">
            Verify Credential
        </a>
    `;

    return card;
}

// Add animation for cards when they come into view
function setupCertificationObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
    });
}

// Call observer setup when certifications are loaded
if (document.getElementById('certifications-container')) {
    setupCertificationObserver();
}
