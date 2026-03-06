# **App Name**: Riesgos Connect

## Core Features:

- Inspector Authentication & Dashboard: Secure login via Firebase Authentication with role-based access for inspectors, leading to a personalized dashboard for new inspections, historical data, and client management.
- Digital Inspection Checklists: Comprehensive digital checklists across 7 modules (e.g., Perimeter, Illumination, Access Control) allowing inspectors to log statuses (OK/Deficient/Critical), observations, and attach GPS-tagged photos with a score from 1-5 for each item.
- Automated Vulnerability Identification Tool: Analyzes completed checklists and item scores to automatically identify and categorize physical vulnerabilities within each inspection module, informing the risk assessment.
- Advanced Risk Analysis & Scoring: Calculates risk using an automated 5x5 probability-impact matrix and a refined Mosler Matrix (I=FxS, D=PxE, C=I+D, PR=AxV, ER=CxPR) with real-time computation and classification via Firebase Cloud Functions.
- AI-Powered Recommendation Tool: Generates prioritized, intelligent recommendations for risk mitigation (e.g., Transfer, Acceptance, Avoidance) based on the comprehensive risk analysis, vulnerabilities, and Mosler scores.
- Professional PDF Report Generation: Generates a comprehensive PDF report including a cover, GPS map, detailed checklists with photos, methodology overview, color-coded Mosler and 5x5 matrices, detected vulnerabilities, a detailed action plan, and digital signature capabilities.
- Cloud Storage & Secure Sharing: Stores all inspection data, reports, and associated assets in Firestore and Firebase Storage, with options to download, email, or share secure links to finalized reports.

## Style Guidelines:

- Color Scheme: A sophisticated dark theme to convey professionalism and highlight analytical data.
- Primary Color: A deep, rich blue-violet for interaction elements, indicating importance and clarity (#7458E6).
- Background Color: A subtle, dark charcoal infused with the primary hue for a unified and modern aesthetic (#17171C).
- Accent Color: A clear, vibrant blue-green for data visualization and critical highlights, providing distinct contrast (#69D4E0).
- Risk Level Color (Bajo): Green for low risk levels.
- Risk Level Color (Medio Bajo): Yellow for medium-low risk levels.
- Risk Level Color (Medio Alto): Orange for medium-high risk levels.
- Risk Level Color (Alto): Red for high risk levels.
- Headline Font: 'Space Grotesk' (sans-serif) for its modern, tech-inspired aesthetic, suitable for clear titles and section headers.
- Body Font: 'Inter' (sans-serif) for high readability in detailed reports, observations, and data tables, complementing the headline font.
- Use clean, minimalistic, and modern line icons that clearly represent security concepts, data points, and inspection modules, maintaining a professional visual language.
- Employ a modular and highly organized layout for dashboards and inspection forms, ensuring efficient data entry and comprehensive display of risk analysis with clear visual hierarchy.
- Integrate subtle and swift transitions and micro-interactions, especially during data loading or report generation, to provide a responsive and premium user experience reflecting speed and efficiency.