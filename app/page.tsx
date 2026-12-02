const Arrow = () => <span aria-hidden="true">↗</span>;

const singaporeSite = {
  number: "SITE 09",
  status: "In development",
  host: "MAGIC Lab @ National University of Singapore",
  hostUrl: "https://magiclab-nus.github.io/",
  shortHost: "MAGIC Lab · NUS",
  logo: "/logo-magic-nus.png",
  location: "Singapore",
  robot: "Flexiv Arm",
  benchmark: "RobotReplica Singapore site",
  image: "/nus-flexiv-arm.webp",
  imageAlt: "Flexiv robotic arm mounted on a workbench at the NUS MAGIC Lab",
  imageCredit: null,
  description: "The MAGIC Lab at NUS is developing a robot manipulation benchmark using a Flexiv arm.",
  taskSummary: null,
  facts: ["Flexiv arm", "National University of Singapore", "In development"],
  maintainers: [
    { name: "Keerthi Vasan Murugan", image: "/maintainer-keerthi-vasan-murugan.jpg", url: "https://orcid.org/0009-0008-2042-7542" },
    { name: "Jiafei Duan", image: "/maintainer-jiafei-duan.jpg", url: "https://jiafei1224.github.io/" },
  ],
  primary: ["Visit MAGIC Lab", "https://magiclab-nus.github.io/"],
  secondary: ["Meet the team", "https://magiclab-nus.github.io/#team"],
  tertiary: undefined,
};

