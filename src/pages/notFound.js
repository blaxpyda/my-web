import { loadTemplate } from "../utils/templateLoader";

export async function renderNotFound() {
    return await loadTemplate('notFound');
}
