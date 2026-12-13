import {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react';

import { api } from '../services/api';

const Ctx = createContext();

export const useShop = () => useContext(Ctx);

export const money = (n) =>
  `$${Number(n ?? 0).toFixed(2)}`;

function getErrorMessage(error) {
  const errors = error.response?.data?.errors;

  return errors
    ? Object.values(errors).flat().join('\n')
    : error.response?.data?.message || error.message;
}

async function fetchAll(resource) {
  const first = await resource.list({
    per_page: 100,
    page: 1
  });

  const rows = [...first.data.data];

  const lastPage = first.data.meta?.last_page ?? 1;

  for (let page = 2; page <= lastPage; page++) {
    const response = await resource.list({
      per_page: 100,
      page
    });

    rows.push(...response.data.data);
  }

  return rows;
}

export function ShopProvider({ children }) {

  const [data, setData] = useState({
    categories: [],
    products: [],
    users: [],
    orders: [],
    dashboard: null
  });

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  // GET
  async function getData() {

    setLoading(true);
    setError('');

    try {

      const [
        categories,
        products,
        users,
        orders,
        dashboardResponse
      ] = await Promise.all([
        fetchAll(api.categories),
        fetchAll(api.products),
        fetchAll(api.users),
        fetchAll(api.orders),
        api.dashboard()
      ]);

      setData({
        categories,
        products,
        users,
        orders,
        dashboard: dashboardResponse.data.data
      });

      return true;

    } catch (error) {

      setError(getErrorMessage(error));

      return false;

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {
    getData();
  }, []);

  // POST & PUT
  async function save(type, form, id) {

    setError('');

    try {

      const body = new FormData(form);

      const image = body.get('image');

      if (image instanceof File && image.size === 0) {
        body.delete('image');
      }

      if (id) {
        await api[type].update(id, body);
      } else {
        await api[type].create(body);
      }

    } catch (error) {

      const message = getErrorMessage(error);

      setError(message);
      window.alert(message);

      return false;
    }

    const refreshed = await getData();

    if (!refreshed) {
      window.alert(
        'Saved successfully, but refreshing data failed.'
      );
    }

    return true;
  }

  // DELETE
  async function remove(type, id) {

    setError('');

    try {

      await api[type].remove(id);

    } catch (error) {

      const status = error.response?.status;

      let message = getErrorMessage(error);

      if (status === 409) {
        message = error.response?.data?.message
          || 'This record is linked to other records and cannot be deleted.';
      }

      if (status === 404) {
        message = 'Record not found.';
      }

      setError(message);

      window.alert(message);

      return false;
    }

    const refreshed = await getData();

    if (!refreshed) {
      window.alert(
        'Deleted successfully, but refreshing data failed.'
      );
    }

    return true;
  }

  return (
    <Ctx.Provider
      value={{
        ...data,
        loading,
        error,
        getData,
        save,
        remove
      }}
    >
      {children}
    </Ctx.Provider>
  );
}