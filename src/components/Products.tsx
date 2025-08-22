import { useEffect, useState } from "react";
import type { Product } from "../types/products";
import { getProducts } from "../services/api";

const Products = () => {

const [products, setProducts]= useState<Product[]>([])
const [searchTerm, setSearchTerm] = useState("")

useEffect(()=>{
    getProducts().then((products)=> {
        setProducts(products);
    });
}, []);

console.log("products: ", products)

const filteredProducts = products.filter((product) => 
     product.title.toLowerCase().includes(searchTerm.toLowerCase())
)

console.log("Filtered Products: ", filteredProducts)

    return (
        <div>
            <h1>Products</h1>
            
            <input 
            type="search"
            placeholder="Search for a Product"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} 
            ></input>
            <div>
                {filteredProducts.map((product)=>(
                    <div key={product.id}>
                        <h2>{product.title}</h2>

                        <h4>Price</h4>
                        <p>{product.price}</p>

                        <h4>Description</h4>
                       <p>{product.description}</p>

                       <h4>Category</h4>
                       <p>{product.category}</p>

                       
                       <h4>Rating</h4>
                       {product.rating?.rate}

                       <p>{product.rating?.count} reviews</p>

                       
                       <img
                         src={product.image}
                         alt={product.title}
                         className="w-32 h-32 object-contain mx-auto"
        />
        



                       

            </div>
                ))}
            </div>
        </div>
    )
};

export default Products