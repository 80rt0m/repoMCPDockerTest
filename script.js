// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuBtn.textContent;
    mobileMenuBtn.textContent = icon === 'menu' ? 'close' : 'menu';
});

// Load More Gallery Items
const loadMoreBtn = document.getElementById('load-more-btn');
const hiddenItems = document.querySelectorAll('.gallery-item.hidden');

if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        hiddenItems.forEach(item => {
            item.classList.remove('hidden');
            item.classList.add('animate-fade-in-up'); // Add animation for smooth reveal
        });
        loadMoreBtn.style.display = 'none'; // Hide button after loading
    });
}

// Image Comparison Slider
const slider = document.getElementById('ba-container');
const handle = document.getElementById('ba-foreground');
const button = document.getElementById('ba-slider');
let isDown = false;

if (slider && handle && button) {
    slider.addEventListener('mousedown', (e) => isDown = true);
    window.addEventListener('mouseup', () => isDown = false);
    slider.addEventListener('touchstart', () => isDown = true);
    window.addEventListener('touchend', () => isDown = false);

    const moveSlider = (x) => {
        const sliderRect = slider.getBoundingClientRect();
        let position = ((x - sliderRect.left) / sliderRect.width) * 100;

        if (position < 0) position = 0;
        if (position > 100) position = 100;

        handle.style.width = `${position}%`;
        button.style.left = `${position}%`;
    };

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        moveSlider(e.clientX);
    });

    slider.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        moveSlider(e.touches[0].clientX);
    });

    // Allow click to jump
    slider.addEventListener('click', (e) => {
        moveSlider(e.clientX);
    });
}

