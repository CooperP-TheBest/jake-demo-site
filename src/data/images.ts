// ─────────────────────────────────────────────────────────────────────────────
// IMAGE REGISTRY
// To swap an image, change only the `src` value.
// Place files in /public/images/ and update the filename here.
// ─────────────────────────────────────────────────────────────────────────────

export const images = {
  // Home Page — main hero image
  homeHero: {
    src: '/images/1b.jpg',
    alt: 'Jake in the field',
  },

  // Journey Page — main featured image
  journeyHero: {
    src: '/images/c1-home-after-the-storm.jpg',
    alt: "Jake's full story",
  },

  // Gallery carousel images (A.1 through B.2)
  gallery: [
    {
      id: 'gallery-1',
      src: '/images/a1-calm-above-the-noise.jpg',
      alt: 'Jake calm above the noise',
      title: 'Calm Above the Noise',
      objectPosition: 'center center',
      description:
        'Inside the helicopter, surrounded by tension and uncertainty, Jake remained completely composed. That calm became contagious. Soldiers trusted him because he never reacted to fear — he simply stayed focused on the task ahead. In moments where pressure consumed others, Jake stayed steady.',
    },
    {
      id: 'gallery-2',
      src: '/images/a2-always-watching.jpg',
      alt: 'Jake always watching',
      title: 'Always Watching',
      objectPosition: 'right center',
      description:
        'Jake understood patience better than most people ever will. While others scanned the horizon, moved equipment, or prepared for the next command, he remained alert without needing direction. Reliable, observant, and unwavering, he became the kind of presence soldiers learned to trust without question.',
    },
    {
      id: 'gallery-3',
      src: '/images/a3-honor-earned.jpg',
      alt: 'Jake receiving his medal',
      title: 'Honor Earned',
      objectPosition: 'center center',
      description:
        'The medal was never about recognition alone. It represented trust earned through years of consistency, loyalty, and courage under pressure. Jake did not understand ceremonies or applause, but every soldier standing in that room understood exactly why he deserved to be there.',
    },
    {
      id: 'gallery-4',
      src: '/images/A4-forged-through-training.jpg',
      alt: 'Jake in training',
      title: 'Forged Through Training',
      objectPosition: 'center center',
      description:
        'Training shaped everything Jake became. Long days in the mud, repeated drills, constant correction, and relentless discipline built a level of focus that separated him from every other dog around him. He learned to stay calm under pressure, react without hesitation, and push through exhaustion without losing composure. Before the missions and recognition, there was training — and Jake mastered it.',
    },
    {
      id: 'gallery-5',
      src: '/images/a5-among-the-men.jpg',
      alt: 'Jake among the men',
      title: 'Among the Men',
      objectPosition: 'center center',
      description:
        'Jake was never treated like equipment or a mascot. He belonged beside the men who trusted him most. In quiet moments between operations, he brought a sense of calm that no command could create. Soldiers remembered his presence the same way they remembered home — steady, familiar, and always there when it mattered.',
    },
  ],
} as const
