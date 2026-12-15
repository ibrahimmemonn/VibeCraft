// This app is served as a zone of ibii.dev: ibii.dev rewrites /vibecraft/*
// to this deployment, so every page and asset lives under that prefix.
const basePath = "/vibecraft";
const home = `https://ibii.dev${basePath}`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  async rewrites() {
    // ibii.dev's proxy forwards a client-side navigation to this zone's front
    // page as /vibecraft.rsc, outside the basePath. Serve the page's RSC payload
    // instead of letting the redirect below send it to a 404 (which visitors
    // landed on, and which Vercel Analytics logged as "/vibecraft.rsc").
    return {
      beforeFiles: [
        {
          source: "/vibecraft.rsc",
          // Must be a full URL: Next.js only allows that outside the basePath.
          destination: "https://vibe-craft-phi.vercel.app/vibecraft/index.rsc",
          basePath: false,
        },
      ],
    };
  },
  async redirects() {
    // Anything hit on the old vercel.app URL outside the prefix moves to
    // ibii.dev, so old links and backlinks pass their authority to the domain.
    return [
      { source: "/", destination: home, basePath: false, permanent: true },
      {
        source: "/:path((?!vibecraft(?:/|\\.rsc$|$)).+)",
        destination: `${home}/:path`,
        basePath: false,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
