import { useState, useEffect, useMemo } from "react"; // 👈 Importe useMemo
import { InputSearch } from "../../components/input/inputSearch";
import { CardDefaultComponent } from "../../components/card/cardDefaultComponent";
import image from "../../assets/banner.png";
import "./style.css";

export default function Home() {
  const [database, setDatabase] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const buscarDados = async () => {
      try {
        const resposta = await fetch("http://127.0.0.1:8000/api/reports/");
        if (!resposta.ok) {
          throw new Error(`Erro HTTP! Status: ${resposta.status}`);
        }
        const dadosBuscados = await resposta.json();
        setDatabase(dadosBuscados);
        setErro(null);
      } catch (e) {
        setErro(e.message);
        setDatabase([]);
      } finally {
        setLoading(false);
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

  if (loading) {
    return <div>Carregando dados...</div>;
  }
  if (erro) {
    return <div>Erro ao buscar dados: **{erro}**</div>;
  }
  const totalRelatorios = database.length;

  return (
    <div className="grid w-full">
      <div className="grid gap-4">
        <img src={image} alt="photo" />
        <div className="flex justify-between">
          <div>
            <InputSearch />
          </div>
          <div>
            <button className="bg-blue-600">Adicionar denúncia</button>
          </div>
        </div>
        <div className="w-full flex justify-between">
          <label className="text-3xl">
            Total de vazamentos registrados ({totalRelatorios})
          </label>
        </div>
        <div className="div_card flex justify-start w-full">
          <div className="flex flex-wrap gap-2 justify-start">
            {Object.keys(relatoriosPorCnpj).length > 0 ? (
              Object.entries(relatoriosPorCnpj).map(([cnpj, relatorios]) => (
                <div key={cnpj} className="cnpj-group">
                  <CardDefaultComponent
                    id={cnpj}
                    name={relatorios[0].name_enterprise}
                    title={cnpj}
                    total={relatorios.length}
                    status={relatorios}
                  />
                </div>
              ))
            ) : (
              <p>Nenhuma denúncia encontrada.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
