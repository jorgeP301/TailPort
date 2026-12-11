import { useState } from "react";

function CardDisplay({ cards }, cols) {
    const [flipped, setFlipped] = useState({});

    const handleflip = (cardId) => {
        setFlipped(prev => ({
            ...prev,
            [cardId]: !prev[cardId]
        }));
    }

    return (
        <div id="comp-box" className={`grid grid-cols-12 bg-card-display rounded-2xl min-w-[220px] w-full p-3 gap-2 justify-evenly`}>
            {cards.map((card) => (
                <div key={card.id} className="card md:col-span-6 col-span-12 perspective-midrange md:perspective-distant" onClick={() => handleflip(card.id)}>
                    <div className={`card-inner ${flipped[card.id] ? 'flipped' : ''} w-full h-[180px]`}>
                        <div className="card-front flex rounded-2xl bg-blue-600/50">
                            <div className="flex flex-1 p-2">
                                <span>{card.front}</span>
                            </div>
                        </div>
                        <div className="card-back flex rounded-2xl bg-fuchsia-900/50 justify-center ">
                            <img src={card.image} className="w-[75%] h-[90%] " />
                            {/* <img src={card.image} className="w-full h-full object-contain rounded-xl"></img> */}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default CardDisplay;