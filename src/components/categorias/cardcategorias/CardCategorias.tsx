import { Link } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'

interface CardCategoriasProps {
  categoria: Categoria
}

function CardCategorias({ categoria }: CardCategoriasProps) {
  return (
    <div className='border border-amber-600 flex flex-col rounded-lg overflow-hidden justify-between bg-stone-700 text-amber-50 transition-all duration-300 hover:scale-[1.02] hover:border-amber-400 hover:shadow-xl'>
      
      {/* Conteúdo Interno do Card */}
      <div className="p-4 flex flex-col gap-2">
        <header className="text-xs font-semibold text-amber-500 uppercase tracking-wider">
          Categoria Botânica
        </header>
        
        {/* Nome da categoria */}
        <h3 className='text-2xl font-bold text-amber-50'>
          {categoria.nome}
        </h3>
        
        {/* Exibição da descrição */}
        <p className='text-sm text-stone-300 italic border-t border-stone-600 pt-2 min-h-[40px]'>
          {categoria.descricao}
        </p>
      </div>

      {/* Botões de ações */}
      <div className="flex w-full">
        <Link to={`/editarcategoria/${categoria.id}`} className="w-full">
          <button className='w-full text-stone-900 bg-amber-500 hover:bg-amber-600 py-2 font-bold transition-colors text-center'>
            Editar
          </button>
        </Link>
        
        <Link to={`/deletarcategoria/${categoria.id}`} className="w-full">
          <button className='w-full text-stone-100 bg-red-700 hover:bg-red-800 py-2 font-bold transition-colors text-center'>
            Deletar
          </button>
        </Link>
      </div>

    </div>
  )
}

export default CardCategorias