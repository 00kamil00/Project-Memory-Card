import { useState } from 'react'
import './styles/App.css'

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

    return (
        <h1>Project: Memory Card</h1>
    )
}

export default App
