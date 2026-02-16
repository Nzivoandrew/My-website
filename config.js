/**
 * Portfolio Configuration
 * Update this file to customize your portfolio content
 */

const portfolioConfig = {
    // Personal Information
    personal: {
        name: "Andrew Muthiani Nzivo",
        title: "Entry-level ICT Graduate",
        tagline: "Entry-level ICT Graduate | Networking & Programming Enthusiast",
        bio: "I am an ICT graduate with a strong foundation in IT support, networking, and Linux administration. I thrive in solving technical challenges and building practical solutions through hands-on projects and programming.",
        email: "nzivoandrew99@gmail.com",
        phone: "+254 718 134 967",
        linkedin: "https://linkedin.com/in/nzivoandrew",
        github: "https://github.com",
        twitter: "https://twitter.com"
    },

    // Education
    education: [
        {
            degree: "Diploma in ICT",
            institution: "JKUAT",
            year: 2020,
            icon: "fas fa-graduation-cap"
        },
        {
            degree: "Bachelor's Degree in ICT",
            institution: "JKUAT",
            year: 2024,
            icon: "fas fa-book"
        }
    ],

    // Networking Skills
    networkingSkills: [
        { name: "IT Support & Help Desk", level: 85 },
        { name: "Network Setup & Troubleshooting", level: 80 },
        { name: "Cisco Packet Tracer", level: 75 },
        { name: "Linux System Administration", level: 80 },
        { name: "Cybersecurity Fundamentals", level: 70 }
    ],

    // Programming Skills
    programmingSkills: [
        { name: "Website Development", level: 85 },
        { name: "Data Annotation & Labeling", level: 80 },
        { name: "Data Analysis & Visualization", level: 75 },
        { name: "Virtualization & Lab Environments", level: 80 }
    ],

    // Networking Projects
    networkingProjects: [
        {
            title: "Small Office Network Design",
            tech: "Cisco Packet Tracer",
            description: "Designed and implemented a complete small office network topology with VLAN configuration, routing, and security measures.",
            icon: "fas fa-sitemap",
            tags: ["Networking", "Cisco"]
        },
        {
            title: "Linux Administration Home Lab",
            tech: "Ubuntu Server, SSH, LAMP Stack",
            description: "Built a comprehensive Linux lab environment for system administration, user management, and service configuration.",
            icon: "fas fa-terminal",
            tags: ["Linux", "Administration"]
        },
        {
            title: "Virtualization & System Recovery",
            tech: "VMware, VirtualBox, Backup",
            description: "Implemented virtual environments for testing, system recovery procedures, and disaster recovery planning.",
            icon: "fas fa-database",
            tags: ["Virtualization", "Recovery"]
        }
    ],

    // Programming Projects
    programmingProjects: [
        {
            title: "Portfolio Website",
            tech: "HTML, CSS, JavaScript",
            description: "Modern, responsive personal portfolio showcasing skills and projects with smooth animations and interactive elements.",
            icon: "fas fa-globe",
            tags: ["Web", "Frontend"],
            url: "#"
        },
        {
            title: "Cougars Web App",
            tech: "React, Firebase",
            description: "Interactive web application with user authentication, real-time database, and dynamic content management.",
            icon: "fas fa-paw",
            tags: ["React", "Firebase"],
            url: "#"
        },
        {
            title: "Apartment Management System",
            tech: "Python, Django, PostgreSQL",
            description: "Full-stack application for managing apartment rentals, payments, and tenant information with admin dashboard.",
            icon: "fas fa-building",
            tags: ["Backend", "Full-Stack"],
            url: "#"
        },
        {
            title: "Hotel POS System",
            tech: "Java, MySQL",
            description: "Point of Sale system for hotel management with inventory tracking, billing, and reporting capabilities.",
            icon: "fas fa-utensils",
            tags: ["Java", "Database"],
            url: "#"
        },
        {
            title: "Homestead Helper",
            tech: "React Native, Firebase",
            description: "Mobile application to help homesteaders manage crops, livestock, and farm activities with scheduling features.",
            icon: "fas fa-leaf",
            tags: ["Mobile", "React Native"],
            url: "#"
        },
        {
            title: "Digital Builder Pros",
            tech: "Vue.js, Node.js",
            description: "Web platform for construction professionals to manage projects, team collaboration, and resource allocation.",
            icon: "fas fa-hammer",
            tags: ["Vue.js", "Full-Stack"],
            url: "#"
        }
    ],

    // Color Theme
    theme: {
        primaryBlue: "#0066cc",
        secondaryBlue: "#0052a3",
        accentGreen: "#00b366",
        lightGreen: "#00d980",
        white: "#ffffff",
        lightBg: "#f5f7fa",
        darkText: "#1a1a1a",
        grayText: "#666666"
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioConfig;
}
