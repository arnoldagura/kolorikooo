export interface ArtStyle {
  id: string;
  name: string;
  description: string;
  emoji: string;
}

export const ART_STYLES: ArtStyle[] = [
  {
    id: "comic",
    name: "Comic",
    description: "Bold lines & pop colors",
    emoji: "💥",
  },
  {
    id: "ghibli",
    name: "Ghibli",
    description: "Warm anime painting",
    emoji: "🌸",
  },
  {
    id: "coloring",
    name: "Coloring Book",
    description: "Clean black outlines",
    emoji: "✏️",
  },
];
