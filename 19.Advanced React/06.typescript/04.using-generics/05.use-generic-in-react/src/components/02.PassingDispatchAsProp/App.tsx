import { useReducer } from "react";
import ColorSelect from "./color-selector";
import SetColors from "./set-colors";
import ColorGroups from "./color-group";
import SavedColors from "./saved-colors";
import { colorReducer, HexColor, initialState } from "./reducer";
import "./App.css";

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
