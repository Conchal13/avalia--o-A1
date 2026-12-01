import { useEffect, useState } from "react";
import axios from "axios";
import { Chamado } from "../models/chamado";

export default function ChamadoResolvido() {
  const [chamados, setChamados] = useState<Chamado[]>([]);
  

  useEffect(() => {
    axios
      .get<Chamado[]>("/chamados/resolvidos")
      .then((resposta) => setChamados(resposta.data))
      .catch((erro) => console.error("Erro ao listar chamados resolvidos:", erro))
      
  }, []);
}
