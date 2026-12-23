import { ref, watch, type Ref } from "vue";

export type ColorScheme = "auto" | "light" | "dark";

export const COLOR_SCHEME_KEY = "color-scheme";

const media = window.matchMedia("(prefers-color-scheme: dark)");

/**
 * Reads the persisted choice.
 * @returns stored color scheme, `auto` by default
 */
function readStored(): ColorScheme {
    const value = localStorage.getItem(COLOR_SCHEME_KEY);
    return value === "light" || value === "dark" ? value : "auto";
}

/**
 * Sets `data-bs-theme` on <html>. Bootstrap 5.3 reacts to this attribute.
 * The `dark` class is used by the examples package for the demo styling.
 * @param scheme selected color scheme
 */
function apply(scheme: ColorScheme): void {
    const resolved =
        scheme === "auto" ? (media.matches ? "dark" : "light") : scheme;
    document.documentElement.setAttribute("data-bs-theme", resolved);
    document.documentElement.classList.toggle("dark", resolved === "dark");
}

const colorScheme = ref<ColorScheme>(readStored());

watch(colorScheme, (scheme) => {
    if (scheme === "auto") localStorage.removeItem(COLOR_SCHEME_KEY);
    else localStorage.setItem(COLOR_SCHEME_KEY, scheme);
    apply(scheme);
});

// follow system changes while in auto mode
media.addEventListener("change", () => {
    if (colorScheme.value === "auto") apply("auto");
});

apply(colorScheme.value);

/**
 * Shared color scheme state of the demo.
 * @returns the reactive selected color scheme
 */
export function useColorScheme(): { colorScheme: Ref<ColorScheme> } {
    return { colorScheme };
}
