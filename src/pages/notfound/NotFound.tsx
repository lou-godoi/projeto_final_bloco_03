import { Link } from 'react-router-dom';
import { Compass } from '@phosphor-icons/react';

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-stone-800 text-amber-50 px-4">
      <Compass size={120} className="text-amber-600 animate-bounce mb-6" />
      
      <h1 className="text-7xl font-extrabold text-amber-500 mb-2">404</h1>
      
      <h2 className="text-3xl font-bold mb-4 text-center">
        Você se perdeu nas névoas do Reino!
      </h2>
      
      <p className="text-center text-stone-400 max-w-md mb-8 text-lg">
        O pergaminho, poção ou grimório que você está procurando não foi encontrado em nossos arquivos reais. Certifique-se de que o mapa está correto.
      </p>
      
      {/* Link de retorno para a segurança da Home */}
      <Link to="/">
        <button className="rounded bg-amber-700 text-stone-100 py-3 px-6 font-bold hover:bg-amber-800 transition-all duration-300 shadow-lg hover:scale-105">
          Voltar para a Cidadela (Home)
        </button>
      </Link>
    </div>
  );
}

export default NotFound;