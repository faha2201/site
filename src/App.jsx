import React, { useState } from 'react';
import CountryList from './components/CountryList';
import CountryDetail from './components/CountryDetail';
import Navbar from './components/Navbar';

const countries = [
  { name: 'Казахстан', flag: 'https://flagcdn.com/kz.svg', capital: 'Астана', population: '19 000 000', region: 'Азия', currency: 'Тенге' },
  { name: 'Франция', flag: 'https://flagcdn.com/fr.svg', capital: 'Париж', population: '67 000 000', region: 'Европа', currency: 'Евро' },
  { name: 'Япония', flag: 'https://flagcdn.com/jp.svg', capital: 'Токио', population: '125 000 000', region: 'Азия', currency: 'Йена' },
  { name: 'Бразилия', flag: 'https://flagcdn.com/br.svg', capital: 'Бразилиа', population: '212 000 000', region: 'Южная Америка', currency: 'Бразильский реал' },
  { name: 'США', flag: 'https://flagcdn.com/us.svg', capital: 'Вашингтон', population: '331 000 000', region: 'Северная Америка', currency: 'Доллар США' },
  { name: 'Германия', flag: 'https://flagcdn.com/de.svg', capital: 'Берлин', population: '83 000 000', region: 'Европа', currency: 'Евро' },
  { name: 'Китай', flag: 'https://flagcdn.com/cn.svg', capital: 'Пекин', population: '1 400 000 000', region: 'Азия', currency: 'Юань' },
  { name: 'Италия', flag: 'https://flagcdn.com/it.svg', capital: 'Рим', population: '60 000 000', region: 'Европа', currency: 'Евро' },
  { name: 'Австралия', flag: 'https://flagcdn.com/au.svg', capital: 'Канберра', population: '25 000 000', region: 'Океания', currency: 'Австралийский доллар' },
  { name: 'Египет', flag: 'https://flagcdn.com/eg.svg', capital: 'Каир', population: '102 000 000', region: 'Африка', currency: 'Египетский фунт' },
];

function App() {
  const [selectedCountry, setSelectedCountry] = useState(null);

  return (
    <div>
      <Navbar />
      {!selectedCountry ? (
        <CountryList countries={countries} onSelect={setSelectedCountry} />
      ) : (
        <CountryDetail country={selectedCountry} onBack={() => setSelectedCountry(null)} />
      )}
    </div>
  );
}

export default App;
