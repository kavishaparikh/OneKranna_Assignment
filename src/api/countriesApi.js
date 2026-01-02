import React from "react";

export async function countriesApi() {
  const countryData = await fetch("https://api.first.org/data/v1/countries");

  if (!countryData.ok) {
    throw new Error("Failed to fetch the data");
  }

  const data = await countryData.json();

  return data;
}
