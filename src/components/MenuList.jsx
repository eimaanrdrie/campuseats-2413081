import useCart from '../hooks/useCart'

export default function MenuList({
  items,
  categories,
  activeCategory,
  onCategoryChange,
}) {
  const { addToCart } = useCart()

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
        {items.map((item) => (
          <article className="card" key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.category}</p>
            <p>RM {item.price.toFixed(2)}</p>

            {item.popular && <p className="popular">Popular</p>}

            <button
              type="button"
              className="btn"
              onClick={() => addToCart(item)}
              disabled={item.available === false}
            >
              {item.available === false ? 'Unavailable' : 'Add to cart'}
            </button>
          </article>
        ))}
      </div>

      {items.length === 0 && <p>No items in this category.</p>}
    </>
  )
}