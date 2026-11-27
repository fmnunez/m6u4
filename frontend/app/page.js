'use client';
import { useState } from 'react';
export default function ContactoPage() {
 const [formData, setFormData] = useState({
 nombre: '',
 email: '',
 telefono: '',
 mensaje: ''
 });
 const [status, setStatus] = useState('');
 const handleChange = (e) => {
 setFormData({ ...formData, [e.target.name]: e.target.value });
 };
 const handleSubmit = async (e) => {
 e.preventDefault();
 setStatus('Enviando...');
 try {
 const response = await fetch('http://localhost:3000/api/contacto', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify(formData)
 });
 const data = await response.json();
 if (!data.error) {
 setStatus('Mensaje enviado correctamente');
 setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
 } else {
 setStatus('Ocurrio un error al enviar');
 }
 } catch (err) {
 setStatus('Error de conexion con el servidor');
 }
 };
 return (
 <main>
 <h2>Formulario de Contacto - Actividad M6U4</h2>
 <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
 <label>Nombre:
 <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
 </label>
 <label>Email:
 <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
 </label>
 <label>Telefono:
 <input type="text" name="telefono" value={formData.telefono} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
 </label>
 <label>Mensaje:
 <textarea name="mensaje" value={formData.mensaje} onChange={handleChange} required style={{ width: '100%', padding: '8px', height: '100px' }} />
 </label>
 <button type="submit" style={{ padding: '10px', backgroundColor: '#0070f3', color: 'white', border: 'none', cursor: 'pointer' }}>
 Enviar Consulta
 </button>
 </form>
 {status && <p style={{ marginTop: '15px', fontWeight: 'bold' }}>{status}</p>}
 </main>
 );
}
