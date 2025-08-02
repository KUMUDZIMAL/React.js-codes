import { useState } from "react";

export default function Joker() {
    const [joke, setJoke] = useState(null);
    const [jokeFetched, setJokeFetched] = useState(false); // State to track if a joke has been fetched
    const [loading, setLoading] = useState(false); // State to track loading
    const [error, setError] = useState(""); // State to track error messages
    const URL = 'https://official-joke-api.appspot.com/random_joke';
    
    const getRandomJoke = async () => {
        setLoading(true); // Set loading to true when the fetch starts
        setError(""); // Clear any previous errors
        try {
            let response = await fetch(URL);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            let data = await response.json();
            setJoke(data);
            setJokeFetched(true); // Update state to indicate a joke has been fetched
        } catch (error) {
            console.error("Failed to fetch joke:", error);
            setError("Failed to load joke. Please try again later.");
        } finally {
            setLoading(false); // Set loading to false when the fetch completes
        }
    };

    return (
        <>
            <h3>Click the button to get a joke</h3>
            <button onClick={getRandomJoke} disabled={loading}>
                {loading ? "Loading..." : "Get a joke"}
            </button>
            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
            {jokeFetched && !loading && !error && (
                joke ? (
                    <div>
                        <h3>{joke.setup}</h3>
                        <h4>{joke.punchline}</h4>
                    </div>
                ) : (
                    <h3>Failed to load joke</h3>
                )
            )}
        </>
    );
}
