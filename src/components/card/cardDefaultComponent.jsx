import React, { useState, useEffect } from "react";
import { Building2 } from "lucide-react";
import { DefaultStatus } from "./defaultStatus";
import { Link } from "react-router-dom";
import "./style.css";

export const CardDefaultComponent = ({ id, name, title, total, status }) => {
  const [statusPending, setStatusPending] = useState(0);
  const [statusAnswered, setStatusAnswered] = useState(0);

  useEffect(() => {
    if (status && Array.isArray(status)) {
      const pendentes = status.filter(
        (item) => item.type_report_actual === "pending"
      ).length;

      const respondidas = status.filter(
        (item) => item.type_report_actual === "answered"
      ).length;

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatusPending(pendentes);
      setStatusAnswered(respondidas);
    }
  }, [status]);
  return (
    <Link to={`/detail/${id}`}>
      <div className="w-fit border border-[#4CADC1] box-content bg-[#111617] shadow-2xl p-6 rounded min-w-[316px] animation">
        <div>
          <div className="grid gap-4">
            <div className="flex gap-2 items-center border-b border-[#4CADC1] pb-2">
              <div>
                <Building2 />
              </div>
              <div className="text-xl font-bold">
                {title} - {name}
              </div>
            </div>

            <div className="grid grid-cols-3">
              <div>
                <DefaultStatus
                  label={"Denúncias"}
                  number={total}
                  type={"total"}
                />
              </div>
              <div>
                <DefaultStatus
                  label={"Respondidas"}
                  number={statusAnswered}
                  type={"answered"}
                />
              </div>
              <div>
                <DefaultStatus
                  label={"Pendentes"}
                  number={statusPending}
                  type={"pending"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
