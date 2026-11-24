import { useState } from "react";
import ColorSelect from "./components/02.PassingDispatchAsProp/color-selector";
import SetColors from "./components/02.PassingDispatchAsProp/set-colors";
import ColorGroups from "./components/02.PassingDispatchAsProp/color-group";
import SavedColors from "./components/02.PassingDispatchAsProp/saved-colors";
import "./App.css";

function App() {
  const [hexColor, setHexColor] = useState("#c2025e");
  return (
    <div className="grid">
      <ColorSelect
        hexColor={hexColor}
        onChange={(e) => setHexColor(e.target.value)}
      />
      <SetColors hexColor={hexColor} />
      <ColorGroups hexColor={hexColor} />
      <SavedColors hexColor={hexColor} />
    </div>
  );
}

export default App;
