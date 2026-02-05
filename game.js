/* ============================================
   PORTFOLIO QUEST - Game Engine
   With Mode Toggle Support
   ============================================ */

// ============================================
// PORTFOLIO DATA (Updated)
// ============================================

const PORTFOLIO_DATA = {
    name: "Akshit Jain",
    title: "MS Student & Researcher",
    affiliation: "ASU VADER Lab",
    graduation: "December 2026",
    linkedin: "https://www.linkedin.com/in/akshit-jain-8a6326206",
    github: "https://github.com/akshitjain11",

    skills: {
        languages: ["JavaScript", "TypeScript", "Python", "C++", "C"],
        frontend: ["React", "Next.js", "HTML5", "CSS3"],
        backend: ["Node.js", "Express", "MongoDB"],
        ai: ["GPT/LLMs", "LLaMA", "Eye Tracking"],
        research: ["HCI", "User Studies", "Data Visualization"],
        tools: ["Git", "VS Code", "Figma", "GameMaker Studio 2"]
    },

    experience: [
        {
            company: "ASU VADER Lab",
            role: "Graduate Research Assistant",
            current: true,
            highlights: [
                "Researching AI bias in human-AI collaboration and its impact on decision systems",
                "Developed tools for statistical bias analysis and visualization using Python",
                "Built backend AI pipelines for bias quantification and conducted user studies",
                "Investigating AI and eye-gaze tracking for article flagging"
            ]
        },
        {
            company: "Scapade",
            role: "Software Engineering Intern",
            current: false,
            highlights: [
                "Built and optimized end-to-end features using React, Node.js, and MongoDB",
                "Integrated Google Maps and Places APIs for location-based recommendations",
                "Contributed to successful launch of Scapade mobile app",
                "Enhanced user experience with seamless location-driven features"
            ]
        }
    ],

    projects: [
        {
            name: "Indiana Bones",
            type: "Game Development",
            description: "A 2D platformer adventure game where players guide an adventurous coyote through perilous caverns. Features power-ups, enemies, environmental hazards, and multiple game mechanics.",
            tech: ["GameMaker Studio 2", "GML"],
            role: "Gameplay Programming",
            highlights: [
                "Implemented core game mechanics and controls",
                "Developed power-up system (Bones, Bombs)",
                "Created item interactions (Whip, Dynamite, Cloud Boots)",
                "Programmed enemy AI (Bats, Spiders, Skeletons)"
            ]
        },
        {
            name: "Compiler & IR Parser",
            type: "Systems Programming",
            description: "A compiler that generates intermediate representation for a custom programming language. Includes lexical analysis, memory management, and support for complex control structures.",
            tech: ["C++", "Compiler Design"],
            role: "Lead Developer",
            highlights: [
                "Built lexer for tokenizing source code",
                "Implemented IR generation for operations",
                "Supports loops, conditionals, switch statements",
                "Comprehensive error handling system"
            ]
        },
        {
            name: "Calendix",
            type: "Web Application",
            description: "A modern scheduling application built with the Next.js stack, designed for efficient calendar management and event coordination.",
            tech: ["Next.js", "React", "TypeScript"],
            role: "Full Stack Developer",
            highlights: [
                "Built with modern Next.js architecture",
                "Responsive and intuitive UI design",
                "Efficient state management",
                "Real-time updates and notifications"
            ]
        }
    ],

    research: [
        {
            title: "ReviewerApp: Citation Analysis Platform",
            venue: "UIST 2026 (Under Review)",
            description: "Developed a full-stack citation analysis platform using Node.js and Python to help academic reviewers detect citation manipulation across scholarly articles. Implemented backend services using GPT-based AI and LLaMA to extract, parse, and compare citations, enabling automated detection of anomalous citation patterns.",
            tech: ["Node.js", "Python", "GPT", "LLaMA", "NLP"],
            status: "Under Review"
        },
        {
            title: "Collaborative AI Bias Detection",
            venue: "CHI 2026 (Under Review)",
            description: "Researched AI bias in human-AI collaboration and its impact on decision systems. Developed tools for statistical bias analysis and visualization. Built backend AI pipelines in Python for bias quantification and conducted user studies to assess decision reliability. Focus on interpretable visualization and algorithmic bias mitigation.",
            tech: ["Python", "AI/ML", "Visualization", "User Studies"],
            status: "Under Review"
        },
        {
            title: "AI & Eye Gaze for Article Flagging",
            venue: "Current Research @ VADER Lab",
            description: "Investigating how AI and eye gaze tracking can be used to flag articles and understand what affects people's attention and perception.",
            tech: ["Eye Tracking", "AI", "HCI"],
            status: "In Progress"
        },
        {
            title: "Multiversion Hindsight Logging for ML Workflows",
            venue: "Research Paper",
            description: "A system for versioning and logging in machine learning workflows, enabling better debugging and reproducibility.",
            tech: ["ML Ops", "Versioning", "Python"],
            status: "Draft"
        }
    ]
};

