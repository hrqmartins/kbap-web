import { Outlet } from 'react-router-dom';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen bg-asian-waves bg-cover bg-fixed bg-center text-brand-dark flex flex-col">
      
      <main className="flex-grow w-full max-w-6xl mx-auto relative px-4 sm:px-6 py-6">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}