const templateCache = new Map();

export async function loadTemplate(templateName) {
    // check if template is already cached
    if (templateCache.has(templateName)) {
        return templateCache.get(templateName);
    }

    try {
        const response = await fetch(`/src/templates/${templateName}.html`);
        if (!response.ok) {
            throw new Error(`Failed to load template: ${templateName}`);
        }

        const html = await response.text();

        // cache the template
        templateCache.set(templateName, html);

        return html;
    } catch (error) {
        console.error(error);
        return `<div>Error loading template: ${templateName}</div>`;
    }
}

export function clearTemplateCache() {
    templateCache.clear();
}