export type SiteNavLink = {
  label: string;
  to: string;
  labelLine2?: string;
};

export const siteNavLinks: SiteNavLink[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/#about" },
  { label: "Helping Your Child", labelLine2: "Succeed", to: "/#academics" },
  { label: "Facilities", to: "/#facilities" },
  { label: "Join our school", to: "/admissions" },
  { label: "Contact", to: "/#contact" },
];
