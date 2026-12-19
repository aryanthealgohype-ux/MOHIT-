/** The multilevel menu in the header. Built from profile.ts, so names and photos stay in step. */
import { experience, industries, photos, services, workFilterThumbs, workFilters, works } from "./profile";

export type MenuLink = {
  label: string;
  hint: string;
  href: string;
  image: string;
  /** Work menu only: the gallery filter to switch on. */
  filter?: string;
};

export type MenuItem = {
  label: string;
  href: string;
  blurb: string;
  links: MenuLink[];
};

const link = (label: string, hint: string, href: string, image: string, filter?: string): MenuLink => ({ label, hint, href, image, filter });

export const menu: MenuItem[] = [
  {
    label: "About",
    href: "#about",
    blurb: "The person behind the frame.",
    links: [
      link("Introduction", "Who Mohit is", "#about", "/images/intro-on-field.jpg"),
      link("About Mohit", "The longer story", "#biography", "/images/intro-mountain.jpg"),
      link("Snapshot", "Experience in numbers", "#highlights", "/images/intro-film.jpg"),
      link("Vision", "What comes next", "#vision", photos.vision.src),
    ],
  },
  {
    label: "Work",
    href: "#work",
    blurb: "A visual index of the craft.",
    links: [
      ...workFilters.map((f) => link(f, `${works.filter((w) => w.filters.includes(f)).length} visuals`, "#work", workFilterThumbs[f], f)),
      link("All work", "Every category", "#work", works[0].image.src, "All"),
      link("The gallery", "Scroll through everything", "#gallery", works[3].image.src),
    ],
  },
  {
    label: "Services",
    href: "#services",
    blurb: "Six disciplines, one point of view.",
    links: services.map((s, i) =>
      link(s.title, s.tags.slice(0, 2).map((t) => t.label).join(" · "), `#service-${i}`, s.tags.find((t) => t.image)?.image?.src ?? works[i].image.src),
    ),
  },
  {
    label: "Experience",
    href: "#experience",
    blurb: "Where the work has happened.",
    links: [
      link("Career journey", `${experience.length} chapters`, "#experience", "/images/work-camera.jpg"),
      link("Projects & industries", `${industries.length} kinds of events`, "#projects", industries[1].image.src),
      link("Tools & equipment", "The working kit", "#tools", "/images/rig.jpg"),
    ],
  },
  {
    label: "Personal Brands",
    href: "#universe",
    blurb: "Stories made for their own sake.",
    links: [
      link("Stories in Transit", "Travel-led storytelling", "#stories", photos.stories.src),
      link("BookishBrainwaves", "Books and ideas", "#bookish", "/images/books-open.jpg"),
    ],
  },
  {
    label: "Contact",
    href: "#contact",
    blurb: "Let's make something together.",
    links: [
      link("Collaborate", "Get in touch", "#contact", "/images/event.jpg"),
      link("Project form", "Tell Mohit about your idea", "#project-form", "/images/stage.jpg"),
    ],
  },
];
