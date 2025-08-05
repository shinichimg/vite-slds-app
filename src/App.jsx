import "./App.css";
import {ElementInspector} from "react-element-prompt-inspector";

function App() {
  return (
    <div className="slds-scope">
      {import.meta.env.DEV && <ElementInspector />}
    </div>
  );
}

export default App;
