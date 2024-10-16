import Router from "./components/router";
import {BrowserRouter} from "react-router-dom";

function App() {
  return (
    <main>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </main>
  );
}

export default App;
