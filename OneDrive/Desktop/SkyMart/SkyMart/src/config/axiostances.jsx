import axios from "axios"

export let axiosnstance = axios.create({

    baseURL:"https://fakestoreapi.com"
})