// ============================================
// GAME STATE
// ============================================

const GameState = {
    mode: null, // 'professional' or 'game'
    started: false,
    currentRoom: 'home',
    player: { x: 0, y: 0, direction: 'down', moving: false },
    discoveries: new Set(),
    totalDiscoveries: 14,
    visitedRooms: new Set(['home']),
    dialogActive: false,
    panelActive: false,
    currentDialogIndex: 0,
    currentDialogSequence: [],
    interactables: []
};

// ============================================
// ROOM DEFINITIONS (Updated Content)
// ============================================

const ROOMS = {
    home: {
        name: "HOME BASE",
        emoji: "🏠",
        color: "#00ff88",
        description: "Welcome to Akshit's Portfolio Quest!",
        exits: {
            left: 'skills',
            right: 'projects',
            up: null,
            down: null
        },
        interactables: [
            {
                id: 'welcome_sign',
                x: 400,
                y: 200,
                width: 64,
                height: 64,
                type: 'sign',
                sprite: '📜',
                dialog: [
                    "Welcome, brave recruiter, to the realm of AKSHIT JAIN!",
                    "I am a 4+1 Masters student at Arizona State University, working in the VADER Lab.",
                    "Explore this dungeon to discover my SKILLS, PROJECTS, RESEARCH, and EXPERIENCE!",
                    "Use ARROW KEYS to move. Walk to doors on the edges to change rooms.",
                    "Approach items and press SPACE to interact!"
                ]
            },
            {
                id: 'portrait',
                x: 400,
                y: 380,
                width: 48,
                height: 48,
                type: 'item',
                sprite: '👨‍💻',
                discovery: 'about_me',
                dialog: ["You discovered: ABOUT ME!"],
                panel: {
                    title: "ABOUT ME",
                    content: `
                        <h3>Akshit Jain</h3>
                        <p>4+1 Masters Student | ASU VADER Lab Researcher</p>
                        <p>Expected Graduation: December 2026</p>

                        <h3>What I Do</h3>
                        <p>I build intelligent systems at the intersection of AI, human-computer interaction,
                        and software engineering. Currently researching AI bias, eye-tracking applications,
                        and citation integrity analysis.</p>

                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="${PORTFOLIO_DATA.linkedin}" target="_blank">LinkedIn Profile</a></li>
                            <li><a href="${PORTFOLIO_DATA.github}" target="_blank">GitHub Profile</a></li>
                        </ul>
                    `
                }
            }
        ]
    },

    skills: {
        name: "SKILL FORGE",
        emoji: "⚔️",
        color: "#ff6b9d",
        description: "Behold the arsenal of abilities!",
        exits: {
            left: 'research',
            right: 'home',
            up: null,
            down: null
        },
        interactables: [
            {
                id: 'languages_chest',
                x: 200,
                y: 200,
                width: 48,
                height: 48,
                type: 'chest',
                sprite: '📦',
                discovery: 'languages',
                dialog: ["You found the LANGUAGES CHEST!"],
                panel: {
                    title: "PROGRAMMING LANGUAGES",
                    content: `
                        <h3>Primary Weapons</h3>
                        <div>
                            <span class="tech-tag">Python</span>
                            <span class="tech-tag">JavaScript</span>
                            <span class="tech-tag">TypeScript</span>
                            <span class="tech-tag">C++</span>
                            <span class="tech-tag">C</span>
                        </div>

                        <h3>Combat Experience</h3>
                        <ul>
                            <li>AI/ML pipelines and research tools in Python</li>
                            <li>Full-stack web apps with JS/TS</li>
                            <li>Compilers and parsers in C++</li>
                            <li>Game development with GML</li>
                        </ul>
                    `
                }
            },
            {
                id: 'frontend_scroll',
                x: 400,
                y: 180,
                width: 48,
                height: 48,
                type: 'scroll',
                sprite: '📜',
                discovery: 'frontend',
                dialog: ["The FRONTEND MASTERY scroll reveals its secrets!"],
                panel: {
                    title: "FRONTEND & BACKEND",
                    content: `
                        <h3>Web Technologies</h3>
                        <div>
                            <span class="tech-tag">React</span>
                            <span class="tech-tag">Next.js</span>
                            <span class="tech-tag">Node.js</span>
                            <span class="tech-tag">MongoDB</span>
                            <span class="tech-tag">Express</span>
                        </div>

                        <h3>Experience</h3>
                        <ul>
                            <li>Built production features at Scapade</li>
                            <li>Full-stack citation analysis platform</li>
                            <li>Google Maps & Places API integration</li>
                            <li>Modern React patterns & Next.js SSR</li>
                        </ul>
                    `
                }
            },
            {
                id: 'research_orb',
                x: 600,
                y: 200,
                width: 48,
                height: 48,
                type: 'orb',
                sprite: '🔮',
                discovery: 'research_skills',
                dialog: ["The ORB OF RESEARCH glows with knowledge!"],
                panel: {
                    title: "AI & RESEARCH SKILLS",
                    content: `
                        <h3>AI Technologies</h3>
                        <div>
                            <span class="tech-tag">GPT/LLMs</span>
                            <span class="tech-tag">LLaMA</span>
                            <span class="tech-tag">Eye Tracking</span>
                            <span class="tech-tag">NLP</span>
                        </div>

                        <h3>Research Methods</h3>
                        <ul>
                            <li>Human-Computer Interaction studies</li>
                            <li>User studies and bias quantification</li>
                            <li>Statistical analysis and visualization</li>
                            <li>AI pipeline development</li>
                        </ul>
                    `
                }
            },
            {
                id: 'tools_anvil',
                x: 400,
                y: 380,
                width: 48,
                height: 48,
                type: 'anvil',
                sprite: '🛠️',
                discovery: 'tools',
                dialog: ["The TOOL ANVIL reveals your utility belt!"],
                panel: {
                    title: "TOOLS & TECHNOLOGIES",
                    content: `
                        <h3>Development Tools</h3>
                        <div>
                            <span class="tech-tag">Git</span>
                            <span class="tech-tag">VS Code</span>
                            <span class="tech-tag">Figma</span>
                            <span class="tech-tag">GameMaker Studio 2</span>
                        </div>

                        <h3>APIs & Services</h3>
                        <div>
                            <span class="tech-tag">Google Maps API</span>
                            <span class="tech-tag">Places API</span>
                            <span class="tech-tag">REST APIs</span>
                        </div>
                    `
                }
            }
        ]
    },

    projects: {
        name: "PROJECT DUNGEON",
        emoji: "🏰",
        color: "#ffd93d",
        description: "Where creations come to life!",
        exits: {
            left: 'home',
            right: 'contact',
            up: null,
            down: null
        },
        interactables: [
            {
                id: 'indiana_bones',
                x: 200,
                y: 200,
                width: 64,
                height: 64,
                type: 'game',
                sprite: '🎮',
                discovery: 'project_indiana',
                dialog: ["INDIANA BONES awaits your discovery!"],
                panel: {
                    title: "INDIANA BONES",
                    content: `
                        <div class="project-card">
                            <h4>🎮 2D Platformer Adventure Game</h4>
                            <p>${PORTFOLIO_DATA.projects[0].description}</p>

                            <h3>Tech Stack</h3>
                            <div>
                                <span class="tech-tag">GameMaker Studio 2</span>
                                <span class="tech-tag">GML</span>
                            </div>

                            <h3>My Contributions</h3>
                            <ul>
                                ${PORTFOLIO_DATA.projects[0].highlights.map(h => `<li>${h}</li>`).join('')}
                            </ul>
                        </div>
                    `
                }
            },
            {
                id: 'compiler',
                x: 400,
                y: 180,
                width: 64,
                height: 64,
                type: 'code',
                sprite: '⚙️',
                discovery: 'project_compiler',
                dialog: ["The COMPILER artifact pulses with logic!"],
                panel: {
                    title: "COMPILER & IR PARSER",
                    content: `
                        <div class="project-card">
                            <h4>⚙️ Systems Programming Project</h4>
                            <p>${PORTFOLIO_DATA.projects[1].description}</p>

                            <h3>Tech Stack</h3>
                            <div>
                                <span class="tech-tag">C++</span>
                                <span class="tech-tag">Compiler Design</span>
                            </div>

                            <h3>Key Components</h3>
                            <ul>
                                ${PORTFOLIO_DATA.projects[1].highlights.map(h => `<li>${h}</li>`).join('')}
                            </ul>
                        </div>
                    `
                }
            },
            {
                id: 'calendix',
                x: 600,
                y: 200,
                width: 64,
                height: 64,
                type: 'web',
                sprite: '📅',
                discovery: 'project_calendix',
                dialog: ["CALENDIX - Master of time and schedules!"],
                panel: {
                    title: "CALENDIX",
                    content: `
                        <div class="project-card">
                            <h4>📅 Modern Scheduling Application</h4>
                            <p>${PORTFOLIO_DATA.projects[2].description}</p>

                            <h3>Tech Stack</h3>
                            <div>
                                <span class="tech-tag">Next.js</span>
                                <span class="tech-tag">React</span>
                                <span class="tech-tag">TypeScript</span>
                            </div>

                            <h3>Features</h3>
                            <ul>
                                ${PORTFOLIO_DATA.projects[2].highlights.map(h => `<li>${h}</li>`).join('')}
                            </ul>
                        </div>
                    `
                }
            }
        ]
    },

    research: {
        name: "RESEARCH SANCTUM",
        emoji: "🔬",
        color: "#9d4edd",
        description: "Academic pursuits and discoveries!",
        exits: {
            left: null,
            right: 'skills',
            up: null,
            down: null
        },
        interactables: [
            {
                id: 'reviewer_app',
                x: 200,
                y: 200,
                width: 64,
                height: 64,
                type: 'research',
                sprite: '📊',
                discovery: 'research_reviewer',
                dialog: ["The CITATION ANALYZER reveals its power!"],
                panel: {
                    title: "ReviewerApp - UIST 2026",
                    content: `
                        <div class="project-card">
                            <h4>📊 Citation Analysis Platform</h4>
                            <p><strong>Status:</strong> Under Review at UIST 2026</p>
                            <p>${PORTFOLIO_DATA.research[0].description}</p>

                            <h3>Tech Stack</h3>
                            <div>
                                <span class="tech-tag">Node.js</span>
                                <span class="tech-tag">Python</span>
                                <span class="tech-tag">GPT</span>
                                <span class="tech-tag">LLaMA</span>
                            </div>

                            <h3>Key Features</h3>
                            <ul>
                                <li>Full-stack citation analysis platform</li>
                                <li>GPT and LLaMA for citation extraction</li>
                                <li>Automated anomaly detection</li>
                                <li>Foundation for graduate research</li>
                            </ul>
                        </div>
                    `
                }
            },
            {
                id: 'chi_paper',
                x: 400,
                y: 180,
                width: 64,
                height: 64,
                type: 'paper',
                sprite: '📄',
                discovery: 'research_chi',
                dialog: ["A CHI 2026 submission materializes!"],
                panel: {
                    title: "AI Bias Research - CHI 2026",
                    content: `
                        <div class="project-card">
                            <h4>📄 Collaborative AI Bias Detection</h4>
                            <p><strong>Status:</strong> Under Review at CHI 2026</p>
                            <p>${PORTFOLIO_DATA.research[1].description}</p>

                            <h3>Contributions</h3>
                            <ul>
                                <li>Researched AI bias in human-AI collaboration</li>
                                <li>Built Python pipelines for bias quantification</li>
                                <li>Conducted user studies on decision reliability</li>
                                <li>Focus on interpretable visualization</li>
                            </ul>
                        </div>
                    `
                }
            },
            {
                id: 'eye_gaze',
                x: 600,
                y: 200,
                width: 64,
                height: 64,
                type: 'research',
                sprite: '👁️',
                discovery: 'research_eyegaze',
                dialog: ["The EYE GAZE research beckons!"],
                panel: {
                    title: "AI & Eye Gaze Research",
                    content: `
                        <div class="project-card">
                            <h4>👁️ ${PORTFOLIO_DATA.research[2].title}</h4>
                            <p><strong>Status:</strong> In Progress @ VADER Lab</p>
                            <p>${PORTFOLIO_DATA.research[2].description}</p>

                            <h3>Research Focus</h3>
                            <ul>
                                <li>Eye tracking technology integration</li>
                                <li>AI-powered content analysis</li>
                                <li>Understanding user attention patterns</li>
                                <li>Impact on perception and behavior</li>
                            </ul>
                        </div>
                    `
                }
            },
            {
                id: 'ml_paper',
                x: 400,
                y: 380,
                width: 64,
                height: 64,
                type: 'paper',
                sprite: '🤖',
                discovery: 'research_ml',
                dialog: ["ML Workflows research discovered!"],
                panel: {
                    title: "ML Workflow Research",
                    content: `
                        <div class="project-card">
                            <h4>🤖 ${PORTFOLIO_DATA.research[3].title}</h4>
                            <p><strong>Status:</strong> Draft</p>
                            <p>${PORTFOLIO_DATA.research[3].description}</p>
                        </div>
                    `
                }
            }
        ]
    },

    contact: {
        name: "CONTACT PORTAL",
        emoji: "📬",
        color: "#00b4d8",
        description: "Reach out and connect!",
        exits: {
            left: 'projects',
            right: null,
            up: null,
            down: null
        },
        interactables: [
            {
                id: 'scapade_exp',
                x: 400,
                y: 150,
                width: 64,
                height: 64,
                type: 'experience',
                sprite: '💼',
                discovery: 'exp_scapade',
                dialog: ["SCAPADE INTERNSHIP experience unlocked!"],
                panel: {
                    title: "Scapade - Internship",
                    content: `
                        <div class="project-card">
                            <h4>💼 Software Engineering Intern</h4>

                            <h3>Contributions</h3>
                            <ul>
                                <li>Built and optimized end-to-end features using React, Node.js, and MongoDB</li>
                                <li>Integrated Google Maps and Places APIs for location-based recommendations</li>
                                <li>Contributed to successful launch of Scapade mobile app</li>
                                <li>Enhanced user experience with seamless location-driven features</li>
                            </ul>

                            <h3>Tech Stack</h3>
                            <div>
                                <span class="tech-tag">React</span>
                                <span class="tech-tag">Node.js</span>
                                <span class="tech-tag">MongoDB</span>
                                <span class="tech-tag">Google Maps API</span>
                            </div>
                        </div>
                    `
                }
            },
            {
                id: 'linkedin_portal',
                x: 300,
                y: 320,
                width: 80,
                height: 80,
                type: 'portal',
                sprite: '🔗',
                discovery: 'contact_linkedin',
                dialog: ["The LinkedIn portal awaits!"],
                panel: {
                    title: "CONNECT ON LINKEDIN",
                    content: `
                        <div style="text-align: center; padding: 2rem;">
                            <p style="font-size: 3rem;">💼</p>
                            <h3>Let's Connect!</h3>
                            <p>Ready to discuss opportunities, collaborations, or research?</p>
                            <p style="margin-top: 1rem;">
                                <a href="${PORTFOLIO_DATA.linkedin}" target="_blank"
                                   style="display: inline-block; background: var(--primary); color: var(--bg-dark);
                                          padding: 1rem 2rem; text-decoration: none; margin-top: 1rem;">
                                    OPEN LINKEDIN
                                </a>
                            </p>
                        </div>
                    `
                }
            },
            {
                id: 'github_portal',
                x: 500,
                y: 320,
                width: 80,
                height: 80,
                type: 'portal',
                sprite: '🐙',
                discovery: 'contact_github',
                dialog: ["The GitHub portal reveals code treasures!"],
                panel: {
                    title: "EXPLORE MY CODE",
                    content: `
                        <div style="text-align: center; padding: 2rem;">
                            <p style="font-size: 3rem;">🐙</p>
                            <h3>Check Out My Projects!</h3>
                            <p>Browse my repositories and contributions.</p>
                            <p style="margin-top: 1rem;">
                                <a href="${PORTFOLIO_DATA.github}" target="_blank"
                                   style="display: inline-block; background: var(--secondary); color: var(--bg-dark);
                                          padding: 1rem 2rem; text-decoration: none; margin-top: 1rem;">
                                    OPEN GITHUB
                                </a>
                            </p>
                        </div>
                    `
                }
            }
        ]
    }
};

