import { memo } from 'react'

function MenuItemCard({ item, onAdd }) {
  const available = item.available !== false

  return (
    <article className="card">
      <h3>{item.name}</h3>
      <p>{item.category}</p>

      {item.description && <p>{item.description}</p>}

      <p>RM {item.price.toFixed(2)}</p>

      {item.popular && <p className="popular">Popular</p>}

      <button
        type="button"
        className="btn"
        disabled={!available}
        onClick={() => onAdd(item)}
      >
        {available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default memo(MenuItemCard)