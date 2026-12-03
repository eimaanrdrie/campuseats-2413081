import { useMemo } from 'react'
import { filterByCategory } from '../features'
import useCart from '../hooks/useCart'
import MenuItemCard from './MenuItemCard'

export default function MenuList({
  items,
  categories,
  activeCategory,
  onCategoryChange,
}) {
  const { addToCart } = useCart()

  const filteredItems = useMemo(
    () => filterByCategory(items, activeCategory),
    [items, activeCategory]
  )

  return (
    <>
      <div className="category-filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              activeCategory === category
                ? 'category-button active'
                : 'category-button'
            }
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="menu-list">
        {filteredItems.map((item) => (
          <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
        ))}
      </div>

      {filteredItems.length === 0 && <p>No items in this category.</p>}
    </>
  )
}