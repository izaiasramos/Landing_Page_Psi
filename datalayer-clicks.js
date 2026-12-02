(function () {
    const landingPage = window.location.pathname.replace(/index\.html$/, '') || '/';

    window.dataLayer = window.dataLayer || [];

    function isWhatsAppLink(href) {
        return /wa\.me|api\.whatsapp\.com|whatsapp\.com/i.test(href || '');
    }

    document.addEventListener('click', function (event) {
        const interactiveElement = event.target.closest('a[data-section][data-button], button[data-section][data-button]');

        if (!interactiveElement) {
            return;
        }

        const dataSection = interactiveElement.getAttribute('data-section');
        const dataButton = interactiveElement.getAttribute('data-button');

        if (!dataSection || !dataButton) {
            return;
        }

        const href = interactiveElement.getAttribute('href');
        const eventName = isWhatsAppLink(href) ? 'lead_whatsapp' : 'interaction';

        window.dataLayer.push({
            event: eventName,
            event_name: eventName,
            'data-section': dataSection,
            'data-button': dataButton,
            element_type: interactiveElement.tagName.toLowerCase(),
            landing_page: landingPage
        });
    }, true);
})();
