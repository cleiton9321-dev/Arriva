
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Importação das páginas
import Login from "./pages/Login/Login";
import Cadastro from "./pages/Cadastro/Cadastro";
import RecuperarSenha from "./pages/RecuperarSenha/RecuperarSenha";
import Home from "./pages/Home/Home";
import Pesquisa from "./pages/pesquisa/pesquisa";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Redirecionamento inicial */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Páginas de autenticação */}
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/recuperar-senha" element={<RecuperarSenha />} />

        {/* Página inicial */}
        <Route path="/home" element={<Home />} />

        {/* Página de pesquisa */}
        <Route path="/pesquisa" element={<Pesquisa />} />

        {/* Página não encontrada */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
