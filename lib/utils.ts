type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | Record<string, boolean>
  | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  return inputs
    .flatMap((input) => {
      if (!input) {
        return [];
      }

      if (typeof input === "string" || typeof input === "number") {
        return [String(input)];
      }

      if (Array.isArray(input)) {
        return cn(...input).split(" ");
      }

      return Object.entries(input)
        .filter(([, value]) => value)
        .map(([key]) => key);
    })
    .filter(Boolean)
    .join(" ");
}

export function scrollToId(id: string): void {
  const element = document.getElementById(id);
  if (!element) {
    return;
  }

  element.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

export function buildMailto(email: string, subject: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export function hasUsableHref(href: string): boolean {
  const normalized = href.trim();
  return Boolean(normalized) && normalized !== "-" && normalized.toUpperCase() !== "TODO" && normalized !== "#";
}
