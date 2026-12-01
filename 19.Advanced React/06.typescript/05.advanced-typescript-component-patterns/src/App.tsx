import "./App.css";
import { withMousePosition, DisplayMouseMove } from "./components/hoc";

function App() {
  const Wrapper = withMousePosition(DisplayMouseMove);
  return (
    <div className="container">
      <Wrapper />
    </div>
  );
}

export default App;
