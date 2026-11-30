import { PropsWithChildren, Dispatch, useReducer } from "react";
import { ColorAction, colorReducer, HexColor, initialState } from "../reducer/color-reducer";
import { createContext } from "./create-context";

type ColorContextState = {
    hexColor: HexColor;
    dispatch: Dispatch<ColorAction>;
};

export const [useContext, ContextProvider] = createContext<ColorContextState>();

export const useDispatch = () => {
    const { dispatch } = useContext();
    return dispatch;
};

export const useHexColor = () => {
    const { hexColor } = useContext();
    return hexColor;
};

export const ColorProvider = ({ children }: PropsWithChildren) => {
    const [{ hexColor }, dispatch] = useReducer(colorReducer, initialState);
    return (
        <ContextProvider value={{ hexColor: hexColor, dispatch }}>
            {children}
        </ContextProvider>
    )
};