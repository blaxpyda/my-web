import './style.css';
import Router from './router.js';

// Initialize the application
async function initApp() {
  const router = new Router();
  await router.setUpApp();
  router.init();

}
initApp();