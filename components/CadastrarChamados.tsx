import { useState } from "react";
import axios from "axios";

export default function CadastrarChamados() {
	const [status, setStatus] = useState("Em aberto");
	const [descricao, setDescricao] = useState("");

	async function cadastrar(e: any) {
		e.preventDefault();
		await axios.post("/chamados", { status, descricao });
		setStatus("Em aberto");
		setDescricao("");
	}

	return (
		<form onSubmit={cadastrar}>
			<input
				value={status}
				onChange={(e) => setStatus(e.target.value)}
				required
			/>
			<textarea
				value={descricao}
				onChange={(e) => setDescricao(e.target.value)}
				required
			/>
			<button type="submit">Cadastrar chamado</button>
		</form>
	);
}