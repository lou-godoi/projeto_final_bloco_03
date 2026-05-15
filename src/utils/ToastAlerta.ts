import { toast } from "react-toastify";

export function ToastAlerta(mensagem: string, tipo: string) {
  const config = {
    position: "top-right" as const,
    autoClose: 2000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: false,
    draggable: false,
    theme: "colored" as const,
    progress: undefined,
  };

  switch (tipo) {
    case "sucesso":
      toast.success(mensagem, {
        ...config,
        style: {background: "#0c6e53",
          color: "#a9f1d5",
          border: "1px solid #032b20",},
      });
      break;

    case "erro":
      toast.error(mensagem, {
        ...config,
        style: { background: "#7e0c0c",
          color: "#FFD2D2",
          border: "1px solid #380505",},
      });
      break;

    case "info":
    default:
      toast.info(mensagem, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        theme: "dark",
        progress: undefined,
        style: {
          background: "#1e1b4b",
          color: "#b1cdee",
          border: "1px solid #070520",
        },
      });
      break;
  }
}
