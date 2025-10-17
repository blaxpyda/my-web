import { loadTemplate } from '../utils/templateLoader';

const projects = [
    {
        title: 'E-Commerce Platform',
        description: 'A full-featured online shopping platform with cart management, payment integration, and admin dashboard.',
        tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        github: '#',
        demo: '#',
        icon: '🛍️'
    },
    {
        title: 'Task Management App',
        description: 'Collaborative project management tool with real-time updates, team collaboration, and progress tracking.',
        tech: ['Vue.js', 'Firebase', 'Tailwind CSS'],
        github: '#',
        demo: '#',
        icon: '✓'
    },
    {
        title: 'Portfolio Website',
        description: 'Modern portfolio website with smooth animations, dark mode support, and responsive design.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Vite'],
        github: '#',
        demo: '#',
        icon: '💼'
    },
    {
        title: 'Weather Dashboard',
        description: 'Real-time weather application with location search, forecast data, and interactive maps.',
        tech: ['React', 'API Integration', 'Charts.js'],
        github: '#',
        demo: '#',
        icon: '🌤️'
    },
    {
        title: 'Blog Platform',
        description: 'Content management system with markdown support, comments, and user authentication.',
        tech: ['Next.js', 'PostgreSQL', 'Prisma'],
        github: '#',
        demo: '#',
        icon: '📝'
    },
    {
        title: 'Fitness Tracker',
        description: 'Personal fitness application to track workouts, nutrition, and progress over time.',
        tech: ['React Native', 'Node.js', 'MongoDB'],
        github: '#',
        demo: '#',
        icon: '💪'
    }
];

// Function to generate a single project card HTML
function generateProjectCard(project) {
    const techTags = project.tech.map(tech => 
        `<span class="inline-block px-3 py-1 text-xs font-medium bg-white/20 rounded-full text-green-200 border border-white/20 mr-2 mb-2 transition-all duration-300 hover:bg-green-500/30 hover:scale-105">
            ${tech}
         </span>`
    ).join('');

    return `
        <div class="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-green-400/30 transition-all duration-500 hover:shadow-xl hover:shadow-green-500/10 group">
            <!-- Project Icon Header -->
            <div class="bg-gradient-to-r from-green-500/10 to-blue-500/10 p-6 text-center">
                <div class="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    ${project.icon}
                </div>
                <h3 class="text-2xl font-bold text-green-300 group-hover:text-green-200 transition-colors duration-300">
                    ${project.title}
                </h3>
            </div>
            
            <!-- Project Content -->
            <div class="p-6">
                <p class="text-gray-300 mb-6 leading-relaxed">
                    ${project.description}
                </p>
                
                <!-- Tech Tags -->
                <div class="flex flex-wrap mb-6">
                    ${techTags}
                </div>
                
                <!-- Project Links -->
                <div class="flex space-x-4">
                    <a href="${project.github}" class="flex-1 text-center py-2 px-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium rounded-lg hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-900" target="_blank" rel="noopener noreferrer">
                        GitHub
                    </a>
                    <a href="${project.demo}" class="flex-1 text-center py-2 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900" target="_blank" rel="noopener noreferrer">
                        Live Demo
                    </a>
                </div>
            </div>
        </div>
    `;
}

// Function to generate all projects HTML
function generateProjectsHTML() {
    return projects.map(project => generateProjectCard(project)).join('');
}

// Main render function
export async function renderProjects() {
    try {
        // Load the projects template
        const template = await loadTemplate('projects');
        
        // Generate the projects HTML
        const projectsHTML = generateProjectsHTML();
        
        // Replace the placeholder in the template with the generated projects HTML
        const renderHTML = template.replace('${projectsHTML}', projectsHTML);
        
        // Inject the rendered HTML into the DOM
        const container = document.getElementById('projects-container');
        if (container) {
            container.innerHTML = renderHTML;
        } else {
            console.error('Container element not found');
        }
        
        return renderHTML;
    } catch (error) {
        console.error('Error rendering projects:', error);
        return '';
    }
}