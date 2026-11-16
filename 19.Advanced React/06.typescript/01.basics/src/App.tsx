// import ClassInfo from "./components/class-info/class-info";
import "./App.css";
import Card from "./components/card";

function App() {
  return (
    <main className="app">
      {/* <ClassInfo name={"John"} /> */}
      <Card>
        welcome to a custom component
        <p>Inside, we can have various elements</p>
        <Card>
          <h2>Another custom component within</h2>
        </Card>
        <Card>
          <h2 className={"mb-4"}>
            A nested custom component with multiple elements
          </h2>
          <p>This is the second element</p>
        </Card>
      </Card>
    </main>
  );
}

export default App;
