/* ==========================================================================
   Mohtashim Ali - Portfolio JavaScript Interactivity
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initThemeToggle();
  initMobileNav();
  initScrollEffects();
  initSkillsFilter();
  initProjectsFilter();
  initRumiChat();
});

/* --------------------------------------------------------------------------
   TYPEWRITER EFFECT (HERO)
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const target = document.getElementById('typewriter');
  if (!target) return;

  const words = [
    'AI & ML Engineer',
    'RAG Systems Developer',
    'Full-Stack ML Developer',
    'MCA Student @ IUST',
    'NLP Enthusiast'
  ];
  
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      target.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      target.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at full word
      typingSpeed = 1500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // pause before typing next
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 500);
}

/* --------------------------------------------------------------------------
   DARK/LIGHT THEME TOGGLE
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  if (!themeToggle || !themeIcon) return;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
    document.body.classList.add('light-theme');
    themeIcon.className = 'fa-solid fa-sun';
  } else {
    document.body.classList.remove('light-theme');
    themeIcon.className = 'fa-solid fa-moon';
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  });
}

/* --------------------------------------------------------------------------
   MOBILE NAV TOGGLE
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById('mobileNavToggle');
  const linksContainer = document.getElementById('navLinks');
  if (!toggle || !linksContainer) return;

  toggle.addEventListener('click', () => {
    linksContainer.classList.toggle('active');
    const icon = toggle.querySelector('i');
    
    if (linksContainer.classList.contains('active')) {
      icon.className = 'fa-solid fa-xmark';
      // Style active mobile menu overlay
      linksContainer.style.display = 'flex';
      linksContainer.style.flexDirection = 'column';
      linksContainer.style.position = 'absolute';
      linksContainer.style.top = '100%';
      linksContainer.style.left = '0';
      linksContainer.style.width = '100%';
      linksContainer.style.background = 'var(--bg-secondary)';
      linksContainer.style.borderBottom = '1px solid var(--border-color)';
      linksContainer.style.padding = '24px';
      linksContainer.style.gap = '20px';
    } else {
      icon.className = 'fa-solid fa-bars';
      linksContainer.style.display = '';
    }
  });

  // Close menu on link click
  const links = linksContainer.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      linksContainer.classList.remove('active');
      const icon = toggle.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-bars';
      linksContainer.style.display = '';
    });
  });
}

/* --------------------------------------------------------------------------
   SCROLL EFFECTS (Reveal on scroll, Sticky Navbar, Active link highlighting)
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const navbar = document.querySelector('.navbar-custom');
  
  // Sticky Navbar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Section reveal observer
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.15
  });

  reveals.forEach(r => revealObserver.observe(r));

  // Active Nav Link Highlighting
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link-item');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   SKILLS FILTER
   -------------------------------------------------------------------------- */
