import { createContext, PropsWithChildren, Dispatch, useReducer } from "react";
import { ColorAction, colorReducer, HexColor, initialState } from "../reducer/color-reducer";

type ColorContextState = {
    hexColor: HexColor;
    dispatch: Dispatch<ColorAction>;
};

export const ColorContext = createContext<ColorContextState>({
    hexColor: "#FDGTA34",
    dispatch: () => { },
});

export const ColorProvider = ({ children }: PropsWithChildren) => {
    const [{ hexColor }, dispatch] = useReducer(colorReducer, initialState);
    return (
        <ColorContext.Provider value={{ hexColor: hexColor, dispatch }}>
            {children}
        </ColorContext.Provider>
    )
}