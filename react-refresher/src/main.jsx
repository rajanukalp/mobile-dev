
import {createRoot} from "react-dom/client";
import H1 from "./App";
import App from "./App";
import Counter from "./Counter";
import Darklightmode from "./Darklightmode";
import Form from "./Form";

createRoot(document.getElementById("root")).render(
  <div>
    <h1>Anukalp Here</h1>
    <App />
    <Counter />
    <Darklightmode/>
    <Form />
  </div>
  
)
