import { t } from "./lang";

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
