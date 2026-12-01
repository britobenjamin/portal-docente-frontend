// Vista previa HTML de la nota con el mismo formato que el PDF (hoja A4, márgenes, sangría, firma).

function Linea({ segs }) {
  return segs.map((s, i) => (s.bold ? <strong key={i}>{s.text}</strong> : <span key={i}>{s.text}</span>));
}

const CLASE_ESTILO = {
  normal: 'mb-[0.8em] text-justify indent-[4.5em] leading-[1.5]',
  plano: 'mb-[0.8em] text-justify leading-[1.5]',
  titulo: 'mb-[0.5em] mt-[0.7em] font-bold',
  cita: 'mb-[0.8em] ml-[2.2em] mr-[1.1em] text-justify text-[0.92em] italic leading-[1.3]',
  item: 'mb-[0.4em] ml-[1.1em] text-justify leading-[1.35]',
};

function Parrafo({ p }) {
  return (
    <p className={`whitespace-pre-line ${CLASE_ESTILO[p.estilo] ?? CLASE_ESTILO.normal}`}>
      <Linea segs={p.segs} />
    </p>
  );
}

export default function VistaPreviaNota({ nota }) {
  return (
    <div className="mx-auto w-full max-w-[640px] rounded-sm border border-neutral-300 bg-white shadow-lg [container-type:inline-size]">
      {/* Hoja A4 (210x297; alto mínimo = 141,4% del ancho, las notas largas crecen), márgenes 3/2.5 cm
          y letra 12pt escalados al ancho de la hoja (cqw) */}
      <div className="min-h-[141.4cqw] pb-[11.9%] pl-[14.3%] pr-[11.9%] pt-[11.9%] font-[Roboto,Arial,sans-serif] leading-normal text-black [font-size:2.02cqw]">
        {nota.lugarFecha && (
          <p className="mb-[3.2em] text-right">
            <Linea segs={nota.lugarFecha} />
          </p>
        )}
        {nota.destinatario.length > 0 && (
          <div className="mb-[2.4em]">
            {nota.destinatario.map((l, i) => (
              <p key={i} className="mb-[0.4em]">
                <Linea segs={l} />
              </p>
            ))}
          </div>
        )}
        {nota.titulo && (
          <p className="mb-[1.4em] text-center font-bold underline">
            <Linea segs={nota.titulo} />
          </p>
        )}
        {nota.parrafos.map((p, i) => (
          <Parrafo key={i} p={p} />
        ))}
        {nota.firma.length > 0 && (
          <div className="ml-auto mt-[4.5em] w-[45%] border-t border-black pt-[0.4em] text-center text-[0.92em]">
            {nota.firma.map((l, i) => (
              <p key={i}>
                <Linea segs={l} />
              </p>
            ))}
          </div>
        )}
        {nota.posFirma?.length > 0 && (
          <div className="mt-[1.6em]">
            {nota.posFirma.map((p, i) => (
              <Parrafo key={i} p={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
