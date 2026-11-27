export const projectDetails = {
  title: "Beginner Game Development Framework Learning Progression Analysis",
  subtitle: "Understanding how abstraction trade-offs impact long-term developer mastery, autonomy, and error recovery in game engineering education.",
  abstract: "Learning game development means acquiring graphics, input handling, audio, physics and game design simultaneously, and a beginner framework hides complexity to let a learner produce something quickly. However, hiding it can also prevent them learning what was hidden, so the learner ships a first game and cannot progress beyond the framework's built-in patterns. The consequence is a workflow that excludes users, increases task error or presents advice without adequate explanation.",
  author: "Capstone Researcher",
  date: "Academic Year 2025-2026",
  category: "Computer Science & Pedagogy Analysis"
};

export const corePillars = [
  {
    id: "graphics",
    name: "Graphics & Rendering",
    icon: "Monitor",
    color: "from-cyan-500 to-blue-600",
    badgeColor: "border-cyan-500/30 text-cyan-400 bg-cyan-950/40",
    hiddenComplexity: "Double buffering, GPU shader pipelines, draw calls, texture atlases, coordinate space matrices (World/View/Projection).",
    frameworkConvenience: "Single function calls like `draw_sprite(x, y)` or dropping a visual Sprite Node in an inspector.",
    learningDeficit: "Learners struggle when performance drops due to high draw calls, or when custom shader effects / 3D lighting are required.",
    codeComparison: {
      framework: "// GameMaker / Scratch\ndraw_sprite(spr_player, 0, x, y);",
      lowLevel: "// Raw OpenGL / Raylib\nBeginDrawing();\nClearBackground(BLACK);\nDrawTextureEx(playerTexture, position, rotation, scale, WHITE);\nEndDrawing();"
    }
  },
  {
    id: "input",
    name: "Input Handling",
    icon: "Gamepad2",
    color: "from-purple-500 to-indigo-600",
    badgeColor: "border-purple-500/30 text-purple-400 bg-purple-950/40",
    hiddenComplexity: "Hardware polling vs OS event queues, key debounce, axis normalization, buffer windows, re-mapping layers.",
    frameworkConvenience: "`if (is_key_pressed('space')) jump();` or drag-and-drop key binding triggers.",
    learningDeficit: "Learners cannot build responsive combo systems, action buffering, rebindable controls, or multi-gamepad local multiplayer.",
    codeComparison: {
      framework: "// High Level\nif (Input.is_action_just_pressed('ui_accept')):\n    jump()",
      lowLevel: "// Low Level Event Queue\nwhile (SDL_PollEvent(&event)) {\n  if (event.type == SDL_KEYDOWN && event.key.keysym.sym == SDLK_SPACE) {\n    buffer_input(ACTION_JUMP, current_time);\n  }\n}"
    }
  },
  {
    id: "audio",
    name: "Audio Engineering",
    icon: "Volume2",
    color: "from-emerald-500 to-teal-600",
    badgeColor: "border-emerald-500/30 text-emerald-400 bg-emerald-950/40",
    hiddenComplexity: "PCM buffer streams, mixing channels, dynamic spatial panning, Doppler effects, latency buffers, sample rate matching.",
    frameworkConvenience: "`play_sound('laser.wav')` automatically firing and forgetting.",
    learningDeficit: "Difficulty managing polyphony limits, adaptive music layering, volume ducking, and 3D spatial positioning.",
    codeComparison: {
      framework: "// Beginner Framework\nplay_sound(sound_laser);",
      lowLevel: "// Audio Stream Buffer\nAudioStream stream = InitAudioStream(44100, 16, 2);\nUpdateAudioStream(stream, pcmBuffer, sampleCount);"
    }
  },
  {
    id: "physics",
    name: "Physics & Collisions",
    icon: "Boxes",
    color: "from-amber-500 to-orange-600",
    badgeColor: "border-amber-500/30 text-amber-400 bg-amber-950/40",
    hiddenComplexity: "AABB bounding boxes, Separating Axis Theorem (SAT), impulse resolution, raycasting, tunneling prevention, sub-stepping.",
    frameworkConvenience: "Ticking 'RigidBody' box and adding a collider node for instant gravity and bouncing.",
    learningDeficit: "The learner faces game-breaking bugs when fast projectiles phase through walls (tunneling) or character controls feel 'floaty'.",
    codeComparison: {
      framework: "// High Level Engine\nbody.move_and_slide()",
      lowLevel: "// Custom SAT Collision\nVector2 overlap = CalculateSATOverlap(shapeA, shapeB);\nif (overlap.magnitude > 0) {\n    ResolveImpulse(bodyA, bodyB, overlap.normal);\n}"
    }
  },
  {
    id: "gamedesign",
    name: "Game Loop & Architecture",
    icon: "Cpu",
    color: "from-rose-500 to-pink-600",
    badgeColor: "border-rose-500/30 text-rose-400 bg-rose-950/40",
    hiddenComplexity: "Delta time step variations, fixed vs variable update loops, state machine transitions, entity component separation.",
    frameworkConvenience: "`update()` lifecycle hooks provided automatically per object frame.",
    learningDeficit: "Physics breaks at different monitor refresh rates (60Hz vs 144Hz) because delta time wasn't decoupled from rendering.",
    codeComparison: {
      framework: "// Engine Managed Hook\nfunc _process(delta):\n    position.x += 100 * delta",
      lowLevel: "// Explicit Game Loop\nwhile (!shouldClose) {\n  double current = GetTime();\n  double elapsed = current - previous;\n  lag += elapsed;\n  while (lag >= MS_PER_UPDATE) {\n    UpdatePhysics(MS_PER_UPDATE);\n    lag -= MS_PER_UPDATE;\n  }\n  Render(lag / MS_PER_UPDATE);\n}"
    }
  }
];

