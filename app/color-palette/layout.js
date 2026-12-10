// The page is a client component and can't export metadata, so its
// canonical URL is set here, overriding the root layout's.
export const metadata = {
  alternates: { canonical: "/vibecraft/color-palette" },
};

export default function Layout({ children }) {
  return children;
}
