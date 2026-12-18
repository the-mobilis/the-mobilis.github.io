/**
 * MOBILIS — Site Configuration
 * Keep these links and USD amounts in sync with the submitted Fellowship application.
 * Leave optional links empty to hide them until they are public.
 */
window.MOBILIS_CONFIG = {
  gameTitle: "MOBILIS",
  tagline: "Become the Tool",
  studioName: "Alperen & Abdullah",
  contactEmail: "alperen.sahin.ml@gmail.com",

  // Review build and public links
  reviewBuildUrl: "https://drive.google.com/file/d/1SnNTODRd3lhBN3dTSa6JF3UlCk1m0LyI/view?usp=sharing",
  reviewBuildVersion: "Fellowship Review Build · Windows 64-bit (Steam)",
  trailerUrl: "https://youtu.be/d3MLFric7mA",
  steamUrl: "",       // e.g., "https://store.steampowered.com/app/..."
  discordUrl: "",     // e.g., "https://discord.gg/..."

  // Requested USD amounts. The site calculates each share and the total.
  grantPlan: [
    {
      title: "Marketing and Launch Campaign",
      amount: 25000,
      detail: "The easiest way to explain MOBILIS is to let people watch a group of friends play it. We would work with co-op creators and streamers, produce a professionally edited gameplay trailer, localize our Steam artwork and run ads around Steam Next Fest and launch."
    },
    {
      title: "Expanding Our Team",
      amount: 15000,
      detail: "We would bring one or two people onto our team in Türkiye, preferably a 3D artist and a sound designer. That would give us more time to build new jobs and improve multiplayer, and help us decide what it should sound like when one fluffy creature hammers another into a bookcase."
    },
    {
      title: "Working with Freelance Specialists",
      amount: 5000,
      detail: "We would work with localization, UI and accessibility specialists on the manuals, tutorial and menus. We also want players to be able to point out the exact hole they mean to a friend without using a microphone."
    },
    {
      title: "Third-Party Assets and Development Tools",
      amount: 5000,
      detail: "We would license 3D props, modular environments, shaders and multiplayer development and testing tools. Buying some of the background objects in the factory would leave us more time for character physics, assembly and level design."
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
      desc: "Read the manual, carry a board with a friend or hold two pieces steady while your teammates fasten them."
    },
    {
      id: "Hammer",
      label: "Hammer Form",
      role: "Hammer",
      desc: "Fly to the joint and aim for the head of the nail. The speed, angle and point of contact all matter. You can also pull out a misplaced nail."
    },
    {
      id: "Nail",
      label: "Nail Form",
      role: "Nail",
      desc: "Fly to the hole and use A and D to straighten up between hits. It helps to ask your friend to wait before swinging again."
    }
  ]
};
