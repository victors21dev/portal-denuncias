import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/home/index";
import Detail from "./pages/detail/index";
import NotFound from "./pages/notFound/index";
import { Navbar } from "./components/navbar/index";
import { Header } from "./components/header/header";

function App() {
  return (
    <>
      <main className="flex min-h-screen items-start w-full text-zinc-50 font-sans dark">
        <div className="sticky top-0">
          <Navbar />
        </div>
        <div className="flex py-8 px-16 w-full">
          <div className="grid w-full">
            <div className="mb-4 sticky top-8 glasseffect w-full">
              <Header title="Página de Denúncias - Vazamento de Dados" />
            </div>
            <div className="w-full">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/detail/:id" element={<Detail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
