
import { createContext, useContext, useEffect, useState } from "react";

// Cria o contexto compartilhado do carrinho
const CartContext = createContext(null);

// Converte preços como "32,90" em números
function converterPreco(preco) {
    if (typeof preco === "number") return preco;

    return Number(
        String(preco).replace(",", ".")
    ) || 0;
}

export function CartProvider({ children }) {

    // Recupera o carrinho salvo no navegador
    const [cartItems, setCartItems] = useState(() => {
        try {
            const salvo = localStorage.getItem("arriva-carrinho");
            return salvo ? JSON.parse(salvo) : [];
        } catch {
            return [];
        }
    });

    // Salva automaticamente sempre que o carrinho mudar
    useEffect(() => {
        localStorage.setItem(
            "arriva-carrinho",
            JSON.stringify(cartItems)
        );
    }, [cartItems]);

    // Adiciona um produto ou aumenta sua quantidade
    function addItem(produto) {
        const novoProduto = {
            ...produto,
            id: produto.id || produto.nome,
            preco: converterPreco(produto.preco),
            quantidade: 1
        };

        setCartItems((anteriores) => {
            const existente = anteriores.find(
                (item) => item.id === novoProduto.id
            );

            if (existente) {
                return anteriores.map((item) =>
                    item.id === novoProduto.id
                        ? { ...item, quantidade: item.quantidade + 1 }
                        : item
                );
            }

            return [...anteriores, novoProduto];
        });
    }

    // Remove um produto do carrinho
    function removeItem(id) {
        setCartItems((anteriores) =>
            anteriores.filter((item) => item.id !== id)
        );
    }

    // Atualiza a quantidade de um produto
    function updateQuantity(id, quantidade) {
        if (quantidade <= 0) {
            removeItem(id);
            return;
        }

        setCartItems((anteriores) =>
            anteriores.map((item) =>
                item.id === id
                    ? { ...item, quantidade }
                    : item
            )
        );
    }

    // Esvazia o carrinho
    function clearCart() {
        setCartItems([]);
    }

    // Calcula o subtotal
    const subtotal = cartItems.reduce(
        (total, item) =>
            total + item.preco * item.quantidade,
        0
    );

    // Calcula a quantidade total de unidades
    const itemCount = cartItems.reduce(
        (total, item) => total + item.quantidade,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
                subtotal,
                itemCount
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

// Permite utilizar o carrinho em qualquer página
export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart precisa ser utilizado dentro de CartProvider."
        );
    }

    return context;
}
