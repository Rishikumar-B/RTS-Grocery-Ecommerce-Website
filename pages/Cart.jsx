import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { assets, dummyAddress } from "../assets/assets";

const Cart = () => {
    const { 
        products, 
        currency, 
        cartItems, 
        removeFromCart, 
        getCartCount,
        updateCartItem, 
        navigate, 
        getCartAmount,
        setCartItems // Make sure your context allows updating cartItems
    } = useAppContext();

    const [cartArray, setCartArray] = useState([]);
    const [addresses, setAddresses] = useState(dummyAddress);
    const [showAddress, setShowAddress] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState(dummyAddress[0]);
    const [paymentOption, setPaymentOption] = useState("COD");
    
    const getCart = () => {
        let tempArray = [];
        for (const key in cartItems) {
            const product = products.find((item) => item._id === key || item.id === key);
            if (product) {
                product.quantity = cartItems[key];
                tempArray.push(product);
            }
        }
        setCartArray(tempArray);
    };

    const placeOrder = async () => {
        const orderDetails = {
            items: cartArray,
            address: selectedAddress,
            payment: paymentOption,
            total: getCartAmount() + (getCartAmount() * 0.02),
            date: new Date().toLocaleString()
        };

        // Save order to localStorage
        const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
        existingOrders.push(orderDetails);
        localStorage.setItem("orders", JSON.stringify(existingOrders));

        // Show success message
        alert("Order placed successfully!");

        // Clear cart (Optional but realistic)
        setCartItems({}); 
        navigate("/products"); // Redirect to products page after order
    };

    useEffect(() => {
        if (products.length > 0 && Object.keys(cartItems).length > 0) {
            getCart();
        }
    }, [products, cartItems]);

    if (products.length === 0) {
        return <div className="flex justify-center items-center h-screen">Loading products...</div>;
    }

    if (Object.keys(cartItems).length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh]">
                <img src={assets.empty_cart} alt="Empty cart" className="w-40 mb-4" />
                <h2 className="text-xl font-medium mb-2">Your cart is empty</h2>
                <button 
                    onClick={() => navigate("/products")}
                    className="px-6 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col md:flex-row mt-16 px-4 sm:px-6 lg:px-8 gap-8">
            {/* Cart Items Section */}
            <div className='flex-1 max-w-4xl'>
                <h1 className="text-3xl font-medium mb-6">
                    Shopping Cart <span className="text-sm text-indigo-500">{getCartCount()} Items</span>
                </h1>

                <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3 border-b">
                    <p className="text-left">Product Details</p>
                    <p className="text-center">Subtotal</p>
                    <p className="text-center">Action</p>
                </div>

                {cartArray.map((product, index) => (
                    <div key={product._id || product.id} className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium py-4 border-b">
                        <div className="flex items-center md:gap-6 gap-3">
                            <div className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded overflow-hidden">
                                <img 
                                    onClick={() => {
                                        navigate(`/products/${product.category.toLowerCase()}/${product._id || product.id}`); 
                                        window.scrollTo(0, 0);
                                    }} 
                                    className="w-full h-full object-cover" 
                                    src={product.image[0]} 
                                    alt={product.name} 
                                />
                            </div>
                            <div>
                                <p className="font-semibold">{product.name}</p>
                                <div className="font-normal text-gray-500/70 mt-1">
                                    <p>Weight: <span>{product.weight || "N/A"}</span></p>
                                    <div className='flex items-center gap-2'>
                                        <p>Qty:</p>
                                        <select 
                                            onChange={(e) => updateCartItem(product._id || product.id, Number(e.target.value))}
                                            value={cartItems[product._id || product.id]}
                                            className='outline-none border rounded px-2 py-1'
                                        >
                                            {Array.from({ length: Math.max(9, cartItems[product._id || product.id] + 1) }, (_, i) => (
                                                <option key={i + 1} value={i + 1}>{i + 1}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className="text-center">
                            {currency}{(product.offerPrice || product.price) * product.quantity}
                        </p>
                        
                        <button 
                            onClick={() => removeFromCart(product._id || product.id)}
                            className="cursor-pointer mx-auto"
                        >
                            <img src={assets.refresh_icon} alt="remove" className="w-6 h-6" />
                        </button>
                    </div>
                ))}

                <button 
                    onClick={() => {
                        navigate("/products");
                        window.scrollTo(0, 0);
                    }}
                    className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium"
                >
                    <img 
                        className="group-hover:-translate-x-1 transition" 
                        src={assets.arrow_right_icon_colored} 
                        alt="arrow" 
                    />
                    Continue Shopping
                </button>
            </div>

            {/* Order Summary Section */}
            <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-8 border border-gray-300/70 rounded-lg h-fit sticky top-4">
                <h2 className="text-xl font-medium">Order Summary</h2>
                <hr className="border-gray-300 my-5" />

                <div className="mb-6">
                    <p className="text-sm font-medium uppercase">Delivery Address</p>
                    <div className="relative flex justify-between items-start mt-2">
                        <p className="text-gray-500">
                            {selectedAddress ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}` : "No address selected"}
                        </p>
                        <button 
                            onClick={() => setShowAddress(!showAddress)} 
                            className="text-indigo-500 hover:underline cursor-pointer text-sm"
                        >
                            Change
                        </button>
                        {showAddress && (
                            <div className="absolute top-10 right-0 py-1 bg-white border border-gray-300 text-sm w-full rounded shadow-lg z-10">
                                {addresses.map((address) => (
                                    <p 
                                        key={`${address.street}-${address.city}`}
                                        onClick={() => {
                                            setSelectedAddress(address);
                                            setShowAddress(false);
                                        }} 
                                        className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
                                    >
                                        {address.street}, {address.city}, {address.state}, {address.country}
                                    </p>
                                ))}
                                <p 
                                    onClick={() => navigate("/add-address")} 
                                    className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10"
                                >
                                    Add address
                                </p>
                            </div>
                        )}
                    </div>

                    <p className="text-sm font-medium uppercase mt-6">Payment Method</p>
                    <select 
                        onChange={(e) => setPaymentOption(e.target.value)}
                        value={paymentOption}
                        className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none rounded"
                    >
                        <option value="COD">Cash On Delivery</option>
                        <option value="Online">Online Payment</option>
                    </select>
                </div>

                <hr className="border-gray-300" />

                <div className="text-gray-500 mt-4 space-y-2">
                    <p className="flex justify-between">
                        <span>Subtotal</span>
                        <span>{currency}{getCartAmount()}</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Shipping Fee</span>
                        <span className="text-green-600">Free</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Tax (2%)</span>
                        <span>{currency}{(getCartAmount() * 0.02).toFixed(2)}</span>
                    </p>
                    <p className="flex justify-between text-lg font-medium mt-3 pt-2 border-t">
                        <span>Total Amount:</span>
                        <span>{currency}{(getCartAmount() * 1.02).toFixed(2)}</span>
                    </p>
                </div>

                <button 
                    onClick={placeOrder}
                    className="w-full py-3 mt-6 cursor-pointer bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition rounded"
                >
                    {paymentOption === "COD" ? "Place Order" : "Proceed to checkout"}
                </button>
            </div>
        </div>
    );
};

export default Cart;
