import CardDisplay from "../components/CardDisplay";
import reacty from "../assets/react.svg"
import unity from "../assets/330px-Unity_Technologies_logo.svg.png";

function MoreAbout() {

    const cards = [
        { id: 1, front: "f1", back: "b1", image: reacty},
        { id: 2, front: "f2", back: "b2", image: unity},
        { id: 3, front: "f3", back: "b3", image: reacty}
    ];

    return (
        <div className="p-4">
            <CardDisplay cards={cards} />
        </div>
    );

}

export default MoreAbout;