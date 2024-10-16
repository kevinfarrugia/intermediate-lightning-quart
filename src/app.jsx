import Router from "./components/router";
import {BrowserRouter} from "react-router-dom";
import Nav from "./components/nav";

function App() {
  return (
    <main>
      <BrowserRouter>
        <Router />
        <Nav />
      </BrowserRouter>
    </main>
  );
}

export default App;
