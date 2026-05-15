import { Link } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'

interface CardCategoriaProps {
  categoria: Categoria
}

function CardCategorias({categoria}: CardCategoriaProps) {
  return (
    <div className='border border-amber-600 flex flex-col rounded-lg overflow-hidden justify-between bg-stone-700 text-amber-50'>
      <header className='py-2 px-6 bg-stone-900 font-bold text-2xl text-amber-500'>
        Categoria Botânica
      </header>
      <div className='p-8 text-3xl bg-stone-800 h-full'>
        {categoria.nome}
      </div>
      <div className="flex">
        <Link to={`/editarCategoria/${categoria.id}`} className='w-full text-stone-900 bg-amber-500 hover:bg-amber-600 flex items-center justify-center py-2 font-bold'>
          Editar
        </Link>
        <Link to={`/deletarCategoria/${categoria.id}`} className='text-stone-100 bg-red-800 hover:bg-red-900 w-full flex items-center justify-center font-bold'>
          Deletar
        </Link>
      </div>
    </div>
  )
}

export default CardCategorias;