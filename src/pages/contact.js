import { loadTemplate } from '../utils/templateLoader';

export async function renderContact() {
    const html = await loadTemplate('contact');

    // Add event listener for whatsapp form after the template is loaded
    setTimeout(() => {
        const whatsappForm = document.getElementById('whatsapp-form');
        if (whatsappForm) {
            whatsappForm.addEventListener('submit', hanleWhatAppSubmit);
        }
    },0);

    return html;

}

function hanleWhatAppSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !message) {
        alert('Please fill in both your name and message.');
        return;
    }

    // Format the message for URL
    const encodeMessage = encodeURIComponent(`Hello, my name is ${name}. ${message}`);

    const phoneNumber = '256782487857'; // Replace with the desired phone number

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeMessage}`;


    // Open WhatsApp chat in a new tab
    window.open(whatsappURL, '_blank');
}