export type Page = "home" | "tools" | "db-builder" | "cs-ts" | "cs-json";
export type NavFn = (page: Page) => void;

export interface Colors {
  bg: string;
  surface: string;
  surfaceHover: string;
  border: string;
  borderSubtle: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  blue: string;
  blueSubtle: string;
  purple: string;
  purpleSubtle: string;
  green: string;
  greenSubtle: string;
  yellow: string;
  yellowSubtle: string;
  red: string;
  redSubtle: string;
  codeBg: string;
  keyword: string;
  typeColor: string;
  stringColor: string;
  commentColor: string;
  numberColor: string;
  propertyColor: string;
}

export const DARK: Colors = {
  bg: "#0d1117",
  surface: "#161b22",
  surfaceHover: "#1c2128",
  border: "#30363d",
  borderSubtle: "#21262d",
  text: "#e6edf3",
  textMuted: "#8b949e",
  textSubtle: "#6e7681",
  blue: "#58a6ff",
  blueSubtle: "rgba(88,166,255,0.1)",
  purple: "#a371f7",
  purpleSubtle: "rgba(163,113,247,0.1)",
  green: "#3fb950",
  greenSubtle: "rgba(63,185,80,0.1)",
  yellow: "#d29922",
  yellowSubtle: "rgba(210,153,34,0.1)",
  red: "#f85149",
  redSubtle: "rgba(248,81,73,0.1)",
  codeBg: "#0d1117",
  keyword: "#ff7b72",
  typeColor: "#79c0ff",
  stringColor: "#a5d6ff",
  commentColor: "#8b949e",
  numberColor: "#f2cc60",
  propertyColor: "#d2a8ff",
};

export const LIGHT: Colors = {
  bg: "#ffffff",
  surface: "#f6f8fa",
  surfaceHover: "#eaeef2",
  border: "#d0d7de",
  borderSubtle: "#eaeef2",
  text: "#1f2328",
  textMuted: "#656d76",
  textSubtle: "#818b98",
  blue: "#0969da",
  blueSubtle: "#ddf4ff",
  purple: "#8250df",
  purpleSubtle: "#fbefff",
  green: "#1a7f37",
  greenSubtle: "#dafbe1",
  yellow: "#9a6700",
  yellowSubtle: "#fff8c5",
  red: "#cf222e",
  redSubtle: "#ffebe9",
  codeBg: "#f6f8fa",
  keyword: "#cf222e",
  typeColor: "#0550ae",
  stringColor: "#0a3069",
  commentColor: "#57606a",
  numberColor: "#953800",
  propertyColor: "#8250df",
};
