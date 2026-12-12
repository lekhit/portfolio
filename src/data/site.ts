// Everything personal on the site lives in this file.

export const link = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const site = {
  name: 'Lekhit Borole',
  description:
    'Lekhit Borole is a computer science graduate student at UC Davis working on LLM inference, GPU programming and data systems.',
  github: 'https://github.com/lekhit',
  linkedin: 'https://www.linkedin.com/in/lekhit',
  // Add a public address here and it appears in the footer of every page.
  email: '',
};

export interface Project {
  name: string;
  when: string;
  figure: string;
  figureNote: string;
  text: string;
  tech: string;
  links: { label: string; href: string }[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: 'SysQL static analyzer',
    when: 'Fall 2026, with Shray Arora',
    figure: '60%',
    figureNote: 'of 10,000 random test queries answered without opening the log, none of them wrongly',
    text: 'SysQL is a small query language for recording which programs run on a Linux machine, using filters compiled into the kernel. Shray built the language and the recorder. I built the analyzer that reads those compiled filters and proves when a query cannot have an answer, so the data never has to be read.',
    tech: 'Rust, eBPF, bpftrace',
    links: [
      { label: 'Code', href: 'https://github.com/shrayarora8/sysql' },
      { label: 'How the analyzer works', href: 'https://github.com/shrayarora8/sysql/blob/master/ANALYZER.md' },
    ],
    featured: true,
  },
  {
    name: 'Learning to forget',
    when: 'Spring 2026',
    figure: '0.93',
    figureNote: 'F1 score from a 4,289-parameter network predicting which tokens are worth keeping',
    text: 'A language model’s key-value cache grows with every token it reads. I tested whether a tiny network can learn which cached tokens still matter, so the rest can be dropped. I compared four designs on recorded attention traces. A small MLP did best, and a 17-parameter perceptron borrowed from CPU branch prediction did not keep up.',
    tech: 'Python, PyTorch',
    links: [{ label: 'Code and results', href: 'https://github.com/lekhit/learning-to-forget' }],
    featured: true,
  },
  {
    name: 'Metabud',
    when: 'May 2026, team project',
    figure: '1st',
    figureNote: 'place, UC Davis AIFS x Meta Wearables Hackathon',
    text: 'An assistant for Meta’s AI glasses. I built the pipeline that logs and processes images, text and audio from the wearer’s device, inside the tight hardware limits of something you wear on your face.',
    tech: 'Swift, Meta Wearables toolkit',
    links: [],
    featured: true,
  },
  {
    name: 'Vision for farm robots',
    when: 'May to September 2026, UC Davis research',
    figure: '30 fps',
    figureNote: 'is all the camera gives you, so the estimate has to adapt to what it misses',
    text: 'As a graduate student researcher I worked on pipelines that let agricultural robots track fruit and estimate its volume from camera and depth data, in scenes that are noisy and never hold still.',
    tech: 'SAM-3, Gaussian splatting, LiDAR',
    links: [{ label: 'Fruit tracking code', href: 'https://github.com/lekhit/fruit-picker' }],
    featured: true,
  },
  {
    name: 'mySLM and myTorch',
    when: 'Fall 2025',
    figure: 'C++',
    figureNote: 'from the tensor library up, with no ML framework underneath',
    text: 'A GPT-style language model trained on Shakespeare, running on a tensor library I also wrote. myTorch has CPU and CUDA backends, layers, a loss and an optimizer.',
    tech: 'C++17, CUDA',
    links: [
      { label: 'mySLM', href: 'https://github.com/lekhit/mySLM' },
      { label: 'myTorch', href: 'https://github.com/lekhit/myTorch' },
    ],
  },
  {
    name: 'Teaching a small model where to look',
    when: 'May 2026',
    figure: '39 s',
    figureNote: 'to solve one 13,546-token log search on an 11 GB GPU that ran out of memory reading it whole',
    text: 'I fine-tuned only the MLP layers of a 3B model so it opens log files one at a time instead of loading them all. It is one test task, so treat it as a promising sign and not a benchmark.',
    tech: 'Python, QLoRA, Qwen2.5',
    links: [{ label: 'Code and paper', href: 'https://github.com/lekhit/mlp-cognitive-heuristics' }],
  },
  {
    name: 'Hierarchical AllReduce for vLLM',
    when: 'March 2026',
    figure: '3',
    figureNote: 'phases: sum inside each machine, exchange between machines, broadcast back',
    text: 'A draft implementation of multi-machine communication for vLLM that keeps most traffic on the fast links inside each machine. The pull request was closed for inactivity in September 2026 and was not merged.',
    tech: 'CUDA, C++, Python',
    links: [{ label: 'Pull request', href: 'https://github.com/vllm-project/vllm/pull/36834' }],
  },
  {
    name: 'HOPE',
    when: 'June 2026, UC Berkeley AI Hackathon',
    figure: '3 min',
    figureNote: 'conversation, designed to replace a paper needs-assessment form',
    text: 'A prototype that lets people displaced by war speak about what they lost and what they can do, then turns that into records aid agencies can search.',
    tech: 'Python, FastAPI, Redis, Deepgram',
    links: [{ label: 'Code', href: 'https://github.com/lekhit/HOPE' }],
  },
];

