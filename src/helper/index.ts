export const toBoolean = (value: boolean | string | undefined): boolean => {
  return value === true || value === "true";
};
