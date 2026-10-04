export const siteConfig = {
  name: "AA CLIPPING",
  tagline: "Where Content Becomes Reach.",
  description:
    "Join a growing network of clippers creating short-form content for creators, brands and campaigns.",
  stats: {
    clippers:  process.env.NEXT_PUBLIC_STAT_CLIPPERS  ?? "100+",
    campaigns: process.env.NEXT_PUBLIC_STAT_CAMPAIGNS ?? "Multiple",
    network:   process.env.NEXT_PUBLIC_STAT_NETWORK   ?? "Growing"
  }
};
