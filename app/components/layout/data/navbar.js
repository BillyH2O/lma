export const navbarData = {
  logo: {
    src: "/logo.png",
    alt: "LMA",
    width: 80,
    height: 80,
    href: "/",
  },
  menuItems: [
    {
      label: "Accueil",
      href: "#hero",
      hasDropdown: false,
    },
    {
      label: "Statistiques",
      href: "#statistiques",
      hasDropdown: false,
    },
    {
      label: "Solution",
      href: "#solution",
      hasDropdown: false,
    },
  ],
  mobileMenuItems: [
    {
      label: "Accueil",
      href: "#hero",
    },
    {
      label: "Statistiques",
      href: "#statistiques",
    },
    {
      label: "Solution",
      href: "#solution",
    },
  ],
  buttons: {
    CTA1: {
      label: "En savoir plus",
      variant: "secondary",
      href: "#solution",
    },
    CTA2: {
      label: "Contact",
      variant: "default",
      href: "/contact",
    },
  },
};