// Internationalization (i18n)
const translations = {
    en: {
        nav: {
            vision: "Vision",
            gallery: "Gallery",
            transformation: "Transformation",
            integrity: "Integrity",
            cta: "Get Started"
        },
        hero: {
            tag: "Sustainable Tech",
            title: {
                realFood: "Real Food.",
                realVibrance: "Real Vibrance."
            },
            description: "The high-end lens for organic integrity. Elevate your culinary storytelling with technology that honors the natural textures and colors of every harvest.",
            cta: {
                enhance: "Enhance Your Menu",
                showcase: "View Showcase"
            },
            slider: {
                before: "Original",
                after: "Enhanced"
            }
        },
        features: {
            organic: "100% Organic Support",
            integrity: "Food Integrity Certified",
            michelin: "Michelin Standard Aesthetics",
            realtime: "Real-time Processing"
        },
        gallery: {
            tag: "Visual Excellence",
            title: "Culinary Gallery",
            description: "Experience the precision of Flavor Lens across every dish. Our AI preserves artisanal textures while enhancing natural vibrance.",
            loadMore: "Load More"
        },
        vision: {
            title: "Designed for Culinary Excellence",
            description: "We believe food is art. Our technology ensures that the soul of your kitchen is translated perfectly to every screen, without losing its organic essence."
        },
        integrity: {
            downtime: {
                title: "Zero Restaurant Downtime",
                desc: "Our AI-driven processing layer integrates directly with your existing POS or mobile workflow. No training required, just instant results."
            },
            realFood: {
                title: "100% Real Food Integrity",
                desc: "Unlike generic filters, Flavor Lens identifies ingredients. It enhances the red of a radish and the texture of kale without artificial noise."
            },
            organic: {
                title: "Organic Color Science",
                desc: "Developed by culinary photographers and data scientists to mimic the way the human eye perceives fresh produce in natural sunlight."
            }
        },
        preservation: {
            title: "Beyond Enhancement. <br />True Preservation.",
            desc: "Flavor Lens doesn't just make food look 'better'—it makes it look right. By understanding the unique spectral signatures of fresh produce, our software preserves the natural beauty of your harvest.",
            list: {
                wb: "Automatic White Balance Correction",
                sharpness: "Texture-Aware Sharpness",
                contrast: "Micro-Contrast Optimization"
            },
            explore: "Explore the Technology"
        },
        cta: {
            title: "Ready to Honor Your Harvest?",
            desc: "Join 500+ high-end restaurants and organic producers using Flavor Lens to showcase their culinary integrity.",
            button: {
                email: "Start Your Free Trial",
                expert: "Talk to an Expert"
            }
        },
        footer: {
            tagline: "Grown with Integrity. Captured with Precision. The future of organic culinary storytelling.",
            solutions: {
                self: "Solutions",
                restaurants: "Restaurants",
                farms: "Organic Farms",
                api: "Food Tech API",
                sdk: "Mobile SDK"
            },
            company: {
                self: "Company",
                mission: "Our Mission",
                report: "Integrity Report",
                careers: "Careers",
                contact: "Contact"
            },
            newsletter: {
                self: "Newsletter",
                desc: "Insights on fresh aesthetics.",
                placeholder: "Your email"
            },
            rights: "© 2024 Flavor Lens. All rights reserved.",
            privacy: "Privacy Policy",
            terms: "Terms of Service"
        },
        mailto: {
            subject: "Free Image Enhancement Trial",
            body: "Hello Team, I am interested in trying Flavor Lens..."
        }
    },
    de: {
        nav: {
            vision: "Vision",
            gallery: "Galerie",
            transformation: "Transformation",
            integrity: "Integrität",
            cta: "Loslegen"
        },
        hero: {
            tag: "Nachhaltige Technologie",
            title: {
                realFood: "Echtes Essen.",
                realVibrance: "Echte Lebendigkeit."
            },
            description: "Das High-End-Objektiv für organische Integrität. Erhöhen Sie Ihr kulinarisches Storytelling mit Technologie, die die natürlichen Texturen und Farben jeder Ernte würdigt.",
            cta: {
                enhance: "Speisekarte aufwerten",
                showcase: "Galerie ansehen"
            },
            slider: {
                before: "Original",
                after: "Optimiert"
            }
        },
        features: {
            organic: "100% Bio-Support",
            integrity: "Zertifizierte Lebensmittelechtheit",
            michelin: "Ästhetik auf Michelin-Niveau",
            realtime: "Echtzeit-Verarbeitung"
        },
        gallery: {
            tag: "Visuelle Exzellenz",
            title: "Kulinarische Galerie",
            description: "Erleben Sie die Präzision von Flavor Lens bei jedem Gericht. Unsere KI bewahrt handwerkliche Texturen und verstärkt die natürliche Lebendigkeit.",
            loadMore: "Mehr laden"
        },
        vision: {
            title: "Entwickelt für kulinarische Exzellenz",
            description: "Wir glauben, Essen ist Kunst. Unsere Technologie stellt sicher, dass die Seele Ihrer Küche perfekt auf jeden Bildschirm übertragen wird, ohne ihre organische Essenz zu verlieren."
        },
        integrity: {
            downtime: {
                title: "Keine Ausfallzeiten im Restaurant",
                desc: "Unsere KI-gesteuerte Verarbeitungsschicht integriert sich direkt in Ihren bestehenden POS- oder mobilen Workflow. Kein Training erforderlich, nur sofortige Ergebnisse."
            },
            realFood: {
                title: "100% Echte Lebensmittel-Integrität",
                desc: "Anders als generische Filter identifiziert Flavor Lens Zutaten. Es verstärkt das Rot eines Radieschens und die Textur von Grünkohl ohne künstliches Rauschen."
            },
            organic: {
                title: "Organische Farbwissenschaft",
                desc: "Entwickelt von kulinarischen Fotografen und Datenwissenschaftlern, um die Art und Weise nachzuahmen, wie das menschliche Auge frische Produkte im natürlichen Sonnenlicht wahrnimmt."
            }
        },
        preservation: {
            title: "Jenseits von Optimierung. <br />Wahre Bewahrung.",
            desc: "Flavor Lens macht Essen nicht nur 'besser' – es macht es richtig. Durch das Verständnis der einzigartigen spektralen Signaturen frischer Produkte bewahrt unsere Software die natürliche Schönheit Ihrer Ernte.",
            list: {
                wb: "Automatische Weißabgleich-Korrektur",
                sharpness: "Texturbasierte Schärfe",
                contrast: "Mikrokontrast-Optimierung"
            },
            explore: "Technologie erkunden"
        },
        cta: {
            title: "Bereit, Ihre Ernte zu würdigen?",
            desc: "Schließen Sie sich 500+ High-End-Restaurants und Bio-Erzeugern an, die Flavor Lens nutzen, um ihre kulinarische Integrität zu präsentieren.",
            button: {
                email: "Kostenlosen Test starten",
                expert: "Mit einem Experten sprechen"
            }
        },
        footer: {
            tagline: "Mit Integrität angebaut. Mit Präzision eingefangen. Die Zukunft des organischen kulinarischen Storytellings.",
            solutions: {
                self: "Lösungen",
                restaurants: "Restaurants",
                farms: "Bio-Bauernhöfe",
                api: "Food Tech API",
                sdk: "Mobile SDK"
            },
            company: {
                self: "Unternehmen",
                mission: "Unsere Mission",
                report: "Integritätsbericht",
                careers: "Karriere",
                contact: "Kontakt"
            },
            newsletter: {
                self: "Newsletter",
                desc: "Einblicke in frische Ästhetik.",
                placeholder: "Ihre E-Mail"
            },
            rights: "© 2024 Flavor Lens. Alle Rechte vorbehalten.",
            privacy: "Datenschutzerklärung",
            terms: "Nutzungsbedingungen"
        },
        mailto: {
            subject: "Free Image Enhancement von der Website",
            body: "Hallo Team, ich interessiere mich für..."
        }
    }
};

let currentLang = localStorage.getItem('lang') || 'en';

function updateContent() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = translations[currentLang];
        keys.forEach(k => {
            value = value ? value[k] : null;
        });
        if (value) {
            element.innerHTML = value;
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const keys = key.split('.');
        let value = translations[currentLang];
        keys.forEach(k => {
            value = value ? value[k] : null;
        });
        if (value) {
            element.placeholder = value;
        }
    });

    // Update Language Toggles Text
    document.getElementById('lang-toggle-desktop').textContent = currentLang === 'en' ? 'DE' : 'EN';
    document.getElementById('lang-toggle-mobile').textContent = currentLang === 'en' ? 'DE' : 'EN';

    // Update Mailto Link
    const mailtoLink = document.querySelector('a[href^="mailto:"]');
    if (mailtoLink) {
        const subject = encodeURIComponent(translations[currentLang].mailto.subject);
        const body = encodeURIComponent(translations[currentLang].mailto.body);
        mailtoLink.href = `mailto:info.flavorlens@gmail.com?subject=${subject}&body=${body}`;
    }
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'de' : 'en';
    localStorage.setItem('lang', currentLang);
    updateContent();
}

document.getElementById('lang-toggle-desktop').addEventListener('click', toggleLanguage);
document.getElementById('lang-toggle-mobile').addEventListener('click', toggleLanguage);

// Initialize
updateContent();
