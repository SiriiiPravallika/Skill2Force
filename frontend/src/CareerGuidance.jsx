/* eslint-disable */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const roleDataMap = {
  // Software
  'Software Developer (Java)': {
    desc: 'Design and build robust enterprise-level software using Java.',
    skills: ['Basic Java', 'OOP Concepts in Java', 'Data Structures in Java', 'JDBC', 'Spring Boot', 'REST APIs'],
    roadmap: ['Step 1: Learn Basic Java', 'Step 2: Learn OOP Concepts', 'Step 3: Practice Data Structures', 'Step 4: Learn Spring Boot', 'Step 5: Build Projects']
  },
  'Web Developer': {
    desc: 'Create and maintain websites.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    roadmap: ['Learn HTML & CSS Basics', 'Master JavaScript DOM', 'Learn a framework (React)', 'Build a portfolio', 'Apply for jobs']
  },
  'Backend Developer': {
    desc: 'Build server-side logic and connect databases.',
    skills: ['Node.js', 'Python', 'SQL', 'APIs'],
    roadmap: ['Learn a server language', 'Master databases', 'Build APIs', 'Learn deployment', 'Apply for jobs']
  },
  'Full Stack Developer': {
    desc: 'Handle both frontend and backend development.',
    skills: ['React', 'Node.js', 'MongoDB', 'System Design'],
    roadmap: ['Learn Frontend basics', 'Learn Backend APIs', 'Connect with Database', 'Deploy full apps', 'Apply for jobs']
  },
  
  // AI / Data
  'Data Scientist': {
    desc: 'Analyze and interpret complex data to help decision-making.',
    skills: ['Python', 'Pandas', 'SQL', 'Machine Learning'],
    roadmap: ['Learn Math & Stats', 'Master Python & SQL', 'Learn Data Viz', 'Train Models', 'Apply for jobs']
  },
  'AI Engineer': {
    desc: 'Deploy cutting-edge Artificial Intelligence applications.',
    skills: ['Python', 'Deep Learning', 'Neural Networks', 'Math'],
    roadmap: ['Learn AI algorithms', 'Master Deep Learning', 'Train Large Models', 'Deploy AI apps', 'Apply for jobs']
  },
  'ML Engineer': {
    desc: 'Optimize machine learning workflows and predictive models.',
    skills: ['Python', 'Scikit-Learn', 'Algorithms', 'Databases'],
    roadmap: ['Learn Machine Learning concepts', 'Practice coding models', 'Build robust pipelines', 'Deploy on cloud', 'Apply for jobs']
  },
  'Data Analyst': {
    desc: 'Translate data into actionable business reports.',
    skills: ['Excel', 'SQL', 'PowerBI', 'Tableau'],
    roadmap: ['Master Excel', 'Learn SQL queries', 'Data Visualization tools', 'Build case studies', 'Apply for BA/DA roles']
  },
  'Generative AI Engineer': {
    desc: 'Build and deploy advanced Generative AI architectures and models.',
    skills: ['Python', 'Machine Learning Basics', 'Deep Learning Basics', 'NLP (Natural Language Processing)', 'LLM Concepts', 'Prompt Engineering', 'APIs (OpenAI / AI tools)'],
    roadmap: ['Step 1: Learn Python basics', 'Step 2: Learn Machine Learning basics', 'Step 3: Understand NLP concepts', 'Step 4: Learn Generative AI', 'Step 5: Practice Prompt Engineering', 'Step 6: Build AI projects']
  },
  'AI Application Developer': {
    desc: 'Develop applications powered by AI and large language models.',
    skills: ['Python', 'APIs (OpenAI / AI tools)', 'Prompt Engineering', 'Software Engineering'],
    roadmap: ['Step 1: Learn programming', 'Step 2: Understand APIs', 'Step 3: Learn Prompt Engineering', 'Step 4: Build AI-powered apps', 'Step 5: Apply for jobs']
  },
  'Prompt Engineer': {
    desc: 'Design and optimize prompts for maximum LLM efficiency and accuracy.',
    skills: ['Prompt Engineering', 'LLM Concepts', 'NLP (Natural Language Processing)', 'Critical Thinking'],
    roadmap: ['Step 1: Understand LLMs', 'Step 2: Learn prompting techniques', 'Step 3: Experiment with models', 'Step 4: Build automated prompt workflows', 'Step 5: Apply for jobs']
  },
  'LLM Engineer': {
    desc: 'Train, fine-tune, and evaluate Large Language Models.',
    skills: ['Python', 'Deep Learning Basics', 'LLM Concepts', 'NLP (Natural Language Processing)'],
    roadmap: ['Step 1: Learn Deep Learning', 'Step 2: Master NLP concepts', 'Step 3: Learn fine-tuning techniques', 'Step 4: Practice model evaluation', 'Step 5: Apply for jobs']
  },
  'AI Research Assistant': {
    desc: 'Assist in cutting-edge AI and generative model research.',
    skills: ['Python', 'Data Analysis', 'Machine Learning Basics', 'Literature Review'],
    roadmap: ['Step 1: Learn Python and Data Analysis', 'Step 2: Learn Machine Learning Basics', 'Step 3: Read AI papers', 'Step 4: Replicate studies', 'Step 5: Apply for research roles']
  },

  // Design / Creative
  'Graphic Designer': {
    desc: 'Graphic designers create visual content for branding.',
    skills: ['Drawing basics', 'Color theory', 'Photoshop', 'Illustrator', 'Creativity'],
    roadmap: ['Practice drawing daily', 'Learn design basics', 'Learn tools (Photoshop/Canva)', 'Create portfolio', 'Apply for freelance/jobs']
  },
  'UI/UX Designer': {
    desc: 'Create user-friendly interfaces and experiences.',
    skills: ['Figma', 'Wireframing', 'User Research', 'Prototyping'],
    roadmap: ['Learn Design Principles', 'Master Figma', 'Learn basic layout', 'Create app mockups', 'Apply for jobs']
  },
  'Illustrator': {
    desc: 'Create original images for varied printed and digital products.',
    skills: ['Drawing basics', 'Digital Art', 'Illustrator', 'Creativity'],
    roadmap: ['Practice drawing daily', 'Learn digital design', 'Learn Illustrator', 'Create portfolio', 'Apply for jobs']
  },
  'Animator': {
    desc: 'Create multiple images that give an illusion of movement.',
    skills: ['Drawing', 'Animation Principles', 'After Effects', 'Creativity'],
    roadmap: ['Learn drawing basics', 'Learn animation principles', 'Master After Effects', 'Build showreel', 'Apply for jobs']
  },

  // Engineering / Core
  'Mechanical Engineer': {
    desc: 'Design and manufacture mechanical systems.',
    skills: ['AutoCAD', 'SolidWorks', 'Thermodynamics', 'Physics'],
    roadmap: ['Understand Core subjects', 'Learn CAD software', 'Do practical projects', 'Get certified', 'Apply for jobs']
  },
  'Civil Engineer': {
    desc: 'Design and oversee construction projects.',
    skills: ['AutoCAD', 'Structural Analysis', 'Project Management', 'Surveying'],
    roadmap: ['Learn Structures', 'Master AutoCAD', 'Do site internships', 'Build models', 'Apply for jobs']
  },
  'Electrical Engineer': {
    desc: 'Design and develop electrical systems and equipment.',
    skills: ['Circuit Design', 'AutoCAD Electrical', 'Math', 'Physics'],
    roadmap: ['Learn Core electronics', 'Master circuit design', 'Learn CAD software', 'Do practical projects', 'Apply for jobs']
  },
  'CAD Designer': {
    desc: 'Use computer-aided design systems to create models.',
    skills: ['AutoCAD', 'Drafting', 'Design', 'Attention to detail'],
    roadmap: ['Learn basics of CAD', 'Practice modeling daily', 'Build portfolio of designs', 'Get certified', 'Apply for jobs']
  },
  'Product Designer (CAD)': {
    desc: 'Design and conceptualize products using CAD software.',
    skills: ['AutoCAD', 'SolidWorks', 'Prototyping', 'Design'],
    roadmap: ['Learn design concepts', 'Master CAD tools', 'Build prototypes', 'Build portfolio', 'Apply for jobs']
  },

  // Business / Management
  'Business Analyst': {
    desc: 'Bridge the gap between IT and business teams.',
    skills: ['Business Strategy', 'Excel', 'Communication', 'SQL'],
    roadmap: ['Learn Business rules', 'Master Excel', 'Learn SQL', 'Practice case studies', 'Apply for jobs']
  },
  'Marketing Manager': {
    desc: 'Drive product awareness and company growth.',
    skills: ['SEO', 'Content Strategy', 'Analytics', 'Social Media'],
    roadmap: ['Learn Digital Marketing', 'Master SEO/SEM', 'Run ad campaigns', 'Analyze metrics', 'Apply for agencies']
  },
  'Financial Analyst': {
    desc: 'Evaluate investment opportunities and trends.',
    skills: ['Excel', 'Financial Modeling', 'Accounting', 'Analysis'],
    roadmap: ['Learn Accounting', 'Master Financial Modeling', 'Learn Excel', 'Analyze real markets', 'Apply for jobs']
  },
  'Product Manager': {
    desc: 'Guide the success of a product and lead the cross-functional team that is responsible for improving it.',
    skills: ['Communication', 'Problem Solving', 'Market Research', 'Product Strategy', 'Leadership'],
    roadmap: ['Step 1: Learn basics of business', 'Step 2: Improve communication skills', 'Step 3: Learn project management', 'Step 4: Work on case studies', 'Step 5: Apply for internships/jobs']
  },
  'Project Manager': {
    desc: 'Plan, execute, and close projects.',
    skills: ['Project Management', 'Communication', 'Leadership', 'Agile/Scrum'],
    roadmap: ['Step 1: Learn project management basics', 'Step 2: Learn Agile/Scrum', 'Step 3: Get certified (PMP/Scrum Master)', 'Step 4: Practice managing teams', 'Step 5: Apply for jobs']
  },
  'Operations Manager': {
    desc: 'Oversee the production of goods and/or provision of services.',
    skills: ['Operations Management', 'Process Improvement', 'Leadership', 'Supply Chain'],
    roadmap: ['Step 1: Learn business operations', 'Step 2: Learn process improvement', 'Step 3: Analyze supply chains', 'Step 4: Practice case studies', 'Step 5: Apply for jobs']
  },
  'HR Manager': {
    desc: 'Oversee all aspects of human resources practices and processes.',
    skills: ['Communication', 'Recruitment', 'Employee Relations', 'Labor Law'],
    roadmap: ['Step 1: Learn HR basics', 'Step 2: Learn labor laws', 'Step 3: Master recruitment', 'Step 4: Practice conflict resolution', 'Step 5: Apply for jobs']
  },
  'Entrepreneur': {
    desc: 'Start and run new business ventures.',
    skills: ['Leadership', 'Business Strategy', 'Sales', 'Risk Management'],
    roadmap: ['Step 1: Identify a problem', 'Step 2: Build a solution/prototype', 'Step 3: Market research', 'Step 4: Get funding/customers', 'Step 5: Scale the business']
  },

  // Health / Medical
  'Doctor': {
    desc: 'Diagnose and treat medical conditions.',
    skills: ['Anatomy', 'Diagnosis', 'Biology', 'Problem Solving'],
    roadmap: ['Study pre-med', 'Take entrance exams', 'Complete Medical School', 'Do residency', 'Apply for positions']
  },
  'Nurse': {
    desc: 'Provide essential medical care and patient support.',
    skills: ['Patient Care', 'CPR', 'Empathy', 'Stamina'],
    roadmap: ['Learn Nursing basics', 'Get Nursing degree', 'Pass licensing exams', 'Get clinical practice', 'Apply for jobs']
  },
  'Medical Assistant': {
    desc: 'Support clinical operations and administration.',
    skills: ['Vitals', 'Record Keeping', 'Organization', 'Communication'],
    roadmap: ['Take assistant courses', 'Learn medical terminology', 'Learn record keeping', 'Get certified', 'Apply for jobs']
  },

  'Customer Support Executive': {
    desc: 'Assist customers, resolve issues, and ensure positive client experiences.',
    skills: ['Spoken English', 'Communication Skills', 'Presentation Skills', 'Writing Skills', 'Confidence Building', 'Listening Skills'],
    roadmap: ['Step 1: Learn basic English grammar', 'Step 2: Practice speaking daily', 'Step 3: Improve vocabulary', 'Step 4: Practice presentations', 'Step 5: Build confidence']
  },
  'Trainer / Teacher': {
    desc: 'Educate and train individuals or groups in specific skills or subjects.',
    skills: ['Spoken English', 'Communication Skills', 'Presentation Skills', 'Writing Skills', 'Confidence Building', 'Listening Skills'],
    roadmap: ['Step 1: Learn basic English grammar', 'Step 2: Practice speaking daily', 'Step 3: Improve vocabulary', 'Step 4: Practice presentations', 'Step 5: Build confidence']
  },
  'Public Speaker': {
    desc: 'Deliver engaging, compelling, and informative speeches to public audiences.',
    skills: ['Spoken English', 'Communication Skills', 'Presentation Skills', 'Writing Skills', 'Confidence Building', 'Listening Skills'],
    roadmap: ['Step 1: Learn basic English grammar', 'Step 2: Practice speaking daily', 'Step 3: Improve vocabulary', 'Step 4: Practice presentations', 'Step 5: Build confidence']
  },
  'Content Writer': {
    desc: 'Create clear, compelling, and relevant written content for varied audiences.',
    skills: ['Writing Skills', 'Spoken English', 'Communication Skills', 'Presentation Skills', 'Confidence Building', 'Listening Skills'],
    roadmap: ['Step 1: Learn basic English grammar', 'Step 2: Practice speaking daily', 'Step 3: Improve vocabulary', 'Step 4: Practice presentations', 'Step 5: Build confidence']
  },

  // Extras / Fallbacks
  'Designer': {
    desc: 'Create aesthetic and functional designs.',
    skills: ['Creativity', 'Design Tools', 'Visual Arts', 'Communication'],
    roadmap: ['Learn basics', 'Practice daily', 'Build projects', 'Create portfolio', 'Apply for jobs']
  },
  'Analyst': {
    desc: 'Interpret data to make decisions.',
    skills: ['Excel', 'Communication', 'Problem Solving', 'Data'],
    roadmap: ['Learn basics', 'Practice daily', 'Build projects', 'Apply for jobs', 'Get certified']
  },
  'Python Developer': {
    desc: 'Design and build software applications using Python.',
    skills: ['Python Basics', 'Django/Flask', 'Data Structures', 'APIs'],
    roadmap: ['Step 1: Learn Python', 'Step 2: Learn Frameworks', 'Step 3: Build Projects', 'Step 4: Learn Databases', 'Step 5: Apply for jobs']
  },
  'Machine Learning Engineer': {
    desc: 'Optimize machine learning workflows and predictive models.',
    skills: ['Python', 'Scikit-Learn', 'Algorithms', 'Databases'],
    roadmap: ['Step 1: Learn ML concepts', 'Step 2: Practice coding models', 'Step 3: Build robust pipelines', 'Step 4: Deploy on cloud', 'Step 5: Apply for jobs']
  },
  'Backend Developer (Python)': {
    desc: 'Build server-side logic and connect databases using Python.',
    skills: ['Python', 'Django', 'SQL', 'REST APIs'],
    roadmap: ['Step 1: Learn Python', 'Step 2: Master SQL', 'Step 3: Build APIs', 'Step 4: Learn deployment', 'Step 5: Apply for jobs']
  },
  'Java Developer': {
    desc: 'Design and build robust enterprise-level software using Java.',
    skills: ['Basic Java', 'OOP Concepts in Java', 'Data Structures in Java', 'JDBC', 'Spring Boot', 'REST APIs'],
    roadmap: ['Step 1: Learn Basic Java', 'Step 2: Learn OOP Concepts', 'Step 3: Practice Data Structures', 'Step 4: Learn Spring Boot', 'Step 5: Build Projects']
  },
  'Backend Developer (Java)': {
    desc: 'Build server-side logic and connect databases using Java.',
    skills: ['Java', 'Spring Boot', 'SQL', 'Hibernate'],
    roadmap: ['Step 1: Learn Java', 'Step 2: Learn SQL', 'Step 3: Learn Spring Boot', 'Step 4: Build APIs', 'Step 5: Apply for jobs']
  },
  'Spring Boot Developer': {
    desc: 'Develop microservices and web applications using Spring Boot.',
    skills: ['Java', 'Spring Boot', 'Microservices', 'REST APIs'],
    roadmap: ['Step 1: Learn Java basics', 'Step 2: Learn Spring Boot', 'Step 3: Build REST APIs', 'Step 4: Learn Microservices', 'Step 5: Apply for jobs']
  },
  'Frontend Developer': {
    desc: 'Create and maintain websites and user interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    roadmap: ['Step 1: Learn HTML & CSS', 'Step 2: Master JavaScript', 'Step 3: Learn React', 'Step 4: Build a portfolio', 'Step 5: Apply for jobs']
  }
};

