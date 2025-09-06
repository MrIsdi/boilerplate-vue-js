import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // Example API base URL
  headers: {
    'Content-type': 'application/json',
  },
})

export default apiClient
