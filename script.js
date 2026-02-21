// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuBtn.textContent;
    mobileMenuBtn.textContent = icon === 'menu' ? 'close' : 'menu';
});

function handleContactSubmit() {
    const name = document.getElementById('contact-name').value;
    const restaurant = document.getElementById('contact-restaurant').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;

    const styles = document.querySelector('input[name="contact-style"]:checked');
    const selectedStyle = styles ? styles.nextElementSibling.textContent.trim() : 'Not Specified';

    const upload = document.getElementById('contact-upload').files[0];
    const fileName = upload ? upload.name : 'None';

    const subject = `${translations[currentLang].mailto.subject} - ${name}`;
    let bodyText = `New Inquiry from Flavor Lens Website\n\n`;
    bodyText += `Name: ${name}\n`;
    if (restaurant) bodyText += `Restaurant: ${restaurant}\n`;
    bodyText += `Email: ${email}\n`;
    bodyText += `Desired Style: ${selectedStyle}\n`;
    bodyText += `Sample Image: ${fileName}\n`;
    if (upload) bodyText += `(Note: Please remember to manually attach "${fileName}" to this email.)\n`;
    bodyText += `\nMessage:\n${message}\n\n`;
    bodyText += `--- Sent via Flavor Lens Contact Form ---`;

    const mailtoUrl = `mailto:info.flavorlens@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

    // Open mail client
    window.location.href = mailtoUrl;

    // Show success message after a tiny delay to ensure mailto: is triggered
    setTimeout(() => {
        alert(translations[currentLang].contact.alert);
    }, 100);

    return false;
}

// Image Comparison Slider
document.querySelectorAll('.ba-container').forEach(slider => {
    const handle = slider.querySelector('.ba-foreground');
    const button = slider.querySelector('.ba-slider');

    if (handle && button) {
        const moveSlider = (x) => {
            const sliderRect = slider.getBoundingClientRect();
            let position = ((x - sliderRect.left) / sliderRect.width) * 100;

            if (position < 0) position = 0;
            if (position > 100) position = 100;

            handle.style.width = `${position}%`;
            button.style.left = `${position}%`;
        };

        slider.addEventListener('mousemove', (e) => {
            moveSlider(e.clientX);
        });

        slider.addEventListener('touchmove', (e) => {
            // Prevent default scrolling when sliding on mobile
            e.preventDefault();
            moveSlider(e.touches[0].clientX);
        }, { passive: false });

        slider.addEventListener('click', (e) => {
            moveSlider(e.clientX);
        });
    }
});

// Internationalization (i18n)
const translations = {
    en: {
        nav: {
            vision: "Vision",
            gallery: "Gallery",
            transformation: "Transformation",
            excellence: "Excellence",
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
        problem: {
            tag: "The Challenge",
            title: "Bad Photos Hurt Your Business",
            subtitle: "Food delivery is visual. If your food doesn't look incredible, your customers are clicking away to your competitors.",
            card1: {
                title: "Lost Conversions",
                desc: "Customers buy with their eyes. Dark menus equal fewer orders."
            },
            card2: {
                title: "Lack of Trust",
                desc: "Inconsistent, messy phone photos make your restaurant look amateur."
            },
            card3: {
                title: "Smaller Orders",
                desc: "High-quality visual menus increase the average order value substantially."
            }
        },
        gallery: {
            tag: "Visual Excellence",
            title: "Culinary Gallery",
            description: "Flavor Lens doesn't just make food look 'better'—it makes it look right. By understanding the unique spectral signatures of fresh produce, our software preserves the natural beauty of your harvest.",
            loadMore: "Load More",
            items: {
                item1: {
                    title: "Rustic Sourdough",
                    p1: "Texture Sharpness +42%",
                    p2: "Crust Contrast +15%"
                },
                item2: {
                    title: "Heritage Beet Salad",
                    p1: "Crimson Saturation +28%",
                    p2: "Leaf Detail +35%"
                },
                item3: {
                    title: "Pan-Seared Scallops",
                    p1: "Maillard Detail +50%",
                    p2: "Specular Highlight -10%"
                },
                item4: {
                    title: "Hand-Cut Tagliatelle",
                    p1: "Flour Texture +22%",
                    p2: "Egg Yolk Depth +18%"
                },
                item5: {
                    title: "Summer Harvest",
                    p1: "Chlorophyll Balance +30%",
                    p2: "Micro-Contrast +25%"
                },
                item6: {
                    title: "Wild Arugula Mix",
                    p1: "Shadow Detail +38%",
                    p2: "Freshness Index +100%"
                },
                item7: {
                    title: "Artisanal Garnish",
                    p1: "Edge Definition +45%",
                    p2: "Color Accuracy 99.9%"
                },
                item8: {
                    title: "Market Radishes",
                    p1: "Texture Mapping +33%",
                    p2: "Highlights Optimized"
                }
            }
        },
        vision: {
            tag: "Our Vision",
            intro_title: "Where Perception Meets Profit",
            intro_desc: "In a world where decisions are made in seconds, visual perception defines value. Our vision is to reshape how restaurants present their culinary identity — by turning every dish into a strategic visual asset.",
            mission_statement: "We aim to bridge gastronomy and psychology, combining aesthetics, precision, and data-driven insight to create imagery that not only inspires appetite, but directly influences ordering behavior.",
            impact_heading: "We don’t create images. We create impact.",
            impact_desc: "Through refined composition, authentic textures, and deliberate lighting, we elevate perception, strengthen brand positioning, and unlock measurable growth.",
            points: {
                excellence: "Visual Excellence",
                presentation: "Strategic Presentation",
                conversion: "Conversion Optimization",
                enhancement: "Authentic Enhancement",
                systems: "Scalable Visual Systems",
                performance: "Performance-Driven Imagery"
            }
        },
        excellence: {
            title: "Designed for Culinary Excellence",
            description: "We treat food as craftsmanship — not content. Our technology preserves the character, texture and atmosphere of every dish, ensuring your kitchen’s identity translates flawlessly to every screen.",
            simplicity: {
                title: "Operational Simplicity",
                desc: "Flavor Lens is designed to work within your existing workflow — not against it. Whether you capture images via smartphone or tablet, our enhancement layer integrates seamlessly without operational complexity."
            },
            integrity: {
                title: "100% Ingredient Integrity",
                desc: "Unlike generic filters, Flavor Lens understands ingredients. It enhances the natural red of a radish and the texture of kale — without artificial gloss, oversaturation or visual noise."
            },
            color_science: {
                title: "Organic Color Science",
                desc: "Developed by culinary photographers and visual technologists, our system replicates how the human eye perceives freshness in natural daylight — balanced, vivid and authentic."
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
        how: {
            tag: "Process",
            title: "How It Works",
            description: "A simple, painless process designed for busy restaurant owners.",
            step1: {
                title: "Contact",
                desc: "Tell us what you need. We'll give you a quick, transparent quote."
            },
            step2: {
                title: "Image Capture",
                desc: "We visit your location for a fast, professional capture — or you simply take the photos yourself using your own smartphone or tablet."
            },
            step3: {
                title: "AI Enhancement",
                desc: "Our magical workflow adjusts lighting, tones, and removes distractions."
            },
            step4: {
                title: "Delivery",
                desc: "You get platform-ready, high-conversion images ready to boost your orders."
            }
        },
        faq: {
            tag: "Clarity",
            title: "Common Questions",
            subtitle: "Everything you need to know about our service.",
            q1: {
                q: "Is this fake?",
                a: "No. We do not generate food from text. We take real photos of your real food and enhance them, much like how a professional retoucher operates, but supercharged with AI to simulate physical studio conditions."
            },
            q2: {
                q: "Do you change my dishes?",
                a: "Never. We don't add ingredients, change portion sizes, or alter what your customers will receive. We maintain complete authenticity."
            },
            q3: {
                q: "Will customers feel misled?",
                a: "Absolutely not. They will get exactly what they see—the actual real food, just presented under optimal, appetizing conditions."
            },
            q4: {
                q: "How long does it take?",
                a: "Typically, we deliver the final enhanced images within 48 to 72 hours after the fast on-site shoot."
            },
            q5: {
                q: "Can I use the images everywhere?",
                a: "Yes. You get full rights to the final images to use on Wolt, Uber Eats, Lieferando, your website, and social media."
            }
        },
        contact: {
            tag: "Get Started",
            title: "Ready for Better Results?",
            desc: "Get a free consultation and see how we can transform your visual presence.",
            info: {
                title: "Request a Photo Upgrade",
                desc: "Leave us your details and a bit about your restaurant, and we'll reach out within 24 hours to discuss options."
            },
            form: {
                name: "Name",
                namePlaceholder: "Your name",
                restaurant: "Restaurant Name (Optional)",
                restaurantPlaceholder: "E.g., Mario's Pizza",
                email: "Email",
                emailPlaceholder: "you@restaurant.com",
                message: "Message",
                messagePlaceholder: "How can we help?",
                style: {
                    label: "Desired Style (Optional)",
                    luxury: "Luxury",
                    fastfood: "Fast Food",
                    authentic: "Authentic",
                    own: "My Own Restaurant",
                    plain: "Plain"
                },
                submit: "Send Request",
                alert: "Request sent! We will contact you soon.",
                upload: {
                    label: "Upload a Sample Image (Optional)",
                    button: "Choose File",
                    noFile: "No file chosen"
                }
            }
        },
        footer: {
            tagline: "Grown with Integrity. Captured with Precision. The future of organic culinary storytelling.",
            solutions: "Solutions",
            solutionsList: {
                restaurants: "Restaurants",
                farms: "Organic Farms",
                api: "Food Tech API",
                sdk: "Mobile SDK"
            },
            company: "Company",
            companyList: {
                mission: "Our Mission",
                report: "Integrity Report",
                careers: "Careers",
                contact: "Contact"
            },
            newsletter: "Newsletter",
            newsletterDesc: "Insights on fresh aesthetics.",
            newsletterPlaceholder: "Your email",
            rights: "© 2024 Flavor Lens. All rights reserved.",
            privacy: "Privacy Policy",
            terms: "Terms of Service"
        },
        mailto: {
            subject: "Contact request - Trial version for image enhancement",
            body: "Hello Team, I am interested in trying Flavor Lens..."
        }
    },
    de: {
        nav: {
            vision: "Vision",
            gallery: "Galerie",
            transformation: "Transformation",
            excellence: "Exzellenz",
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
        problem: {
            tag: "Die Herausforderung",
            title: "Schlechte Fotos schaden Ihrem Geschäft",
            subtitle: "Essenslieferung ist visuell. Wenn Ihr Essen nicht unglaublich aussieht, klicken Ihre Kunden zur Konkurrenz weiter.",
            card1: {
                title: "Verlorene Conversions",
                desc: "Kunden kaufen mit den Augen. Dunkle Speisekarten bedeuten weniger Bestellungen."
            },
            card2: {
                title: "Mangelndes Vertrauen",
                desc: "Inkonsistente, unordentliche Handyfotos lassen Ihr Restaurant amateurhaft wirken."
            },
            card3: {
                title: "Kleinere Bestellungen",
                desc: "Hochwertige visuelle Speisekarten erhöhen den durchschnittlichen Bestellwert erheblich."
            }
        },
        gallery: {
            tag: "Visuelle Exzellenz",
            title: "Kulinarische Galerie",
            description: "Flavor Lens macht Essen nicht nur 'besser' – es macht es richtig. Durch das Verständnis der einzigartigen spektralen Signaturen frischer Produkte bewahrt unsere Software die natürliche Schönheit Ihrer Ernte.",
            loadMore: "Mehr laden",
            items: {
                item1: {
                    title: "Rustikales Sauerteigbrot",
                    p1: "Texturschärfe +42%",
                    p2: "Krustenkontrast +15%"
                },
                item2: {
                    title: "Heidetrüffel-Salat",
                    p1: "Crimson-Sättigung +28%",
                    p2: "Blattdetails +35%"
                },
                item3: {
                    title: "Kurzgebratene Jakobsmuscheln",
                    p1: "Maillard-Details +50%",
                    p2: "Glanzpunkt-Optimierung -10%"
                },
                item4: {
                    title: "Handgeschnittene Tagliatelle",
                    p1: "Mehltextur +22%",
                    p2: "Eigelb-Tiefe +18%"
                },
                item5: {
                    title: "Sommerernte",
                    p1: "Chlorophyll-Balance +30%",
                    p2: "Mikrokontrast +25%"
                },
                item6: {
                    title: "Wilder Rucola-Mix",
                    p1: "Schattendetails +38%",
                    p2: "Frische-Index +100%"
                },
                item7: {
                    title: "Handwerkliche Garnierung",
                    p1: "Kantendefinition +45%",
                    p2: "Farbgenauigkeit 99,9%"
                },
                item8: {
                    title: "Marktfrische Radieschen",
                    p1: "Textur-Mapping +33%",
                    p2: "Optimierte Highlights"
                }
            }
        },
        vision: {
            tag: "Unsere Vision",
            intro_title: "Wo Wahrnehmung auf Profit trifft",
            intro_desc: "In einer Welt, in der Entscheidungen in Sekunden getroffen werden, definiert die visuelle Wahrnehmung den Wert. Unsere Vision ist es, die Art und Weise zu verändern, wie Restaurants ihre kulinarische Identität präsentieren – indem wir jedes Gericht in ein strategisches visuelles Asset verwandeln.",
            mission_statement: "Wir schlagen die Brücke zwischen Gastronomie und Psychologie. Wir kombinieren Ästhetik, Präzision und datengestützte Erkenntnisse, um Bilder zu schaffen, die nicht nur den Appetit anregen, sondern das Bestellverhalten direkt beeinflussen.",
            impact_heading: "Wir schaffen keine Bilder. Wir schaffen Wirkung.",
            impact_desc: "Durch raffinierte Komposition, authentische Texturen und gezielte Beleuchtung steigern wir die Wahrnehmung, stärken die Markenpositionierung und erschließen messbares Wachstum.",
            points: {
                excellence: "Visuelle Exzellenz",
                presentation: "Strategische Präsentation",
                conversion: "Conversion-Optimierung",
                enhancement: "Authentische Optimierung",
                systems: "Skalierbare visuelle Systeme",
                performance: "Performance-orientierte Bildsprache"
            }
        },
        excellence: {
            title: "Entwickelt für kulinarische Exzellenz",
            description: "Wir betrachten Essen als Handwerk – nicht als Inhalt. Unsere Technologie bewahrt den Charakter, die Textur und die Atmosphäre jedes Gerichts und stellt sicher, dass die Identität Ihrer Küche perfekt auf jeden Bildschirm übertragen wird.",
            simplicity: {
                title: "Operative Einfachheit",
                desc: "Flavor Lens wurde entwickelt, um in Ihren bestehenden Workflow zu passen – nicht dagegen. Egal ob Sie Bilder mit dem Smartphone oder Tablet aufnehmen, unsere Optimierungsschicht lässt sich nahtlos und ohne operative Komplexität integrieren."
            },
            integrity: {
                title: "100% Integrität der Zutaten",
                desc: "Im Gegensatz zu generischen Filtern versteht Flavor Lens die Zutaten. Es verstärkt das natürliche Rot eines Radieschens und die Textur von Grünkohl – ohne künstlichen Glanz, Übersättigung oder visuelles Rauschen."
            },
            color_science: {
                title: "Organische Farbwissenschaft",
                desc: "Unser System wurde von kulinarischen Fotografen und visuellen Technologen entwickelt und repliziert, wie das menschliche Auge Frische bei natürlichem Tageslicht wahrnimmt – ausgewogen, lebendig und authentisch."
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
        how: {
            tag: "Prozess",
            title: "Wie es funktioniert",
            description: "Ein einheitlicher, müheloser Prozess für vielbeschäftigte Restaurantbesitzer.",
            step1: {
                title: "Kontakt",
                desc: "Sagen Sie uns, was Sie brauchen. Wir geben Ihnen ein schnelles, transparentes Angebot."
            },
            step2: {
                title: "Bilderfassung",
                desc: "Wir besuchen Sie für eine schnelle, professionelle Aufnahme – oder Sie machen die Fotos einfach selbst mit Ihrem eigenen Smartphone oder Tablet."
            },
            step3: {
                title: "KI-Optimierung",
                desc: "Unser intelligenter Workflow passt Beleuchtung und Farbtöne an und entfernt Störfaktoren."
            },
            step4: {
                title: "Lieferung",
                desc: "Sie erhalten plattformoptimierte, konversionsstarke Bilder, bereit Ihre Bestellungen zu steigern."
            }
        },
        faq: {
            tag: "Klarheit",
            title: "Häufige Fragen",
            subtitle: "Alles, was Sie über unseren Service wissen müssen.",
            q1: {
                q: "Ist das ein Fake?",
                a: "Nein. Wir generieren kein Essen aus Texten. Wir machen echte Fotos von Ihrem echten Essen und optimieren diese – ähnlich wie ein professioneller Retuscheur, aber mit KI, um Studiobedingungen zu simulieren."
            },
            q2: {
                q: "Verändern Sie meine Gerichte?",
                a: "Niemals. Wir fügen keine Zutaten hinzu, ändern keine Portionsgrößen oder verfälschen, was Ihre Kunden bekommen werden. Wir bewahren absolute Authentizität."
            },
            q3: {
                q: "Fühlen sich Kunden dadurch in die Irre geführt?",
                a: "Absolut nicht. Sie bekommen genau das, was sie sehen – das echte Essen, nur unter optimalen, appetitlichen Bedingungen präsentiert."
            },
            q4: {
                q: "Wie lange dauert das?",
                a: "Normalerweise liefern wir die finalen optimierten Bilder innerhalb von 48 bis 72 Stunden nach dem schnellen Shooting vor Ort aus."
            },
            q5: {
                q: "Darf ich die Bilder überall verwenden?",
                a: "Ja. Sie erhalten die vollen Nutzungsrechte an den finalen Bildern für Plattformen wie Wolt, Uber Eats, Lieferando, Ihre Website und Social Media."
            }
        },
        contact: {
            tag: "Loslegen",
            title: "Bereit für bessere Ergebnisse?",
            desc: "Fordern Sie eine kostenlose Beratung an und sehen Sie, wie wir Ihre visuelle Präsenz transformieren können.",
            info: {
                title: "Ein Foto-Upgrade anfragen",
                desc: "Hinterlassen Sie uns Ihre Kontaktdaten und ein paar Infos zu Ihrem Restaurant. Wir melden uns innerhalb von 24 Stunden, um die Optionen zu besprechen."
            },
            form: {
                name: "Name",
                namePlaceholder: "Ihr Name",
                restaurant: "Restaurantname (Optional)",
                restaurantPlaceholder: "z.B. Mario's Pizza",
                email: "E-Mail",
                emailPlaceholder: "sie@restaurant.com",
                message: "Nachricht",
                messagePlaceholder: "Wie können wir helfen?",
                style: {
                    label: "Gewünschter Stil (Optional)",
                    luxury: "Luxury",
                    fastfood: "Fast Food",
                    authentic: "Authentisch",
                    own: "Eigenes Restaurant",
                    plain: "Schlicht (Plain)"
                },
                submit: "Anfrage Senden",
                alert: "Anfrage gesendet! Wir werden Sie in Kürze kontaktieren.",
                upload: {
                    label: "Beispielbild hochladen (Optional)",
                    button: "Datei auswählen",
                    noFile: "Keine Datei ausgewählt"
                }
            }
        },
        footer: {
            tagline: "Mit Integrität angebaut. Mit Präzision eingefangen. Die Zukunft des organischen kulinarischen Storytellings.",
            solutions: "Lösungen",
            solutionsList: {
                restaurants: "Restaurants",
                farms: "Bio-Bauernhöfe",
                api: "Food Tech API",
                sdk: "Mobile SDK"
            },
            company: "Unternehmen",
            companyList: {
                mission: "Unsere Mission",
                report: "Integritätsbericht",
                careers: "Karriere",
                contact: "Kontakt"
            },
            newsletter: "Newsletter",
            newsletterDesc: "Einblicke in frische Ästhetik.",
            newsletterPlaceholder: "Ihre E-Mail",
            rights: "© 2024 Flavor Lens. Alle Rechte vorbehalten.",
            privacy: "Datenschutzerklärung",
            terms: "Nutzungsbedingungen"
        },
        mailto: {
            subject: "Kontaktanfrage - Testversion zur Bildverbesserung",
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
    const toggleHTML = currentLang === 'en' ? 'DE<span class="ml-1">🇩🇪</span>' : 'EN<span class="ml-1">🇬🇧</span>';
    document.getElementById('lang-toggle-desktop').innerHTML = toggleHTML;
    document.getElementById('lang-toggle-mobile').innerHTML = toggleHTML;

    // Update Mailto Links
    const mailtoLinks = document.querySelectorAll('a[href^="mailto:"]');
    mailtoLinks.forEach(link => {
        const subject = encodeURIComponent(translations[currentLang].mailto.subject);
        const body = encodeURIComponent(translations[currentLang].mailto.body);
        link.href = `mailto:info.flavorlens@gmail.com?subject=${subject}&body=${body}`;
    });
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'de' : 'en';
    localStorage.setItem('lang', currentLang);
    updateContent();
}

document.getElementById('lang-toggle-desktop').addEventListener('click', toggleLanguage);
document.getElementById('lang-toggle-mobile').addEventListener('click', toggleLanguage);

// Theme Toggle Update
let isDarkMode = localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);

function updateTheme() {
    if (isDarkMode) {
        document.documentElement.classList.add('dark');
        document.getElementById('theme-toggle-desktop').textContent = 'light_mode';
        document.getElementById('theme-toggle-mobile').textContent = 'light_mode';
    } else {
        document.documentElement.classList.remove('dark');
        document.getElementById('theme-toggle-desktop').textContent = 'dark_mode';
        document.getElementById('theme-toggle-mobile').textContent = 'dark_mode';
    }
}

function toggleTheme() {
    isDarkMode = !isDarkMode;
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    updateTheme();
}

document.getElementById('theme-toggle-desktop').addEventListener('click', toggleTheme);
document.getElementById('theme-toggle-mobile').addEventListener('click', toggleTheme);

// Watch for System Theme Changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    isDarkMode = e.matches;
    localStorage.removeItem('theme'); // Reset manual override to follow system again
    updateTheme();
});

// Initialize
updateTheme();
updateContent();

// Reset contact form on page load to ensure fields are empty after refresh
window.addEventListener('load', () => {
    const contactForm = document.querySelector('form[onsubmit*="handleContactSubmit"]');
    if (contactForm) {
        contactForm.reset();
    }
});
