import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Páginas de autenticação
import Login from "./pages/Login/Login";
import Cadastro from "./pages/Cadastro/Cadastro";
import RecuperarSenha from "./pages/RecuperarSenha/RecuperarSenha";

// Páginas principais
import Home from "./pages/Home/Home";
import Pesquisa from "./pages/pesquisa/pesquisa";
import Carrinho from "./pages/Carrinho/Carrinho";
import Pedidos, { AvaliacaoPedido } from "./pages/Pedidos/Pedidos";
import { CartProvider } from "./context/CartContext";

import Perfil from "./pages/Perfil/Perfil";
import { Favoritos, Cupons, Configuracoes } from "./pages/AccountPages/AccountPages";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />

          <Route path="/recuperar-senha" element={<RecuperarSenha />} />

          <Route path="/home" element={<Home />} />
          <Route path="/pesquisa" element={<Pesquisa />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/pedidos" element={<Pedidos />} />
          <Route path="/avaliar-pedido" element={<AvaliacaoPedido />} />

          <Route path="/perfil" element={<Perfil />} />
<Route path="/favoritos" element={<Favoritos />} />
<Route path="/cupons" element={<Cupons />} />
<Route path="/configuracoes" element={<Configuracoes />} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
