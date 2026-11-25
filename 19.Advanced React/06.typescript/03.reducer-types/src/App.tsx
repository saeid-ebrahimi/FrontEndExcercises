import { useReducer } from "react";
import ColorSelect from "./components/02.PassingDispatchAsProp/color-selector";
import SetColors from "./components/02.PassingDispatchAsProp/set-colors";
import ColorGroups from "./components/02.PassingDispatchAsProp/color-group";
import SavedColors from "./components/02.PassingDispatchAsProp/saved-colors";
import "./App.css";
import { colorReducer, HexColor, initialState } from "./components/02.PassingDispatchAsProp/reducer/color-reducer";

function App() {
  const [{ hexColor }, dispatch] = useReducer(colorReducer, initialState);
  return (
    <div className="grid">
      <ColorSelect
        hexColor={hexColor}
        onChange={(e) => dispatch({ type: "update-hex", payload: { hexColor: e.target.value as HexColor } })}
      />
      <SetColors dispatch={dispatch} hexColor={hexColor} />
      <ColorGroups hexColor={hexColor} />
      <SavedColors hexColor={hexColor} dispatch={dispatch} />
    </div>
  );
}

export default App;
