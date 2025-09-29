import { Link, NavLink, Outlet } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets"; // Make sure to import assets

// Add these imports or define them
const product_list_icon = assets.product_list_icon || assets.list_icon; // Fallback if not defined

const SellerLayout = () => {
    const { setIsSeller } = useAppContext();

    const sidebarLinks = [
        { name: "Add Product", path: "/seller", icon: assets.add_icon },
        { name: "Product List", path: "/seller/product-list", icon: product_list_icon },
        { name: "Orders", path: "/seller/orders", icon: assets.order_icon },
    ];

    const logout = async () => {
        setIsSeller(false);
        // Consider redirecting after logout:
        // navigate('/');
    };

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white">
                <Link to="/">
                    <img 
                        src={assets.logo} 
                        alt="logo" 
                        className="cursor-pointer w-34 md:w-38 h-auto"
                    />
                </Link>
                <div className="flex items-center gap-5 text-gray-500">
                    <p>Hi! Admin</p>
                    <button 
                        onClick={logout} 
                        className='border rounded-full text-sm px-4 py-1 hover:bg-gray-100 transition'
                    >
                        Logout
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex flex-1">
                {/* Sidebar */}
                <aside className="md:w-64 w-16 border-r border-gray-300 flex-shrink-0">
                    <nav className="pt-4 flex flex-col h-full">
                        {sidebarLinks.map((item) => (
                            <NavLink 
                                to={item.path} 
                                key={item.name} 
                                end={item.path === "/seller"}
                                className={({isActive}) => `flex items-center py-3 px-4 gap-3 
                                    ${isActive 
                                        ? "border-r-4 md:border-r-[6px] bg-primary/10 border-primary text-primary" 
                                        : "hover:bg-gray-100/90 border-white"
                                    }`
                                }
                            >
                                <img 
                                    src={item.icon} 
                                    alt={item.name} 
                                    className='w-6 h-6 md:w-7 md:h-7'
                                />
                                <span className="md:block hidden">{item.name}</span>
                            </NavLink>
                        ))}
                    </nav>
                </aside>

                {/* Content Area */}
                <main className="flex-1 p-4 md:p-6 bg-gray-50">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default SellerLayout;