export type ThemeId =
  | "serika-dark"
  | "yangon-night"
  | "bagan-terracotta"
  | "inle-mist"
  | "paper-light";

export interface AppTheme {
  id: ThemeId;
  name: string;
  isLight?: boolean;
  colors: {
    bg: string;
    bgSub: string;
    surface: string;
    text: string;
    sub: string;
    main: string;
    caret: string;
    error: string;
    errorExtra: string;
    border: string;
  };
}

export const APP_THEMES: AppTheme[] = [
  {
    id: "serika-dark",
    name: "Serika Gold",
    colors: {
      bg: "#262729",
      bgSub: "#1f2022",
      surface: "#2f3134",
      text: "#e2e0d8",
      sub: "#73757a",
      main: "#e2b714",
      caret: "#e2b714",
      error: "#ca4754",
      errorExtra: "#7e2a33",
      border: "#3b3d42",
    },
  },
  {
    id: "yangon-night",
    name: "Yangon Night",
    colors: {
      bg: "#0f1722",
      bgSub: "#0b111a",
      surface: "#172233",
      text: "#e2ecf7",
      sub: "#647a96",
      main: "#38d9a9",
      caret: "#38d9a9",
      error: "#ff6b7a",
      errorExtra: "#9b2c3b",
      border: "#233349",
    },
  },
  {
    id: "bagan-terracotta",
    name: "Bagan Terracotta",
    colors: {
      bg: "#1f1916",
      bgSub: "#181310",
      surface: "#2a211d",
      text: "#efe4d8",
      sub: "#8a7568",
      main: "#e07a5f",
      caret: "#f2cc8f",
      error: "#e63946",
      errorExtra: "#7f1d24",
      border: "#3b2f29",
    },
  },
  {
    id: "inle-mist",
    name: "Inle Mist",
    colors: {
      bg: "#16201e",
      bgSub: "#111917",
      surface: "#1e2c29",
      text: "#dce8e4",
      sub: "#6b857e",
      main: "#84dcc6",
      caret: "#84dcc6",
      error: "#e76f51",
      errorExtra: "#8c3523",
      border: "#2a3c38",
    },
  },
  {
    id: "paper-light",
    name: "Paper Light",
    isLight: true,
    colors: {
      bg: "#f5f1e8",
      bgSub: "#ebe4d6",
      surface: "#e3dac8",
      text: "#26231f",
      sub: "#8b8173",
      main: "#b5532c",
      caret: "#b5532c",
      error: "#c92a2a",
      errorExtra: "#862e2e",
      border: "#d7cdba",
    },
  },
];

export function getThemeById(id: ThemeId): AppTheme {
  return APP_THEMES.find((t) => t.id === id) ?? APP_THEMES[0];
}
