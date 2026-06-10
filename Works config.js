/**
 * =====================================================
 *  WORKS ASSET CONFIG — works-config.js
 *  Single source of truth for all 3D Works categories,
 *  items, models, materials, and metadata.
 *
 *  HOW TO UPDATE ASSETS:
 *  1. Add/edit entries in the `works` array of each category
 *  2. Set `model` to a .glb path to enable the 3D viewer
 *  3. Set `thumbnail` to an image path to replace the CSS preview
 *  4. Use `materials` array to tag what materials are used
 *  5. No other code needs to change — the UI reads this file
 * =====================================================
 */

window.WORKS_CONFIG = {

  categories: [

    {
      id: "sculpting",
      number: "01",
      title: "Sculpting",
      subtitle: "Organic mastery",
      description: "High-resolution digital sculpts — from hero characters and creatures to hyper-detailed portrait studies. Every pore, wrinkle, and surface tells a story.",
      accentColor: "#00f5a0",
      icon: "sculpt",
      tags: ["ZBrush", "Blender", "Character", "Creature", "Portrait"],
      works: [
        {
          id: "sc-01",
          title: "Ancient Warrior",
          year: 2025,
          description: "High-poly hero character sculpt. Battle-worn armor and expressive face study. 12M poly ZBrush master.",
          materials: ["Skin", "Metal", "Leather", "Cloth"],
          tags: ["Character", "Warrior", "ZBrush"],
          thumbnail: "assets/images/works/sculpting/ancient-warrior.jpg",
          model: "assets/3d-objects/sculpting/ancient-warrior.glb",
          polycount: "12M",
          software: "ZBrush · Blender",
          featured: true
        },
        {
          id: "sc-02",
          title: "Dragon Bust",
          year: 2025,
          description: "Fantasy creature bust with scales, horns, and detailed skin texture. Ready for 3D print.",
          materials: ["Scales", "Bone", "Organic"],
          tags: ["Creature", "Fantasy", "Print-Ready"],
          thumbnail: "assets/images/works/sculpting/dragon-bust.jpg",
          model: "assets/3d-objects/sculpting/dragon-bust.glb",
          polycount: "8M",
          software: "ZBrush",
          featured: false
        },
        {
          id: "sc-03",
          title: "Cyborg Portrait",
          year: 2024,
          description: "Sci-fi character blend of organic flesh and hard mechanical parts. Hyper-realism meets cyberpunk.",
          materials: ["Skin", "Chrome", "Glass", "Carbon"],
          tags: ["Sci-Fi", "Cyborg", "Portrait"],
          thumbnail: "assets/images/works/sculpting/cyborg.jpg",
          model: "assets/3d-objects/sculpting/cyborg.glb",
          polycount: "15M",
          software: "ZBrush · Substance",
          featured: true
        },
        {
          id: "sc-04",
          title: "Nature Spirit",
          year: 2024,
          description: "Ethereal forest spirit with flowing organic forms, moss, and bark-like textures across the skin.",
          materials: ["Organic", "Wood", "Moss", "Stone"],
          tags: ["Fantasy", "Nature", "Spirit"],
          thumbnail: "assets/images/works/sculpting/nature-spirit.jpg",
          model: "assets/3d-objects/sculpting/nature-spirit.glb",
          polycount: "10M",
          software: "Blender · ZBrush",
          featured: false
        },
        {
          id: "sc-05",
          title: "Alien Predator",
          year: 2024,
          description: "Alien lifeform concept. Complex skin topology with bioluminescent patterning and anatomical detail.",
          materials: ["Translucent Skin", "Chitin", "Organic"],
          tags: ["Alien", "Creature", "Sci-Fi"],
          thumbnail: "assets/images/works/sculpting/alien.jpg",
          model: "assets/3d-objects/sculpting/alien.glb",
          polycount: "18M",
          software: "ZBrush",
          featured: false
        },
        {
          id: "sc-06",
          title: "Old Sage",
          year: 2023,
          description: "Hyper-detailed old man portrait. Subsurface scattering study with every skin pore and wrinkle.",
          materials: ["Aged Skin", "Hair", "Cloth"],
          tags: ["Portrait", "Realistic", "Study"],
          thumbnail: "assets/images/works/sculpting/sage.jpg",
          model: "assets/3d-objects/sculpting/sage.glb",
          polycount: "22M",
          software: "ZBrush · Marmoset",
          featured: false
        }
      ]
    },

    {
      id: "hard-surface",
      number: "02",
      title: "Hard Surface",
      subtitle: "Precision engineering",
      description: "Mechanical models, sci-fi weapons, vehicles, and industrial design — every edge sharp, every surface perfect.",
      accentColor: "#00d4ff",
      icon: "hardsurface",
      tags: ["Maya", "Blender", "Weapons", "Vehicles", "Mech"],
      works: [
        {
          id: "hs-01",
          title: "Sci-Fi Assault Rifle",
          year: 2025,
          description: "Game-ready military weapon with full PBR materials. LOD0 at 45k tris. Modular attachment system.",
          materials: ["Gunmetal", "Carbon Fiber", "Rubber", "Emissive"],
          tags: ["Weapon", "Game-Ready", "Military"],
          thumbnail: "assets/images/works/hard-surface/assault-rifle.jpg",
          model: "assets/3d-objects/hard-surface/assault-rifle.glb",
          polycount: "45K",
          software: "Maya · Substance Painter",
          featured: true
        },
        {
          id: "hs-02",
          title: "Mech Walker",
          year: 2025,
          description: "8m tall bipedal combat mech. Full rig ready for animation. Detailed interior cockpit.",
          materials: ["Steel", "Titanium", "Glass", "Rubber"],
          tags: ["Mech", "Robot", "Vehicle"],
          thumbnail: "assets/images/works/hard-surface/mech-walker.jpg",
          model: "assets/3d-objects/hard-surface/mech-walker.glb",
          polycount: "120K",
          software: "Blender · Substance",
          featured: true
        },
        {
          id: "hs-03",
          title: "Hover Bike",
          year: 2024,
          description: "Futuristic two-person hover vehicle with anti-gravity thrust pods and aerodynamic hull.",
          materials: ["Gloss Paint", "Chrome", "Carbon", "LED"],
          tags: ["Vehicle", "Sci-Fi", "Transport"],
          thumbnail: "assets/images/works/hard-surface/hover-bike.jpg",
          model: "assets/3d-objects/hard-surface/hover-bike.glb",
          polycount: "80K",
          software: "Maya",
          featured: false
        },
        {
          id: "hs-04",
          title: "Combat Drone",
          year: 2024,
          description: "Autonomous aerial combat drone with modular payload bay and articulated sensor array.",
          materials: ["Matte Metal", "Glass", "Carbon Fiber"],
          tags: ["Drone", "Military", "Tech"],
          thumbnail: "assets/images/works/hard-surface/drone.jpg",
          model: "assets/3d-objects/hard-surface/drone.glb",
          polycount: "35K",
          software: "Blender",
          featured: false
        },
        {
          id: "hs-05",
          title: "Power Armor",
          year: 2024,
          description: "Full suit power exoskeleton with hydraulic joint systems and integrated HUD display.",
          materials: ["Steel", "Ceramic Plate", "Rubber Seal", "LED"],
          tags: ["Armor", "Exoskeleton", "Military"],
          thumbnail: "assets/images/works/hard-surface/power-armor.jpg",
          model: "assets/3d-objects/hard-surface/power-armor.glb",
          polycount: "95K",
          software: "ZBrush · Maya",
          featured: false
        },
        {
          id: "hs-06",
          title: "Spacecraft Hull",
          year: 2023,
          description: "Detailed spacecraft exterior with heat-shield panels, thruster arrays, and solar collection wings.",
          materials: ["Titanium", "Heat Shield", "Solar Panel", "Glass"],
          tags: ["Space", "Vehicle", "Sci-Fi"],
          thumbnail: "assets/images/works/hard-surface/spacecraft.jpg",
          model: "assets/3d-objects/hard-surface/spacecraft.glb",
          polycount: "200K",
          software: "Maya · Houdini",
          featured: false
        }
      ]
    },

    {
      id: "character-design",
      number: "03",
      title: "Character Design",
      subtitle: "Life in polygons",
      description: "Full character pipelines from concept to game-ready. Topology optimized, rigged, and textured for real-time engines.",
      accentColor: "#a050ff",
      icon: "character",
      tags: ["Rigging", "Animation", "Unreal", "Unity", "Game-Ready"],
      works: [
        {
          id: "cd-01",
          title: "Shadow Assassin",
          year: 2025,
          description: "Stealth class character for AAA game production. Full rig, facial morphs, and 4K PBR textures.",
          materials: ["Leather", "Cloth", "Metal Buckles", "Skin"],
          tags: ["Game-Ready", "Character", "Rigged"],
          thumbnail: "assets/images/works/character/shadow-assassin.jpg",
          model: "assets/3d-objects/character/shadow-assassin.glb",
          polycount: "65K",
          software: "Blender · Substance",
          featured: true
        },
        {
          id: "cd-02",
          title: "Space Marine",
          year: 2025,
          description: "Sci-fi soldier with procedural damage, weathering maps, and battle-damage morph targets.",
          materials: ["Armor Plating", "Visor Glass", "Fabric", "Emissive"],
          tags: ["Sci-Fi", "Military", "Rigged"],
          thumbnail: "assets/images/works/character/space-marine.jpg",
          model: "assets/3d-objects/character/space-marine.glb",
          polycount: "78K",
          software: "Maya · Unreal",
          featured: true
        },
        {
          id: "cd-03",
          title: "Witch Doctor",
          year: 2024,
          description: "Fantasy healer with cloth simulation-ready robes, bone accessories, and tribal face paint.",
          materials: ["Cloth", "Bone", "Skin", "Leather", "Plant Fiber"],
          tags: ["Fantasy", "Character", "Stylized"],
          thumbnail: "assets/images/works/character/witch-doctor.jpg",
          model: "assets/3d-objects/character/witch-doctor.glb",
          polycount: "52K",
          software: "ZBrush · Blender",
          featured: false
        },
        {
          id: "cd-04",
          title: "Neon Samurai",
          year: 2024,
          description: "Cyberpunk samurai blending feudal armor with tech augmentations. Neon trim lighting system.",
          materials: ["Lacquered Armor", "Chrome", "Emissive LED", "Silk"],
          tags: ["Cyberpunk", "Samurai", "Character"],
          thumbnail: "assets/images/works/character/neon-samurai.jpg",
          model: "assets/3d-objects/character/neon-samurai.glb",
          polycount: "88K",
          software: "Blender · Substance",
          featured: false
        },
        {
          id: "cd-05",
          title: "Arctic Explorer",
          year: 2024,
          description: "Realistic survival-suit character with layered clothing simulation and breath-fog VFX socket.",
          materials: ["Gore-Tex", "Fur Trim", "Rubber", "Metal Clips"],
          tags: ["Realistic", "Explorer", "Survival"],
          thumbnail: "assets/images/works/character/arctic-explorer.jpg",
          model: "assets/3d-objects/character/arctic-explorer.glb",
          polycount: "70K",
          software: "Maya · Marvelous Designer",
          featured: false
        },
        {
          id: "cd-06",
          title: "Demon King",
          year: 2023,
          description: "Boss character for RPG. Multiple LODs, destruction morphs, and particle attach points.",
          materials: ["Demon Flesh", "Obsidian Armor", "Fire", "Dark Energy"],
          tags: ["Boss", "Fantasy", "Villain"],
          thumbnail: "assets/images/works/character/demon-king.jpg",
          model: "assets/3d-objects/character/demon-king.glb",
          polycount: "110K",
          software: "ZBrush · Unreal",
          featured: false
        }
      ]
    },

    {
      id: "materials-texturing",
      number: "04",
      title: "Materials & Texturing",
      subtitle: "Surface reality",
      description: "Physically-based material studies — from polished chrome and aged leather to translucent glass and iridescent fabric.",
      accentColor: "#ff8c42",
      icon: "materials",
      tags: ["Substance", "PBR", "HDRI", "Procedural", "Marmoset"],
      works: [
        {
          id: "mt-01",
          title: "Aged Metal Series",
          year: 2025,
          description: "6-variant PBR metal study — brushed, corroded, polished, galvanised, hammered, and blackened steel.",
          materials: ["Steel", "Rust", "Oil", "Patina"],
          tags: ["Metal", "PBR", "Study"],
          thumbnail: "assets/images/works/materials/aged-metal.jpg",
          model: "assets/3d-objects/materials/metal-sphere.glb",
          featured: true
        },
        {
          id: "mt-02",
          title: "Glass & Crystal",
          year: 2025,
          description: "Refractive material pack — clear glass, frosted, tinted, cracked, and crystal lattice variants.",
          materials: ["Clear Glass", "Frosted", "Crystal", "Cracked"],
          tags: ["Glass", "Refractive", "Crystal"],
          thumbnail: "assets/images/works/materials/glass-crystal.jpg",
          model: "assets/3d-objects/materials/glass-set.glb",
          featured: true
        },
        {
          id: "mt-03",
          title: "Fabric Library",
          year: 2024,
          description: "Woven material atlas — silk, denim, velvet, leather, cotton, and chainmail for game characters.",
          materials: ["Silk", "Denim", "Velvet", "Leather", "Cotton"],
          tags: ["Fabric", "Cloth", "Character"],
          thumbnail: "assets/images/works/materials/fabric.jpg",
          model: "assets/3d-objects/materials/fabric-panel.glb",
          featured: false
        },
        {
          id: "mt-04",
          title: "Organic Skin System",
          year: 2024,
          description: "Multi-layer SSS skin shader — epidermis, dermis, and hypodermis maps. Procedural pore detail.",
          materials: ["Skin", "SSS", "Translucent", "Pores"],
          tags: ["Skin", "SSS", "Organic"],
          thumbnail: "assets/images/works/materials/skin.jpg",
          model: "assets/3d-objects/materials/skin-bust.glb",
          featured: false
        },
        {
          id: "mt-05",
          title: "Emissive Tech Pack",
          year: 2024,
          description: "Sci-fi emissive material system with animated LED panels, holographic displays, and energy cores.",
          materials: ["LED", "Holographic", "Energy", "Emissive"],
          tags: ["Sci-Fi", "Emissive", "Tech"],
          thumbnail: "assets/images/works/materials/emissive.jpg",
          model: "assets/3d-objects/materials/tech-panel.glb",
          featured: false
        },
        {
          id: "mt-06",
          title: "Nature & Stone",
          year: 2023,
          description: "Procedural rock, moss, bark, and mud materials. Height-based blending for environment artists.",
          materials: ["Stone", "Moss", "Bark", "Mud", "Soil"],
          tags: ["Environment", "Nature", "Procedural"],
          thumbnail: "assets/images/works/materials/nature.jpg",
          model: "assets/3d-objects/materials/rock-set.glb",
          featured: false
        }
      ]
    },

    {
      id: "environment-design",
      number: "05",
      title: "Environment Design",
      subtitle: "World building",
      description: "Sprawling environments, modular architecture kits, and hero props — built for real-time rendering at cinematic quality.",
      accentColor: "#c8e600",
      icon: "environment",
      tags: ["Unreal 5", "Unity", "Houdini", "Nanite", "Lumen"],
      works: [
        {
          id: "ed-01",
          title: "Neon Tokyo Alley",
          year: 2025,
          description: "Cyberpunk street scene — 200 unique prop assets, volumetric rain system, and full night HDRI.",
          materials: ["Concrete", "Neon", "Wet Asphalt", "Rust", "Glass"],
          tags: ["Cyberpunk", "Urban", "Real-Time"],
          thumbnail: "assets/images/works/environment/tokyo-alley.jpg",
          model: "assets/3d-objects/environment/tokyo-alley.glb",
          featured: true
        },
        {
          id: "ed-02",
          title: "Ancient Temple",
          year: 2025,
          description: "Overgrown jungle temple with moss, vines, and dynamic water. Unreal 5 Lumen lighting build.",
          materials: ["Stone", "Moss", "Water", "Vines", "Gold"],
          tags: ["Fantasy", "Nature", "Unreal 5"],
          thumbnail: "assets/images/works/environment/ancient-temple.jpg",
          model: "assets/3d-objects/environment/temple.glb",
          featured: true
        },
        {
          id: "ed-03",
          title: "Space Station",
          year: 2024,
          description: "Interior sci-fi space station — modular corridor kit with 60 connectable segments.",
          materials: ["Steel", "Glass", "LED", "Carbon", "Rubber"],
          tags: ["Sci-Fi", "Interior", "Modular"],
          thumbnail: "assets/images/works/environment/space-station.jpg",
          model: "assets/3d-objects/environment/space-station.glb",
          featured: false
        },
        {
          id: "ed-04",
          title: "Arctic Research Base",
          year: 2024,
          description: "Remote polar base in blizzard conditions. Snow accumulation shader and volumetric storm VFX.",
          materials: ["Snow", "Ice", "Metal", "Fabric", "Concrete"],
          tags: ["Arctic", "Survival", "Environment"],
          thumbnail: "assets/images/works/environment/arctic-base.jpg",
          model: "assets/3d-objects/environment/arctic-base.glb",
          featured: false
        },
        {
          id: "ed-05",
          title: "Underground Cavern",
          year: 2024,
          description: "Fantasy crystal cave — procedural stalactite generation and bioluminescent crystal clusters.",
          materials: ["Crystal", "Stone", "Water", "Emissive"],
          tags: ["Fantasy", "Underground", "Procedural"],
          thumbnail: "assets/images/works/environment/cavern.jpg",
          model: "assets/3d-objects/environment/cavern.glb",
          featured: false
        },
        {
          id: "ed-06",
          title: "Abandoned Warehouse",
          year: 2023,
          description: "Post-apocalyptic interior. Decay shader system, broken glass, and dynamic dust particle system.",
          materials: ["Rust", "Broken Concrete", "Dust", "Shattered Glass"],
          tags: ["Post-Apocalyptic", "Interior", "Decay"],
          thumbnail: "assets/images/works/environment/warehouse.jpg",
          model: "assets/3d-objects/environment/warehouse.glb",
          featured: false
        }
      ]
    },

    {
      id: "vfx-animation",
      number: "06",
      title: "VFX & Animation",
      subtitle: "Motion & particles",
      description: "Simulation-based VFX, procedural animations, and cinematic motion graphics that push the boundary of real-time rendering.",
      accentColor: "#ff3c3c",
      icon: "vfx",
      tags: ["Houdini", "After Effects", "Niagara", "Simulation", "Cinematic"],
      works: [
        {
          id: "vfx-01",
          title: "Destruction Sim",
          year: 2025,
          description: "Voronoi-based RBD building destruction. 40k fractured pieces with dust, debris, and shockwave.",
          materials: ["Concrete", "Dust", "Fire", "Debris"],
          tags: ["Simulation", "Destruction", "Houdini"],
          thumbnail: "assets/images/works/vfx/destruction.jpg",
          model: "assets/3d-objects/vfx/destruction-preview.glb",
          featured: true
        },
        {
          id: "vfx-02",
          title: "Magic Spell System",
          year: 2025,
          description: "Real-time spell VFX kit — fire, ice, lightning, and arcane variants in Unreal Niagara.",
          materials: ["Fire", "Ice", "Lightning", "Arcane Energy"],
          tags: ["Magic", "Real-Time", "Niagara"],
          thumbnail: "assets/images/works/vfx/magic-spells.jpg",
          model: "assets/3d-objects/vfx/magic-preview.glb",
          featured: true
        },
        {
          id: "vfx-03",
          title: "Ocean Simulation",
          year: 2024,
          description: "Spectral ocean with foam, whitecaps, underwater caustics, and boat wake simulation.",
          materials: ["Water", "Foam", "Spray", "Caustics"],
          tags: ["Simulation", "Water", "Environment"],
          thumbnail: "assets/images/works/vfx/ocean.jpg",
          model: "assets/3d-objects/vfx/ocean-preview.glb",
          featured: false
        },
        {
          id: "vfx-04",
          title: "Character Animations",
          year: 2024,
          description: "Motion-captured combat animation set — 120 clips, root motion, blend tree compatible.",
          materials: ["Character", "Motion Capture", "IK"],
          tags: ["Animation", "Combat", "Mocap"],
          thumbnail: "assets/images/works/vfx/combat-anims.jpg",
          model: "assets/3d-objects/vfx/character-anim.glb",
          featured: false
        },
        {
          id: "vfx-05",
          title: "Cinematic Titles",
          year: 2024,
          description: "Logo reveal animations and cinematic title sequences for game trailers. 3D text simulations.",
          materials: ["Metal", "Light Flare", "Particle", "Glow"],
          tags: ["Motion Graphics", "Cinematic", "Titles"],
          thumbnail: "assets/images/works/vfx/titles.jpg",
          model: null,
          featured: false
        },
        {
          id: "vfx-06",
          title: "Crowd Simulation",
          year: 2023,
          description: "GPU-instanced crowd system — 10,000 unique agents with behavior trees and LOD management.",
          materials: ["Character", "Varied Cloth", "Hair"],
          tags: ["Simulation", "Crowd", "GPU"],
          thumbnail: "assets/images/works/vfx/crowd.jpg",
          model: null,
          featured: false
        }
      ]
    }

  ] // end categories

}; // end WORKS_CONFIG