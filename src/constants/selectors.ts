
export interface SelectOption {
  id: string;
  label: string;
  description?: string;
}

export interface TreeOption {
  id: string;
  label: string;
  children?: TreeOption[];
  elements?: string[];
}

export const POSE_GROUPS = {
  body: [
    'Standing', 'Sitting', 'Lying Down', 'Kneeling', 'Crouching', 'Leaning', 'Running', 'Jumping', 'Dancing', 'Floating', 'Stretching', 'Yoga Pose', 'Fighting Stance', 'Curled Up'
  ],
  arms: [
    'Arms Behind Back', 'Arms Behind Head', 'Arms Crossed', 'Reaching Up', 'Reaching Forward', 'Hands on Hips', 'One Hand on Hip', 'Hands in Pockets', 'Holding Hair', 'Touching Lips', 'Blowing a Kiss', 'Pointing', 'Covering Chest', 'Frame Face'
  ],
  legs: [
    'Legs Crossed', 'One Leg Raised', 'Legs Spread', 'Graceful Step', 'Knees Together', 'Heels Touching', 'Feet Apart', 'Tip-toe Standing'
  ],
  expressions: [
    'Serene', 'Neutral', 'Fierce', 'Smiling', 'Mysterious', 'Seductive', 'Determined', 'Dreamy', 'Surprised', 'Angry', 'Sad', 'Pouting', 'Winking', 'Laughing'
  ]
};

export const LOCATION_TREE: TreeOption[] = [
  {
    id: 'indoors',
    label: 'Indoors',
    children: [
      {
        id: 'residential',
        label: 'Residential',
        elements: ['Bedroom', 'Living Room', 'Kitchen', 'Bathroom', 'Attic', 'Basement', 'Walk-in Closet', 'Home Library']
      },
      {
        id: 'commercial',
        label: 'Commercial',
        elements: ['Office', 'Cafe', 'Restaurant', 'Boutique Shop', 'Mall Corridor', 'Fitness Gym', 'Art Gallery', 'Nightclub']
      },
      {
        id: 'fantasy_indoors',
        label: 'Fantasy/Medieval',
        elements: ['Throne Room', 'Dungeon Cell', 'Tavern', 'Alchemist Lab', 'Temple', 'Library of Scrolls', 'Armory', 'Magic Workshop']
      },
      {
        id: 'sci_fi_indoors',
        label: 'Sci-Fi/Tech',
        elements: ['Command Bridge', 'Cryo Chamber', 'Hangar Bay', 'Med-bay', 'Cyber Cafe', 'Neon Laboratory', 'Engine Room', 'Space Pod']
      }
    ]
  },
  {
    id: 'outdoors',
    label: 'Outdoors',
    children: [
      {
        id: 'nature',
        label: 'Nature',
        elements: ['Enchanted Forest', 'Moonlight Meadow', 'Flower Garden', 'Frozen Tundra', 'Desert Dunes', 'Autumn Woods', 'Bamboo Grove', 'Waterfall Edge']
      },
      {
        id: 'urban',
        label: 'Urban',
        elements: ['Cyberpunk Alley', 'Rooftop View', 'City Park', 'Old Street', 'Train Station', 'Modern Plaza', 'Industrial Zone', 'Harbor Dock']
      },
      {
        id: 'ruins',
        label: 'Historical/Ruins',
        elements: ['Ancient Temple', 'Greek Columns', 'Castle Walls', 'Overgrown Jungle Ruins', 'Deserted Town', 'Abandoned Asylum', 'Cemetery', 'Stonehenge-like site']
      }
    ]
  },
  {
    id: 'underwater',
    label: 'Underwater',
    elements: ['Coral Reef', 'Deep Sea Trench', 'Sunken Ship', 'Crystal Cave (Underwater)', 'Mermaid Palace', 'Underwater Kelp Forest', 'Bioluminescent Abyss']
  },
  {
    id: 'space',
    label: 'Space',
    elements: ['Nebula Backdrop', 'Moon Surface', 'Asteroid Belt', 'Near a Black Hole', 'Alien Planet surface', 'Inside a Wormhole', 'Station Exterior']
  }
];

export const LIGHTING_DATA = {
  main_sources: [
    'Cinematic', 'Studio Softbox', 'Natural Sunlight', 'Moonlight', 'Sunset Golden Hour', 'High Key', 'Low Key', 'Rim Lighting', 'Backlit', 'Top Down (God rays)'
  ],
  additional_effects: [
    'Volumetric Fog', 'Neon Glow', 'Particle Dust', 'Reflective Puddles', 'Strong Shadows', 'Soft Diffuse', 'Hard Edge Lighting', 'Colored Filters (Blue/Pink)', 'Dramatic Chiaroscuro'
  ],
  emitting_objects: [
    'Candles', 'Lanterns', 'Glowing Runes', 'Holograms', 'Fireflies', 'Campfire', 'Flashlight', 'Electronic Screens', 'Stars', 'Aurora Borealis'
  ]
};

