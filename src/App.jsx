import { Routes, Route } from "react-router-dom";
import Mainlayout from "./layout/Mainlayout"
import Home from "./pages/Home"
import FarmingGuides from "./pages/FarmingGuides"
import CropDetailsPage from "./pages/CropDetailsPage";
import Pestcontol from "./pages/Pestcontol";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <>
    <Routes>
      <Route

       path="/" element={<Mainlayout/>}>
      <Route index element={<Home/>} />
      <Route path="/guides" element={<FarmingGuides/>} />
      <Route path="/farm" element={<FarmingGuides/>} />
      <Route path="/crops" element={<CropDetailsPage/>} />
      <Route path="/pest" element={<Pestcontol/>} />
      <Route path="/contact" element={<Contact/>} />

      </Route>
    </Routes>
    </>
  )
}

export default App