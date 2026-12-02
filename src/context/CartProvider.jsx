import { CartContext } from './cart-context'
import useLocalStorage from '../hooks/useLocalStorage'

export default function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])

  const count = cart.reduce((sum, line) => sum + line.qty, 0)

  const total = cart.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0
  )

  function addToCart(item) {
    setCart((previousCart) => {
      const existingLine = previousCart.find(
        (line) =>
          line.item.id === item.id &&
          line.item.vendorId === item.vendorId
      )

      if (existingLine) {
        return previousCart.map((line) =>
          line.item.id === item.id &&
          line.item.vendorId === item.vendorId
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...previousCart, { item, qty: 1 }]
    })
  }

  function changeQty(itemId, delta) {
    setCart((previousCart) =>
      previousCart.flatMap((line) => {
        if (line.item.id !== itemId) {
          return [line]
        }

        const qty = line.qty + delta
        return qty > 0 ? [{ ...line, qty }] : []
      })
    )
  }

  function removeFromCart(itemId) {
    setCart((previousCart) =>
      previousCart.filter((line) => line.item.id !== itemId)
    )
  }

  function clearCart() {
    setCart([])
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        count,
        total,
        addToCart,
        changeQty,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}