import { GithubLogo, LinkedinLogo } from '@phosphor-icons/react'

function Footer() {
  return (
    <div className="flex justify-center bg-stone-900 text-amber-500 border-t-2 border-amber-700 mt-auto">
      <div className="container flex flex-col items-center py-4">
        <p className='text-xl font-bold'>Botica Medieval | Arsenal de Cura &copy; 2026</p>
        <p className='text-lg'>Conecte-se com a Mestre Boticária:</p>
        <div className='flex gap-2 mt-2'>
          <LinkedinLogo size={32} weight='bold' className='cursor-pointer hover:text-amber-300' />
          <GithubLogo size={32} weight='bold' className='cursor-pointer hover:text-amber-300' />
        </div>
      </div>
    </div>
  )
}

export default Footer;