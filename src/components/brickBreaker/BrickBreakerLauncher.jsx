import './launcher.css';
import BrickBreaker from './components/BrickBreaker';
import { GAMES } from '/src/constants';
import { useState } from 'react';

export default function BrickBreakerLauncher() {
    const [isLaunched, setIsLaunched] = useState(false);
    const [pseudo, setPseudo] =  useState(localStorage.getItem('pseudo') ?? "");

    const launchGame = (e) => {
        e.preventDefault();

        if (!pseudo) return;

        incrementPartyCounter();
        setIsLaunched(true);
    };

    const stopGame = () => {
        setIsLaunched(false);
    }

    const pseudoHandler = (e) => {
        let str = e.target.value.trim()
        setPseudo(str)
    }

    const incrementPartyCounter = () => {
        try{
            const gameStats = JSON.parse(localStorage.getItem("gameStats")) ?? {};
            const birckbreakerKey = GAMES[5].nom;

            gameStats[birckbreakerKey] = (gameStats[birckbreakerKey] ?? 0) + 1;

            localStorage.setItem("gameStats", JSON.stringify(gameStats));
            
        }catch(e){
            console.log(e)
        }        
    }
    
    return (
        <div className="brickBreaker-launcher-container">
        {isLaunched 
            ?
            <BrickBreaker incrementPartyCounter={incrementPartyCounter} stopGame={stopGame} setIsLaunched={setIsLaunched} />
            :
            <form onSubmit={launchGame}>
                <p class='informations'>Les contrôles de la raquette se font avec les mouvements de la souris.</p>
                <label className="name-label" htmlFor="pseudo">Ton pseudo :
                    <input className='brickBreaker-name-input' onChange={pseudoHandler} name="pseudo" type="text" value={pseudo} placeholder="voyageur NCC-12">
                    </input>
                </label>
                {pseudo
                ?
                <button className='brickBreaker-play-button' type='submit'>Jouer</button>
                :
                null
                }
            </form>
        }
        </div>
    )
}
