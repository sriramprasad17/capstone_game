export const courseLessonsMap = {
  // 1. C# & Unity Environment
  "csharp-unity": {
    courseTitle: "Unity Development & C# Environment",
    filename: "HelloWorld.cs",
    lessons: [
      {
        number: "01",
        title: "Introduction to Unity Scripting",
        conceptTitle: "The Unity Event Loop",
        conceptMarkdown: "In Unity, C# scripts inherit from MonoBehaviour. The Start() method runs once when the object is instantiated, and Update() runs once per frame.",
        codeExample: "using UnityEngine;\n\npublic class HelloWorld : MonoBehaviour {\n    void Start() {\n        Debug.Log(\"Welcome to GameDevDex!\");\n    }\n}",
        exampleOutput: "Welcome to GameDevDex!",
        instructions: "Print your character name and starting level to the Unity Console using Debug.Log().",
        starterCode: "using UnityEngine;\n\npublic class HelloWorld : MonoBehaviour {\n    void Start() {\n        // Write your code below 👇\n        Debug.Log(\"Player sriramprasad initialized at Level 1\");\n    }\n}",
        expectedOutput: "Player sriramprasad initialized at Level 1",
        xpReward: 10
      },
      {
        number: "02",
        title: "Delta Time & Frame Rates",
        conceptTitle: "Frame Independent Movement",
        conceptMarkdown: "To ensure player speed remains identical across 60Hz and 144Hz monitors, always multiply movement velocity by Time.deltaTime.",
        codeExample: "transform.Translate(Vector3.forward * speed * Time.deltaTime);",
        exampleOutput: "Position updated cleanly at 0.016s delta",
        instructions: "Calculate position update for a speed of 10 units per second using Time.deltaTime.",
        starterCode: "using UnityEngine;\n\npublic class PlayerMovement : MonoBehaviour {\n    public float speed = 10.0f;\n    void Update() {\n        float move = speed * Time.deltaTime;\n        Debug.Log(\"Moving player forward by: \" + move);\n    }\n}",
        expectedOutput: "Moving player forward by: 0.16",
        xpReward: 15
      }
    ]
  },

  // 2. Unity Colliders & Physics
  "colliders-physics": {
    courseTitle: "Unity Colliders & 2D Effectors",
    filename: "PlayerCollision.cs",
    lessons: [
      {
        number: "01",
        title: "Trigger Events & Colliders",
        conceptTitle: "OnTriggerEnter2D Detection",
        conceptMarkdown: "Triggers detect when another collider enters a zone without physically pushing it back. Useful for coin pickups and checkpoint gates.",
        codeExample: "void OnTriggerEnter2D(Collider2D other) {\n    if (other.CompareTag(\"Coin\")) {\n        Destroy(other.gameObject);\n    }\n}",
        exampleOutput: "Triggered collision with: Coin_Gold (Destroyed)",
        instructions: "Write an OnTriggerEnter2D function that checks if the hit object tag is 'Checkpoint' and logs 'Checkpoint Reached!'.",
        starterCode: "using UnityEngine;\n\npublic class PlayerCollision : MonoBehaviour {\n    void OnTriggerEnter2D(Collider2D other) {\n        // Write your collision trigger below 👇\n        if (other.CompareTag(\"Checkpoint\")) {\n            Debug.Log(\"Checkpoint Reached!\");\n        }\n    }\n}",
        expectedOutput: "Checkpoint Reached!",
        xpReward: 15
      },
      {
        number: "02",
        title: "Unity 2D Buoyancy Effectors",
        conceptTitle: "Simulating Water Dynamics",
        conceptMarkdown: "BuoyancyEffector2D applies fluid dynamics to objects tagged with Rigidbody2D inside a trigger area.",
        codeExample: "buoyancy.surfaceLevel = 2.5f;\nbuoyancy.density = 1.2f;",
        exampleOutput: "Buoyancy force applied: 9.81 N",
        instructions: "Set the buoyancy density to 2.0f and log 'Water buoyancy active'.",
        starterCode: "using UnityEngine;\n\npublic class WaterZone : MonoBehaviour {\n    void Start() {\n        float density = 2.0f;\n        Debug.Log(\"Water buoyancy active at density: \" + density);\n    }\n}",
        expectedOutput: "Water buoyancy active at density: 2.0",
        xpReward: 20
      }
    ]
  },

  // 3. Sound Effects & Audio Scripting
  "audio-scripting": {
    courseTitle: "Sound Effects & Audio Scripting",
    filename: "SoundManager.cs",
    lessons: [
      {
        number: "01",
        title: "Scripting AudioSource.PlayOneShot",
        conceptTitle: "Triggering Non-Blocking SFX",
        conceptMarkdown: "AudioSource.PlayOneShot plays an AudioClip without interrupting existing ambient background music or polyphony channels.",
        codeExample: "public AudioSource audioSource;\npublic AudioClip jumpSound;\n\nvoid Jump() {\n    audioSource.PlayOneShot(jumpSound, 0.8f);\n}",
        exampleOutput: "AudioClip 'jump_laser.wav' played on AudioSource channel 1",
        instructions: "Write code to play 'coin_pickup.wav' sound effect at volume 1.0f using audioSource.PlayOneShot().",
        starterCode: "using UnityEngine;\n\npublic class SoundManager : MonoBehaviour {\n    public AudioSource audioSource;\n    public AudioClip coinSound;\n\n    public void PlayCoinSound() {\n        // Write your sound script below 👇\n        audioSource.PlayOneShot(coinSound, 1.0f);\n        Debug.Log(\"Played SFX: coin_pickup.wav\");\n    }\n}",
        expectedOutput: "Played SFX: coin_pickup.wav",
        xpReward: 15
      }
    ]
  },

  // 4. Scripting Animations & Colliders
  "scripting-animations": {
    courseTitle: "Scripting Animations & Colliders",
    filename: "AnimationController.cs",
    lessons: [
      {
        number: "01",
        title: "Triggering Animator Parameters",
        conceptTitle: "C# to Animator Blend Trees",
        conceptMarkdown: "Control sprite states by passing parameters to the Animator component using SetTrigger() or SetBool().",
        codeExample: "animator.SetTrigger(\"Attack\");\nattackCollider.enabled = true;",
        exampleOutput: "Animator parameter 'Attack' set to true (Hurtbox active)",
        instructions: "Set 'IsRunning' boolean to true on animator and log 'Character run animation active'.",
        starterCode: "using UnityEngine;\n\npublic class AnimationController : MonoBehaviour {\n    public Animator animator;\n    void Start() {\n        // Write animation trigger below 👇\n        animator.SetBool(\"IsRunning\", true);\n        Debug.Log(\"Character run animation active\");\n    }\n}",
        expectedOutput: "Character run animation active",
        xpReward: 15
      }
    ]
  },

  // 5. 2D/3D Game Mechanics & Mini-Maps
  "game-mechanics": {
    courseTitle: "2D/3D Game Mechanics & Mini-Maps",
    filename: "MiniMapController.cs",
    lessons: [
      {
        number: "01",
        title: "Mini-Map Render Texture Setup",
        conceptTitle: "Orthographic Mini-Map Camera",
        conceptMarkdown: "Position a top-down orthographic camera above the player and project its view onto a RawImage UI Canvas using a Render Texture.",
        codeExample: "miniMapCamera.transform.position = new Vector3(player.x, player.y + 20, player.z);",
        exampleOutput: "MiniMap camera locked to Player (x: 12, y: 5)",
        instructions: "Set the MiniMap camera size to 15.0f and log 'MiniMap viewport updated'.",
        starterCode: "using UnityEngine;\n\npublic class MiniMapController : MonoBehaviour {\n    public Camera miniMapCamera;\n    void Update() {\n        miniMapCamera.orthographicSize = 15.0f;\n        Debug.Log(\"MiniMap viewport updated to size 15\");\n    }\n}",
        expectedOutput: "MiniMap viewport updated to size 15",
        xpReward: 20
      }
    ]
  },

  // Default fallback for any unmapped course
  "default": {
    courseTitle: "Game Development Fundamentals",
    filename: "GameScript.cs",
    lessons: [
      {
        number: "01",
        title: "Game Scripting Fundamentals",
        conceptTitle: "Code Structure & Execution",
        conceptMarkdown: "Game code is executed line by line inside the core game loop. Each statement tells the engine what to calculate.",
        codeExample: "Debug.Log(\"Game loop running...\");",
        exampleOutput: "Game loop running...",
        instructions: "Print 'Game Engine Active' to the console output.",
        starterCode: "using UnityEngine;\n\npublic class GameScript : MonoBehaviour {\n    void Start() {\n        Debug.Log(\"Game Engine Active\");\n    }\n}",
        expectedOutput: "Game Engine Active",
        xpReward: 10
      }
    ]
  }
};
