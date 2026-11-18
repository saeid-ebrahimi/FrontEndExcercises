import "./App.css";
import Button from "./components/buttons";
// import ClassInfo from "./components/class-info/class-info";
// import Card from "./components/card";
// import { ExampleComponent } from "./components/ExampleComponent";
// import { InputField } from "./components/InputField";
// import Label from "./components/label";

function App() {
  return (
    <main className="app">
      {/* <ClassInfo name={"John"} /> */}
      {/* <Card>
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
      </Card> */}
      {/* <ExampleComponent data={{}} /> */}
      {/* <InputField label={"username"} />
      <InputField label={"name"} value={"John"} onChange={(e) => {
        console.log(e.target);
      }} />
      <Label space={"l"} /> */}
      <Button variant={"reset"} />
    </main>
  );
}

export default App;
