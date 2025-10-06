import { pizzaCart } from '../../pizzas'
import { useState } from 'react'
import './Cart.css'

const Cart = () => {
    const [cart, setCart] = useState(pizzaCart)

    const disminuir = (id) => {
        const nuevoCart = cart.map((item) => {
            if (item.id === id) {
                return { ...item, count: item.count - 1 }
            }
            return item
        })
        setCart(nuevoCart)
    }

    const eliminar = (id) => {
        const cartFiltrado = cart.filter((item) => item.id !== id)
        setCart(cartFiltrado)
    }

    const aumentar = (id) => {
        const nuevoCart = cart.map((item) => {
            if (item.id === id) {
                return { ...item, count: item.count + 1 }
            }
            return item
        })
        setCart(nuevoCart)
    }

    const totalAPagar = cart.reduce((total, item) => {
        return total + item.price * item.count
    }, 0)

    return (
        <>
            <h3>Detalles del pedido:</h3>
            {cart.map((item) =>
                <li key={item.id}>
                    <img src={item.img} alt={item.name} className='item-img' />
                    <p>{item.name}</p>
                    <p>${item.price.toLocaleString("es-CL")}</p>
                    <button onClick={() => {
                        disminuir(item.id)
                        if (item.count === 1) { eliminar(item.id) }
                    }} className='boton-menos'>-</button>
                    <span>{item.count}</span>
                    <button onClick={() => aumentar(item.id)} className='boton-mas'>+</button>
                </li>
            )}
            <h2>Total: ${totalAPagar.toLocaleString("es-CL")} </h2>
            <button>Pagar</button>
        </>
    )
}

export default Cart