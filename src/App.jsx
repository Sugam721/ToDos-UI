import MainLayout from "./Components/MainLayout";

import ToDos from "./Pages/ToDos";
import { Route, Routes } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<ToDos />} />
          <Route path="/ToDos/:id" element={<ToDos />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
