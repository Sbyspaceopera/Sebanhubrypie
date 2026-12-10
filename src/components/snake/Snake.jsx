import { useEffect, useRef, useState } from "react";
import "./Snake.css";

const TAILLE_GRILLE = 20;
const TAILLE_CASE = 24;
const VITESSE = 150;

const COULEUR_FOND = "#000000";
const COULEUR_SERPENT = "#22C55E";
const COULEUR_POMME = "#EF4444";

const HAUT = { x: 0, y: -1 };
const BAS = { x: 0, y: 1 };
const GAUCHE = { x: -1, y: 0 };
const DROITE = { x: 1, y: 0 };

const SERPENT_DEPART = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];

function nouvellePomme(serpent) {
  while (true) {
    const pomme = {
      x: Math.floor(Math.random() * TAILLE_GRILLE),
      y: Math.floor(Math.random() * TAILLE_GRILLE),
    };
    const surLeSerpent = serpent.some((c) => c.x === pomme.x && c.y === pomme.y);
    if (!surLeSerpent) return pomme;
  }
}

export default function Snake({ onGameOver }) {
  const [serpent, setSerpent] = useState(SERPENT_DEPART);
  const [pomme, setPomme] = useState(() => nouvellePomme(SERPENT_DEPART));
  const [score, setScore] = useState(0);
  const [perdu, setPerdu] = useState(false);
  const [demarre, setDemarre] = useState(false);

  const direction = useRef(DROITE);
  const dernierMouvement = useRef(DROITE);

  const canvasRef = useRef(null);

  useEffect(() => {
    function surTouche(e) {
      const touches = {
        ArrowUp: HAUT,
        ArrowDown: BAS,
        ArrowLeft: GAUCHE,
        ArrowRight: DROITE,
      };
      const nouvelle = touches[e.key];
      if (!nouvelle) return;

      e.preventDefault();

      const demiTour =
        nouvelle.x === -dernierMouvement.current.x &&
        nouvelle.y === -dernierMouvement.current.y;
      if (!demiTour) direction.current = nouvelle;
      setDemarre(true);
    }

    window.addEventListener("keydown", surTouche);
    return () => window.removeEventListener("keydown", surTouche);
  }, []);

  function avancer() {
    dernierMouvement.current = direction.current;

    const tete = serpent[0];
    const nouvelleTete = {
      x: tete.x + direction.current.x,
      y: tete.y + direction.current.y,
    };

    const toucheMur =
      nouvelleTete.x < 0 ||
      nouvelleTete.y < 0 ||
      nouvelleTete.x >= TAILLE_GRILLE ||
      nouvelleTete.y >= TAILLE_GRILLE;

    const toucheCorps = serpent.some(
      (c) => c.x === nouvelleTete.x && c.y === nouvelleTete.y
    );

    if (toucheMur || toucheCorps) {
      setPerdu(true);
      if (onGameOver) onGameOver(score);
      return;
    }

    const nouveauSerpent = [nouvelleTete, ...serpent];

    if (nouvelleTete.x === pomme.x && nouvelleTete.y === pomme.y) {
      setScore(score + 1);
      setPomme(nouvellePomme(nouveauSerpent));
    } else {
      nouveauSerpent.pop();
    }

    setSerpent(nouveauSerpent);
  }

  useEffect(() => {
    if (perdu || !demarre) return;

    const minuteur = setTimeout(avancer, VITESSE);
    return () => clearTimeout(minuteur);
  }, [serpent, perdu, demarre, avancer]);

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    ctx.fillStyle = COULEUR_FOND;
    ctx.fillRect(0, 0, TAILLE_GRILLE * TAILLE_CASE, TAILLE_GRILLE * TAILLE_CASE);

    ctx.fillStyle = COULEUR_POMME;
    ctx.fillRect(pomme.x * TAILLE_CASE, pomme.y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);

    ctx.fillStyle = COULEUR_SERPENT;
    serpent.forEach((c) => {
      ctx.fillRect(c.x * TAILLE_CASE, c.y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
    });
  }, [serpent, pomme]);

  function recommencer() {
    direction.current = DROITE;
    dernierMouvement.current = DROITE;
    setSerpent(SERPENT_DEPART);
    setPomme(nouvellePomme(SERPENT_DEPART));
    setScore(0);
    setPerdu(false);
    setDemarre(false);
  }

  return (
    <div className="snake">
      <p className="snake-score">Score : {score}</p>

      <div className="snake-zone">
        <canvas
          ref={canvasRef}
          width={TAILLE_GRILLE * TAILLE_CASE}
          height={TAILLE_GRILLE * TAILLE_CASE}
        />

        {perdu && (
          <div className="snake-perdu">
            <p>Perdu ! Score : {score}</p>
            <button onClick={recommencer}>Rejouer</button>
          </div>
        )}
      </div>

      <p className="snake-aide">
        {demarre ? "Utilise les flèches du clavier" : "Appuie sur une flèche pour commencer"}
      </p>
    </div>
  );
}
