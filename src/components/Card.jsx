function Card({ id, name, cardClick }) {
    return (
        <div className="card" onClick={() => cardClick(id)}>
            <div className="card-img-container"></div>
            <div className="card-info">
                <h1>{name}</h1>
            </div>
        </div>
    )
}


export { Card }