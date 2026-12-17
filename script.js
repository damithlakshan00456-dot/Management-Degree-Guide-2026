
// ==========================================
// DEGREE GUIDE - MAIN JAVASCRIPT
// ==========================================


// 1. UNIVERSITY INFORMATION

const universities = {
    colombo: {
        name: "University of Colombo",
        short: "UOC",
        icon: "🏛️",
        website: "https://cmb.ac.lk/",
        faculty: "https://mgmt.cmb.ac.lk/",
        duration: "4 Years",
        structure: "8 Semesters"
    },

    sjp: {
        name: "University of Sri Jayewardenepura",
        short: "USJ",
        icon: "🎓",
        website: "https://www.sjp.ac.lk/",
        faculty: "https://mgt.sjp.ac.lk/",
        duration: "4 Years",
        structure: "8 Semesters"
    },

    kelaniya: {
        name: "University of Kelaniya",
        short: "UOK",
        icon: "📚",
        website: "https://www.kln.ac.lk/",
        faculty: "https://fcms.kln.ac.lk/",
        duration: "Check individual programme",
        structure: "Check official programme guide"
    }
};


// 2. DEGREE PROGRAMMES

const degrees = [

    // UNIVERSITY OF COLOMBO

    { id: "c1", university: "colombo", title: "BBA Honours in Accounting" },
    { id: "c2", university: "colombo", title: "BBA Honours in Business Economics" },
    { id: "c3", university: "colombo", title: "BBA Honours in Finance" },
    { id: "c4", university: "colombo", title: "BBA Honours in Hospitality and Leisure Management" },
    { id: "c5", university: "colombo", title: "BBA Honours in Human Resource Management" },
    { id: "c6", university: "colombo", title: "BBA Honours in International Business" },
    { id: "c7", university: "colombo", title: "BBA Honours in Management and Organization Studies" },
    { id: "c8", university: "colombo", title: "BBA Honours in Marketing" },


    // UNIVERSITY OF SRI JAYEWARDENEPURA

    { id: "s1", university: "sjp", title: "B.Sc. Honours in Accounting" },
    { id: "s2", university: "sjp", title: "B.Sc. Honours in Business Administration" },
    { id: "s3", university: "sjp", title: "B.Sc. Honours in Business Administration (Business Economics)" },
    { id: "s4", university: "sjp", title: "B.Com. Honours" },
    { id: "s5", university: "sjp", title: "B.Sc. Honours in Operations and Technology Management" },
    { id: "s6", university: "sjp", title: "B.Sc. Honours in Entrepreneurship" },
    { id: "s7", university: "sjp", title: "B.Sc. Honours in Estate Management and Valuation" },
    { id: "s8", university: "sjp", title: "B.Sc. Honours in Finance" },
    { id: "s9", university: "sjp", title: "B.Sc. Honours in Human Resource Management" },
    { id: "s10", university: "sjp", title: "B.Sc. Honours in Business Information Systems" },
    { id: "s11", university: "sjp", title: "B.Sc. Honours in Marketing Management" },
    { id: "s12", university: "sjp", title: "B.Sc. Honours in Management (Public)" },


    // UNIVERSITY OF KELANIYA

    { id: "k1", university: "kelaniya", title: "BBM Special Degree in Accountancy" },
    { id: "k2", university: "kelaniya", title: "BBM Special Degree in Finance" },
    { id: "k3", university: "kelaniya", title: "BBM Special Degree in Human Resource" },
    { id: "k4", university: "kelaniya", title: "BBM Special Degree in Marketing" },
    { id: "k5", university: "kelaniya", title: "Bachelor of Commerce (Special) Degree" },
    { id: "k6", university: "kelaniya", title: "B.Com. Special Degree in Business Technology" },
    { id: "k7", university: "kelaniya", title: "B.Com. Special Degree in Entrepreneurship" }

];


// 3. CATEGORY DETECTION

