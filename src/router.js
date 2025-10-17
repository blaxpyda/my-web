import Navigo from 'navigo';
import { renderHome } from './pages/home.js';
import { renderProjects } from './pages/projects.js';
import { renderAbout } from './pages/about.js';
import { renderContact } from './pages/contact.js';
import { renderSkills } from './pages/skills.js';
import { renderNotFound } from './pages/notFound.js';
import { renderNavigation, setupNavigation } from './components/navigation.js';

class Router {
    constructor() {
        this.router = new Navigo('/');
        this.contentElement = null;
    }

    init() {
        // setup routes
        this.router
            .on('/', () => this.renderPage(renderHome))
            .on('/projects', () => this.renderPage(renderProjects))
            .on('/about', () => this.renderPage(renderAbout))
            .on('/contact', () => this.renderPage(renderContact))
            .on('/skills', () => this.renderPage(renderSkills))
            .notFound(() => this.renderPage(renderNotFound))
            
            // start the router
            this.router.resolve();
    }
    async renderPage(pageRenderer) {
        if (!this.contentElement) {
            this.contentElement = document.querySelector('#content');
        }

        // set timeout to simulate loading delay
        setTimeout(async () => {
            if (this.contentElement) {
                this.contentElement.innerHTML = await pageRenderer();
            }
        }, 100);
    }

    async setUpApp() {
        const app = document.querySelector('#app');
        app.innerHTML = `
            ${await renderNavigation()}
            <main id='content' class='main-content ml-20'>
                <!-- Page content will be rendered here -->
            </main>
            `;
        setupNavigation();
    }

}


export default Router;