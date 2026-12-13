import { useShop } from '../context/ShopContext';
import OrderTable from '../components/OrderTable';

export default function Customers() {

  // Get customers and orders from Context
  const { users, orders, loading, error } = useShop();

  // Loading state
  if (loading) {
    return <p>Loading customers...</p>;
  }

  // Error state
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <>
      <header>
        <h1>Customers</h1>
        <p>Total Customers: {users.length}</p>
      </header>

      {users.length === 0 && (
        <p>No customers found.</p>
      )}

      {users.map((user) => {

        // Get orders belonging to this customer
        const customerOrders = orders.filter(
          (order) => Number(order.user_id) === Number(user.id)
        );

        return (
          <details key={user.id}>

            <summary>
              <b>{user.name}</b>

              <span>{user.email}</span>

              <span>
                Orders: {customerOrders.length}
              </span>
            </summary>

            {customerOrders.length > 0 ? (
              <OrderTable orders={customerOrders} />
            ) : (
              <p>No orders found for this customer.</p>
            )}

          </details>
        );
      })}
    </>
  );
}