import "./App.css";
import { withMousePosition, DisplayMouseMove } from ".";

function App() {
  const Wrapper = withMousePosition(DisplayMouseMove);
  return (
    <div className="container">
      <Wrapper />
    </div>
  );
}

export default App;
