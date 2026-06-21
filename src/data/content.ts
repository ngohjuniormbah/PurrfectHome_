import type { IconName } from "../components/ui/Icon.tsx";

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#" },
  { label: "Adopt", href: "#adopt" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export type Stat = { value: string; label: string };

export const HERO_STATS: Stat[] = [
  { value: "240+", label: "Kittens Adopted" },
  { value: "98%", label: "Happy Families" },
  { value: "5 Years", label: "Of Placing Kittens" },
];

export type Kitten = {
  name: string;
  breed: string;
  age: string;
  gender: "Male" | "Female";
  image: string;
  imageAlt: string;
};

export const KITTENS: Kitten[] = [
  {
    name: "Luna",
    breed: "Scottish Fold",
    age: "3 months old",
    gender: "Female",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/faa5ccf5-891c-4ece-9b3f-80723f89f1c9.jpg",
    imageAlt: "Scottish Fold kitten with big eyes sitting",
  },
  {
    name: "Mochi",
    breed: "Ragdoll",
    age: "4 months old",
    gender: "Male",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/64cf703f-df62-4e39-a5d8-d7fcb3481fcd.jpg",
    imageAlt: "Fluffy Ragdoll kitten with blue eyes",
  },
  {
    name: "Biscuit",
    breed: "Maine Coon",
    age: "5 months old",
    gender: "Male",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/57dfaf35-013b-401b-970a-d078e01f502f.jpg",
    imageAlt: "Fluffy Maine Coon kitten with a tabby pattern",
  },
];

export type Service = {
  icon: IconName;
  title: string;
  description: string;
};

export const SERVICES: Service[] = [
  {
    icon: "heart",
    title: "Health Guarantee",
    description:
      "Every kitten comes with a full vet check, vaccinations, and a health certificate before going home.",
  },
  {
    icon: "home",
    title: "Home Matching",
    description:
      "We personally match each kitten with a family that fits their personality and energy level.",
  },
  {
    icon: "calendar",
    title: "Meet & Greet",
    description:
      "Schedule a visit to spend time with your potential new companion before making a decision.",
  },
  {
    icon: "phone",
    title: "Lifetime Support",
    description:
      "Our team is always available to answer your questions and support you through every life stage.",
  },
];

export type Review = {
  quote: string;
  author: string;
  avatar: string;
};

export const REVIEWS: Review[] = [
  {
    quote:
      "We adopted Luna two months ago and she has completely changed our home. Our kids are obsessed with her. The whole process was seamless!",
    author: "Sarah & Tom",
    avatar:
      "https://storage.googleapis.com/banani-avatars/avatar/female/25-35/European/0",
  },
  {
    quote:
      "Mochi is the best thing that happened to our family. The team was incredibly helpful in matching us with the right kitten for our lifestyle.",
    author: "Marcus L.",
    avatar:
      "https://storage.googleapis.com/banani-avatars/avatar/male/35-50/African/1",
  },
  {
    quote:
      "Professional, caring, and genuinely passionate about their kittens. We felt supported every step of the way. Highly recommend!",
    author: "Priya & Family",
    avatar:
      "https://storage.googleapis.com/banani-avatars/avatar/female/35-50/South Asian/2",
  },
];

export type FooterColumn = { title: string; links: string[] };

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Adopt",
    links: ["Available Kittens", "Adoption Process", "Requirements", "FAQ"],
  },
  {
    title: "Services",
    links: ["Health Checks", "Home Matching", "Meet & Greet", "Support"],
  },
  {
    title: "Company",
    links: ["About Us", "Gallery", "Reviews", "Blog"],
  },
];

export const HERO_IMAGE =
  "https://storage.googleapis.com/banani-generated-images/generated-images/fb0cf1a0-6eb3-4fdf-b822-f642d2559b44.jpg";
