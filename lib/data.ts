// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for the site. Edit here; every page reads from it.
// Publication data was compiled from Google Scholar (user=pYbBMHMAAAAJ),
// Nov 2026. Duplicates, editor-only book entries, and records that appear
// misattributed (1993 chemistry abstract, 2000 soil symposium) were removed.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Soumyashree Kar",
  title: "Dr. Soumyashree Kar",
  role: "Assistant Professor",
  dept: "Centre of Studies in Resources Engineering",
  deptShort: "CSRE",
  institute: "Indian Institute of Technology Bombay",
  instituteShort: "IIT Bombay",
  tagline: "Machine learning for living and Earth systems.",
  address: [
    "Centre of Studies in Resources Engineering (CSRE)",
    "Indian Institute of Technology Bombay",
    "Powai, Mumbai 400076",
    "Maharashtra, India",
  ],
  email: "soumyakar@iitb.ac.in",
  links: {
    scholar: "https://scholar.google.com/citations?user=pYbBMHMAAAAJ&hl=en",
    linkedin: "https://www.linkedin.com/in/soumyashree-kar-07b18619a/",
    researchgate: "https://www.researchgate.net/profile/Soumyashree-Kar",
    csre: "https://www.csre.iitb.ac.in/",
    iitb: "https://www.iitb.ac.in/",
  },
  interests: [
    "Machine Learning",
    "Plant Phenomics",
    "Hyperspectral & Environmental Studies",
    "Explainable AI",
    "Time-Series Forecasting",
    "Precision Agriculture",
  ],
};

export const lab = {
  short: "PEARL",
  name: "Precision Analytics and Agri-Intelligence Lab",
  pi: "Dr. Soumyashree Kar",
  home: "CSRE, IIT Bombay",
  mission:
    "PEARL builds machine learning that reads crops, canopies and coastlines through their spectra and signals, so stress, risk and change can be measured before they become visible.",
};

export const metrics = {
  citations: 861,
  citationsSince2021: 818,
  hIndex: 14,
  i10Index: 16,
  asOf: "Nov 2026",
};

/** Citations per year, Google Scholar chart. 2026 is year-to-date. */
export const citationsByYear: { year: number; count: number }[] = [
  { year: 2017, count: 5 },
  { year: 2018, count: 5 },
  { year: 2019, count: 3 },
  { year: 2020, count: 20 },
  { year: 2021, count: 49 },
  { year: 2022, count: 78 },
  { year: 2023, count: 101 },
  { year: 2024, count: 172 },
  { year: 2025, count: 213 },
  { year: 2026, count: 196 },
];

export type ThemeId = "phenomics" | "ocean" | "spectral" | "methods";

export const themes: {
  id: ThemeId;
  index: string;
  title: [string, string];
  short: string;
  lines: [string, string];
  summary: string;
  questions: string[];
  methods: string[];
}[] = [
  {
    id: "phenomics",
    index: "01",
    title: ["Plant", "Phenomics"],
    short: "Plant Phenomics",
    lines: [
      "Crop stress becomes measurable long before it becomes visible.",
      "High-throughput sensing turns canopies into time series.",
    ],
    summary:
      "Building data pipelines and learning systems that read plant behaviour from high-throughput phenotyping platforms, UAV imagery and 3D point clouds. The aim is to quantify transpiration, water-use efficiency, disease severity and stress responses at a scale breeders can act on.",
    questions: [
      "How should we sample a plant over time to capture its response to vapour-pressure deficit?",
      "Can self-supervised models classify pests and diseases with very few labels?",
      "How do we recover 3D crop architecture from noisy, incomplete point clouds?",
      "Can phenotyping knowledge be encoded in ontologies that neural models reason over?",
    ],
    methods: [
      "Temporal HTP pipelines",
      "UAS imagery",
      "3D point clouds",
      "Self-supervised learning",
      "Graph attention networks",
      "Neuro-symbolic AI",
    ],
  },
  {
    id: "ocean",
    index: "02",
    title: ["Ocean", "Intelligence"],
    short: "Ocean Intelligence",
    lines: [
      "Extreme waves are rare events inside continuous signals.",
      "Forecasts are only useful when they carry their own uncertainty.",
    ],
    summary:
      "Deep learning for the marine environment, including short-term wave-height forecasts with uncertainty quantification, vertical ocean-current profiles inferred from surface observations, hypoxia mapping with uncrewed systems, and near-real-time RF pipelines for maritime domain awareness.",
    questions: [
      "How can a model flag extreme wave events hours ahead from buoy data alone?",
      "What do surface characteristics tell us about currents through the water column?",
      "How can uncrewed vehicles and sensor networks map hypoxia in the Gulf of Mexico?",
    ],
    methods: [
      "LSTM ensembles",
      "CNN–LSTM",
      "Uncertainty quantification",
      "Genetic-algorithm classifiers",
      "Transfer learning",
      "Sensor networks",
    ],
  },
  {
    id: "spectral",
    index: "03",
    title: ["Spectral", "Earth"],
    short: "Hyperspectral Earth Observation",
    lines: [
      "Every pixel carries hundreds of narrow bands of evidence.",
      "Unmixing that evidence must remain explainable.",
    ],
    summary:
      "Hyperspectral and SAR remote sensing for water quality, crop characterisation and drought. The work runs from classifying river pollution with Hyperion imagery to explainable spectral unmixing and spatio-temporal fusion that tracks drought-stress anomalies.",
    questions: [
      "Can spaceborne hyperspectral data classify river water pollution reliably?",
      "Which unmixing methods, geometric or deep, can explain what they find?",
      "How do we fuse hyperspectral time series to detect drought anomalies early?",
    ],
    methods: [
      "Hyperspectral unmixing",
      "Polarimetric SAR",
      "Spatio-temporal fusion",
      "Explainable AI",
      "Semantic segmentation",
      "Diffusion models",
    ],
  },
];