const usSites = [
  {
    number: "SITE 01",
    status: "Accepting evaluations",
    host: "Intelligent Robotics and Vision Lab @ UT Dallas",
    hostUrl: "https://labs.utdallas.edu/irvl/",
    shortHost: "IRVL · UT Dallas",
    logo: "/logo-irvl.png",
    location: "Richardson, Texas",
    mapPosition: { left: "49%", top: "70%" },
    robot: "SO-101",
    benchmark: "RobotReplica SO-101 site",
    image: "/vla-replica-overview.jpg",
    imageAlt: "VLA-Replica SO-101 evaluation setup showing the light box, top camera, camera mount, follower arm, and wrist webcam",
    imageCredit: null,
    description:
      "A hosted SO-101 evaluation site for reproducible VLA-Replica manipulation benchmarks.",
    partnerRole: "Created VLA-Replica and operates the network’s SO-101 benchmark and leaderboard.",
    taskSummary: {
      intro: "VLA-Replica evaluates 10 tabletop manipulation tasks in both in-distribution and out-of-distribution scenes.",
      groups: [
        ["Pick & place", "Bread on plate · Bowl on coaster · Lift bowl"],
        ["Dexterous", "Stack or collect blocks · Fold towel · Pour pepper"],
        ["Interaction", "Open oven · Clean whiteboard · Press button"],
      ],
    },
    facts: ["SO-101 arm", "UT Dallas", "Accepting evaluations"],
    maintainers: [
      { name: "Alex S. Huang", image: "/maintainer-alex-huang.jpg", url: "https://alexhuang1029.github.io/" },
      { name: "May Lynn Espinola", image: "/maintainer-may-lynn-espinola.jpg", url: "https://goldpig888.github.io/index.html" },
      { name: "Jiahui Zhang", image: "/maintainer-jiahui-zhang.png", url: "https://jiahui-3205.github.io/" },
      { name: "Yu Xiang", image: "/maintainer-yu-xiang.jpg", url: "https://yuxng.github.io/" },
    ],
    primary: ["Site details", "/vla-replica"],
    secondary: [
      "Request evaluation",
      "/request-evaluation?robots=SO-101",
    ],
  },
  {
    number: "SITE 02",
    status: "Accepting evaluations",
    host: "PRACTICE Lab @ UCLA",
    hostUrl: "https://practice-lab-ucla.github.io/",
    shortHost: "PRACTICE · UCLA",
    logo: "/logo-practice-ucla.png",
    location: "Los Angeles, California",
    mapPosition: { left: "11%", top: "61%" },
    robot: "AgileX PiPER",
    benchmark: "RobotReplica PiPER site",
    image: "/ucla-piper-workspace.jpg",
    imageAlt: "AgileX PiPER robot arm in the PRACTICE Lab workspace at UCLA",
    imageCredit: ["Video frame: PRACTICE Lab at UCLA", "https://practice-lab-ucla.github.io/"],
    description:
      "A UCLA-hosted PiPER evaluation site extending the network with a reproducible manipulation benchmark for the compact robot arm.",
    partnerRole: "Hosts the PiPER manipulation benchmark at UCLA.",
    taskSummary: {
      intro: "The PRACTICE Lab evaluates policies on its PiPER robot.",
      groups: [
        ["Robot", "AgileX PiPER robot arm"],
        ["Workspace", "Standardized cameras · Repeatable scenes · Controlled setup"],
        ["Benchmark", "Contact RobotReplica for task and protocol details"],
      ],
    },
    facts: ["AgileX PiPER", "UCLA", "Accepting evaluations"],
    maintainers: [
      { name: "Qizhao Chen", image: "/maintainer-qizhao-chen.webp", url: "https://practice-lab-ucla.github.io/people/qizhao_chen/" },
      { name: "Lucas Schweighofer", image: "/maintainer-lucas-schweighofer.jpg", url: "https://practice-lab-ucla.github.io/people/Lucas_Schweighofer/" },
      { name: "Anushri Dixit", image: "/maintainer-anushri-dixit.png", url: "https://practice-lab-ucla.github.io/people/anushri_dixit/" },
    ],
    primary: ["Request evaluation", "/request-evaluation?robots=AgileX%20PiPER"],
    secondary: ["Visit PRACTICE Lab", "https://practice-lab-ucla.github.io/"],
    tertiary: ["Explore PiPER", "https://global.agilex.ai/products/piper"],
  },
  {
    number: "SITE 03",
    status: "In development",
    host: "General Intelligence Labs",
    hostUrl: "https://www.gilabs.xyz/",
    shortHost: "General Intelligence Labs",
    logo: "/logo-gi-labs.svg",
    location: "San Francisco, California",
    mapPosition: { left: "8%", top: "43%" },
    robot: "OpenArm",
    benchmark: "RobotReplica OpenArm",
    image: "/openarm-site-rollout.jpg",
    imageAlt: "OpenArm bimanual robot performing a manipulation rollout at the General Intelligence Labs site",
    imageCredit: ["Image: General Intelligence Labs", "https://www.gilabs.xyz/"],
    description:
      "A hosted OpenArm evaluation site extending the network to bimanual, contact-rich manipulation.",
    partnerRole: "Developing the OpenArm site for reproducible bimanual and contact-rich evaluation.",
    taskSummary: {
      intro: "Initial benchmark tasks are being designed for the standardized OpenArm Cell; the final protocol is still in development.",
      groups: [
        ["Bimanual", "Coordinated grasping · Object handoffs · Two-arm placement"],
        ["Contact-rich", "Insertion and assembly · Tool use · Articulated objects"],
        ["Robustness", "Object variations · Scene distractors · Tasks at varied heights"],
      ],
    },
    facts: ["Bimanual platform", "Open-source hardware", "Protocol in development"],
    maintainers: [
      { name: "Shumo Chu", image: "/maintainer-shumo-chu.jpg", url: "https://www.shumochu.com/" },
      { name: "Haichen Shen", image: "/maintainer-haichen-shen.jpg", url: "https://haichen.xyz/" },
    ],
    primary: ["Meet the host", "https://www.gilabs.xyz/"],
    secondary: ["Explore OpenArm", "https://openarm.dev/"],
  },
  {
    number: "SITE 04",
    status: "In development",
    host: "Generalizable Robot Intelligence and Learning Lab @ Cornell University",
    hostUrl: "https://kuanfang.github.io/join-us.html",
    shortHost: "GRILL · Cornell",
    logo: "/logo-grill.png",
    location: "Ithaca, New York",
    mapPosition: { left: "84%", top: "27%" },
    robot: "Tianji Marvin Arms",
    benchmark: "RobotReplica Marvin site",
    image: "/cornell-marvin-wuji-site.jpg",
    imageAlt: "Cornell Tianji Marvin dual-arm evaluation setup equipped with two WUJI hands",
    imageCredit: ["Image: GRILL at Cornell", "https://kuanfang.github.io/join-us.html"],
    description:
      "A hosted Tianji Marvin dual-arm evaluation site equipped with two WUJI hands for reproducible, force-aware manipulation benchmarks.",
    partnerRole: "Developing a Tianji Marvin dual-arm site and a new suite of standardized manipulation tasks.",
    taskSummary: {
      intro: "The team is developing a benchmark around the force-controlled, humanlike Marvin arm platform.",
      groups: [
        ["Robot", "Dual 7-DoF humanlike arms · Two WUJI hands"],
        ["Control", "Full-force control · Adaptive impedance · Compliant interaction"],
        ["Benchmark", "Task suite and evaluation protocol in development"],
      ],
    },
    facts: ["Tianji Marvin arms", "Two WUJI hands", "In development"],
    maintainers: [
      { name: "Yunhao Cao", image: "/maintainer-yunhao-cao.jpeg", url: "https://www.quantumcookie.xyz/" },
      { name: "Kuan Fang", image: "/maintainer-kuan-fang.jpg", url: "https://kuanfang.github.io/index.html" },
    ],
    primary: ["Explore Marvin", "https://en.tianjizn.com/products/marvin-series/"],
    secondary: ["Visit the lab", "https://kuanfang.github.io/join-us.html"],
  },
  {
    number: "SITE 05",
    status: "In development",
    host: "Computational Design and Fabrication Group @ MIT",
    hostUrl: "https://cdfg.mit.edu/",
    coHost: "Perceptual Science Group @ MIT",
    coHostUrl: "https://persci.mit.edu/",
    shortHost: "CDFG + Persci · MIT",
    logo: "/logo-mit-cdfg.png",
    location: "Cambridge, Massachusetts",
    mapPosition: { left: "91%", top: "22%" },
    robot: "Franka Panda",
    benchmark: "RobotReplica Franka Panda site",
    image: "/mit-franka-panda-workspace.jpeg",
    imageAlt: "Franka Panda arm installed over the optical-table workspace at MIT",
    imageCredit: ["Image: CDFG at MIT", "https://cdfg.mit.edu/"],
    description:
      "A hosted Franka Panda evaluation site extending the network with a new reproducible manipulation benchmark.",
    partnerRole: "Developing a Franka Panda site and a new suite of standardized manipulation tasks.",
    taskSummary: {
      intro: "The team is developing its robot workspace, benchmark tasks, scene specifications, and baseline evaluation protocol.",
      groups: [
        ["Robot", "Franka Panda 7-DoF research arm"],
        ["Workspace", "Controlled lighting · Fixed camera views · Repeatable scenes"],
        ["Benchmark", "Task suite and evaluation protocol in development"],
      ],
    },
    facts: ["Franka Panda arm", "MIT CSAIL", "In development"],
    maintainers: [
      { name: "Zhiyang (Frank) Dou", image: "/maintainer-frank-dou.webp", url: "https://people.csail.mit.edu/frankzydou/" },
      { name: "Anna Deng", image: "/maintainer-anna-deng.jpg", url: "https://annadeng8.github.io/" },
      { name: "Yuxiang Ma", image: "/maintainer-yuxiang-ma.png", url: "https://yuxiang-ma.github.io/" },
      { name: "Edward Adelson", image: "/maintainer-edward-adelson.png", url: "https://persci.mit.edu/people/adelson/" },
      { name: "Wojciech Matusik", image: "/maintainer-wojciech-matusik.jpg", url: "https://cdfg.mit.edu/wojciech" },
    ],
    primary: ["Visit CDFG", "https://cdfg.mit.edu/"],
    secondary: ["Visit Persci", "https://persci.mit.edu/"],
    tertiary: ["Explore Franka", "https://franka.de/franka-research-3"],
  },
  {
    number: "SITE 06",
    status: "In development",
    host: "Intelligent Robotics and Interactive Systems Lab @ Arizona State University",
    hostUrl: "https://irislab.tech/",
    shortHost: "IRIS · ASU",
    logo: "/logo-iris-asu.png",
    location: "Tempe, Arizona",
    mapPosition: { left: "18%", top: "62%" },
    robot: "Allegro Hand",
    benchmark: "RobotReplica Allegro Hand site",
    image: "/asu-iris-allegro-workspace.jpg",
    imageAlt: "Allegro Hand in-hand manipulation benchmark workspace at the IRIS Lab at ASU",
    imageCredit: ["Image: IRIS Lab at ASU", "https://irislab.tech/"],
    description:
      "An ASU-hosted Allegro Hand evaluation site for reproducible in-hand manipulation and object reorientation benchmarks.",
    partnerRole: "Developing an Allegro Hand site and a standardized benchmark for in-hand object reorientation.",
    taskSummary: {
      intro: "The IRIS Lab team is developing an in-hand manipulation benchmark that evaluates how reliably policies reorient objects with the Allegro Hand.",
      groups: [
        ["Robot", "Allegro four-finger dexterous hand"],
        ["Core skill", "In-hand object reorientation"],
        ["Benchmark", "Object set, target orientations, and evaluation protocol in development"],
      ],
    },
    facts: ["Allegro Hand", "In-hand reorientation", "In development"],
    maintainers: [
      { name: "Zhixian Xie", image: "/maintainer-zhixian-xie.jpeg", url: "https://zhi-xian-xie.github.io/" },
      { name: "Wanxin Jin", image: "/maintainer-wanxin-jin.jpeg", url: "https://search.asu.edu/profile/4837210" },
    ],
    primary: ["Visit IRIS Lab", "https://irislab.tech/"],
    secondary: ["Meet the team", "https://irislab.tech/people/"],
  },
  {
    number: "SITE 07",
    status: "In development",
    host: "GRASP Laboratory @ University of Pennsylvania",
    hostUrl: "https://www.grasp.upenn.edu/",
    shortHost: "GRASP · Penn",
    logo: "/logo-grasp-penn.svg",
    location: "Philadelphia, Pennsylvania",
    mapPosition: { left: "82%", top: "40%" },
    robot: "Dual YAM Robots",
    benchmark: "RobotReplica YAM bimanual site",
    image: "/penn-grasp-yam-bimanual.webp",
    imageAlt: "A pair of YAM robots configured for bimanual manipulation at Penn GRASP",
    imageCredit: ["Image: Penn GRASP team", "https://www.grasp.upenn.edu/"],
    description:
      "A Penn-hosted pair of YAM robots for reproducible bimanual manipulation benchmarks.",
    partnerRole: "Developing a dual-YAM site and a standardized suite of bimanual manipulation tasks.",
    taskSummary: {
      intro: "The Penn GRASP team is developing a benchmark that evaluates coordinated manipulation with a pair of YAM robots.",
      groups: [
        ["Robot", "Two YAM robot arms"],
        ["Core skill", "Coordinated bimanual manipulation"],
        ["Benchmark", "Task suite, scenes, and evaluation protocol in development"],
      ],
    },
    facts: ["Two YAM robots", "Bimanual manipulation", "In development"],
    maintainers: [
      { name: "Tim Song", image: "/maintainer-tim-song.jpg", url: "https://timsong412.github.io/" },
      { name: "Boshu Lei", image: "/maintainer-boshu-lei.png", url: "https://rpfey.github.io/" },
      { name: "Kostas Daniilidis", image: "/maintainer-kostas-daniilidis.jpg", url: "https://www.grasp.upenn.edu/people/kostas-daniilidis/" },
    ],
    primary: ["Visit GRASP Lab", "https://www.grasp.upenn.edu/"],
    secondary: ["Meet the team", "https://www.grasp.upenn.edu/people/"],
  },
  {
    number: "SITE 08",
    status: "In development",
    host: "Embodied Minds Lab @ Harvard University",
    hostUrl: "https://embodied-minds-lab.github.io/",
    shortHost: "Embodied Minds · Harvard",
    logo: "/logo-embodied-minds-harvard.svg",
    location: "Cambridge, Massachusetts",
    mapPosition: { left: "88.5%", top: "22%" },
    robot: "Dual YAM Arms",
    benchmark: "RobotReplica YAM bimanual site",
    image: "/harvard-embodied-minds-dual-yam.webp",
    imageAlt: "Dual YAM robot arms in the Embodied Minds Lab workspace at Harvard",
    imageCredit: ["Image: Embodied Minds Lab at Harvard", "https://embodied-minds-lab.github.io/"],
    description:
      "A Harvard-hosted dual-YAM evaluation site for reproducible bimanual manipulation benchmarks.",
    partnerRole: "Developing a dual-YAM site and a standardized suite of bimanual manipulation tasks.",
    taskSummary: {
      intro: "The Embodied Minds Lab team is developing a benchmark that evaluates coordinated manipulation with two YAM robot arms.",
      groups: [
        ["Robot", "Two YAM robot arms"],
        ["Core skill", "Coordinated bimanual manipulation"],
        ["Benchmark", "Task suite, scenes, and evaluation protocol in development"],
      ],
    },
    facts: ["Two YAM arms", "Bimanual manipulation", "In development"],
    maintainers: [
      { name: "Haonan Chen", image: "/maintainer-haonan-chen.jpg", url: "https://haonan16.github.io/" },
      { name: "Anna Mei", image: "/maintainer-anna-mei.jpg", url: "https://annamei1.github.io/" },
      { name: "Monish Saravana", image: "/maintainer-monish-saravana.png", url: "https://monishsaravana.com/" },
      { name: "Yilun Du", image: "/maintainer-yilun-du.jpg", url: "https://yilundu.github.io/" },
    ],
    primary: ["Visit Embodied Minds Lab", "https://embodied-minds-lab.github.io/"],
    secondary: ["Meet the team", "https://embodied-minds-lab.github.io/people/"],
  },
];

