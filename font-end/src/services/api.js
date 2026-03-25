import axios from 'axios'

const api = axios.create({
    baseURL:'https://cadastro-usuarios-akwx.onrender.com'
})


export default api