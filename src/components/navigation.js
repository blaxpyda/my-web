import { loadTemplate } from "../utils/templateLoader";

// --- Configuration ---
const NAV_LINK_SELECTOR = '.nav-link';
const ACTIVE_INDICATOR_ID = 'active-indicator';
const SCROLL_OFFSET = 100; // Adjust this value as needed for fixed header height

// --- State Management ---
let navLinks = null;
let activeIndicator = null;

// --- Core Functions ---

/**
 * Initializes the navigation component by loading the template and setting up event listeners.
 */
export async function renderNavigation() {
    return await loadTemplate('navigation');
}

/**
 * Sets up all interactive behaviors for the navigation sidebar.
 * Call this after the navigation HTML is injected into the DOM.
 */
export function setupNavigation() {
    // Cache DOM elements for performance
    navLinks = document.querySelectorAll(NAV_LINK_SELECTOR);
    activeIndicator = document.getElementById(ACTIVE_INDICATOR_ID);

    if (!navLinks || navLinks.length === 0) {
        console.warn('No navigation links found with selector:', NAV_LINK_SELECTOR);
        return;
    }

    // Initial state setup
    updateActiveState();
    updateActiveIndicatorPosition();

    // Attach click listeners to all navigation links
    navLinks.forEach((link, index) => {
        link.addEventListener('click', (event) => handleLinkClick(event, index));
    });

    // Listen for browser navigation events (e.g., back button)
    window.addEventListener('popstate', updateActiveState);
}

/**
 * Handles the click event on a navigation link.
 * Updates the URL, active state, and scrolls to the target section.
 */
function handleLinkClick(event, linkIndex) {
    event.preventDefault();

    const clickedLink = event.currentTarget;
    const targetHash = clickedLink.getAttribute('href');

    if (!targetHash) return;

    // Update active state visually
    updateActiveLink(clickedLink, linkIndex);

    // Update browser history
    history.pushState(null, null, targetHash);

    // Dispatch popstate event to trigger route rendering in your router
    window.dispatchEvent(new PopStateEvent('popstate'));

    // Scroll to the target section after a short delay
    // This delay allows the router to potentially render the target section first
    setTimeout(() => {
        scrollToTarget(targetHash);
    }, 10); // Small delay to ensure rendering
}

/**
 * Updates which navigation link is visually marked as 'active'.
 */
function updateActiveLink(activeLink, activeIndex) {
    // Remove active class from all links
    navLinks.forEach(link => link.classList.remove('active'));
    // Add active class to the clicked link
    activeLink.classList.add('active');
    // Update the position of the active indicator bar
    updateActiveIndicatorPosition(activeIndex);
}

/**
 * Updates the visual indicator bar's position based on the active link index.
 */
function updateActiveIndicatorPosition(activeIndex = findActiveLinkIndex()) {
    if (!activeIndicator || activeIndex === -1) return;

    // Calculate position based on the active link's index
    // Assumes links are 64px tall with 80px offset from top
    const offset = activeIndex * 64 + 80;
    activeIndicator.style.transform = `translateY(${offset}px)`;
}

/**
 * Finds the index of the currently active link based on the URL.
 */
function findActiveLinkIndex() {
    const currentPath = window.location.pathname;
    return Array.from(navLinks).findIndex(link => {
        const href = link.getAttribute('href');
        // Match exact path or handle root path logic if needed
        return href === currentPath || (currentPath === '/' && href === '/');
    });
}

/**
 * Updates the active state based on the current URL.
 */
function updateActiveState() {
    const currentPath = window.location.pathname;
    let activeIndex = -1;

    navLinks.forEach((link, index) => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '/' && href === '/')) {
            link.classList.add('active');
            activeIndex = index;
        } else {
            link.classList.remove('active');
        }
    });

    updateActiveIndicatorPosition(activeIndex);
}

/**
 * Smoothly scrolls the window to the element matching the hash in the URL.
 * This is the function responsible for the scroll effect.
 */
function scrollToTarget(hash) {
    // Remove leading '#' from the hash
    const targetId = hash.substring(1);

    // Find the target element on the page
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
        // Calculate the offset position
        const offsetTop = targetElement.offsetTop - SCROLL_OFFSET;

        // Perform smooth scroll to the calculated position
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    } else {
        console.warn(`Target element with ID '${targetId}' not found for scroll.`);
    }
}

// --- Optional: Expose functions if needed elsewhere ---
// export { scrollToTarget, updateActiveState }; 