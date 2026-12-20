import { Card } from './Card'

function Board({ cards, cardClick }) {
    return (
        <div className='card-board'>
            {cards.map((card) => (
                <Card key={card.id} id={card.id} name={card.name} cardClick={cardClick}/>
            ))}
        </div>
    )
}


export { Board }