import { Link } from 'react-router-dom';
import { Potion } from '@phosphor-icons/react';

function Navbar() {
  return (
    <div className='w-full bg-stone-900 text-amber-500 flex justify-center py-4 border-b-2 border-amber-700 shadow-md'>
      <div className="container flex justify-between text-lg">
        <Link to='/home' className='text-2xl font-bold uppercase flex items-center gap-2'>
          <Potion size={32} weight="fill" /> Botica Medieval
        </Link>

        <div className='flex gap-4 items-center'>
          <Link to='/home' className='hover:underline'>Reino (Home)</Link>
          <Link to='/categorias' className='hover:underline'>Catálogo de Poções</Link>
          <Link to='/cadastrarCategoria' className='hover:underline'>Nova Poção</Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar;