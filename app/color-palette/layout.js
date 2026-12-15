// The page is a client component and can't export metadata, so its title,
// description and canonical URL are set here. openGraph is repeated in full
// because a child's openGraph replaces the root layout's.
const title = "Free Color Palette Generator for Brands | VibeCraft";
const description =
  "Generate a brand color palette from any base color. Choose how many colors you need, switch between light and dark mode, then copy or export the hex codes.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/vibecraft/color-palette" },
  openGraph: {
    title,
    description,
    url: "/vibecraft/color-palette",
    siteName: "VibeCraft",
    type: "website",
    images: "/vibecraft/opengraph.png",
  },
};

export default function Layout({ children }) {
  return children;
}
