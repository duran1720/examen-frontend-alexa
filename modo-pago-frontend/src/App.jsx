import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [modos, setModos] = useState([]);
  const [form, setForm] = useState({ numero_pago: '', nombre: '', detalle: '' });

  const cargarModos = async () => {
    const res = await axios.get('http://localhost:3000/api/modo_pago');
    setModos(res.data);
  };

  const crearModo = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:3000/api/modo_pago', {
      numero_pago: parseInt(form.numero_pago),
      nombre: form.nombre,
      detalle: parseInt(form.detalle)
    });
    setForm({ numero_pago: '', nombre: '', detalle: '' });
    cargarModos();
  };

  const eliminarModo = async (id) => {
    await axios.delete(`http://localhost:3000/api/modo_pago/${id}`);
    cargarModos();
  };

  useEffect(() => {
    const fetchModos = async () => {
      await cargarModos();
    };
    fetchModos();
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Gestión de Modos de Pago</h1>

      <form onSubmit={crearModo} style={{ marginBottom: '1rem' }}>
        <input
          type="number"
          placeholder="Número de pago"
          value={form.numero_pago}
          onChange={(e) => setForm({ ...form, numero_pago: e.target.value })}
        />
        <input
          type="text"
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
        />
        <input
          type="number"
          placeholder="Detalle"
          value={form.detalle}
          onChange={(e) => setForm({ ...form, detalle: e.target.value })}
        />
        <button type="submit">Crear</button>
      </form>

      <ul>
        {modos.map((m) => (
          <li key={m.id}>
            #{m.numero_pago} - {m.nombre} ({m.detalle})
            <button onClick={() => eliminarModo(m.id)} style={{ marginLeft: '1rem' }}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
