import { useState, useEffect } from 'react';
import Loader from './components/Loader'; // Importando Loader
import './components/Loader.module.css'

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />; // Usando o componente aqui
  }

  return (
    <div className="main-content">
      <h1>Bem-vindo ao meu Site!</h1>
      <p>O conteúdo será atualizado em breve.</p>
    </div>
  );
}

export default App;