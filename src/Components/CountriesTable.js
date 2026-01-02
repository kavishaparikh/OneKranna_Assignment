import React, { useEffect, useState } from "react";
import { countriesApi } from "../api/countriesApi";

export default function CountriesTable() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  useEffect(() => {
    countriesApi()
      .then((res) => {
        const formattedData = Object.entries(res.data).map(
          ([code, details]) => ({
            code,
            name: details.country,
            region: details.region,
          })
        );
        setCountries(formattedData);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        setError(error.message);
      });
  });

  if (loading) {
    return <p>Loading....</p>;
  }
  if (error) {
    return <p>Error... {error}</p>;
  }

  return (
    <>
      <table border="1">
        <thead>
          <tr>
            <th>Country Code</th>
            <th>Country Name</th>
            <th>Region</th>
          </tr>
        </thead>
        <tbody>
          {console.log(countries, "render")}
          {countries.map((country) => (
            <tr key={country.code}>
              <td>{country.code}</td>
              <td>{country.name}</td>
              <td>{country.region}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
