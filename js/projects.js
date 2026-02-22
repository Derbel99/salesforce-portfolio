// Projects dynamicloading and filtering

const projectsData = [
    {
        id: 'project-1',
        title: 'Custom LWC Component Library',
        description: 'Built a comprehensive library of 15+ reusable Lightning Web Components with complete documentation and example implementations. Components include data tables, custom modals, file uploaders, and form validators.',
        categories: ['lwc', 'javascript'],
        technologies: ['LWC', 'JavaScript', 'CSS3', 'Apex'],
        icon: '⚡',
        image: 'placeholder',
        metrics: {
            users_impacted: 500,
            performance_gain: '35%',
            time_saved: '120 hours'
        },
        github: 'https://github.com',
        demo: 'https://example.com',
        description_long: 'Architected and implemented a comprehensive Lightning Web Components library serving 500+ users across the organization. The library includes 15+ reusable components with full test coverage and comprehensive documentation.'
    },
    {
        id: 'project-2',
        title: 'Salesforce Automation Workflows',
        description: 'Designed and implemented automated workflows using Flows and Process Builder that eliminated manual data entry and saved 200+ hours annually. Automated order processing, invoice generation, and customer notifications.',
        categories: ['automation', 'apex'],
        technologies: ['Flow', 'Process Builder', 'Apex Triggers', 'REST APIs'],
        icon: '🔄',
        image: 'placeholder',
        metrics: {
            hours_saved: 200,
            error_reduction: '95%',
            uptime: '99.9%'
        },
        github: 'https://github.com',
        demo: 'https://example.com',
        description_long: 'Created sophisticated automation workflows to streamline business processes. Implemented order-to-cash automation, invoice generation, and customer notification systems.'
    },
    {
        id: 'project-3',
        title: 'REST API Integration Suite',
        description: 'Developed RESTful APIs connecting Salesforce with external ERP, accounting, and CRM systems. Implemented secure OAuth authentication, error handling, and comprehensive logging for production reliability.',
        categories: ['integration', 'apex'],
        technologies: ['REST API', 'Apex', 'OAuth 2.0', 'JSON'],
        icon: '🔗',
        image: 'placeholder',
        metrics: {
            systems_integrated: 8,
            api_calls_daily: 50000,
            success_rate: '99.95%'
        },
        github: 'https://github.com',
        demo: 'https://example.com',
        description_long: 'Built a comprehensive API integration suite connecting Salesforce with 8+ external systems. Implemented secure authentication, comprehensive error handling, and monitoring.'
    },
    {
        id: 'project-4',
        title: 'Advanced SOQL Query Optimizer',
        description: 'Optimized Salesforce infrastructure by analyzing and refactoring complex SOQL queries, reducing database calls by 70% and improving page load times. Created query performance monitoring dashboard.',
        categories: ['apex'],
        technologies: ['Apex', 'SOQL', 'Database Optimization', 'Visualforce'],
        icon: '📊',
        image: 'placeholder',
        metrics: {
            query_reduction: '70%',
            page_load_improvement: '3.2s',
            cost_savings: '40%'
        },
        github: 'https://github.com',
        demo: 'https://example.com',
        description_long: 'Conducted comprehensive performance audit and optimized database queries across the entire Salesforce instance. Implemented caching strategies and batch processing.'
    },
    {
        id: 'project-5',
        title: 'Custom Apex Testing Framework',
        description: 'Developed comprehensive Apex testing framework with 1000+ unit tests achieving 95%+ code coverage. Implemented automated testing pipeline with CI/CD integration for continuous quality assurance.',
        categories: ['apex'],
        technologies: ['Apex', 'Jest', 'CI/CD', 'GitHub Actions'],
        icon: '🧪',
        image: 'placeholder',
        metrics: {
            tests_created: 1000,
            code_coverage: '95%',
            bugs_prevented: '150+'
        },
        github: 'https://github.com',
        demo: 'https://example.com',
        description_long: 'Built comprehensive testing framework with automated CI/CD pipeline to ensure code quality. Tests cover all critical business logic and edge cases.'
    },
    {
        id: 'project-6',
        title: 'Lightning Web Components E-commerce',
        description: 'Built complete e-commerce storefront using LWC with product catalog, shopping cart, checkout, and order management. Integrated with Salesforce Commerce Cloud and CPQ for seamless customer experience.',
        categories: ['lwc', 'integration'],
        technologies: ['LWC', 'Commerce Cloud', 'CPQ', 'REST APIs'],
        icon: '🛍️',
        image: 'placeholder',
        metrics: {
            transactions_processed: 10000,
            conversion_rate: '3.2%',
            average_order_value: '$250'
        },
        github: 'https://github.com',
        demo: 'https://example.com',
        description_long: 'Developed a full-featured e-commerce platform built with Lightning Web Components integrated with Salesforce Commerce Cloud.'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // Load and display projects
    loadProjects();

    // Set up filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-primary-500', 'text-white');
                btn.classList.add('bg-neutral-100', 'dark:bg-neutral-800', 'text-neutral-800', 'dark:text-neutral-100');
            });

            button.classList.remove('bg-neutral-100', 'dark:bg-neutral-800', 'text-neutral-800', 'dark:text-neutral-100');
            button.classList.add('bg-primary-500', 'text-white');

            // Filter projects
            filterProjects(button.dataset.filter);
        });
    });
});

function loadProjects(filter = 'all') {
    const container = document.getElementById('projects-container');
    const noProjects = document.getElementById('no-projects');

    if (!container) return;

    // Filter projects
    const filteredProjects = filter === 'all'
        ? projectsData
        : projectsData.filter(project => project.categories.includes(filter));

    // Clear container
    container.innerHTML = '';

    if (filteredProjects.length === 0) {
        if (noProjects) {
            noProjects.classList.remove('hidden');
        }
        return;
    }

    if (noProjects) {
        noProjects.classList.add('hidden');
    }

    // Render projects
    filteredProjects.forEach((project, index) => {
        const projectCard = createProjectCard(project, index);
        container.appendChild(projectCard);
    });

    // Trigger animations
    container.querySelectorAll('[class*="animate-"]').forEach((el, idx) => {
        el.style.animationDelay = `${idx * 100}ms`;
    });
}

function createProjectCard(project, index) {
    const card = document.createElement('div');
    card.className = `card animate-slide-up animation-delay-${(index % 3) * 100}`;

    const metricsHtml = Object.entries(project.metrics)
        .map(([key, value]) => `<div><span class="text-accent-500 font-bold">${value}</span> <span class="text-sm text-neutral-600 dark:text-neutral-400">${formatMetricName(key)}</span></div>`)
        .join('');

    card.innerHTML = `
        <div class="w-full h-48 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg mb-4 flex items-center justify-center text-white text-5xl">
            ${project.icon}
        </div>
        <h3 class="text-xl font-bold mb-3">${project.title}</h3>
        <p class="text-neutral-600 dark:text-neutral-400 mb-4">
            ${project.description}
        </p>
        <div class="flex flex-wrap gap-2 mb-4">
            ${project.technologies.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
        </div>
        <div class="grid grid-cols-2 gap-3 mb-6 text-sm">
            ${metricsHtml}
        </div>
        <div class="flex gap-3">
            <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="flex-1 btn-secondary text-center text-sm">GitHub</a>
            <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="flex-1 btn-primary text-center text-sm">View Details</a>
        </div>
    `;

    return card;
}

function filterProjects(filter) {
    loadProjects(filter);
}

function formatMetricName(metricKey) {
    return metricKey
        .replace(/_/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}
