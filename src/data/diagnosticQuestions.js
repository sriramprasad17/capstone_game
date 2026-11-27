export const diagnosticQuestions = [
  {
    id: 1,
    pillar: "Game Loop & Timestep",
    question: "When running your game on a 144Hz monitor, your player character moves twice as fast as on a 60Hz monitor. What is the root cause?",
    options: [
      {
        text: "The position calculation does not multiply movement vector by frame delta time (dt).",
        score: { gameLoop: 100, graphics: 20, physics: 50 },
        isCorrect: true,
        feedback: "Spot on! Without delta time multiplication, movement speed scales with FPS instead of real-world time."
      },
      {
        text: "The GPU graphics driver needs to be updated.",
        score: { gameLoop: 0, graphics: 0, physics: 0 },
        isCorrect: false,
        feedback: "Incorrect. Refresh rate variations are handled in software by decoupling physics from rendering timesteps."
      },
      {
        text: "You didn't tick the 'Enable V-Sync' checkbox in the engine inspector.",
        score: { gameLoop: 30, graphics: 10, physics: 0 },
        isCorrect: false,
        feedback: "V-Sync caps FPS but doesn't fix underlying variable timestep logic errors."
      }
    ]
  },
  {
    id: 2,
    pillar: "Physics & Collisions",
    question: "A high-speed laser bullet passes completely through a thin wall without triggering a collision. Why does this 'tunneling' happen?",
    options: [
      {
        text: "In discrete collision detection, the bullet position jumped past the wall bounding box in a single frame update.",
        score: { physics: 100, gameLoop: 80 },
        isCorrect: true,
        feedback: "Correct! Fast objects require Continuous Collision Detection (CCD) or raycasting sub-stepping."
      },
      {
        text: "The wall sprite texture atlas has corrupt alpha pixels.",
        score: { physics: 0, graphics: 10 },
        isCorrect: false,
        feedback: "Texture alpha affects visual transparency, not physical collision bounding boxes."
      },
      {
        text: "The RigidBody node mass is set too low.",
        score: { physics: 20, gameLoop: 0 },
        isCorrect: false,
        feedback: "Mass affects momentum resolution after collision, but not detection of fast step passes."
      }
    ]
  },
  {
    id: 3,
    pillar: "Graphics & Rendering",
    question: "Your 2D pixel-art game experiences sudden frame drops when spawning 500 enemy sprites. What optimization is needed?",
    options: [
      {
        text: "Batch individual draw calls using a Texture Atlas and Sprite Batcher.",
        score: { graphics: 100, physics: 30 },
        isCorrect: true,
        feedback: "Excellent! Reducing GPU draw call overhead by batching textures restores smooth 60 FPS."
      },
      {
        text: "Delete enemy audio files to free up GPU memory.",
        score: { graphics: 0, audio: 10 },
        isCorrect: false,
        feedback: "Audio files reside in RAM/Audio buffers, not GPU draw call pipelines."
      },
      {
        text: "Increase player movement speed to defeat enemies faster.",
        score: { graphics: 0, gameLoop: 0 },
        isCorrect: false,
        feedback: "Gameplay tricks don't solve rendering draw call bottlenecks."
      }
    ]
  },
  {
    id: 4,
    pillar: "Input Handling",
    question: "When pressing 'Jump' right before landing on a platform, the jump command is missed. What input system pattern solves this?",
    options: [
      {
        text: "Input Action Buffering (storing recent inputs within a small time window e.g., 0.15s).",
        score: { input: 100, gameLoop: 60 },
        isCorrect: true,
        feedback: "Bingo! Action buffering ensures responsive player feel even if button press occurs slightly before landing."
      },
      {
        text: "Replacing the keyboard with a mechanical gaming keyboard.",
        score: { input: 0 },
        isCorrect: false,
        feedback: "Hardware upgrade doesn't replace software input queue buffering."
      },
      {
        text: "Calling jump() inside every render frame loop.",
        score: { input: 20, gameLoop: 10 },
        isCorrect: false,
        feedback: "Polling input inside render loop causes duplicate or missed triggers."
      }
    ]
  },
  {
    id: 5,
    pillar: "Audio Engineering",
    question: "Playing 30 explosion sound effects simultaneously produces harsh distortion and audio crackling. What audio pipeline mechanism is missing?",
    options: [
      {
        text: "Polyphony limiting, channel voice prioritization, and dynamic volume ducking.",
        score: { audio: 100, graphics: 10 },
        isCorrect: true,
        feedback: "Spot on! Audio mixers require polyphony limits and channel priority to prevent PCM buffer clipping."
      },
      {
        text: "Converting all sound files from WAV to MP3.",
        score: { audio: 20 },
        isCorrect: false,
        feedback: "Compression reduces file size but doesn't limit active voice channel clipping."
      },
      {
        text: "Turning down monitor brightness.",
        score: { audio: 0 },
        isCorrect: false,
        feedback: "Display brightness is completely unrelated to audio PCM streams."
      }
    ]
  }
];
