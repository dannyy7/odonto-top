import AgendaModel from "../models/agenda.model.js";

export const listarConsultas =
async (req, res) => {

  try {

    const consultas =
      await AgendaModel.listarConsultas();

    res.json(consultas);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      erro: error.message
    });

  }

};


export const excluirConsulta = async (req, res) => {
  try {
    const { id } = req.params;

    await AgendaModel.excluirConsulta(id);

    res.json({
      mensagem: "Consulta excluída com sucesso!"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      erro: error.message
    });
  }
};
