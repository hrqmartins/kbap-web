import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Inicio from './pages/Inicio';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* O Layout traz o cabeçalho, o rodapé e a barra de pedido do celular */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Inicio />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
