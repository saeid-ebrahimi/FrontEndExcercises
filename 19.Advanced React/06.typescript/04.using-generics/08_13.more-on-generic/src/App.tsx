import ColorSelect from "./components/color-selector";
import SetColors from "./components/set-colors";
import ColorGroups from "./components/color-group";
import SavedColors from "./components/saved-colors";
import "./App.css";

function App() {
  return (
    <div className="grid">
      <ColorSelect />
      <SetColors />
      <ColorGroups />
      <SavedColors />
    </div>
  );
}

export default App;
