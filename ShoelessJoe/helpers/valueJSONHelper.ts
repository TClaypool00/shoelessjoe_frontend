import values from "../app.json";

export const valueIsRequiredMessage = (
  name: string,
  index?: number,
): string => {
  const indexSuffix: string = index === undefined ? "" : " " + (index + 1);
  return `${name}${indexSuffix} ${values.dataValidation.requiredMessage}`;
};
