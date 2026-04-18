import "./App.css";
import "./colors.css";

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
    <div key={id} className="attribute">
      <div className="name">{stat.statName}</div>
      <div className="value">{stat.value}</div>
    </div>
  ));
  return <div className="attributes">{Stats}</div>;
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

const PokemonCards = ({ allPokemon }) => {
  const Pokemon = allPokemon.map((p) => (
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

function App({ data }) {
  return (
    <main className="container">
      <PokemonCards allPokemon={data}/>
    </main>
  );
}

export default App;
