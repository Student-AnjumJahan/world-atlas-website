import React, { useEffect, useState, useTransition } from 'react'
import { CountryCard } from '../components/Layout/CountryCard';
import axios from 'axios';
import { Loader } from '../components/UI/Loader';
import SearchFilter from '../components/UI/SearchFilter';

const URL = "https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags"

export const Country = () => {

  const [countries, setCountries] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");



  const fetchCountryData = async () => {
    try {
      const response = await axios.get(URL);
      setCountries(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };




  useEffect(() => {

    fetchCountryData();

  }, [])

  if (loading) return <Loader />
  if (error) return <h1 style={{ color: 'red' }}>Error: {error}</h1>;


  const searchCountry = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
  }

  const filterRegion = (country) => {
    if (filter === "all") return country;
    return country.region === filter;
  }

  const filterCountries = countries.filter((country) => searchCountry(country) && filterRegion(country));

  return (
    <section className='country-section'>
      <SearchFilter search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        countries={countries}
        setCountries={setCountries}
      />
      <ul className='grid grid-four-cols'>
        {filterCountries.map((curCountry, index) => {
          return <CountryCard country={curCountry} key={index} />
        })}
      </ul>
    </section>
  )
}

