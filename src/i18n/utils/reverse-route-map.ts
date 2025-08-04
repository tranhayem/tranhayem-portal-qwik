export const getReverseRouteMap = (routes: Record<string, string>) => {
  return Object.entries(routes).reduce(
    (acc, [key, val]) => {
      acc[val] = key;
      return acc;
    },
    {} as Record<string, string>
  );
};
