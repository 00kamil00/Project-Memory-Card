function Card({ id, name, image, cardClick }) {
    return (
        <div className="card" onClick={() => cardClick(id)}>
            <div className="card-img-container">
                <img src={image} alt={name} />
            </div>
            <div className="card-info">
                <h1>{name}</h1>
            </div>
        </div>
    )
}


export { Card }