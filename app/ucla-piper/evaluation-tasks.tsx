const evaluationTasks = [
  {
    name: "Buttons",
    id: "button_pressing",
    success: "Both named buttons are pressed, in the named order, and the arm returns home.",
    scenes: [
      ["Press the left and center buttons.", "Press the left and right buttons."],
      ["Press the center and left buttons.", "Press the right and center buttons."],
      ["Press the center and right buttons.", "Press the left and right buttons."],
      ["Press the right and left buttons.", "Press the right and center buttons."],
      ["Press the left and center buttons.", "Press the left and right buttons."],
    ],
  },
  {
    name: "Markers",
    id: "marker_collection",
    success: "All markers are in the named box and the arm returns home.",
    scenes: [
      ["Put all the markers in the yellow box. [1 marker]", "Put all the markers in the red box. [1 marker]"],
      ["Put all the markers in the blue box. [1 marker]", "Put all the markers in the red box. [2 markers]"],
      ["Put all the markers in the yellow box. [2 markers]", "Put all the markers in the red box. [1 marker]"],
      ["Put all the markers in the blue box. [1 marker]", "Put all the markers in the red box. [2 markers]"],
      ["Put all the markers in the yellow box. [2 markers]", "Put all the markers in the red box. [1 marker]"],
    ],
  },
  {
    name: "Fruit",
    id: "fruit_to_bowl",
    success: "The named fruit rests in the named bowl and the arm returns home.",
    scenes: [
      ["Put the apple in the green bowl.", "Put the apple in the yellow bowl."],
      ["Put the pear in the yellow bowl.", "Put the pear in the red bowl."],
      ["Put the orange in the red bowl.", "Put the orange in the green bowl."],
      ["Put the apple in the red bowl.", "Put the apple in the yellow bowl."],
      ["Put the pear in the green bowl.", "Put the pear in the red bowl."],
    ],
  },
  {
    name: "Coaster",
    id: "block_to_coaster",
    success: "The block from the named position rests on the named coaster and the arm returns home.",
    scenes: [
      ["Put the left block on the center coaster.", "Put the left block on the left coaster."],
      ["Put the center block on the left coaster.", "Put the center block on the right coaster."],
      ["Put the right block on the right coaster.", "Put the right block on the center coaster."],
      ["Put the left block on the right coaster.", "Put the left block on the left coaster."],
      ["Put the right block on the left coaster.", "Put the center block on the right coaster."],
    ],
  },
  {
    name: "Push",
    id: "push_block_to_zone",
    success: "The named block ends mostly inside the named zone and the arm returns home.",
    scenes: [
      ["Push the yellow block into the green zone.", "Push the yellow block into the red zone."],
      ["Push the blue block into the red zone.", "Push the blue block into the green zone."],
      ["Push the orange block into the green zone.", "Push the orange block into the blue zone."],
      ["Push the yellow block into the blue zone.", "Push the yellow block into the red zone."],
      ["Push the orange block into the red zone.", "Push the blue block into the green zone."],
    ],
  },
];

function SceneViews({ task, track, scene }: { task: string; track: "ID" | "OOD"; scene: number }) {
  return (
    <div className="piperSceneViews">
      {(["left", "right"] as const).map(view => {
        const src = `/ucla-piper-scenes/${task.toLowerCase()}-${track.toLowerCase()}-${scene}-${view}.jpg`;
        const description = `${task} ${track} scene ${scene}, ${view} camera`;
        return (
          <a key={view} href={src} aria-label={`Open full-size image for ${description}`}>
            <img src={src} alt={description} loading="lazy" decoding="async" />
            <span>{view === "left" ? "Left" : "Right"}</span>
          </a>
        );
      })}
    </div>
  );
}

export function EvaluationTasks() {
  return (
    <>
      <div className="vlaSectionHead">
        <h2>Evaluation Tasks and Scenes</h2>
        <p>Five tasks with ten scenes each (five ID and five OOD), for 50 scenes total.</p>
        <p>ID means the instruction was seen in training. OOD means the instruction combination was never seen in training.</p>
      </div>
      {evaluationTasks.map(task => (
        <div className="piperTaskScenes" key={task.id}>
          <header>
            <h3 id={task.id}>{task.name} <code>{task.id}</code></h3>
            <p><strong>Success criteria</strong> {task.success}</p>
          </header>
          <div className="piperSceneExamples">
            {(["ID", "OOD"] as const).map((track, index) => (
              <div className="piperSceneExample" key={track}>
                <p><strong>Example · {track} scene 1</strong></p>
                <p>{task.scenes[0][index]}</p>
                <SceneViews task={task.name} track={track} scene={1} />
              </div>
            ))}
          </div>
          <details className="vlaFullTable piperAllScenes">
            <summary>View all 10 scenes <span aria-hidden="true" /></summary>
            <div className="vlaTableWrap" role="region" aria-labelledby={task.id} tabIndex={0}>
              <table aria-labelledby={task.id}>
                <thead><tr><th scope="col">Scene</th><th scope="col">ID instruction</th><th scope="col">OOD instruction</th></tr></thead>
                <tbody>
                  {task.scenes.map(([id, ood], index) => (
                    <tr key={index}>
                      <th scope="row">{index + 1}</th>
                      <td>{id}<SceneViews task={task.name} track="ID" scene={index + 1} /></td>
                      <td>{ood}<SceneViews task={task.name} track="OOD" scene={index + 1} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      ))}
    </>
  );
}
