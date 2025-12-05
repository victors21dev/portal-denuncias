import { useParams, NavLink } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { DefaultStatus } from "../../components/card/defaultStatus";
import "./style.css";

export default function Detail() {
  const { id } = useParams();
  const [database, setDatabase] = useState([]);

  const [activeSection, setActiveSection] = useState(1);
  const handleSection = (num) => {
    setActiveSection(num);
  };
  const activeButton = (num) => {
    const baseClasses =
      "flex-1 py-1 px-2 rounded-md transition-colors duration-200 text-sm";
    const activeClasses = "bg-[#4CADC1] text-black font-bold";
    const inactiveClasses = "bg-[#111617] text-white hover:bg-[#20292c]";

    return `${baseClasses} ${
      activeSection === num ? activeClasses : inactiveClasses
    }`;
  };

  useEffect(() => {
    const buscarDados = async () => {
      try {
        const resposta = await fetch("http://127.0.0.1:8000/api/reports/");
        if (!resposta.ok) {
          throw new Error(`Erro HTTP! Status: ${resposta.status}`);
        }
        const dadosBuscados = await resposta.json();
        setDatabase(dadosBuscados);
      } catch (e) {
        console.error("Erro ao buscar dados:", e);
      }
    };

    buscarDados();
  }, []);

  const relatoriosPorCnpj = useMemo(() => {
    if (!Array.isArray(database) || database.length === 0) {
      return {};
    }
    return database.reduce((acumulador, relatorioAtual) => {
      const cnpj = relatorioAtual.cnpj_enterprise || "CNPJ_DESCONHECIDO";

      if (!acumulador[cnpj]) {
        acumulador[cnpj] = [];
      }
      acumulador[cnpj].push(relatorioAtual);
      return acumulador;
    }, {});
  }, [database]);
  const filterDabataseId = useMemo(() => {
    return relatoriosPorCnpj[id] || [];
  }, [relatoriosPorCnpj, id]);

  const databaseAnswered = useMemo(() => {
    return filterDabataseId.filter(
      (relatorio) => relatorio.type_report_actual === "answered"
    );
  }, [filterDabataseId]);

  const databasePending = useMemo(() => {
    return filterDabataseId.filter(
      (relatorio) => relatorio.type_report_actual === "pending"
    );
  }, [filterDabataseId]);

  const dadosParaExibir = useMemo(() => {
    switch (activeSection) {
      case 2:
        return databaseAnswered;
      case 3:
        return databasePending;
      case 1:
      default:
        return filterDabataseId;
    }
  }, [activeSection, filterDabataseId, databaseAnswered, databasePending]);

  const totais = useMemo(() => {
    return {
      total: filterDabataseId.length,
      answered: databaseAnswered.length,
      pending: databasePending.length,
    };
  }, [filterDabataseId, databaseAnswered, databasePending]);

  const nomeEmpresa =
    filterDabataseId[0]?.name_enterprise || "Empresa Desconhecida";

  return (
    <div className="w-full flex justify-start">
      <div className="flex flex-col w-full">
        <div className="flex flex-col items-start gap-4">
          <NavLink
            to="/"
            className="flex gap-2 text-2xl justify-start items-center text-white hover:text-cyan-400 transition-colors"
          >
            <ChevronLeft size={"32px"} />
            Voltar
          </NavLink>
          <div>
            <label className="text-2xl text-white">
              {nomeEmpresa} - CNPJ: {id}
            </label>
          </div>
        </div>

        <div className="flex gap-6 mt-6">
          <DefaultStatus
            label={"Denúncias"}
            number={totais.total.toString()}
            type={"total"}
          />
          <DefaultStatus
            label={"Respondidas"}
            number={totais.answered.toString()}
            type={"answered"}
          />
          <DefaultStatus
            label={"Pendentes"}
            number={totais.pending.toString()}
            type={"pending"}
          />
        </div>

        {/* SEÇÃO PRINCIPAL */}
        <main className="flex flex-col items-start w-full mt-4">
          <div className="text-2xl text-white mb-2">
            Saiba aqui o que estão falando sobre a "{nomeEmpresa}"
          </div>

          <div className="bg-[#111617] border border-[#4CADC1] p-4 rounded-md w-full mt-2">
            <div className="flex text-lg font-semibold text-white mb-3">
              Denúncias
            </div>
            <div className="w-full flex justify-between px-4 mt-4 gap-2 items-center">
              <button
                onClick={() => handleSection(1)}
                className={activeButton(1)}
              >
                Todas ({totais.total})
              </button>
              <span className="text-white">|</span>
              <button
                onClick={() => handleSection(2)}
                className={activeButton(2)}
              >
                Respondidas ({totais.answered})
              </button>
              <span className="text-white">|</span>
              <button
                onClick={() => handleSection(3)}
                className={activeButton(3)}
              >
                Não respondidas ({totais.pending})
              </button>
            </div>
            <div className="flex flex-col gap-2 mt-4 px-4">
              {dadosParaExibir.length > 0 ? (
                dadosParaExibir.map((denuncia) => (
                  <div
                    key={denuncia.id}
                    className="bg-[#1c2324] w-full p-4 flex gap-4 flex-col rounded text-white"
                  >
                    <div className="text-2xl text-cyan-500">
                      <span>#{denuncia.id || "N/A"}</span>{" "}
                      {denuncia.title || "Denúncia sem título"}
                    </div>
                    <p className="text-gray-300">
                      {denuncia.description || "Sem descrição."}
                    </p>
                    <small className="text-sm">
                      Status:{" "}
                      <span
                        className={
                          denuncia.type_report_actual === "answered"
                            ? "text-green-400 font-bold"
                            : "text-red-400 font-bold"
                        }
                      >
                        {denuncia.type_report_actual === "answered"
                          ? "RESPONDIDA"
                          : "NÃO RESPONDIDA"}
                      </span>
                    </small>
                  </div>
                ))
              ) : (
                <div className="text-center p-4 text-gray-500">
                  Nenhuma denúncia encontrada para esta categoria.
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
