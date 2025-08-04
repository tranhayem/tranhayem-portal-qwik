import { NotFoundPage } from "~/pages/404/NotFoundPage";
import { AboutPage } from "~/pages/about/AboutPage";
import { StoriesPage } from "~/pages/stories/StoriesPage";

export type RouteKey = "about" | "stories" | 404;

export const routeSlugToPage: Record<RouteKey, any> = {
  about: AboutPage,
  stories: StoriesPage,
  404: NotFoundPage,
};