export const earlier = [
  { name: 'AI search engine', text: 'Sentence search in C++ using particle swarm optimization and A*.', href: 'https://github.com/lekhit/AI-search-engine' },
  { name: 'PyHtml compiler', text: 'Compiles HTML with embedded Python into static pages, written in C++.', href: 'https://github.com/lekhit/PyHtml-Compiler-Cpp' },
  { name: 'neural-network-cpp', text: 'My first neural network from scratch, before myTorch.', href: 'https://github.com/lekhit/neural-network-cpp' },
];

export const papers = [
  {
    title: 'Teaching a small model where to look',
    text: 'Write-up of the MLP-only fine-tuning experiment. Self-published, not peer reviewed.',
    href: 'https://github.com/lekhit/mlp-cognitive-heuristics/blob/main/mlp_heuristic_paper.pdf',
  },
  {
    title: 'Learning to forget: research report',
    text: 'The reasoning behind per-head cache eviction and the experiments I planned around it.',
    href: 'https://github.com/lekhit/learning-to-forget/blob/main/research_report.md',
  },
];

export const experience = [
  {
    role: 'Graduate student researcher, machine learning and robotics',
    place: 'UC Davis',
    when: 'May to Sep 2026',
    points: ['Built vision pipelines that track fruit and estimate volume for agricultural robots.'],
  },
  {
    role: 'Researcher, LLM inference',
    place: 'UC Davis',
    when: 'Jan to Apr 2026',
    points: [
      'Studied how to merge precomputed caches for agent skills into a running model.',
      'Compared the cache eviction strategies in vLLM and SGLang for throughput and latency.',
    ],
  },
  {
    role: 'Software development engineer',
    place: 'Zeta, Bangalore',
    when: 'Jul 2024 to Jul 2025',
    points: [
      'Took report processing from a first version to a distributed system on Spark and Flink.',
      'Built a streaming converter for large CSV, PDF, XLSX and JSON reports, which ended the out-of-memory failures.',
      'Brought production incidents down from a dozen or more a week to about two.',
      'Halved Redshift query time by removing redundant reads.',
    ],
  },
  {
    role: 'Software development engineer, intern',
    place: 'Zeta, Bangalore',
    when: 'Jan to Jul 2024',
    points: [
      'Led a move from AWS S3 to internal storage that cut costs by 40% with no downtime.',
      'Raised unit, integration and API test coverage to 95%.',
    ],
  },
];

export const education = [
  { school: 'University of California, Davis', what: 'MS, Computer Science', when: '2025 to 2027' },
  { school: 'University of California, Berkeley', what: 'Visiting graduate student, intercampus exchange', when: 'Fall 2026' },
  { school: 'National Institute of Technology Hamirpur', what: 'Bachelor’s, Computer Science and Engineering', when: '2020 to 2024' },
];
