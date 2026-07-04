import "./PokemonCard.css";

interface PokemonCardProps {
  id: number;
  name: string;
  image: string;
}

function PokemonCard({ id, name, image }: PokemonCardProps) {
  return (
    <div className="pokemon-card">
      <span className="pokemon-id">#{id}</span>

      <img src={image} alt={name} className="pokemon-image" />

      <h2 className="pokemon-name">{name}</h2>
    </div>
  );
}

export default PokemonCard;
