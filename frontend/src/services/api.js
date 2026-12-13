import axios from 'axios';

const http = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    Accept: 'application/json'
  }
});

const crud = (path) => ({

  list: (params) => http.get(path, { params }),

  get: (id) => http.get(`${path}/${id}`),

  create: (body) => http.post(path, body),

  update: (id, body) => {
    if (body instanceof FormData) {
      body.set('_method', 'PUT');

      return http.post(`${path}/${id}`, body);
    }

    return http.put(`${path}/${id}`, body);
  },

  remove: (id) => http.delete(`${path}/${id}`),

});

export const api = {
  users: crud('/users'),
  categories: crud('/categories'),
  products: crud('/products'),
  orders: crud('/orders'),
  orderItems: crud('/order-items'),
  dashboard: () => http.get('/dashboard')
};