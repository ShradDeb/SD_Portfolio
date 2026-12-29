// Everything that changes month to month lives in this file.
// To post an update, add a line at the top of "updates". To add a project, add an entry to "projects".
window.SITE = {
  updated: "December 2026",

  updates: [
    ["Dec 2026", "Built a PDF question-answering prototype that cites the page behind each answer.", "#pdf-rag"],
    ["Oct 2026", "ColdChain Guardian took 2nd place in the AWS challenge after a 30-hour build.", "#coldchain"],
    ["Fall 2026", "Reproduced NN-Steiner, an AAAI 2024 chip-routing method, with a three-person team.", "#nn-steiner"],
    ["Aug 2026", "Started the M.S. in Artificial Intelligence at San José State University.", "#education"]
  ],

  // figure types: bars [label, value, shown value], steps [text], scale = value of a full-width bar
  projects: [
    {
      id: "nn-steiner", title: "NN-Steiner: neural routing for chips", when: "Fall 2026", where: "San José State, team of three",
      lead: "Joining a chip’s pins with the least wire is the rectilinear Steiner minimum tree problem. The team reproduced an AAAI 2024 method that mixes a neural network with a classical algorithm, and I led evaluation and benchmarking.",
      points: [
        "Evaluated quadtree partitioning, portal prediction and GeoSteiner refinement.",
        "Compared wirelength against the GeoSteiner, FLUTE and REST baselines.",
        "Examined a 0.90 prediction threshold where the paper used 0.95, and documented what made the result hard to reproduce.",
        "Investigated extensions that balance wirelength with congestion and delay."
      ],
      figure: { type: "bars", title: "Wirelength above optimal (lower is better)", scale: 3, rows: [["Team reproduction", 2.73, "2.73%"], ["Published paper", 2.65, "2.65%"]] },
      stack: ["Neural combinatorial optimization", "GeoSteiner", "FLUTE", "REST"]
    },
    {
      id: "coldchain", title: "ColdChain Guardian: safe insulin in a power cut", when: "Oct 2026", where: "AWS hackathon, team of four",
      lead: "An LLM decision-support prototype, built in just over 30 hours, that helps pharmacists and patients protect and find insulin during an outage. It earned 2nd place in the AWS challenge.",
      points: [
        "Joined pharmacist and patient workflows, an AI chatbot and map-based pharmacy navigation in one app.",
        "Designed the guardrails that decide what the assistant may say and when it must hand over."
      ],
      figure: { type: "steps", title: "What the guardrails do", rows: ["Ground answers in verified storage guidance", "Flag claims the guidance does not support", "Limit exposure of patient data", "Escalate unsafe decisions"] },
      stack: ["Amazon Bedrock", "Python", "Streamlit", "AWS Kiro"]
    },
    {
      id: "pdf-rag", title: "PDF question answering with RAG", when: "Dec 2026", where: "Freelance project",
      lead: "A retrieval-augmented prototype that answers questions about a PDF and shows its evidence, with page-level citations beside the retrieved text.",
      points: [
        "Runs Qwen2.5 through Hugging Face Transformers and PyTorch, with fallback between GPU and CPU models.",
        "Serves the whole flow through a Gradio interface."
      ],
      figure: { type: "steps", title: "From file to answer", rows: ["Extract text from the PDF", "Split into overlapping, token-aware chunks", "Embed with MiniLM in 384 dimensions", "Retrieve the top matches by cosine similarity", "Answer with Qwen2.5 and cite the page"] },
      stack: ["Python", "PyTorch", "Hugging Face", "MiniLM", "Qwen2.5", "Gradio"]
    },
    {
      id: "emotion", title: "Fine-grained emotion in app reviews", when: "Fall 2026", where: "San José State",
      lead: "A reproduction of a published NLP study that assigns several emotions to one sentence, using 1,112 review sentences from 257 apps.",
      points: [
        "Audited label distributions and multi-label annotations before modelling.",
        "Built TF-IDF features with one-vs-rest logistic regression and SVM classifiers, tuned by grid search.",
        "Swept decision thresholds from 0.10 to 0.90 to study class imbalance. The gap between the two scores shows how much the rare emotions suffer."
      ],
      figure: { type: "bars", title: "Logistic regression baseline, held-out F1", scale: 1, rows: [["Micro-F1", 0.51, "0.51"], ["Macro-F1", 0.30, "0.30"]] },
      stack: ["scikit-learn", "TF-IDF", "Logistic regression", "SVM"]
    }
  ],

  more: [
    ["Movie recommendation system", "Capstone, Jul 2025", "End-to-end Python pipeline comparing collaborative filtering with content-based methods. Tuned on RMSE, precision and recall, with a look at cold-start and sparsity limits."],
    ["Device placement with reinforcement learning", "Literature review, Fall 2026", "Review of the ICML 2017 Google Brain paper in which a learned policy places TensorFlow operations across CPU and GPU better than hand-crafted heuristics."]
  ],

  jobs: [
    { org: "Mercor", role: "Analytics Engineer", when: "Jul 2025 – Aug 2026", stat: "+15%", what: "diagnostic vision model accuracy",
      points: ["Audited X-ray and clinical imaging training data for quality and annotation consistency, reducing labeling inconsistencies 30%.",
        "Designed LLM evaluation rubrics and reviewer calibration workflows for repeatable model assessments.",
        "Ran A/B tests and quasi-experiments on ranking algorithms, improving match-quality scores 18%.",
        "Built dbt models and self-service dashboards, reducing query latency 55%."] },
    { org: "WeVote", role: "Program Manager, Data Analytics", when: "Apr 2024 – Jul 2025", stat: "+25%", what: "voter outreach",
      points: ["Owned the analytics roadmap, KPI definitions and dashboards for civic engagement programs.",
        "Automated end-to-end pipelines in Python, SQL and Tableau, raising data quality 40% and workflow efficiency 70%."] },
    { org: "Micron Technology", role: "Data Analyst, Process Control Systems", when: "Feb 2022 – Mar 2024", stat: "−20%", what: "tool failures, across 30+ wet-process tools",
      points: ["Deployed and maintained fault-detection models, increasing uptime 15% through proactive monitoring.",
        "Applied statistical process control and run-to-run control to find equipment anomalies and support predictive maintenance.",
        "Wrote Python and BigQuery scripts on GCP that cut manual work 50% and improved yield 10%.",
        "Led 25+ partnerships with data science, manufacturing and operations, improving operational efficiency 15%."] },
    { org: "Micron Technology", role: "Process Control Analyst Intern", when: "May – Aug 2021", stat: "+8%", what: "yield",
      points: ["Analyzed die and wafer data for early signs of manufacturing failure.",
        "Used t-tests and JMP Pro to find equipment failure patterns, reducing machine failures 15% and raising productivity 10%."] },
    { org: "Philips", role: "Product Lifecycle Engineer", when: "Jun 2015 – Mar 2019", stat: "", what: "",
      points: ["Supported deployment, maintenance and troubleshooting of devices in clinical environments.",
        "Worked with R&D and field teams to trace recurring device failures to root causes and correct them."] }
  ],

  skills: [
    ["Machine learning", "Classification, regression, anomaly detection, predictive maintenance, NLP, recommender systems, feature engineering, hyperparameter tuning"],
    ["Deep learning and generative AI", "CNNs, RNNs and LSTMs, Transformers, reinforcement learning, computer vision, LLM evaluation, prompt engineering, AI guardrails"],
    ["Languages and frameworks", "Python, SQL, PyTorch, TensorFlow, scikit-learn, pandas, NumPy, Git"],
    ["Data and cloud", "AWS Bedrock, GCP BigQuery, dbt, Airflow, Tableau, ETL, data modeling, data validation"],
    ["Experimentation", "A/B testing, hypothesis testing, statistical analysis, benchmarking"],
    ["Leading the work", "Analytics roadmaps, KPI definition, stakeholder management, project delivery, technical communication"]
  ],

  education: [
    ["M.S., Artificial Intelligence", "San José State University", "Aug 2026 – May 2028 (expected)"],
    ["M.S., Electrical & Computer Engineering", "University of Texas at Dallas", "2021"],
    ["B.Tech., Electrical & Controls Engineering", "ITER, India", "2015"],
    ["Machine Learning certification", "Stanford Online, Coursera", "Feb 2025"],
    ["Data Analytics certification", "Springboard", "Jul 2024"]
  ]
};
