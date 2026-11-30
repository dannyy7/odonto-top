import styles from "./ModalConsulta.module.css";
import { useState } from "react";
import ModalEditarConsulta from "./ModalEditarConsulta";
import { supabase } from "../services/supabaseCliente";

export default function ModalConsulta({
    aberto,
    consulta,
    fechar,
    atualizarConsultas
}) {

    const [modalEditar, setModalEditar] = useState(false);

    if (!aberto || !consulta) return null;

    
    async function cancelarConsulta() {
        const confirmar = window.confirm(
            "Tem certeza que deseja excluir esta consulta do histórico?"
        );

        if (!confirmar) return;

        try {
            const resposta = await fetch(
                `http://localhost:3001/consultas/${consulta.idConsulta}`,
                {
                    method: "DELETE"
                }
            );

            const resultado = await resposta.json();

            if (!resposta.ok) {
                throw new Error(
                    resultado.erro || "Não foi possível excluir a consulta."
                );
            }


            await atualizarConsultas();
            fechar();

        } catch (error) {
            console.error("Erro ao excluir consulta:", error);
            alert(error.message);
        }
    }


    async function concluirConsulta() {

        const { data, error } = await supabase
            .from("consulta")
            .update({
                status: "Concluída"
            })
            .eq("idConsulta", consulta.idConsulta)
            .select();

        console.log("DATA:", data);
        console.log("ERROR:", error);

        if (error) {
            alert(error.message);
            return;
        }

        alert("Consulta concluída!");
        await atualizarConsultas();
        fechar();
    }

    return (
        <>
            <div className={styles.overlay}>

                <div className={styles.modal}>

                    <button
                        className={styles.botaoFechar}
                        onClick={fechar}
                    >
                        ×
                    </button>

                    <h2>
                        {new Date(consulta.dataHora).toLocaleDateString("pt-BR")}
                        {" - "}
                        {consulta.funcionario.pessoa.nomePessoa}
                        {" ("}
                        {consulta.paciente.pessoa.nomePessoa}
                        {")"}
                    </h2>

                    <label>Forma de pagamento</label>

                    <select
                        onClick={() => console.log("clicou")}
                        onChange={(e) => console.log(e.target.value)}
                    >
                        <option value=""></option>
                        <option value="Dinheiro">Dinheiro</option>
                        <option value="Pix">Pix</option>
                        <option value="Cartão">Cartão</option>
                    </select>

                    <button
                        className={styles.editar}
                        onClick={() => setModalEditar(true)}
                    >
                        Editar consulta
                    </button>

                    <div className={styles.botoes}>

                       <button
                            className={styles.cancelar}
                            onClick={cancelarConsulta}
                        >
                            Cancelar consulta
                        </button>

                        <button
                            className={styles.concluir}
                            onClick={concluirConsulta}
                        >
                            Marcar consulta como concluída
                        </button>

                    </div>

                </div>

            </div>

            <ModalEditarConsulta
                aberto={modalEditar}
                consulta={consulta}
                fechar={() => setModalEditar(false)}
                atualizarConsultas={atualizarConsultas}
            />
        </>
    );
}