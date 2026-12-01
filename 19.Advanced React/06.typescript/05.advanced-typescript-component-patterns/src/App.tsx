import "./App.css";
import { RenderMousePosition, DisplayMousePosition } from "./components/render-props";

function App() {
  return (
    <div className="container">
      <RenderMousePosition>
        {({ x, y }) => <DisplayMousePosition x={x} y={y} />}
      </RenderMousePosition>
    </div>
  );
}

export default App;
