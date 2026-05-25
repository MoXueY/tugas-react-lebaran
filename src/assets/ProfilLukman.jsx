import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ProfilLukman from './pages/ProfilLukman';

export default function App() {
    return (
        <BrowserRouter>
            {/* Menu Navigasi Sederhana */}
            <nav className="p-4 bg-zinc-900 text-white flex gap-4 justify-center shadow-md">
                <Link to="/lukman-al-hakim" className="hover:text-blue-400 font-bold transition-colors">
                    Lihat Profil Lukman
                </Link>
            </nav>

            {/* Rute URL */}
            <Routes>
                <Route path="/lukman-al-hakim" element={<ProfilLukman />} />
                {/* Rute default (/) juga diarahkan ke profil agar langsung muncul */}
                <Route path="/" element={<ProfilLukman />} />
            </Routes>
        </BrowserRouter>
    );
}