// Instagram reel IDs only — no tracking params, no session info.
// URL is reconstructed at render time: https://www.instagram.com/reel/{id}/

export type Reel = {
  id: string;
  /** Optional friendly caption shown on the card. Leave undefined for "Latest reel". */
  caption?: string;
  /** Optional accent palette per card. */
  accent?: "blush" | "butter" | "pistachio" | "cocoa";
};

export const reels: Reel[] = [
  { id: "DYPYp7HhcIg", caption: "Fresh from the kitchen", accent: "blush" },
  { id: "DXzDixYB-s8", caption: "Custom design in progress", accent: "butter" },
  { id: "DW8_BRLATho", caption: "Behind a celebration cake", accent: "pistachio" },
  { id: "DVqiUraAQJd", caption: "The detailing nobody asked for", accent: "cocoa" },
  { id: "DShsOPEgek_", caption: "How the magic happens", accent: "blush" },
  { id: "DR16uhOAUIR", caption: "A signature in motion", accent: "butter" },
  { id: "DQeXx7SAVJk", caption: "From sketch to slice", accent: "pistachio" },
  { id: "DQHMkQlgQTW", caption: "A finishing flourish", accent: "cocoa" },
  { id: "DPWRw2HgYuG", caption: "Inside an order", accent: "blush" },
  { id: "DNNz-QtRrNp", caption: "Soft, eggless, always", accent: "butter" },
  { id: "DIGyId4Tfq3", caption: "An older favourite", accent: "pistachio" },
];

export function reelUrl(id: string) {
  return `https://www.instagram.com/reel/${id}/`;
}

export function reelEmbedUrl(id: string) {
  // autoplay + muted are honoured by some browsers + by Instagram's embed
  // when combined with the iframe's `allow="autoplay"` attribute.
  return `https://www.instagram.com/reel/${id}/embed/?autoplay=1&muted=1`;
}
