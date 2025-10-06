import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import './RegisterPage.css'
import { useState } from 'react'

const RegisterPage = () => {
    const [email, setEmail] = useState("")
    const [contraseña, setContraseña] = useState("")
    const [confirmarContraseña, setConfirmarContraseña] = useState("")

    const validarDatos = (e) => {
        e.preventDefault()

        if (!email.trim() || !contraseña.trim() || !confirmarContraseña.trim()) {
            alert("Todos los campos son obligatorios")
            return
        }

        if (contraseña.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres")
            return
        }

        if (contraseña !== confirmarContraseña) {
            alert("Las contraseñas no coinciden")
            return
        }

        alert("Registro exitoso")
        
        setEmail("")
        setContraseña("")
        setConfirmarContraseña("")
    }

    return (
        <Form className='register' onSubmit={validarDatos}>
            <h2>Register</h2>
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
            <Form.Group className='mb-3'>
                <Form.Label>Confirmar contraseña</Form.Label>
                <Form.Control
                    type="password"
                    placeholder="Confirma tu contraseña"
                    value={confirmarContraseña}
                    onChange={(e) => setConfirmarContraseña(e.target.value)}
                />
            </Form.Group>
            <Button variant="primary" type="submit">Enviar</Button>
        </Form>
    )
}

export default RegisterPage