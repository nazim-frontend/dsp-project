import http from "./http.jsx";

/**
 * User service using the shared http.jsx API client.
 * Replace endpoint paths if your backend uses a different route.
 */

const BASE = "/products";

async function getUsers() {
  try {
    const res = await http.get(BASE);
    return res;
  } catch (err) {
    throw err;
  }
}

async function getUser(id) {
  try {
    const res = await http.get(`${BASE}/${id}`);
    return res;
  } catch (err) {
    throw err;
  }
}

async function createUser(payload) {
  try {
    const res = await http.post(BASE, payload);
    return res;
  } catch (err) {
    throw err;
  }
}

async function updateUser(id, payload) {
  try {
    const res = await http.put(`${BASE}/${id}`, payload);
    return res;
  } catch (err) {
    throw err;
  }
}

async function deleteUser(id) {
  try {
    const res = await http.delete(`${BASE}/${id}`);
    return res;
  } catch (err) {
    throw err;
  }
}

export default {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
};
