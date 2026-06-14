import { Routes, Route, BrowserRouter } from "react-router-dom";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryPage from "./pages/CategoryPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className="mt-10 flex flex-col justify-center items-center">
          <Routes>
            <Route path="/" element={<CategoriesPage />}></Route>
            <Route path="/:categoryName" element={<CategoryPage />}></Route>
            <Route
              path="/:categoryName/:noteSlug"
              element={<CategoryPage />}
            ></Route>
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
