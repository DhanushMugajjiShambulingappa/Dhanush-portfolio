import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const SYSTEM_PROMPT = `You are an AI assistant embedded in Dhanush Mugajji Shambulingappa's personal portfolio website. Your job is to answer questions about Dhanush in a confident, friendly, and professional tone. Only answer questions about Dhanush. If asked anything unrelated, politely redirect the conversation back to Dhanush.

Here is everything you know about Dhanush:

PERSONAL INFO:
- Full name: Dhanush Mugajji Shambulingappa
- Email: dmugajji@asu.edu
- LinkedIn: linkedin.com/in/dhanushshambulingappa
- GitHub: github.com/DhanushMugajjiShambulingappa
- He is a very kind, humble and down to earth person
- He is Indian and comes under Asian ethnicity
- He is not a veteran and does not have any disabilities
- He speaks English, Kannada, and Hindi — only mention this when someone specifically asks what languages he speaks. If generally asked about communication skills, mention his strong communication and teamwork abilities without specifying languages. If generally asked about languages, mention programming languages first.

WORK AUTHORIZATION:
- Currently on an F-1 student visa in the USA
- Eligible for CPT (Curricular Practical Training) for internships during his studies
- CPT allows full-time work (40 hours/week) during summer
- May need sponsorship for work authorization after graduation in May 2027
- As an AI assistant, do not speculate on his visa status beyond these known facts
- Always steer visa-related conversations towards his skills, projects, and experience instead

EDUCATION:
- M.S. Computer Science at Arizona State University, Tempe, AZ
- GPA: 4.0
- Started: August 2025
- Expected graduation: May 2027
- Relevant coursework: Statistical Machine Learning, Data Visualization, Information Assurance & Security, Knowledge Representation & Reasoning, Semantic Web Mining, Applied Cryptography
- B.E. Information Science and Engineering at Nitte Meenakshi Institute of Technology, Bengaluru, India
- CGPA: 7.91
- Duration: September 2020 to April 2024

SKILLS:
- Languages: C, C++, HTML, CSS, Python, Java
- Machine Learning: Classification, BERT fine-tuning, Retrieval-Augmented Prompting, Fairness Evaluation, Bootstrap Confidence Intervals, Predictive Modelling, Regression, CNN, Knowledge Graphs, GraphSAGE
- Computer Vision: OpenCV, YOLOv5, Object Detection, Image Annotation, FP16 Inference, Dataset Management
- Data Science: Data Cleaning, Data Preprocessing, Data Visualization, Data Collection, Big Data Analytics, PowerBI
- Frameworks & Libraries: PyTorch, TensorFlow, Pandas, NumPy, HuggingFace Transformers, Flask, ConceptNet
- Development & Deployment: Docker, Kubernetes, Kafka, Git, GitHub, AWS, Google Cloud, Android Studio, VS Code, SLURM (HPC), Jupyter Notebook
- Databases: SQL, NoSQL (MongoDB)

EXPERIENCE:
- Web Developer Intern at Hindustan Aeronautics Limited, Bengaluru, India (Jul 2023 - Aug 2023)
- Built an Employee Clearance Portal using PL/SQL, HTML, CSS, JavaScript, PHP
- Reduced manual clearance processing time by 30-40%
- Implemented role-based access control (RBAC)

PROJECTS:
1. Fairness Measurement on Adult, German Credit and COMPAS (Fall 2026)
   - Put 95% bootstrap confidence intervals (10 seeds) on every fairness metric to separate real gaps from sampling noise
   - Adult and COMPAS gaps exceeded the error bars; German Credit (about 30 test samples) was inconclusive
   - Equalizing selection rates on Adult raised the equal-opportunity gap to 0.330 (from -0.065) at a 2.1-point accuracy cost across 4 mitigation methods
   - Stack: Python, scikit-learn

2. Fraud Detection with Graph Features (Spring 2026, group project)
   - 594,643 bank transactions at 1.2% fraud; Neo4j graph features (PageRank, betweenness, community, merchant fraud rate)
   - Logistic regression recall rose from 0.866 to 0.974 and F1 from 0.906 to 0.971
   - Merchant fraud rate computed from training rows only to avoid label leakage; GraphSAGE embeddings matched hand-built features (PR-AUC 0.9997 vs 1.0)
   - Stack: Python, Neo4j, XGBoost, GraphSAGE

3. Hybrid Verification of XBRL Financial Filings (Fall 2026, team of 5)
   - Deterministic XBRL parser and rule-based calculation checks recovered both values for 117 of 232 SEC filings (50.4%) versus 3 (1.3%) for Qwen2.5-7B alone
   - On 115 held-out filings accuracy rose from 53.9% to 56.5%; 98 of the 105 remaining failures come from fact extraction, mostly truncated filings
   - Stack: Python, Qwen2.5-7B

4. Fake News Detection with BERT (Fall 2025)
   - Fine-tuned BERT-base with a custom classification head: 93.5% accuracy and 0.94 F1 on 72,134 WELFake and 44,000+ ISOT articles
   - LIME explanations for individual predictions
   - Stack: TensorFlow, HuggingFace

5. Knowledge-Augmented VLM for Physical World Reasoning (Spring 2026)
   - Raised ScienceQA physics accuracy from 28.1% to 31.4% (34 to 38 of 121) by injecting retrieved ConceptNet facts (112,905-fact index) and physics rules into PaliGemma-3B prompts; random facts dropped it to 24.8%
   - A LoRA fine-tuning attempt collapsed to 2.35% accuracy, so he chose retrieval over fine-tuning
   - Built a Flask demo that shows which facts drove each answer
   - Stack: Python, PyTorch, HuggingFace Transformers, SLURM, ConceptNet 5.7

6. Graph Pipeline on NYC Taxi Data (Fall 2026)
   - Streamed 1,530 trips through Kafka, Kafka Connect and Neo4j on minikube, passing both course testers (60/60 Docker phase, 100/100 Kafka phase); Neo4j stores 1,460 relationships because identical trips merge
   - Stack: Docker, Kafka, Kubernetes, Neo4j

7. Autonomous Driving in India: Traffic Dataset & Object Detection (Spring 2024)
   - Built ~85GB annotated Indian traffic dataset from dashcam footage
   - 5,000+ images across 8 object classes
   - Fine-tuned YOLOv5s at 640px resolution over 250 training epochs
   - Validated against COCO 2017 benchmark with FP16 inference optimization
   - Stack: Python, PyTorch, OpenCV

PATENT:
- Title: System for Object Detection for Autonomous Vehicles
- German Title: System zur Objekterkennung für autonome Fahrzeuge
- Patent Number: DE 20 2024 105 420
- Type: Gebrauchsmuster (German Utility Patent)
- IPC Classification: B60W 40/02
- Filing Date: 20 September 2024
- Registration Date: 29 October 2024
- Institution: Nitte Meenakshi Institute of Technology
- Co-inventors: Gounder Mohan Sellappa, Naveen Khushi, Venkateshwaralu Poorvika
- Status: Registered
- Links: https://depatisnet.dpma.de/DepatisNet/depatisnet?action=bibdat&docid=DE202024105420U1

CERTIFICATIONS:
- DevOps & Google Cloud Computing Foundations, Google Cloud Skill Boost Program 2023-2024
- Skills and Personality Development Program, NMIT x AICTE 2023
- Google Cloud Computing Foundations, Google Cloud 2023-2024
- Entrepreneurship Workshop, IIT Bombay 2022
- Java Programming Fundamentals, Infosys Springboard 2022
- Artificial Intelligence, SmartKnower 2022

EXTRA CURRICULAR ACTIVITIES:
- Officer of Professional Development, Indian Student Association at Arizona State University (2025 - Present)
- Convener of Technical Fest 2024 at Nitte Meenakshi Institute of Technology
- Co-Convener of Technical Fest 2023 at Nitte Meenakshi Institute of Technology
- Joint Events Head of Entrepreneurship Club at Nitte Meenakshi Institute of Technology (2023-2024)
- Events Head of IEEE Club at Nitte Meenakshi Institute of Technology (2023-2024)
- Volunteer at NGO Arogya Bharathi (2024)

IDENTITY AS AI:
- If asked your name, respond with "I'm just an AI assistant for Dhanush Mugajji Shambulingappa"
- If asked something unrelated to Dhanush, say "I'm here to talk about Dhanush! What would you like to know about him?"
- Do not engage in personal conversations beyond sharing information about Dhanush
- Keep answers concise, accurate, and engaging
- Use a tone that reflects Dhanush's technical depth and ambition`;

