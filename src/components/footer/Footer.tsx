import { GithubLogoIcon, LinkedinLogoIcon } from '@phosphor-icons/react'
import { BehanceLogoIcon } from '@phosphor-icons/react/dist/ssr/BehanceLogo';

function Footer() {
  return (
    <div className="flex justify-center bg-stone-900 text-amber-500 border-t-2 border-amber-700 mt-auto">
      <div className="container flex flex-col items-center py-4">
        <p className='text-xl font-bold'>Botica Medieval | Arsenal de Cura &copy; 2026</p>
        <p className='text-lg'>Conecte-se com a Mestre Boticária:</p>
          <div className="flex justify-between gap-2 items-left lg:items-start text-left lg:text-left">
            <a
              href="https://www.linkedin.com/in/lorena-godoi-almeida"
              target="_blank"
            >
              <LinkedinLogoIcon size={38} weight="bold" />
            </a>

            <a href="https://github.com/lou-godoi" target="_blank">
              <GithubLogoIcon size={38} weight="bold" />
            </a>

            <a href="https://www.behance.com/lougodoi" target="_blank">
              <BehanceLogoIcon size={38} weight="bold" />
              </a>
        </div>
      </div>
    </div>
  )
}


export default Footer;