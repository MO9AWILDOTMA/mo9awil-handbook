const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "MO9AWIL Handbook",
  organization: "MO9AWIL",
  description:
    "How MO9AWIL thinks, what it builds, how its people work, and the engineering standards it expects.",
  /** Set NEXT_PUBLIC_SITE_URL when a custom domain is attached. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (host ? `https://${host}` : "http://localhost:3000"),
  github: "https://github.com/MO9AWILDOTMA",
  repository: "https://github.com/MO9AWILDOTMA/mo9awil-handbook",
} as const;
