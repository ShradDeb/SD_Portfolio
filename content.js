// Everything that changes month to month lives in this file.
// To post an update, add a line at the top of "updates". To add a project, add an entry to "projects".
window.SITE = {
  updated: "December 2026",

  // Where "Book a 1:1" requests are sent: the address of a form service or your own endpoint that accepts a JSON POST.
  // While this is empty, the form opens a filled-in email draft for the visitor to send.
  bookingEndpoint: "",

  updates: [
    ["Dec 2026", "Built a PDF question-answering prototype that cites the page behind each answer.", "#pdf-rag"],
    ["Oct 2026", "ColdChain Guardian took 2nd place in the AWS challenge after a 30-hour build.", "#coldchain"],
    ["Fall 2026", "Reproduced NN-Steiner, an AAAI 2024 chip-routing method, with a three-person team.", "#nn-steiner"],
    ["Aug 2026", "Started the M.S. in Artificial Intelligence at San José State University.", "#education"]
  ],

  // shape is the particle drawing beside the project: chip, vial, pages or clusters
  // stats: up to two [figure, what it measures]
  projects: [
    {
      id: "nn-steiner", shape: "chip", title: "Neural routing for chips", when: "NN-Steiner, Fall 2026. San José State, team of three",
      lead: "Joining a chip’s pins with the least wire is a famously hard problem. My team reproduced an AAAI 2024 method that pairs a neural network with a classical algorithm. I led evaluation and benchmarking.",
      stats: [["2.73%", "above optimal wirelength, our reproduction"], ["2.65%", "above optimal, as published"]],
      points: [
        "Evaluated quadtree partitioning, portal prediction and GeoSteiner refinement.",
        "Compared wirelength against the GeoSteiner, FLUTE and REST baselines.",
        "Examined a 0.90 prediction threshold where the paper used 0.95, and documented what made the result hard to reproduce.",
        "Investigated extensions that balance wirelength with congestion and delay."
      ],
      stack: "Neural combinatorial optimization, GeoSteiner, FLUTE, REST"
    },
    {
      id: "coldchain", shape: "vial", title: "Keeping medicine cold in a power cut", when: "ColdChain Guardian, Oct 2026. AWS hackathon, team of four",
      lead: "An LLM decision-support prototype that helps pharmacists and patients protect and find medications that need refrigeration during an emergency power cut. I designed the guardrails that decide what it may say and when it must hand over.",
      stats: [["2nd place", "in the AWS challenge"], ["30+ hours", "from idea to prototype"]],
      points: [
        "Grounds answers in verified storage guidance and flags claims the guidance does not support.",
        "Limits exposure of patient data and escalates unsafe decisions.",
        "Joins pharmacist and patient workflows, an AI chatbot and map-based pharmacy navigation in one app, with insulin as the prototype’s use case."
      ],
      stack: "Amazon Bedrock, Python, Streamlit, AWS Kiro"
    },
    {
      id: "pdf-rag", shape: "pages", title: "Answers that cite the page", when: "PDF question answering with RAG, Dec 2026. Freelance project",
      lead: "Ask a PDF a question and get an answer with page-level citations, next to the passages it was drawn from.",
      stats: [["384", "dimensions in each MiniLM embedding"], ["Top-k", "retrieval by cosine similarity"]],
      points: [
        "Extracts text from the PDF and splits it into overlapping, token-aware chunks.",
        "Generates answers with Qwen2.5 through Hugging Face Transformers and PyTorch, with fallback between GPU and CPU models.",
        "Shows citations and retrieved evidence in a Gradio interface."
      ],
      stack: "Python, PyTorch, Hugging Face, MiniLM, Qwen2.5, Gradio"
    },
    {
      id: "emotion", shape: "clusters", title: "Reading emotion, fine-grained", when: "Multi-label emotion classification, Fall 2026. San José State",
      lead: "One sentence can carry several emotions. I reproduced a published NLP study on 1,112 review sentences from 257 apps, and the gap between these two scores shows how much the rare emotions suffer.",
      stats: [["0.51", "micro-F1, logistic regression baseline"], ["0.30", "macro-F1, same baseline"]],
      points: [
        "Audited label distributions and multi-label annotations before modelling.",
        "Built TF-IDF features with one-vs-rest logistic regression and SVM classifiers, tuned by grid search.",
        "Swept decision thresholds from 0.10 to 0.90 to study class imbalance."
      ],
      stack: "scikit-learn, TF-IDF, logistic regression, SVM",
      note: "The clusters are an illustration, not the study’s data."
    }
  ],

  more: [
    ["Movie recommendation system", "Capstone, Jul 2025", "End-to-end Python pipeline comparing collaborative filtering with content-based methods. Tuned on RMSE, precision and recall, with a look at cold-start and sparsity limits."],
    ["Device placement with reinforcement learning", "Literature review, Fall 2026", "Review of the ICML 2017 Google Brain paper in which a learned policy places TensorFlow operations across CPU and GPU better than hand-crafted heuristics."]
  ],

  jobs: [
    { org: "Mercor", role: "Analytics Engineer", when: "Jul 2025 – Aug 2026", stat: "+15%", what: "vision model accuracy",
      points: ["Improved a diagnostic computer vision model’s accuracy 15%.",
        "Audited X-ray and clinical imaging training data for quality and annotation consistency, reducing labeling inconsistencies 30%.",
        "Designed LLM evaluation rubrics and reviewer calibration workflows for repeatable model assessments.",
        "Ran A/B tests and quasi-experiments on ranking algorithms, improving match-quality scores 18%.",
        "Built dbt models and self-service dashboards, reducing query latency 55%."] },
    { org: "WeVote", role: "Program Manager, Data Analytics", when: "Apr 2024 – Jul 2025", stat: "+25%", what: "voter outreach",
      points: ["Owned the analytics roadmap, KPI definitions and dashboards for civic engagement programs.",
        "Automated end-to-end pipelines in Python, SQL and Tableau, raising data quality 40% and workflow efficiency 70%."] },
    { org: "Micron Technology", role: "Data Analyst, Process Control Systems", when: "Feb 2022 – Mar 2024", stat: "−50%", what: "manual work",
      points: ["Deployed and maintained fault-detection models on 30+ wet-process tools, reducing tool failures 20% and increasing uptime 15%.",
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

  // Example questions under the Ask box. The first one is answered when the page opens.
  asks: ["LLM evaluation", "Semiconductor experience", "Healthcare and computer vision", "A/B testing", "Which cloud platforms?"],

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
