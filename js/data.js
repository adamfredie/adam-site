(function (global) {
  'use strict';

  global.ADAM_OFFICE_DATA = {
    WALLS: [
      { index: 0, slug: 'desk', label: '0° · DESK VIEW' },
      { index: 1, slug: 'work-door', label: '90° · WORK DOOR' },
      { index: 2, slug: 'guitar-wall', label: '180° · GUITAR WALL' },
      { index: 3, slug: 'contact', label: '270° · CONTACT' }
    ],

    PROJECTS: {
      wazaroo: {
        tag: '01 · CO-FOUNDER · D2C FOOD',
        title: 'Wazaroo',
        role: 'Co-Founder — Brand, Operations & Distribution',
        summary: 'Bringing authentic Kashmiri Wazwan to modern kitchens through ready-to-eat frozen and retort packs, scaling dishes like Riste, Goshtab, and Haris’e between Srinagar and New Delhi.',
        highlights: [
          'Developed batch-freezing and retort packaging workflows preserving traditional flavors.',
          'Built direct-to-consumer storytelling, packaging copy, and festival tasting activations.',
          'Coordinating Srinagar-to-New Delhi cold-chain logistics and order fulfillment.'
        ]
      },
      gradright: {
        tag: '02 · EDTECH · GROWTH',
        title: 'GradRight',
        role: 'Content Marketing, SEO/AEO & Growth',
        summary: 'Driving organic acquisition and student trust for GradRight’s study-abroad financing and university selection ecosystem, including Graddie AI.',
        highlights: [
          'Built high-intent SEO & Answer Engine Optimization (AEO) content engines.',
          'Led campaign messaging for Graddie AI and student loan comparison funnels.',
          'Aligned editorial strategy with admissions cycles and flagship live events.'
        ]
      },
      califate: {
        tag: '03 · CREATIVE STUDIO',
        title: 'Studio Califate',
        role: 'Founder — Creative, Design, Video & Market Research',
        summary: 'An independent creative studio delivering design, short-form video reels, and market research for growth-stage brands.',
        highlights: [
          'Partnered with Pomegranate Health on an ongoing Monthly Reels production system.',
          'Executed market research and creative positioning for GLOBIS India.',
          'End-to-end visual identity, motion direction, and campaign production.'
        ]
      },
      puppets: {
        tag: '04 · INDIE / ALT-ROCK BAND',
        title: 'LOOSE PUPPETS',
        role: 'Founding Member, Lead Guitar & Visuals',
        summary: 'Alt-rock band (Adam, Vatsal, Arpit) rooted in Chandigarh & New Delhi—blending delay-soaked Stratocasters, debut single "House on Fire" (Blue Olive Studio, mastered by Steve Kitch), and "Into Me".',
        highlights: [
          'Featured in RollingStone India, RockStreet Journal, and Indian Music Diaries.',
          'Released "Into Me" with reactive visualizers and "House on Fire" studio BTS.',
          'Explore the Guitar Wall (180°) to strum the Stratocasters and stream tracks.'
        ],
        jumpToWall: 2,
        jumpLabel: '♫ Visit the Guitar Wall →',
        links: [
          { label: 'Spotify ↗', url: 'https://open.spotify.com/artist/0F8Op5goALjWe9TuPxvEAl' },
          { label: 'Linktree ↗', url: 'https://linktr.ee/loosepuppets' }
        ]
      },
      grtech: {
        tag: '05 · B2B SAAS',
        title: 'GR Tech / EduNest',
        role: 'Service & Product Marketing Lead',
        summary: 'Go-to-market, sales enablement, case studies, and product positioning for GR Tech’s EduNest School Management System and higher-ed platforms.',
        highlights: [
          'Structured B2B pitch decks and outbound narratives for school administrators.',
          'Authored Taylor’s University case studies on Co-curriculum & DSpace repositories.',
          'Simplified complex ERP workflows into clear institutional value propositions.'
        ],
        links: [
          { label: 'Co-curriculum Case Study ↗', url: 'https://grtech.com/case-study/cocurriculum-management-software/' },
          { label: 'DSpace Case Study ↗', url: 'https://grtech.com/case-study/taylors-university-dspace/' }
        ]
      },
      kani: {
        tag: '06 · LIVE EVENT · ACTIVATION',
        title: 'Kani Fest',
        role: 'Experiential Branding & Documentation',
        summary: 'Designed the on-ground Wazaroo festival presence at Kani Fest, from stall canopy branding and tasting flow to live video documentation.',
        highlights: [
          'Created high-visibility stall canopy graphics and menu boards.',
          'Managed the live Kashmiri Wazwan tasting experience for festival attendees.',
          'Captured behind-the-scenes reels and audience reaction content.'
        ]
      },
      shifted: {
        tag: '07 · FLAGSHIP EVENT',
        title: 'ShiftED 2026',
        role: 'Event Narrative & Experience',
        summary: 'Flagship higher-education summit hosted at The Ashok Hotel, New Delhi, featuring the Admissions Shark Tank and Ed Loan Arena.',
        highlights: [
          'Shaped stage narratives for the Admissions Shark Tank and Ed Loan Arena.',
          'Coordinated pre-event hype campaigns and on-site content capture.',
          'Connected global universities, lenders, and thousands of Indian students.'
        ]
      },
      floatynote: {
        tag: '08 · PRODUCT BUILT · CHROME EXTENSION',
        title: 'Floaty Note',
        role: 'Creator — Product, UX & Launch',
        summary: 'A fuss-free floating note-taking Chrome extension designed for fast capture without switching tabs or losing focus.',
        highlights: [
          'Designed, built, and shipped live on the Chrome Web Store.',
          'Created the Webflow product landing page and walkthrough demo video.',
          'Built for quick research notes, copy snippets, and daily workflows.'
        ],
        links: [
          { label: 'Chrome Web Store ↗', url: 'https://chrome.google.com/webstore/detail/floaty-note/nejhgfhcadmgpcpkaoioobffdfogncoj' },
          { label: 'Landing Page ↗', url: 'https://floatynote.webflow.io/' },
          { label: 'Watch Demo ↗', url: 'https://www.youtube.com/watch?v=QmDAr9J9dhg' }
        ]
      },
      video: {
        tag: '09 · MEDIA · ADS · PODCASTS',
        title: 'Video, Ads & Podcasts',
        role: 'Video Producer, Editor & Director',
        summary: 'Performance ads, animated explainers, short films, music BTS, and founder podcasts produced across Meta, Google, and YouTube.',
        highlights: [
          'Directed animated and performance video ads across EdTech, D2C, and SaaS.',
          'Produced executive podcasts at Net Solutions with SaaS founders.',
          'Shot & edited indie short films, studio BTS, and live event promos.'
        ],
        sections: [
          {
            heading: 'Video & Animated Ads',
            items: [
              { title: 'Animated Super Mario Ad', meta: 'YouTube · Animated Ad', url: 'https://www.youtube.com/watch?v=HS-ApwrQtmM' },
              { title: 'Study Abroad Loan Meta & Google Ad', meta: 'YouTube · Performance Ad', url: 'https://www.youtube.com/watch?v=UdUGIZenS0k' },
              { title: 'USA Student Health Insurance Ad', meta: 'YouTube · Performance Ad', url: 'https://www.youtube.com/watch?v=2dqMfXqwbS4' },
              { title: 'French Bakery Le Delice Ad', meta: 'YouTube · Brand Ad', url: 'https://www.youtube.com/watch?v=ePtE-edfBW4' },
              { title: 'Communication Skills for Working Professionals', meta: 'YouTube · Course Ad', url: 'https://www.youtube.com/watch?v=d0d8AXiEYO0' }
            ]
          },
          {
            heading: 'Short Film, Music & Event Video',
            items: [
              { title: 'Tumbling Into Fragments (Short)', meta: 'Instagram Reel · Short Film', url: 'https://www.instagram.com/reel/CuMve7AOnDP/' },
              { title: 'Tumbling Into Fragments (Teaser)', meta: 'Instagram Reel · Teaser', url: 'https://www.instagram.com/reel/Ctg_8n1OqsO/' },
              { title: 'House on Fire BTS — Blue Olive Studio', meta: 'YouTube · Loose Puppets', url: 'https://www.youtube.com/watch?v=ZOM-b5_7mQY' },
              { title: 'TiECon 2019 Promo', meta: 'YouTube · Event Promo', url: 'https://www.youtube.com/watch?v=A8R4QDefZhA' },
              { title: 'TiECon 2019 Team BTS', meta: 'YouTube · Behind the Scenes', url: 'https://youtu.be/VL1c9xdsZNc' }
            ]
          },
          {
            heading: 'Podcasts (Net Solutions)',
            items: [
              { title: 'Ben Orenstein — Entrepreneurship & Pair Programming', meta: 'Net Solutions Podcast', url: 'https://www.netsolutions.com/insights/entrepreneurship-improved-pair-programming-podcast/' },
              { title: 'Laurin Stahl — How to Build Products that Scale', meta: 'Net Solutions Podcast', url: 'https://www.netsolutions.com/insights/how-to-build-products-that-scale-a-conversation-with-laurin-stahl/' }
            ]
          }
        ]
      },
      webux: {
        tag: '10 · WEB DEV · UX/UI DESIGN',
        title: 'Web Dev & UX/UI Design',
        role: 'Computer Science Engineer · UX/UI & Frontend',
        summary: 'Websites, mobile web apps, and interface systems built with HTML5, CSS3, JavaScript, WordPress, Webflow, Figma, Adobe XD, and Sketch.',
        highlights: [
          'Former full-time web developer and UX/UI designer across web and mobile apps.',
          'Shipped live web experiences for quizzes, travel, education, and retail brands.'
        ],
        sections: [
          {
            heading: 'UX/UI & Live Websites',
            items: [
              { title: 'AIESEC EXPA Mobile — UX Design', meta: 'Behance · Mobile CRM Wireframes', url: 'https://www.behance.net/gallery/90030925/AIESEC-Mobile-App-Wireframes' },
              { title: 'Qbiz India 2023', meta: 'UX/UI & Web Dev · Business Quiz', url: 'https://www.qbizindia.in/home' },
              { title: 'Roameoo', meta: 'Web Development · Travel', url: 'https://roameoo.com/' },
              { title: 'Buddha in my Backyard', meta: 'Web Development · Art & Farming', url: 'http://buddhainmybackyard.com/' },
              { title: 'Techaids', meta: 'Web Development & Design', url: 'https://techaids.in/' },
              { title: 'I Love Fashion Retail', meta: 'Web Development & Design', url: 'https://ilovefashionretail.com/' }
            ]
          }
        ]
      },
      writing: {
        tag: '11 · WRITING · CASE STUDIES · ARCHIVE',
        title: 'Writing & Past Roles',
        role: 'Content Lead, Marketing Manager & LCVP',
        summary: 'Leadership across Volumetree (8-person team), Net Solutions, ParticleByte, and AIESEC—plus 25 published blogs, technical explainers, and B2B case studies.',
        highlights: [
          'Volumetree (Digital Marketing Manager): Led 8-person team, brand identity, eBooks, and organic blog growth.',
          'Net Solutions (Content Marketing Lead): Full-stack content strategy, podcasts, and remote-work editorial.',
          'ParticleByte (Digital Marketing Lead): B2B SaaS blog strategy and Amazon SP-API / PPC case studies.',
          'AIESEC (LCVP Marketing & BD): Led Global Village 2017/2018, YouthSpeak Forum & World’s Largest Lesson.'
        ],
        sections: [
          {
            heading: 'GR Tech — Case Studies & Blog',
            items: [
              { title: 'Co-curriculum Management Software (Taylor’s University)', meta: 'GR Tech Case Study', url: 'https://grtech.com/case-study/cocurriculum-management-software/' },
              { title: 'DSpace Digital Repository (Taylor’s University)', meta: 'GR Tech Case Study', url: 'https://grtech.com/case-study/taylors-university-dspace/' },
              { title: 'The Hidden Gems of the Boston Library', meta: 'GR Tech Blog', url: 'https://grtech.com/blog/boston-public-library-facts/' }
            ]
          },
          {
            heading: 'ParticleByte — Case Studies & Tech Blogs',
            items: [
              { title: 'Finance SaaS for Business Growth (Profi2Go)', meta: 'Case Study', url: 'https://www.particlebyte.com/profi2go-case-study' },
              { title: 'Research Revolution for Amazon Merch (Merch Ninja)', meta: 'Case Study', url: 'https://www.particlebyte.com/merch-ninja-case-study' },
              { title: 'Smart Advertising Automation for Amazon PPC (ZonTools)', meta: 'Case Study', url: 'https://www.particlebyte.com/zontools-case-study' },
              { title: 'Staff Augmentation for Amazon Software Aggregator', meta: 'Case Study', url: 'https://www.particlebyte.com/amazon-software-aggregator-case-study' },
              { title: 'Automated Product Monitoring for Amazon Sellers (AMZAlert)', meta: 'Case Study', url: 'https://www.particlebyte.com/amzalert-case-study' },
              { title: 'Automated High Quality Product Reviews Tool (Alpha Raven)', meta: 'Case Study', url: 'https://www.particlebyte.com/alpha-raven-case-study' },
              { title: 'What is Amazon Selling Partner API', meta: 'Tech Blog', url: 'https://www.particlebyte.com/blog/what-is-amazon-selling-partner-api' },
              { title: 'Amazon SP-API is Replacing MWS: All You Need to Know', meta: 'Tech Blog', url: 'https://www.particlebyte.com/blog/amazon-sp-api-is-replacing-mws' },
              { title: 'What is API Design, and Why Is It Important', meta: 'Tech Blog', url: 'https://www.particlebyte.com/blog/api-design-and-its-importance' },
              { title: 'Database and Its Types', meta: 'Tech Blog', url: 'https://www.particlebyte.com/blog/database-and-types' }
            ]
          },
          {
            heading: 'Net Solutions — Insights & Remote Work Series',
            items: [
              { title: 'Design for People with a Human-Centered Design Approach', meta: 'Net Solutions Insights', url: 'https://www.netsolutions.com/insights/create-product-with-human-centered-design/' },
              { title: 'Factors to Consider While Choosing a Payment Gateway', meta: 'Net Solutions Insights', url: 'https://www.netsolutions.com/insights/12-factors-to-consider-while-choosing-a-payment-gateway-for-your-e-commerce-store/' },
              { title: 'Making Distributed (Remote) Agile Teams Work', meta: 'Net Solutions Insights', url: 'https://www.netsolutions.com/insights/distributed-agile-teams-importance/' },
              { title: 'Secrets of Magento 1 to 2 Migration', meta: 'Net Solutions Insights', url: 'https://www.netsolutions.com/insights/how-to-migrate-from-magento-1-to-magento-2/' },
              { title: 'Remote Work Pt. 1: Firewall Monitoring with Metabase', meta: 'Remote Work Series', url: 'https://www.netsolutions.com/insights/firewall-monitoring-using-metabase-secure-remote-workplace-series/' },
              { title: 'Remote Work Pt. 2: Smart Remote Stacks', meta: 'Remote Work Series', url: 'https://www.netsolutions.com/insights/remote-stack-tools/' },
              { title: 'Remote Work Pt. 3: Measuring Productivity WFH', meta: 'Remote Work Series', url: 'https://www.netsolutions.com/insights/how-to-measure-productivity-when-working-from-home/' },
              { title: 'Remote Work Pt. 4: How VPNs Empower Smart Businesses', meta: 'Remote Work Series', url: 'https://www.netsolutions.com/insights/how-vpn-works-for-work-from-home/' },
              { title: 'Remote Work Pt. 5: Why Remote Working is the Future', meta: 'Remote Work Series', url: 'https://www.netsolutions.com/insights/remote-working-is-future-of-how-we-work/' }
            ]
          },
          {
            heading: 'Medium & Earlier Events',
            items: [
              { title: 'How to Write a B2B Email Nurturing Campaign', meta: 'Medium · Teri Marketing', url: 'https://medium.com/teri-marketing/writing-an-email-nurturing-campaign-%EF%B8%8F-2b509abdad68' },
              { title: 'My Marketing Tools', meta: 'Medium · Teri Marketing', url: 'https://medium.com/teri-marketing/4-tool-that-make-my-work-more-efficient-and-fun-4cde3ecd62c4' },
              { title: 'Unfamiliar to Familiar', meta: 'Medium · Personal Essay', url: 'https://whackyapple.medium.com/unfamiliar-to-familiar-8c3f6ae3902e' },
              { title: 'Global Village 2017 — Multicultural Festival', meta: 'YouTube · AIESEC Event', url: 'https://www.youtube.com/watch?v=tjbLNjQJqM0' },
              { title: 'Global Village 2018 — Multicultural Festival', meta: 'YouTube · AIESEC Event', url: 'https://www.youtube.com/watch?v=xLJJZhVq9mA' }
            ]
          }
        ]
      }
    },

    BANDS: {
      puppets: {
        title: 'Loose Puppets — Alt-Rock (Chandigarh & New Delhi)',
        desc: 'Founding member & lead guitarist alongside Vatsal and Arpit. Debut single “House on Fire” (Blue Olive Studio, mastered by Steve Kitch) & “Into Me”—featured in RollingStone India, RockStreet Journal, and Indian Music Diaries.',
        trackLabel: 'Loose Puppets · Dmaj9 Delay Sketch',
        tempoMs: 320,
        arpNotes: [293.66, 369.99, 440.0, 554.37, 659.25, 554.37, 440.0, 369.99],
        links: [
          { label: 'Spotify ↗', url: 'https://open.spotify.com/artist/0F8Op5goALjWe9TuPxvEAl' },
          { label: 'YouTube ↗', url: 'https://www.youtube.com/channel/UC8VbNn-o-H5RR9Uz9RAwXpQ?sub_confirmation=1' },
          { label: 'House on Fire BTS ↗', url: 'https://www.youtube.com/watch?v=ZOM-b5_7mQY' },
          { label: 'Linktree ↗', url: 'https://linktr.ee/loosepuppets' },
          { label: '@loosepuppets ↗', url: 'https://www.instagram.com/loosepuppets/' }
        ]
      },
      mozae: {
        title: 'Mozae (Mozé) — Live & Collaborative',
        desc: 'Genre-bending live performances including shows like Pluribus, fusing indie rock dynamics with expressive, layered guitar arrangements.',
        trackLabel: 'Mozae · Em9 Groove Sketch',
        tempoMs: 290,
        arpNotes: [164.81, 246.94, 293.66, 369.99, 493.88, 369.99, 293.66, 246.94],
        links: []
      },
      khayaban: {
        title: 'Khayaban — English, Urdu & Kashmiri Originals',
        desc: 'Intimate acoustic and electric songwriting rooted in Kashmir, weaving English, Urdu, and Kashmiri poetry into modern folk-rock textures.',
        trackLabel: 'Khayaban · Am9 Acoustic Sketch',
        tempoMs: 390,
        arpNotes: [220.0, 261.63, 329.63, 493.88, 523.25, 493.88, 329.63, 261.63],
        links: []
      }
    }
  };
})(window);
