import { useShop, money } from '../context/ShopContext';
import OrderTable from '../components/OrderTable';

export default function Dashboard() {

  const { dashboard, loading } = useShop();

  if (!dashboard) {
    return (
      <>
        <header><h1>Dashboard</h1></header>
        <p>{loading ? 'Loading dashboard...' : 'Dashboard unavailable.'}</p>
      </>
    );
  }

  const statistics = [
    ['Customers', dashboard.users],
    ['Categories', dashboard.categories],
    ['Products', dashboard.products],
    ['Orders', dashboard.orders]
  ];

  return (
    <>
      <header><h1>Dashboard</h1></header>

      <section className="receipt">

        <div>
          <p>Total revenue</p>
          <strong>{money(dashboard.revenue)}</strong>
        </div>

        <dl>
          {statistics.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

      </section>

      <h2>Latest orders</h2>

      <OrderTable orders={dashboard.latest_orders ?? []} />

    </>
  );
}