// ============================================
// MODE MANAGEMENT
// ============================================

function showModeSelect() {
    document.getElementById('mode-select').classList.add('active');
    document.getElementById('professional-site').classList.add('hidden');
    document.getElementById('game-container').classList.add('hidden');
    GameState.mode = null;
}

function selectProfessionalMode() {
    document.getElementById('mode-select').classList.remove('active');
    document.getElementById('professional-site').classList.remove('hidden');
    document.getElementById('game-container').classList.add('hidden');
    GameState.mode = 'professional';
}

function selectGameMode() {
    document.getElementById('mode-select').classList.remove('active');
    document.getElementById('professional-site').classList.add('hidden');
    document.getElementById('game-container').classList.remove('hidden');
    GameState.mode = 'game';
    startGame();
}

// Mode toggle buttons
document.getElementById('btn-professional').addEventListener('click', selectProfessionalMode);
document.getElementById('btn-game').addEventListener('click', selectGameMode);
document.getElementById('pro-toggle-game').addEventListener('click', selectGameMode);
document.getElementById('game-toggle-pro').addEventListener('click', selectProfessionalMode);
document.getElementById('footer-toggle-game').addEventListener('click', selectGameMode);

// ============================================
// CANVAS & RENDERING
// ============================================

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    if (!GameState.started) {
        GameState.player.x = canvas.width / 2;
        GameState.player.y = canvas.height / 2;
    }
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// ============================================
// SPRITE RENDERING
// ============================================