function initSkillsFilter() {
  const tabBtns = document.querySelectorAll('.skills-tabs .tab-btn');
  const skillCards = document.querySelectorAll('.skills-grid .skill-card-new');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-tab');

      // Filter skills
      skillCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filterVal === 'all' || cat === filterVal) {
          card.style.display = 'flex';
          // trigger small pop animation
          card.style.animation = 'none';
          card.offsetHeight; /* trigger reflow */
          card.style.animation = 'fade-in-up 0.3s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   PROJECTS FILTER
   -------------------------------------------------------------------------- */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.projects-filter .filter-btn');
  const projectCards = document.querySelectorAll('#projectsGrid .project-card-new');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      // Filter projects
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filterVal === 'all' || cat === filterVal) {
          card.style.display = 'flex';
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = 'fade-in-up 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   INTERACTIVE ASK RUMI SIMULATOR
   -------------------------------------------------------------------------- */
// Knowledge base for custom semantic matcher
const rumiKB = [
  {
    keys: ['project rumi', 'rumi details', 'what is rumi', 'rumi project', 'tell me about rumi'],
    answer: "<strong>Project RUMI</strong> is an Advanced RAG (Retrieval-Augmented Generation) Assistant developed specifically for the Islamic University of Science and Technology (IUST), Awantipora. It parses university data (syllabi, notices, rules) using <strong>IBM Docling</strong>, indexes them into a high-performance <strong>ChromaDB</strong> vector database with BGE embeddings, and uses <strong>Google Gemini 1.5 Flash</strong> to answer student questions. Most importantly, it anchors responses in context and provides source citations to eliminate hallucinations.",
    citation: "iust_academic_synopsis_refined.pdf"
  },
  {
    keys: ['phishlens', 'phishing', 'phishing detection', 'chrome extension', 'security project'],
    answer: "<strong>PhishLens</strong> is a full-stack phishing detection system: a FastAPI backend running a two-stage pipeline &mdash; an indexed SQLite lookup against the top 100,000 Tranco domains as an instant pre-filter, then a RandomForestClassifier (trained on 11,430 URLs, 90.03% test accuracy) for anything not already recognized &mdash; paired with a Manifest V3 Chrome extension that flags risky sites live in the toolbar as you browse.",
    citation: "github.com/alimohtashim76/phishlens"
  },
  {
    keys: ['skills', 'technologies', 'expertise', 'what can he do', 'programming languages'],
    answer: "Mohtashim Ali's engineering stack includes:<br>• <strong>Core Programming:</strong> Python, Java, C, SQL<br>• <strong>AI/ML & NLP:</strong> Retrieval-Augmented Generation (RAG), Dense Vector Search (ChromaDB), HuggingFace, Deep Learning (TensorFlow), scikit-learn<br>• <strong>Frameworks:</strong> FastAPI, Flask, Streamlit, LangChain<br>• <strong>Backend & Infra:</strong> Docker, SQLite, REST API design<br>• <strong>Browser Extensions:</strong> Manifest V3 Chrome extensions, chrome.tabs / chrome.storage APIs<br>• <strong>Web Frontend:</strong> Responsive HTML5, CSS3 variables, and vanilla JavaScript.",
    citation: "portfolio_skills_index"
  },
  {
    keys: ['study', 'education', 'university', 'where does he study', 'college', 'mca', 'degree'],
    answer: "Mohtashim is pursuing a <strong>Master of Computer Applications (MCA)</strong> degree at the <strong>Islamic University of Science and Technology (IUST), Awantipora, Kashmir</strong> (Class of 2026). His thesis/project work is supervised by Department of Computer Science professor, <strong>Dr. Javaid Iqbal</strong>.",
    citation: "iust_mca_student_register"
  },
  {
    keys: ['contact', 'email', 'socials', 'github', 'linkedin', 'how to reach'],
    answer: "You can easily connect with Mohtashim Ali through:<br>• <strong>Email:</strong> <a href='mailto:alimohtashim76@gmail.com' style='color:var(--accent-color); text-decoration:underline;'>alimohtashim76@gmail.com</a><br>• <strong>LinkedIn:</strong> <a href='https://linkedin.com/in/mohtashim-ali-7969b4333' target='_blank' style='color:var(--accent-color); text-decoration:underline;'>linkedin.com/in/mohtashim-ali-7969b4333</a><br>• <strong>GitHub:</strong> <a href='https://github.com/alimohtashim76' target='_blank' style='color:var(--accent-color); text-decoration:underline;'>github.com/alimohtashim76</a>",
    citation: "mohtashim_contact_metadata"
  },
  {
    keys: ['spam classifier', 'spam api', 'spam'],
    answer: "The <strong>Spam Classifier API</strong> is an NLP system developed by Mohtashim. It extracts text representations using TF-IDF and uses a Logistic Regression model to identify messages. It is exposed as a scalable REST API endpoint using Flask.",
    citation: "github.com/alimohtashim76/spam-classifier"
  },
  {
    keys: ['summarizer', 'ai text summarizer', 'text summarizer'],
    answer: "The <strong>AI Text Summarizer</strong> is an NLP-driven tool designed to condense lengthy articles, academic transcripts, or paragraphs into bullet points. Built with HTML, CSS, and Python backend APIs.",
    citation: "github.com/alimohtashim76/AI-text-summarizer"
  },
  {
    keys: ['mnist', 'digit recognition', 'tensorflow project'],
    answer: "The <strong>MNIST Digit Recognition</strong> project utilizes TensorFlow and Keras to construct a deep learning model for classifying handwritten digits from 0 to 9. It is fully detailed and tested in a Jupyter Notebook workflow, achieving high validation accuracy.",
    citation: "github.com/alimohtashim76/mnist-digit-recognition-tensorflow"
  }
];

function initRumiChat() {
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  const chatBody = document.getElementById('chatBody');
  if (!chatInput || !sendBtn || !chatBody) return;

  // Global scope helper for Suggested Chips
  window.askRumi = function(questionText) {
    chatInput.value = questionText;
    sendMessage();
  };

  sendBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });

  function sendMessage() {
    const queryText = chatInput.value.trim();
    if (!queryText) return;

    // Append User Message Bubble
    appendMessage(queryText, 'user');
    chatInput.value = '';

    // Simulate RAG retrieval and synthesis latency (600ms)
    setTimeout(() => {
      const response = matchQuery(queryText);
      appendMessage(response.answer, 'bot', response.citation);
    }, 600);
  }

  function appendMessage(text, sender, citation = null) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    
    let content = text;
    if (citation) {
      content += `<span class="citation-tag"><i class="fa-solid fa-link"></i> Grounded Context: ${citation}</span>`;
    }
    
    bubble.innerHTML = content;
    chatBody.appendChild(bubble);
    
    // Auto-scroll to bottom of chat
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function matchQuery(query) {
    const normalized = query.toLowerCase();
    
    // Search keyword matrices
    for (const item of rumiKB) {
      for (const key of item.keys) {
        if (normalized.includes(key)) {
          return item;
        }
      }
    }
    
    // Fallback RAG response
    return {
      answer: "I have queried the vector database of Mohtashim Ali's achievements. The retrieved context does not have a direct match. However, Mohtashim is highly skilled in Python, Machine Learning, RAG, and FastAPI. Feel free to explore his GitHub profile or ask a different question!",
      citation: "portfolio_general_rag_fallback"
    };
  }
}
