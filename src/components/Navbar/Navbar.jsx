import { useNavigate } from 'react-router-dom';
import './Navbar.css'

const Navbar = () => {
    const total = 25000;
    const token = false;
    const navigate = useNavigate()

    return (
        <nav>
            <div className='left-section'>
                <h5>Pizzería Mamma Mia!</h5>
                <div className='buttons'>
                    <button onClick={() => navigate("/")}>🍕Home</button>
                    {token ? (
                        <>
                            <button onClick={() => navigate("/profile")}>🔓Profile</button>
                            <button>🔒Logout</button>
                        </>
                    ) : (
                        <>
                            <button onClick={() => navigate("/login")}>🔐Login</button>
                            <button onClick={() => navigate("/register")}>🔐Register</button>
                        </>
                    )
                    }
                </div>
            </div>

            <button className='total-button' onClick={() => navigate("/cart")}>🛒Total ${total.toLocaleString("es-CL")}</button>
        </nav>
    )
}

export default Navbar