export type PubType = "journal" | "conference" | "chapter" | "preprint" | "abstract" | "thesis";

export type Publication = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year?: number;
  cites?: number;
  type: PubType;
  themes: ThemeId[];
  url?: string;
  featured?: boolean;
  /** short lab project name, for active PEARL projects */
  project?: string;
};

const scholarQ = (t: string) =>
  `https://scholar.google.com/scholar?q=${encodeURIComponent(t)}`;
const arxiv = (id: string) => `https://arxiv.org/abs/${id}`;

const raw: Publication[] = [
  {
    id: "cas-2024",
    title: "Cyber-agricultural systems for crop breeding and sustainable production",
    authors: "S Sarkar, B Ganapathysubramanian, A Singh, F Fotouhi, S Kar, et al.",
    venue: "Trends in Plant Science 29(2), 130–149",
    year: 2024, cites: 134, type: "journal", themes: ["phenomics", "methods"], featured: true,
  },
  {
    id: "ts-agromet-2021",
    title:
      "Time series forecasting of univariate agrometeorological data: A comparative performance evaluation via one-step and multi-step ahead forecasting strategies",
    authors: "S Suradhaniwar, S Kar, SS Durbha, A Jagarlapudi",
    venue: "Sensors 21(7), 2430",
    year: 2021, cites: 115, type: "journal", themes: ["methods", "phenomics"],
  },
  {
    id: "uas-2023",
    title: "Unoccupied aerial systems imagery for phenotyping in cotton, maize, soybean, and wheat breeding",
    authors: "AW Herr, A Adak, ME Carroll, D Elango, S Kar, C Li, SE Jones, AH Carter, et al.",
    venue: "Crop Science 63(4), 1722–1749",
    year: 2023, cites: 102, type: "journal", themes: ["phenomics", "spectral"], featured: true,
  },
  {
    id: "uav-2019",
    title: "Precision agriculture and unmanned aerial vehicles (UAVs)",
    authors: "R Raj, S Kar, R Nandan, A Jagarlapudi",
    venue: "Unmanned Aerial Vehicle: Applications in Agriculture and Environment (Springer), 7–23",
    year: 2019, cites: 95, type: "chapter", themes: ["phenomics", "spectral"],
  },
  {
    id: "vpd-2020",
    title:
      "Automated discretization of ‘transpiration restriction to increasing VPD’ features from outdoors high-throughput phenotyping data",
    authors: "S Kar, R Tanaka, LB Korbu, J Kholová, H Iwata, SS Durbha, et al.",
    venue: "Plant Methods 16(1), 140",
    year: 2020, cites: 42, type: "journal", themes: ["phenomics", "methods"], featured: true,
  },
  {
    id: "hyperion-2016",
    title: "Classification of river water pollution using Hyperion data",
    authors: "S Kar, VS Rathore, R Sharma, SK Swain",
    venue: "Journal of Hydrology 537, 221–233",
    year: 2016, cites: 40, type: "journal", themes: ["spectral"], featured: true,
  },
  {
    id: "ssl-pests-2023",
    title: "Self-supervised learning improves classification of agriculturally important insect pests in plants",
    authors: "S Kar, K Nagasubramanian, D Elango, ME Carroll, CA Abel, A Nair, et al.",
    venue: "The Plant Phenome Journal 6(1), e20079",
    year: 2023, cites: 35, type: "journal", themes: ["phenomics", "methods"], featured: true,
  },
  {
    id: "et-ensemble-2021",
    title:
      "An ensemble machine learning approach for determination of the optimum sampling time for evapotranspiration assessment from high-throughput phenotyping data",
    authors: "S Kar, VK Purbey, S Suradhaniwar, LB Korbu, J Kholová, SS Durbha, et al.",
    venue: "Computers and Electronics in Agriculture 182, 105992",
    year: 2021, cites: 31, type: "journal", themes: ["phenomics", "methods"],
  },
  {
    id: "xwavenet-2024",
    title:
      "XWaveNet: Enabling uncertainty quantification in short-term ocean wave height forecasts and extreme event prediction",
    authors: "S Kar, JR McKenna, V Sunkara, R Coniglione, S Stanic, L Bernard",
    venue: "Applied Ocean Research 148, 103994",
    year: 2024, cites: 29, type: "journal", themes: ["ocean", "methods"], featured: true,
  },
  {
    id: "geoicdt-2018",
    title: "Geo-ICDTs: Principles and applications in agriculture",
    authors: "S Suradhaniwar, S Kar, R Nandan, R Raj, A Jagarlapudi",
    venue: "Geospatial Technologies in Land Resources Mapping, Monitoring and Management (Springer)",
    year: 2018, cites: 27, type: "chapter", themes: ["phenomics", "spectral"],
  },
  {
    id: "spatemhtp-2020",
    title:
      "SpaTemHTP: A data analysis pipeline for efficient processing and utilization of temporal high-throughput phenotyping data",
    authors: "S Kar, V Garin, J Kholová, V Vadez, SS Durbha, R Tanaka, H Iwata, et al.",
    venue: "Frontiers in Plant Science 11, 552509",
    year: 2020, cites: 25, type: "journal", themes: ["phenomics"],
  },
  {
    id: "ssl-aifs-2021",
    title: "Self-supervised learning improves agricultural pest classification",
    authors: "S Kar, K Nagasubramanian, D Elango, A Nair, DS Mueller, ME O'Neal, et al.",
    venue: "AI for Agriculture and Food Systems (AIAFS)",
    year: 2021, cites: 23, type: "conference", themes: ["phenomics", "methods"],
  },
  {
    id: "gulf-2023",
    title: "The Gulf of Mexico in trouble: Big data solutions to climate change science",
    authors: "V Sunkara, J McKenna, S Kar, I Iliev, DN Bernstein",
    venue: "Frontiers in Marine Science 10, 1075822",
    year: 2023, cites: 20, type: "journal", themes: ["ocean"],
  },
  {
    id: "drl-2024",
    title:
      "Deep learning and reinforcement learning methods for advancing sustainable agricultural and natural resource management",
    authors: "S Kar, J Adinarayana",
    venue: "Harnessing Data Science for Sustainable Agriculture and Natural Resource Management (Springer)",
    year: 2024, cites: 14, type: "chapter", themes: ["methods", "phenomics"],
  },
  {
    id: "sorghum-2026",
    title:
      "Large variations in the transpiration of sorghum canopies under high evaporative demand are positively related to water use efficiency",
    authors: "R Pilloni, K Aparna, Z El Ghazzal, S Kar, A Hajjarpoor, W Xue, P Affortit, et al.",
    venue: "Plant, Cell & Environment 49(3), 1544–1560",
    year: 2026, cites: 11, type: "journal", themes: ["phenomics"],
  },
  {
    id: "datamgmt-2020",
    title: "Improving data management and decision-making in precision agriculture",
    authors: "S Kar, R Nandan, R Raj, S Suradhaniwar, J Adinarayana",
    venue: "Improving Data Management and Decision Support Systems in Agriculture (Burleigh Dodds), 135–156",
    year: 2020, cites: 9, type: "chapter", themes: ["phenomics"],
  },
  {
    id: "currents-2023",
    title:
      "Forecasting vertical profiles of ocean currents from surface characteristics: A multivariate multi-head convolutional neural network–long short-term memory approach",
    authors: "S Kar, JR McKenna, G Anglada, V Sunkara, R Coniglione, S Stanic, L Bernard",
    venue: "Journal of Marine Science and Engineering 11(10), 1964",
    year: 2023, cites: 6, type: "journal", themes: ["ocean", "methods"], featured: true,
  },
  {
    id: "wave-lstm-2022",
    title:
      "Multi-step ahead wave forecasting and extreme event prediction from buoy data using an ensemble of LSTM and genetic algorithm-aided classification model",
    authors: "S Kar, J McKenna, V Sunkara, S Stanic, L Bernard",
    venue: "OCEANS 2022, Hampton Roads, 1–7",
    year: 2022, cites: 5, type: "conference", themes: ["ocean", "methods"],
  },
  {
    id: "touzi-2017",
    title: "Temporal analysis of Touzi parameters for wheat crop characterization using L-band AgriSAR 2006 data",
    authors: "S Kar, D Mandal, A Bhattacharya, J Adinarayana",
    venue: "IEEE International Geoscience and Remote Sensing Symposium (IGARSS)",
    year: 2017, cites: 5, type: "conference", themes: ["spectral", "phenomics"],
  },
  {
    id: "et-multiscale-2020",
    title: "Multi-scale time series analysis of evapotranspiration for high-throughput phenotyping frequency optimization",
    authors: "S Kar, R Tanaka, H Iwata, J Kholová, SS Durbha, J Adinarayana, V Vadez",
    venue: "IEEE Latin American GRSS & ISPRS Remote Sensing Conference (LAGIRS), 98–103",
    year: 2020, cites: 4, type: "conference", themes: ["phenomics", "methods"],
  },
  {
    id: "blue-economy-2023",
    title: "Maritime workforce training for the new Blue Economy",
    authors: "JR McKenna, V Sunkara, S Kar, C Schmachtenberger, A Arguelles, et al.",
    venue: "OCEANS 2023 – MTS/IEEE U.S. Gulf Coast, 1–5",
    year: 2023, cites: 3, type: "conference", themes: ["ocean"],
  },
  {
    id: "seagan-2026",
    title: "SEAGAN: Domain-Specific and Edge-Aware Graph Attention Network for Dynamic Plant Processes",
    authors: "A Srivastava, S Kar",
    venue: "arXiv:2606.19623",
    year: 2026, cites: 1, type: "preprint", themes: ["phenomics", "methods"],
    url: arxiv("2606.19623"), project: "SEAGAN",
  },
  {
    id: "rf-2022",
    title: "Near real-time radio frequency (RF) data analysis pipeline for aiding marine domain awareness and surveillance",
    authors: "S Kar, V Sunkara, J McKenna, S Stanic, L Bernard",
    venue: "OCEANS 2022, Hampton Roads, 1–8",
    year: 2022, cites: 1, type: "conference", themes: ["ocean"],
  },
  {
    id: "pointcloud-2026",
    title: "Denoising-Aware Temporal Point Cloud Completion for 3D Crop Architecture Recovery and Phenotypic Trait Extraction",
    authors: "M Mittal, S Kar",
    venue: "arXiv:2608.28343",
    year: 2026, type: "preprint", themes: ["phenomics", "methods"],
    url: arxiv("2608.28343"), project: "Temporal point-cloud completion",
  },
  {
    id: "phenointel-2026",
    title: "PhenoIntel: A Lifecycle-Aligned Multi-Agent Web Application for Verified, Accessible Plant Phenotype Analysis",
    authors: "N SV, S Kar",
    venue: "arXiv:2608.27999",
    year: 2026, type: "preprint", themes: ["phenomics", "methods"],
    url: arxiv("2608.27999"), project: "PhenoIntel",
  },
  {
    id: "unmixing-2026",
    title: "Hyperspectral Unmixing Algorithms with Explainability: An Assessment of Geometric and Deep Learning Methods",
    authors: "UA Gupta, S Kar",
    venue: "IGARSS 2026 – IEEE International Geoscience and Remote Sensing Symposium",
    year: 2026, type: "conference", themes: ["spectral", "methods"], project: "Explainable spectral unmixing",
  },
  {
    id: "diffseg-2026",
    title: "Perturbation-Aware Diffusion-Guided Hybrid Segmentation for Robust and Annotation-Efficient Plant Stress Phenotyping",
    authors: "G Chaurakoti, S Kar",
    venue: "arXiv:2607.23680",
    year: 2026, type: "preprint", themes: ["phenomics", "methods"],
    url: arxiv("2607.23680"), project: "Diffusion-guided stress segmentation",
  },
  {
    id: "stspec-2026",
    title: "Deep Spatio-Temporal-Spectral Learning from 3D Point Clouds for Plant Stress Phenotyping",
    authors: "A Sharma, S Kar",
    venue: "International Conference on Machine Intelligence for GeoAnalytics and Remote Sensing (MIGARS) 2026",
    year: 2026, type: "conference", themes: ["phenomics", "spectral"], project: "4D spectral point clouds",
  },
  {
    id: "stressidx-2026",
    title: "Pixel-Precise Explainable Stress Indexing: A Semantic Segmentation Framework for Disease Severity Quantification in Field Crops",
    authors: "R Kumar, S Kar",
    venue: "arXiv:2607.06585",
    year: 2026, type: "preprint", themes: ["phenomics", "methods"],
    url: arxiv("2607.06585"), project: "Explainable stress indexing",
  },
  {
    id: "phenonest-2026",
    title: "PhenoNEST: A Neuro-Symbolic Framework for Ontology-Aware Multimodal Plant Phenotyping and Trait Discovery",
    authors: "J Ghadge, S Kar, SS Durbha",
    venue: "arXiv:2607.03245",
    year: 2026, type: "preprint", themes: ["phenomics", "methods"],
    url: arxiv("2607.03245"), project: "PhenoNEST",
  },
  {
    id: "drought-2025",
    title: "Assessment of Spatio-Temporal Dynamics of Drought Stress Anomalies Using Hyperspectral Imagery Fusion",
    authors: "P Choudhary, R Dhumal, S Kar",
    venue: "ISPRS Annals of the Photogrammetry, Remote Sensing and Spatial Information Sciences",
    year: 2025, type: "conference", themes: ["spectral", "phenomics"], project: "Drought anomaly fusion",
  },
  {
    id: "seasit-2024",
    title: "Identifying Multi-Class Objects Using Deep Transfer Learning for Enhanced Sea Situational Awareness",
    authors: "E Drouin, S Kar, J McKenna, S Lee",
    venue: "Ocean Sciences Meeting 2024",
    year: 2024, type: "abstract", themes: ["ocean", "methods"],
  },
  {
    id: "hypoxia-2023",
    title: "Uncrewed Systems Hypoxia Mapping in the Northern Gulf of Mexico",
    authors: "JR McKenna, S Kar, V Sunkara, L Bernard, W Rippy, J Cousino",
    venue: "OCEANS 2023 – MTS/IEEE U.S. Gulf Coast, 1–6",
    year: 2023, type: "conference", themes: ["ocean"],
  },
  {
    id: "adcp-2022",
    title: "Predictive Analysis of Climate Change Implications from Legacy ADCP Data using Ensemble Learning",
    authors: "S Kar, K Weathers, A Copeland, V Sunkara, J McKenna, PL Hoffman",
    venue: "AGU Fall Meeting 2022, OS36A-07",
    year: 2022, type: "abstract", themes: ["ocean", "methods"],
  },
  {
    id: "waterq-2022",
    title:
      "Observations and Predictions of Water Quality Using Long Endurance Hybrid Unmanned Maritime Vehicles and an Underwater Sensor Network",
    authors: "V Sunkara, S Kar, J McKenna, W Rippy, SD Howden, J Coleman, et al.",
    venue: "Frontiers in Hydrology Meeting 2022",
    year: 2022, type: "abstract", themes: ["ocean"],
  },
  {
    id: "phd-thesis",
    title: "High throughput plant phenotyping for enhanced precision of water stress resistant crop selection",
    authors: "S Kar",
    venue: "Ph.D. Thesis, Indian Institute of Technology Bombay",
    type: "thesis", themes: ["phenomics"],
  },
];