const sites = [...usSites, singaporeSite];

const steeringCommittee = [
  { name: "Yu Xiang", organization: "IRVL · UT Dallas", image: "/maintainer-yu-xiang.jpg", url: "https://yuxng.github.io/" },
  { name: "Shumo Chu", organization: "General Intelligence Labs", image: "/maintainer-shumo-chu.jpg", url: "https://www.shumochu.com/" },
  { name: "Kuan Fang", organization: "GRILL · Cornell", image: "/maintainer-kuan-fang.jpg", url: "https://kuanfang.github.io/index.html" },
  { name: "Anushri Dixit", organization: "PRACTICE Lab · UCLA", image: "/maintainer-anushri-dixit.png", url: "https://practice-lab-ucla.github.io/people/anushri_dixit/" },
  { name: "Wanxin Jin", organization: "IRIS Lab · ASU", image: "/maintainer-wanxin-jin.jpeg", url: "https://search.asu.edu/profile/4837210" },
  { name: "Kostas Daniilidis", organization: "GRASP Laboratory · Penn", image: "/maintainer-kostas-daniilidis.jpg", url: "https://www.grasp.upenn.edu/people/kostas-daniilidis/" },
];

const steps = [
  ["1", "Find your robot", "Choose a site that operates the same robot embodiment as your model or policy."],
  ["2", "Contact the site", "Share your policy, interface requirements, and the benchmark track you want to enter."],
  ["3", "We run the evaluation", "The host executes your policy on its maintained setup under a standardized protocol."],
  ["4", "Compare the result", "Your verified score is added to the leaderboard for that site and robot."],
];