function getCategory(title) {

    const t = title.toLowerCase();

    if (t.includes("account")) return "Accounting";
    if (t.includes("finance")) return "Finance";

    if (
        t.includes("human resource") ||
        t.includes("hrm")
    ) return "Human Resource Management";

    if (t.includes("marketing")) return "Marketing";

    if (
        t.includes("business information") ||
        t.includes("business technology")
    ) return "Information Systems and Technology";

    if (t.includes("business economics")) return "Business Economics";

    if (t.includes("hospitality")) return "Hospitality Management";

    if (t.includes("international")) return "International Business";

    if (t.includes("entrepreneurship")) return "Entrepreneurship";

    if (
        t.includes("estate") ||
        t.includes("valuation")
    ) return "Estate Management and Valuation";

    if (t.includes("operations")) return "Operations Management";

    if (t.includes("public")) return "Public Management";

    if (t.includes("commerce")) return "Commerce";

    if (
        t.includes("management") ||
        t.includes("administration")
    ) return "Business Management";

    return "Management Studies";
}


// 4. GENERAL SUBJECT INFORMATION
// These are introductory examples, not official course units.

const categoryInfo = {

    "Accounting": {
        intro: "Accounting focuses on recording, analysing and communicating financial information to support business decisions.",
        overview: "This field introduces financial reporting, accounting systems and the financial activities of organisations.",
        subjects: [
            "Financial Accounting",
            "Management Accounting",
            "Auditing",
            "Taxation",
            "Financial Reporting"
        ],
        skills: [
            "Analytical thinking",
            "Numerical skills",
            "Attention to detail",
            "Problem solving",
            "Financial reporting"
        ],
        careers: [
            "Accountant",
            "Auditor",
            "Financial Analyst",
            "Tax Consultant",
            "Management Accountant"
        ],
        further: [
            "Professional accounting qualifications",
            "MBA",
            "Master's in Accounting",
            "Master's in Finance"
        ]
    },

    "Finance": {
        intro: "Finance focuses on managing money, investments and financial resources.",
        overview: "Students explore financial planning, investment decisions, financial markets and risk management.",
        subjects: [
            "Corporate Finance",
            "Investment Analysis",
            "Financial Management",
            "Banking",
            "Risk Management"
        ],
        skills: [
            "Financial analysis",
            "Decision making",
            "Numerical skills",
            "Critical thinking",
            "Research"
        ],
        careers: [
            "Financial Analyst",
            "Banking Officer",
            "Investment Analyst",
            "Finance Executive",
            "Risk Analyst"
        ],
        further: [
            "CFA qualification",
            "MBA",
            "Master's in Finance",
            "Professional banking qualifications"
        ]
    },

    "Human Resource Management": {
        intro: "Human Resource Management focuses on managing people and supporting employee development.",
        overview: "This field explores recruitment, training, employee relations and workplace behaviour.",
        subjects: [
            "Human Resource Management",
            "Organisational Behaviour",
            "Training and Development",
            "Recruitment and Selection",
            "Employee Relations"
        ],
        skills: [
            "Communication",
            "Leadership",
            "Conflict resolution",
            "Teamwork",
            "People management"
        ],
        careers: [
            "HR Executive",
            "HR Manager",
            "Recruitment Specialist",
            "Training Coordinator",
            "Talent Development Officer"
        ],
        further: [
            "MBA",
            "Master's in Human Resource Management",
            "Professional HR qualifications"
        ]
    },

    "Marketing": {
        intro: "Marketing focuses on understanding customers and creating value through products and services.",
        overview: "This field introduces branding, advertising, consumer behaviour and market research.",
        subjects: [
            "Principles of Marketing",
            "Consumer Behaviour",
            "Digital Marketing",
            "Brand Management",
            "Market Research"
        ],
        skills: [
            "Creativity",
            "Communication",
            "Market analysis",
            "Strategic thinking",
            "Presentation"
        ],
        careers: [
            "Marketing Executive",
            "Brand Manager",
            "Digital Marketing Specialist",
            "Market Research Analyst",
            "Marketing Manager"
        ],
        further: [
            "MBA",
            "Master's in Marketing",
            "Professional digital marketing qualifications"
        ]
    },

    "Business Economics": {
        intro: "Business Economics combines economic concepts with business decision-making.",
        overview: "Students explore markets, economic policies and how economic changes affect organisations.",
        subjects: [
            "Microeconomics",
            "Macroeconomics",
            "Business Economics",
            "Economic Policy",
            "Statistics"
        ],
        skills: [
            "Economic analysis",
            "Research",
            "Critical thinking",
            "Data interpretation",
            "Decision making"
        ],
        careers: [
            "Economic Research Assistant",
            "Business Analyst",
            "Research Analyst",
            "Market Analyst",
            "Policy Assistant"
        ],
        further: [
            "MBA",
            "Master's in Economics",
            "Master's in Business Economics"
        ]
    },

    "Information Systems and Technology": {
        intro: "This field connects business management with information systems and technology.",
        overview: "It explores how organisations use digital systems, information and data to improve business activities.",
        subjects: [
            "Management Information Systems",
            "Database Management",
            "Business Analytics",
            "Information Systems",
            "Digital Business"
        ],
        skills: [
            "Problem solving",
            "Data analysis",
            "Technology awareness",
            "Business communication",
            "Analytical thinking"
        ],
        careers: [
            "Business Analyst",
            "Systems Analyst",
            "IT Project Coordinator",
            "Business Systems Executive",
            "Data Analyst"
        ],
        further: [
            "MBA",
            "Master's in Information Systems",
            "Master's in Business Analytics"
        ]
    },

    "Hospitality Management": {
        intro: "Hospitality Management focuses on managing services and experiences in the hospitality industry.",
        overview: "Students explore service management, customer experience and hospitality operations.",
        subjects: [
            "Hospitality Management",
            "Service Marketing",
            "Tourism Management",
            "Customer Experience",
            "Operations Management"
        ],
        skills: [
            "Communication",
            "Customer service",
            "Organisation",
            "Leadership",
            "Problem solving"
        ],
        careers: [
            "Hotel Management Executive",
            "Hospitality Manager",
            "Guest Relations Executive",
            "Event Coordinator",
            "Service Manager"
        ],
        further: [
            "MBA",
            "Master's in Hospitality Management",
            "Master's in Tourism Management"
        ]
    },

    "International Business": {
        intro: "International Business explores how companies operate across countries and global markets.",
        overview: "Students explore international trade, global markets and cross-cultural business activities.",
        subjects: [
            "International Business",
            "Global Marketing",
            "International Trade",
            "Global Business Strategy",
            "Cross-cultural Management"
        ],
        skills: [
            "Communication",
            "Research",
            "Cultural awareness",
            "Negotiation",
            "Strategic thinking"
        ],
        careers: [
            "International Business Executive",
            "Export Executive",
            "Business Development Executive",
            "International Marketing Executive",
            "Trade Analyst"
        ],
        further: [
            "MBA",
            "Master's in International Business",
            "Master's in Global Management"
        ]
    },

    "Entrepreneurship": {
        intro: "Entrepreneurship focuses on identifying opportunities and developing new business ideas.",
        overview: "Students explore innovation, business planning and the development of new ventures.",
        subjects: [
            "Entrepreneurship",
            "Business Planning",
            "Innovation Management",
            "Small Business Management",
            "New Venture Development"
        ],
        skills: [
            "Creativity",
            "Leadership",
            "Problem solving",
            "Planning",
            "Decision making"
        ],
        careers: [
            "Entrepreneur",
            "Business Development Executive",
            "Business Consultant",
            "Startup Coordinator",
            "Innovation Executive"
        ],
        further: [
            "MBA",
            "Master's in Entrepreneurship",
            "Master's in Innovation Management"
        ]
    },

    "Estate Management and Valuation": {
        intro: "This field focuses on property, real estate, valuation and property asset management.",
        overview: "Students explore property markets, valuation principles and real estate management.",
        subjects: [
            "Property Valuation",
            "Real Estate Management",
            "Property Economics",
            "Land Management",
            "Property Law"
        ],
        skills: [
            "Analytical thinking",
            "Research",
            "Valuation skills",
            "Communication",
            "Decision making"
        ],
        careers: [
            "Valuation Assistant",
            "Property Executive",
            "Real Estate Analyst",
            "Property Manager",
            "Real Estate Consultant"
        ],
        further: [
            "MBA",
            "Master's in Real Estate",
            "Postgraduate studies in Property Management"
        ]
    },

    "Operations Management": {
        intro: "Operations Management focuses on improving the processes used to produce goods and deliver services.",
        overview: "Students explore operations, quality, supply chains and organisational efficiency.",
        subjects: [
            "Operations Management",
            "Supply Chain Management",
            "Quality Management",
            "Project Management",
            "Process Improvement"
        ],
        skills: [
            "Planning",
            "Problem solving",
            "Analytical thinking",
            "Organisation",
            "Process management"
        ],
        careers: [
            "Operations Executive",
            "Supply Chain Executive",
            "Project Coordinator",
            "Quality Executive",
            "Operations Manager"
        ],
        further: [
            "MBA",
            "Master's in Operations Management",
            "Master's in Supply Chain Management"
        ]
    },

    "Public Management": {
        intro: "Public Management focuses on managing organisations and services in the public sector.",
        overview: "Students explore public administration, policy, governance and public service management.",
        subjects: [
            "Public Administration",
            "Public Policy",
            "Governance",
            "Public Finance",
            "Organisational Management"
        ],
        skills: [
            "Leadership",
            "Communication",
            "Policy analysis",
            "Planning",
            "Decision making"
        ],
        careers: [
            "Public Administration Officer",
            "Management Assistant",
            "Policy Research Assistant",
            "Project Officer",
            "Administrative Executive"
        ],
        further: [
            "Master's in Public Administration",
            "MBA",
            "Master's in Public Policy"
        ]
    },

    "Commerce": {
        intro: "Commerce provides a broad understanding of business, finance, trade and organisational activities.",
        overview: "Students explore different areas of commerce and how businesses operate in modern economies.",
        subjects: [
            "Business Management",
            "Accounting",
            "Finance",
            "Economics",
            "Business Law"
        ],
        skills: [
            "Business communication",
            "Analytical thinking",
            "Numerical skills",
            "Problem solving",
            "Teamwork"
        ],
        careers: [
            "Business Executive",
            "Accounts Executive",
            "Finance Executive",
            "Business Analyst",
            "Management Trainee"
        ],
        further: [
            "MBA",
            "Master's in Commerce",
            "Professional business qualifications"
        ]
    },

    "Business Management": {
        intro: "Business Management focuses on planning, organising and managing business activities.",
        overview: "Students explore how organisations work and how managers make decisions.",
        subjects: [
            "Principles of Management",
            "Organisational Behaviour",
            "Business Strategy",
            "Business Communication",
            "Operations Management"
        ],
        skills: [
            "Leadership",
            "Communication",
            "Planning",
            "Teamwork",
            "Decision making"
        ],
        careers: [
            "Management Trainee",
            "Business Executive",
            "Project Coordinator",
            "Business Development Executive",
            "Operations Executive"
        ],
        further: [
            "MBA",
            "Master's in Management",
            "Master's in Business Administration"
        ]
    },

    "Management Studies": {
        intro: "Management Studies introduces the principles and practices of managing organisations.",
        overview: "Students explore business functions, organisational behaviour and management decision-making.",
        subjects: [
            "Principles of Management",
            "Business Communication",
            "Organisational Behaviour",
            "Business Strategy",
            "Business Economics"
        ],
        skills: [
            "Communication",
            "Leadership",
            "Critical thinking",
            "Planning",
            "Teamwork"
        ],
        careers: [
            "Management Trainee",
            "Business Executive",
            "Administrative Executive",
            "Project Coordinator",
            "Business Development Executive"
        ],
        further: [
            "MBA",
            "Master's in Management",
            "Postgraduate business studies"
        ]
    }

};


