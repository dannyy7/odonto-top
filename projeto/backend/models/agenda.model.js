import { supabaseAdmin } from "../supabaseAdmin.js";

class AgendaModel {

  static async listarConsultas() {

    const { data, error } = await supabaseAdmin
      .from("consulta")
      .select(`
        idConsulta,
        dataHora,
        tipo,
        status,

        paciente:idPacienteConsulta (
          idPaciente,
          pessoa:idPessoaPaciente (
            nomePessoa
          )
        ),

        funcionario:idFuncionarioConsulta (
          idFuncionario,
          pessoa:idPessoaFuncionario (
            nomePessoa
          )
        ),

        consultaProcedimento!consultaProcedimento_idConsulProc_fkey (
          idConsulProc,
          idProcConsul
        )
      `)
      .order("dataHora");

    if (error) {
      throw error;
    }

    return data;
  }


  static async excluirConsulta(id) {

    // Primeiro, exclui os procedimentos vinculados
    const { error: erroProcedimentos } = await supabaseAdmin
      .from("consultaProcedimento")
      .delete()
      .eq("idConsulProc", id);

    if (erroProcedimentos) {
      throw erroProcedimentos;
    }

    // Depois, exclui a consulta
    const { data, error } = await supabaseAdmin
      .from("consulta")
      .delete()
      .eq("idConsulta", id)
      .select();

    if (error) {
      throw error;
    }

    if (!data || data.length === 0) {
      throw new Error("Consulta não encontrada.");
    }

    return data[0];
  }


}

export default AgendaModel;