import { useState, useEffect } from 'react'
import './styles/App.css'
import { Board } from './components/Board'

function App() {
    const [cards, setCards] = useState([])

const [score, setScore] = useState(0)
const [bestScore, setBestScore] = useState(0)

useEffect(() => {
    async function fetchCards() {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=12')
        const data = await response.json()
        const cardsData = await Promise.all(data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url)
            const details = await res.json()
            return {
                id: details.id,
                name: details.name,
                image: details.sprites.front_default,
                isClicked: false
            }
        }))
        setCards(cardsData)
        console.log(cardsData)
    }
    fetchCards()
}, [])


function handleCardClick(id) {
    const clickedCard = cards.find((card) => card.id === id)
    if (clickedCard.isClicked) {
        if (score > bestScore) {
            setBestScore(score)
        }
        setScore(0)
        const resetCards = cards.map((card) => (
            {...card, isClicked: false}
        ))
        setCards(shuffleArray(resetCards))
    } else {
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
                <div className='score-board'>
                    <p>Score: {score}</p>
                    <p>Best score: {bestScore}</p>
                </div>
            </header>
            <Board cards={cards} cardClick={handleCardClick}/>
        </>
    )
}

export default App
