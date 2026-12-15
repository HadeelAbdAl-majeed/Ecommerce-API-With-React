import { useState } from 'react';
import { useShop, money } from '../context/ShopContext';
import ItemForm from '../components/ItemForm';

// Redux imports
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

export default function Catalog({ type }) {

  const shop = useShop();

  // Redux dispatch
  const dispatch = useDispatch();

  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState(null);

  const isProduct = type === 'products';

  const rows = shop[type].filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  async function deleteRecord(record) {

    if (deleting !== null) return;

    if (!window.confirm(`Delete ${record.name}?`)) return;

    setDeleting(record.id);

    try {
      await shop.remove(type, record.id);
    } finally {
      setDeleting(null);
    }
  }

  return (
    <>
      <header>

        <h1>{isProduct ? 'Products' : 'Categories'}</h1>

        <button
          className="primary"
          disabled={shop.loading}
          onClick={() => setEditing({})}
        >
          Add {isProduct ? 'product' : 'category'}
        </button>

      </header>

      <input
        className="search"
        placeholder="Search by name"
        aria-label="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {!shop.loading && !shop.error && !rows.length && (
        <p>Nothing here yet. Add one or change your search.</p>
      )}

      <div className="grid">

        {rows.map((r) => (
          <article key={r.id}>

            <div className="thumb">
              {r.image_url
                ? <img src={r.image_url} alt={r.name} />
                : r.name[0]}
            </div>

            <h3>{r.name}</h3>

            {isProduct ? (
              <>
                <p>
                  {shop.categories.find(
                    (c) => Number(c.id) === Number(r.category_id)
                  )?.name}
                </p>

                <p>
                  <b className="tag">{money(r.price)}</b>{' '}
                  <span className={r.stock < 10 ? 'low' : ''}>
                    {r.stock} in stock
                  </span>
                </p>
              </>
            ) : (
              <p>{r.products_count ?? 0} products</p>
            )}

            <div className="row">

              <button
                disabled={deleting !== null}
                onClick={() => setEditing(r)}
              >
                Edit
              </button>

              <button
                className="danger"
                disabled={deleting !== null}
                onClick={() => deleteRecord(r)}
              >
                {deleting === r.id ? 'Deleting...' : 'Delete'}
              </button>

              {/* Redux Add to Cart */}
              {isProduct && (
                <button
                  className="primary"
                  disabled={Number(r.stock) <= 0 || deleting !== null}
                  onClick={() => dispatch(addToCart(r))}
                >
                  Add to Cart
                </button>
              )}

            </div>

          </article>
        ))}

      </div>

      {editing && (
        <ItemForm
          type={type}
          record={editing}
          onClose={() => setEditing(null)}
        />
      )}

    </>
  );
}