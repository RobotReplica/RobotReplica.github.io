export const piperTasks = ["Buttons", "Markers", "Fruit", "Coaster", "Push", "Avg."];
export const piperResults = [
  { slug: "pi-0-5", model: <>π<sub>0.5</sub></>, scores: ["80 / 40", "100 / 20", "100 / 100", "60 / 60", "100 / 80", "88 / 60"] },
  { slug: "groot-n1-7", model: "GR00T N1.7", scores: ["80 / 0", "100 / 0", "60 / 20", "60 / 0", "60 / 0", "72 / 4"] },
  { slug: "x-vla", model: "X-VLA", scores: ["60 / 100", "100 / 0", "20 / 20", "40 / 0", "0 / 0", "44 / 24"] },
  { slug: "molmoact2", model: "MolmoAct2", scores: ["60 / 20", "80 / 0", "0 / 20", "0 / 0", "20 / 0", "32 / 8"] },
];

export function PiperResultsTable() {
  return (
    <table>
      <caption>Adaptation-based VLA evaluation. Success rates on a 0–1 scale are shown as in-distribution (ID) / out-of-distribution (OOD).</caption>
      <thead><tr><th scope="col">Model</th>{piperTasks.map(task => <th key={task} scope="col">{task}</th>)}<th scope="col">Videos</th></tr></thead>
      <tbody>
        {piperResults.map(({ model, scores, slug }) => (
          <tr key={slug}>
            <th scope="row">{model}</th>
            {scores.map((score, index) => (
              <td key={piperTasks[index]}>{score.split(" / ").map(value => Number(value) / 100).join(" / ")}</td>
            ))}
            <td>
              <div className="videoRuns">
                <a href={`/ucla-piper/videos/${slug}-id`}>ID videos</a>
                {" · "}
                <a href={`/ucla-piper/videos/${slug}-ood`}>OOD videos</a>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