// 5. GET HTML ELEMENTS

const universityCards = document.getElementById("university-cards");
const degreeGrid = document.getElementById("degree-grid");
const searchInput = document.getElementById("search-input");
const universityFilter = document.getElementById("university-filter");


// 6. CREATE UNIVERSITY CARDS

function createUniversityCards() {

    if (!universityCards) return;

    universityCards.innerHTML = "";

    Object.keys(universities).forEach(id => {

        const university = universities[id];

        const count = degrees.filter(
            degree => degree.university === id
        ).length;

        const card = document.createElement("div");

        card.className = "university-card";

        card.innerHTML = `
            <div class="university-icon">${university.icon}</div>
            <h3>${university.name}</h3>
            <p>${count} programmes</p>

            <button onclick="filterUniversity('${id}')">
                Explore Programmes
            </button>
        `;

        universityCards.appendChild(card);

    });

}


// 7. DISPLAY DEGREE CARDS

function renderDegrees() {

    if (!degreeGrid) return;

    degreeGrid.innerHTML = "";

    const searchTerm = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedUniversity = universityFilter
        ? universityFilter.value
        : "all";

    const filteredDegrees = degrees.filter(degree => {

        const universityName =
            universities[degree.university].name.toLowerCase();

        const matchesSearch =
            degree.title.toLowerCase().includes(searchTerm) ||
            universityName.includes(searchTerm);

        const matchesUniversity =
            selectedUniversity === "all" ||
            degree.university === selectedUniversity;

        return matchesSearch && matchesUniversity;

    });

    if (filteredDegrees.length === 0) {

        degreeGrid.innerHTML = `
            <p class="no-results">
                No programmes found. Try another search.
            </p>
        `;

        return;
    }

    filteredDegrees.forEach(degree => {

        const university = universities[degree.university];

        const card = document.createElement("div");

        card.className = "degree-card";

        card.innerHTML = `
            <span class="degree-university">
                ${university.short}
            </span>

            <h3>${degree.title}</h3>

            <p>${university.name}</p>

            <button onclick="showDegree('${degree.id}')">
                View Details →
            </button>
        `;

        degreeGrid.appendChild(card);

    });

}


