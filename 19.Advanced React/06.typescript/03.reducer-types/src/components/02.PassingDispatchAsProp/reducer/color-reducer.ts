import convert from "color-convert";

export type UpdateHexAction = {
  type: "update-hex";
  payload: {
    hexColor: string;
  };
};

export type UpdateRgbAction = {
  type: "update-rgb";
  payload: {
    rgb: [number, number, number];
  };
};

export type ColorState = {
  hexColor: string;
};

export const initialState: ColorState = {
  hexColor: "#c2025e",
};

export const colorReducer = (
  state: ColorState,
  action: UpdateHexAction | UpdateRgbAction,
) => {
  switch (action.type) {
    case "update-hex":
      const { hexColor } = action.payload;
      return { ...state, hexColor };
    case "update-rgb":
      const { rgb } = action.payload;
      const color = "#" + convert.rgb.hex(rgb);
      return { ...state, hexColor: color };
    default:
      return state;
  }
};
