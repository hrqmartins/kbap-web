import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Menu from './pages/Menu';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* O Layout engloba todas as rotas e carrega o Fundo e o Footer */}
        <Route path="/" element={<Layout />}>
          {/* A rota index renderiza a página Menu dentro do <Outlet /> do Layout */}
          <Route index element={<Menu />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}