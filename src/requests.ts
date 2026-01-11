import axios from "axios"

export const getAll = () => {
    return axios.get('http://localhost:8080/getall');
}

export const save = (name: string, age: number) => {
    return axios.post('http://localhost:8080/save', { name, age });
}