const SearchBar = ({ search, setSearch }) => {

    return (
        <>

            <input type="text" id="icon-search" placeholder="Search archieves"
                value={search} onChange={(e) => setSearch(e.target.value)} />

        </>
    )
}
export default SearchBar