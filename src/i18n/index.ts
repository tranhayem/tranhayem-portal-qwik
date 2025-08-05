export * from "./config";

export * from "./hooks/use-lang-from-route";
export * from "./hooks/use-translation";

export { default as translations } from "./translations";

export * from "./utils/get-localized-route";
export * from "./utils/get-valid-lang";
export * from "./utils/reverse-route-map";
export * from "./utils/route-slug-map";
export {
  buildReverseRouteMap,
  getLocalizedRoute,
  getPageKeyFromSlug,
} from "./utils/route-utils";
