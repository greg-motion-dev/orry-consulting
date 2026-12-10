const INTERNAL_PATH_PATTERN = /^\/(?!\/)/;
const EXTERNAL_URL_PATTERN = /^https:\/\/\S+$/;
const MAILTO_PATTERN = /^mailto:\S+@\S+$/;

export function validateHref(value: string | undefined): true | string {
  if (!value) {
    return true;
  }
  if (INTERNAL_PATH_PATTERN.test(value) || EXTERNAL_URL_PATTERN.test(value) || MAILTO_PATTERN.test(value)) {
    return true;
  }
  return "Interne Links beginnen mit „/“ (z. B. /rechner), externe mit „https://“.";
}

export function readStringField(document: Record<string, unknown> | undefined, fieldName: string): string | null {
  const value = document?.[fieldName];
  return typeof value === "string" ? value : null;
}

export function readParentString(parent: unknown, fieldName: string): string | null {
  if (typeof parent !== "object" || parent === null) {
    return null;
  }
  const value: unknown = Reflect.get(parent, fieldName);
  return typeof value === "string" ? value : null;
}
