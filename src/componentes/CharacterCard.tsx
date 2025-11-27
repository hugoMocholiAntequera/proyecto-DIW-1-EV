// Interface para las props del componente
interface Character {
  id: number;
  name: string;
  film: string;
  side: 'light' | 'dark';
  description: string;
  image: string;
}

interface CharacterCardProps {
  character: Character;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

// REQUISITO: componente hijo que recibe props
function CharacterCard({ character, isFavorite, onToggleFavorite }: CharacterCardProps) {
  const { name, film, side, description, image } = character

  // Determinar clase CSS basado en el lado
  const sideClass = side === 'light' ? 'light-side' : 'dark-side'
  const sideIcon = side === 'light' ? '⭐' : '🌑'
  const sideText = side === 'light' ? 'Lado Luminoso' : 'Lado Oscuro'

  return (
    <div className={`character-card ${sideClass}`}>
      <div className="card-header">
        <img src={image} alt={name} className="character-image" />
        <button 
          className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
          onClick={onToggleFavorite}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      
      <div className="card-content">
        <h3 className="character-name">{name}</h3>
        <p className="character-film">🎬 {film}</p>
        <p className="character-side">
          {sideIcon} {sideText}
        </p>
        <p className="character-description">{description}</p>
      </div>
    </div>
  )
}

export default CharacterCard