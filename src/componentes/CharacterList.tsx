import CharacterCard from "./CharacterCard";

// Interface para las props del componente
interface Character {
  id: number;
  name: string;
  film: string;
  side: 'light' | 'dark';
  description: string;
  image: string;
}

interface CharacterListProps {
  characters: Character[];
  favorites: number[];
  onToggleFavorite: (id: number) => void;
}

// REQUISITO: componente padre que recibe props
function CharacterList({ characters, favorites, onToggleFavorite }: CharacterListProps) {
  // Si no hay personajes que mostrar
  if (characters.length === 0) {
    return (
      <div className="no-results">
        <h3>¡Por los Sith! No encontramos personajes</h3>
        <p>Intenta con otros términos de búsqueda o cambia el filtro</p>
      </div>
    )
  }

  return (
    <div className="character-list">
      <h2>Personajes de Star Wars</h2>
      <div className="characters-grid">
        {/* REQUISITO: renderizar componentes hijos mediante props */}
        {characters.map(character => (
          <CharacterCard 
            key={character.id}
            character={character}
            isFavorite={favorites.includes(character.id)}
            onToggleFavorite={() => onToggleFavorite(character.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default CharacterList