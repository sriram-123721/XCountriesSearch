import { useEffect, useState } from 'react'
import './App.css'

const COUNTRIES_API =
  'https://countries-search-data-prod-812920491762.asia-south1.run.app/countries'

function isCountryList(data) {
  return (
    Array.isArray(data) &&
    data.every(
      (country) =>
        typeof country.common === 'string' &&
        typeof country.png === 'string',
    )
  )
}

function App() {
  const [countries, setCountries] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadCountries() {
      try {
        const response = await fetch(COUNTRIES_API)
        if (!response.ok) {
          throw new Error(`Countries request failed with status ${response.status}`)
        }

        const data = await response.json()
        if (!isCountryList(data)) {
          throw new Error('Countries response has an invalid format')
        }

        setCountries(data)
      } catch (requestError) {
        console.error('Unable to load countries:', requestError)
        setError('Unable to load countries. Please try again later.')
      } finally {
        setIsLoading(false)
      }
    }

    loadCountries()
  }, [])

  const normalizedSearchTerm = searchTerm.trim().toLowerCase()
  const filteredCountries = countries.filter((country) =>
    country.common.toLowerCase().includes(normalizedSearchTerm),
  )

  return (
    <main className="app">
      <header className="searchHeader">
        <input
          aria-label="Search countries"
          type="text"
          placeholder="Search for countries..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </header>

      <section className="countriesSection" aria-label="Countries">
        {isLoading && <p className="statusMessage">Loading countries...</p>}
        {!isLoading && error && (
          <p className="statusMessage" role="alert">
            {error}
          </p>
        )}
        {!isLoading && !error && filteredCountries.length === 0 && (
          <p className="statusMessage">No countries found.</p>
        )}
        <div className="countriesGrid">
          {filteredCountries.map((country) => (
            <article className="countryCard" key={country.common}>
              <img src={country.png} alt={`${country.common} flag`} />
              <h2>{country.common}</h2>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