export const publications: Publication[] = raw.map((p) => ({
  ...p,
  url: p.url ?? scholarQ(p.title),
}));

export const pubTypeLabel: Record<PubType, string> = {
  journal: "Journal",
  conference: "Conference",
  chapter: "Book chapter",
  preprint: "Preprint",
  abstract: "Abstract",
  thesis: "Thesis",
};

/** Research arc reconstructed from publication record and co-author affiliations. */
export const trajectory = [
  {
    span: "2016–2021",
    place: "IIT Bombay · ICRISAT · Univ. of Tokyo",
    focus: "Doctoral research on high-throughput plant phenotyping and water-stress traits, with collaborators at ICRISAT and the University of Tokyo.",
  },
  {
    span: "2021–2024",
    place: "Iowa State University",
    focus: "Cyber-agricultural systems, self-supervised pest classification and UAS phenotyping for crop breeding.",
  },
  {
    span: "2022–2024",
    place: "University of Southern Mississippi",
    focus: "Ocean intelligence, including wave and current forecasting, hypoxia mapping and maritime domain awareness in the Gulf of Mexico.",
  },
  {
    span: "Now",
    place: "CSRE, IIT Bombay",
    focus: "Assistant Professor and founder of PEARL: AI for plant phenomics, hyperspectral sensing and Earth-system time series.",
  },
];

