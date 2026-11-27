export const courseRoadmapMap = {
  // 1. C# Programming & Unity Environment
  "csharp-unity": {
    courseId: "csharp-unity",
    courseTitle: "Unity C#",
    fullTitle: "Unity Development & C# Environment",
    level: "BEGINNER",
    description: "Master Unity by exploring C# event loops, vector mathematics, component referencing, and essential game architecture to create your first game!",
    completionTime: "22h",
    learnersCount: "92.4K",
    bannerImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=80",
    bannerGradient: "from-[#0f172a] via-[#1e1b4b] to-[#311042]",
    totalExercises: 41,
    completedExercisesCount: 2,
    totalProjects: 2,
    completedProjectsCount: 0,
    totalXp: 435,
    earnedXp: 20,
    earnedBadgesCount: 1,
    totalBadgesCount: 8,
    chapters: [
      {
        nodeNumber: 1,
        title: "Hello World & Scripting Setup",
        description: "Learn the basics of Unity C# scripting and write your first program!",
        isExpanded: true,
        isLocked: false,
        exercises: [
          { id: "ex-1-1", number: 1, title: "First Program", status: "done", xp: "10XP" },
          { id: "ex-1-2", number: 2, title: "Hello World", status: "done", xp: "10XP" },
          { id: "ex-1-3", number: 3, title: "Debug.Log Console Output", status: "active", xp: "+10XP" },
          { id: "ex-1-4", number: 4, title: "Error Logs & Stack Traces", status: "locked", xp: "???" }
        ]
      },
      {
        nodeNumber: 2,
        title: "Variables & Data Types",
        description: "Store player health, speed, transform positions, and string tags.",
        isExpanded: false,
        isLocked: false,
        exercises: [
          { id: "ex-2-1", number: 1, title: "Ints, Floats & Bools", status: "active", xp: "+10XP" },
          { id: "ex-2-2", number: 2, title: "Vector3 Positions", status: "locked", xp: "???" }
        ]
      },
      {
        nodeNumber: 3,
        title: "Control Flow & Event Hooks",
        description: "If statements, Start(), Update(), and FixedUpdate() timing.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: [
          { id: "ex-3-1", number: 1, title: "Update vs FixedUpdate", status: "locked", xp: "???" }
        ]
      },
      {
        nodeNumber: 4,
        title: "Loops & Frame Independence",
        description: "For loops, Time.deltaTime, and variable refresh rate handling.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: [
          { id: "ex-4-1", number: 1, title: "Time.deltaTime Mastery", status: "locked", xp: "???" }
        ]
      },
      {
        nodeNumber: "🎯",
        title: "Checkpoint Project: C# Player Movement",
        description: "Build a complete 2D player movement controller with keyboard controls!",
        isProject: true,
        isLocked: false,
        isClub: true,
        exercises: [
          { id: "ex-p1", number: 1, title: "Checkpoint 1: Player Controller", status: "locked", xp: "+50XP" }
        ]
      },
      {
        nodeNumber: 5,
        title: "Component Referencing (GetComponent)",
        description: "Access Rigidbodies, Animators, and AudioSources from C# scripts.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 6,
        title: "Input.GetAxis & Key Polling",
        description: "Map WASD, Arrow keys, and Gamepads to movement vectors.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 7,
        title: "Prefabs & Instantiation",
        description: "Spawn bullets and enemies dynamically using Instantiate().",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 8,
        title: "GameManager Singleton Pattern",
        description: "Persistent game state management across scene loads.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🚀",
        title: "Final Capstone: Endless Runner Engine",
        description: "Publish your complete endless runner C# game to the GameDevDex showcase!",
        isProject: true,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "📜",
        title: "Certified Unity C# Developer",
        description: "Earn and download your official GameDevDex Unity Developer Certificate!",
        isCertificate: true,
        isLocked: true,
        isClub: true,
        exercises: []
      }
    ],
    badges: [
      { id: 1, icon: "⚙️", name: "Unity Init", unlocked: true },
      { id: 2, icon: "💎", name: "Variable Hero", unlocked: false },
      { id: 3, icon: "🛡️", name: "Loop Master", unlocked: false },
      { id: 4, icon: "⚡", name: "Delta Time Wizard", unlocked: false },
      { id: 5, icon: "🎯", name: "Movement Pro", unlocked: false },
      { id: 6, icon: "📦", name: "Prefab Spawner", unlocked: false },
      { id: 7, icon: "🧠", name: "Singleton Architect", unlocked: false },
      { id: 8, icon: "🏆", name: "Certified Dev", unlocked: false }
    ],
    cheatSheets: [
      { id: 1, title: "C# Unity Scripting Syntax", unlockReq: "Unlock after Ch. 4", unlocked: false },
      { id: 2, title: "MonoBehaviour Lifecycle Diagram", unlockReq: "Unlock after Ch. 8", unlocked: false }
    ]
  },

  // 2. Unity Colliders & 2D Effectors Roadmap
  "colliders-physics": {
    courseId: "colliders-physics",
    courseTitle: "Unity Colliders",
    fullTitle: "Unity Colliders & 2D Effectors",
    level: "BEGINNER",
    description: "Master Unity 2D/3D colliders, Rigidbodies, trigger events, physics materials, raycasts, and continuous collision detection!",
    completionTime: "18h",
    learnersCount: "74.1K",
    bannerImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1600&q=80",
    bannerGradient: "from-[#1e1b4b] via-[#311042] to-[#4c0519]",
    totalExercises: 34,
    completedExercisesCount: 1,
    totalProjects: 2,
    completedProjectsCount: 0,
    totalXp: 380,
    earnedXp: 15,
    earnedBadgesCount: 1,
    totalBadgesCount: 8,
    chapters: [
      {
        nodeNumber: 1,
        title: "Box, Circle & Mesh Colliders",
        description: "Learn bounding shapes, collision bounds, and trigger bounds in Unity.",
        isExpanded: true,
        isLocked: false,
        exercises: [
          { id: "col-1-1", number: 1, title: "Collider Setup", status: "done", xp: "15XP" },
          { id: "col-1-2", number: 2, title: "Trigger Detection", status: "active", xp: "+15XP" }
        ]
      },
      {
        nodeNumber: 2,
        title: "Rigidbodies & Physics Gravity",
        description: "Dynamic vs Kinematic Rigidbodies, gravity scale, and mass properties.",
        isExpanded: false,
        isLocked: false,
        exercises: [
          { id: "col-2-1", number: 1, title: "Rigidbody Force Physics", status: "active", xp: "+15XP" }
        ]
      },
      {
        nodeNumber: 3,
        title: "OnTriggerEnter vs OnCollisionEnter",
        description: "Differentiate between physical response vs non-blocking trigger zones.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 4,
        title: "Physics Materials & Friction",
        description: "Bounciness, static friction, and dynamic friction setup.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🎯",
        title: "Checkpoint Project: 2D Physics Pinball",
        description: "Build a pinball table using physics materials and bouncy colliders!",
        isProject: true,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 5,
        title: "Unity 2D Buoyancy Effector",
        description: "Simulate fluid dynamics, water density, and floating bodies.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 6,
        title: "Platformer & Area Effectors",
        description: "One-way platforms, conveyor belts, and wind force fields.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 7,
        title: "Raycasting & Linecasts",
        description: "Cast rays to detect ground alignment and line of sight.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 8,
        title: "Continuous Collision Detection (CCD)",
        description: "Prevent fast bullet tunneling through thin walls.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🚀",
        title: "Final Capstone: Physics Puzzle Platformer",
        description: "Ship a complete physics puzzle game with effectors and raycasts!",
        isProject: true,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "📜",
        title: "Certified Unity Physics Engineer",
        description: "Earn your official Unity Physics & Colliders Certification!",
        isCertificate: true,
        isLocked: true,
        isClub: true,
        exercises: []
      }
    ],
    badges: [
      { id: 1, icon: "🎯", name: "Collider Champ", unlocked: true },
      { id: 2, icon: "🌊", name: "Buoyancy Master", unlocked: false },
      { id: 3, icon: "⚡", name: "Effector Pro", unlocked: false },
      { id: 4, icon: "🏹", name: "Raycast Wizard", unlocked: false }
    ],
    cheatSheets: [
      { id: 1, title: "Unity Colliders & Rigidbodies Matrix", unlockReq: "Unlock after Ch. 4", unlocked: false }
    ]
  },

  // 3. Blender & Maya 3D Asset Pipeline Roadmap
  "assets-3d": {
    courseId: "assets-3d",
    courseTitle: "Blender 3D",
    fullTitle: "Blender & Maya 3D Asset Pipeline",
    level: "INTERMEDIATE",
    description: "Learn low-poly 3D modeling, UV unwrapping, rigging, Maya topology, and FBX asset exporting for game engines!",
    completionTime: "25h",
    learnersCount: "68.3K",
    bannerImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80",
    bannerGradient: "from-[#3b0764] via-[#581c87] to-[#1e1b4b]",
    totalExercises: 38,
    completedExercisesCount: 0,
    totalProjects: 2,
    completedProjectsCount: 0,
    totalXp: 450,
    earnedXp: 0,
    earnedBadgesCount: 0,
    totalBadgesCount: 8,
    chapters: [
      {
        nodeNumber: 1,
        title: "Blender 3D Mesh Basics",
        description: "Create low-poly props, extrude meshes, and organize scene collections.",
        isExpanded: true,
        isLocked: false,
        exercises: [
          { id: "art-1-1", number: 1, title: "Low-Poly Modeling", status: "active", xp: "+20XP" }
        ]
      },
      {
        nodeNumber: 2,
        title: "UV Unwrapping & Texturing",
        description: "Unwrap 3D UV maps and paint texture atlases for game assets.",
        isExpanded: false,
        isLocked: false,
        exercises: []
      },
      {
        nodeNumber: 3,
        title: "FBX Exporting & Unity Import",
        description: "Export clean FBX models, configure scale factors, and fix pivot points.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 4,
        title: "Maya Topology & Hard-Surface Modeling",
        description: "Industry Maya topology rules for clean shading and bevels.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🎯",
        title: "Checkpoint Project: 3D Dungeon Asset Kit",
        description: "Model and import a 10-piece modular dungeon environment kit into Unity!",
        isProject: true,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 5,
        title: "PBR Materials & Shader Setup",
        description: "Configure Albedo, Metallic, Roughness, and Normal maps in Unity.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 6,
        title: "Rigging & Bone Hierarchy",
        description: "Rig character limbs with bones and weight painting in Maya/Blender.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 7,
        title: "Level of Detail (LOD) Meshes",
        description: "Optimize GPU performance by setting up LOD0, LOD1, and LOD2 groups.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 8,
        title: "Unity Prefab Asset Library",
        description: "Build reusable 3D environment prefabs with pre-attached colliders.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🚀",
        title: "Final Capstone: Complete 3D World Environment",
        description: "Publish a fully textured and lit 3D game environment!",
        isProject: true,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "📜",
        title: "Certified 3D Asset Pipeline Artist",
        description: "Earn your official 3D Modeling & Unity Pipeline Certification!",
        isCertificate: true,
        isLocked: true,
        isClub: true,
        exercises: []
      }
    ],
    badges: [
      { id: 1, icon: "🎨", name: "Blender Modeler", unlocked: false },
      { id: 2, icon: "🗿", name: "UV Master", unlocked: false },
      { id: 3, icon: "🏛️", name: "Asset Kit Builder", unlocked: false }
    ],
    cheatSheets: [
      { id: 1, title: "Blender & Maya Shortcuts Cheatsheet", unlockReq: "Unlock after Ch. 4", unlocked: false }
    ]
  },

  // 4. Scripting Animations & Colliders Roadmap
  "scripting-animations": {
    courseId: "scripting-animations",
    courseTitle: "Animations",
    fullTitle: "Scripting Animations & Colliders",
    level: "INTERMEDIATE",
    description: "Control character animations, blend trees, animation events, and synchronize hurtbox colliders using C# scripts!",
    completionTime: "16h",
    learnersCount: "53.8K",
    bannerImage: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1600&q=80",
    bannerGradient: "from-[#064e3b] via-[#047857] to-[#022c22]",
    totalExercises: 30,
    completedExercisesCount: 0,
    totalProjects: 1,
    completedProjectsCount: 0,
    totalXp: 360,
    earnedXp: 0,
    earnedBadgesCount: 0,
    totalBadgesCount: 6,
    chapters: [
      {
        nodeNumber: 1,
        title: "Animator & Controller Setup",
        description: "Setup Unity Animator Controllers, state machine transitions, and entry states.",
        isExpanded: true,
        isLocked: false,
        exercises: [
          { id: "anim-1-1", number: 1, title: "Animator Setup", status: "active", xp: "+15XP" }
        ]
      },
      {
        nodeNumber: 2,
        title: "C# Animator Parameters",
        description: "Trigger animations via C# using SetBool(), SetFloat(), and SetTrigger().",
        isExpanded: false,
        isLocked: false,
        exercises: []
      },
      {
        nodeNumber: 3,
        title: "Blend Trees for 8-Way Motion",
        description: "Blend walk, run, and idle animations based on velocity inputs.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 4,
        title: "Synchronizing Hitbox Colliders",
        description: "Enable attack hurtbox colliders only during specific animation frames.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🎯",
        title: "Checkpoint Project: Animated Melee Combat",
        description: "Script a 3-combo sword attack animation with synced hitbox colliders!",
        isProject: true,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 5,
        title: "Animation Event Triggers in C#",
        description: "Fire C# sound events directly from keyframes in the Animation window.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 6,
        title: "Root Motion vs Scripted Motion",
        description: "Decouple root motion transforms from character controller velocity.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 7,
        title: "Inverse Kinematics (IK) Setup",
        description: "Align character feet to ground slopes and hands to weapon grips.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 8,
        title: "Ragdoll Physics Transitions",
        description: "Transition smoothly from animated state to active physics ragdoll.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🚀",
        title: "Final Capstone: Boss Fight Animation Engine",
        description: "Ship a complete boss fight with reactive animations and synced hitboxes!",
        isProject: true,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "📜",
        title: "Certified Game Animation Scripting Specialist",
        description: "Earn your official Animation Scripting Certification!",
        isCertificate: true,
        isLocked: true,
        isClub: true,
        exercises: []
      }
    ],
    badges: [
      { id: 1, icon: "⚔️", name: "Animator Pro", unlocked: false },
      { id: 2, icon: "💥", name: "Hitbox Sync Master", unlocked: false }
    ],
    cheatSheets: [
      { id: 1, title: "Animator Parameters & C# Guide", unlockReq: "Unlock after Ch. 4", unlocked: false }
    ]
  },

  // 5. Sound Effects & Audio Scripting Roadmap
  "audio-scripting": {
    courseId: "audio-scripting",
    courseTitle: "Audio Scripting",
    fullTitle: "Sound Effects & Audio Scripting",
    level: "BEGINNER",
    description: "Master AudioSource components, non-blocking AudioSource.PlayOneShot() calls, 3D spatial panning, and audio mixers!",
    completionTime: "15h",
    learnersCount: "48.2K",
    bannerImage: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1600&q=80",
    bannerGradient: "from-[#0f766e] via-[#115e59] to-[#042f2e]",
    totalExercises: 28,
    completedExercisesCount: 0,
    totalProjects: 1,
    completedProjectsCount: 0,
    totalXp: 320,
    earnedXp: 0,
    earnedBadgesCount: 0,
    totalBadgesCount: 6,
    chapters: [
      {
        nodeNumber: 1,
        title: "AudioSource & Sound Files",
        description: "Import WAV/OGG files, setup 3D spatial attenuation and sound properties.",
        isExpanded: true,
        isLocked: false,
        exercises: [
          { id: "aud-1-1", number: 1, title: "Scripting PlayOneShot", status: "active", xp: "+15XP" }
        ]
      },
      {
        nodeNumber: 2,
        title: "AudioSource.PlayOneShot in C#",
        description: "Play non-blocking sound effects without interrupting background music.",
        isExpanded: false,
        isLocked: false,
        exercises: []
      },
      {
        nodeNumber: 3,
        title: "Audio Mixers & Volume Channels",
        description: "Master Master, SFX, Music, and Dialogue audio mixer groups.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 4,
        title: "Volume Ducking & Pitch Variation",
        description: "Dynamically lower music volume during explosions and randomize pitch.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🎯",
        title: "Checkpoint Project: Dynamic Audio Manager",
        description: "Build a single C# AudioManager script to handle all SFX and background tracks!",
        isProject: true,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 5,
        title: "3D Spatial Sound Panning",
        description: "Configure Doppler effect, logarithmic roll-off, and spatial blend.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 6,
        title: "Footstep Surface Detection",
        description: "Play ground-specific footstep SFX (grass, stone, water) via raycast tags.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 7,
        title: "Audio Polyphony & Voice Pools",
        description: "Prevent audio crackling by limiting concurrent active sound channels.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 8,
        title: "Adaptive Music Layering",
        description: "Transition music tracks dynamically when entering combat zones.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🚀",
        title: "Final Capstone: Adaptive Soundscape Engine",
        description: "Ship a complete game soundscape with dynamic mixing and 3D spatial audio!",
        isProject: true,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "📜",
        title: "Certified Game Audio Engineer",
        description: "Earn your official Game Audio & Sound Scripting Certification!",
        isCertificate: true,
        isLocked: true,
        isClub: true,
        exercises: []
      }
    ],
    badges: [
      { id: 1, icon: "🔊", name: "Audio Maestro", unlocked: false },
      { id: 2, icon: "🎧", name: "Mixer Pro", unlocked: false }
    ],
    cheatSheets: [
      { id: 1, title: "Audio Mixer & C# Scripting Guide", unlockReq: "Unlock after Ch. 4", unlocked: false }
    ]
  },

  // 6. 2D/3D Game Mechanics & Mini-Maps Roadmap
  "game-mechanics": {
    courseId: "game-mechanics",
    courseTitle: "Game Mechanics",
    fullTitle: "2D/3D Game Mechanics & Mini-Maps",
    level: "INTERMEDIATE",
    description: "Build player controllers, coyote time, jump buffers, i-frames, inventory systems, AI state machines, and mini-map HUDs!",
    completionTime: "24h",
    learnersCount: "81.6K",
    bannerImage: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1600&q=80",
    bannerGradient: "from-[#881337] via-[#9f1239] to-[#4c0519]",
    totalExercises: 36,
    completedExercisesCount: 0,
    totalProjects: 2,
    completedProjectsCount: 0,
    totalXp: 420,
    earnedXp: 0,
    earnedBadgesCount: 0,
    totalBadgesCount: 8,
    chapters: [
      {
        nodeNumber: 1,
        title: "Player Mechanics & Acceleration",
        description: "Smooth acceleration, deceleration, friction, and responsive jump buffers.",
        isExpanded: true,
        isLocked: false,
        exercises: [
          { id: "mech-1-1", number: 1, title: "Jump Buffers & Coyote Time", status: "active", xp: "+20XP" }
        ]
      },
      {
        nodeNumber: 2,
        title: "Health, Damage & Invincibility Frames",
        description: "Player damage scripts, health bars, and i-frame blinking shaders.",
        isExpanded: false,
        isLocked: false,
        exercises: []
      },
      {
        nodeNumber: 3,
        title: "Render Textures & Mini-Map Cameras",
        description: "Setup orthographic mini-map cameras and project output to UI Canvas.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 4,
        title: "Radar & HUD Marker Icons",
        description: "Draw enemy and quest goal icons dynamically on the mini-map viewport.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🎯",
        title: "Checkpoint Project: Radar & Mini-Map HUD",
        description: "Build a top-down mini-map HUD with active enemy tracking icons!",
        isProject: true,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 5,
        title: "Inventory & Item Pickup Systems",
        description: "Grid inventory, item slot data, and pickup collision triggers.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 6,
        title: "Enemy AI State Machines (FSM)",
        description: "Script Patrol, Chase, and Attack states for enemy AI.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 7,
        title: "Save & Load Systems (JSON / PlayerPrefs)",
        description: "Persist high scores, inventory state, and level checkpoints.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 8,
        title: "Game Over & Respawn Loops",
        description: "Trigger game over screens and respawn player at active checkpoints.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🚀",
        title: "Final Capstone: Action Adventure Engine",
        description: "Publish a full action adventure game with mini-map HUD and inventory!",
        isProject: true,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "📜",
        title: "Certified Game Mechanics Architect",
        description: "Earn your official Game Mechanics Architecture Certification!",
        isCertificate: true,
        isLocked: true,
        isClub: true,
        exercises: []
      }
    ],
    badges: [
      { id: 1, icon: "🕹️", name: "Mechanics Pro", unlocked: false },
      { id: 2, icon: "🗺️", name: "Mini-Map Cartographer", unlocked: false }
    ],
    cheatSheets: [
      { id: 1, title: "Game Loop Mechanics & FSM Cheatsheet", unlockReq: "Unlock after Ch. 4", unlocked: false }
    ]
  },

  // 7. UI Design, Storytelling & Credit Scenes Roadmap
  "ui-storytelling": {
    courseId: "ui-storytelling",
    courseTitle: "UI & Storytelling",
    fullTitle: "UI Design, Storytelling & Credit Scenes",
    level: "BEGINNER",
    description: "Design Canvas UI, TextMeshPro, dialogue trees, environmental storytelling, credit screens, and custom app icons!",
    completionTime: "20h",
    learnersCount: "62.5K",
    bannerImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=80",
    bannerGradient: "from-[#4c1d95] via-[#5b21b6] to-[#2e1065]",
    totalExercises: 30,
    completedExercisesCount: 0,
    totalProjects: 1,
    completedProjectsCount: 0,
    totalXp: 350,
    earnedXp: 0,
    earnedBadgesCount: 0,
    totalBadgesCount: 6,
    chapters: [
      {
        nodeNumber: 1,
        title: "Unity Canvas & UI Anchor Points",
        description: "Configure Canvas Scaler, anchors, and pivot points for multi-resolution screens.",
        isExpanded: true,
        isLocked: false,
        exercises: [
          { id: "ui-1-1", number: 1, title: "Canvas Scaling", status: "active", xp: "+15XP" }
        ]
      },
      {
        nodeNumber: 2,
        title: "TextMeshPro & UI Components",
        description: "Style crisp game text, buttons, sliders, and health bars.",
        isExpanded: false,
        isLocked: false,
        exercises: []
      },
      {
        nodeNumber: 3,
        title: "Dialogue Trees & Typing Effects",
        description: "Script typewriter text effects and branching dialogue choices.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 4,
        title: "Environmental Storytelling Triggers",
        description: "Trigger story popups and lore logs when entering world areas.",
        isExpanded: false,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🎯",
        title: "Checkpoint Project: RPG Dialogue & Quest System",
        description: "Build an interactive dialogue box with typing text and quest rewards!",
        isProject: true,
        isLocked: false,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 5,
        title: "Main Menu & Pause Screens",
        description: "Script scene transitions, volume settings menus, and pause toggles.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 6,
        title: "Credit Scenes & Scrolling Text",
        description: "Build smooth auto-scrolling credit screens with developer attribution.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 7,
        title: "Custom Game Icons & Splash Screens",
        description: "Configure app desktop icons, build splash screens, and publish settings.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: 8,
        title: "UI Animation & Screen Fades",
        description: "Animate UI panel popups and cross-fade scene transitions.",
        isExpanded: false,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "🚀",
        title: "Final Capstone: Complete RPG Interface & Narrative",
        description: "Ship a complete narrative game with dialogue trees, HUD, and credit scenes!",
        isProject: true,
        isLocked: true,
        isClub: true,
        exercises: []
      },
      {
        nodeNumber: "📜",
        title: "Certified UI/UX & Narrative Designer",
        description: "Earn your official Game UI & Storytelling Certification!",
        isCertificate: true,
        isLocked: true,
        isClub: true,
        exercises: []
      }
    ],
    badges: [
      { id: 1, icon: "📖", name: "Storyteller", unlocked: false },
      { id: 2, icon: "🖼️", name: "UI Designer", unlocked: false }
    ],
    cheatSheets: [
      { id: 1, title: "Unity UI Canvas & Dialogue Trees Guide", unlockReq: "Unlock after Ch. 4", unlocked: false }
    ]
  }
};
