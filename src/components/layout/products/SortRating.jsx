const SortRating = ({ ratingOrder, setRatingOrder }) => {

  return (
    <>
      <div className="dropdown-filter flex items-center">
        SORT BY : <select value={ratingOrder}
          onChange={(e) => setRatingOrder(e.target.value)}>
          <option value="default">Review Range</option>
          <option value="low-high">Low to High</option>
          <option value="high-low">High to Low</option>
        </select>
      </div>

    </>
  );
};

export default SortRating