export const collaborators = [
  "IIT Bombay",
  "ICRISAT",
  "University of Tokyo",
  "Iowa State University",
  "University of Southern Mississippi",
];

export const teachingAreas = [
  {
    code: "T/01",
    title: "Machine Learning for Remote Sensing",
    body: "Supervised, self-supervised and explainable models for multispectral, hyperspectral and SAR imagery, from preprocessing to evaluation.",
  },
  {
    code: "T/02",
    title: "Time-Series Analysis for Earth Systems",
    body: "Forecasting environmental signals with statistical baselines, LSTMs and hybrid deep models, including uncertainty estimates and extreme-event detection.",
  },
  {
    code: "T/03",
    title: "Hyperspectral Image Analysis",
    body: "Spectral signatures, dimensionality reduction, unmixing and classification for water, vegetation and soil applications.",
  },
  {
    code: "T/04",
    title: "Data Science for Agriculture",
    body: "Phenotyping pipelines, sensor data management and decision support systems for precision agriculture.",
  },
];

export const openings = [
  {
    id: "phd",
    tag: "Open",
    title: "Ph.D. positions",
    when: "Autumn 2026 admission cycle",
    body:
      "Doctoral positions at CSRE on AI methods for plant phenotyping, precision agriculture and hyperspectral remote sensing. Applicants need a strong foundation in machine learning or remote sensing and curiosity about living systems.",
  },
  {
    id: "masters",
    tag: "Rolling",
    title: "M.Tech / dual-degree projects",
    when: "IIT Bombay students",
    body:
      "Thesis projects on point clouds, explainable segmentation, graph neural networks for plant processes, neuro-symbolic phenotyping and multi-agent tools for phenotype analysis.",
  },
  {
    id: "ra",
    tag: "As funded",
    title: "Research assistants & project staff",
    when: "Announced on funded projects",
    body:
      "Project positions open when sponsored projects begin. They suit graduates with experience in Python, deep learning frameworks and geospatial data.",
  },
  {
    id: "intern",
    tag: "Limited",
    title: "Research internships",
    when: "Summer · short-term",
    body:
      "A small number of internships for motivated undergraduates with prior ML or remote sensing projects. Applicants should already have a specific idea that matches a current direction of PEARL.",
  },
];

export const faqs = [
  {
    q: "How do I apply for a Ph.D. at PEARL?",
    a: "Apply through the official IIT Bombay postgraduate admissions process and select CSRE. Email beforehand with a short statement of interest that names a direction from the Research page.",
  },
  {
    q: "What background do I need?",
    a: "Engineering, computer science, agriculture, geoinformatics, environmental or ocean sciences all fit. Applicants should be comfortable with Python, linear algebra and statistics, and have built at least one ML project end-to-end.",
  },
  {
    q: "What should my email include?",
    a: "Your CV, transcripts, one paragraph on a research problem you want to work on, and links to code or prior work. Please use the subject line “[Prospective · Ph.D. / M.Tech / Intern] Your Name”.",
  },
  {
    q: "Do you take remote interns?",
    a: "Rarely. Priority goes to students who can work on campus with PEARL's sensors, compute and field data.",
  },
];
