import { Card } from './Card'

function Board({ cards }) {
    return (
        <div>
            {cards.map((card) => (
                <Card key={card.id} id={card.id} name={card.name}/>
            ))}
        </div>
    )
}


export { Board }