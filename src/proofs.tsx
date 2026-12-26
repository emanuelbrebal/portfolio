import { useState } from "react";

const STEPS = [
  { t: "Monta o contexto", d: "Dado de saúde só com consentimento." },
  { t: "Filtra emergência", d: "Lista de palavras de alerta, antes da IA." },
  { t: "IA responde", d: "Perfil sem nome, e-mail ou telefone." },
  { t: "Valida a resposta", d: "Se reprovar, vai uma resposta padrão." },
];

/** Caminho de uma mensagem no OncoMente. Segue mascot.service.ts. */
export function MessageFlow() {
  const [urgent, setUrgent] = useState(true);
  return (
    <div className="flow">
      <h3>O que acontece quando o paciente escreve</h3>
      <div className="flow-pick" role="group" aria-label="Tipo de mensagem">
        <button type="button" aria-pressed={urgent} onClick={() => setUrgent(true)}>Emergência</button>
        <button type="button" aria-pressed={!urgent} onClick={() => setUrgent(false)}>Mensagem comum</button>
      </div>
      <ol className="flow-steps">
        {STEPS.map((s, i) => {
          const skipped = urgent && i > 1;
          return (
            <li key={s.t} className={`${skipped ? "is-off" : ""} ${urgent && i === 1 ? "is-stop" : ""}`}>
              <strong>{s.t}</strong>
              <span>{skipped ? "Pulado." : s.d}</span>
            </li>
          );
        })}
      </ol>
      <p className="flow-end" aria-live="polite">
        {urgent ? (
          <>O paciente recebe na hora: <mark>CVV 188, SAMU 192</mark> e o caminho do botão do pânico.</>
        ) : (
          <>O paciente recebe uma resposta curta, <mark>já validada</mark>.</>
        )}
      </p>
    </div>
  );
}

/** Trecho real de ComprarNumeros.php e resultado do teste (c) de CompraConcorrenteTest.php. */
export function RaceProof() {
  return (
    <div className="proof">
      <h3>A trava, no código da compra</h3>
      <pre tabIndex={0} aria-label="Trecho de ComprarNumeros.php"><code>{`Numero::query()
  ->where('id_rifa', $rifa->id)
  ->whereIn('descricao', $numeros)
  ->orderBy('descricao')
  `}<mark>{`->lockForUpdate()`}</mark>{`
  ->get();`}</code></pre>
      <div className="race">
        <ol aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i} className={i === 0 ? "is-win" : ""}>{i === 0 ? "vendeu" : "recusado"}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Regra de ContestMerger::priority(). */
export function SourceRule() {
  return (
    <div className="proof">
      <table className="rule">
        <caption>Quem vence quando as fontes discordam</caption>
        <thead>
          <tr><th scope="col">Peso</th><th scope="col">Fonte</th></tr>
        </thead>
        <tbody>
          <tr className="is-win"><td>3</td><td><mark>Edital, banca ou .gov.br</mark></td></tr>
          <tr><td>2</td><td>Site agregador</td></tr>
          <tr><td>1</td><td>IA sem fonte oficial</td></tr>
        </tbody>
      </table>
      <p>No empate, vale a fonte publicada por último.</p>
    </div>
  );
}