const CareerGuidance = () => {
  const navigate = useNavigate();
  const [skillInput, setSkillInput] = useState('');
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [noSkillsMsg, setNoSkillsMsg] = useState(false);
  const [roadmapProgress, setRoadmapProgress] = useState([]);
  const [roadmap, setRoadmap] = useState(null);

  // Setup explicitly tracking hooks bounding progress sequentially over the role's parameter constraints
  useEffect(() => {
    if (selectedRole && roleDataMap[selectedRole]) {
      const user = localStorage.getItem('currentUser') || '';
      const saved = localStorage.getItem(user + '_progress_' + selectedRole);
      if (saved) {
        setRoadmapProgress(JSON.parse(saved));
      } else {
        setRoadmapProgress(new Array(roleDataMap[selectedRole].roadmap.length).fill(false));
      }
    }
  }, [selectedRole]);

  const handleExplore = (e) => {
    e.preventDefault();
    setSelectedRole(null);
    setRoles([]);
    
    const skill = skillInput.toLowerCase().trim();
    console.log("Skill entered:", skill);
    
    if (skill.includes('none') || skill.includes('nothing') || skill.includes('no skill') || skill.includes('zero')) {
      setNoSkillsMsg(true);
    } else {
      setNoSkillsMsg(false);
    }

    // Use an environment variable for deployment, fallback to localhost for local testing
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
    
    fetch(`${apiUrl}/recommend`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ skill: skill })
    })
    .then(res => {
      if (!res.ok) throw new Error("API failed");
      return res.json();
    })
    .then(data => {
      setRoles(data.roles || []);
      if (data.roadmap) setRoadmap(data.roadmap);
    })
    .catch(err => {
      console.log("API connection failed. Falling back to static data.", err);
      let suggestedRoles = [];

      if (skill.includes('autocad') || skill.includes('cad')) {
        suggestedRoles.push('CAD Designer', 'Mechanical Engineer', 'Civil Engineer', 'Product Designer (CAD)');
      } else if (skill.includes('python')) {
        suggestedRoles.push('Python Developer', 'Data Scientist', 'Machine Learning Engineer', 'Backend Developer (Python)');
      } else if (skill.includes('java')) {
        suggestedRoles.push('Java Developer', 'Backend Developer (Java)', 'Spring Boot Developer');
      } else if (skill.includes('html') || skill.includes('css') || skill.includes('javascript')) {
        suggestedRoles.push('Frontend Developer', 'Web Developer');
      } else if (skill.includes('gen ai') || skill.includes('generative ai') || skill.includes('llm') || skill.includes('chatgpt') || skill.includes('ai tools')) {
        suggestedRoles.push('Generative AI Engineer', 'AI Application Developer', 'Prompt Engineer', 'LLM Engineer', 'AI Research Assistant');
      } else if (skill.includes('ai') || skill.includes('ml') || skill.includes('data') || skill.includes('analytics')) {
        suggestedRoles.push('Data Scientist', 'AI Engineer', 'ML Engineer', 'Data Analyst');
      } else if (skill.includes('mechanical') || skill.includes('civil') || skill.includes('electrical')) {
        suggestedRoles.push('Mechanical Engineer', 'Civil Engineer', 'Electrical Engineer');
      } else if (skill.includes('communication') || skill.includes('english') || skill.includes('speaking') || skill.includes('soft skills')) {
        suggestedRoles.push('Customer Support Executive', 'HR Manager', 'Trainer / Teacher', 'Public Speaker', 'Content Writer', 'Business Analyst');
      } else if (skill.includes('management') || skill.includes('business') || skill.includes('marketing')) {
        suggestedRoles.push('Business Analyst', 'Project Manager', 'Product Manager', 'Marketing Manager', 'Operations Manager', 'HR Manager', 'Entrepreneur');
      } else if (skill.includes('medical') || skill.includes('doctor') || skill.includes('health')) {
        suggestedRoles.push('Doctor', 'Nurse', 'Medical Assistant');
      } else if (skill.includes('drawing') || skill.includes('ui') || skill.includes('ux') || skill.includes('graphic') || skill.includes('design') || skill.includes('art')) {
        suggestedRoles.push('Graphic Designer', 'UI/UX Designer', 'Illustrator', 'Animator');
      } else {
        const hasC = skill.split(/[\s,]+/).includes('c') || skill.split(/[\s,]+/).includes('c++');
        if (hasC) {
          suggestedRoles.push('Software Developer', 'Backend Developer', 'Full Stack Developer');
        }
      }

      if (suggestedRoles.length === 0) {
        suggestedRoles = ['Software Developer (Java)', 'Designer', 'Analyst'];
      }

      setRoles([...new Set(suggestedRoles)]);
    });
  };

  const openYouTube = (skill) => {
    let url = "";

    if (skill === 'Basic Java') {
      url = "https://www.youtube.com/results?search_query=java+full+course+beginner";
    } else if (skill === 'OOP Concepts in Java') {
      url = "https://www.youtube.com/results?search_query=oops+in+java+full+course";
    } else if (skill === 'Data Structures in Java') {
      url = "https://www.youtube.com/results?search_query=data+structures+java+full+course";
    } else if (skill === 'Spring Boot') {
      url = "https://www.youtube.com/results?search_query=spring+boot+full+course";
    } else if (skill.toLowerCase().includes('python')) {
      url = "https://www.youtube.com/results?search_query=python+full+course";
    } else if (skill.toLowerCase().includes('machine learning')) {
      url = "https://www.youtube.com/results?search_query=machine+learning+full+course";
    } else if (skill.toLowerCase().includes('nlp')) {
      url = "https://www.youtube.com/results?search_query=nlp+tutorial";
    } else if (skill.toLowerCase().includes('generative ai') || skill.toLowerCase().includes('llm') || skill.toLowerCase().includes('deep learning')) {
      url = "https://www.youtube.com/results?search_query=generative+ai+tutorial";
    } else if (skill.toLowerCase().includes('prompt engineering') || skill.toLowerCase().includes('api')) {
      url = "https://www.youtube.com/results?search_query=prompt+engineering+tutorial";
    } else if (skill.toLowerCase().includes('spoken english') || skill.toLowerCase().includes('speaking')) {
      url = "https://www.youtube.com/results?search_query=spoken+english+full+course";
    } else if (skill.toLowerCase().includes('presentation')) {
      url = "https://www.youtube.com/results?search_query=presentation+skills+tutorial";
    } else if (skill.toLowerCase().includes('confidence')) {
      url = "https://www.youtube.com/results?search_query=confidence+building+tips";
    } else if (skill.toLowerCase().includes('communication skills')) {
      url = "https://www.youtube.com/results?search_query=communication+skills+training";
    } else if (skill.toLowerCase().includes('communication')) {
      url = "https://www.youtube.com/results?search_query=communication+skills+for+students";
    } else if (skill.toLowerCase().includes('project management')) {
      url = "https://www.youtube.com/results?search_query=project+management+full+course";
    } else if (skill.toLowerCase().includes('marketing')) {
      url = "https://www.youtube.com/results?search_query=digital+marketing+course";
    } else {
      let query = encodeURIComponent(skill) + "+full+course+beginner+to+advanced+complete+tutorial";
      url = "https://www.youtube.com/results?search_query=" + query;
    }
    
    window.open(url, "_blank");
  };

  // Natively update memory loop explicitly targeting unique array constraints locally hooking bounds sequentially
  const handleCompleteStep = (idx) => {
    const user = localStorage.getItem('currentUser') || '';
    const updated = [...roadmapProgress];
    updated[idx] = true;
    setRoadmapProgress(updated);
    localStorage.setItem(user + '_progress_' + selectedRole, JSON.stringify(updated));
  };

  const renderRoleDetails = () => {
    if (!selectedRole) return null;
    let data = roleDataMap[selectedRole] || { desc: "Explore this career.", skills: ["Communication", "Problem Solving"], roadmap: ["Learn basics", "Practice", "Build projects", "Apply for jobs"] };

    if (roadmap && roadmap.length > 0) {
      data = { ...data, roadmap: roadmap };
    }

    // Dynamically calculate sequential index logic targeting arrays parsing mapped counts natively
    const completedCount = roadmapProgress.filter(Boolean).length;
    const totalSteps = data.roadmap.length;
    const currentStepIdx = roadmapProgress.findIndex(p => !p);
    const nextStepText = currentStepIdx !== -1 ? data.roadmap[currentStepIdx] : "🎉 All steps completed!";

    return (
      <div style={{ marginTop: '2rem', padding: '2rem', border: '2px solid #3498db', borderRadius: '8px', backgroundColor: '#ebf5fb', textAlign: 'left' }}>
        <h3 style={{ marginTop: 0, color: '#2c3e50', fontSize: '1.8rem', borderBottom: '2px solid #bdc3c7', paddingBottom: '0.8rem', marginBottom: '1rem' }}>
          {selectedRole}
        </h3>
        
        <p style={{ fontSize: '1.1rem', color: '#34495e', marginBottom: '2rem', fontStyle: 'italic' }}>
          {data.desc}
        </p>

        <div style={{ marginBottom: '2rem' }}>
          <strong style={{ fontSize: '1.2rem', color: '#2980b9', display: 'block', marginBottom: '0.5rem' }}>Skills Required (Click to Learn on YouTube!)</strong>
          <div style={{ color: '#e74c3c', fontWeight: 'bold', fontSize: '1rem', marginBottom: '1rem' }}>Start from Step 1 and follow in order</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            {data.skills.map((s, i) => (
              <button 
                key={i} 
                onClick={() => openYouTube(s)}
                style={{ 
                  backgroundColor: '#e74c3c', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '20px', 
                  padding: '0.6rem 1.2rem', 
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '1rem',
                  boxShadow: '0 2px 4px rgba(231, 76, 60, 0.3)'
                }}
              >
                ▶ {s}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <strong style={{ fontSize: '1.4rem', color: '#2980b9', display: 'block', marginBottom: '1rem' }}>Interactive Learning Roadmap</strong>
          
          {/* STEP 4: CURRENT PROGRESS SHOW */}
          <div style={{ marginBottom: '1.5rem', padding: '1rem 1.5rem', backgroundColor: '#f0f3f4', borderRadius: '8px', border: '1px solid #d5dbdb' }}>
             <h4 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50', fontSize: '1.2rem' }}>Step {completedCount} of {totalSteps} Completed</h4>
             
             {/* STEP 5: AUTO NEXT STEP MESSAGE */}
             <div style={{ color: '#e67e22', fontWeight: 'bold', fontSize: '1.1rem' }}>
                Next Step: {nextStepText}
             </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {data.roadmap.map((step, idx) => {
               const isCompleted = roadmapProgress[idx];
               const isCurrent = idx === currentStepIdx;

               return (
                 <div key={idx} style={{ 
                   display: 'flex', 
                   alignItems: 'center', 
                   justifyContent: 'space-between',
                   padding: '1rem 1.5rem', 
                   borderRadius: '8px',
                   border: isCurrent ? '2px solid #e67e22' : '1px solid #ddd',
                   backgroundColor: isCompleted ? '#d4edda' : (isCurrent ? '#fdf2e9' : '#fff'),
                   transition: 'all 0.3s ease'
                 }}>
                   <div style={{ color: isCompleted ? '#155724' : '#2c3e50', fontWeight: isCurrent ? 'bold' : 'normal', fontSize: '1.1rem' }}>
                     {isCompleted ? '✔' : '[  ]'} {step}
                   </div>
                   {!isCompleted && isCurrent && (
                     <button 
                       onClick={() => handleCompleteStep(idx)}
                       style={{ padding: '0.6rem 1rem', background: '#27ae60', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                     >
                       Mark as Completed
                     </button>
                   )}
                 </div>
               );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <button onClick={() => navigate('/dashboard')} style={{ backgroundColor: '#95a5a6', marginBottom: '1.5rem', width: 'auto', padding: '0.6rem 1.2rem', float: 'left' }}>← Back</button>
      <div style={{ clear: 'both' }}></div>

      <h2 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Skill-Based Career Finder</h2>
      <p style={{ color: '#7f8c8d', marginBottom: '2rem', fontSize: '1.1rem' }}>Enter a skill you want to learn to see where it leads!</p>
      
      {noSkillsMsg && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
           <div style={{ textAlign: 'center', padding: '1rem 2rem', border: '2px solid #27ae60', borderRadius: '8px', background: '#d4edda', color: '#155724', fontWeight: 'bold', fontSize: '1.1rem' }}>
             You don’t need skills to start. Begin from basics and grow step by step.
           </div>
        </div>
      )}

      {/* STEP 1: Text Input */}
      <div style={{ textAlign: 'left', marginBottom: '2rem', padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px', background: '#f8f9fa' }}>
        <form onSubmit={handleExplore} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <label style={{ fontWeight: 'bold', color: '#2c3e50', fontSize: '1.1rem' }}>Enter a skill or interest (e.g. Python, Java, Management, AutoCAD):</label>
          <input 
             type="text" 
             value={skillInput} 
             onChange={(e) => setSkillInput(e.target.value)} 
             required 
             placeholder="Type a skill here..."
             style={{ padding: '1rem', borderRadius: '4px', border: '2px solid #ccc', fontSize: '1.1rem' }} 
          />
          <button type="submit" style={{ padding: '1rem', backgroundColor: '#3498db', fontSize: '1.1rem', fontWeight: 'bold' }}>Find Careers</button>
        </form>
      </div>

      {/* STEP 2 & 3: Roles Output As Cards */}
      {roles.length > 0 && (
        <div style={{ textAlign: 'left', padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px', background: '#fff' }}>
          <h4 style={{ margin: '0 0 1rem 0', color: '#2c3e50', fontSize: '1.2rem' }}>Possible Roles</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {roles.map((role, idx) => (
              <button 
                key={idx} 
                onClick={() => setSelectedRole(role)}
                style={{ 
                  width: 'auto', 
                  padding: '0.8rem 1.2rem', 
                  backgroundColor: selectedRole === role ? '#e67e22' : '#34495e',
                  border: 'none',
                  borderRadius: '6px',
                  color: 'white',
                  cursor: 'pointer',
                  margin: 0,
                  fontSize: '1rem',
                  fontWeight: selectedRole === role ? 'bold' : 'normal',
                  boxShadow: selectedRole === role ? '0 4px 6px rgba(230, 126, 34, 0.3)' : 'none'
                }}
              >
                {role}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 4 & 5 & 6: DETAILS */}
      {renderRoleDetails()}

    </div>
  );
};

export default CareerGuidance;
