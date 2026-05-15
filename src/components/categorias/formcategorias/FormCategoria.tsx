import { type ChangeEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { atualizar, buscar, cadastrar } from "../../../services/Service";
import { toast } from "react-toastify";

function FormCategoria() {
  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
  let navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    await buscar(`/categorias/${id}`, setCategoria);
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value,
    });
  }

  async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();

    if (id !== undefined) {
      try {
        await atualizar(`/categorias`, categoria, setCategoria);
        toast.success("📜 Fórmula botânica reescrita com sucesso!");
        retornar();
      } catch (error: any) {
        toast.error("🔮 As energias falharam. Erro ao atualizar a categoria.");
      }
    } else {
      try {
        await cadastrar(`/categorias`, categoria, setCategoria);
        toast.success("📜 Nova fórmula botânica pergaminhada com sucesso!");
        retornar();
      } catch (error) {
        toast.error("🔮 As energias falharam. Erro ao cadastrar a categoria.");
      }
    }
  }

  function retornar() {
    navigate("/categorias");
  }

  return (
    <div className="container flex flex-col items-center justify-center mx-auto text-amber-50">
      <h1 className="text-4xl text-center my-8 text-amber-500 font-bold">
        {id === undefined ? "Cadastre uma nova categoria" : "Editar Categoria"}
      </h1>

      <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>
        {/* INPUT NOME / TIPO */}
        <div className="flex flex-col gap-2">
          <label htmlFor="nome">Nome da Categoria</label>
          <input
            type="text"
            placeholder="Ex: Ervas Auxiliares"
            name="nome"
            className="border-2 border-amber-700 bg-stone-700 rounded p-2 text-amber-50"
            value={categoria.nome || ""}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
            required
          />
        </div>

        {/* INPUT DESCRIÇÃO */}
        <div className="flex flex-col gap-2">
          <label htmlFor="descricao">Descrição da Categoria</label>
          <input
            type="text"
            placeholder="Ex: Plantas e raízes com propriedades curativas leves."
            name="descricao"
            className="border-2 border-amber-700 bg-stone-700 rounded p-2 text-amber-50"
            value={categoria.descricao || ""}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
            required
          />
        </div>

        <button
          className="rounded text-stone-900 bg-amber-500 hover:bg-amber-600 w-1/2 py-2 mx-auto block font-bold mt-4"
          type="submit"
        >
          {id === undefined ? "Cadastrar" : "Editar"}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;
