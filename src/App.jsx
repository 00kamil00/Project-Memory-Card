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
    {
        name: 'card5',
        id: '5',
        isClicked: false
    },
    {
        name: 'card6',
        id: '6',
        isClicked: false
    },
    {
        name: 'card7',
        id: '7',
        isClicked: false
    },
    {
        name: 'card8',
        id: '8',
        isClicked: false
    },
    {
        name: 'card9',
        id: '9',
        isClicked: false
    },
    {
        name: 'card10',
        id: '10',
        isClicked: false
    },
    {
        name: 'card11',
        id: '11',
        isClicked: false
    },
    {
        name: 'card12',
        id: '12',
        isClicked: false
    },
])

const [score, setScore] = useState(0)
const [bestScore, setBestScore] = useState(0)

function handleCardClick(id) {
    const clickedCard = cards.find((card) => card.id === id)
    if (clickedCard.isClicked) {
        console.log('przegrana')
        if (score > bestScore) {
            setBestScore(score)
        }
        setScore(0)
        const resetCards = cards.map((card) => (
            {...card, isClicked: false}
        ))
        setCards(shuffleArray(resetCards))
    } else {
        console.log('grasz dalej')
        const updatedCards = cards.map((card) => {
            if (card.id === id) {
                return {...card, isClicked: true }
            } else {
                return card
            }
        })
        const newScore = score + 1
        setScore(newScore)
        if (newScore === cards.length) {
            setScore(0)
            const resetCards = cards.map((card) => (
                {...card, isClicked: false}
            ))
            setCards(shuffleArray(resetCards))
        } else {
            setCards(shuffleArray(updatedCards))
        }
        if (newScore > bestScore) {
            setBestScore(newScore)
        }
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
        <>
            <header>
                <h1>Memory Card</h1>
            </header>
            <Board cards={cards} cardClick={handleCardClick}/>
        </>
    )
}

export default App
