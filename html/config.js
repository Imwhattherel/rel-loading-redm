
 // basic config. should be self explanatory
const config = {
  serverName: "Server Name",                       
  showLogo: true,
  logoFile:   "logo.png", 
  logoAlt:    "Logo",  
  // Use this array to rotate through multiple backgrounds from html/assets/.
  // Supports image files and .mp4 video files.
  backgroundFiles: [
    "background.png",
    "background2.png",
    "background3.png",
    "background4.png",
    "background5.png"
  ],

  // Time between background changes in milliseconds.
  backgroundChangeInterval: 10000,

  // Crossfade duration in milliseconds.
  backgroundTransitionDuration: 1200,

  // Options: "none", "drift", "parallax", "both"
  backgroundMotionMode: "both",

  // How far the background can drift / parallax in pixels.
  backgroundMotionIntensity: 18,

  // Speed of the subtle drift animation in milliseconds.
  backgroundMotionDuration: 26000,

  // How quickly parallax motion eases toward the cursor. Lower is smoother.
  backgroundParallaxSmoothing: 0.08,

  // Legacy single-background option kept for backward compatibility.
  backgroundFile: "background.png",
  taglines:   [
    "Your story. Your reputation. Your legacy.",
    "Where legends are forged.",
    "Build your legend."
  ],
  showTagline: true,

  // Time between tagline changes in milliseconds.
  taglineChangeInterval: 5000,

  // Any valid CSS font-family values.
  fonts: {
    // font for general body text.
    body: 'Georgia, serif',

    // font for headings on sub pages.
    heading: 'Georgia, serif',

    // font for nav buttons.
    ui: 'Arial, sans-serif',

    // font for the rotating taglines on the main page
    tagline: 'Georgia, serif',
    // font for the "Now Playing" track title in the music bar
    currentTrack: 'Arial, sans-serif'
  },

  // Main UI colors
  colors: {
    text: "#f0e6d2",
    heading: "#fce2bb",
    accent: "#d4a373",
    accentStrong: "#8b5a2b",
    accentMuted: "rgba(212,163,115,0.8)",
    buttonText: "#f0e6d2",
    buttonBackground: "rgba(40,30,20,0.88)",
    buttonBorder: "#8b5a2b",
    buttonActiveText: "#ffffff",
    taglineText: "#fce2bb",
    boxMainText: "#d4a373",
    boxContentText: "#f0e6d2",
    newsDateText: "rgba(212,163,115,0.8)",
    panelBorder: "rgba(212,163,115, 0.3)",
    panelBorderStrong: "rgba(212,163,115,0.6)",
    musicBarBackgroundTop: "rgba(10,8,5,0.95)",
    musicBarBackgroundBottom: "rgba(0, 0, 0, 0.12)",
    musicBarTopBorder: "#8b5a2b",
    currentTrackText: "#d4a373",
    scrubberTrack: "rgba(50,40,30,0.8)",
    scrubberTrackHover: "rgba(60,50,40,0.9)",
    scrubberFillStart: "#d4a373",
    scrubberFillEnd: "#f0e6d2",
    scrubberTimeText: "rgba(255,255,255,0.5)",
    playerButtonIcon: "#fce2bb"
  },

  // Options: "flat", "round", "gradient"
  navButtonStyle: "flat",

  // Options: "top-c", "top-l", "top-r", "bottom", "bottom-c", "bottom-l", "bottom-r"
  navButtonsLayout: "top",

  // Options: "row", "column"
  navButtonsDirection: "row",

  // Any valid CSS gap value
  navButtonsGap: "1.5rem",

  // true or false
  navButtonsWrap: true,
  
  // Clicking the logo hides / shows nav buttons, socials, and music bar.
  logoClickHidesUi: true,

  // Options: "flat", "round", "gradient"
  socialButtonStyle: "flat",

  // Options: "flat", "round", "gradient"
  playerButtonStyle: "flat",

  // Options: "flat", "round", "gradient"
  staffBoxStyle: "flat",

  // Options: "flat", "round", "gradient"
  newsBoxStyle: "flat",

  // Options: "flat", "round", "gradient"
  rulesBoxStyle: "flat",

  // Options: "solid", "transparent" (background bar only)
  musicBarStyle: "solid",

  // Options: "full","minimal", "none" (hides background bar only)
  musicBarMode: "minimal",

  // Options: "top-br", "top-bl", "top-c",  "right", "right-ts", "right-cs",  "right-bs", "left", "left-ts", "left-cs", "left-bs", "top-right", "top-left", "bottom", "bottom-right", "bottom-left"
  socialsPosition: "top-c",

// social media links and icons.
// Use the plain icon name. If it exists in getSocialIcon, that custom icon is used.
// Otherwise it falls back to Font Awesome, so values like "instagram", "x-twitter", or "basket-shopping" work too.
  socials: [
    {
      icon: "discord",
      label: "Discord",
      value: "discord.gg/",
      href: "https://discord.gg/"
    },
    {
      icon: "tiktok",
      label: "TikTok",
      value: "@",
      href: "https://www.tiktok.com/"
    },
    {
      icon: "globe",
      label: "Website",
      value: "google.com",
      href: "https://"
    },
      {
      icon: "basket-shopping",
      label: "Store",
      value: "tebex.io",
      href: "https://www.tebex.io/"
    },
      {
      icon: "instagram",
      label: "Instagram",
      value: "@",
      href: "https://www.instagram.com/"
    },
          {
      icon: "x-twitter",
      label: "x",
      value: "@",
      href: "https://x.com/"
    }
  ],

// logo sizing 
  logoWidth:  "350px",
  logoHeight: "auto",
  
// headers on sub pages
  showNewsHeader: true,
  showStaffHeader: false,
  showRulesHeader: true,

 



// staff groups 
  staff: [
    
    {
      
      
      group: "Founders",
      members: [
        {
          name: "Arthur Morgan",
          role: "Founder",
          image: "assets/staff/arthur.png"
        },
        {
          name: "John Marston",
          role: "Founder",
          image: "assets/staff/john.png"
        },
        
        
      ]
    },
  ],

// rules 
 rules: [
  "Server is strictly 18+. All players must be 18 years or older to join and play.",
  "Do not share or falsify age information. Staff may verify age if necessary.",
  "Stay in character (IC) at all times. No metagaming, powergaming, or breaking immersion with OOC behavior.",
  "No Random Deathmatch (RDM). All hostile actions must have a valid in-character reason and proper escalation.",
  "No Vehicle Deathmatch (VDM). Vehicles may not be used as weapons unless it is part of a justified RP scenario.",
  "Respect the New Life Rule (NLR). After death, you must not return to the situation or use prior knowledge. (15-minute timer).",
  "No FailRP. Act realistically and value your character’s life at all times.",
  "Do not exploit bugs or glitches. Report them to staff immediately.",
  "No griefing, trolling, or intentionally ruining others’ roleplay experience.",
  "Use FearRP. If your life is threatened, you must comply realistically.",
  "No combat logging. Do not disconnect to avoid RP situations.",
  "Keep chat channels appropriate. OOC chat should be minimal and not disrupt RP.",
  "No hate speech, harassment, discrimination, or offensive language of any kind.",
  "Follow all staff instructions. Staff decisions are final.",
  "No unrealistic actions or animations that break immersion.",
  "Criminal activity must involve roleplay and cannot be done solely for profit grinding.",
  "Do not spam, advertise, or promote unrelated content without permission.",
  "Use common sense. If it wouldn’t happen realistically, don’t do it.",
  "Have fun and contribute to a serious, immersive roleplay environment."
],

  // News mode options: "manual", "json" json can be used to load news from an external JSON file, allowing for easier updates without modifying the main config.
  newsMode: "json",
  newsJsonSource: "http://127.0.0.1:5500/html/assets/news.json",

  // News list for manual mode (ignored if newsMode is set to "json" will default to this if JSON loading fails)
  news: [
    {
      title: "Welcome to The Server!",
      date: "March 21, 2026",
      content: "Welcome to our server!"
    }
   
  ],
// whoo hoo! music
  playlist: [
    { src: "assets/music/music1.mp3",      title: "May I, Unshaken",      artist: "RDR2 OST" },
    { src: "assets/music/music2.mp3",      title: "House Building Theme",                     artist: "RDR2 OST" },
    { src: "assets/music/music3.mp3",      title: "Pink Horsey Club",         artist: "Arthur Morgan" },
    { src: "assets/music/music4.mp3",      title: "I Love My Horsey And My Horsey Love Me",      artist: "Arthur Morgan" }
  ],

 // music config
  enableAutoPlay: true,      
  defaultVolume: 0.4         
};