// Central educational content and event settings.
// Public community edition: generic celebration; staff preview disabled.
export const settings = {
  "eventYear": 2026,
  "version": "4.1",
  "calendarMode": "all-available",
  "allowPreview": false,
  "programCopyStatus": "Source-verified summaries; organizational sign-off requested before publication",
  "internalStaffBirthday": false,
  "birthday": {
    "title": "Happy Birthday, Explorer!",
    "date": "A celebration of curiosity",
    "message": "May your day be filled with curiosity, creativity, and joy!"
  },
  "mission": "Making education, health, and technology available to all.",
  "organization": "SR1",
  "tagline": "24 Days. Endless Curiosity. One Community.",
  "programs": [
    {
      "title": "C.O.O.L. Zone",
      "text": "SR1’s C.O.O.L. Zone supports learning beyond school hours and connects learners with college and career exploration.",
      "icon": "people",
      "source": "https://www.sr1tech.org/registration-cool-zone"
    },
    {
      "title": "C.O.O.L. Literacy",
      "text": "SR1’s Literacy Project builds reading comprehension and writing skills. Shared reading and book clubs make learning a group discovery.",
      "icon": "book",
      "source": "https://www.sr1tech.org/programs"
    },
    {
      "title": "Robotics",
      "text": "SR1’s Team SCARLET introduces STEM through building and programming robots, guided by STEM mentors.",
      "icon": "robot",
      "source": "https://www.sr1tech.org/programs"
    },
    {
      "title": "GO! Wild in Nature",
      "text": "SR1’s GO! Wild in Nature connects learners with Mississippi wildlife, habitats, and watershed learning through hands-on exploration.",
      "icon": "leaf",
      "source": "https://www.sr1tech.org/programs"
    }
  ]
};

