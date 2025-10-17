import { loadTemplate } from  '../utils/templateLoader';

export async function renderHome() {
    return await loadTemplate('home');
}