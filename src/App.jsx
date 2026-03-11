import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomeMain from "./pages/HomeMain";
import HomeAlt from "./pages/HomeAlt";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* FIRST UI */}
        <Route path="/" element={<HomeMain />} />
        <Route path="/ui1" element={<HomeMain />} />

        {/* SECOND UI */}
        <Route path="/ui2" element={<HomeAlt />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;