export const userProfile = {
  username: "sriramprasad",
  level: 1,
  totalXp: 120,
  rank: "Bronze",
  badgesCount: 3,
  dayStreak: 4,
  activeCourse: {
    title: "Unity Development Environment & C# Scripting",
    nextLesson: "Lesson 4: C# Scripting Sounds & Trigger Events",
    progressPercent: 35,
    bannerGradient: "from-[#0f172a] via-[#1e1b4b] to-[#311042]",
    pixelArtBg: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80"
  }
};

export const learnCategories = [
  {
    title: "UNITY & C# DEVELOPMENT",
    icon: "⚙️",
    items: [
      { name: "C# Programming Fundamentals", desc: "Variables, methods, classes, and Unity event loops" },
      { name: "Unity Development Environment", desc: "Inspector, scene view, prefabs, and project management" },
      { name: "Unity Colliders & Physics", desc: "Box, Mesh, Capsule colliders, Rigidbody, and triggers" },
      { name: "Unity 2D Effectors", desc: "Platformer, Area, Surface, and Buoyancy effectors" },
      { name: "Asset Adding & Management", desc: "Importing 2D/3D sprites, meshes, materials, and packages" }
    ]
  },
  {
    title: "3D MODELING & ART PIPELINE",
    icon: "🎨",
    items: [
      { name: "Blender 3D Modeling", desc: "Low-poly modeling, UV unwrapping, and asset exporting" },
      { name: "Maya 3D Asset Pipeline", desc: "Rigging, topology, and industry 3D pipeline workflows" },
      { name: "Animations & Colliders", desc: "Synchronizing hitboxes with character animation states" },
      { name: "Scripting Animations", desc: "Animator controllers, blend trees, and parameter triggers" }
    ]
  },
  {
    title: "SOUND EFFECTS & AUDIO SCRIPTING",
    icon: "🔊",
    items: [
      { name: "Sound Effects: Sound Files", desc: "WAV/OGG formats, sample rates, and audio compression" },
      { name: "Adding Sounds to Game Objects", desc: "AudioSource components, 3D spatial sound, and attenuation" },
      { name: "Scripting Sounds & Mixers", desc: "AudioSource.PlayOneShot(), volume ducking, and mixers" }
    ]
  },
  {
    title: "GAME MECHANICS, UI & STORYTELLING",
    icon: "🕹️",
    items: [
      { name: "2D & 3D Game Mechanics", desc: "Player movement, jump buffers, inventory, and health systems" },
      { name: "Mini-Maps & Radar Systems", desc: "Render textures, camera viewports, and HUD icons" },
      { name: "UI Design Concepts", desc: "Canvas scaling, anchors, menus, HUDs, and credit scenes" },
      { name: "Game Mechanics: Storytelling", desc: "Dialogue trees, cutscenes, quest logs, and environmental narrative" },
      { name: "Credit Scenes and Custom Icons", desc: "End credits scrolling, game icons, and build publishing" }
    ]
  }
];

export const learningJourneys = [
  {
    category: "Unity Engine & C# Fundamentals",
    description: "Master Unity, C# scripting, physics colliders, and asset pipelines.",
    totalCourses: 5,
    totalCertificates: 3,
    hoursContent: 55,
    courses: [
      {
        id: "csharp-unity",
        number: 1,
        title: "C# & Unity Environment",
        level: "BEGINNER",
        levelBadgeColor: "bg-[#162238] text-cyan-400 border-cyan-500/40",
        description: "Set up Unity Editor, master C# scripts, game loop hooks (Start, Update), and asset importing.",
        progress: 35,
        lessonsCount: 14,
        xpReward: 180,
        bannerBg: "from-blue-900 to-indigo-950"
      },
      {
        id: "colliders-physics",
        number: 2,
        title: "Unity Colliders & 2D Effectors",
        level: "BEGINNER",
        levelBadgeColor: "bg-[#162238] text-cyan-400 border-cyan-500/40",
        description: "Master Box, Mesh, & Circle Colliders, Rigidbody dynamics, Trigger zones, and Unity 2D Effectors.",
        progress: 10,
        lessonsCount: 12,
        xpReward: 160,
        bannerBg: "from-purple-900 to-indigo-950"
      },
      {
        id: "assets-3d",
        number: 3,
        title: "Blender & Maya Asset Pipeline",
        level: "INTERMEDIATE",
        levelBadgeColor: "bg-[#291e10] text-amber-400 border-amber-500/40",
        description: "Model 3D props in Blender & Maya, export FBX/OBJ, create materials, and configure asset prefabs.",
        progress: 0,
        lessonsCount: 16,
        xpReward: 240,
        bannerBg: "from-amber-900 to-orange-950"
      }
    ]
  },
  {
    category: "Animations, Audio & Sound Effects",
    description: "Script character animations, sync colliders, and implement spatial audio scripting.",
    totalCourses: 4,
    totalCertificates: 2,
    hoursContent: 40,
    courses: [
      {
        id: "scripting-animations",
        number: 1,
        title: "Scripting Animations & Colliders",
        level: "INTERMEDIATE",
        levelBadgeColor: "bg-[#291e10] text-amber-400 border-amber-500/40",
        description: "Control Animator blend trees via C#, trigger attack animations, and synchronize hurtbox colliders.",
        progress: 0,
        lessonsCount: 15,
        xpReward: 220,
        bannerBg: "from-emerald-900 to-teal-950"
      },
      {
        id: "audio-scripting",
        number: 2,
        title: "Sound Effects & Audio Scripting",
        level: "BEGINNER",
        levelBadgeColor: "bg-[#162238] text-cyan-400 border-cyan-500/40",
        description: "Add sound files, attach AudioSource components to GameObjects, and write C# scripts for sound effects.",
        progress: 0,
        lessonsCount: 10,
        xpReward: 150,
        bannerBg: "from-teal-900 to-cyan-950"
      }
    ]
  },
  {
    category: "Game Mechanics, UI & Storytelling",
    description: "Design mini-maps, storytelling mechanics, UI layouts, and credit scenes.",
    totalCourses: 4,
    totalCertificates: 2,
    hoursContent: 42,
    courses: [
      {
        id: "game-mechanics",
        number: 1,
        title: "2D/3D Game Mechanics & Mini-Maps",
        level: "INTERMEDIATE",
        levelBadgeColor: "bg-[#291e10] text-amber-400 border-amber-500/40",
        description: "Build player controllers, mini-maps with render textures, inventory systems, and score counters.",
        progress: 0,
        lessonsCount: 18,
        xpReward: 260,
        bannerBg: "from-rose-900 to-red-950"
      },
      {
        id: "ui-storytelling",
        number: 2,
        title: "UI Design, Storytelling & Credit Scenes",
        level: "BEGINNER",
        levelBadgeColor: "bg-[#162238] text-cyan-400 border-cyan-500/40",
        description: "Design UI canvases, HUDs, dialogue trees, environmental storytelling, credit scenes, and custom icons.",
        progress: 0,
        lessonsCount: 14,
        xpReward: 190,
        bannerBg: "from-violet-900 to-purple-950"
      }
    ]
  }
];
