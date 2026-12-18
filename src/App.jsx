import { useState } from 'react'
import './styles/App.css'
import { Board } from './components/Board'

function App() {
    const [cards, setCards] = useState([{
        name: 'card1',
        id: '1',
        isClicked: false
    },
    {
        name: 'card2',
        id: '2',
        isClicked: false
    },
    {
        name: 'card3',
        id: '3',
        isClicked: false
    },
    {
        name: 'card4',
        id: '4',
        isClicked: false
    },
])

function handleCardClick(id) {
    const clickedCard = cards.find((card) => card.id === id)
    if (clickedCard.isClicked) {
        console.log('przegrana')
    } else {
        console.log('grasz dalej')
        const updatedCards = cards.map((card) => {
            if (card.id === id) {
                return {...card, isClicked: true }
            } else {
                return card
            }
        })
        setCards(shuffleArray(updatedCards))
    }
}

function shuffleArray(array) {
    const newArray = [...array]
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        const temp = newArray[i]
        newArray[i] = newArray[j]
        newArray[j] = temp
    }
    return newArray
}

    return (
        <Board cards={cards} cardClick={handleCardClick}/>
    )
}

export default App
