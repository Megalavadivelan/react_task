import { BrowserRouter, Routes, Route } from "react-router-dom";
import Form from "../components/Form";
import ViewAllUser from "../components/ViewAllUser";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/users" element={<ViewAllUser />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;