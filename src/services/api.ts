import axios from "axios";
import type { Product } from "../types/products";

export const getProducts = async (): Promise<Product[]> => {
    const response = await axios.get("https://fakestoreapi.com/products");
    return response.data;
}

//for a single product we wil remove tge array of product and we add the parameter and the type of id: "number"
export const getProduct = async (id: number): Promise<Product> => {
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
    return response.data;
}