function drawPlayer() {
    const { x, y, direction } = GameState.player;
    const size = 40;

    // Body
    ctx.fillStyle = '#00ff88';
    ctx.fillRect(x - size/2, y - size/2, size, size);

    // Direction indicator (eyes)
    ctx.fillStyle = '#003320';
    switch(direction) {
        case 'up':
            ctx.fillRect(x - 8, y - size/2 + 4, 6, 6);
            ctx.fillRect(x + 2, y - size/2 + 4, 6, 6);
            break;
        case 'down':
            ctx.fillRect(x - 8, y + size/2 - 10, 6, 6);
            ctx.fillRect(x + 2, y + size/2 - 10, 6, 6);
            break;
        case 'left':
            ctx.fillRect(x - size/2 + 4, y - 8, 6, 6);
            ctx.fillRect(x - size/2 + 4, y + 2, 6, 6);
            break;
        case 'right':
            ctx.fillRect(x + size/2 - 10, y - 8, 6, 6);
            ctx.fillRect(x + size/2 - 10, y + 2, 6, 6);
            break;
    }

    // Glow effect
    ctx.shadowColor = '#00ff88';
    ctx.shadowBlur = 20;
    ctx.fillStyle = 'rgba(0, 255, 136, 0.3)';
    ctx.fillRect(x - size/2 - 5, y - size/2 - 5, size + 10, size + 10);
    ctx.shadowBlur = 0;
}

