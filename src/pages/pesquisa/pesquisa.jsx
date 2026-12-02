import { useState } from "react";
import { Link, NavLink, useSearchParams } from "react-router-dom";
import {
  Home,
  Search,
  ClipboardList,
  Heart,
  TicketPercent,
  Settings,
  MapPin,
  ChevronDown,
  Eye,
  Menu,
  X,
  Clock,
  Plus,
  Star,
  SlidersHorizontal,
  Bike,
  Utensils,
  Store,
  Tag,
  Trash2,
} from "lucide-react";

import "./pesquisa.css";

// =========================================
// PRODUTOS DEMONSTRATIVOS
// =========================================

const produtos = [
  {
    id: 1,
    nome: "Hub Clássico",
    categoria: "Lanches",
    descricao: "Blend de 180 g, cheddar, alface, tomate e molho da casa.",
    preco: "32,90",
    imagem:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    entregaGratis: true,
    tempo: 30,
  },
  {
    id: 2,
    nome: "Bacon Supremo",
    categoria: "Lanches",
    descricao: "Hambúrguer artesanal, bacon crocante, cheddar e barbecue.",
    preco: "38,90",
    imagem: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=500",
    entregaGratis: false,
    tempo: 35,
  },
  {
    id: 3,
    nome: "Crispy Chicken",
    categoria: "Lanches",
    descricao: "Frango crocante, queijo, molho especial e pão brioche.",
    preco: "34,90",
    imagem:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500",
    entregaGratis: true,
    tempo: 40,
  },
  {
    id: 4,
    nome: "Bowl de quinoa",
    categoria: "Comidas saudáveis",
    descricao: "Quinoa, abacate e grão-de-bico.",
    preco: "29,90",
    imagem:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
    entregaGratis: true,
    tempo: 25,
  },
  {
    id: 5,
    nome: "Combinado Nori",
    categoria: "Restaurantes temáticos",
    descricao: "Seleção especial de sushi e sashimi.",
    preco: "59,90",
    imagem:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500",
    entregaGratis: false,
    tempo: 40,
  },
  {
    id: 6,
    nome: "Fatia de chocolate",
    categoria: "Doces e sobremesas",
    descricao: "Bolo de chocolate com ganache cremosa.",
    preco: "18,90",
    imagem:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
    entregaGratis: false,
    tempo: 20,
  },
];

// =========================================
// BUSCAS RECENTES
// =========================================

const buscasIniciais = ["Pizza", "Hambúrguer", "Comida japonesa", "Açaí"];

// =========================================
// FILTROS
// =========================================

const filtros = [
  "Todos",
  "Pratos",
  "Restaurantes",
  "Categorias",
  "Entrega grátis",
  "Até 40 min",
];

// =========================================
// COMPONENTE PRINCIPAL
// =========================================


