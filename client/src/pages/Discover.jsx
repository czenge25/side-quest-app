import { useSearchParams } from "react-router-dom"

function Discover() {
    const [searchParams] = useSearchParams();

    const query = searchParams.get("q") || "";
    return (
        <div>
            <h1>Discover</h1>

            {query && (
                <p>Search results for: {query}</p>
            )}
        </div>
    )
}

export default Discover;