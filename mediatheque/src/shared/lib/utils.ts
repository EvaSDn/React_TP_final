import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// clsx assemble les classes (avec conditions), twMerge retire les conflits Tailwind
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
