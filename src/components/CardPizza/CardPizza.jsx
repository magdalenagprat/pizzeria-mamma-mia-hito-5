import './CardPizza.css'
import Card from 'react-bootstrap/Card'

const CardPizza = ({ name, price, ingredients, img }) => {
    return (
        <Card style={{ width: '26rem' }}>
            <Card.Img variant="top" src={img} />
            <Card.Body>
                <Card.Title>Pizza {name}</Card.Title>
                <hr />
                <Card.Text className='text-center'>
                    <p>Ingredientes🍕:</p>
                    <ul>
                        {ingredients.map((ingr) => <li key={ingr}>{ingr}</li>)}
                    </ul>
                    <hr />
                    <h3>Precio: ${price.toLocaleString("es-CL")}</h3>
                </Card.Text>
                <div className='card-buttons'>
                    <button className='ver-mas'>Ver Más👀</button>
                    <button className='añadir'>Añadir🛒</button>
                </div>
            </Card.Body>
        </Card>
    )
}

export default CardPizza