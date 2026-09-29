import values from "../app.json";

export const isMobile = (width: number) => {
  return width < values.dimensions.tabletWidth;
};

export const isTablet = (width: number) => {
  return (
    width >= values.dimensions.tabletWidth &&
    width < values.dimensions.desktopWidth
  );
};

export const isDesktop = (width: number) => {
  return width >= values.dimensions.desktopWidth;
};

export const isLargerThanTablet = (width: number) => {
  return width >= values.dimensions.tabletWidth;
};

export const isLargerThanMobile = (width: number) => {
  return width >= values.dimensions.sideways;
};
