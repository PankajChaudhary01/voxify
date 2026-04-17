import React from 'react';

// --- NEW DESIGN STYLES: FUTURISTIC GEOMETRIC LIGHT MODE ---
const homePageStyles = `
  :root {
    --theme-font-sans-serif: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

    /* Core Light Palette */
    --theme-background-base: #FFFFFF;     /* Pure White */
    --theme-surface-1: #F8F9FA;         /* Very Light Gray - Bootstrap's light */
    --theme-surface-2: #F0F2F5;         /* Slightly Off-White / Alternative Light Surface */
    
    --theme-text-primary: #212529;        /* Dark Gray - Bootstrap's default text */
    --theme-text-secondary: #6C757D;      /* Medium Gray - Bootstrap's muted text */
    --theme-text-headings: #1A202C;       /* Near Black - Tailwind's gray-900 (for punchier headings) */
    
    --theme-accent-primary: #22D3EE;        /* Vivid Cyan (Kept from Dark) */
    --theme-accent-primary-rgb: 34, 211, 238;
    --theme-accent-primary-darker: #1BA9BB;
    --theme-accent-primary-subtle-bg: rgba(var(--theme-accent-primary-rgb), 0.1); /* For subtle highlights */
    --theme-accent-text-on-primary: #1A202C; /* Dark text on cyan buttons */

    --theme-border-subtle: #DEE2E6;       /* Light Gray Border - Bootstrap's border-color */
    --theme-border-highlight: var(--theme-accent-primary);

    --theme-border-radius: 0.375rem; /* 6px */
    --theme-border-radius-lg: 0.5rem;  /* 8px */

    /* Shadows for Light Theme */
    --theme-shadow-card: 0px 4px 12px rgba(26, 32, 44, 0.06); /* Subtle shadow with theme-text-headings color */
    --theme-shadow-card-hover: 0px 7px 20px rgba(26, 32, 44, 0.1);
    --theme-shadow-interactive: 0 0 0 0.25rem rgba(var(--theme-accent-primary-rgb), 0.25); /* Focus rings */


    /* Bootstrap Variable Overrides for Light Theme */
    --bs-body-color: var(--theme-text-primary);
    --bs-body-bg: var(--theme-background-base);
    --bs-border-color: var(--theme-border-subtle);
    --bs-border-radius: var(--theme-border-radius);
    --bs-primary: var(--theme-accent-primary); /* BS Primary is now our Accent */
    --bs-primary-rgb: var(--theme-accent-primary-rgb);

    --bs-primary-bg-subtle: var(--theme-accent-primary-subtle-bg);
    --bs-primary-text-emphasis: var(--theme-accent-primary-darker); /* Darker cyan text for subtle bg */
    
    --bs-secondary-bg-subtle: #E9ECEF; /* Based on a light gray */
    --bs-secondary-text-emphasis: #495057;
    --bs-success-bg-subtle: rgba(40, 167, 69, 0.1); /* Bootstrap Green */
    --bs-success-text-emphasis: #198754; 
    --bs-info-bg-subtle: var(--theme-accent-primary-subtle-bg);
    --bs-info-text-emphasis: var(--theme-accent-primary-darker);
    --bs-warning-bg-subtle: rgba(255, 193, 7, 0.1); /* Bootstrap Yellow */
    --bs-warning-text-emphasis: #FFB200; 

    --bs-link-color: var(--theme-accent-primary-darker); /* Darker cyan for better contrast on white */
    --bs-link-hover-color: var(--theme-accent-primary);
  }

  .voxify-homepage-wrapper {
    font-family: var(--theme-font-sans-serif);
    color: var(--theme-text-primary);
    background-color: var(--theme-background-base);
    overflow-x: hidden;
  }

  .voxify-homepage-wrapper h1, .voxify-homepage-wrapper h2, .voxify-homepage-wrapper h3, 
  .voxify-homepage-wrapper h4, .voxify-homepage-wrapper h5, .voxify-homepage-wrapper h6 {
    color: var(--theme-text-headings);
    font-weight: 600;
  }
  .voxify-homepage-wrapper .lead {
    color: var(--theme-text-secondary);
    font-weight: 400; /* Standard weight for lead on light */
  }
  .voxify-homepage-wrapper .badge { 
    font-weight: 500;
  }

  /* Section Styling */
  .voxify-section {
    padding: 5rem 0;
    position: relative; 
  }
  .voxify-section.bg-surface-1 {
    background-color: var(--theme-surface-1);
  }
  .voxify-section.bg-surface-2 {
    background-color: var(--theme-surface-2);
  }

  .voxify-section-title-area {
    margin-bottom: 3.5rem;
  }
  .voxify-section-title-area .section-subtitle { 
    display: inline-block;
    padding: 0.35rem 1rem;
    background-color: var(--theme-accent-primary-subtle-bg);
    color: var(--theme-accent-primary-darker);
    border-radius: var(--theme-border-radius-lg);
    font-size: 0.9rem;
    font-weight: 500;
    margin-bottom: 0.75rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .voxify-section-title-area .section-title {
    font-size: calc(1.5rem + 1.4vw); /* Slightly reduced from dark for lighter feel */
    font-weight: 700;
    line-height: 1.2;
  }
  @media (min-width: 992px) {
    .voxify-section-title-area .section-title { font-size: 2.6rem; }
  }
  .voxify-section-title-area .section-description {
    font-size: 1.05rem; /* Adjusted */
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
  }

  /* Hero Section */
  .home-hero {
    min-height: 90vh; /* Can be a bit less than dark mode hero */
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    background-color: var(--theme-surface-1); /* Light background */
    /* Example subtle gradient if needed:
    background: linear-gradient(160deg, var(--theme-background-base) 70%, var(--theme-surface-1) 100%); 
    */
  }
    /* Optional: Light geometric accents for hero */
  .home-hero::before { /* More subtle shapes for light theme */
    content: '';
    position: absolute;
    bottom: -30px; 
    left: -40px;
    width: 180px; 
    height: 180px;
    background-color: rgba(var(--theme-accent-primary-rgb), 0.07); /* Very subtle cyan */
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%); /* Different triangle */
    opacity: 0.8;
    z-index: 0;
  }
   .home-hero::after {
    content: '';
    position: absolute;
    top: 15%; 
    right: 8%;
    width: 120px; 
    height: 120px;
    border: 2px solid rgba(var(--theme-accent-primary-rgb), 0.15);
    border-radius: var(--theme-border-radius-lg); /* Rounded square */
    opacity: 0.7;
    z-index: 0;
    transform: rotate(15deg);
  }
  .home-hero .container { position: relative; z-index: 1; }
  .home-hero .hero-image-col {
      display: flex;
      align-items: center;
      justify-content: center;
  }
   .home-hero .hero-image-col img {
      max-width: 100%;
      height: auto;
      border-radius: var(--theme-border-radius-lg);
      box-shadow: var(--theme-shadow-card-hover);
  }


  .home-hero h1, .home-hero .display-1 {
    font-size: calc(2rem + 3vw); /* Adjusted */
    font-weight: 700;
    line-height: 1.15;
    color: var(--theme-text-headings);
  }
  @media (min-width: 1200px) { .home-hero .display-1 { font-size: 4.5rem; } }

  .home-hero .lead { font-size: 1.15rem; max-width: 600px; }
  .home-hero .text-highlight-accent {
    color: var(--theme-accent-primary-darker) !important;
  }

  .home-hero .btn-hero {
    font-weight: 600;
    padding: 0.9rem 2.3rem;
    border-radius: var(--theme-border-radius);
    transition: all 0.3s ease;
    letter-spacing: 0.03em;
  }
  .home-hero .btn-hero-primary {
    background-color: var(--theme-accent-primary);
    color: var(--theme-accent-text-on-primary); /* Dark text on cyan */
    border: 2px solid var(--theme-accent-primary);
  }
  .home-hero .btn-hero-primary:hover {
    background-color: var(--theme-accent-primary-darker);
    border-color: var(--theme-accent-primary-darker);
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 4px 15px rgba(var(--theme-accent-primary-rgb), 0.2);
  }
  .home-hero .btn-hero-secondary {
    border: 2px solid var(--theme-accent-primary-darker);
    color: var(--theme-accent-primary-darker);
  }
  .home-hero .btn-hero-secondary:hover {
    background-color: var(--theme-accent-primary-subtle-bg);
    color: var(--theme-accent-primary);
    border-color: var(--theme-accent-primary);
    transform: translateY(-3px);
  }

  /* Trusted By Logos */
  .trusted-by-logo {
    max-height: 100px; /* Slightly smaller for cleaner look */
    // filter: grayscale(100%) opacity(0.55);
    transition: filter 0.3s ease, transform 0.3s ease, opacity 0.3s ease;
  }
  .trusted-by-logo:hover {
    filter: grayscale(0%) opacity(1);
    transform: scale(1.08);
  }

  /* Generic Card Style for Light Theme */
  .styled-card { /* Renamed from dark-card */
    background-color: var(--theme-background-base); /* White cards for pop on surface-1 bg */
    border: 1px solid var(--theme-border-subtle);
    border-radius: var(--theme-border-radius-lg);
    box-shadow: var(--theme-shadow-card);
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    display: flex;
    flex-direction: column;
    height: 100%;
  }
  .styled-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--theme-shadow-card-hover);
    border-color: var(--theme-accent-primary);
  }

  /* Platform Highlight Card */
  .platform-highlight-card .card-img-top {
    height: 220px;
    object-fit: cover;
    border-top-left-radius: var(--theme-border-radius-lg);
    border-top-right-radius: var(--theme-border-radius-lg);
    filter: saturate(0.9); /* Slightly desaturate for cohesive look */
    transition: filter 0.3s ease;
  }
  .platform-highlight-card:hover .card-img-top {
    filter: saturate(1);
  }
  .platform-highlight-card .card-body { flex-grow: 1; padding: 1.75rem; }
  .platform-highlight-card .card-title { font-weight: 600; color: var(--theme-text-headings); }
  .platform-highlight-card .card-text { color: var(--theme-text-secondary); font-size: 0.9rem; }
  .platform-highlight-card .card-footer {
    background-color: transparent;
    border-top: 1px solid var(--theme-border-subtle);
    padding: 1rem 1.75rem;
  }
  .platform-highlight-card .card-footer a {
    color: var(--theme-accent-primary-darker);
    font-weight: 500;
    text-decoration: none;
  }
  .platform-highlight-card .card-footer a:hover {
    text-decoration: underline;
    color: var(--theme-accent-primary);
  }
  
  /* Icon Feature Box (Why Choose Us) */
  .icon-feature-box .icon-wrapper { /* Keep a similar wrapper style but adjust colors */
    width: 64px;
    height: 64px;
    border-radius: var(--theme-border-radius);
    margin-bottom: 1.5rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: var(--theme-accent-primary-subtle-bg);
    transition: all 0.3s ease;
  }
  .icon-feature-box .icon-wrapper .bi {
    font-size: 2rem;
    color: var(--theme-accent-primary-darker);
  }
  .styled-card.icon-feature-box:hover .icon-wrapper { /* Make icon background solid accent on hover */
    background-color: var(--theme-accent-primary);
  }
  .styled-card.icon-feature-box:hover .icon-wrapper .bi {
    color: var(--theme-background-base); /* White/light icon on solid accent bg */
  }
  .icon-feature-box .card-body { padding: 2rem; }

  /* Sector Card */
  .sector-card { /* Will use styled-card base and add specifics */
    overflow: hidden;
    position: relative;
  }
  .sector-card .card-img {
    object-fit: cover;
    height: 300px; /* Slightly less height than dark */
    transition: transform 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
  }
  .sector-card:hover .card-img {
    transform: scale(1.08);
  }
  .sector-card .card-body { /* Overlay gradient subtle on light */
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 2;
    padding: 1.5rem;
    // background: linear-gradient(to top, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 80%);
    background:white;
  }
  .sector-card .card-title { color: var(--theme-text-headings); font-weight: 600; }
  .sector-card .sector-link {
    color: var(--theme-accent-primary-darker);
    font-weight: 500;
    text-decoration: none;
  }
  .sector-card:hover .sector-link {
    color: var(--theme-accent-primary);
  }

  /* Stat Card */
  .stat-card .card-body { padding: 2rem; text-align: center;}
  .stat-card .bi {
    font-size: 2.8rem;
    color: var(--theme-accent-primary);
    margin-bottom: 1rem;
    display: block;
  }
  .stat-card .stat-number {
    font-size: 2.6rem;
    font-weight: 700;
    color: var(--theme-text-headings);
    line-height: 1;
    margin-bottom: 0.25rem;
  }
  .stat-card .stat-label {
    font-size: 0.85rem;
    color: var(--theme-text-secondary);
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  /* Commitment Card */
  .commitment-card .card-body { padding: 1.75rem; display: flex; align-items: flex-start; }
  .commitment-card .icon-commitment {
    font-size: 1.8rem;
    color: var(--theme-accent-primary-darker);
    margin-right: 1.25rem;
    flex-shrink: 0;
    margin-top: 0.25rem;
  }

  /* FAQ Accordion */
  .faq-accordion-home .accordion-item {
    background-color: var(--theme-background-base);
    border: 1px solid var(--theme-border-subtle);
    border-radius: var(--theme-border-radius) !important;
    margin-bottom: 0.75rem;
    overflow: hidden;
  }
   .faq-accordion-home .accordion-item:last-child { margin-bottom: 0; }
  .faq-accordion-home .accordion-header button {
    font-weight: 500;
    color: var(--theme-text-headings);
    background-color: var(--theme-surface-1); /* Header slightly different bg */
    width: 100%;
    text-align: left;
    padding: 1.25rem 1.5rem;
    border: none;
    outline: none;
    box-shadow: none;
    border-radius: 0;
  }
  .faq-accordion-home .accordion-header button:not(.collapsed) {
    color: var(--theme-accent-primary-darker);
    background-color: var(--theme-accent-primary-subtle-bg); 
  }
  .faq-accordion-home .accordion-header button:focus-visible {
      box-shadow: var(--theme-shadow-interactive);
  }
  .faq-accordion-home .accordion-header button::after { 
    content: '\\F282'; 
    font-family: 'bootstrap-icons';
    color: var(--theme-text-secondary);
    transform: rotate(0deg);
    transition: transform 0.25s ease-in-out;
    background-image: none !important; 
    margin-left: auto;
    font-size: 1.2rem;
  }
  .faq-accordion-home .accordion-header button:not(.collapsed)::after {
    transform: rotate(45deg); 
    color: var(--theme-accent-primary-darker);
  }
  .faq-accordion-home .accordion-body {
    padding: 0 1.5rem 1.5rem 1.5rem;
    color: var(--theme-text-secondary);
    background-color: var(--theme-background-base);
  }

  /* Testimonial */
  #home-testimonial .testimonial-quote { font-size: 1.5rem; font-style: italic; line-height: 1.6; color: var(--theme-text-primary);}
  #home-testimonial .testimonial-author { font-weight: 600; color: var(--theme-text-headings); }
  #home-testimonial .testimonial-source { font-size: 0.9rem; color: var(--theme-text-secondary); }
  #home-testimonial .quote-icon {
    font-size: 3.5rem;
    color: var(--theme-accent-primary);
    opacity: 0.6;
  }

  /* Final CTA Section */
  .cta-final {
    background-color: var(--theme-surface-1);
  }
  .cta-final h2 {
    color: var(--theme-text-headings);
  }
  .cta-final .btn-cta {
    font-weight: 600;
    padding: 1rem 2.5rem;
    border-radius: var(--theme-border-radius);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .cta-final .btn-cta-primary {
    background-color: var(--theme-accent-primary);
    color: var(--theme-accent-text-on-primary);
    border: 2px solid var(--theme-accent-primary);
  }
  .cta-final .btn-cta-primary:hover {
    background-color: var(--theme-accent-primary-darker);
    border-color: var(--theme-accent-primary-darker);
    box-shadow: 0 4px 15px rgba(var(--theme-accent-primary-rgb),0.2);
    transform: translateY(-2px);
  }
  .cta-final .btn-cta-outline {
    border: 2px solid var(--theme-accent-primary-darker);
    color: var(--theme-accent-primary-darker);
  }
  .cta-final .btn-cta-outline:hover {
    background-color: var(--theme-accent-primary-subtle-bg);
    color: var(--theme-accent-primary);
    border-color: var(--theme-accent-primary);
    transform: translateY(-2px);
  }

  /* Utility: Text Highlight with Accent */
  .text-accent {
    color: var(--theme-accent-primary-darker) !important;
  }
  .letter-spacing-tight { letter-spacing: -0.025em; }
  .letter-spacing-wide { letter-spacing: 0.1em; }

  /* Buttons using bootstrap base, styled with theme */
  .btn-primary {
    background-color: var(--theme-accent-primary);
    border-color: var(--theme-accent-primary);
    color: var(--theme-accent-text-on-primary); 
    font-weight: 500;
  }
  .btn-primary:hover {
    background-color: var(--theme-accent-primary-darker);
    border-color: var(--theme-accent-primary-darker);
  }
  .btn-outline-primary {
    color: var(--theme-accent-primary-darker);
    border-color: var(--theme-accent-primary-darker);
    font-weight: 500;
  }
  .btn-outline-primary:hover {
    color: var(--theme-accent-text-on-primary);
    background-color: var(--theme-accent-primary);
    border-color: var(--theme-accent-primary);
  }
  /* Ensure buttons have focus style */
  .btn:focus-visible {
     box-shadow: var(--theme-shadow-interactive);
  }


  /* General responsive adjustments */
  @media (max-width: 767.98px) {
    .voxify-section { padding: 3rem 0; }
    .voxify-section-title-area .section-title { font-size: calc(1.4rem + 2vw); }
    .home-hero { min-height: auto; padding: 4rem 0;} /* Adjusted for stacked content */
    .home-hero h1, .home-hero .display-1 { font-size: calc(1.8rem + 4vw); }
    .home-hero .hero-image-col { margin-top: 2.5rem; }
  }
`;