export const days = [
  {
    "title": "Light Up the Village",
    "type": "decorate",
    "instruction": "Choose ornaments. Tap the tree to place them, then switch on the lights!",
    "takeaway": "A community shines when everyone can learn, stay healthy, and explore technology.",
    "connection": true,
    "day": 1
  },
  {
    "title": "What Is STEM?",
    "type": "match",
    "instruction": "Choose a field, then the everyday discovery that belongs with it.",
    "pairs": [
      [
        "Science",
        "Explore a leaf",
        "leaf"
      ],
      [
        "Technology",
        "Program a robot",
        "robot"
      ],
      [
        "Engineering",
        "Build a bridge",
        "bridge"
      ],
      [
        "Math",
        "Measure a gift",
        "ruler"
      ]
    ],
    "takeaway": "STEM means Science, Technology, Engineering, and Mathematics. We use all four every day.",
    "day": 2
  },
  {
    "title": "From Farm to Table",
    "type": "sequence",
    "instruction": "Tap the stages in the order food travels from a farm to your table.",
    "items": [
      [
        "Plant seeds",
        "seed"
      ],
      [
        "Grow and water",
        "leaf"
      ],
      [
        "Harvest food",
        "carrot"
      ],
      [
        "Deliver to market",
        "truck"
      ],
      [
        "Prepare a meal",
        "meal"
      ]
    ],
    "takeaway": "Food connects growers, transporters, cooks, and our community.",
    "day": 3
  },
  {
    "title": "Campus Explorer",
    "type": "seek",
    "instruction": "Explore the campus. Find a book, a microscope, a graduation cap, and a backpack.",
    "scene": "university",
    "items": [
      [
        "Book",
        "book"
      ],
      [
        "Microscope",
        "science"
      ],
      [
        "Graduation cap",
        "cap"
      ],
      [
        "Backpack",
        "bag"
      ]
    ],
    "takeaway": "A campus is a place to ask questions, make friends, and discover what you love.",
    "day": 4
  },
  {
    "title": "Little Engineers",
    "type": "stack",
    "instruction": "Stack three different gifts, then test your tower. What keeps it steady?",
    "takeaway": "Engineers test ideas. A broad base and a low center of mass make structures more stable.",
    "day": 5
  },
  {
    "title": "A Birthday Surprise!",
    "type": "cake",
    "wish": "May your days be filled with curiosity, creativity, and joy!",
    "instruction": "Choose a tool. Decorate your cake. Light the candles and make a wish.",
    "takeaway": "Celebrations bring people together. Share a wish for a kinder, more curious world.",
    "day": 6,
    "subtitle": "Let’s decorate a birthday cake together!"
  },
  {
    "title": "Discover What We Do",
    "type": "reveal",
    "learnMore": "https://www.sr1tech.org/programs",
    "instruction": "Open four holiday letters to discover how SR1 supports learning.",
    "takeaway": "Curiosity can connect learning, healthy choices, technology, and helping others.",
    "connection": true,
    "day": 7
  },
  {
    "title": "Santa’s Robot Helper",
    "type": "robot",
    "instruction": "Build a program to help your robot deliver the holiday gift.",
    "takeaway": "A program is a sequence of instructions. Testing and changing it is part of coding.",
    "day": 8
  },
  {
    "title": "College Discovery",
    "type": "seek",
    "instruction": "Open four college discovery guides. Explore real Mississippi university subjects and imagine a question you would ask.",
    "scene": "university",
    "items": [
      [
        "Diploma",
        "diploma"
      ],
      [
        "Library book",
        "book"
      ],
      [
        "Compass",
        "compass"
      ],
      [
        "Graduation cap",
        "cap"
      ]
    ],
    "takeaway": "College can offer many ways to explore subjects, practice skills, and meet mentors.",
    "day": 9
  },
  {
    "title": "Grow Your Holiday Garden",
    "type": "garden",
    "instruction": "Plant a seed, give it water and sunshine, and watch your garden grow.",
    "takeaway": "Plants need water, light, air, nutrients, and room to grow. Growth takes time!",
    "day": 10
  },
  {
    "title": "Christmas Tree STEM Challenge",
    "type": "buildtree",
    "instruction": "Choose a tree shape. Add at least three reused pieces to make your own creation.",
    "takeaway": "Reusing everyday materials gives old objects a new purpose and sparks creative engineering.",
    "day": 11
  },
  {
    "title": "Healthy Holiday",
    "type": "meal",
    "groups": [
      "Vegetable",
      "Fruit",
      "Whole grain",
      "Protein"
    ],
    "foods": [
      [
        "Carrot",
        "carrot",
        0
      ],
      [
        "Apple",
        "apple",
        1
      ],
      [
        "Whole wheat",
        "grain",
        2
      ],
      [
        "Beans",
        "beans",
        3
      ],
      [
        "Leafy greens",
        "leaf",
        0
      ]
    ],
    "instruction": "Build a colorful plate: choose a vegetable, fruit, whole grain, and protein.",
    "takeaway": "A variety of foods helps our bodies get different nutrients. Family meals can be colorful and delicious.",
    "day": 12
  },
  {
    "title": "Campus Memory",
    "type": "memory",
    "instruction": "Turn over two tiles at a time. Find all four matching pairs.",
    "takeaway": "Looking closely and making connections helps us remember new things.",
    "day": 13
  },
  {
    "title": "My Future Career",
    "type": "match",
    "instruction": "Match each professional with a tool they might use.",
    "pairs": [
      [
        "Scientist",
        "Microscope",
        "science"
      ],
      [
        "Farmer",
        "Hand trowel",
        "leaf"
      ],
      [
        "Engineer",
        "Measuring tool",
        "ruler"
      ],
      [
        "Healthcare worker",
        "Stethoscope",
        "heart"
      ]
    ],
    "takeaway": "Careers use many different tools. Your curiosity today can help you explore tomorrow.",
    "day": 14
  },
  {
    "title": "Winter Science",
    "type": "snowflake",
    "instruction": "Grow a snowflake on the crystal board. Each tap repeats around six arms.",
    "takeaway": "Snowflakes have six-fold symmetry because of the way water molecules form ice crystals.",
    "day": 15
  },
  {
    "title": "Underwater Discovery",
    "type": "ocean",
    "creatures": [
      [
        "Clownfish",
        "fish",
        "Clownfish can live among the tentacles of sea anemones."
      ],
      [
        "Sea turtle",
        "turtle",
        "Sea turtles breathe air and return to the surface to take a breath."
      ],
      [
        "Octopus",
        "octopus",
        "An octopus has eight arms and can change its color."
      ],
      [
        "Sea star",
        "starfish",
        "Sea stars move with many tiny tube feet."
      ]
    ],
    "instruction": "Tap each ocean creature to discover how it lives.",
    "takeaway": "Ocean habitats are connected. Caring for water helps many different living things.",
    "day": 16
  },
  {
    "title": "Explore SR1 CPSA",
    "type": "seek",
    "subtitle": "Discover our STEM and college preparatory learning community!",
    "instruction": "Explore five learning tools in our SR1 CPSA classroom. Discover how we ask, create, and learn together.",
    "scene": "lab",
    "items": [
      [
        "Robot",
        "robot"
      ],
      [
        "Ruler",
        "ruler"
      ],
      [
        "Microscope",
        "science"
      ],
      [
        "Book",
        "book"
      ]
    ],
    "takeaway": "A classroom can be a launchpad for asking questions, experimenting, and creating.",
    "day": 17
  },
  {
    "title": "Kindness Day",
    "type": "kindness",
    "challenges": [
      "Invite someone to join a game or conversation.",
      "Thank someone who helps your community.",
      "Offer to help tidy a shared space."
    ],
    "instruction": "Choose a kindness envelope. Reveal a challenge, then make a plan to share kindness.",
    "takeaway": "Small acts of kindness can help people feel connected and included.",
    "day": 18
  },
  {
    "title": "Pathways to the Future",
    "type": "pathway",
    "pathways": [
      [
        "College",
        "cap",
        "Explore subjects, work toward a degree, and learn alongside others."
      ],
      [
        "Technical education",
        "ruler",
        "Practice specialized skills through hands-on training and study."
      ],
      [
        "Workplace learning",
        "engineer",
        "Learn with mentors and gain skills through supervised experience."
      ]
    ],
    "instruction": "Visit all three pathways. Discover a different way to keep learning.",
    "takeaway": "College, technical education, and workplace learning are different paths. Learning can continue throughout life.",
    "day": 19
  },
  {
    "title": "Sustainable Christmas",
    "type": "sort",
    "instruction": "Choose a material, then the best place for it. Local recycling rules can vary.",
    "items": [
      [
        "Gift box",
        "Reuse",
        "gift"
      ],
      [
        "Cardboard box",
        "Recycle",
        "box"
      ],
      [
        "Ribbon bow",
        "Reuse",
        "ribbon"
      ],
      [
        "Clean paper",
        "Recycle",
        "clean-paper"
      ]
    ],
    "takeaway": "Reuse materials when you can. Check local rules before recycling wrapping paper and packaging.",
    "day": 20
  },
  {
    "title": "Wild in Nature",
    "type": "match",
    "instruction": "Match each animal with a habitat where it can live.",
    "pairs": [
      [
        "Polar bear",
        "Arctic sea ice",
        "bear"
      ],
      [
        "Clownfish",
        "Coral reef",
        "fish"
      ],
      [
        "Deer",
        "Forest",
        "deer"
      ],
      [
        "Frog",
        "Freshwater pond",
        "frog"
      ]
    ],
    "takeaway": "Habitats provide the food, water, shelter, and space animals need.",
    "day": 21
  },
  {
    "title": "C.O.O.L. Literacy",
    "type": "match",
    "instruction": "Read each word, then match it to its illustration.",
    "pairs": [
      [
        "Evergreen",
        "A tree that keeps leaves year-round",
        "tree"
      ],
      [
        "Lantern",
        "A light you can carry",
        "lantern"
      ],
      [
        "Gift",
        "Something given to another",
        "gift"
      ],
      [
        "Snowflake",
        "A tiny ice crystal",
        "snow"
      ]
    ],
    "takeaway": "Connecting words with pictures helps us build vocabulary and share ideas.",
    "day": 22
  },
  {
    "title": "Spread a Little Joy",
    "type": "card",
    "messages": [
      "Thank you for helping curiosity grow.",
      "You make our community brighter.",
      "Your kindness means so much."
    ],
    "instruction": "Choose a message, a color, and a decoration. Make a gratitude card to save or print.",
    "takeaway": "Saying thank you helps us notice the people and moments that make our lives brighter.",
    "day": 23
  },
  {
    "title": "Together We Shine",
    "type": "final",
    "instruction": "Tap the village lights to bring our community together in a celebration of discovery.",
    "takeaway": "Every question, kind action, and new idea adds a little light to our community.",
    "connection": true,
    "day": 24
  }
];