function drawRoom() {
    const room = ROOMS[GameState.currentRoom];

    // Background
    const gradient = ctx.createRadialGradient(
        canvas.width/2, canvas.height/2, 0,
        canvas.width/2, canvas.height/2, canvas.width/2
    );
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#0f0f1b');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid pattern
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    const gridSize = 50;
    for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    // Draw exits
    drawExits(room);

    // Draw interactables
    room.interactables.forEach(item => {
        drawInteractable(item);
    });
}

function drawExits(room) {
    const doorWidth = 100;
    const doorHeight = 20;

    ctx.font = '20px "Press Start 2P"';
    ctx.textAlign = 'center';

    // Left exit
    if (room.exits.left) {
        const nextRoom = ROOMS[room.exits.left];
        ctx.fillStyle = nextRoom.color;
        ctx.shadowColor = nextRoom.color;
        ctx.shadowBlur = 20;
        ctx.fillRect(0, canvas.height/2 - doorWidth/2, doorHeight, doorWidth);
        ctx.shadowBlur = 0;

        ctx.save();
        ctx.translate(50, canvas.height/2);
        ctx.rotate(-Math.PI/2);
        ctx.fillStyle = nextRoom.color;
        ctx.fillText(`← ${nextRoom.name}`, 0, 0);
        ctx.restore();
    }

    // Right exit
    if (room.exits.right) {
        const nextRoom = ROOMS[room.exits.right];
        ctx.fillStyle = nextRoom.color;
        ctx.shadowColor = nextRoom.color;
        ctx.shadowBlur = 20;
        ctx.fillRect(canvas.width - doorHeight, canvas.height/2 - doorWidth/2, doorHeight, doorWidth);
        ctx.shadowBlur = 0;

        ctx.save();
        ctx.translate(canvas.width - 50, canvas.height/2);
        ctx.rotate(Math.PI/2);
        ctx.fillStyle = nextRoom.color;
        ctx.fillText(`${nextRoom.name} →`, 0, 0);
        ctx.restore();
    }
}

