const SortPrice = ({ sortOrder, setSortOrder }) => {

  return (
    <>
      <div className="dropdown-filter flex items-center">
        SORT BY : <select value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}>
          <option value="default">Price Range</option>
          <option value="low-high">Low to High</option>
          <option value="high-low">High to Low</option>
        </select>
      </div>

    </>
  );
};

export default SortPrice