import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const ProductDetails = () => {

    const{products,navigate,currency,addToCart}=useAppContext()
    const{id}=useParams()
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [thumbnail, setThumbnail] = useState(null);

    const product = products.find(item => 
        String(item._id).trim() === String(id).trim() || 
        String(item.id).trim() === String(id).trim()
      );

     console.log("All Products:", products); // Check if products array is loaded
     console.log("URL ID:", id); // Verify the ID from the URL

  /*   console.log("All Product IDs:", products.map(p => p._id || p.id));
console.log("Looking for ID:", id);
console.log("Match Result:", products.find(item => item._id === id || item.id === id));*/



     useEffect(() => {
        if (products.length > 0 && product) { // Check if product exists
            let productsCopy = products.slice();
            productsCopy = productsCopy.filter((item) => product.category === item.category);
            setRelatedProducts(productsCopy.slice(0, 5));
        }
    }, [products, product]); // Add product to dependencies

     useEffect(()=>{
        setThumbnail(product?.image[0] ? product.image[0]:null)
     }
     ,[product])


    return product && (
        <div className="mt-12">
            <p>
                <Link to={"/"}>Home</Link> /
                <Link to={"/products"}> Products</Link> /
                <Link to={`/products/${product.category.toLowerCase()}`}> {product.category}</Link> /
                <span className="text-indigo-500"> {product.name}</span>
            </p>

            <div className="flex flex-col md:flex-row gap-16 mt-4">
                <div className="flex gap-3">
                    <div className="flex flex-col gap-3">
                        {product.image.map((image, index) => (
                            <div key={index} onClick={() => setThumbnail(image)} className="border max-w-24 border-gray-500/30 rounded overflow-hidden cursor-pointer" >
                                <img src={image} alt={`Thumbnail ${index + 1}`} />
                            </div>
                        ))}
                    </div>

                    <div className="border border-gray-500/30 max-w-100 rounded overflow-hidden">
                        <img src={thumbnail} alt="Selected product" />
                    </div>
                </div>

                <div className="text-sm w-full md:w-1/2">
                    <h1 className="text-3xl font-medium">{product.name}</h1>

                    <div className="flex items-center gap-0.5 mt-1">
                        {Array(5).fill('').map((_, i) => (
                        
                               <img src={i<4 ?  assets.star_icon : assets.star_dull_icon} alt="" className='text-base ml-2'/>
                          
                        ))}
                        <p className="text-base ml-2">(4)</p>
                    </div>

                    <div className="mt-6">
                        <p className="text-gray-500/70 line-through">MRP: {currency} {product.price}</p>
                        <p className="text-2xl font-medium">MRP: {currency}{product.offerPrice}</p>
                        <span className="text-gray-500/70">(inclusive of all taxes)</span>
                    </div>

                    <p className="text-base font-medium mt-6">About Product</p>
                    <ul className="list-disc ml-4 text-gray-500/70">
                        {product.description.map((desc, index) => (
                            <li key={index}>{desc}</li>
                        ))}
                    </ul>

                    <div className="flex items-center mt-10 gap-4 text-base">
                        <button onClick={()=>addToCart(product._id)} className="w-full py-3.5 cursor-pointer font-medium bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition" >
                            Add to Cart
                        </button>
                        <button onClick={()=>{addToCart(product._id); navigate("/cart")}} className="w-full py-3.5 cursor-pointer font-medium bg-primary text-white hover:bg-primary-dull" >
                            Buy now
                        </button>
                    </div>
                </div>
            </div>
             {/*related products*/}

             {/* Related Products Section */}
<div className="w-full px-4 sm:px-6 lg:px-8 mt-16"> {/* Added horizontal padding */}
  {/* Section Header - Centered */}
  <div className="flex flex-col items-center mb-8">
    <h2 className="text-3xl font-medium">Related Products</h2>
    <div className="w-20 h-0.5 bg-indigo-500 rounded-full mt-2"></div>
  </div>

  {/* Products Grid - Full width with centered items */}
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 w-full">
    {relatedProducts
      .filter((product) => product.inStock)
      .map((product, index) => (
        <div key={index} className="flex justify-center"> {/* Centered card container */}
          <ProductCard product={product} className="w-full" /> {/* Full width card */}
        </div>
      ))}
  </div>

  {/* See More Button - Centered */}
  <div className="flex justify-center mt-12">
    <button
      onClick={() => {
        navigate("/products");
        window.scrollTo(0, 0);
      }}
      className="px-12 py-2.5 border border-indigo-500 rounded text-indigo-500 hover:bg-indigo-50 transition-colors">
      See More
    </button>
  </div>
</div>
</div>
    );
};

export default ProductDetails