const siteBuildingSteps = [
  ["01", "Choose the robot", "Select the robot embodiment your organization can maintain and support for repeated community evaluations."],
  ["02", "Build the workspace", "Create a stable physical workspace with consistent lighting, a light box where appropriate, and fixed external and wrist cameras."],
  ["03", "Design the tasks", "Define a diverse benchmark suite—typically around 10 tasks—that reflects the robot’s capabilities and useful manipulation skills."],
  ["04", "Specify the scenes", "Create repeatable scene setups for every task, including object placement and in-distribution and out-of-distribution variations."],
  ["05", "Validate with a policy", "Run a baseline policy across the full suite to verify task feasibility, evaluation criteria, and the end-to-end protocol."],
];

const piperTasks = ["Buttons", "Markers", "Fruit", "Coaster", "Push", "Avg."];
const piperResults = [
  { model: <>π<sub>0.5</sub></>, scores: ["80 / 40", "100 / 20", "100 / 100", "60 / 60", "100 / 80", "88 / 60"] },
  { model: "GR00T N1.7", scores: ["80 / 0", "100 / 0", "60 / 20", "60 / 0", "60 / 0", "72 / 4"] },
  { model: "X-VLA", scores: ["60 / 100", "100 / 0", "20 / 20", "40 / 0", "0 / 0", "44 / 24"] },
  { model: "MolmoAct2", scores: ["60 / 20", "80 / 0", "0 / 20", "0 / 0", "20 / 0", "32 / 8"] },
];