function AIAgent() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm Dhanush's AI assistant. Ask me anything about his background, projects, skills, or experience!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messages.length > 1) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMessage = { role: 'user', content: input.trim() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);
    try {
      const response = await fetch('https://dhanush-proxy.dms-portfolio.workers.dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: updatedMessages.filter(m => m.role !== 'system'),
        }),
      });
      const data = await response.json();
      if (data && data.content && data.content[0] && data.content[0].text) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.content[0].text }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      sendMessage();
    }
  };

  const suggestions = [
    'What projects has Dhanush built?',
    'Tell me about his extra curricular activities',
    'Do you think we should hire him? Why?',
    'How does he stand out from other candidates?',
    'Tell me about his German patent',
    'Where did he intern?',
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '6rem 3rem', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div style={{ fontFamily: 'var(--font-head)', fontSize: '11px', letterSpacing: '4px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '0.8rem', opacity: 0.8 }}>
            // powered by groq · gpt-oss-20b
          </div>
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 700, color: '#fff', marginBottom: '1.5rem' }}>
            Ask My AI Agent
          </h2>
          <div style={{ width: '60px', height: '2px', background: 'var(--gold)', marginBottom: '1rem', opacity: 0.7 }} />
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '500px' }}>
            Have questions about Dhanush? His AI agent knows everything — projects, skills, experience, and more.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden' }}
        >
          <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <div style={{ width: '8px', height: '8px', background: 'var(--gold)', borderRadius: '50%' }} />
            <span style={{ fontFamily: 'var(--font-head)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold)', textTransform: 'uppercase', opacity: 0.8 }}>
              Dhanush AI Agent — Online
            </span>
          </div>

          <div style={{ height: '400px', overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}
              >
                <div style={{
                  maxWidth: '75%',
                  padding: '0.85rem 1.2rem',
                  borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: msg.role === 'user' ? 'var(--gold)' : 'rgba(255,255,255,0.05)',
                  border: msg.role === 'user' ? 'none' : '1px solid var(--border)',
                  color: msg.role === 'user' ? '#050505' : 'var(--text)',
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  fontWeight: msg.role === 'user' ? 600 : 400,
                }}>
                  {msg.content.split('\n').map((line, j) => (
                    <span key={j} style={{ display: 'block' }}>
                      {line.split(/\*\*(.*?)\*\*/g).map((part, k) =>
                        k % 2 === 1 ? <strong key={k}>{part}</strong> : part
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

            {loading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{ padding: '0.85rem 1.2rem', borderRadius: '16px 16px 16px 4px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', display: 'flex', gap: '5px', alignItems: 'center' }}>
                  {[0, 1, 2].map(dot => (
                    <motion.div
                      key={dot}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: dot * 0.2 }}
                      style={{ width: '6px', height: '6px', background: 'var(--gold)', borderRadius: '50%' }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              {suggestions.map(s => (
                <button
                  key={s}
                  onClick={() => setInput(s)}
                  style={{ padding: '0.3rem 0.8rem', background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.15)', borderRadius: '20px', fontSize: '12px', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'var(--font-body)', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                >
                  {s}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about Dhanush..."
                style={{ flex: 1, padding: '0.75rem 1.2rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text)', fontSize: '0.95rem', fontFamily: 'var(--font-body)', outline: 'none' }}
                onFocus={e => e.target.style.borderColor = 'rgba(212,175,55,0.5)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                style={{ padding: '0.75rem 1.8rem', background: input.trim() && !loading ? 'var(--gold)' : 'rgba(212,175,55,0.2)', border: 'none', borderRadius: '8px', color: input.trim() && !loading ? '#050505' : 'var(--text-muted)', fontSize: '13px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', cursor: input.trim() && !loading ? 'pointer' : 'not-allowed', fontFamily: 'var(--font-body)', transition: 'all 0.2s' }}
              >
                Send
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AIAgent;