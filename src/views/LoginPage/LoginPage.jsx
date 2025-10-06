import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import './LoginPage.css'
import { useState } from 'react'

const LoginPage = () => {
    const [email, setEmail] = useState("")
    const [contraseña, setContraseña] = useState("")

    const validarDatos = (e) => {
        e.preventDefault()

        if (!email.trim() || !contraseña.trim()) {
            alert("Todos los campos son obligatorios")
            return
        }

        if (contraseña.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres")
            return
        }

        alert("Login exitoso")

        setEmail("")
        setContraseña("")
    }

    return (
        <Form className='login' onSubmit={validarDatos}>
            <h2>Login</h2>
            <Form.Group className='mb-3'>
                <Form.Label>Email</Form.Label>
                <Form.Control
                    type="email"
                    placeholder="Ingresa tu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Contraseña</Form.Label>
                <Form.Control
                    type="password"
                    placeholder="Ingresa tu contraseña"
                    value={contraseña}
                    onChange={(e) => setContraseña(e.target.value)}
                />
            </Form.Group>
            <Button variant="primary" type="submit">Enviar</Button>
        </Form>
    )
}

export default LoginPage