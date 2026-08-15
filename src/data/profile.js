import defaultPhoto from '../assets/images/coding-workspace.png';

// Import profile.jpg if available, fallback to coding-workspace.png gracefully
let profilePhoto = '/src/assets/images/profile.jpg';

export const profileData = {
  name: "Mojammil Husain",
  role: "Developer • Problem Solver • Builder",
  photo: profilePhoto,
  fallbackPhoto: defaultPhoto,
  intro: [
    "I built DSA MODE as a focused space for coding, problem solving and development sessions.",
    "Good code needs focus. Good music helps. DSA MODE brings both together."
  ],
  slogan: "FOCUS. CODE. CONQUER.",
  subSlogan: "Keep Building. Keep Improving.",
  techInfo: {
    mode: "DSA",
    tracks: "06 TRACKS",
    source: "YOUTUBE",
    engine: "IFRAME API",
    status: "ONLINE"
  },
  socials: {
    instagram: "",
    github: "",
    linkedin: ""
  }
};

export default profileData;
