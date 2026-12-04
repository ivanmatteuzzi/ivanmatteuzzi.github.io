const panels = {

    github: {
        title: "GitHub",
        intro: "Technical skills, tools and technologies used to develop AI applications and software projects.",
        sections: [
            {
                heading: "Programming & AI",
                text: "Python, OpenAI API, Retrieval-Augmented Generation (RAG), LangGraph, machine learning, deep learning, natural language processing, generative AI, prompt engineering and AI application development."
            },
            {
                heading: "Databases",
                text: "SQL, Neon, PostgreSQL, pgvector and SQLite."
            },
            {
                heading: "Frameworks & Deployment",
                text: "Streamlit, Next.js, Vercel and Render."
            },
            {
                heading: "Development & Business Tools",
                text: "GitHub, Postman, SAP and Microsoft Excel."
            },
            {
                heading: "GitHub Profile",
                text: "Explore my repositories and software development work.",
                link: {
                    label: "Visit GitHub",
                    url: "https://github.com/ivanmatteuzzi"
                }
            }
        ]
    },

    projects: {
        title: "Projects",
        intro: "Selected AI applications developed during the Ironhack AI Engineering Programme and through independent work.",
        sections: [
            {
                heading: "AI Travel Advisor – ROAM",
                text: "Developed an AI-powered travel-planning application that generates personalised itineraries based on destination, trip duration, interests and budget.",
                link: {
                    label: "Try the application",
                    url: "https://ai-travel-advisor-frontend.vercel.app/"
                }
            },
            {
                heading: "AI-Powered Career Coach",
                text: "Built an AI application for CV analysis, job-fit assessment, career guidance and interview preparation.",
                link: {
                    label: "Try the application",
                    url: "https://ai-powered-career-coach-six.vercel.app/"
                }
            },
            {
                heading: "AI Video Knowledge Assistant",
                text: "Developed a Retrieval-Augmented Generation application that allows users to query knowledge extracted from curated YouTube videos covering wellbeing, health and physical activity.",
                link: {
                    label: "Try the application",
                    url: "https://ai-video-knowledge-assistant.vercel.app/"
                }
            },
            {
                heading: "Swimming Training Assistant",
                text: "A large-scale, long-term personal project currently under active development. Its goal is to build an AI application capable of generating swimming workouts based on scientific, institutional and federation sources, structured training models and source-grounded retrieval. The project involves developing a comprehensive knowledge base, implementing specialised retrieval mechanisms and integrating multiple technical components into a reliable and evidence-based training support system."
            }
        ]
    },

    swimming: {
        title: "Swimming",
        intro: "Competitive swimming coaching, athlete development and training programme planning.",
        image: "images/riccione-piscina.jpg",
        imageAlt: "Competitive swimming pool at the Stadio del Nuoto in Riccione, Italy.",
        sections: [
            {
                heading: "SSKC Poseidon Aschaffenburg | September 2025 – July 2026",
                text: "Swimming Coach – First Team. Responsible for the development and performance planning of 20 competitive swimmers born between 2008 and 2010.",
                bullets: [
                    "Planned seasonal preparation, training periodisation and individual athlete progression.",
                    "Designed and delivered five weekly pool sessions and two dryland sessions.",
                    "Prepared athletes for regional and national competitions.",
                    "Organised training camps, competition travel and athlete supervision, coordinating with parents and the club.",
                    "Athletes achieved two silver medals at the Süddeutsche Meisterschaften (50 m freestyle and 50 m butterfly).",
                    "Fifth place in the 50 m breaststroke final at the Deutsche Jugendmeisterschaften and participation in the Deutsche Kurzbahnmeisterschaften."
                ]
            },
            {
                heading: "SC Wiesbaden 1911 | October 2024 – August 2025",
                text: "Swimming Coach – Junior Development. Directed the technical and athletic development of 29 junior swimmers, overseeing training progression and competition preparation.",
                bullets: [
                    "Coordinated competition preparation and maintained direct communication with parents on competitions and day-to-day organisation.",
                    "Approximately half of the group qualified for and competed in the regional long-course championships, the highest competition level for their age group.",
                    "Assistant Coach of the First Team, with responsibility for the dryland training programme."
                ]
            },
            {
                heading: "Nuova Sportiva | September 2018 – March 2023",
                text: "Swimming Instructor – Part-time. Taught children from the age of three, developing water confidence, aquatic skills and the fundamentals of all four swimming strokes.",
                bullets: [
                    "Worked on swimming technique, starts and turns within a structured pathway oriented towards competitive swimming.",
                    "Also delivered swimming lessons for adults.",
                    "Part-time role alongside full-time professional employment, approximately four fixed hours per week, with additional cover as required."
                ]
            }
        ]
    },

    procurement: {
        title: "Procurement",
        intro: "Experience across international procurement, supplier management, material planning, commercial projects and business analysis.",
        sections: [
            {
                heading: "Lamborghini | May 2022 – March 2023",
                text: "Buyer – Marketing. Led procurement projects and competitive tender processes across Marketing, Communications, Creative Production, Website Maintenance and Visitor Services.",
                bullets: [
                    "Managed tender activities end to end, acting as the primary contact between suppliers and internal Business Units.",
                    "Defined business requirements, coordinated specifications and managed commercial evaluations through to contract handover.",
                    "Led supplier negotiations on commercial terms, pricing structures and service conditions.",
                    "Directed a €6 million site-maintenance tender, securing 1.5% savings against the previous contract through a like-for-like comparison of staffing and service hours.",
                    "Coordinated the final contract handover to the Legal department."
                ]
            },
            {
                heading: "Caterpillar | December 2018 – January 2021",
                text: "Material Planner & Buyer. Managed approximately 100 international suppliers across component categories, purchase orders and delivery performance.",
                bullets: [
                    "Used MRP requirements and production forecasts to determine material needs, priorities and purchasing actions.",
                    "Monitored material availability and planned production coverage over a two-to-three-month horizon.",
                    "Managed shortages and critical delivery delays, negotiating adjustments to dates, quantities and shipping arrangements to protect production continuity.",
                    "Managed RFQs and negotiations for new components, tooling, prototypes and minimum order quantity agreements.",
                    "Handled non-conformity processes, corrective actions and periodic internal process audits."
                ]
            },
            {
                heading: "KBC Bank | March 2016 – April 2018",
                text: "Collateral Management Officer. Monitored daily collateral requirements and counterparty positions using internal risk management systems.",
                bullets: [
                    "Reviewed collateral movements for eligibility and operational readiness.",
                    "Supported collateral posting and collection.",
                    "Contributed to monthly client closings, P&L reporting and financial performance checks."
                ]
            },
            {
                heading: "PUMA | April 2023 – September 2024",
                text: "Business & Retail Analyst – Retail Planning. Analysed retail sales performance, stock levels and product availability across European full-price stores.",
                bullets: [
                    "Identified trends in sales, inventory and product availability to support commercial planning decisions.",
                    "Translated sales and inventory data into actionable insights for Buyers and commercial stakeholders.",
                    "Contributed to retail planning activities through operational and business analysis."
                ]
            }
        ]
    },

    about: {
        title: "About Me",
        intro: "A professional background combining international procurement, competitive sport and AI engineering. Originally from the Po Valley, between Bologna and Ferrara in northern Italy.",
        image: "images/pianura-padana.jpg",
        imageAlt: "Emilian countryside in the Po Valley.",
        sections: [
            {
                heading: "Professional Profile",
                text: "I enjoy working with people, taking on new challenges and turning ideas into something tangible. Throughout my career, I have worked across different fields, from international procurement and competitive sports to AI engineering, always bringing curiosity, organisation and a practical approach to my work. I like learning new things and building on the knowledge and experience I already have. I value clear communication, purposeful discussions and a focus on getting things done. I am comfortable taking responsibility, bringing people together and seeing things through, with care and attention to detail."
            },
            {
                heading: "Core Competencies",
                text: "Procurement & Supplier Management · Commercial Negotiation & Tender Management · Material Planning & Purchasing · Project & Stakeholder Coordination · Business Analysis · Data Analysis & Reporting · Process Auditing & Problem Solving · Competitive Swimming Coaching · AI Application Development."
            },
            {
                heading: "Education",
                bullets: [
                    "AI Engineering Programme – Ironhack | September–November 2026 | 400+ hours.",
                    "Master’s Degree in Public Administration (LM-63) – University of Bologna, Italy | 2015.",
                    "Bachelor’s Degree in Sociology (L-40) – University of Bologna, Italy | 2013.",
                    "Intensive German Language Course – Inlingua Munich, Germany | February–June 2021."
                ]
            },
            {
                heading: "Certifications",
                bullets: [
                    "Ironhack – Certificate of Completion: Artificial Intelligence Course | 17 November 2026.",
                    "FIN – Swimming Instructor (Level 1), Assistant Swimming Coach (Level 2) and Swimming Coach (Level 3).",
                    "FIF – Calisthenics Coach, Level II.",
                    "DLRG – German Lifesaving Certificate, Silver; First Aid Certificate. Both renewed in March 2026."
                ]
            },
            {
                heading: "Languages",
                text: "Italian – Native · English – C1 · German – Professional Working Proficiency."
            },
            {
                heading: "Contact Details",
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

        if (!selectedPanel) {
            return;
        }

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
                        <li>
                            LinkedIn:
                            <a href="https://linkedin.com/in/ivan-matteuzzi"
                               target="_blank"
                               rel="noopener noreferrer">
                                linkedin.com/in/ivan-matteuzzi
                            </a>
                        </li>
                    </ul>
                `;
                return;
            }

            if (section.text) {
                html += `<p>${section.text}</p>`;
            }

            if (section.bullets) {
                html += "<ul>";

                section.bullets.forEach(item => {
                    html += `<li>${item}</li>`;
                });

                html += "</ul>";
            }

            if (section.link) {
                html += `
                    <p>
                        <a href="${section.link.url}"
                           target="_blank"
                           rel="noopener noreferrer">
                            ${section.link.label}
                        </a>
                    </p>
                `;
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