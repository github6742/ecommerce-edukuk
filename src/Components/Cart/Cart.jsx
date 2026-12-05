import { useCart } from "../CartContext/CartContext"
import './Cart.css'


const Cart = () => {
    const {carrito} = useCart();
    console.log( carrito)
  return (
    <div className="cart-container">
        <h2>TU <span>CARRITO</span></h2>
        {carrito.length === 0 ? (
            <p>Tu carrito esta vacio</p>
            ) : (
                <>
                <div className="cart-header">
                    <p>Producto</p>
                    <p>Precio</p>
                    <p>Cantidad</p>
                    <p>Total</p>
                    <p>Accion</p>
                </div>
                <ul className="cart-items">
                    {
                        
                        carrito.map((producto) => {
                            return (
                                <li className="cart-item" key={producto.id}>
                                    <div className="product-info">
                                        <img src={producto.imagen || "https://via.placeholder.com/150"} className="product-images"/>
                                        <span>{producto.nombre}</span>
                                    </div>
                                    <p>${producto.precio.toFixed(2)}</p>
                                    <div className="quantity-controls">
                                        <button className="quantity-btn">
                                            -
                                        </button>
                                        <input type="number" 
                                        className="quantity-input"
                                        readOnly
                                        value={producto.cantidad} />
                                        <button className="quantity-btn">
                                            +
                                        </button>
                                    </div>
                                    <p>$0</p>
                                    <button className="delete-btn">
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </li>
                            )
                        })
                    }
                </ul>
                </>
            )}
    </div>
  )
}

export default Cart