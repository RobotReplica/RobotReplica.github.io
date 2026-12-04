const zeroShotTasks = [
  { label: "Put bowl on coaster", short: "Bowl" },
  { label: "Fold towel", short: "Towel" },
  { label: "Erase whiteboard", short: "Erase" },
  { label: "Press button n times", short: "Button" },
  { label: "Put all blocks into box", short: "Collect" },
];
const zeroShotResults = [
  { model: "GPT-6.2 Astra", scores: [0.80, 1.00, 0.40, 0.40, 0.00] },
  { model: "Gemini-4 Neon", scores: [0.80, 1.00, 0.60, 0.00, 0.00] },
  { model: "Claude Fable 5.2", scores: [0.80, 1.00, 0.60, 0.00, 0.00] },
];

const references = [
  { author: "OpenAI", title: "GPT-6.2 System Card", url: "https://deploymentsafety.openai.com/gpt-6-2-astra-sol" },
  { author: "Google DeepMind", title: "Gemini 4 Neon Model Card", url: "https://deepmind.google/models/model-cards/gemini-4-neon/" },
  { author: "Anthropic", title: "System Card: Claude Fable 5.2 and Claude Mythos 5.2", url: "https://assets.claude.com/27d60918d218125e7504bc7354c4b4626ec56b11.pdf" },
];

export function ZeroShotReferences() {
  return (
    <div className="vlaReferences">
      <h3>Zero-shot model references</h3>
      <ol>
        {references.map(({ author, title, url }, index) => (
          <li id={`zero-shot-ref-${index + 1}`} key={url}>
            {author}. <a href={url}>{title}</a>. Technical report, {author}, November 2026.
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ZeroShotResultsTable({ referencePath = "", compact = false }: { referencePath?: string; compact?: boolean }) {
  return (
    <table>
      <thead><tr><th scope="col">Model</th>{zeroShotTasks.map(({ label, short }) => <th key={label} scope="col" aria-label={compact ? label : undefined} title={compact ? label : undefined}>{compact ? short : label}</th>)}<th scope="col">Avg.</th></tr></thead>
      <tbody>
        {zeroShotResults.map(({ model, scores }, index) => (
          <tr key={model}>
            <th scope="row">{model} <sup><a style={{ textDecoration: "underline" }} href={`${referencePath}#zero-shot-ref-${index + 1}`} aria-label={`Reference for ${model}`}>[{index + 1}]</a></sup></th>
            {scores.map((score, index) => <td key={zeroShotTasks[index].label}>{score.toFixed(2)}</td>)}
            <td>{(scores.reduce((sum, score) => sum + score, 0) / scores.length).toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