export const HAIR_DATA = {
  base_colors: [
    'Platinum Blonde', 'Raven Black', 'Sunset Red', 'Silver White', 'Emerald Green', 'Sapphire Blue', 'Amethyst Purple', 'Golden Honey', 'Chestnut Brown', 'Rose Pink', 'Neon Coral', 'Lavender Mist'
  ],
  additional_colors: [
    'Electric Blue Highlights', 'Pink Ombre', 'Silver Streaks', 'Rainbow Tips', 'Hidden Tints', 'Icy Roots', 'Copper Lowlights'
  ],
  styles: [
    'Long Wavy', 'Short Pixie', 'Braided Crown', 'Loose Tresses', 'Messy Bun', 'Bob Cut', 'Sideswept', 'Ponytail', 'High Bun', 'Straight Silky', 'Curled End', 'Asymmetric Bob', 'Twin Tails'
  ],
  details: [
    'Flower Crown', 'Gold Ribbons', 'Crystal Hairpins', 'Tech Headset', 'Cybernetic Plugs', 'Wet Look', 'Windblown', 'Veiled', 'Feather Ornaments'
  ]
};

export const EYE_DATA = {
  iris_colors: [
    'Azure Blue', 'Emerald Green', 'Liquid Gold', 'Violet Flame', 'Steel Gray', 'Crimson Red', 'Glowing White', 'Icy Blue', 'Heterochromia (Blue/Gold)', 'Black Void', 'Nebula Eyes'
  ],
  shapes: [
    'Almond', 'Round', 'Cat-eye', 'Narrow', 'Large Doe-like', 'Monolid', 'Sharp', 'Slanted', 'Deep Set'
  ],
  makeup: [
    'Natural', 'Smokey Eyes', 'Pearl Gloss', 'Glitter Accent', 'Tribal Paint', 'Vivid Eyeshadow', 'Matte Finish', 'Gothic', 'Winged Eyeliner', 'Gold Leaf Accents'
  ],
  details: [
    'Long Eyelashes', 'Beauty Mark Nearby', 'Glowing Iris', 'Contracting Pupils', 'Slit Pupils', 'Swirling Energy', 'Jeweled Lashes'
  ]
};

export const ORIGIN_DATA = {
  species: [
    'Human', 'Elf', 'Dwarf', 'Tiefling', 'Dragonborn', 'Halfling', 'Gnome', 'Orc', 'Half-Orc', 'Half-Elf', 'Tabaxi', 'Aasimar', 'Genasi', 'Firbolg', 'Kenku', 'Lizardfolk', 'Tortle', 'Goliath'
  ],
  sf_variants: [
    'Asari-like', 'Twi\'lek-like', 'Kryptonian', 'Vulcan-like', 'Android/Gynoid', 'Cyber-enhanced Human', 'Martian', 'Na\'vi-like', 'Grey Alien', 'Synth'
  ],
  subspecies: [
    'High/Sun', 'Wood/Sylvan', 'Drow/Dark', 'Sea/Aquatic', 'Mountain', 'Hill', 'Infernal', 'Abyssal', 'Metallic', 'Chromatic'
  ],
  genders: [
    'Female', 'Male', 'Non-binary', 'Androgynous', 'Feminine-leaning', 'Masculine-leaning'
  ],
  details: [
    'Half-breed traits', 'Fey-touched', 'Shadow-cursed', 'Eldritch-marked', 'Celestial-winged', 'Demonic-horns', 'Mechanical implants', 'Bioluminescent patches'
  ]
};

export const VIEW_DATA = {
  angles: [
    'Eye Level', 'High Angle', 'Low Angle', 'Bird\'s Eye View', 'Worm\'s Eye View', 'Three-quarter view', 'Profile view', 'Back View', 'Full Frontal', 'Top down'
  ],
  body_parts: [
    'head', 'left arm', 'right arm', 'left leg', 'right leg', 'chest', 'torso', 'back', 'hips', 'hands', 'feet', 'genitals'
  ]
};

export const SKIN_DATA = {
  tones: [
    'Porcelain', 'Fair', 'Pale', 'Creamy', 'Tanned', 'Olive', 'Golden', 'Bronze', 'Deep Ebony', 'Obsidian', 'Pale Lilac', 'Luminous Blue', 'Emerald Green'
  ],
  modifiers: [
    'Sharp tan lines', 'Faint tan lines', 'Moles', 'Freckles', 'Birthmarks', 'Vitiligo patches', 'Scarring', 'Stretch marks'
  ],
  tattoos: [
    'Full sleeve', 'Back piece', 'Chest tattoo', 'Geometric patterns', 'Tribal ink', 'Floral watercolor', 'Small symbols', 'Henna-style'
  ],
  markings: [
    'Glowing runes', 'War paint', 'Animalistic stripes', 'Dotted patterns', 'Cybernetic circuitry tattoos', 'Scale patches'
  ],
  coverings: [
    'Sweat glistening', 'Body oil sheen', 'Grime/Dirt smudges', 'Wet skin', 'Frost crystals', 'Golden dust'
  ]
};

