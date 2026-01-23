export const projects = [
  {
    id: 1,
    title: "Asana Homepage",
    year: "2026",
    galleryImage: "thumbnail_01",
    detailImage: "detail_01",
    span: 1,
    description:
      "A recreation of Asana's homepage built to learn HubSpot CMS and get comfortable with its development workflow. I wanted to understand how HubSpot handles frontend work, so I focused on recreating the landing page experience with all the animations and interactions intact. \n\nThe challenge was translating Asana's polished UI into HubSpot's environment while keeping everything smooth and responsive. I used GSAP for the scroll-triggered animations and micro-interactions, and Swiper.js for the feature carousel sections. It was a good exercise in working within a CMS's structure while still building something that feels modern and interactive.",
    technologies: ["HubSpot CMS", "GSAP", "Swiper.js"],
    details:
      "This project is a clone of Asana, featuring task management, team collaboration, and project tracking. Built with React for the frontend and Node.js for the backend, it demonstrates full-stack development capabilities.",
    link: "https://244390781.hs-sites-na2.com/home",
  },
  {
    id: 2,
    title: "Controller Configurator",
    year: "2025",
    galleryImage: "thumbnail_02",
    detailImage: "detail_02",
    span: 1,
    description:
      "An interactive web application that lets you customize a gamepad controller in real-time with dynamic color and material changes. Inspired by Nike By You's product personalization experience, I wanted to explore how 3D customization could work on the web without feeling clunky or slow. \n\nThe challenge was making the interaction feel instant and natural. I modeled the gamepad in Blender to get clean geometry, then brought it into Three.js to handle the real-time material swapping and camera controls. Every color change updates immediately in the 3D view using WebGL shaders. The model itself still has a high poly count since I was used to creating assets for rendering only, but optimizing for web performance is something I'm learning and will focus on in future projects.",
    technologies: ["Blender", "Three.js", "WebGL", "React"],
    details:
      "A comprehensive tool for configuring gaming controllers with real-time visualization and customization options. Features include button remapping, sensitivity adjustment, and profile management.",
    link: "https://three-configurator.vercel.app/",
  },
  {
    id: 3,
    title: "JBECP",
    year: "2024",
    galleryImage: "thumbnail_03",
    detailImage: "detail_03",
    span: 2,
    description: "Led creative direction and visual content strategy for the Junior Blockchain Education Consortium of the Philippines. The organization focuses on blockchain education initiatives for students, and I was responsible for making complex technical concepts accessible and engaging through design.The challenge was creating educational materials that didn't feel overly technical or intimidating. I designed branding assets, infographics, and multimedia content that broke down blockchain concepts into digestible pieces. \n\nThis role is where I really got comfortable using Figma, building on my existing knowledge of Adobe Suite and Blender to create a full design workflow. It taught me a lot about visual communication and how design choices can make or break someone's understanding of a complicated topic.",
    technologies: ["Figma", "Blender", "Photoshop", "Illustrator"],
    details:
      "A creative tool for designing retro-style graphics and artwork. Features pixel art capabilities, vintage color palettes, and export options for various formats.",
    link: "https://example.com/retrograde",
  },
  {
    id: 4,
    title: "RetroGrade Studio",
    year: "2024",
    galleryImage: "thumbnail_04",
    detailImage: "detail_04",

    span: 2,
    description: "A side business where I frame old tech and gadgets as art pieces. I wanted to create a brand identity that felt modern but respected the nostalgia of the products themselves, so I focused on clean design with subtle nods to retro aesthetics. The challenge was balancing contemporary branding with the vintage nature of what I'm selling. I designed the logo, color palette, and overall visual system to feel minimal and gallery-like, letting the framed tech be the main focus. The branding needed to work across different contexts like social media, packaging, and eventually a storefront, so I kept everything flexible and scalable from the start.",
    technologies: [],
    details:
      "A creative tool for designing retro-style graphics and artwork. Features pixel art capabilities, vintage color palettes, and export options for various formats.",
    link: "https://www.facebook.com/retrogradestudio.31",
  },
  {
    id: 5,
    title: "3D Works Portfolio",
    galleryImage: "thumbnail_05",
    detailImage: "detail_05",
    year: "2024",

    span: 1,
    description: "A portfolio website rebuilt from vanilla JavaScript to React to solve scalability and maintainability issues. The original site had individual hardcoded pages for each project, which made updates tedious and error-prone. I wanted to learn React while fixing these problems, so I redesigned the architecture around reusable components. The challenge was migrating everything to a component-based system without losing the original design intent. I replaced all the hardcoded project pages with a dynamic routing system that pulls from a centralized data structure. Now adding or updating projects is just a matter of editing one file instead of creating entirely new pages. It was a good introduction to React's philosophy and how proper component architecture can make a site so much easier to maintain.",
    technologies: ["React", "Vite", "Vercel"],
    details:
      "A portfolio website rebuilt from vanilla JavaScript to React to solve scalability and maintainability issues. The original site had individual hardcoded pages for each project, which made updates tedious and error-prone. I wanted to learn React while fixing these problems, so I redesigned the architecture around reusable components. The challenge was migrating everything to a component-based system without losing the original design intent. I replaced all the hardcoded project pages with a dynamic routing system that pulls from a centralized data structure. Now adding or updating projects is just a matter of editing one file instead of creating entirely new pages. It was a good introduction to React's philosophy and how proper component architecture can make a site so much easier to maintain.",
    link: "https://allenrojo-portfolio.vercel.app/",
  },
  
];
