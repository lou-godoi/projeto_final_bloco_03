import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="bg-stone-800 flex justify-center min-h-[80vh]">
          <div className='container grid grid-cols-2 text-amber-50'>
            <div className="flex flex-col gap-4 items-center justify-center py-4">
              <h2 className='text-5xl font-bold'>O Arsenal da Saúde!</h2>
              <p className='text-xl'>Elixires, Ervas e Ataduras para suas aventuras.</p>
  
              <div className="flex justify-around gap-4">
                {/* O LINK ENVOLVENDO O BOTÃO PARA DIRECIONAR À LISTA */}
                <Link to="/categorias">
                  <button className='rounded bg-amber-700 text-stone-100 py-2 px-4 hover:bg-amber-800 transition-colors'>
                    Ver Poções
                  </button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center items-center">
              <img src="src/assets/apothecary.png" alt="Apotecário" className='w-2/3' />
            </div>
          </div>
        </div>
    );
}

export default Home;