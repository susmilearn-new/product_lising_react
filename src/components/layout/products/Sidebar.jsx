const Sidebar = ({ products, setSelectedCategory, setShowSidebar }) => {

    const categories = ['All', ...new Set(products.map(product => product.category))]

    return (
        <>
            <div className="sidebar flex flex-col items-start gap-3">

                {categories.map((category, index) => (
                    <button key={index} onClick={() => { setSelectedCategory(category); setShowSidebar(false); }}>{category}</button>
                ))}

            </div>
        </>
    )
}
export default Sidebar