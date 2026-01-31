import * as THREE from 'three';

// Section definitions for the portfolio
export const SECTIONS = [
  { id: 'intro', title: 'INTRO', subtitle: 'Welcome to my world' },
  { id: 'about', title: 'ABOUT ME', subtitle: 'Get to know me' },
  { id: 'experience', title: 'EXPERIENCE', subtitle: 'My journey so far' },
  { id: 'projects', title: 'PROJECTS', subtitle: 'What I\'ve built' },
  { id: 'skills', title: 'SKILLS', subtitle: 'My toolkit' },
  { id: 'contact', title: 'CONTACT', subtitle: 'Let\'s connect' },
] as const;

export type SectionId = typeof SECTIONS[number]['id'];

// Camera path control points for the spline journey
// Each point represents a section checkpoint in 3D space
export const CAMERA_PATH_POINTS = [
  new THREE.Vector3(0, 2, 20),      // INTRO - Starting position
  new THREE.Vector3(-8, 4, 10),     // ABOUT ME - Float left
  new THREE.Vector3(0, 6, 0),       // EXPERIENCE - Rise up, center
  new THREE.Vector3(8, 4, -10),     // PROJECTS - Float right
  new THREE.Vector3(-5, 3, -20),    // SKILLS - Descend left
  new THREE.Vector3(0, 2, -30),     // CONTACT - Final destination
];

// Camera look-at points (where camera should focus at each section)
export const CAMERA_LOOK_AT_POINTS = [
  new THREE.Vector3(0, 0, 0),       // INTRO
  new THREE.Vector3(-10, 2, 5),     // ABOUT ME
  new THREE.Vector3(0, 4, -5),      // EXPERIENCE
  new THREE.Vector3(10, 2, -15),    // PROJECTS
  new THREE.Vector3(-8, 1, -25),    // SKILLS
  new THREE.Vector3(0, 0, -35),     // CONTACT
];

// Colors for the neon theme
export const NEON_COLORS = {
  cyan: '#00d4ff',
  magenta: '#ff00aa',
  orange: '#ff8800',
  purple: '#aa00ff',
  green: '#00ff88',
  blue: '#0066ff',
} as const;

// Three.js color objects
export const THREE_COLORS = {
  cyan: new THREE.Color(NEON_COLORS.cyan),
  magenta: new THREE.Color(NEON_COLORS.magenta),
  orange: new THREE.Color(NEON_COLORS.orange),
  purple: new THREE.Color(NEON_COLORS.purple),
  green: new THREE.Color(NEON_COLORS.green),
  blue: new THREE.Color(NEON_COLORS.blue),
  background: new THREE.Color('#0a0a12'),
};

// Performance settings
export const PERFORMANCE = {
  particleCount: 2000,
  particleCountMobile: 500,
  maxDpr: 2,
  minDpr: 1,
};

// Animation timings
export const ANIMATION = {
  sectionTransition: 0.8,
  titleFadeIn: 0.5,
  titleFadeOut: 0.3,
  scrollSmoothing: 0.1,
};
