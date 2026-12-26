import { useState } from "react";
import { t } from "./lang";

const STEPS = [
  { k: t("Monta o contexto", "Build the context"), d: t("Dado de saúde só com consentimento.", "Health data only with consent.") },
  { k: t("Filtra emergência", "Emergency filter"), d: t("Lista de palavras de alerta, antes da IA.", "Checks for warning words before the AI runs.") },
  { k: t("IA responde", "AI replies"), d: t("Perfil sem nome, e-mail ou telefone.", "Profile without name, email or phone.") },
  { k: t("Valida a resposta", "Validate the reply"), d: t("Se reprovar, vai uma resposta padrão.", "If it fails, a standard reply is sent.") },
];

/** Caminho de uma mensagem no OncoMente. Segue mascot.service.ts. */
export function MessageFlow() {
  const [urgent, setUrgent] = useState(true);
  return (
    <div className="flow">
      <h3>{t("O que acontece quando o paciente escreve", "What happens when a patient sends a message")}</h3>
      <div className="flow-pick" role="group" aria-label={t("Tipo de mensagem", "Message type")}>
        <button type="button" aria-pressed={urgent} onClick={() => setUrgent(true)}>{t("Emergência", "Emergency")}</button>
        <button type="button" aria-pressed={!urgent} onClick={() => setUrgent(false)}>{t("Mensagem comum", "Regular message")}</button>
      </div>
      <ol className="flow-steps">
        {STEPS.map((s, i) => {
          const skipped = urgent && i > 1;
          return (
            <li key={s.k} className={`${skipped ? "is-off" : ""} ${urgent && i === 1 ? "is-stop" : ""}`}>
              <strong>{s.k}</strong>
              <span>{skipped ? t("Pulado.", "Skipped.") : s.d}</span>
            </li>
          );
        })}
      </ol>
      <p className="flow-end" aria-live="polite">
        {urgent ? (
          <>{t("O paciente recebe na hora:", "The patient immediately sees")} <mark>{t("CVV 188, SAMU 192", "188 (crisis line), 192 (ambulance)")}</mark> {t("e o caminho do botão do pânico.", "and how to reach the panic button.")}</>
        ) : (
          <>{t("O paciente recebe uma resposta curta,", "The patient gets a short reply,")} <mark>{t("já validada", "already validated")}</mark>.</>
        )}
      </p>
    </div>
  );
}

/** Trecho real de ComprarNumeros.php e resultado do teste (c) de CompraConcorrenteTest.php. */
export function RaceProof() {
  return (
    <div className="proof">
      <h3>{t("A trava, no código da compra", "The lock in the purchase code")}</h3>
      <pre tabIndex={0} aria-label={t("Trecho de ComprarNumeros.php", "Excerpt from ComprarNumeros.php")}><code>{`Numero::query()
  ->where('id_rifa', $rifa->id)
  ->whereIn('descricao', $numeros)
  ->orderBy('descricao')
  `}<mark>{`->lockForUpdate()`}</mark>{`
  ->get();`}</code></pre>
      <div className="race">
        <ol aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i} className={i === 0 ? "is-win" : ""}>{i === 0 ? t("vendeu", "sold") : t("recusado", "rejected")}</li>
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
        <caption>{t("Quem vence quando as fontes discordam", "Which source wins when they disagree")}</caption>
        <thead>
          <tr><th scope="col">{t("Peso", "Weight")}</th><th scope="col">{t("Fonte", "Source")}</th></tr>
        </thead>
        <tbody>
          <tr className="is-win"><td>3</td><td><mark>{t("Edital, banca ou .gov.br", "Official notice or .gov.br")}</mark></td></tr>
          <tr><td>2</td><td>{t("Site agregador", "Aggregator site")}</td></tr>
          <tr><td>1</td><td>{t("IA sem fonte oficial", "AI without an official source")}</td></tr>
        </tbody>
      </table>
      <p>{t("No empate, vale a fonte publicada por último.", "In a tie, the most recently published source wins.")}</p>
    </div>
  );
}