// Data arrays - updated placeholder images for light/tech theme
const platformHighlights = [
  {
    title: "Streamlined Dashboard",
    text: "Effortlessly manage elections with a clean, intuitive interface designed for maximum efficiency and clarity.",
    image: "https://dokka.com/wp-content/uploads/2024/09/Accountspayable-dashboards-02.png",
    aos: "fade-up"
  },
  {
    title: "Robust Voter Authentication",
    text: "Multi-factor authentication ensures only eligible voters participate, safeguarding election integrity.",
    image: "https://media.springernature.com/lw1200/springer-static/image/art%3A10.1007%2Fs10586-023-04261-x/MediaObjects/10586_2023_4261_Fig1_HTML.png",
    aos: "fade-up"
  },
  {
    title: "Real-Time Analytics",
    text: "Monitor voter turnout and access transparent, comprehensive results immediately after polls close.",
    image: "https://media.istockphoto.com/id/1399958451/vector/3d-web-ui-interface-data-analytics-seo-optimization-dashboard-and-business-finance-report.jpg?s=612x612&w=0&k=20&c=2Iw2abssS7c_l058FGRfUlUSio-ncCOfMWrM6lmuYlI=",
    aos: "fade-up"
  },
  {
    title: "Seamless Candidate Applications",
    text: "Enable aspiring candidates to submit applications and manifestos with ease, making the process more transparent.",
    image: "https://recruiteze.com/wp-content/uploads/2021/08/word-image-34.jpeg",
    aos: "fade-up"
  },
  {
    title: "Mobile-Friendly Voting Experience",
    text: "Our responsive design ensures voters can securely cast their ballots from any device, anywhere.",
    image: "https://ash.harvard.edu/wp-content/uploads/2024/10/updated-email-design-270-x-180-25.png",
    aos: "fade-up"
  },
  {
    title: "Secure & Scalable Infrastructure",
    text: "Built with modern technologies to handle large-scale elections securely, ensuring data protection and high availability.",
    image: "https://cosmicfinite.com/wp-content/uploads/2024/01/How-to-Build-a-Scalable-and-Secure-IT-Infrastructure.png",
    aos: "fade-up"
  }

];

