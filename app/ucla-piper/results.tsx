export const piperTasks = ["Buttons", "Markers", "Fruit", "Coaster", "Push", "Avg."];
export const piperResults = [
  { slug: "pi-0-5", model: <>π<sub>0.5</sub></>, scores: ["80 / 40", "100 / 20", "100 / 100", "60 / 60", "100 / 80", "88 / 60"] },
  { slug: "groot-n1-7", model: "GR00T N1.7", scores: ["80 / 0", "100 / 0", "60 / 20", "60 / 0", "60 / 0", "72 / 4"] },
  { slug: "x-vla", model: "X-VLA", scores: ["60 / 100", "100 / 0", "20 / 20", "40 / 0", "0 / 0", "44 / 24"] },
  { slug: "molmoact2", model: "MolmoAct2", scores: ["60 / 20", "80 / 0", "0 / 20", "0 / 0", "20 / 0", "32 / 8"] },
];

const modelReferences = {
  "pi-0-5": { author: "Physical Intelligence", title: "π₀.₅: A Vision-Language-Action Model with Open-World Generalization", url: "https://arxiv.org/abs/2504.16054", year: 2025 },
  "groot-n1-7": { author: "NVIDIA", title: "NVIDIA Isaac GR00T N1.7: Open Reasoning VLA Model for Humanoid Robots", url: "https://huggingface.co/blog/nvidia/gr00t-n1-7", year: 2026 },
  "x-vla": { author: "Zheng et al.", title: "X-VLA: Soft-Prompted Transformer as Scalable Cross-Embodiment Vision-Language-Action Model", url: "https://arxiv.org/abs/2510.10274", year: 2025 },
  molmoact2: { author: "Fang et al.", title: "MolmoAct2: Action Reasoning Models for Real-world Deployment", url: "https://arxiv.org/abs/2605.02881", year: 2026 },
};

export function PiperReferences() {
  return (
    <div className="vlaReferences">
      <h3>References</h3>
      <ol>
        {piperResults.map(({ slug }) => {
          const { author, title, url, year } = modelReferences[slug as keyof typeof modelReferences];
          return <li id={`piper-ref-${slug}`} key={slug}>{author}. <a href={url}>{title}</a>. {year}.</li>;
        })}
      </ol>
    </div>
  );
}

export function PiperResultsTable() {
  return (
    <table className="piperScoreTable">
      <caption>Adaptation-based VLA evaluation. Success rates on a 0–1 scale are shown as in-distribution (ID) / out-of-distribution (OOD).</caption>
      <thead><tr><th scope="col">Model</th>{piperTasks.map(task => <th key={task} scope="col">{task}</th>)}<th scope="col">Videos</th></tr></thead>
      <tbody>
        {piperResults.map(({ model, scores, slug }, index) => (
          <tr key={slug}>
            <th scope="row">{model} <sup className="piperVideoLinks"><a href={`#piper-ref-${slug}`} aria-label={`Reference ${index + 1}`}>[{index + 1}]</a></sup></th>
            {scores.map((score, index) => (
              <td key={piperTasks[index]} style={{
                color: "#142a4d",
                fontSize: "1.125rem",
                fontWeight: index === scores.length - 1 ? 800 : 650,
                backgroundColor: index === scores.length - 1 ? "#eaf2fb" : undefined,
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              }}>
                {score.split(" / ").map(value => Number(value) / 100).join(" / ")}
              </td>
            ))}
            <td>
              <div className="piperVideoLinks">
                <a style={{ color: "#005ac2", textDecoration: "underline" }} href={`/ucla-piper/videos/${slug}-id`}>ID videos</a>
                {" · "}
                <a style={{ color: "#005ac2", textDecoration: "underline" }} href={`/ucla-piper/videos/${slug}-ood`}>OOD videos</a>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
