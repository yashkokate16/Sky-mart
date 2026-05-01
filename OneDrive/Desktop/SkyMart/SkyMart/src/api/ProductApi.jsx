import axios from 'axios';
import { axiosnstance } from '../config/axiostances';


 export let GetAllProducts = async () => {
   try{
    let res = await axiosnstance.get("/products")  
    return res.data
   }catch(error) {
    console.error("Error fetching products:", error);


   }
}
