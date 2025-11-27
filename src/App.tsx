import { useState } from 'react'
import './App.css'
import CharacterList from './componentes/CharacterList';
import SearchBar from './componentes/SearcBar'

// Interface para definir el tipo de Character
interface Character {
  id: number;
  name: string;
  film: string;
  side: 'light' | 'dark';
  description: string;
  image: string;
}

// Datos de ejemplo de personajes de Star Wars
const initialCharacters: Character[] = [
  {
    id: 1,
    name: "Luke Skywalker",
    film: "Una Nueva Esperanza",
    side: "light",
    description: "Joven granjero de Tatooine que descubre su destino como Jedi y ayuda a destruir la Estrella de la Muerte.",
    image: "https://mewmagazine.es/wp-content/uploads/2019/12/Luke-Skywalker-1024x576.jpg"
  },
  {
    id: 2,
    name: "Darth Vader",
    film: "Una Nueva Esperanza", 
    side: "dark",
    description: "Lord Sith y comandante del Imperio Galáctico, antes conocido como Anakin Skywalker.",
    image: "https://imagenes.elpais.com/resizer/v2/QZBTPUJNBXWG7R4CAQUE7AS2S4.jpg?auth=6ab56326a2fc31a91bef476283396257f96845ae2b03cf4203726431196da64c&width=1960&height=1103&smart=true"
  },
  {
    id: 3,
    name: "Leia Organa",
    film: "Una Nueva Esperanza",
    side: "light", 
    description: "Princesa de Alderaan y líder de la Alianza Rebelde, hermana gemela de Luke Skywalker.",
    image: "https://www.ecured.cu/images/f/f3/Leia.jpg"
  },
  {
    id: 4,
    name: "Han Solo",
    film: "Una Nueva Esperanza",
    side: "light",
    description: "Contrabandista y piloto del Halcón Milenario, se une a la Rebelión por amor a Leia.",
    image: "https://hips.hearstapps.com/hmg-prod/images/han-solo-shrug-1524608163.jpg?crop=0.853xw:1.00xh;0.149xw,0"
  },
  {
    id: 5,
    name: "Yoda",
    film: "El Imperio Contraataca",
    side: "light",
    description: "Maestro Jedi legendario de 900 años que entrena a Luke Skywalker en Dagobah.",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/6/6f/Yoda_Attack_of_the_Clones.png/250px-Yoda_Attack_of_the_Clones.png"
  },
  {
    id: 6,
    name: "Emperor Palpatine",
    film: "El Retorno del Jedi", 
    side: "dark",
    description: "Emperador Galáctico y Lord Sith oscuro, manipula eventos para gobernar la galaxia.",
    image: "https://lumiere-a.akamaihd.net/v1/images/palpatine-return-of-the-jedi-tal_d881391a.jpeg?region=336,0,864,864"
  },
  {
    id: 7,
    name: "Obi-Wan Kenobi",
    film: "Una Nueva Esperanza",
    side: "light",
    description: "Maestro Jedi que sobrevive a la Orden 66 y guía a Luke en sus primeros pasos.",
    image: "https://ca-times.brightspotcdn.com/dims4/default/10beaaa/2147483647/strip/true/crop/1263x720+0+0/resize/1200x684!/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2F57%2F32%2F9f488c2d4bc288bcfce63e749811%2Fobi-wan.JPG"
  },
  {
    id: 8,
    name: "Boba Fett",
    film: "El Imperio Contraataca",
    side: "dark", 
    description: "Cazarrecompensas misterioso y letal, hijo del cazarrecompensas Jango Fett.",
    image: "https://lumiere-a.akamaihd.net/v1/images/boba-fett-main_a8fade4d.jpeg?region=311%2C0%2C853%2C853"
  },
  {
    id: 9,
    name: "Darth Maul",
    film: "La Amenaza Fantasma",
    side: "dark", 
    description: "Aprendiz y sith misterioso y letal, aprendiz del emperador Palpatine.",
    image: "https://preview.redd.it/darth-maul-is-my-favorite-sith-lord-in-the-entire-star-wars-v0-jpezxwmg2t991.jpg?width=640&crop=smart&auto=webp&s=2f13375f1ded11867f9abc071443ef2b9072f20e"
  }
]

function App() {
  
  const [characters, setCharacters] = useState<Character[]>(initialCharacters)
  
  
  const [searchTerm, setSearchTerm] = useState<string>('')
  
  
  const [sideFilter, setSideFilter] = useState<string>('all')
  
  
  const [favorites, setFavorites] = useState<number[]>([])

  
  const filteredCharacters = characters.filter(character => {
    const matchesSearch = character.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         character.film.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSide = sideFilter === 'all' || character.side === sideFilter
    return matchesSearch && matchesSide
  })

  
  const toggleFavorite = (characterId: number) => {
    setFavorites(prev => {
      if (prev.includes(characterId)) {
        return prev.filter(id => id !== characterId)
      } else {
        return [...prev, characterId]
      }
    })
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>🌟 Star Wars Wiki</h1>
        <p>Explora el universo de personajes de Star Wars</p>
      </header>

      
      <SearchBar 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sideFilter={sideFilter}
        setSideFilter={setSideFilter}
      />

      <div className="stats">
        <p>Mostrando {filteredCharacters.length} de {characters.length} personajes</p>
        <p>❤️ Favoritos: {favorites.length}</p>
      </div>

      
      <CharacterList 
        characters={filteredCharacters}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  )
}

export default App