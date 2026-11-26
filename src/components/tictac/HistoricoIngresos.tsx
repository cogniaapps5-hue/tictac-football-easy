import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { History } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Tarjeta } from "@/components/tictac/Shell";
import { pesos } from "@/lib/session";

export function HistoricoIngresos() {
  const [abierto, setAbierto] = useState(false);
  const ahora = new Date();
  const inicioMesActual = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, "0")}-01`;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["historico-ingresos"],
    enabled: abierto,
    retry: false,
    queryFn: async () => {
      const { data: filas, error } = await supabase
        .from("resumen_pagos_mensuales")
        .select("periodo, total_recaudado, pagos_recibidos")
        .order("periodo", { ascending: false });
      if (error) throw error;
      // Solo meses anteriores: el mes en curso ya está en el card de arriba.
      return (filas ?? []).filter((f) => f.periodo < inicioMesActual);
    },
  });

  return (
    <Tarjeta>
      <div className="flex items-center gap-3">
        <History className="size-7 text-cyan-brand" />
        <h2 className="text-xl font-bold">Histórico de ingresos</h2>
      </div>
      <Button
        variant="contorno"
        size="grande"
        className="mt-4 w-full"
        onClick={() => setAbierto((v) => !v)}
      >
        {abierto ? "Ocultar meses anteriores" : "Ver meses anteriores"}
      </Button>

      {abierto ? (
        isLoading ? (
          <p className="mt-4 text-base text-muted-foreground">Cargando meses anteriores…</p>
        ) : isError ? (
          <div className="mt-4 space-y-3">
            <p className="text-base text-danger">No pudimos cargar el histórico.</p>
            <Button variant="neutro" onClick={() => void refetch()}>
              Reintentar
            </Button>
          </div>
        ) : data && data.length > 0 ? (
          <div className="mt-4 rounded-xl bg-secondary p-4">
            <div className="grid grid-cols-3 gap-2 border-b pb-2 text-xs font-bold uppercase text-muted-foreground">
              <span>Mes</span>
              <span className="text-right">Total recaudado</span>
              <span className="text-right">Pagos aprobados</span>
            </div>
            <ul className="divide-y">
              {data.map((f) => (
                <li
                  key={f.periodo}
                  className="grid grid-cols-3 gap-2 py-3 text-sm font-semibold sm:text-base"
                >
                  <span className="break-words capitalize">
                    {new Date(`${f.periodo}T12:00:00`).toLocaleDateString("es-CL", {
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                  <span className="text-right">{pesos(f.total_recaudado)}</span>
                  <span className="text-right">{f.pagos_recibidos}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mt-4 text-base text-muted-foreground">
            Todavía no hay meses anteriores cerrados.
          </p>
        )
      ) : null}
    </Tarjeta>
  );
}
