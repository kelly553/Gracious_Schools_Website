/**
 * Content shapes received from Laravel via Inertia for the four public pages.
 * Image fields are already resolved server-side to fully-qualified URLs.
 */

export type NavLink = {
  label: string;
  to: string;
  labelLine2?: string | null;
};

export type SharedSite = {
  brand: string;
  logoUrl: string;
  nav: NavLink[];
};

/* ------------------------------- Landing ------------------------------- */

export type HomeHero = {
  eyebrow: string;
  title: string;
  body: string;
  primary_cta_label: string;
  primary_cta_link: string;
  secondary_cta_label: string;
  secondary_cta_link: string;
  badge_text: string;
  background_image: string | null;
  side_image: string | null;
  side_image_alt: string;
};

export type HomeAbout = {
  eyebrow: string;
  title: string;
  body: string;
  reg_label: string;
  reg_value: string;
  location_label: string;
  location_value: string;
  side_image: string | null;
  side_image_alt: string;
  overlay_text: string;
};

export type AcademicCard = {
  title: string;
  body: string;
  points: string[];
};

export type HomeAcademics = {
  eyebrow: string;
  title: string;
  intro: string;
  cards: AcademicCard[];
};

export type ComputerLabPoint = {
  title: string;
  text: string;
};

export type HomeComputerLab = {
  eyebrow: string;
  title: string;
  body: string;
  image: string | null;
  image_url: string | null;
  image_alt: string;
  points: ComputerLabPoint[];
};

export type FacilityPreviewCard = {
  title: string;
  desc: string;
  image: string | null;
};

export type HomeFacilitiesPreview = {
  title: string;
  intro: string;
  cards: FacilityPreviewCard[];
};

export type HomeAdmissionsCta = {
  title: string;
  body: string;
  phone_label: string;
  phone_link: string;
  cta_label: string;
  cta_link: string;
};

export type LandingContent = {
  hero: HomeHero;
  about: HomeAbout;
  academics: HomeAcademics;
  computer_lab: HomeComputerLab;
  facilities_preview: HomeFacilitiesPreview;
  admissions_cta: HomeAdmissionsCta;
};

/* ------------------------------ Admissions ----------------------------- */

export type AdmissionsHero = {
  title: string;
  subtitle: string;
  background_image: string | null;
};

export type NewPlaces = {
  title: string;
  body: string;
  open_grades: string[];
};

export type SchoolFees = {
  title: string;
  body: string;
  info_box: string;
};

export type CtaBox = {
  title: string;
  body: string;
  button_label: string;
  application_form_url: string;
  application_form_filename: string;
};

export type SidebarEvent = {
  month: string;
  day: string;
  title: string;
  desc: string;
};

export type AdmissionsSidebar = {
  reg_hours_label: string;
  reg_hours_days: string;
  reg_hours_time: string;
  events_label: string;
  events: SidebarEvent[];
  quote_text: string;
  quote_author: string;
};

export type AdmissionsContent = {
  hero: AdmissionsHero;
  new_places: NewPlaces;
  school_fees: SchoolFees;
  cta_box: CtaBox;
  sidebar: AdmissionsSidebar;
};

/* ------------------------------ Facilities ----------------------------- */

export type FacilitiesHero = {
  title: string;
  subtitle: string;
};

export type FacilityCard = {
  title: string;
  desc: string;
  image: string | null;
  image_url: string | null;
  alt: string;
  image_class?: string | null;
  button_label: string;
  button_link: string;
};

export type FacilityCards = {
  cards: FacilityCard[];
};

export type FeatureItem = {
  icon: string;
  label: string;
};

export type FeatureBand = {
  title: string;
  body: string;
  features: FeatureItem[];
  image: string | null;
  image_alt: string;
};

export type FacilitiesContent = {
  hero: FacilitiesHero;
  facility_cards: FacilityCards;
  feature_band: FeatureBand;
};

/* -------------------------------- Contact ------------------------------ */

export type ContactHero = {
  title: string;
  subtitle: string;
};

export type ContactInfoCard = {
  icon: string;
  label: string;
  line1: string;
  line2: string;
};

export type ContactInfo = {
  cards: ContactInfoCard[];
};

export type ContactMap = {
  image: string | null;
  image_alt: string;
  maps_url: string;
  link_label: string;
  caption_prefix: string;
  caption_place: string;
};

export type ContactFormContent = {
  title: string;
  body: string;
  submit_label: string;
  privacy_text: string;
  success_message: string;
};

export type ContactContent = {
  hero: ContactHero;
  contact_info: ContactInfo;
  map: ContactMap;
  form: ContactFormContent;
};
