import { notFound } from "next/navigation";
import { zeroShotResults, zeroShotTasks } from "../../zero-shot-results";
import { zeroShotRollouts } from "../zero-shot-rollouts";

export function generateStaticParams() {
  return zeroShotResults.map(({ slug }) => ({ model: slug }));
}

export default async function ZeroShotVideoPage({ params }: { params: Promise<{ model: string }> }) {
  const { model } = await params;
  const result = zeroShotResults.find(({ slug }) => slug === model);
  const tasks = zeroShotRollouts[model];
  if (!result || !tasks) notFound();

  return (
    <main className="vlaPage shell">
      <nav className="nav" aria-label="Rollout navigation">
        <a className="brand" href="/">RobotReplica</a>
        <a className="navCta" href="/vla-replica#so101-zero-shot">Back to Zero-shot leaderboard</a>
      </nav>
      <h1>{result.model} · Zero-shot rollout videos</h1>
      <p>SO-101 benchmark · {Object.values(tasks).flat().length} evaluation runs across {zeroShotTasks.length} tasks</p>
      <p><strong>Average full episode duration:</strong> {result.averageEpisodeMinutes} minutes. The videos show only frames captured during robot action execution and omit model inference time.</p>
      {zeroShotTasks.map(({ id, label }) => (
        <section className="piperTaskScenes" aria-label={label} key={id}>
          <header><h2>{label}</h2></header>
          <div className="piperPhotoGrid piperRolloutGrid">
            {tasks[id].map((driveId, index) => (
              <article key={driveId}>
                <h3>Run {index + 1}</h3>
                <div className="vlaVideoFrame">
                  <iframe src={`https://drive.google.com/file/d/${driveId}/preview`} title={`${result.model} · ${label} · Run ${index + 1}`} loading="lazy" allowFullScreen />
                </div>
                <p><a className="button outline" href={`https://drive.google.com/file/d/${driveId}/view`} target="_blank" rel="noreferrer">Open in Drive</a></p>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
