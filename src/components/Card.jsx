function Card({ id, name }) {
    return (
        <div>
            <h1>{name}</h1>
            <h3>{id}</h3>
        </div>
    )
}


export { Card }