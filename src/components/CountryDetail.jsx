import React from 'react';

function CountryDetail({ country, onBack }) {
  return (
    <div className="detail-container">
      <button className="btn-back" onClick={onBack}>← Назад</button>
      <img src={country.flag} alt={country.name} className="flag-large" />
      <h2>{country.name}</h2>
      <p><strong>Столица:</strong> {country.capital}</p>
      <p><strong>Население:</strong> {country.population}</p>
      <p><strong>Регион:</strong> {country.region}</p>
      <p><strong>Валюта:</strong> {country.currency}</p>
    </div>
  );
}

export default CountryDetail;
