import { useState, useEffect } from "react";
import superHerosData from "./SuperHerosComplet.json"; // JSON avec clé "superheros"

function App() {
  // Étape 1 : Affichage du texte et du nom
  const nom = "Toto";

  // Étape 2 : Gestion de l’état (useState)
  const [compteur, setCompteur] = useState(0);

  // Étape 3 : useEffect pour mettre à jour le titre
  useEffect(() => {
    document.title = `Compteur : ${compteur}`;
  }, [compteur]);

  // ✅ Étape 4 : Récupération du vrai tableau
  const superHeros = superHerosData.superheros;
  const totalHeros = superHeros.length;

  // Étape 5 : Recherche + affichage dynamique
  const [recherche, setRecherche] = useState("");
  const herosFiltres = superHeros.filter((hero) =>
    hero.name.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h1>Bonjour {nom}, je découvre React !</h1>

      <h2>Compteur : {compteur}</h2>
      <button onClick={() => setCompteur(compteur + 1)}>+</button>
      <button onClick={() => setCompteur(0)} style={{ marginLeft: "10px" }}>
        Réinitialiser
      </button>

      <p>Il y a {totalHeros} super-héros dans la base.</p>

      <input
        type="text"
        placeholder="Rechercher un héros..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        style={{ marginBottom: "10px", display: "block" }}
      />

      <ul>
        {herosFiltres.map((hero) => (
          <li key={hero.id}>{hero.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