export const frameworkLevels = [
  {
    level: 1,
    name: "Block & Visual Editors",
    examples: "Scratch, Construct 3, MakeCode",
    abstractionScore: 95,
    speedToFirstGame: 95,
    deepUnderstanding: 15,
    errorAutonomy: 10,
    skillTransferability: 20,
    description: "Maximum abstraction. Logic is visual blocks; engine handle loops, rendering, physics, and input implicitly.",
    consequence: "High initial motivation, but immediate wall when attempting mechanics outside pre-made block behaviors."
  },
  {
    level: 2,
    name: "High-Level Node Engines",
    examples: "GameMaker (GML), Godot Engine, Unity (Basic)",
    abstractionScore: 75,
    speedToFirstGame: 80,
    deepUnderstanding: 40,
    errorAutonomy: 35,
    skillTransferability: 55,
    description: "Component/Node based architecture. High convenience with exposed scripting APIs and physics engines.",
    consequence: "Learners often treat nodes as black boxes. When move_and_slide() fails, they lack math skills to fix collision."
  },
  {
    level: 3,
    name: "Low-Level Libraries & Frameworks",
    examples: "Raylib, Love2D, MonoGame, Pygame",
    abstractionScore: 40,
    speedToFirstGame: 45,
    deepUnderstanding: 85,
    errorAutonomy: 80,
    skillTransferability: 90,
    description: "Requires explicit main game loop, delta time multiplication, asset loading, and manual state management.",
    consequence: "Slower time-to-first-game, but builds deep mental models of frame timings and state structures."
  },
  {
    level: 4,
    name: "Custom Engine & Graphics API",
    examples: "C++ / OpenGL, Vulkan, WebGL, Rust (WGPU)",
    abstractionScore: 10,
    speedToFirstGame: 15,
    deepUnderstanding: 98,
    errorAutonomy: 95,
    skillTransferability: 99,
    description: "Zero magic. Manual memory, GPU shader compilation, vector math pipelines, windowing systems.",
    consequence: "High barrier to entry, ultimate architectural control, total independence from third-party engine deprecation."
  }
];

export const progressionStages = [
  {
    step: "01",
    title: "Guided Abstraction (Initial Win)",
    subtitle: "Shipping the First Game Quickly",
    description: "The learner uses built-in templates, drag-and-drop nodes, or black-box helper functions to complete a playable prototype in hours.",
    status: "Success Peak",
    badge: "High Velocity",
    color: "border-cyan-500/50 bg-cyan-950/20 text-cyan-400"
  },
  {
    step: "02",
    title: "The Abstraction Wall",
    subtitle: "Hitting Built-in Limitations",
    description: "The learner attempts custom mechanics (e.g., custom gravity, dynamic audio ducking, sub-pixel movement). Built-in nodes produce unpredictable glitches.",
    status: "Crisis Point",
    badge: "High Task Error",
    color: "border-amber-500/50 bg-amber-950/20 text-amber-400"
  },
  {
    step: "03",
    title: "Superficial Copy-Paste Loop",
    subtitle: "Advice Without Rationale",
    description: "Seeking help online, the learner copy-pastes forum workaround snippets without understanding underlying linear algebra or delta time math.",
    status: "Stagnation",
    badge: "Knowledge Void",
    color: "border-rose-500/50 bg-rose-950/20 text-rose-400"
  },
  {
    step: "04",
    title: "Deconstruction & Unboxing",
    subtitle: "Peeling Back Framework Layers",
    description: "Learner rebuilds mechanics using raw math/loops (e.g. writing custom AABB collision or delta time calculation) in a low-level framework like Raylib.",
    status: "Mastery Transition",
    badge: "Autonomy Achieved",
    color: "border-emerald-500/50 bg-emerald-950/20 text-emerald-400"
  }
];

export const consequenceAnalysis = [
  {
    title: "1. Exclusionary Workflows",
    icon: "UserX",
    color: "from-rose-500 to-red-600",
    description: "When frameworks hide architectural realities, non-traditional learners or those wanting custom mechanics are excluded because the 'gui way' is the only documented path.",
    impact: "Learners without formal CS backgrounds feel alienated when pre-set configurations don't fit their game concept."
  },
  {
    title: "2. Elevated Task Error Rate",
    icon: "AlertTriangle",
    color: "from-amber-500 to-yellow-600",
    description: "Because the learner doesn't know how input buffers or delta time tick rates operate under the hood, subtle bugs emerge (e.g., floating physics on 144Hz monitors).",
    impact: "Hours spent debugging symptoms rather than fixing root architectural misunderstandings."
  },
  {
    title: "3. Advice Without Rationale",
    icon: "HelpCircle",
    color: "from-purple-500 to-indigo-600",
    description: "Online community advice degenerates into 'just use Node X' or 'check box Y' rather than explaining math, memory pointers, or loop mechanics.",
    impact: "Learners ship games without acquiring foundational software engineering principles."
  }
];

export const recommendations = [
  {
    title: "Dual-Track Pedagogy ('Unbox the Engine')",
    desc: "Teach rapid prototyping in high-level engines (e.g., Godot) in parallel with 1-week unboxing exercises in low-level frameworks (e.g., Raylib) to reveal hidden math."
  },
  {
    title: "Explicit Abstraction Declarations",
    desc: "Framework documentation should explicitly state: 'This function abstracts X vector math and Y collision detection' so learners know what is hidden."
  },
  {
    title: "Progressive Scaffolding Removal",
    desc: "Guide learners to transition from built-in character controllers to custom physics loops as project complexity grows."
  }
];
