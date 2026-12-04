import type { Metadata } from "next";
import { PiperReferences, PiperResultsTable } from "./results";
import { parameterHeaders, parameterRows } from "../vla-replica/training-parameters";

const trainingModels = ["π₀.₅", "GR00T N1.7", "X-VLA", "MolmoAct2-SO100_101"];
const trainingColumns = trainingModels.map(model => parameterHeaders.indexOf(model));
const piperTrainingOverrides: Record<string, string[]> = {
  "Dataset size": ["250 demos", "250 demos", "250 demos", "250 demos"],
  "Batch size": ["16", "16", "16", "16"],
  GPUs: ["4", "1", "1", "1"],
  "GPU type": ["A6000 Ada", "A6000 Ada", "A6000 Ada", "A6000 Ada"],
};
import { EvaluationTasks } from "./evaluation-tasks";

export const metadata: Metadata = {
  title: "AgileX PiPER at UCLA | RobotReplica",
  description: "Explore the PRACTICE Lab’s PiPER benchmark workspace, tasks, and evaluation results.",
};

const setupPhotos = [
  { id: 9730, caption: "Two fixed cameras look into the workspace from opposite sides." },
  { id: 9731, caption: "Front view of the PiPER gripper and wrist-mounted camera." },
  { id: 9736, caption: "Side view of the PiPER arm and adjacent workstation." },
  { id: 9733, caption: "The light box and bench-mounted hardware viewed from the workstation." },
  { id: 9734, caption: "Close-up of the bench-mounted hardware, wiring, and clamps." },
];

const maintainers = [
  ["Qizhao Chen", "/maintainer-qizhao-chen.webp", "https://practice-lab-ucla.github.io/people/qizhao_chen/"],
  ["Lucas Schweighofer", "/maintainer-lucas-schweighofer.jpg", "https://practice-lab-ucla.github.io/people/Lucas_Schweighofer/"],
  ["Anushri Dixit", "/maintainer-anushri-dixit.png", "https://practice-lab-ucla.github.io/people/anushri_dixit/"],
];
const links = [["Overview", "#overview"], ["Platform", "#assembly"], ["Tasks", "#tasks"], ["Leaderboard", "#leaderboard"]];
const requestUrl = "/request-evaluation?robots=AgileX%20PiPER";

export default function UclaPiperPage() {
  return (
    <main className="vlaPage vlaPaperPage piperDetailPage">
      <nav className="nav shell" aria-label="PiPER benchmark navigation">
        <a className="brand" href="/"><i />ROBOT<span>REPLICA</span></a>
        <div className="navLinks">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
        <a className="navCta" href="/#site-02">Back to network</a>
      </nav>

      <header className="vlaProjectHeader shell">
        <p className="kicker">ROBOTREPLICA / SITE 02 / UCLA</p>
        <h1>AgileX PiPER</h1>
        <p className="vlaPaperTitle">A real-world tabletop manipulation benchmark at UCLA</p>
        <p className="vlaMaintainerLabel">SITE MAINTAINERS</p>
        <div className="vlaAuthors">
          {maintainers.map(([name, image, href]) => (
            <a key={name} href={href}><img src={image} alt="" /><span>{name}</span></a>
          ))}
        </div>
        <p className="vlaAffiliation"><a href="https://practice-lab-ucla.github.io/">PRACTICE Lab at UCLA</a></p>
        <div className="vlaQuickLinks">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a href={requestUrl}>Request evaluation</a>
        </div>
      </header>

      <section className="vlaPaperSection vlaAbstract" id="overview">
        <div className="shell vlaSectionGrid">
          <h2>Overview</h2>
          <div className="vlaLongCopy">
            <p>The PRACTICE Lab evaluates vision-language-action policies on five tabletop manipulation tasks using the AgileX PiPER arm. The benchmark reports adaptation-based success rates under in-distribution (ID) and out-of-distribution (OOD) conditions.</p>
          </div>
        </div>
      </section>

      <section className="vlaPaperSection vlaBuild" id="assembly">
        <div className="shell">
          <div className="vlaSectionHead light">
            <h2>Building the Platform</h2>
            <p>The light box houses the tabletop scene. Fixed cameras and a wrist-mounted camera provide different views of the workspace.</p>
          </div>
          <div className="piperPhotoGrid">
            <figure className="vlaFigure">
              <img src="/ucla-piper-9725.webp" width={1440} height={1080} alt="PiPER arm and cameras inside the LED-lit light box" loading="lazy" />
              <figcaption>The PiPER tabletop workspace at UCLA.</figcaption>
            </figure>
            {setupPhotos.map(({ id, caption }) => (
              <figure className="vlaFigure" key={id}>
                <a href={`/ucla-piper-${id}.webp`}>
                  <img src={`/ucla-piper-${id}.webp`} width={1440} height={1080} alt={caption} loading="lazy" />
                </a>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="vlaPaperSection shell" id="tasks">
        <EvaluationTasks />
      </section>

      <section className="vlaPaperSection shell" id="leaderboard">
        <div className="vlaSectionHead">
          <h2>Leaderboard</h2>
          <p>Compare average and per-task success rates for the evaluated PiPER policies.</p>
        </div>
        <div className="vlaFullTable">
          <div className="vlaTableWrap" tabIndex={0} role="region" aria-label="PiPER results">
            <PiperResultsTable />
          </div>
        </div>
        <section className="vlaParameterSection" id="training-details" aria-labelledby="piper-training-title">
          <div>
            <p className="eyebrow">TRAINING DETAILS</p>
            <h3 id="piper-training-title">Training &amp; Model Parameters</h3>
          </div>
          <div className="vlaParameterTable piperParameterTable" tabIndex={0} role="region" aria-labelledby="piper-training-title">
            <table>
              <thead><tr><th scope="col">Parameter</th>{trainingModels.map(model => <th key={model} scope="col">{model === "MolmoAct2-SO100_101" ? "MolmoAct2" : model}</th>)}</tr></thead>
              <tbody>
                {parameterRows.map(([parameter, ...values]) => (
                  <tr key={parameter}>
                    <th scope="row">{parameter}</th>
                    {trainingColumns.map((column, index) => (
                      <td key={trainingModels[index]}>{piperTrainingOverrides[parameter]?.[index] ?? values[column]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <PiperReferences />
      </section>

      <section className="vlaPaperSection vlaClosing">
        <div className="shell">
          <h2>Evaluate with RobotReplica</h2>
          <p>Submit your policy through the evaluation form with AgileX PiPER preselected.</p>
          <a className="button primary" href={requestUrl}>Request evaluation</a>
        </div>
      </section>
    </main>
  );
}
