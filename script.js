
const panels = {

    github: {
        title: "GitHub",
        intro: "Code, applications and technical experiments.",
        sections: [
            {
                heading: "Development",
                text: "A collection of projects developed while learning and working with software development, AI applications and data."
            }
        ]
    },

    projects: {
        title: "Projects",
        intro: "Selected projects developed during my AI Engineering journey at Ironhack.",
        sections: [
            {
                heading: "Travel Advisor",
                text: "An AI application designed to support travel research and recommendations."
            },
            {
                heading: "Career Coach",
                text: "An application exploring how AI can support career research and professional development."
            },
            {
                heading: "Video Knowledge Assistant",
                text: "An application that works with video content to make information easier to retrieve and use."
            },
            {
                heading: "Swimming Training Assistant",
                text: "An ongoing project focused on swimming training, technical knowledge and workout development."
            }
        ]
    },

    swimming: {
        title: "Swimming",
        intro: "Competitive swimming, coaching and training programme development.",
        image: "images/riccione-piscina.jpg",
        imageAlt: "Competitive swimming pool at the Stadio del Nuoto in Riccione, Italy.",
        sections: [
            {
                heading: "SSKC Poseidon Aschaffenburg | 2025–2026",
                text: "Head Coach – First Team. Responsible for a group of 20 athletes born between 2008 and 2010.",
                bullets: [
                    "Seasonal training planning and programme development.",
                    "Organisation of training camps, competitions, travel and accommodation.",
                    "Coordination with athletes' families and team officials.",
                    "Two silver medals at South German Championships.",
                    "Fifth place in the 50 m breaststroke final at the German Junior Championships."
                ]
            },
            {
                heading: "SC Wiesbaden | 2024–2025",
                text: "Assistant Coach – First Team, with responsibility for dryland training and group sessions for 29 young athletes."
            },
            {
                heading: "Qualifications",
                text: "FIN swimming instructor and coach qualifications, levels 1, 2 and 3. FIF Calisthenics Coach Level II. DLRG Silber and first aid."
            }
        ]
    },

    procurement: {
        title: "Procurement",
        intro: "Procurement, supplier management, material planning and project coordination.",
        sections: [
            {
                heading: "Lamborghini | 2022–2023",
                text: "Buyer / Project Buyer – Marketing. Managed sourcing activities and tender processes, acting as the point of contact between suppliers and internal business units.",
                bullets: [
                    "Supplier database management and NDA coordination.",
                    "Collection and analysis of business requirements.",
                    "Supplier negotiations and tender presentations.",
                    "Managed a maintenance-site tender worth approximately €6 million, achieving 1.5% savings against the previous contract."
                ]
            },
            {
                heading: "Caterpillar | 2018–2021",
                text: "Material Planner & Buyer. Managed approximately 100 suppliers, material planning and purchasing activities.",
                bullets: [
                    "MRP planning and material availability monitoring.",
                    "Production coverage planning over a 2–3 month horizon.",
                    "RFQ and MOQ management.",
                    "Shortage analysis and purchasing decisions.",
                    "Supplier and quality-related follow-up."
                ]
            },
            {
                heading: "KBC Bank | 2016–2018",
                text: "Collateral Management Officer. Managed collateral activities across counterparties, daily checks and monthly P&L closing activities."
            }
        ]
    },

    about: {
        title: "About Me",
        intro: "A professional background across finance, industry, procurement, sport and technology.",
        image: "images/pianura-padana.jpg",
        imageAlt: "Emilian countryside in the Po Valley.",
        sections: [
            {
                heading: "Background",
                text: "I studied Sociology and Public Administration at the University of Bologna. My professional experience has taken me through banking, manufacturing, automotive, retail and competitive sport."
            },
            {
                heading: "Professional approach",
                text: "I value organisation, clear responsibilities, analytical thinking and practical problem-solving. I enjoy working on projects with defined objectives, coordinating resources and bringing activities to completion."
            },
            {
                heading: "Education",
                text: "Master's Degree in Public Administration – University of Bologna, 2015. Bachelor's Degree in Sociology, 2013. AI Engineering – Ironhack, 2026."
            },
            {
                heading: "Languages",
                text: "Italian – Native. English – C1. German – approximately B2."
            },
            {
                heading: "Contact details",
                contacts: true
            }
        ]
    }
};


const cards = document.querySelectorAll(".portfolio-card");
const contentPanel = document.getElementById("contentPanel");
const panelContent = document.getElementById("panelContent");
const closePanel = document.getElementById("closePanel");


cards.forEach(card => {

    card.addEventListener("click", () => {

        const panelName = card.dataset.panel;
        const selectedPanel = panels[panelName];

        let html = `
            <h2>${selectedPanel.title}</h2>
            <p>${selectedPanel.intro}</p>
        `;

        if (selectedPanel.image) {
            html += `
                <img
                    class="panel-image"
                    src="${selectedPanel.image}"
                    alt="${selectedPanel.imageAlt}"
                >
            `;
        }

        selectedPanel.sections.forEach(section => {

            html += `<h3>${section.heading}</h3>`;

            if (section.contacts) {
                html += `
                    <ul class="contact-details">
                        <li>
                            Email:
                            <a href="mailto:matteuzzi.ivan@gmail.com">
                                matteuzzi.ivan@gmail.com
                            </a>
                        </li>
                        <li>
                            German mobile:
                            <a href="tel:+4917624646207">
                                +49 176 2464 6207
                            </a>
                        </li>
                        <li>
                            Italian mobile:
                            <a href="tel:+393492163626">
                                +39 349 216 3626
                            </a>
                        </li>
                    </ul>
                `;
                return;
            }

            html += `<p>${section.text}</p>`;

            if (section.bullets) {
                html += "<ul>";

                section.bullets.forEach(item => {
                    html += `<li>${item}</li>`;
                });

                html += "</ul>";
            }

        });

        panelContent.innerHTML = html;

        contentPanel.classList.add("active");

        contentPanel.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});


closePanel.addEventListener("click", () => {
    contentPanel.classList.remove("active");
});
