import { NavLink, Outlet } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useSelector } from 'react-redux';

import {
  selectCartTotalQuantity
} from '../redux/cartSelectors';

const links = [
  ['/', 'Dashboard'],
  ['/products', 'Products'],
  ['/categories', 'Categories'],
  ['/customers', 'Customers'],
  ['/orders', 'Orders'],
  ['/cart', 'Cart']
];

export default function Layout() {

  const { loading, error, getData } = useShop();

  const totalQuantity = useSelector(selectCartTotalQuantity);

  return (
    <div className="shell">

      <aside>

        <strong className="brand">Stockroom</strong>

        <nav>

          {links.map(([to, label]) => (

            <NavLink key={to} to={to} end={to === '/'}>

              {label}

              {to === '/cart' && (
                <span className="cart-count">
                  {totalQuantity}
                </span>
              )}

            </NavLink>

          ))}

        </nav>

      </aside>

      <main>

        {loading && (
          <p role="status">Loading data...</p>
        )}

        {error && (
          <section role="alert">

            <p style={{ color: 'crimson', whiteSpace: 'pre-line' }}>
              {error}
            </p>

            <button onClick={getData} disabled={loading}>
              Try again
            </button>

          </section>
        )}

        <Outlet />

      </main>

    </div>
  );
}