import React from "react"


export const createContext = <T extends {}>() => {
    const Context = React.createContext<T | undefined>(undefined);

    const useContext = () => {
        const desireContext = React.useContext(Context);

        if (desireContext === undefined) {
            throw new Error("useContext should have value which is not undefined");
        }
        return desireContext;
    };

    return [useContext, Context.Provider] as const;
}