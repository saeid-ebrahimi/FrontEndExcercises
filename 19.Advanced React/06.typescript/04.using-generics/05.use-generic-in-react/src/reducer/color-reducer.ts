import convert from "color-convert";

export type HexColor = `#${string}`;

const isHexColor = (
  str: string,
): str is HexColor => {
  return str.startsWith("#");
};

type RGBString =
  `rgb(${number}, ${number}, ${number})`;

type ColorFormats = "rgb" | "hex";

type ActionTypes = `update-${ColorFormats}`;

export type UpdateHexAction = {
  type: "update-hex";
  payload: {
    hexColor: HexColor;
  };
};

export type UpdateRgbAction = {
  type: "update-rgb";
  payload: {
    rgb: [number, number, number];
  };
};

export type ColorState = {
  hexColor: HexColor;
};

export const initialState: ColorState = {
  hexColor: "#c2025e",
};

export type ColorAction =
  | UpdateHexAction
  | UpdateRgbAction;

export const colorReducer = (
  state: ColorState,
  action: ColorAction,
) => {
  switch (action.type) {
    case "update-hex":
      const { hexColor } = action.payload;
      return { ...state, hexColor };
    case "update-rgb":
      const { rgb } = action.payload;
      const color = "#" + convert.rgb.hex(rgb);
      return {
        ...state,
        hexColor: isHexColor(color)
          ? color
          : state.hexColor,
      };
    default:
      return state;
  }
};
