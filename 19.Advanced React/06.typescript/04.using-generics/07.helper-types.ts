type Menu = "home" | "products" | "about";
type ButtonVariant = "primary" | "secondary";

type FlexibleAutocomplete<T> = T | (string | {});

type FlexibleMenu = FlexibleAutocomplete<Menu>;
type FlexibleButtonVariant =
  FlexibleAutocomplete<ButtonVariant>;

export const menus: FlexibleMenu[] = [
  "home",
  "about",
  "others...",
];

export const buttonVariants: FlexibleButtonVariant[] =
  ["primary", "others"];
