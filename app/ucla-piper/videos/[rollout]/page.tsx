import { notFound } from "next/navigation";
import { piperResults, piperTasks } from "../../results";
import { rollouts } from "../rollouts";

export function generateStaticParams() {
  return Object.keys(rollouts).map(rollout => ({ rollout }));
}

export default async function RolloutPage({ params }: { params: Promise<{ rollout: string }> }) {
  const { rollout } = await params;
  const model = piperResults.find(result => rollout === result.slug + "-id" || rollout === result.slug + "-ood");
  if (!model || !Object.hasOwn(rollouts, rollout)) notFound();
  const clips = rollouts[rollout as keyof typeof rollouts];
  const track = rollout.endsWith("-ood") ? "OOD" : "ID";

  return (
    <main className="vlaPage shell">
      <nav className="nav" aria-label="Rollout navigation">
        <a className="brand" href="/">RobotReplica</a>
        <a className="navCta" href="/ucla-piper#leaderboard">Back to leaderboard</a>
      </nav>
      <h1>{model.model} · {track} rollout videos</h1>
      <p>UCLA AgileX PiPER benchmark · {clips.length} evaluation scenes</p>
      <div className="heroActions">
        <a className="button outline" href={`/ucla-piper/videos/${model.slug}-${track === "ID" ? "ood" : "id"}`}>View {track === "ID" ? "OOD" : "ID"} videos</a>
      </div>
      {piperTasks.slice(0, -1).map(task => (
        <section className="piperTaskScenes" aria-label={task} key={task}>
          <header><h2>{task}</h2></header>
          <div className="piperPhotoGrid piperRolloutGrid">
            {clips.filter(clip => clip.task === task).sort((a, b) => a.scene - b.scene).map(clip => (
              <article key={clip.scene}>
                <h3>Scene {clip.scene} · {clip.outcome}</h3>
                <p>{clip.instruction}</p>
                <div className="vlaVideoFrame">
                  <iframe src={`https://drive.google.com/file/d/${clip.driveId}/preview`} title={`${track} ${task} scene ${clip.scene}`} loading="lazy" allowFullScreen />
                </div>
                <p><a className="button outline" href={`https://drive.google.com/file/d/${clip.driveId}/view`}>Open in Drive</a></p>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
