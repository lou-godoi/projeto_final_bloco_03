import { useEffect, useState } from 'react';
import { ClipLoader } from 'react-spinners';
import CardCategorias from '../cardcategorias/CardCategorias';
import type Categoria from '../../../models/Categoria';
import { buscar } from '../../../services/Service';

function ListaCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [busca, setBusca] = useState<string>(''); // Novo estado para a busca

  async function buscarCategorias() {
    try {
      await buscar('/categorias', setCategorias);
    } catch (error: any) {
      console.log(error);
    }
  }

  useEffect(() => {
    buscarCategorias();
  }, [categorias.length]);

  // Filtra as categorias com base no que foi digitado
  const categoriasFiltradas = categorias.filter((categoria) =>
    categoria.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <>
      {categorias.length === 0 && (
        <div className="flex justify-center items-center h-[50vh]">
          <ClipLoader color="#d97706" size={80} />
        </div>
      )}
      
      <div className="flex justify-center w-full py-4 flex-col items-center">
        {/* INPUT DE BUSCA ESTILIZADO */}
        <div className="w-1/2 my-4">
          <input
            type="text"
            placeholder="🔍 Consultar tomos e registros de categorias..."
            className="w-full p-2 border-2 border-amber-700 bg-stone-700 text-amber-50 rounded"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <div className="container flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoriasFiltradas.map((categoria) => (
              <CardCategorias key={categoria.id} categoria={categoria} />
            ))}
          </div>
          
          {categoriasFiltradas.length === 0 && categorias.length > 0 && (
            <p className="text-center text-amber-600 mt-8 font-semibold">
              Nenhum registro encontrado nos arquivos do Reino.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default ListaCategorias;