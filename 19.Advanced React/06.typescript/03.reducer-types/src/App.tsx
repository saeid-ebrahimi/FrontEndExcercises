import ColorSelect from "./components/03.UseContext/color-selector";
import SetColors from "./components/03.UseContext/set-colors";
import ColorGroups from "./components/03.UseContext/color-group";
import SavedColors from "./components/03.UseContext/saved-colors";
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
