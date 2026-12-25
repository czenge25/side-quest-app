import { useState } from "react"
import { useNavigate } from "react-router-dom"

function SearchBar() {
    const [searchQuery, setSearchQuery] = useState("");

    const navigate = useNavigate();

    function handleSearch(event) {
        event.preventDefault();

        const query = searchQuery.trim();

        if (!query) {
            return;
        }

        navigate(`/discover?q=${encodeURIComponent(query)}`);
    }

    return (
        <form onSubmit={handleSearch} role="search">
            <input
            type="search"
            placeholder="Search..."
            aria-label="Search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            />

            <button type="submit">
                Search
            </button>
        </form>
    )
}

export default SearchBar;