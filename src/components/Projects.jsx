import React, { useState } from 'react';
import { motion } from 'framer-motion';

function Projects() {
  const [expanded, setExpanded] = useState(null);

  const projects = [
    {
      id: 0,
      title: 'Fairness Measurement on Adult, German Credit and COMPAS',
      date: 'Fall 2026',
      tags: ['Python', 'scikit-learn', 'Bootstrap CIs', 'Fairness Metrics'],
      summary: 'Separated real fairness gaps from sampling noise by putting 95% confidence intervals on every fairness metric across three benchmark datasets.',
      details: [
        'Put 95% bootstrap confidence intervals (10 seeds) on every metric: the Adult and COMPAS gaps exceeded the error bars, while German Credit (about 30 test samples) was inconclusive.',
        'Showed that equalizing selection rates on Adult raises the equal-opportunity gap to 0.330 (from -0.065) at a 2.1-point accuracy cost, by comparing 4 mitigation methods on logistic regression and random forest.',
      ],
    },
    {
      id: 1,
      title: 'Fraud Detection with Graph Features',
      date: 'Spring 2026',
      tags: ['Python', 'Neo4j', 'XGBoost', 'GraphSAGE', 'scikit-learn'],
      summary: 'Raised logistic regression fraud recall from 0.866 to 0.974 on 594,643 bank transactions (1.2% fraud) using graph features from Neo4j.',
      details: [
        'Engineered Neo4j graph features (PageRank, betweenness, community, merchant fraud rate) and built hybrid models, lifting logistic regression recall from 0.866 to 0.974 and F1 from 0.906 to 0.971.',
        'Avoided label leakage by computing merchant fraud rate from training rows only; learned 32-dimension GraphSAGE embeddings matched the hand-built features (PR-AUC 0.9997 vs 1.0).',
        'Found a 337-transaction ring that was 99.7% fraud with unsupervised K-Means and no labels (cluster purity 0.9916).',
        'Group project (CSE 573). Code lives in the team repository.',
      ],
      links: [{ label: 'GitHub', url: 'https://github.com/DhanushMugajjiShambulingappa/fraud-detection-using-graph-databases' }],
    },
    {
      id: 2,
      title: 'Hybrid Verification of XBRL Financial Filings',
      date: 'Fall 2026',
      tags: ['Python', 'XBRL', 'Qwen2.5-7B', 'scikit-learn'],
      summary: 'Let code do the arithmetic and the LLM do the reading: a deterministic XBRL checker recovered 50.4% of SEC filing cases versus 1.3% for an LLM alone.',
      details: [
        'Built a deterministic XBRL parser and rule-based calculation checks that recovered both the reported and expected values for 117 of 232 SEC filings (50.4%), versus 3 (1.3%) for Qwen2.5-7B alone.',
        'Raised accuracy on 115 held-out filings from 53.9% to 56.5% by tuning check selection, and showed that 98 of the 105 remaining failures come from fact extraction (mostly truncated filings), not arithmetic.',
        'Team of 5 for CSE 572 (Data Mining), evaluated on the FinReason Cup Task 3 data.',
      ],
      links: [{ label: 'Results explorer', url: 'https://dhanushmugajjishambulingappa.github.io/finmr-results-page/' }],
    },
    {
      id: 3,
      title: 'Fake News Detection with BERT',
      date: 'Fall 2025',
      tags: ['TensorFlow', 'HuggingFace', 'BERT', 'LIME'],
      summary: 'Fine-tuned BERT-base to reach 93.5% accuracy and 0.94 F1 on 72,134 WELFake and 44,000+ ISOT articles, with LIME explanations.',
      details: [
        'Fine-tuned BERT-base with a custom classification head and added LIME explanations for individual predictions.',
        'Balanced errors (317 false positives, 268 false negatives) with stratified splits, early stopping and a source-credibility score.',
      ],
    },
    {
      id: 4,
      title: 'Knowledge-Augmented VLM for Physical World Reasoning',
      date: 'Spring 2026',
      tags: ['PaliGemma-3B', 'PyTorch', 'ConceptNet', 'Flask', 'SLURM'],
      summary: 'Raised ScienceQA physics accuracy from 28.1% to 31.4% by injecting retrieved ConceptNet facts and physics rules into PaliGemma-3B prompts.',
      details: [
        'Raised accuracy from 28.1% to 31.4% (34 to 38 of 121 questions) by adding retrieved ConceptNet facts (112,905-fact offline index, MiniLM ranking) and physics rules; random facts dropped it to 24.8%, so the gain comes from relevant facts.',
        'Chose retrieval over fine-tuning after a LoRA run collapsed to 2.35% accuracy by memorizing the output template.',
        'Shipped a Flask demo that compares baseline and knowledge-augmented answers side by side and shows which facts drove each answer.',
      ],
      links: [{ label: 'GitHub', url: 'https://github.com/DhanushMugajjiShambulingappa/Inducing_Physical_Reasoning_to_VLMs' }],
    },
    {
      id: 5,
      title: 'Graph Pipeline on NYC Taxi Data',
      date: 'Fall 2026',
      tags: ['Docker', 'Kafka', 'Kubernetes', 'Neo4j', 'GDS'],
      summary: 'Streamed NYC taxi trips through Kafka and Kafka Connect into Neo4j on a minikube cluster.',
      details: [
        'Streamed 1,530 taxi trips through Kafka, Kafka Connect and Neo4j on minikube (2 CPU, 4 GB), passing both course testers (60/60 for the Docker phase, 100/100 for the Kafka phase).',
        'Ran PageRank and BFS on a Dockerized Neo4j and Graph Data Science image (42 locations, 1,530 trips); the Kafka pipeline stores 1,460 relationships because identical trips merge.',
      ],
    },
    {
      id: 6,
      title: 'Autonomous Driving in India: Traffic Dataset & Object Detection',
      date: 'Spring 2024',
      tags: ['YOLOv5', 'PyTorch', 'OpenCV', 'Python', 'FP16'],
      summary: 'Built an 85GB annotated Indian traffic dataset and fine-tuned YOLOv5s for real-time object detection.',
      details: [
        'Built an ~85GB annotated Indian traffic dataset from dashcam footage, extracting and labeling 5,000+ images across 8 object classes including cars, buses, two-wheelers, auto-rickshaws, pedestrians, and animals.',
        'Covered village roads, city highways, and busy junctions under varied weather and lighting conditions.',
        'Fine-tuned YOLOv5s for real-time object detection at 640px resolution over 250 training epochs with FP16 inference optimization.',
        'Validated against the COCO 2017 benchmark (~5,000 images) with custom Indian-specific object classes.',
      ],
    },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '6rem 3rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div style={{ fontFamily: 'var(--font-head)', fontSize: '11px', letterSpacing: '4px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '0.8rem', opacity: 0.8 }}>
            // what i have built
          </div>
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 700, color: '#fff', marginBottom: '1.5rem' }}>
            Projects
          </h2>
          <div style={{ width: '60px', height: '2px', background: 'var(--gold)', marginBottom: '3rem', opacity: 0.7 }} />
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '2rem', cursor: 'pointer', transition: 'border-color 0.3s' }}
              onClick={() => setExpanded(expanded === project.id ? null : project.id)}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,175,55,0.5)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', fontWeight: 700, color: '#fff', maxWidth: '75%' }}>
                  {project.title}
                </h3>
                <span style={{ fontSize: '12px', color: 'var(--gold)', letterSpacing: '1px', opacity: 0.7 }}>
                  {project.date}
                </span>
              </div>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.2rem' }}>
                {project.summary}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.2rem' }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{ padding: '0.25rem 0.75rem', background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.15)', borderRadius: '20px', fontSize: '12px', color: 'var(--gold)', letterSpacing: '0.5px' }}>
                    {tag}
                  </span>
                ))}
              </div>

              {project.links && (
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                  {project.links.map(l => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={{ fontSize: '12px', color: 'var(--gold)', letterSpacing: '1px', textTransform: 'uppercase', textDecoration: 'none', borderBottom: '1px solid rgba(212,175,55,0.4)' }}>
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}

              <div style={{ fontSize: '12px', color: 'var(--gold)', letterSpacing: '1px', textTransform: 'uppercase', opacity: 0.7 }}>
                {expanded === project.id ? '▲ Show Less' : '▼ Show More'}
              </div>

              {expanded === project.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                  style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}
                >
                  <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {project.details.map((detail, j) => (
                      <li key={j} style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          style={{ marginTop: '2rem', background: 'var(--bg-card)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-head)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
              German Patent
            </div>
            <div style={{ fontSize: '1rem', color: '#fff', fontWeight: 600 }}>
              Object Detection for Autonomous Vehicles
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              Granted 20/09/2024
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Projects;