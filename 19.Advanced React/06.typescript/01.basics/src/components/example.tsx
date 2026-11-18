const BUTTON_TYPES = {
    0: "warning",
    1: "success",
    2: "error"
} as const;

type ButtonTypes = typeof BUTTON_TYPES;

type TypesKeys = keyof ButtonTypes;

// without using const the type of TypeValues is string;
export type TypeValues = ButtonTypes[TypesKeys];