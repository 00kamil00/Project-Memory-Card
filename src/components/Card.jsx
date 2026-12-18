function Card({ id, name, cardClick }) {
    return (
        <div onClick={() => cardClick(id)}>
            <h1>{name}</h1>
            <h3>{id}</h3>
        </div>
    )
}


export { Card }