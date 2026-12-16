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
        role: 'Lead Guitar, Songwriting & Visuals',
        summary: 'An indie / alt-rock project blending delay-soaked Stratocaster textures, tight rhythm sections, and bespoke audio-visualizers.',
        highlights: [
          'Released single “Into Me” accompanied by custom reactive audio-visualizers.',
          'Performed live sets featuring atmospheric pedalboard arrangements.',
          'Explore the Guitar Wall (180°) to strum the Stratocasters and hear a studio sketch.'
        ],
        jumpToWall: 2,
        jumpLabel: '♫ Visit the Guitar Wall →'
      },
      grtech: {
        tag: '05 · B2B SAAS',
        title: 'GR Tech / EduNest',
        role: 'Marketing & Sales Strategy',
        summary: 'Go-to-market, sales enablement, and product positioning for GR Tech’s EduNest School Management System.',
        highlights: [
          'Structured B2B pitch decks and outbound narratives for school administrators.',
          'Simplified complex ERP workflows into clear value propositions.',
          'Supported regional institutional onboarding and product demos.'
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
      }
    },

    BANDS: {
      puppets: {
        title: 'Loose Puppets — Indie / Alt-Rock',
        desc: 'Lead guitar, songwriting & visualizers. Featuring the single “Into Me”, atmospheric delay-driven riffs, and high-energy live sets.',
        trackLabel: 'Loose Puppets · Dmaj9 Delay Sketch',
        tempoMs: 320,
        arpNotes: [293.66, 369.99, 440.0, 554.37, 659.25, 554.37, 440.0, 369.99]
      },
      mozae: {
        title: 'Mozae (Mozé) — Live & Collaborative',
        desc: 'Genre-bending live performances including shows like Pluribus, fusing indie rock dynamics with expressive, layered guitar arrangements.',
        trackLabel: 'Mozae · Em9 Groove Sketch',
        tempoMs: 290,
        arpNotes: [164.81, 246.94, 293.66, 369.99, 493.88, 369.99, 293.66, 246.94]
      },
      khayaban: {
        title: 'Khayaban — English, Urdu & Kashmiri Originals',
        desc: 'Intimate acoustic and electric songwriting rooted in Kashmir, weaving English, Urdu, and Kashmiri poetry into modern folk-rock textures.',
        trackLabel: 'Khayaban · Am9 Acoustic Sketch',
        tempoMs: 390,
        arpNotes: [220.0, 261.63, 329.63, 493.88, 523.25, 493.88, 329.63, 261.63]
      }
    }
  };
})(window);
