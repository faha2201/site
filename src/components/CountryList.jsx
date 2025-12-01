import React from 'react';

function CountryList({ countries, onSelect }) {
  return (
    <div className="list-container">
      {countries.map((country, index) => (
        <div key={index} className="country-card" onClick={() => onSelect(country)}>
          <img src={country.flag} alt={country.name} className="flag" />
          <h3>{country.name}</h3>
        </div>
      ))}
    </div>
  );
}

export default CountryList;