export default function Pesquisa() {

    // Recupera os parâmetros enviados pela Home
    const [searchParams, setSearchParams] = useSearchParams();

    // Recupera o termo enviado pela URL
    const termoInicial = searchParams.get("q") || "";

    // Controla o menu lateral no celular
    const [menuAberto, setMenuAberto] = useState(false);

    // Controla o texto da pesquisa
    const [pesquisa, setPesquisa] = useState(termoInicial);

    // Controla o filtro selecionado
    const [filtroAtivo, setFiltroAtivo] = useState("Todos");

    // Controla as buscas recentes
    const [buscasRecentes, setBuscasRecentes] = useState(buscasIniciais);

    // Controla os produtos adicionados
    const [adicionados, setAdicionados] = useState([]);

    // Controla os restaurantes favoritos
    const [favorito, setFavorito] = useState(false);

    // Registra uma busca e atualiza a URL
    function registrarBusca() {

        const termo = pesquisa.trim();

        if (!termo) return;

        setSearchParams({ q: termo });

        setBuscasRecentes((anteriores) => [
            termo,
            ...anteriores.filter(
                (busca) => busca.toLowerCase() !== termo.toLowerCase()
            )
        ].slice(0, 4));

    }

  function registrarBusca() {
    const termo = pesquisa.trim();

    if (!termo) return;

    // Atualiza o endereço da página com o termo pesquisado
    setSearchParams({ q: termo });

    // Atualiza o histórico de buscas
    setBuscasRecentes((anteriores) =>
      [
        termo,
        ...anteriores.filter(
          (busca) => busca.toLowerCase() !== termo.toLowerCase(),
        ),
      ].slice(0, 4),
    );
  }
  // Filtra os produtos conforme o texto e os filtros
  const produtosFiltrados = produtos.filter((produto) => {
    const termo = pesquisa.toLowerCase().trim();

    const correspondePesquisa =
      produto.nome.toLowerCase().includes(termo) ||
      produto.categoria.toLowerCase().includes(termo) ||
      produto.descricao.toLowerCase().includes(termo) ||
      (["hambúrguer", "hamburger", "burger"].includes(termo) &&
        produto.categoria === "Lanches");

    const correspondeFiltro =
      filtroAtivo === "Todos" ||
      filtroAtivo === "Pratos" ||
      (filtroAtivo === "Entrega grátis" && produto.entregaGratis) ||
      (filtroAtivo === "Até 40 min" && produto.tempo <= 40) ||
      (filtroAtivo === "Categorias" &&
        produto.categoria.toLowerCase().includes(termo));

    return correspondePesquisa && correspondeFiltro;
  });

  // Adiciona um produto à lista demonstrativa
  function adicionarProduto(id) {
    setAdicionados((anteriores) => [...anteriores, id]);
  }

  return (
    <div className="pesquisa-layout">
      {/* =====================================
                MENU LATERAL
            ===================================== */}

      <aside
        className={`pesquisa-sidebar ${menuAberto ? "pesquisa-sidebar-open" : ""}`}
      >
       <button
    className="pesquisa-sidebar-close"
    onClick={() => setMenuAberto(false)}
    aria-label="Fechar menu"
>
          <X />
        </button>

        {/* Logo */}
        <Link to="/home" className="pesquisa-sidebar-logo">
          <img src="/assets/logo/logo-arriva.png" alt="Logo Arriva" />
        </Link>

        {/* Navegação */}
        <nav className="pesquisa-navigation">
          <NavLink to="/home" className="pesquisa-nav-link">
            <Home />
            <span>Início</span>
          </NavLink>

          <NavLink to="/pesquisa" className="pesquisa-nav-link">
            <Search />
            <span>Buscar</span>
          </NavLink>

          <a href="#pedidos" className="pesquisa-nav-link">
            <ClipboardList />
            <span>Meus pedidos</span>
          </a>

          <a href="#favoritos" className="pesquisa-nav-link">
            <Heart />
            <span>Favoritos</span>
          </a>

          <a href="#cupons" className="pesquisa-nav-link">
            <TicketPercent />
            <span>Cupons</span>
          </a>

          <a href="#configuracoes" className="pesquisa-nav-link">
            <Settings />
            <span>Configurações</span>
          </a>
        </nav>

        {/* Mascote */}
        <div className="pesquisa-sidebar-mascot">
          <img src="/assets/imagens/mascote.png" alt="Mascote Arriva" />

          <p>Quando a fome chama a gente Arriva!</p>
        </div>
      </aside>

      {/* Fundo escuro do menu mobile */}
      {menuAberto && (
        <button
          className="pesquisa-overlay"
          onClick={() => setMenuAberto(false)}
          aria-label="Fechar menu"
        />
      )}

      {/* =====================================
                CONTEÚDO PRINCIPAL
            ===================================== */}

      <main className="pesquisa-main">
        {/* CABEÇALHO */}

        <header className="pesquisa-header">
          <button
            className="pesquisa-mobile-menu"
            onClick={() => setMenuAberto(true)}
            aria-label="Abrir menu"
          >
            <Menu />
          </button>

          {/* Campo de pesquisa */}
          <form
            className="pesquisa-search"
            onSubmit={(event) => {
              event.preventDefault();
              registrarBusca();
            }}
          >
            <Search />

            <input
              type="search"
              placeholder="Busque por pratos ou restaurantes..."
              value={pesquisa}
              onChange={(event) => setPesquisa(event.target.value)}
            />
          </form>

          {/* Acessibilidade */}
          <button className="pesquisa-accessibility">
            <Eye size={15} />
            <span>Visão normal</span>
          </button>

          {/* Endereço */}
          <button className="pesquisa-location">
            <MapPin size={16} />
            <span>Rua Augusta, 123</span>
            <ChevronDown size={14} />
          </button>

          {/* Perfil */}
          <button className="pesquisa-profile">
            <span>LC</span>
            <ChevronDown size={14} />
          </button>
        </header>

        {/* =====================================
                    INTRODUÇÃO DA PESQUISA
                ===================================== */}

        <section className="pesquisa-intro">
          <div>
            <h1>O que você procura?</h1>

            <p>Busque por pratos, restaurantes ou categorias perto de você.</p>
          </div>
        </section>

        {/* =====================================
                    BUSCAS RECENTES
                ===================================== */}

        <section className="recent-searches">
          <div className="pesquisa-section-title">
            <h2>Buscas recentes</h2>

            <button
             onClick={() => {
    setPesquisa(busca);
    setFiltroAtivo("Todos");
    setSearchParams({ q: busca });
}}
              className="clear-searches"
            >
              Limpar
            </button>
          </div>

          <div className="recent-search-list">
            {buscasRecentes.map((busca, index) => (
              <button
                key={`${busca}-${index}`}
                className="recent-search-item"
                onClick={() => {
                  setPesquisa(busca);
                  setFiltroAtivo("Todos");
                }}
              >
                <Clock size={12} />
                <span>{busca}</span>
                <X size={11} />
              </button>
            ))}

            {buscasRecentes.length === 0 && (
              <p className="no-recent-searches">Nenhuma busca recente.</p>
            )}
          </div>
        </section>

        {/* =====================================
                    FILTROS
                ===================================== */}

        <section className="pesquisa-filters">
          <div className="filter-heading">
            <SlidersHorizontal size={15} />
            <span>Filtros</span>
          </div>

          <div className="filter-list">
            {filtros.map((filtro) => (
              <button
                key={filtro}
                className={`filter-button ${
                  filtroAtivo === filtro ? "filter-active" : ""
                }`}
                onClick={() => setFiltroAtivo(filtro)}
              >
                {filtro === "Entrega grátis" && <Bike size={12} />}
                {filtro === "Categorias" && <Tag size={12} />}

                {filtro}
              </button>
            ))}
          </div>
        </section>

        {/* =====================================
                    RESULTADOS
                ===================================== */}

        <section className="pesquisa-results">
          <div className="results-heading">
            <div>
              <h2>Resultados para "{pesquisa || "Todos os produtos"}"</h2>

              <p>{produtosFiltrados.length} opções encontradas</p>
            </div>
          </div>

          <div className="results-content">
            {/* LISTA DE PRATOS */}

            <div className="results-products">
              <h3>
                <Utensils size={15} />
                Pratos
              </h3>

              {produtosFiltrados.length > 0 ? (
                produtosFiltrados.map((produto) => (
                  <article className="search-product-card" key={produto.id}>
                    <img
                      src={produto.imagem}
                      alt={produto.nome}
                      className="search-product-image"
                    />

                    <div className="search-product-info">
                      <h4>{produto.nome}</h4>

                      <p>{produto.descricao}</p>

                      <span className="search-product-category">
                        {produto.categoria}
                      </span>

                      <strong>R$ {produto.preco}</strong>
                    </div>

                    <button
                      className={`search-add-button ${
                        adicionados.includes(produto.id) ? "search-added" : ""
                      }`}
                      onClick={() => adicionarProduto(produto.id)}
                      aria-label={`Adicionar ${produto.nome}`}
                      disabled={adicionados.includes(produto.id)}
                    >
                      {adicionados.includes(produto.id) ? (
                        "✓"
                      ) : (
                        <Plus size={17} />
                      )}
                    </button>
                  </article>
                ))
              ) : (
                <div className="pesquisa-empty">
                  <Search size={30} />

                  <h3>Nenhum resultado encontrado</h3>

                  <p>Tente pesquisar por outro prato ou restaurante.</p>
                </div>
              )}
            </div>

            {/* RESTAURANTES RELACIONADOS */}

            <aside className="related-results">
              <h3>
                <Store size={15} />
                Restaurantes
              </h3>

              <article className="restaurant-card">
                <div className="restaurant-image-container">
                  <img
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600"
                    alt="Ambiente do restaurante Burger Hub"
                  />

                  <span className="restaurant-rating">
                    <Star size={11} fill="currentColor" />
                    4.8
                  </span>
                </div>

                <div className="restaurant-information">
                  <div className="restaurant-title-row">
                    <div>
                      <h4>Burger Hub</h4>
                      <span>Lanches</span>
                    </div>

                    <button
                      className={`restaurant-favorite ${
                        favorito ? "favorite-active" : ""
                      }`}
                      onClick={() => setFavorito(!favorito)}
                      aria-label="Favoritar restaurante"
                    >
                      <Heart
                        size={17}
                        fill={favorito ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <p>30–40 min · R$ 5,99 de entrega</p>

                  <Link to="/home" className="restaurant-link">
                    Ver restaurante →
                  </Link>
                </div>
              </article>

              {/* Categorias relacionadas */}

              <div className="related-categories">
                <h3>Categorias relacionadas</h3>

                <button
                  onClick={() => {
                    setPesquisa("Lanches");
                    setFiltroAtivo("Todos");
                  }}
                >
                  <Tag size={12} />
                  Lanches
                </button>
              </div>
            </aside>
          </div>
        </section>

        {/* RODAPÉ */}

        <footer className="pesquisa-footer">
          <span>© 2026 Arriva. Todos os direitos reservados.</span>
          <span>Feito para quem ama comer bem. 💜</span>
        </footer>
      </main>
    </div>
  );
}