export const CHEST_DATA = {
  sizes: ['Flat', 'Petite', 'Small', 'Average', 'Large', 'Voluptuous', 'Enhanced', 'Extreme'],
  volumes: ['A', 'B', 'C', 'D', 'DD', 'E', 'F', 'G', 'H', 'HH', 'J', 'K'],
  shapes: ['Round', 'Teardrop', 'Conical', 'Side-set', 'Athletic', 'Natural/Saggy'],
  areolas: {
    colors: ['Pale Pink', 'Deep Rose', 'Nut Brown', 'Dark Chocolate', 'Mauve'],
    sizes: ['Small', 'Medium', 'Large', 'Extra Large']
  },
  nipples: ['Puffy', 'Small/Flat', 'Large/Pointed', 'Inverted']
};

export const BODY_PAINT_PARTS = ['head', 'arms', 'legs', 'torso', 'chest', 'hips', 'back', 'butt', 'genitals', 'hands', 'feet', 'belly'];
export const BODY_PAINT_PATTERNS = ['Full Cover', 'Stripes', 'Spots', 'Splatters', 'Geometric', 'Tribal', 'Ornate Scrolls', 'Floral', 'Honeycomb', 'Gradient'];

export const CLOTHING_DATA = {
  base: ['Nude', 'Lingerie', 'Bikini', 'Revealing Dress', 'Sheer Fabric', 'Latex Suit', 'Silk Wrap'],
  decorations: ['Anklets', 'Bracelets', 'Necklace', 'Choker', 'Ropes', 'Chains', 'Body Harness', 'Tiara', 'Arm-bands'],
  metals: ['Gold', 'Silver', 'Platinum', 'Rose Gold', 'Copper', 'Blackened Steel', 'Etheric Glow'],
  gemstones: ['Diamond', 'Ruby', 'Emerald', 'Sapphire', 'Amethyst', 'Opal', 'Topaz']
};

export const BODY_HAIR_DATA = {
  locations: ['Arms', 'Legs', 'Armpits', 'Genitals'],
  thickness: ['Peach Fuzz', 'Sparse', 'Groomed', 'Dense', 'Heavy', 'Stubbles'],
  armpit_details: {
    colors: ['Natural Dark', 'Blonde', 'Red', 'Blue', 'Pink', 'Green', 'Purple', 'Rainbow']
  },
  genital_details: {
    shapes: ['Natural/Full', 'Landing Strip', 'Triangle', 'Heart', 'Initials', 'Smooth/Bald'],
    lengths: ['Stubble', 'Short', 'Medium', 'Bushy', 'Long', 'Extremely Long', 'Floor-length']
  }
};

export const AGE_DATA = {
  stages: ['Teen', 'Adolescent', 'Young Adult', 'Adult', 'Mature', 'Elderly'],
  features: [
    'Youthful Radiance', 'Supple Skin', 'Developing Form', 'Athletic Maturity', 
    'Distinguished Lines', 'Fine Wrinkles', 'Graceful Aging', 'Wisdom-etched Face'
  ]
};

export const ITEM_DATA: TreeOption[] = [
  {
    id: 'tools',
    label: 'Tools',
    children: [
      { id: 'carpenter', label: 'Carpenter Tools', elements: ['Hammer', 'Saw', 'Chisel', 'Planer', 'Mallet'] },
      { id: 'fishing', label: 'Fishing Tools', elements: ['Fishing Rod', 'Harpoon', 'Net', 'Tackle Box'] },
      { id: 'garden', label: 'Garden Tools', elements: ['Trowel', 'Shears', 'Watering Can', 'Rake'] },
      { id: 'blacksmith', label: 'Blacksmith Tools', elements: ['Tongs', 'Anvil', 'Bellows', 'Heavy Hammer'] }
    ]
  },
  {
    id: 'weapons',
    label: 'Weapons',
    children: [
      { id: 'axes', label: 'Axes', elements: ['Battle Axe', 'Hand Axe', 'Hatchet', 'Double-headed Axe'] },
      { id: 'bladed', label: 'Bladed Weapons', elements: ['Longsword', 'Dagger', 'Rapier', 'Scimitar', 'Katana', 'Claymore'] },
      { id: 'clubs', label: 'Clubs/Blunt', elements: ['Mace', 'Morning Star', 'Warhammer', 'Club', 'Flail'] },
      { id: 'spears', label: 'Spears/Polearms', elements: ['Spear', 'Halberd', 'Trident', 'Glaive', 'Lance'] },
      { id: 'ranged', label: 'Ranged', elements: ['Longbow', 'Crossbow', 'Shortbow', 'Recurve Bow'] }
    ]
  },
  {
    id: 'food',
    label: 'Food & Drink',
    elements: ['Apple', 'Chicken Leg', 'Bread Loaf', 'Wine Glass', 'Beer Mug', 'Grapes', 'Cheese Wedge', 'Platter of Fruit']
  },
  {
    id: 'other',
    label: 'Misc Objects',
    elements: ['Magic Staff', 'Crystal Orb', 'Book/Grimoire', 'Lantern', 'Torch', 'Bag of Gold', 'Compass', 'Spyglass', 'Flower Bouquet', 'Mirror']
  }
];
