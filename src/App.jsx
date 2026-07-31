import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";

//import Header from "./components/Header";
// import Home from "./pages/Home";
// import Movies from "./pages/Movies";

import MovieDetails from "./pages/MovieDetails";

const Header = lazy(() => import("./components/Header"));
const Home = lazy(() => import("./pages/Home"));
const Movies = lazy(() => import("./pages/Movies"));

function App() {
  return (
    <>
      <Header />
      <Suspense fallback={<div>Loading the page...</div>}>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movies/:id" element={<MovieDetails />} />
          </Routes>
        </main>
      </Suspense>
    </>
  );
}

export default App;
