import { supabaseAdmin } from "../supabaseAdmin.js";

class TratamentoModel {

  static async listarPorPaciente(idPaciente) {
    const { data, error } = await supabaseAdmin
      .from("tratamento")
      .select(`
        *,
        procedimento:idProcedimentoTratamento (
          idProcedimento,
          nomeProcedimento
        )
      `)
      .eq("idPacienteTratamento", idPaciente);

    if (error) throw error;

    return data;
  }

  static async criar(tratamento) {
    const {
      idPacienteTratamento,
      userId,
      idProcedimentoTratamento,
      data,
      valor
    } = tratamento;

    // 1. Buscar a pessoa pelo userId
    const { data: pessoa, error: erroPessoa } = await supabaseAdmin
      .from("pessoa")
      .select("idPessoa")
      .eq("userId", userId)
      .maybeSingle();

    if (erroPessoa) throw erroPessoa;
    if (!pessoa) throw new Error("Nenhuma pessoa encontrada para este userId");

    // 2. Buscar o funcionário (opcional: pode não existir)
    const { data: funcionario, error: erroFuncionario } = await supabaseAdmin
      .from("funcionario")
      .select("idFuncionario")
      .eq("idPessoaFuncionario", pessoa.idPessoa)
      .maybeSingle();

    if (erroFuncionario) throw erroFuncionario;

    // 3. Criar o tratamento
    const { data: novoTratamento, error } = await supabaseAdmin
      .from("tratamento")
      .insert([
        {
          idPacienteTratamento,
          idProcedimentoTratamento,
          idFuncionarioTratamento: funcionario?.idFuncionario ?? null,
          data,
          valor
        }
      ])
      .select()
      .single();

    if (error) throw error;

    return novoTratamento;
  }

  static async editar(id, tratamento) {
    const { idProcedimentoTratamento, data, valor } = tratamento;

    const { data: atualizado, error } = await supabaseAdmin
      .from("tratamento")
      .update({ idProcedimentoTratamento, data, valor })
      .eq("idTratamento", id)
      .select()
      .maybeSingle();

    if (error) throw error;

    return atualizado;
  }

  static async excluir(id) {
    const { error } = await supabaseAdmin
      .from("tratamento")
      .delete()
      .eq("idTratamento", id);

    if (error) throw error;
  }
}

export default TratamentoModel;