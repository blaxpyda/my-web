import { loadTemplate } from '../utils/templateLoader';

const skills = [
    {
        category: 'Frontend Development',
        description: 'Building responsive and interactive user interfaces',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Javascript', 'TypeScript']
    },
    {
        category: 'Backend Development',
        description: 'Creating robust server-side applications',
        tags: ['Node.js', 'Golang', 'Python', 'PostgreSQL', 'REST APIs']
    },
    {
        category: 'Tools & Technologies',
        description: 'Modern development workflow and tools',
        tags: ['Git', 'Docker', 'Azure', 'Vite', 'Kubernetes', 'GCP']
    },
    {
        category: 'Design & UX',
        description: 'Creating beautiful and intuitive user experiences',
        tags: ['Figma', 'Responsive Design', 'Accessibility', 'UI/UX Principles']
    }
];

// Function to generate a single skill card HTML
function generateSkillCard(skill) {
    const tagElements = skill.tags.map(tag => 
        `<span class="inline-block px-3 py-1 text-xs font-medium bg-white/20 rounded-full text-indigo-200 border border-white/20 mr-2 mb-2 transition-all duration-300 hover:bg-indigo-500/30 hover:scale-105">
            ${tag}
         </span>`
    ).join('');

    return `
        <div class="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-indigo-400/30 transition-all duration-500 hover:shadow-xl hover:shadow-indigo-500/10 group">
            <div class="flex items-start justify-between mb-4">
                <h3 class="text-2xl font-bold text-indigo-300 group-hover:text-indigo-200 transition-colors duration-300">
                    ${skill.category}
                </h3>
                <div class="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:translate-x-2">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                </div>
            </div>
            <p class="text-gray-300 mb-6 leading-relaxed">
                ${skill.description}
            </p>
            <div class="flex flex-wrap">
                ${tagElements}
            </div>
        </div>
    `;
}

// Function to generate all skills HTML
function generateSkillsHTML() {
    return skills.map(skill => generateSkillCard(skill)).join('');
}

// Main render function
export async function renderSkills() {
    try {
        // Load the skills template
        const template = await loadTemplate('skills');
        
        // Generate the skills HTML
        const skillsHTML = generateSkillsHTML();
        
        // Replace the placeholder in the template with the generated skills HTML
        const renderHTML = template.replace('${skillsHTML}', skillsHTML);
        
        // Inject the rendered HTML into the DOM
        const container = document.getElementById('skills-container');
        if (container) {
            container.innerHTML = renderHTML;
        } else {
            console.error('Container element not found');
        }
        
        return renderHTML;
    } catch (error) {
        console.error('Error rendering skills:', error);
        return '';
    }
}