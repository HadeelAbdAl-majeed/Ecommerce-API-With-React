import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { money } from '../context/ShopContext';
import { api } from '../services/api';

export default function OrderDetails() {

  // Get order ID from URL
  const { id } = useParams();

  // States
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // GET order details
  useEffect(() => {

    let active = true;

    async function getOrder() {

      setLoading(true);
      setError('');
      setOrder(null);

      try {

        const response = await api.orders.get(id);

        if (active) {
          setOrder(response.data.data);
        }

      } catch (error) {

        if (active) {
          setError(
            error.response?.status === 404
              ? 'Order not found.'
              : error.response?.data?.message || error.message
          );
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }
    }

    getOrder();

    return () => {
      active = false;
    };

  }, [id]);

  // Loading
  if (loading) {
    return <p>Loading order...</p>;
  }

  // Error handling
  if (error || !order) {
    return (
      <>
        <p>{error || 'Order not found.'}</p>
        <Link to="/orders">Back to orders</Link>
      </>
    );
  }

  // Order items
  const items = order.items ?? [];

  // Total quantity
  const totalQuantity = items.reduce(
    (sum, item) => sum + Number(item.quantity), 0
  );

  return (
    <>
      <header>
        <h1>Order #{order.id}</h1>

        <Link to="/orders">
          Back to orders
        </Link>
      </header>

      <p>Customer: {order.customer}</p>

      <p>Date: {order.created_at}</p>

      <p>
        Status:
        <span className={`status ${order.status}`}>
          {order.status}
        </span>
      </p>

      <p>Total Products: {items.length}</p>

      <p>Total Quantity: {totalQuantity}</p>

      <div className="scroll">

        <table>

          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
            </tr>
          </thead>

          <tbody>

            {items.length === 0 && (
              <tr>
                <td colSpan="4">
                  No products found.
                </td>
              </tr>
            )}

            {items.map((item) => (

              <tr key={item.id}>

                <td>{item.product}</td>

                <td>{money(item.price)}</td>

                <td>{item.quantity}</td>

                <td>
                  {money(
                    item.subtotal ??
                    item.price * item.quantity
                  )}
                </td>

              </tr>

            ))}

          </tbody>

          <tfoot>
            <tr>
              <th colSpan="3">Total</th>
              <th>{money(order.total)}</th>
            </tr>
          </tfoot>

        </table>

      </div>
    </>
  );
}