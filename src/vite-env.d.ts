/// <reference types="svelte" />
/// <reference types="vite/client" />

// GLSL shader imports as raw strings
declare module '*.glsl?raw' {
  const content: string;
  export default content;
}

// JSON imports
declare module '*.json' {
  const value: any;
  export default value;
}

// SVG imports as raw strings
declare module '*.svg?raw' {
  const content: string;
  export default content;
}
