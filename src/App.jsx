import "./App.css";
import "./colors.css";
import { useState } from "react";

const PokemonImageContainer = ({ image }) => (
  <div className="image-container">
    <img src={image} alt="" />
  </div>
);

const PokemonTypes = ({ types }) =>
  types.map((type, idx) => (
    <div key={idx} className={`type-name ${type}`}>
      {type}
    </div>
  ));

const PokemonHeader = ({ name, types }) => (
  <div className="header">
    <h3 className="pokemon-name">{name}</h3>
    <div className="pokemon-types">
      <PokemonTypes types={types} />
    </div>
  </div>
);

const PokemonStats = ({ stats }) => {
  const Stats = stats.map((stat, id) => (
    <div key={id} className="stat">
      <div className="name">{stat.statName}</div>
      <div className="value">{stat.value}</div>
    </div>
  ));
  return <div className="stats">{Stats}</div>;
};

const PokemonCard = ({ image, name, types, stats }) => {
  return (
    <div className="card">
      <PokemonImageContainer image={image} />
      <PokemonHeader name={name} types={types} />
      <PokemonStats stats={stats} />
    </div>
  );
};

const filterPokemon = (pokemon, type, name) =>
  pokemon.filter(
    (p) =>
      (type === "all" && p.name.includes(name)) ||
      (p.types.includes(type) && p.name.includes(name)),
  );

const PokemonCards = ({ allPokemon, type, name }) => {
  const filteredPokemon = filterPokemon(allPokemon, type, name);

  if (filteredPokemon.length === 0) {
    return <h1>No Pokemon Found</h1>;
  }

  const Pokemon = filteredPokemon.map((p) => (
    <PokemonCard
      key={p.id}
      image={p.image}
      name={p.name}
      types={p.types}
      stats={p.stats}
    />
  ));

  return <section id="cards-container">{Pokemon}</section>;
};

const Type = ({ type, currentType, setType }) => {
  let className = "nav-button";
  if (type === currentType) {
    className = `nav-button ${type} active`;
  }

  return (
    <a
      onClick={(e) => {
        e.preventDefault();
        setType(e.target.textContent);
      }}
      className={className}
    >
      {type}
    </a>
  );
};

const Types = ({ types, currentType, setType }) => {
  const allPokemonType = types.map((type) => (
    <Type key={type} type={type} setType={setType} currentType={currentType} />
  ));
  return <div id="side-bar">{allPokemonType}</div>;
};

const App = ({ data }) => {
  const [currentType, setType] = useState("all");
  const [searchName, setSearchName] = useState("");
  return (
    <main>
      <nav>
        <Types types={data.types} currentType={currentType} setType={setType} />
      </nav>
      <div className="container">
        <div className={`search-bar ${currentType}`}>
          <input
            type="text"
            placeholder="Search Pokemon..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
        </div>
        <PokemonCards
          allPokemon={data.pokemon}
          type={currentType}
          name={searchName}
        />
      </div>
    </main>
  );
};

export default App;
