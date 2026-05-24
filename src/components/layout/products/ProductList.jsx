import { useState } from "react"
import ProductCards from "./ProductCards"
import SearchBar from "./SearchBar"
import Sidebar from "./Sidebar"
import SortPrice from "./SortPrice"
import SortRating from "./SortRating"

const ProductList = () => {

    // product list
    const products = [
        {
            id: 1,
            name: "The Great Gatsby",
            price: 350,
            category: "Classic Literature",
            rating: 4.7,
            image:
                "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
        },
        {
            id: 2,
            name: "To Kill a Mockingbird",
            price: 420,
            category: "Fiction",
            rating: 4.8,
            image:
                "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
        },
        {
            id: 3,
            name: "1984",
            price: 390,
            category: "Romance",
            rating: 4.6,
            image:
                "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400",
        },
        {
            id: 4,
            name: "The Hobbit",
            price: 500,
            category: "Fantasy",
            rating: 4.9,
            image:
                "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400",
        },
        {
            id: 5,
            name: "Pride and Prejudice",
            price: 300,
            category: "Romance",
            rating: 4.5,
            image:
                "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400",
        },
        {
            id: 6,
            name: "The Catcher in the Rye",
            price: 280,
            category: "Classic Literature",
            rating: 4.2,
            image:
                "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400",
        },
        {
            id: 7,
            name: "Harry Potter",
            price: 650,
            category: "Fantasy",
            rating: 4.9,
            image:
                "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400",
        },
        {
            id: 8,
            name: "The Alchemist",
            price: 340,
            category: "Classic Literature",
            rating: 4.4,
            image:
                "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
        },
        {
            id: 9,
            name: "Atomic Habits",
            price: 720,
            category: "Fiction",
            rating: 4.8,
            image:
                "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400",
        },

    ];
    const [showSidebar, setShowSidebar] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [sortOrder, setSortOrder] = useState("default");
    const [ratingOrder, setRatingOrder] = useState("default");

    const displayProducts = [...products]

        .filter((product) => {
            return (
                selectedCategory === 'All' ||
                product.category === selectedCategory
            );
        })

        .filter((product) => {
            return product.name
                .toLowerCase().includes(search.toLowerCase());

        })

        .sort((a, b) => {

            if (sortOrder === "low-high") {
                return a.price - b.price;
            }

            if (sortOrder === "high-low") {
                return b.price - a.price;
            }

            return 0;
        })

        .sort((x, y) => {

            if (ratingOrder === "low-high") {
                return x.rating - y.rating;
            }

            if (ratingOrder === "high-low") {
                return y.rating - x.rating;
            }

            return 0;
        });

    return (
        <>
            <div className="main-container container flex gap-4">
                {showSidebar && (
                    <div className='sidebar-section'>
                        <aside className="shrink-0">
                            <Sidebar
                                products={products}
                                setSelectedCategory={setSelectedCategory}
                                setShowSidebar={setShowSidebar}
                            />
                        </aside>
                    </div>
                )}

                <div className='product-section flex-1'>
                    <div className="list-top-section flex gap-3 justify-between">
                        <div className="flex items-center gap-3">
                            <button onClick={() => setShowSidebar(!showSidebar)} className="flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" width="10" height="10"><path d="M24,2v2H0V2H24ZM8,22h8v-2H8v2ZM4,13H20v-2H4v2Z" /></svg>
                                CATEGORY FILTERS</button>

                            <SearchBar
                                search={search}
                                setSearch={setSearch}
                            />
                        </div>
                        <div className="flex items-center gap-3">
                            <SortPrice
                                sortOrder={sortOrder}
                                setSortOrder={setSortOrder}
                            />

                            <SortRating
                                SortRating={SortRating}
                                setRatingOrder={setRatingOrder}
                            />
                        </div>

                    </div>
                    <main className="flex-1">
                        <ProductCards products={displayProducts} />
                    </main>
                </div>
            </div>
        </>
    )
}
export default ProductList