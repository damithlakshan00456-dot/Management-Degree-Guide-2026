// ============================================
// DEGREEGUIDE - DEGREE DATABASE
// 27 selected programme entries
// ============================================

const universities = {
    colombo: {
      name: "University of Colombo",
      short: "UOC",
      icon: "🏛️",
      description: "Explore management-related programmes offered by the University of Colombo.",
      website: "https://cmb.ac.lk/"
    },
  
    sjp: {
      name: "University of Sri Jayewardenepura",
      short: "USJ",
      icon: "🎓",
      description: "Explore programmes offered by the Faculty of Management Studies and Commerce.",
      website: "https://www.sjp.ac.lk/"
    },
  
    kelaniya: {
      name: "University of Kelaniya",
      short: "UOK",
      icon: "📚",
      description: "Explore selected commerce and management-related programmes.",
      website: "https://www.kln.ac.lk/"
    }
  };
  
  
  // ============================================
  // CAREER INFORMATION BY SUBJECT AREA
  // These are illustrative career directions.
  // They are NOT guaranteed employment outcomes.
  // ============================================
  
  const careerData = {
  
    accounting: {
      category: "Accounting",
      intro: "Accounting focuses on recording, analysing and communicating financial information. It can be useful in businesses, financial institutions and professional services.",
      overview: "Students interested in accounting may explore financial reporting, management accounting, taxation, auditing and business finance. Exact subjects depend on the university curriculum.",
      subjects: [
        "Financial accounting",
        "Management accounting",
        "Auditing concepts",
        "Taxation concepts",
        "Business finance",
        "Financial reporting"
      ],
      careers: [
        "Accounts Assistant",
        "Audit Associate",
        "Accounts Executive",
        "Finance Executive",
        "Management Accounting Assistant",
        "Financial Reporting Assistant"
      ],
      international: [
        "Accounting Associate in international companies",
        "Audit and assurance support roles",
        "Accounts payable or receivable roles",
        "Financial reporting support",
        "Shared services finance roles"
      ],
      skills: [
        "Excel and spreadsheet skills",
        "Financial statement understanding",
        "Attention to detail",
        "Analytical thinking",
        "Communication",
        "Accounting software awareness"
      ],
      qualifications: [
        "CA Sri Lanka",
        "ACCA",
        "CIMA",
        "Other relevant accounting qualifications"
      ],
      europe: "Accounting-related roles exist in many European countries. However, local accounting rules, tax systems, language requirements and professional-body requirements differ. Some international companies recruit for finance support roles, but a Sri Lankan degree does not automatically provide professional recognition in every country."
    },
  
    finance: {
      category: "Finance",
      intro: "Finance focuses on how individuals and organisations manage money, investments, financial risks and funding decisions.",
      overview: "This area may introduce financial markets, investment analysis, corporate finance, banking and risk management. The exact curriculum should be checked in the university handbook.",
      subjects: [
        "Corporate finance",
        "Investment analysis",
        "Financial markets",
        "Banking",
        "Risk management",
        "Financial management"
      ],
      careers: [
        "Banking Associate",
        "Finance Executive",
        "Credit Analyst Trainee",
        "Investment Operations Assistant",
        "Treasury Assistant",
        "Financial Analyst Trainee"
      ],
      international: [
        "Financial operations roles",
        "Banking support roles",
        "Investment operations",
        "Credit and risk support",
        "Corporate finance support"
      ],
      skills: [
        "Financial analysis",
        "Excel and financial modelling",
        "Numerical reasoning",
        "Data interpretation",
        "Risk awareness",
        "Professional communication"
      ],
      qualifications: [
        "CFA programme, where relevant",
        "ACCA or CIMA, depending on career direction",
        "Banking and finance certifications",
        "Data analysis qualifications"
      ],
      europe: "Finance opportunities exist in international banks, financial services and multinational companies. Employers may require relevant experience, technical skills, language ability and work authorisation. Regulated financial activities can have additional country-specific requirements."
    },
  
    marketing: {
      category: "Marketing",
      intro: "Marketing focuses on understanding customers, developing brands, communicating value and helping organisations reach their target markets.",
      overview: "Students may explore consumer behaviour, branding, market research, advertising, digital marketing and marketing strategy.",
      subjects: [
        "Marketing principles",
        "Consumer behaviour",
        "Brand management",
        "Market research",
        "Digital marketing",
        "Marketing communication"
      ],
      careers: [
        "Marketing Executive",
        "Digital Marketing Assistant",
        "Brand Assistant",
        "Market Research Assistant",
        "Social Media Executive",
        "Sales and Marketing Executive"
      ],
      international: [
        "Digital Marketing Executive",
        "Marketing Coordinator",
        "Content Marketing Assistant",
        "Brand Support Specialist",
        "Market Research Analyst"
      ],
      skills: [
        "Content creation",
        "Digital advertising knowledge",
        "Communication",
        "Market research",
        "Data analysis",
        "Creative problem solving"
      ],
      qualifications: [
        "CIM qualifications",
        "Google digital marketing courses",
        "Meta marketing certifications",
        "Analytics and SEO training"
      ],
      europe: "Marketing roles are available across European industries. Digital marketing, analytics and content skills can be useful, but local language and cultural knowledge are often important, particularly for customer-facing positions."
    },
  
    hr: {
      category: "Human Resource Management",
      intro: "Human Resource Management focuses on people in organisations, including recruitment, employee development, performance and workplace relations.",
      overview: "This field may introduce recruitment, training, organisational behaviour, employment relations and human resource strategy.",
      subjects: [
        "Human resource management",
        "Organisational behaviour",
        "Recruitment and selection",
        "Training and development",
        "Performance management",
        "Employment relations"
      ],
      careers: [
        "HR Assistant",
        "HR Executive",
        "Recruitment Coordinator",
        "Training and Development Assistant",
        "Talent Acquisition Assistant",
        "HR Operations Executive"
      ],
      international: [
        "HR Operations Assistant",
        "Recruitment Coordinator",
        "Talent Acquisition Associate",
        "Learning and Development Assistant",
        "People Operations Assistant"
      ],
      skills: [
        "Communication",
        "Conflict resolution",
        "People management",
        "Organisation",
        "HR information systems",
        "Employment law awareness"
      ],
      qualifications: [
        "CIPM Sri Lanka qualifications",
        "CIPD qualifications",
        "HR analytics courses",
        "People management certifications"
      ],
      europe: "HR roles are available in European companies, but employment law and workplace practices differ by country. Local language skills are particularly useful for recruitment, employee relations and HR advisory positions."
    },
  
    business: {
      category: "Business Administration",
      intro: "Business Administration provides a broad understanding of how organisations operate and make decisions.",
      overview: "This area may cover management, strategy, operations, marketing, finance, human resources and organisational decision-making.",
      subjects: [
        "Principles of management",
        "Business strategy",
        "Organisational behaviour",
        "Business communication",
        "Operations management",
        "Business research"
      ],
      careers: [
        "Management Trainee",
        "Business Development Executive",
        "Operations Executive",
        "Project Coordinator",
        "Administrative Executive",
        "Business Support Analyst"
      ],
      international: [
        "Business Operations Associate",
        "Management Trainee",
        "Project Support Officer",
        "Business Development Associate",
        "Operations Coordinator"
      ],
      skills: [
        "Leadership",
        "Communication",
        "Business analysis",
        "Project coordination",
        "Problem solving",
        "Digital literacy"
      ],
      qualifications: [
        "Project management certifications",
        "MBA or relevant postgraduate study",
        "Business analytics courses",
        "Professional communication training"
      ],
      europe: "Business administration graduates may apply for a range of business support and operations positions. Employers generally assess the candidate's experience, skills, language ability and eligibility to work in the country."
    },
  
    economics: {
      category: "Business Economics",
      intro: "Business Economics applies economic thinking to business decisions, markets, policy and resource allocation.",
      overview: "Students may explore microeconomics, macroeconomics, business statistics, market structures and economic analysis.",
      subjects: [
        "Microeconomics",
        "Macroeconomics",
        "Business economics",
        "Statistics",
        "Economic policy",
        "Research methods"
      ],
      careers: [
        "Research Assistant",
        "Business Analyst Trainee",
        "Economic Research Assistant",
        "Market Research Executive",
        "Planning Assistant",
        "Data Analyst Trainee"
      ],
      international: [
        "Economic Research Assistant",
        "Business Research Analyst",
        "Market Intelligence Assistant",
        "Policy Research Support",
        "Data and Reporting Associate"
      ],
      skills: [
        "Economic reasoning",
        "Statistics",
        "Excel",
        "Research",
        "Data interpretation",
        "Report writing"
      ],
      qualifications: [
        "Data analytics training",
        "Economics postgraduate study",
        "Statistics courses",
        "Research and policy analysis training"
      ],
      europe: "Economics-related opportunities may exist in research organisations, consulting firms and businesses. Analytical ability, relevant postgraduate study and language skills can be important for specialised positions."
    },
  
    internationalBusiness: {
      category: "International Business",
      intro: "International Business explores how organisations operate across national borders and manage global business activities.",
      overview: "This area may cover international trade, global strategy, cross-cultural management, international marketing and global supply chains.",
      subjects: [
        "International business",
        "International trade",
        "Global marketing",
        "Cross-cultural management",
        "International finance",
        "Global supply chains"
      ],
      careers: [
        "Export Executive",
        "Import Coordinator",
        "International Business Assistant",
        "Business Development Executive",
        "Trade Operations Assistant",
        "Supply Chain Coordinator"
      ],
      international: [
        "International Trade Coordinator",
        "Global Business Operations Associate",
        "Export and Import Executive",
        "International Sales Coordinator",
        "Supply Chain Operations Associate"
      ],
      skills: [
        "Cross-cultural communication",
        "Business English",
        "Negotiation",
        "International market research",
        "Logistics awareness",
        "Problem solving"
      ],
      qualifications: [
        "International trade courses",
        "Supply chain qualifications",
        "Logistics certifications",
        "Business language training"
      ],
      europe: "International business knowledge can be relevant to global companies and trade-related organisations. Work authorisation, language ability and knowledge of regional regulations remain important."
    },
  
    hospitality: {
      category: "Hospitality and Tourism",
      intro: "Hospitality and leisure management focuses on services, guest experiences, tourism and the operation of hospitality organisations.",
      overview: "This area may introduce hotel operations, tourism management, service quality, events and hospitality marketing.",
      subjects: [
        "Hospitality management",
        "Tourism management",
        "Service quality",
        "Hotel operations",
        "Event management",
        "Hospitality marketing"
      ],
      careers: [
        "Hotel Operations Executive",
        "Guest Relations Executive",
        "Tour Operations Assistant",
        "Events Coordinator",
        "Front Office Executive",
        "Hospitality Management Trainee"
      ],
      international: [
        "Guest Services Associate",
        "Hotel Operations Coordinator",
        "Events Assistant",
        "Tourism Operations Assistant",
        "Hospitality Management Trainee"
      ],
      skills: [
        "Customer service",
        "Communication",
        "Foreign languages",
        "Teamwork",
        "Problem solving",
        "Service management"
      ],
      qualifications: [
        "Hospitality management certifications",
        "Tourism qualifications",
        "Foreign language courses",
        "Event management training"
      ],
      europe: "Hospitality and tourism jobs are available in many European destinations. Requirements vary by role and country. Language ability, practical experience and permission to work are important considerations."
    },
  
    managementStudies: {
      category: "Management and Organisation",
      intro: "Management and Organisation Studies explores how people, structures and processes work together within organisations.",
      overview: "Students may explore organisational behaviour, management theory, leadership, strategy and organisational development.",
      subjects: [
        "Management theory",
        "Organisational behaviour",
        "Leadership",
        "Strategic management",
        "Organisational development",
        "Business research"
      ],
      careers: [
        "Management Trainee",
        "Administrative Executive",
        "Project Coordinator",
        "Operations Executive",
        "Organisational Development Assistant",
        "Business Support Executive"
      ],
      international: [
        "Business Operations Associate",
        "Project Support Coordinator",
        "Management Trainee",
        "Organisation Development Assistant",
        "Administrative Coordinator"
      ],
      skills: [
        "Leadership",
        "Teamwork",
        "Communication",
        "Critical thinking",
        "Project coordination",
        "Business analysis"
      ],
      qualifications: [
        "Project management training",
        "Human resource qualifications",
        "MBA or postgraduate study",
        "Leadership development courses"
      ],
      europe: "Organisational and management skills are relevant to many industries. International opportunities depend on experience, language skills, role requirements and the right to work in the destination country."
    },
  
    operations: {
      category: "Operations and Technology Management",
      intro: "Operations and Technology Management focuses on improving organisational processes through effective resource and technology management.",
      overview: "This area may introduce operations strategy, process improvement, quality management, supply chains and business technology.",
      subjects: [
        "Operations management",
        "Quality management",
        "Supply chain management",
        "Process improvement",
        "Technology management",
        "Project management"
      ],
      careers: [
        "Operations Executive",
        "Supply Chain Assistant",
        "Quality Assurance Executive",
        "Process Improvement Assistant",
        "Production Planning Assistant",
        "Operations Analyst Trainee"
      ],
      international: [
        "Operations Coordinator",
        "Supply Chain Associate",
        "Process Analyst",
        "Quality Operations Assistant",
        "Production Planning Associate"
      ],
      skills: [
        "Process analysis",
        "Excel and reporting",
        "Project management",
        "Problem solving",
        "Quality awareness",
        "Digital tools"
      ],
      qualifications: [
        "Supply chain qualifications",
        "Lean and quality management training",
        "Project management certifications",
        "Business analytics courses"
      ],
      europe: "Operations and supply chain functions are important across European industries. Employers may value process knowledge, analytical ability, digital tools and relevant work experience."
    },
  
    entrepreneurship: {
      category: "Entrepreneurship",
      intro: "Entrepreneurship focuses on identifying opportunities, developing business ideas and building sustainable ventures.",
      overview: "Students may explore innovation, business planning, small business management, entrepreneurial finance and new venture development.",
      subjects: [
        "Entrepreneurship",
        "Business planning",
        "Innovation management",
        "Small business management",
        "Entrepreneurial finance",
        "Marketing for startups"
      ],
      careers: [
        "Business Development Executive",
        "Startup Operations Associate",
        "Small Business Coordinator",
        "Innovation Assistant",
        "Business Support Executive",
        "Entrepreneur or Founder"
      ],
      international: [
        "Startup Operations Associate",
        "Business Development Associate",
        "Innovation Project Assistant",
        "Small Business Consultant Assistant",
        "Venture Support Associate"
      ],
      skills: [
        "Opportunity identification",
        "Business planning",
        "Financial literacy",
        "Communication",
        "Innovation",
        "Digital marketing"
      ],
      qualifications: [
        "Startup and innovation programmes",
        "Business analytics courses",
        "Project management training",
        "Entrepreneurship development programmes"
      ],
      europe: "Entrepreneurship can support work in startups and innovation-focused organisations. Starting a business or working as an entrepreneur in another country may involve specific immigration, registration and funding rules."
    },
  
    estate: {
      category: "Estate Management and Valuation",
      intro: "Estate Management and Valuation relates to property, land, real estate markets, valuation and property management.",
      overview: "Students may explore property markets, valuation principles, land economics, property law and real estate management.",
      subjects: [
        "Property valuation",
        "Real estate management",
        "Land economics",
        "Property law",
        "Property investment",
        "Real estate markets"
      ],
      careers: [
        "Valuation Assistant",
        "Property Management Executive",
        "Real Estate Research Assistant",
        "Property Consultant Assistant",
        "Estate Management Assistant",
        "Property Operations Executive"
      ],
      international: [
        "Property Management Assistant",
        "Real Estate Research Associate",
        "Property Operations Coordinator",
        "Valuation Support Assistant",
        "Real Estate Administration Associate"
      ],
      skills: [
        "Property market research",
        "Numerical analysis",
        "Report writing",
        "Communication",
        "Research skills",
        "Property software awareness"
      ],
      qualifications: [
        "Relevant valuation and surveying professional pathways",
        "Real estate management training",
        "Property investment courses",
        "GIS and property data skills"
      ],
      europe: "Property valuation and real estate work are often influenced by national laws, local standards and professional requirements. Recognition of qualifications and the right to practise must be checked in the specific country."
    },
  
    bis: {
      category: "Business Information Systems",
      intro: "Business Information Systems connects business processes with information technology and digital systems.",
      overview: "This field may cover business systems, databases, information management, systems analysis and technology-supported business processes.",
      subjects: [
        "Information systems",
        "Database management",
        "Systems analysis",
        "Business process management",
        "IT project management",
        "Business analytics"
      ],
      careers: [
        "Business Analyst Trainee",
        "Systems Support Analyst",
        "IT Project Coordinator",
        "Business Systems Assistant",
        "Data Reporting Assistant",
        "Application Support Associate"
      ],
      international: [
        "Business Analyst Associate",
        "Systems Support Analyst",
        "IT Operations Associate",
        "Business Intelligence Assistant",
        "Application Support Analyst"
      ],
      skills: [
        "Excel and data analysis",
        "Database concepts",
        "SQL fundamentals",
        "Systems thinking",
        "Documentation",
        "Communication"
      ],
      qualifications: [
        "SQL and database courses",
        "Power BI or similar analytics training",
        "Business analysis certifications",
        "Project management qualifications"
      ],
      europe: "Business systems and analytics skills are useful across many industries. Technical ability, practical projects, experience and work authorisation can influence international opportunities."
    },
  
    commerce: {
      category: "Commerce",
      intro: "Commerce provides a broad understanding of business activities, markets, trade and organisational functions.",
      overview: "Commerce-related studies may introduce accounting, economics, finance, marketing, management and business law.",
      subjects: [
        "Business management",
        "Accounting",
        "Economics",
        "Business law",
        "Marketing",
        "Business statistics"
      ],
      careers: [
        "Business Executive",
        "Accounts Assistant",
        "Banking Associate",
        "Administrative Executive",
        "Sales Executive",
        "Business Development Assistant"
      ],
      international: [
        "Business Support Associate",
        "Finance Operations Assistant",
        "Trade Operations Assistant",
        "Sales Coordinator",
        "Business Administration Associate"
      ],
      skills: [
        "Business communication",
        "Numeracy",
        "Excel",
        "Commercial awareness",
        "Problem solving",
        "Teamwork"
      ],
      qualifications: [
        "Accounting qualifications, if relevant",
        "Banking and finance courses",
        "Business analytics training",
        "Professional communication courses"
      ],
      europe: "Commerce provides broad business knowledge, but career outcomes depend on the student's chosen specialisation, experience and additional skills. Country-specific employment and qualification requirements should be checked."
    },
  
    businessTechnology: {
      category: "Business Technology",
      intro: "Business Technology explores the use of technology to improve business processes, services and organisational performance.",
      overview: "Students may explore business systems, digital operations, information management, technology applications and business process improvement.",
      subjects: [
        "Business technology",
        "Information systems",
        "Digital business",
        "Business process management",
        "Data management",
        "Technology applications"
      ],
      careers: [
        "Business Systems Assistant",
        "Digital Operations Executive",
        "IT Project Assistant",
        "Business Support Analyst",
        "Process Improvement Assistant",
        "Technology Support Coordinator"
      ],
      international: [
        "Digital Operations Associate",
        "Business Systems Support",
        "IT Project Coordinator",
        "Business Process Analyst",
        "Technology Operations Assistant"
      ],
      skills: [
        "Digital literacy",
        "Excel and reporting",
        "Systems thinking",
        "Data handling",
        "Communication",
        "Problem solving"
      ],
      qualifications: [
        "Data analytics courses",
        "Business information systems training",
        "Project management certifications",
        "Digital business courses"
      ],
      europe: "Digital business skills can be relevant to international employers. Practical experience, technical ability, communication and country-specific work requirements remain important."
    },
  
    publicManagement: {
      category: "Public Management",
      intro: "Public Management focuses on managing public organisations, public services, policy implementation and institutional performance.",
      overview: "This area may cover public administration, governance, public policy, organisational management and public sector planning.",
      subjects: [
        "Public administration",
        "Public policy",
        "Governance",
        "Public sector management",
        "Development management",
        "Public finance concepts"
      ],
      careers: [
        "Administrative Officer",
        "Project Assistant",
        "Programme Assistant",
        "Research Assistant",
        "Development Sector Assistant",
        "Public Sector Management Support"
      ],
      international: [
        "Programme Assistant",
        "Development Project Coordinator",
        "Research Support Officer",
        "NGO Administration Associate",
        "Policy Research Assistant"
      ],
      skills: [
        "Report writing",
        "Research",
        "Communication",
        "Policy analysis",
        "Project coordination",
        "Public administration knowledge"
      ],
      qualifications: [
        "Public policy postgraduate study",
        "Development studies courses",
        "Project management qualifications",
        "Research methods training"
      ],
      europe: "Public administration roles in Europe can have country-specific citizenship, language and eligibility requirements. International development organisations and NGOs may offer different routes, depending on their recruitment criteria."
    }
  };
  
  
  // ============================================
  // DEGREE PROGRAMME DATABASE
  // ============================================
  
  const degrees = [
  
    // UNIVERSITY OF COLOMBO - 8
  
    { id: "c1", university: "colombo", title: "BBA Accounting", category: "accounting", description: "Explore accounting, financial reporting and business finance." },
  
    { id: "c2", university: "colombo", title: "BBA Business Economics", category: "economics", description: "Explore economics and its application to business decisions." },
  
    { id: "c3", university: "colombo", title: "BBA Finance", category: "finance", description: "Explore financial management, investment and financial markets." },
  
    { id: "c4", university: "colombo", title: "BBA Hospitality and Leisure Management", category: "hospitality", description: "Explore hospitality, tourism and service management." },
  
    { id: "c5", university: "colombo", title: "BBA Human Resource Management", category: "hr", description: "Explore recruitment, employee development and people management." },
  
    { id: "c6", university: "colombo", title: "BBA International Business", category: "internationalBusiness", description: "Explore global business, international trade and cross-cultural management." },
  
    { id: "c7", university: "colombo", title: "BBA Management and Organization Studies", category: "managementStudies", description: "Explore organisations, leadership and management." },
  
    { id: "c8", university: "colombo", title: "BBA Marketing", category: "marketing", description: "Explore branding, customer behaviour and marketing strategy." },
  
  
    // UNIVERSITY OF SRI JAYEWARDENEPURA - 12
  
    { id: "s1", university: "sjp", title: "BSc Honours Accounting", category: "accounting", description: "Explore accounting, auditing and financial reporting." },
  
    { id: "s2", university: "sjp", title: "BSc Honours Business Administration", category: "business", description: "Explore broad business and organisational management." },
  
    { id: "s3", university: "sjp", title: "BSc Honours Business Administration (Business Economics)", category: "economics", description: "Explore economics and business decision-making." },
  
    { id: "s4", university: "sjp", title: "BCom Honours", category: "commerce", description: "Explore commerce and a broad range of business disciplines." },
  
    { id: "s5", university: "sjp", title: "BSc Honours Operations and Technology Management", category: "operations", description: "Explore operations, technology and process improvement." },
  
    { id: "s6", university: "sjp", title: "BSc Honours Entrepreneurship", category: "entrepreneurship", description: "Explore innovation, startups and business development." },
  
    { id: "s7", university: "sjp", title: "BSc Honours Estate Management and Valuation", category: "estate", description: "Explore property, real estate and valuation." },
  
    { id: "s8", university: "sjp", title: "BSc Honours Finance", category: "finance", description: "Explore financial markets, investment and corporate finance." },
  
    { id: "s9", university: "sjp", title: "BSc Honours Human Resource Management", category: "hr", description: "Explore people management and organisational development." },
  
    { id: "s10", university: "sjp", title: "BSc Honours Business Information Systems", category: "bis", description: "Explore the connection between business and information technology." },
  
    { id: "s11", university: "sjp", title: "BSc Honours Marketing Management", category: "marketing", description: "Explore marketing strategy, branding and consumer behaviour." },
  
    { id: "s12", university: "sjp", title: "BSc Honours Management (Public)", category: "publicManagement", description: "Explore public administration and public sector management." },
  
  
    // UNIVERSITY OF KELANIYA - 7
  
    { id: "k1", university: "kelaniya", title: "BBM Accountancy", category: "accounting", description: "Explore accounting and financial information for organisations." },
  
    { id: "k2", university: "kelaniya", title: "BBM Finance", category: "finance", description: "Explore finance, banking and financial decision-making." },
  
    { id: "k3", university: "kelaniya", title: "BBM Human Resource", category: "hr", description: "Explore human resources and people management." },
  
    { id: "k4", university: "kelaniya", title: "BBM Marketing", category: "marketing", description: "Explore marketing, customers and brand development." },
  
    { id: "k5", university: "kelaniya", title: "BCom Special", category: "commerce", description: "Explore commerce and a broad range of business subjects." },
  
    { id: "k6", university: "kelaniya", title: "BCom Special Business Technology", category: "businessTechnology", description: "Explore business processes and technology applications." },
  
    { id: "k7", university: "kelaniya", title: "BCom Special Entrepreneurship", category: "entrepreneurship", description: "Explore business creation, innovation and entrepreneurship." }
  
  ];
  
  
  // ============================================
  // DOM ELEMENTS
  // ============================================
  
  const universityCards = document.getElementById("university-cards");
  const degreeGrid = document.getElementById("degree-grid");
  const searchInput = document.getElementById("search-input");
  const universityFilter = document.getElementById("university-filter");
  const resultsCount = document.getElementById("results-count");
  const noResults = document.getElementById("no-results");
  
  
  // ============================================
  // RENDER UNIVERSITY CARDS
  // ============================================
  
  function renderUniversities() {
  
    universityCards.innerHTML = "";
  
    Object.entries(universities).forEach(([key, university]) => {
  
      const count = degrees.filter(degree => degree.university === key).length;
  
      const card = document.createElement("article");
      card.className = "university-card";
  
      card.innerHTML = `
        <div class="uni-icon">${university.icon}</div>
        <h3>${university.name}</h3>
        <p>${university.description}</p>
        <p><strong>${count} selected programmes</strong></p>
        <button onclick="filterByUniversity('${key}')">
          Explore programmes →
        </button>
      `;
  
      universityCards.appendChild(card);
    });
  }
  
  
  // ============================================
  // RENDER DEGREE CARDS
  // ============================================
  
  function renderDegrees() {
  
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedUniversity = universityFilter.value;
  
    const filteredDegrees = degrees.filter(degree => {
  
      const category = careerData[degree.category];
  
      const searchContent = [
        degree.title,
        degree.description,
        universities[degree.university].name,
        category.category,
        ...category.careers,
        ...category.international,
        ...category.subjects
      ].join(" ").toLowerCase();
  
      const matchesSearch = searchContent.includes(searchTerm);
  
      const matchesUniversity =
        selectedUniversity === "all" ||
        degree.university === selectedUniversity;
  
      return matchesSearch && matchesUniversity;
    });
  
    degreeGrid.innerHTML = "";
  
    filteredDegrees.forEach(degree => {
  
      const university = universities[degree.university];
  
      const card = document.createElement("article");
      card.className = "degree-card";
  
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", `View details for ${degree.title}`);
  
      card.innerHTML = `
        <div class="degree-university">${university.name}</div>
        <h3>${degree.title}</h3>
        <p>${degree.description}</p>
        <div class="card-bottom">
          <span>${careerData[degree.category].category}</span>
          <span class="card-arrow">↗</span>
        </div>
      `;
  
      card.addEventListener("click", () => showDegree(degree.id));
  
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          showDegree(degree.id);
        }
      });
  
      degreeGrid.appendChild(card);
    });
  
    resultsCount.textContent =
      `${filteredDegrees.length} programme${filteredDegrees.length === 1 ? "" : "s"} found`;
  
    noResults.hidden = filteredDegrees.length !== 0;
  }
  
  
  // ============================================
  // UNIVERSITY FILTER BUTTON
  // ============================================
  
  function filterByUniversity(universityKey) {
  
    universityFilter.value = universityKey;
    searchInput.value = "";
  
    renderDegrees();
  
    document.getElementById("degrees").scrollIntoView({
      behavior: "smooth"
    });
  }
  
  
  // ============================================
  // HELPER: FILL A LIST
  // ============================================
  
  function fillList(elementId, items) {
  
    const element = document.getElementById(elementId);
  
    element.innerHTML = "";
  
    items.forEach(item => {
  
      const li = document.createElement("li");
      li.textContent = item;
  
      element.appendChild(li);
    });
  }
  
  
  // ============================================
  // SHOW DEGREE DETAILS
  // ============================================
  
  function showDegree(degreeId) {
  
    const degree = degrees.find(item => item.id === degreeId);
  
    if (!degree) return;
  
    const university = universities[degree.university];
    const info = careerData[degree.category];
  
    document.getElementById("home-page").hidden = true;
    document.getElementById("degree-details").hidden = false;
  
    document.getElementById("detail-university").textContent =
      university.name;
  
    document.getElementById("detail-title").textContent =
      degree.title;
  
    document.getElementById("detail-intro").textContent =
      info.intro;
  
    document.getElementById("detail-category").textContent =
      info.category;
  
    document.getElementById("detail-duration").textContent =
      "Check current programme handbook";
  
    document.getElementById("detail-overview").textContent =
      info.overview;
  
    document.getElementById("detail-europe").textContent =
      info.europe;
  
    document.getElementById("detail-entry").textContent =
      "Admission requirements, subject combinations, minimum results and selection criteria may change. Refer to the latest University Grants Commission admissions handbook and the relevant university's official programme information.";
  
    document.getElementById("detail-duration-note").textContent =
      "The duration may differ between programmes and academic years. Check the latest official degree handbook or programme regulations.";
  
    document.getElementById("detail-official-link").href =
      university.website;
  
    fillList("detail-subjects", info.subjects);
    fillList("detail-careers", info.careers);
    fillList("detail-international", info.international);
    fillList("detail-skills", info.skills);
    fillList("detail-qualifications", info.qualifications);
  
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
  
  
  // ============================================
  // CLOSE DEGREE DETAILS
  // ============================================
  
  function closeDegree() {
  
    document.getElementById("degree-details").hidden = true;
    document.getElementById("home-page").hidden = false;
  
    window.scrollTo({
      top: document.getElementById("degrees").offsetTop - 75,
      behavior: "smooth"
    });
  }
  
  
  // ============================================
  // GO HOME
  // ============================================
  
  function goHome() {
  
    document.getElementById("degree-details").hidden = true;
    document.getElementById("home-page").hidden = false;
  
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
  
  
  // ============================================
  // SEARCH AND FILTER EVENTS
  // ============================================
  
  searchInput.addEventListener("input", renderDegrees);
  
  universityFilter.addEventListener("change", renderDegrees);
  
  
  // ============================================
  // MOBILE NAVIGATION
  // ============================================
  
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelector(".nav-links");
  
  mobileMenu.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
  
  
  // ============================================
  // INITIALISE WEBSITE
  // ============================================
  
  renderUniversities();
  renderDegrees();
  
  console.log("DegreeGuide loaded successfully.");
  console.log("Total degree programmes:", degrees.length);
