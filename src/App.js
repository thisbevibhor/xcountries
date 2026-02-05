import React, {useEffect, useState} from 'react'
import "./App.css"

function App() {
    const [countries, setCountries] = useState([]);

    useEffect(() => {
        fetch("https://xcountries-backend.labs.crio.do/all").then((res) => res.json()).then((data) => setCountries(data)).catch((err) => console.error("Error fetching data:", err));
    }, []);

    return(
        <div className="grid-container">
            {countries.map((country, index) => (
                <div key={index} className="grid-item">
                    <img src={country.flag} alt={country.name}/>
                    <h4>{country.name}</h4>
                </div>
            ))}
        </div>
    );
}
export default App;