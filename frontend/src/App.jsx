import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Create from "./pages/studentmodule/create";
import Index from "./pages/studentmodule";
import Edit from "./pages/studentmodule/edit";


function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/"  element={<Index/>} />
      <Route path="/create"  element={<Create/>} />
      <Route path="/edit/:id"  element={<Edit/>} />
    </Routes>

    </BrowserRouter>
  );


}

export default App;