const sectors = [
  { name: "Community Associations", image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29tbXVuaXR5JTIwbWVldGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60", link: "/solutions/associations" },
  { name: "Corporate Governance", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29ycG9yYXRlJTIwbWVldGluZyUyMGxpZ2h0fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60", link: "/solutions/corporate" },
  { name: "Educational Institutions", image: "https://content.jdmagicbox.com/comp/def_content/institutes/institutes1-institutes-3-qypgb.jpg", link: "/solutions/education" },
  { name: "Non-Profit Organizations", image: "https://bold-org.ghost.io/content/images/2024/01/volunteerteam.jpg", link: "/solutions/non-profits" }
];
const successMetrics = [
  { number: "45%", label: "Increase in Participation", icon: "bi-bar-chart-line-fill" },
  { number: "99.9%", label: "Verified Uptime", icon: "bi-shield-check" },
  { number: "1M+", label: "Secure Ballots Cast", icon: "bi-person-check-fill" },
  { number: "24/7", label: "Dedicated Expert Support", icon: "bi-headset" }
];
const commitmentPoints = [
  {
    title: "Unwavering Security",
    icon: "bi-lock-fill",
    text: "Protecting your data and election integrity with industry-leading security practices and encryption."
  },
  {
    title: "Continuous Innovation",
    icon: "bi-lightbulb-fill",
    text: "Constantly evolving our platform to bring you the latest advancements in voting technology."
  },
  {
    title: "User-Focused Design",
    icon: "bi-palette-fill",
    text: "An intuitive, accessible, and pleasant experience for both administrators and voters alike."
  },
  {
    title: "Reliable Support",
    icon: "bi-headset",
    text: "Our dedicated support team is always ready to assist you before, during, and after your election events."
  },
  {
    title: "Data Transparency",
    icon: "bi-bar-chart-fill",
    text: "Comprehensive analytics and reporting to ensure every vote counts and insights are crystal clear."
  },
  {
    title: "Scalability & Flexibility",
    icon: "bi-arrows-fullscreen",
    text: "From small teams to large organizations, Voxify adapts seamlessly to your scale and structure."
  }
];

const homeFeatures = [
  {
    icon: "bi-shield-fill-check",
    colorClass: "text-success",
    title: "Top-Tier Security",
    text: "Advanced encryption and protocols ensure every vote is protected."
  },
  {
    icon: "bi-mouse3-fill",
    colorClass: "text-primary",
    title: "Intuitive Interface",
    text: "Effortless for administrators, simple and clear for all voters."
  },
  {
    icon: "bi-people-fill",
    colorClass: "text-warning",
    title: "Boost Engagement",
    text: "Accessible voting from any device, encouraging wider participation."
  },
  {
    icon: "bi-gear-fill",
    colorClass: "text-danger",
    title: "Fully Adaptable",
    text: "Customize elections precisely to your organization's unique requirements."
  }
];

const trustedLogos = [
  { name: "BrightSpark Inc.", src: "https://www.joonsquare.com/usermanage/image/business/apex-senior-secondary-school-jodhpur-4145/apex-senior-secondary-school-jodhpur-logo.png", alt: "BrightSpark Inc. Logo" },
  { name: "ClearView Solutions", src: "https://jodhpurpresidencyclub.com/wp-content/uploads/2018/06/jpc-web-logo.png", alt: "ClearView Solutions Logo" },
  { name: "Unity Foundation", src: "https://rtspower.com/wp-content/uploads/2022/05/jvvnl.png", alt: "Unity Foundation Logo" },
  { name: "Progressive Guild", src: "https://static.wixstatic.com/media/721c0e_0941e295b5cd419780266ff0b92a5337~mv2.jpg", alt: "Progressive Guild Logo" },
  { name: "Innovate Hub", src: "https://content.jdmagicbox.com/comp/jodhpur/s7/0291px291.x291.190612102732.c6s7/catalogue/utthaan-ngo-jodhpur-i8flczybnq.jpg", alt: "Innovate Hub Logo" }
];
// const trustedLogos = [ 
//   { name: "BrightSpark Inc.", src: "https://s3.ca-central-1.amazonaws.com/brightspark-media/images/JquRgCF9O1g0OzzelmKF6Cg7eJueV2m0ll2hQTdf.png" , alt: "BrightSpark Inc. Logo"},
//   { name: "ClearView Solutions", src: "https://media.licdn.com/dms/image/v2/D4E0BAQH2yFJGNJ24sw/company-logo_200_200/B4EZYg_3WnHgAM-/0/1744310335636/clearview_financial_solutions_llc_logo?e=2147483647&v=beta&t=zyZLVei9T0M0N4L4wNEBYQv5MOn86xKp9tCtEkzriJs" , alt: "ClearView Solutions Logo"},
//   { name: "Unity Foundation", src: "https://unityfoundation.io/application/themes/unity_foundation/images/unity-foundation-logo.svg" , alt: "Unity Foundation Logo"},
//   { name: "Progressive Guild", src: "https://images-platform.99static.com/S3yIFuo6MAFejB4nbKTvGaYNJKE=/500x500/top/smart/99designs-contests-attachments/8/8302/attachment_8302237", alt: "Progressive Guild Logo" },
//   { name: "Innovate Hub", src: "https://presse.groupeadp.fr/wp-content/uploads/2019/01/1546600342_logo-innovation-hub.jpg", alt: "Innovate Hub Logo" }
// ];
const faqs = [
  { q: "How secure is Voxify for conducting critical elections?", a: "Voxify employs bank-grade, end-to-end encryption, multi-factor authentication, and comprehensive audit trails to ensure the absolute security and integrity of your entire voting process." },
  { q: "Is it difficult to set up and manage an election on Voxify?", a: "Not at all! Setting up an election is remarkably simple with our guided, step-by-step wizard. Most administrators can prepare and launch their first election in just a few minutes." },
  { q: "What types of voting methods does Voxify support?", a: "Voxify is highly adaptable and supports a wide range of voting methods, including plurality, ranked-choice (preferential), cumulative voting, and more, catering to diverse organizational rules and needs." }
];


function Home() {
  return (
    <>
      <style>{homePageStyles}</style>
      <div className="voxify-homepage-wrapper">
        <section className="home-hero bg-white py-5">
          <div className="container">
            <div className="row align-items-center justify-content-between">

              {/* Text Content */}
              <div className="col-lg-6 mb-5 mb-lg-0" data-aos="fade-up">
                <h1 className="fw-bold display-4 mb-4">
                  Revolutionize Your <span className="text-primary">Voting Experience</span>
                </h1>
                <p className="fs-5 text-muted mb-4">
                  Voxify brings security, transparency, and ease to every vote — empowering communities, teams, and organizations to make confident decisions from anywhere.
                </p>
                <div className="d-flex gap-3 flex-column flex-md-row">
                  <a href="/login" className="btn btn-dark btn-lg rounded-pill px-4 py-2">
                    <i className="bi bi-rocket-takeoff me-2"></i> Get Started
                  </a>
                  <a href="/features" className="btn btn-outline-primary btn-lg rounded-pill px-4 py-2">
                    <i className="bi bi-info-circle me-2"></i> How It Works
                  </a>
                </div>
                <p className="text-muted mt-3 small">
                  No credit card required. Get up and running in minutes.
                </p>
              </div>

              {/* Hero Image */}
              <div className="col-lg-5" data-aos="fade-left" data-aos-delay="200">
                <div className="rounded-4 shadow-lg overflow-hidden border border-light-subtle">
                  <img
                    src="https://caltechsites-prod-assets.resources.caltech.edu/scienceexchange/images/Caltech-Voting-Phone-Online-S.2e16d0ba.fill-933x525-c100.jpg"
                    alt="Online Voting"
                    className="img-fluid"
                    style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  />
                </div>
              </div>

            </div>
          </div>
        </section>



    <section id="trusted-by" className="py-5 bg-light border-top">
  <div className="container">
    <div className="text-center mb-4" data-aos="fade-up">
      <p className="text-uppercase text-muted fw-semibold letter-spacing-wide small mb-2">
        Trusted By
      </p>
      <h2 className="h5 fw-bold text-dark">
        Industry Leaders & Growing Communities
      </h2>
    </div>

    <div className="row justify-content-center align-items-center text-center g-4 g-md-5">
      {trustedLogos.map((logo, index) => (
        <div className="col-4 col-sm-3 col-md-2" key={index} data-aos="zoom-in-up" data-aos-delay={index * 100}>
          <img 
            src={logo.src} 
            alt={logo.alt} 
            className="img-fluid grayscale-hover" 
            style={{ maxHeight: "60px", objectFit: "contain", transition: "all 0.3s ease" }}
          />
        </div>
      ))}
    </div>
  </div>
</section>


        {/* --- PLATFORM HIGHLIGHTS SECTION --- */}
        <section id="platform-highlights" className="voxify-section bg-surface-1">
          <div className="container">
            <div className="text-center voxify-section-title-area" data-aos="fade-up">
              <span className="section-subtitle">Core Features</span>
              <h2 className="section-title">Experience Voxify's Power</h2>
              <p className="lead section-description">
                Explore the key components of our platform, meticulously designed for security, ease-of-use, and complete transparency.
              </p>
            </div>
            <div className="row g-4 g-lg-5">
              {platformHighlights.map((highlight, index) => (
                <div className="col-md-6 col-lg-4" key={highlight.title} data-aos={highlight.aos} data-aos-delay={index * 100}>
                  <div className="styled-card platform-highlight-card">
                    <img src={highlight.image} className="card-img-top" alt={highlight.title} />
                    <div className="card-body">
                      <h5 className="card-title mb-2">{highlight.title}</h5>
                      <p className="card-text small mb-0">{highlight.text}</p>
                    </div>
                    {/* <div className="card-footer">
                      <a href="/features/specific-feature">Learn More <i className="bi bi-arrow-right-short"></i></a>
                    </div> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="why-choose-us" className="voxify-section bg-light py-5">
          <div className="container">
            <div className="text-center voxify-section-title-area mb-5" data-aos="fade-up">
              <span className="section-subtitle text-primary fw-semibold">The Voxify Advantage</span>
              <h2 className="section-title fw-bold mt-2">Why Organizations Choose Voxify</h2>
              <p className="lead text-muted">
                We provide more than just voting tools; we offer a comprehensive, secure, and supportive ecosystem for all your critical decision-making processes.
              </p>
            </div>

            <div className="row g-4 g-lg-5">
              {homeFeatures.map((feature, index) => (
                <div className="col-md-6 col-lg-3" key={index} data-aos="fade-up" data-aos-delay={100 + index * 100}>
                  <div className="bg-white p-4 shadow-sm rounded-4 text-center h-100 feature-card transition hover-shadow">
                    <div className={`mb-3 fs-1 ${feature.colorClass}`}>
                      <i className={`bi ${feature.icon}`}></i>
                    </div>
                    <h5 className="fw-semibold">{feature.title}</h5>
                    <p className="text-muted small">{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-5 pt-3" data-aos="fade-up" data-aos-delay="400">
              <a href="/features" className="btn btn-lg btn-primary rounded-pill px-5 py-3">
                Discover All Features <i className="bi bi-box-arrow-up-right ms-1"></i>
              </a>
            </div>
          </div>
        </section>


        {/* --- SOLUTIONS BY SECTOR --- */}
        <section id="solutions-by-sector" className="voxify-section bg-surface-1">
          <div className="container">
            <div className="text-center voxify-section-title-area" data-aos="fade-up">
              <span className="section-subtitle">Tailored Solutions</span>
              <h2 className="section-title">Powering Elections Across Sectors</h2>
              <p className="lead section-description">
                Voxify's flexible and adaptable platform meets the unique voting requirements of diverse organizations and industries.
              </p>
            </div>
            <div className="row g-4">
              {sectors.map((sector, index) => (
                <div className="col-md-6 col-lg-3" key={sector.name} data-aos="zoom-in-up" data-aos-delay={100 + index * 100}>
                  <a  className="styled-card sector-card text-decoration-none">
                    <img src={sector.image} className="card-img" alt={sector.name} />
                    <div className="card-body"> {/* Overlay and content position already handled */}
                      <h5 className="card-title">{sector.name}</h5>
                      {/* <span className="sector-link small">Explore Solution <i className="bi bi-arrow-right-circle ms-1"></i></span> */}
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- SUCCESS METRICS --- */}
        <section id="success-metrics" className="voxify-section">
          <div className="container">
            <div className="text-center voxify-section-title-area" data-aos="fade-up">
              <span className="section-subtitle">Proven Impact</span>
              <h2 className="section-title">Measurable Results, Tangible Benefits</h2>
              <p className="lead section-description">
                Voxify doesn't just simplify voting; we deliver quantifiable improvements and positive outcomes for organizations like yours.
              </p>
            </div>
            <div className="row g-4 g-lg-5">
              {successMetrics.map((metric, index) => (
                <div className="col-md-6 col-lg-3" key={metric.label} data-aos="fade-up" data-aos-delay={100 + index * 100}>
                  <div className="styled-card stat-card bg-surface-2"> {/* Use slightly off-white for stat cards */}
                    <div className="card-body">
                      <i className={`bi ${metric.icon}`}></i>
                      <div className="stat-number">{metric.number}</div>
                      <div className="stat-label">{metric.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- OUR COMMITMENT --- */}
        <section id="our-commitment" className="voxify-section bg-surface-1">
          <div className="container">
            <div className="text-center voxify-section-title-area" data-aos="fade-up">
              <span className="section-subtitle">Our Promise</span>
              <h2 className="section-title">Committed to Your Success</h2>
              <p className="lead section-description">
                We're more than just a platform; we are your dedicated and trusted partner in fair and efficient democratic processes.
              </p>
            </div>
            <div className="row g-4 g-lg-5">
              {commitmentPoints.map((point, index) => (
                <div className="col-md-4" key={point.title} data-aos="fade-up" data-aos-delay={150 + index * 100}>
                  <div className="styled-card commitment-card"> {/* White card for pop */}
                    <div className="card-body">
                      <i className={`bi ${point.icon} icon-commitment`}></i>
                      <div>
                        <h5 className="card-title mb-2">{point.title}</h5>
                        <p className="card-text small text-secondary mb-0">{point.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- FAQ SECTION --- */}
        <section id="home-faq" className="voxify-section">
          <div className="container">
            <div className="text-center voxify-section-title-area" data-aos="fade-up">
              <span className="section-subtitle">Common Questions</span>
              <h2 className="section-title">Answers at Your Fingertips</h2>
              <p className="lead section-description">Quickly find answers to frequently asked questions and get started with Voxify seamlessly.</p>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-9" data-aos="fade-up" data-aos-delay="100">
                <div className="accordion faq-accordion-home" id="faqAccordionHome">
                  {faqs.map((faq, index) => (
                    <div className="accordion-item" key={index}>
                      <h2 className="accordion-header" id={`faqHeadingHome${index}`}>
                        <button className={`accordion-button ${index > 0 ? 'collapsed' : ''}`} type="button" data-bs-toggle="collapse" data-bs-target={`#faqCollapseHome${index}`} aria-expanded={index === 0 ? "true" : "false"} aria-controls={`faqCollapseHome${index}`}>
                          {faq.q}
                        </button>
                      </h2>
                      <div id={`faqCollapseHome${index}`} className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`} aria-labelledby={`faqHeadingHome${index}`} data-bs-parent="#faqAccordionHome">
                        <div className="accordion-body">
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-5" data-aos="fade-up" data-aos-delay="200">
                  {/* <a href="/faqs" className="btn btn-lg btn-outline-primary rounded-pill px-5 py-3">
                    Explore All FAQs <i className="bi bi-patch-question-fill ms-1"></i>
                  </a> */}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- TESTIMONIAL SECTION --- */}
        <section id="home-testimonial" className="voxify-section bg-surface-1">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-9 text-center" data-aos="zoom-in-up">
                <i className="bi bi-chat-quote-fill quote-icon mb-4"></i>
                <blockquote className="blockquote testimonial-quote">
                  <p>"Switching to Voxify for our annual elections was a transformative experience. The platform is incredibly intuitive, security is top-notch, and our member participation saw a significant increase!"</p>
                </blockquote>
                <figcaption className="mt-4">
                  <div className="testimonial-author">Sarah Chen</div>
                  <cite className="testimonial-source" title="Source Title">Board President, National Professionals Network</cite>
                </figcaption>
                <a className="btn btn-primary rounded-pill mt-5 px-4 py-3">
                  More Client Success Stories
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* --- FINAL CTA --- */}
        <section id="home-cta-final" className="voxify-section cta-final"> {/* Default white background for high contrast CTA */}
          <div className="container text-center" data-aos="zoom-in-up">
            <h2 className="display-4 fw-bold mb-4">Ready to Revolutionize Your Voting?</h2>
            <p className="lead mb-5 mx-auto" style={{ maxWidth: '750px' }}>
              Discover the unparalleled simplicity, robust security, and empowering features of Voxify. Let's build a more engaged and efficient future for your organization, together.
            </p>
            <a href="/signup" className="btn btn-cta btn-cta-primary btn-lg me-md-3 mb-3 mb-md-0">
              Register now
            </a>
            <a href="/contact" className="btn btn-cta btn-cta-outline btn-lg">
              Talk to Our Team
            </a>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;