function drawInteractable(item) {
    const isDiscovered = GameState.discoveries.has(item.discovery);
    const pulse = Math.sin(Date.now() / 300) * 0.2 + 0.8;

    // Glow effect for undiscovered items
    if (!isDiscovered && item.discovery) {
        ctx.shadowColor = '#ffd93d';
        ctx.shadowBlur = 30 * pulse;
    }

    // Draw emoji sprite
    ctx.font = `${item.width}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(item.sprite, item.x, item.y);

    ctx.shadowBlur = 0;

    // Interaction hint when player is near
    const dist = Math.hypot(GameState.player.x - item.x, GameState.player.y - item.y);
    if (dist < 80 && !GameState.dialogActive && !GameState.panelActive) {
        ctx.font = '12px "Press Start 2P"';
        ctx.fillStyle = '#ffd93d';
        ctx.fillText('SPACE', item.x, item.y - item.height/2 - 20);
    }
}

// ============================================
// GAME LOOP
// ============================================

function gameLoop() {
    if (GameState.mode !== 'game' || !GameState.started) {
        requestAnimationFrame(gameLoop);
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawRoom();
    drawPlayer();
    updatePlayerMovement();
    checkRoomTransitions();

    requestAnimationFrame(gameLoop);
}

// ============================================
// PLAYER MOVEMENT
// ============================================

const keys = {
    up: false,
    down: false,
    left: false,
    right: false
};

function updatePlayerMovement() {
    if (GameState.dialogActive || GameState.panelActive) return;

    const room = ROOMS[GameState.currentRoom];
    const speed = 6;
    const marginY = 60;

    if (keys.up) {
        GameState.player.y = Math.max(marginY, GameState.player.y - speed);
        GameState.player.direction = 'up';
    }
    if (keys.down) {
        GameState.player.y = Math.min(canvas.height - marginY, GameState.player.y + speed);
        GameState.player.direction = 'down';
    }
    if (keys.left) {
        const leftLimit = room.exits.left ? -10 : 60;
        GameState.player.x = Math.max(leftLimit, GameState.player.x - speed);
        GameState.player.direction = 'left';
    }
    if (keys.right) {
        const rightLimit = room.exits.right ? canvas.width + 10 : canvas.width - 60;
        GameState.player.x = Math.min(rightLimit, GameState.player.x + speed);
        GameState.player.direction = 'right';
    }
}

function checkRoomTransitions() {
    const room = ROOMS[GameState.currentRoom];

    if (GameState.player.x <= 50 && room.exits.left) {
        changeRoom(room.exits.left, 'left');
    }
    if (GameState.player.x >= canvas.width - 50 && room.exits.right) {
        changeRoom(room.exits.right, 'right');
    }
}

function changeRoom(newRoom, direction) {
    GameState.currentRoom = newRoom;
    GameState.visitedRooms.add(newRoom);

    GameState.player.y = canvas.height / 2;
    if (direction === 'left') {
        GameState.player.x = canvas.width - 120;
    } else if (direction === 'right') {
        GameState.player.x = 120;
    }

    updateUI();
    playSound('transition');
}

// ============================================
// INTERACTION
// ============================================

function interact() {
    if (GameState.mode !== 'game') return;
    if (GameState.panelActive) return;

    if (GameState.dialogActive) {
        advanceDialog();
        return;
    }

    const room = ROOMS[GameState.currentRoom];
    for (const item of room.interactables) {
        const dist = Math.hypot(GameState.player.x - item.x, GameState.player.y - item.y);
        if (dist < 80) {
            startInteraction(item);
            break;
        }
    }
}

function startInteraction(item) {
    GameState.currentDialogSequence = item.dialog;
    GameState.currentDialogIndex = 0;
    GameState.currentInteractable = item;

    showDialog(item.dialog[0]);

    if (item.discovery && !GameState.discoveries.has(item.discovery)) {
        GameState.discoveries.add(item.discovery);
        updateUI();
        showAchievement(item.discovery);
        playSound('discovery');
    }
}

function showDialog(text) {
    const dialogBox = document.getElementById('dialog-box');
    const dialogText = document.getElementById('dialog-text');

    dialogBox.classList.remove('hidden');
    GameState.dialogActive = true;

    dialogText.textContent = '';
    let i = 0;
    const typeWriter = setInterval(() => {
        if (i < text.length) {
            dialogText.textContent += text[i];
            i++;
        } else {
            clearInterval(typeWriter);
        }
    }, 30);
}

function advanceDialog() {
    GameState.currentDialogIndex++;

    if (GameState.currentDialogIndex >= GameState.currentDialogSequence.length) {
        closeDialog();
        if (GameState.currentInteractable && GameState.currentInteractable.panel) {
            showPanel(GameState.currentInteractable.panel);
        }
    } else {
        showDialog(GameState.currentDialogSequence[GameState.currentDialogIndex]);
    }
}

function closeDialog() {
    const dialogBox = document.getElementById('dialog-box');
    dialogBox.classList.add('hidden');
    GameState.dialogActive = false;
}

function showPanel(panelData) {
    const panel = document.getElementById('info-panel');
    const title = document.getElementById('panel-title');
    const content = document.getElementById('panel-content');

    title.textContent = panelData.title;
    content.innerHTML = panelData.content;

    panel.classList.remove('hidden');
    GameState.panelActive = true;
}

function closePanel() {
    const panel = document.getElementById('info-panel');
    panel.classList.add('hidden');
    GameState.panelActive = false;
}

function showAchievement(discovery) {
    const achievement = document.getElementById('achievement');
    const name = document.getElementById('achievement-name');

    const displayNames = {
        'about_me': 'About Akshit',
        'languages': 'Programming Languages',
        'frontend': 'Frontend & Backend',
        'research_skills': 'AI & Research Skills',
        'tools': 'Tools & Technologies',
        'project_indiana': 'Indiana Bones',
        'project_compiler': 'Compiler Project',
        'project_calendix': 'Calendix',
        'research_reviewer': 'ReviewerApp - UIST',
        'research_chi': 'AI Bias - CHI 2026',
        'research_eyegaze': 'Eye Gaze Research',
        'research_ml': 'ML Workflows',
        'exp_scapade': 'Scapade Internship',
        'contact_linkedin': 'LinkedIn Portal',
        'contact_github': 'GitHub Portal'
    };

    name.textContent = displayNames[discovery] || discovery;
    achievement.classList.remove('hidden');
    achievement.classList.add('show');

    setTimeout(() => {
        achievement.classList.remove('show');
        setTimeout(() => achievement.classList.add('hidden'), 500);
    }, 2500);

    checkCompletion();
}

function checkCompletion() {
    if (GameState.discoveries.size >= GameState.totalDiscoveries) {
        setTimeout(() => {
            showDialog("CONGRATULATIONS! You've discovered everything about Akshit Jain! Ready to connect?");
        }, 1000);
    }
}

// ============================================
// UI UPDATES
// ============================================

function updateUI() {
    const room = ROOMS[GameState.currentRoom];
    document.getElementById('current-location').textContent = `${room.emoji} ${room.name}`;
    document.getElementById('discovery-count').textContent = GameState.discoveries.size;

    document.querySelectorAll('.map-room').forEach(el => {
        el.classList.remove('active', 'visited');
    });

    document.getElementById(`map-${GameState.currentRoom}`).classList.add('active');

    GameState.visitedRooms.forEach(room => {
        const el = document.getElementById(`map-${room}`);
        if (el && room !== GameState.currentRoom) {
            el.classList.add('visited');
        }
    });
}

// ============================================
// SOUND EFFECTS
// ============================================

function playSound(type) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        switch(type) {
            case 'discovery':
                oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime);
                oscillator.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1);
                oscillator.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
                oscillator.start(audioCtx.currentTime);
                oscillator.stop(audioCtx.currentTime + 0.4);
                break;
            case 'transition':
                oscillator.type = 'square';
                oscillator.frequency.setValueAtTime(200, audioCtx.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
                oscillator.start(audioCtx.currentTime);
                oscillator.stop(audioCtx.currentTime + 0.15);
                break;
        }
    } catch (e) {
        // Audio not supported
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

document.addEventListener('keydown', (e) => {
    if (GameState.mode !== 'game') return;

    // Movement
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.up = true;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.down = true;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;

    // Interact
    if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        interact();
    }

    // Close panel
    if (e.key === 'Escape') {
        if (GameState.panelActive) closePanel();
        if (GameState.dialogActive) closeDialog();
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.up = false;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.down = false;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
});

// Panel close button
document.getElementById('panel-close').addEventListener('click', closePanel);

// ============================================
// GAME START
// ============================================

function startGame() {
    GameState.started = true;
    document.getElementById('game-ui').classList.remove('hidden');

    GameState.player.x = canvas.width / 2;
    GameState.player.y = canvas.height / 2;

    updateUI();
}

// Initialize game loop
gameLoop();

// ============================================
// MOBILE TOUCH CONTROLS
// ============================================

let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
    if (GameState.mode !== 'game') return;

    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchmove', (e) => {
    if (GameState.mode !== 'game' || !GameState.started || GameState.dialogActive || GameState.panelActive) return;

    const touchX = e.touches[0].clientX;
    const touchY = e.touches[0].clientY;

    const dx = touchX - touchStartX;
    const dy = touchY - touchStartY;

    keys.up = dy < -20;
    keys.down = dy > 20;
    keys.left = dx < -20;
    keys.right = dx > 20;
});

document.addEventListener('touchend', () => {
    keys.up = false;
    keys.down = false;
    keys.left = false;
    keys.right = false;

    if (GameState.mode === 'game') {
        interact();
    }
});
