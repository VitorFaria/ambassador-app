import axios from 'axios'

export const api = axios.create({
  baseURL: '/api/ambassador',
  withCredentials: true,
  headers: {
    Accept: 'application/json'
  },
})