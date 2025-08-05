import { NotFoundPage } from "~/pages/404/NotFoundPage";
import { AboutPage } from "~/pages/about/AboutPage";
import { HomePage } from "~/pages/home/HomePage";
import { StoriesPage } from "~/pages/stories/StoriesPage";

export const routeSlugToPage = {
  "": HomePage,
  "404": NotFoundPage,
  about: AboutPage,
  stories: StoriesPage,
} as const;

export type RouteKey = keyof typeof routeSlugToPage;
