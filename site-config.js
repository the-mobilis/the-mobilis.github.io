/**
 * MOBILIS — Site Configuration
 * Edit the links and Fellowship allocation values below before submitting or deploying.
 * Leave any URL empty ("") to keep its button disabled with a clean "Link Coming Soon" badge.
 */
window.MOBILIS_CONFIG = {
  gameTitle: "MOBILIS",
  tagline: "Become the Tools. Build the Furniture. Blame Your Friends.",
  studioName: "MOBILIS Team (Alperen & Abdullah)",
  contactEmail: "alperen.sahin.ml@gmail.com",

  // Submission & Public Links (fill in before publishing)
  reviewBuildUrl: "", // e.g., "https://drive.google.com/..." or itch.io private review link
  reviewBuildVersion: "Fellowship Review Build · Windows 64-bit (Steam)",
  trailerUrl: "",     // e.g., "https://www.youtube.com/watch?v=..."
  steamUrl: "",       // e.g., "https://store.steampowered.com/app/..."
  discordUrl: "",     // e.g., "https://discord.gg/..."

  // Unity Fellowship $50,000 Grant Allocation Plan (editable)
  grantPlan: [
    {
      title: "Multiplayer Stability & 8-Player QA",
      pct: "35%",
      detail: "Dedicated playtest infrastructure, PurrNet latency/desync stress testing across 3–8 player Steam lobbies, and memory/frame-budget hardening for fur shells."
    },
    {
      title: "Biome Content & Furniture Authoring",
      pct: "30%",
      detail: "Completing the 10-round Factory Public Demo (Q1 2027) and accelerating Space, Medieval, Underwater, and Finale biome production toward our Q4 2027 1.0 Gold Master."
    },
    {
      title: "Audio Polish, Localization & Accessibility",
      pct: "20%",
      detail: "Mastering the 250+ cue foley library, adding keybindings, colorblind/caption support, and multi-language instruction manuals."
    },
    {
      title: "Steam Launch & Community Marketing",
      pct: "15%",
      detail: "Capsule art, localized Steam store page, public demo playtests, creator keys, and launch campaign leading into Early Access and Q4 2027 1.0 release."
    }
  ],

  // Authentic 8-coat palette from Assets/Scriptables/MobiColorPalette.asset
  coats: [
    { id: 0, name: "Lavender",  fur: "#D9C8E7", headband: "#9363CD", glow: "rgba(147, 99, 205, 0.38)" },
    { id: 1, name: "Peach",     fur: "#FAB885", headband: "#E58656", glow: "rgba(229, 134, 86, 0.38)" },
    { id: 2, name: "Butter",    fur: "#FAE385", headband: "#E5B653", glow: "rgba(229, 182, 83, 0.38)" },
    { id: 3, name: "Mint",      fur: "#9EE0B8", headband: "#61B287", glow: "rgba(97, 178, 135, 0.38)" },
    { id: 4, name: "Sky",       fur: "#99C7FA", headband: "#638CDD", glow: "rgba(99, 140, 221, 0.38)" },
    { id: 5, name: "Bubblegum", fur: "#FAADCC", headband: "#DD78A1", glow: "rgba(221, 120, 161, 0.38)" },
    { id: 6, name: "Cocoa",     fur: "#9E7357", headband: "#77533E", glow: "rgba(158, 115, 87, 0.38)" },
    { id: 7, name: "Charcoal",  fur: "#545463", headband: "#383845", glow: "rgba(120, 126, 150, 0.38)" }
  ],

  forms: [
    {
      id: "Mobi",
      label: "Mobi Form",
      role: "Carrier & Holder",
      desc: "Run, dash, dive, carry furniture parts, read the single shared manual, and hold joints steady while teammates strike."
    },
    {
      id: "Hammer",
      label: "Hammer Form",
      role: "Heavy Striker",
      desc: "Hover with stamina-powered flight, lock onto fasteners, and nail the QTE timing window — hits send shockwaves and knock nails askew."
    },
    {
      id: "Nail",
      label: "Nail Form",
      role: "Alignment & Anchor",
      desc: "Lock into joint sockets, balance against hammer blows with WASD or mouse drag, and plant wall-anchor Spirit Nails to climb."
    }
  ]
};
