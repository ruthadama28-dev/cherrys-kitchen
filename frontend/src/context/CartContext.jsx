import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem('cherrys-cart');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('cherrys-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1, selectedOptions = '') => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id && item.selectedOptions === selectedOptions);
      if (existing) {
        return current.map((item) =>
          item.id === product.id && item.selectedOptions === selectedOptions
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...current, { id: product.id, name: product.name, price: product.price, image: product.image, quantity, selectedOptions }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + amount) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0),
    [cart],
  );

  const deliveryFee = subtotal > 50000 ? 0 : 2000;
  const discount = 0;
  const total = subtotal + deliveryFee - discount;

  const value = { cart, addToCart, updateQuantity, removeFromCart, clearCart, subtotal, deliveryFee, discount, total };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
