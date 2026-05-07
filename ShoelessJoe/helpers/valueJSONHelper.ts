import values from "../app.json";

export function valueIsRequiredMessage(name: string): string {
  return `${name}${values.dataValidation.requiredMessage}`;
}
