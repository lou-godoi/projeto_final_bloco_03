import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Home from './components/home/Home';

function App() {
  return (
    <>
        <BrowserRouter>
          <Navbar />
          <div className='min-h-[80vh] bg-stone-800'>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              {/* Deixando as rotas preparadas para a etapa 3 */}
            </Routes>
          </div>
          <Footer />
        </BrowserRouter>
    </>
  );
}

export default App;