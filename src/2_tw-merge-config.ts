import { extendTailwindMerge } from "tailwind-merge";

type AdditionalClassGroupIds = 'surface'

export const twMerge = extendTailwindMerge<AdditionalClassGroupIds>({
  cacheSize: 0,
  extend: {
    classGroups: {
      surface: [{ surface: ["paper", "ink", "brand"] }],
      "font-size": [{ text: ["micro", "hero"] }],
      shadow: [{ shadow: ["glow", "hard"] }],
    },
  },
});
