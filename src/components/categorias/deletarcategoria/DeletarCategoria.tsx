import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'
import { buscar, deletar } from '../../../services/Service'
import { ToastAlerta } from '../../../utils/ToastAlerta'

function DeletarCategoria() {
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)
    let navigate = useNavigate()
    const { id } = useParams<{ id: string }>()

    async function buscarPorId(id: string) {
        await buscar(`/categorias/${id}`, setCategoria)
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    function retornar() {
        navigate("/categorias")
    }

    async function deletarCategoria() {
        try {
            await deletar(`/categorias/${id}`)
            ToastAlerta('Fórmula botânica exinguida!🪴', 'sucesso')
        } catch (error) {
            ToastAlerta('Erro ao extinguir a fórmula botânica.', 'erro')
        }
        retornar()
    }

    return (
        <div className='container w-1/3 mx-auto text-amber-50 py-8'>
            <h1 className='text-4xl text-center my-4 font-bold text-red-500'>Deletar Categoria</h1>
            <p className='text-center font-semibold mb-4'>Você tem certeza de que deseja apagar a categoria a seguir?</p>
            <div className='border border-red-700 flex flex-col rounded-2xl overflow-hidden justify-between bg-stone-700'>
                <header className='py-2 px-6 bg-red-900 text-stone-100 font-bold text-2xl'>Categoria Botânica</header>
                <div className="p-4 text-3xl bg-stone-800 h-full">{categoria.descricao}</div>
                <div className="flex">
                    <button className='text-stone-100 bg-stone-500 hover:bg-stone-600 w-full py-2 font-bold' onClick={retornar}>Não</button>
                    <button className='w-full text-stone-100 bg-red-600 hover:bg-red-700 flex items-center justify-center font-bold' onClick={deletarCategoria}>Sim</button>
                </div>
            </div>
        </div>
    )
}

export default DeletarCategoria;