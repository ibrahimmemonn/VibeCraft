// The page is a client component and can't export metadata, so it is set
// here. The icon library isn't built yet, so search engines are told to
// skip it until it has content.
export const metadata = {
  title: "Icon Library | VibeCraft",
  alternates: { canonical: "/vibecraft/icons" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }) {
  return children;
}