const so101Leaders = [
  { policy: "π₀.₅", id: "53% ± 5%", ood: "39% ± 10%" },
  { policy: "GR00T N1.7", id: "42% ± 6%", ood: "35% ± 0%" },
  { policy: "MolmoAct2", id: "39% ± 6%", ood: "47% ± 5%" },
];

export default function Home() {
  return (
    <main id="top">
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="RobotReplica home">
          <i />ROBOT<span>REPLICA</span>
        </a>
        <div className="navLinks">
          <a href="#overview">Overview</a>
          <a href="#sites">Current sites</a>
          <a href="/policies">Policy registry</a>
          <a href="#process">How it works</a>
          <a href="#build-a-site">Build a site</a>
          <a href="#leaderboards">Leaderboards</a>
        </div>
        <div className="navActions">
          <a className="navCta" href="/propose-site">Propose a site</a>
          <a className="navCta" href="/request-evaluation">Request evaluations</a>
        </div>
      </nav>

      <header className="hero shell">
        <div className="heroStatement">
          <div className="heroCopy">
            <p className="kicker">A PHYSICAL BENCHMARK NETWORK FOR ROBOT MANIPULATION</p>
            <h1>Your policy.<br />Our robot.<br /><em>One comparable result.</em></h1>
            <p className="heroDefinition">
              RobotReplica is a non-commercial, community-led research initiative connecting
              organizations that voluntarily host standardized robot manipulation benchmarks.
            </p>
            <div className="heroPaths" aria-labelledby="hero-paths-title">
              <div className="heroPathsHeading"><span>CORE ACTIVITIES</span><h2 id="hero-paths-title">What RobotReplica does</h2></div>
              <article><span>01</span><div><small>FOR POLICY DEVELOPERS</small><b>Evaluate submitted policies.</b><p>Researchers submit a policy to a site with matching robot hardware. The volunteer site team runs it on maintained real-world tasks.</p></div></article>
              <article><span>02</span><div><small>FOR THE ROBOTICS COMMUNITY</small><b>Benchmark public policies.</b><p>RobotReplica proactively evaluates compatible public policies and checkpoints, verifies the results, and maintains robot-specific leaderboards.</p></div></article>
            </div>
            <div className="heroActions">
              <a className="button primary" href="/request-evaluation">Request evaluations <Arrow /></a>
              <a className="button primary" href="/propose-site">Propose a site <Arrow /></a>
              <a className="button text" href="#sites">View current sites <span>↓</span></a>
            </div>
          </div>
          <figure className="heroVisual">
            <img src="/og-network.png" alt="RobotReplica network connecting physical robot evaluation sites" />
            <figcaption><span>A DISTRIBUTED PHYSICAL BENCHMARK NETWORK</span><span>MULTIPLE ROBOTS</span></figcaption>
          </figure>
        </div>
        <div className="heroPartners" aria-label="RobotReplica partner organizations">
            <p>PARTNER ORGANIZATIONS &amp; PEOPLE</p>
            <div>
              {sites.map((site) => (
                <article className="heroPartner" key={site.host}>
                  {"coHost" in site ? (
                    <div className="heroPartnerOrg">
                      <img src={site.logo} alt="" />
                      <span>
                        <b className="heroPartnerOrgLinks">
                          <a href={site.hostUrl} target="_blank" rel="noreferrer">CDFG</a>
                          <i> + </i>
                          <a href={site.coHostUrl} target="_blank" rel="noreferrer">Persci</a>
                          <i> · MIT</i>
                        </b>
                        <small>{site.location}</small>
                      </span>
                    </div>
                  ) : (
                    <a className="heroPartnerOrg" href={site.hostUrl} target="_blank" rel="noreferrer"><img src={site.logo} alt="" /><span><b>{site.shortHost}</b><small>{site.location}</small></span></a>
                  )}
                  <a className="heroPartnerSite" href={`#site-${site.number.slice(-2)}`}>
                    <span>{site.number}: {site.robot}</span><Arrow />
                  </a>
                  <div className="heroPartnerPeople">{site.maintainers.map((person) => (
                    <a href={person.url} key={person.name} target="_blank" rel="noreferrer" title={person.name}>{person.image && <img src={person.image} alt="" />}<span>{person.name}</span></a>
                  ))}</div>
                </article>
              ))}
            </div>
            <div className="steeringCompact">
              <div className="steeringCompactIntro">
                <b>FOUNDING STEERING COMMITTEE</b>
                <span>Founding site leaders guiding benchmark standards, evaluation practices, and community growth.</span>
              </div>
              <div className="steeringCompactPeople">
                {steeringCommittee.map((member) => (
                  <a href={member.url} key={member.name} target="_blank" rel="noreferrer" title={`${member.name} · ${member.organization}`}>
                    <img src={member.image} alt={member.name} />
                    <span><b>{member.name}</b><small>{member.organization}</small></span>
                  </a>
                ))}
              </div>
            </div>
            <div className="partnerMap">
              <p><span>CURRENT ROBOTREPLICA SITES</span><b>RobotReplica sites worldwide</b></p>
              <div className="partnerMapIntro">
                <p>Explore {sites.length} benchmark sites across the United States and Singapore. We welcome new organizations and robot platforms.</p>
                <a href="#build-a-site">Become a partner <Arrow /></a>
              </div>
              <div className="partnerMapRegions">
              <div className="partnerMapCanvas">
                <img src="/us-map-48states.svg?v=3" alt="Map of the contiguous United States with state boundaries" />
                {usSites.map((site) => "coHost" in site ? (
                  <div className="mapMarker" key={site.host} style={site.mapPosition} aria-label={`CDFG and Persci, ${site.location}`}>
                    <i aria-hidden="true" />
                    <span>
                      <b className="mapMarkerLinks"><a href={site.hostUrl} target="_blank" rel="noreferrer">CDFG</a><em> + </em><a href={site.coHostUrl} target="_blank" rel="noreferrer">Persci</a><em> · MIT</em></b>
                      <small>{site.location}</small>
                    </span>
                  </div>
                ) : (
                  <a className={`mapMarker${site.number === "SITE 08" ? " labelAbove" : ["PRACTICE · UCLA", "GRILL · Cornell", "GRASP · Penn"].includes(site.shortHost) ? " labelLeft" : ""}`} href={site.hostUrl} key={site.host} style={site.mapPosition} target="_blank" rel="noreferrer" aria-label={`${site.shortHost}, ${site.location}`}>
                    <i aria-hidden="true" />
                    <span><b>{site.shortHost}</b><small>{site.location}</small></span>
                  </a>
                ))}
              </div>
              <aside className="singaporeInset" aria-label="Singapore site map">
                <iframe title="Singapore map showing NUS" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=103.72%2C1.24%2C103.95%2C1.45&amp;layer=mapnik&amp;marker=1.2966%2C103.7764" />
                <a href="#site-09">MAGIC Lab at NUS · Singapore</a>
              </aside>
              </div>
              <div className="partnerMapList">
                {usSites.map((site) => "coHost" in site ? (
                  <div className="partnerMapListItem" key={site.host}>
                    <i aria-hidden="true" /><span><b className="mapMarkerLinks"><a href={site.hostUrl} target="_blank" rel="noreferrer">CDFG</a><em> + </em><a href={site.coHostUrl} target="_blank" rel="noreferrer">Persci</a><em> · MIT</em></b><small>{site.location}</small></span>
                  </div>
                ) : (
                  <a href={site.hostUrl} key={site.host} target="_blank" rel="noreferrer">
                    <i aria-hidden="true" /><span><b>{site.shortHost}</b><small>{site.location}</small></span>
                  </a>
                ))}
                <a href="#site-09"><i aria-hidden="true" /><span><b>{singaporeSite.shortHost}</b><small>{singaporeSite.location}</small></span></a>
              </div>
            </div>
        </div>
      </header>

      <section className="overview" id="overview">
        <div className="shell">
          <div className="sectionHeading centered">
            <p className="eyebrow">OVERVIEW</p>
            <h2>A shared evaluation service<br />for <em>real robots.</em></h2>
            <p className="sectionLead">
              Robotics results are difficult to compare when every lab uses a different
              robot, scene, and protocol. RobotReplica keeps physical benchmark sites
              running so the community can evaluate on consistent hardware and tasks.
            </p>
          </div>
          <div className="overviewGrid">
            <article><span>01</span><h3>Physical benchmark sites</h3><p>Each partner maintains a robot, workspace, task objects, cameras, and an evaluation protocol.</p></article>
            <article><span>02</span><h3>Robot-matched evaluation</h3><p>Partner sites evaluate submitted policies and compatible publicly released policies on matching robot hardware.</p></article>
            <article><span>03</span><h3>Verified leaderboards</h3><p>RobotReplica maintains a board for each benchmark site using verified results from both evaluation paths.</p></article>
          </div>
          <div className="distinction">
            <b>THE ROBOTREPLICA MODEL</b>
            <p>Researchers do not need to rebuild the full benchmark. The benchmark stays at the host site; policies travel to it.</p>
          </div>
        </div>
      </section>

      <section className="sites shell" id="sites">
        <div className="sectionHeading row">
          <div><p className="eyebrow">CURRENT SITES</p><h2>Start with the robot<br />you already <em>use.</em></h2></div>
          <p>Partner teams operate their own hardware, tasks, and evaluation processes. RobotReplica maintains the robot-specific leaderboards.</p>
        </div>
        <div className="siteStack">
          {sites.map((site) => (
            <div className="siteEntry" id={`site-${site.number.slice(-2)}`} key={site.robot}>
            <article className="siteCard">
              <div className={`siteImage${site.image ? " hasImage" : " siteIdentity"}`}>
              {site.image ? <img src={site.image} alt={site.imageAlt} /> : <div><small>{site.location}</small><strong>NUS</strong><small>MAGIC LAB</small></div>}
                <span>{site.number}</span>
                {site.imageCredit ? <a className="imageCredit" href={site.imageCredit[1]}>{site.imageCredit[0]} <Arrow /></a> : null}
              </div>
              <div className="siteInfo">
                <div className="siteStatus"><span className={site.status === "Accepting evaluations" ? "live" : "planned"}>● {site.status}</span><span>{site.location}</span></div>
                <p className="host"><a href={site.hostUrl} target="_blank" rel="noreferrer">{site.host} <Arrow /></a>{"coHost" in site ? <><span className="hostJoin"> + </span><a href={site.coHostUrl} target="_blank" rel="noreferrer">{site.coHost} <Arrow /></a></> : null}</p>
                <h3>{site.robot}</h3>
                <p className="benchmarkName">{site.benchmark}</p>
                <p className="siteDescription">{site.description}</p>
                {site.taskSummary ? (
                  <div className="taskSummary">
                    <p><b>Benchmark tasks</b>{site.taskSummary.intro}</p>
                    <div>{site.taskSummary.groups.map(([label, tasks]) => <span key={label}><strong>{label}</strong><small>{tasks}</small></span>)}</div>
                  </div>
                ) : null}
                <ul>{site.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
                <div className="maintainers">
                  <p>Site maintainers</p>
                  <div className="maintainerList">{site.maintainers.map((person) => (
                    <a className="maintainer" href={person.url} key={person.name} target="_blank" rel="noreferrer">
                      {person.image && <img src={person.image} alt="" />}
                      <span><b>{person.name}</b><small>Profile <Arrow /></small></span>
                    </a>
                  ))}</div>
                </div>
                <div className="siteActions">
                  <a className="button primary" href={site.primary[1]}>{site.primary[0]} <Arrow /></a>
                  <a className={`button ${site.tertiary ? "primary" : "outline"}`} href={site.secondary[1]}>{site.secondary[0]} <Arrow /></a>
                  {site.tertiary ? <a className="button outline" href={site.tertiary[1]}>{site.tertiary[0]} <Arrow /></a> : null}
                </div>
              </div>
            </article>
            {site.robot === "SO-101" ? (
              <section className="siteLeaderboard" id="leaderboards" aria-labelledby="so101-leaderboard-title">
                <div className="leaderboardIntro">
                  <div><p className="eyebrow">LIVE LEADERBOARD</p><h3 id="so101-leaderboard-title">SO-101 · VLA-Replica</h3></div>
                  <p>Average policy success rates across the official benchmark. Ranked by the in-distribution result.</p>
                </div>
                <div className="leaderboardTop" aria-label="Top three SO-101 policies">
                  <div className="leaderboardLabels"><span>Rank / policy</span><span>ID</span><span>OOD</span></div>
                  {so101Leaders.map((result, index) => (
                    <div className="leaderRow" key={result.policy}>
                      <span className="leaderIdentity"><i>{String(index + 1).padStart(2, "0")}</i><b>{result.policy}</b></span>
                      <span><small>ID</small>{result.id}</span>
                      <span><small>OOD</small>{result.ood}</span>
                    </div>
                  ))}
                </div>
                <div className="leaderboardFoot"><span>Top 3 · mean ± std · 3 rounds × 5 scenes</span><a className="button leaderboardButton" href="/vla-replica#leaderboard">View full leaderboard <Arrow /></a></div>
              </section>
            ) : site.robot === "AgileX PiPER" ? (
              <section className="siteLeaderboard" id="piper-leaderboard" aria-labelledby="piper-leaderboard-title">
                <div className="leaderboardIntro">
                  <p className="eyebrow">LIVE LEADERBOARD</p>
                  <h3 id="piper-leaderboard-title">AgileX PiPER · UCLA</h3>
                  <p>Average policy success rates across five benchmark tasks. Ranked by the in-distribution result.</p>
                </div>
                <div className="leaderboardTop" aria-label="Ranked PiPER policies">
                  <div className="leaderboardLabels"><span>Rank / policy</span><span>ID</span><span>OOD</span></div>
                  {piperResults.map(({ model, scores }, index) => {
                    const [id, ood] = scores[scores.length - 1].split(" / ");
                    return (
                      <div className="leaderRow" key={typeof model === "string" ? model : "pi-0.5"}>
                        <span className="leaderIdentity"><i>{String(index + 1).padStart(2, "0")}</i><b>{model}</b></span>
                        <span><small>ID</small>{id}%</span>
                        <span><small>OOD</small>{ood}%</span>
                      </div>
                    );
                  })}
                </div>
                <details className="piperLeaderboardDetails">
                  <summary>View full leaderboard</summary>
                  <div className="piperResultsScroll" tabIndex={0} role="region" aria-label="PiPER results table">
                  <table>
                    <caption>Adaptation-based VLA evaluation. Success rates on a 0–1 scale are shown as in-distribution (ID) / out-of-distribution (OOD).</caption>
                    <thead><tr><th scope="col">Model</th>{piperTasks.map(task => <th key={task} scope="col">{task}</th>)}</tr></thead>
                    <tbody>
                      {piperResults.map(({ model, scores }) => (
                        <tr key={typeof model === "string" ? model : "pi-0.5"}>
                          <th scope="row">{model}</th>
                          {scores.map((score, index) => (
                            <td key={piperTasks[index]}>{score.split(" / ").map(value => Number(value) / 100).join(" / ")}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  </div>
                </details>
              </section>
            ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="homepagePolicies" aria-labelledby="homepage-policies-title">
        <div className="shell homepagePoliciesInner">
          <div>
            <p className="eyebrow">POLICY REGISTRY</p>
            <h2 id="homepage-policies-title">Discover featured<br /><em>robot policies.</em></h2>
          </div>
          <div className="homepagePoliciesBody">
            <p>Explore a curated directory of public robot policies and foundation models. Inclusion is for discovery and does not imply RobotReplica evaluation or hardware compatibility.</p>
            <ul aria-label="Examples from the Policy Registry"><li>Xiaomi-Robotics-1</li><li>Qwen-RobotManip</li><li>GR00T N1.7</li><li>SmolVLA</li></ul>
            <a className="button primary" href="/policies">Explore featured policies <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="process" id="process">
        <div className="shell">
          <div className="sectionHeading centered narrow">
            <p className="eyebrow">SUBMITTED-POLICY WORKFLOW</p>
            <h2>From your model<br />to a <em>verified score.</em></h2>
          </div>
          <div className="steps">
            {steps.map(([number, title, description]) => (
              <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
          <p className="processNote">Evaluation details—policy interface, checkpoints, task coverage, and reporting—are coordinated directly with the selected host site.</p>
        </div>
      </section>

      <section className="buildSite" id="build-a-site">
        <div className="shell">
          <div className="sectionHeading row light">
            <div><p className="eyebrow">PARTNER PLAYBOOK</p><h2>Build a new<br />RobotReplica <em>site.</em></h2></div>
            <p>A partner site turns a robot and workspace into a maintained community benchmark. These five stages provide the starting framework; RobotReplica coordinates details with each host.</p>
          </div>
          <div className="buildSiteFlow">
            {siteBuildingSteps.map(([number, title, description], index) => (
              <article key={number}>
                <div><span>{number}</span><i aria-hidden="true" /></div>
                <div><p>STAGE {index + 1} OF 5</p><h3>{title}</h3><p>{description}</p>{number === "04" ? <a href="/vla-replica#scenes">See VLA-Replica scene references <Arrow /></a> : null}</div>
              </article>
            ))}
          </div>
          <div className="buildSiteCallout">
            <div><span>READY TO HOST?</span><h3>Bring a new robot into the network.</h3><p>Tell us about your organization, robot platform, workspace, and the benchmark tasks you want to develop.</p></div>
            <a className="button buildSiteButton" href="/propose-site">Propose a partner site <Arrow /></a>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <div><a className="brand" href="#top"><i />ROBOT<span>REPLICA</span></a><p>Real robots. Maintained sites. Comparable results.</p></div>
        <div className="footerLinks"><a href="#sites">Current Sites</a><a href="/policies">Policy Registry</a><a href="#build-a-site">Build a Site</a><a href="https://github.com/RobotReplica">GitHub</a><a href="mailto:robotreplica.org@gmail.com">Contact</a></div>
        <div className="footerBottom"><span>© 2026 ROBOTREPLICA</span><span>A JOINT ROBOT MANIPULATION BENCHMARKING EFFORT</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