// 8. FILTER BY UNIVERSITY

function filterUniversity(id) {

    if (universityFilter) {
        universityFilter.value = id;
    }

    renderDegrees();

    const section = document.getElementById("degrees");

    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }

}


// 9. DISPLAY DEGREE DETAILS

function showDegree(id) {

    const degree = degrees.find(item => item.id === id);

    if (!degree) return;

    const university = universities[degree.university];

    const category = getCategory(degree.title);

    const info =
        categoryInfo[category] ||
        categoryInfo["Management Studies"];

    const detailPage = document.getElementById("degree-details");
    const mainContent = document.getElementById("main-content");

    if (!detailPage || !mainContent) return;

    // Show details page

    mainContent.style.display = "none";
    detailPage.style.display = "block";

    // Basic information

    document.getElementById("detail-university").textContent =
        university.name;

    document.getElementById("detail-title").textContent =
        degree.title;

    document.getElementById("detail-intro").textContent =
        info.intro;

    document.getElementById("detail-overview").textContent =
        info.overview;


    // Duration and study structure

    document.getElementById("detail-duration").textContent =
        university.duration;

    document.getElementById("detail-structure").textContent =
        university.structure;


    // Entry requirements

    document.getElementById("detail-entry").textContent =
        "Admission is subject to the current UGC admission handbook and university selection criteria. Check the latest official requirements.";


    // Lists

    fillList("detail-subjects", info.subjects);
    fillList("detail-skills", info.skills);
    fillList("detail-careers", info.careers);
    fillList("detail-further", info.further);


    // Official university link

    const officialLink =
        document.getElementById("detail-official-link");

    if (officialLink) {

        officialLink.href = university.faculty;
        officialLink.textContent =
            "Visit " + university.name + " Official Faculty Website →";

        officialLink.style.display = "inline-block";

    }


    // Scroll to top

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// 10. FILL LISTS

function fillList(elementId, items) {

    const element = document.getElementById(elementId);

    if (!element) return;

    element.innerHTML = "";

    items.forEach(item => {

        const li = document.createElement("li");

        li.textContent = item;

        element.appendChild(li);

    });

}


// 11. CLOSE DEGREE DETAILS

function closeDegree() {

    const detailPage = document.getElementById("degree-details");
    const mainContent = document.getElementById("main-content");

    if (!detailPage || !mainContent) return;

    detailPage.style.display = "none";
    mainContent.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// 12. GO TO HOME

function goHome() {

    closeDegree();

    if (universityFilter) {
        universityFilter.value = "all";
    }

    if (searchInput) {
        searchInput.value = "";
    }

    renderDegrees();

}


// 13. EVENT LISTENERS

if (searchInput) {
    searchInput.addEventListener("input", renderDegrees);
}

if (universityFilter) {
    universityFilter.addEventListener("change", renderDegrees);
}


// 14. INITIALIZE WEBSITE

createUniversityCards();
renderDegrees();
