import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://leading-distribution.onrender.com'
})