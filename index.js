 // Função para animação de fade-in ao rolar
        const observerFade = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observerFade.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        document.querySelectorAll('.about-section, .appointment-section, .specialties-section, .stats-section, .footer-section').forEach(section => {
            section.classList.add('fade-in-up');
            observerFade.observe(section);
        });