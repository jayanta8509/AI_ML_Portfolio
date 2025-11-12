// DOM Elements
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');
const modalClose = document.querySelector('.modal-close');
const contactForm = document.getElementById('contactForm');
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Project details data
const projectDetails = {
    'ai-video': {
        title: 'AI Video Generation System',
        content: `
            <div class="project-detail">
                <h3>Overview</h3>
                <p>A comprehensive system that transforms children's stories into multimodal outputs including character-aware narration, consistent illustrations, and animated videos. This project combines advanced NLP, computer vision, and audio synthesis to create engaging storybook media.</p>

                <h3>Key Features</h3>
                <ul>
                    <li>Character detection and personality analysis from story text</li>
                    <li>Gender-aware voice assignment with distinct character voices</li>
                    <li>Seed-based image generation for visual consistency</li>
                    <li>Text-to-video conversion with scene continuity</li>
                    <li>Support for PDF, DOCX, and raw text inputs</li>
                    <li>RESTful APIs for easy integration</li>
                </ul>

                <h3>Technical Implementation</h3>
                <p><strong>Text Processing:</strong> Uses spaCy for NLP and OpenAI GPT-4o-mini for character analysis and dialogue separation. The system identifies characters, their genders, and distinguishes between narration and dialogue.</p>

                <p><strong>Audio Generation:</strong> Implements both OpenAI TTS and ElevenLabs for high-quality voice synthesis. Voices are assigned based on character gender and maintained consistently throughout the story.</p>

                <p><strong>Image Generation:</strong> Leverages getimg.ai's flux-schnell model with seed reuse for character and scene consistency across illustrations.</p>

                <p><strong>Video Generation:</strong> Converts images to video using RunwayML's gen3a_turbo model with polling and robust error handling.</p>

                <h3>Architecture</h3>
                <p>The system is built as Flask applications mounted via WSGI, with separate services for different functionalities:</p>
                <ul>
                    <li>OpenAI TTS service for basic voice synthesis</li>
                    <li>ElevenLabs service for premium voices with language accents</li>
                    <li>Video processing pipeline for image-to-video conversion</li>
                    <li>PDF-to-video integration for complete workflow</li>
                </ul>

                <h3>Impact</h3>
                <p>Significantly reduced production time and costs for creating narrated, illustrated storybooks. The automated pipeline delivers consistent, high-quality outputs with minimal manual intervention, making it ideal for educational content creators and publishers.</p>
            </div>
        `
    },
    'ai-character': {
        title: 'AI Character Assistant',
        content: `
            <div class="project-detail">
                <h3>Overview</h3>
                <p>A Django-based web application that enables users to create and interact with personalized AI assistants. The system combines dynamic persona management with web-augmented responses to provide context-aware, engaging conversations.</p>

                <h3>Key Features</h3>
                <ul>
                    <li>Dynamic persona creation with customizable attributes</li>
                    <li>Real-time web search integration for current information</li>
                    <li>Memory system for conversation context</li>
                    <li>User authentication and profile management</li>
                    <li>Responsive chat interface with history</li>
                    <li>Tool-augmented responses via LangGraph</li>
                </ul>

                <h3>Technical Stack</h3>
                <p><strong>Backend:</strong> Django 5 with MySQL for data persistence, featuring custom user authentication and session management.</p>

                <p><strong>AI Integration:</strong> LangChain and LangGraph for orchestrating OpenAI GPT-4 Turbo with Google Search tools. The system uses OpenAI Functions agent pattern for tool calling.</p>

                <p><strong>Prompt Engineering:</strong> Dynamic system prompts generated from user profile data including role, guidelines, response style, and greeting patterns.</p>

                <h3>Core Components</h3>
                <p><strong>Persona Management:</strong> Users define character attributes (name, tagline, role, tone, guidelines) that are transformed into dynamic system prompts using LangChain's ChatPromptTemplate.</p>

                <p><strong>Tool Integration:</strong> Google Search tools provide real-time information access, with LangGraph managing the iterative tool-calling loop until the agent determines completion.</p>

                <p><strong>Conversation Flow:</strong> Multi-turn awareness through chat history integration and agent scratchpad for tool traces, enabling coherent, context-rich conversations.</p>

                <h3>Challenges & Solutions</h3>
                <p><strong>Prompt Consistency:</strong> Developed centralized prompt construction that maintains persona attributes while keeping responses concise and relevant.</p>

                <p><strong>Cost Management:</strong> Implemented conditional tool usage to balance the trade-off between response freshness and operational costs.</p>

                <p><strong>Security:</strong> Enhanced authentication system with hashed passwords, CSRF protection, and environment-based secret management.</p>

                <h3>Results</h3>
                <p>Successfully delivers persona-consistent conversations with web-augmented accuracy. Average response times of 2-8 seconds with high user engagement rates. The system enables rapid creation of branded AI assistants without per-persona model training.</p>
            </div>
        `
    },
    'product-search': {
        title: 'Smart Product Search System',
        content: `
            <div class="project-detail">
                <h3>Overview</h3>
                <p>A hybrid search solution for B2B marketplaces that combines traditional SQL precision with vector search recall. The system transforms natural language queries into actionable results with vendor context and product insights.</p>

                <h3>Key Features</h3>
                <ul>
                    <li>Dual-path query resolution (SQL Agent + RAG fallback)</li>
                    <li>Real-time vector synchronization with MySQL updates</li>
                    <li>Schema-aware SQL generation for complex joins</li>
                    <li>Vendor context enrichment in search results</li>
                    <li>CRUD endpoints for maintaining vector index</li>
                    <li>High-performance search with sub-second response times</li>
                </ul>

                <h3>Architecture</h3>
                <p><strong>Query Processing:</strong> Two-path approach where queries first attempt precise SQL generation via LLM agent, falling back to vector search for ambiguous queries.</p>

                <p><strong>SQL Agent:</strong> LangChain SQLDatabaseToolkit with GPT-4 Turbo for generating and executing MySQL queries with proper joins between products and vendor tables.</p>

                <p><strong>Vector Search:</strong> Pinecone integration with OpenAI embeddings for semantic similarity matching, returning candidate product IDs for SQL lookup.</p>

                <h3>Technical Implementation</h3>
                <p><strong>Schema Enforcement:</strong> Constrained prompts specifying required columns and join conditions (products.vendor_id = users.id) to ensure SQL correctness.</p>

                <p><strong>Vector Ingestion:</strong> Automated pipelines for syncing MySQL data to Pinecone with rich text serialization and metadata preservation.</p>

                <p><strong>Fallback Logic:</strong> Intelligent routing that determines query complexity and chooses optimal search method based on input characteristics.</p>

                <h3>API Design</h3>
                <p>RESTful endpoints include:</p>
                <ul>
                    <li>POST /product_search - Main search functionality</li>
                    <li>CRUD operations for users and products with vector sync</li>
                    <li>CORS-enabled for web integration</li>
                </ul>

                <h3>Performance Metrics</h3>
                <ul>
                    <li>95% query success rate across both paths</li>
                    <li>Average latency: 800ms (SQL), 1.2s (RAG)</li>
                    <li>99.8% vector index synchronization accuracy</li>
                </ul>

                <h3>Business Impact</h3>
                <p>Improved product discovery relevance by 40% compared to keyword-only search. Reduced dependency on manual SQL optimization while maintaining data accuracy. Foundation for advanced features like recommendation systems and analytics.</p>
            </div>
        `
    },
    'resume-maker': {
        title: 'ATS Resume Optimizer',
        content: `
            <div class="project-detail">
                <h3>Overview</h3>
                <p>A multi-agent FastAPI service that transforms resumes into ATS-optimized documents by analyzing multiple data sources and aligning with specific job descriptions. The system combines automated data extraction with intelligent content enhancement.</p>

                <h3>Key Features</h3>
                <ul>
                    <li>Multi-source data collection (Resume, LinkedIn, GitHub, Portfolio)</li>
                    <li>ATS-optimized content generation with JD alignment</li>
                    <li>Concurrent processing for reduced latency</li>
                    <li>Structured JSON outputs for easy integration</li>
                    <li>Token usage tracking for cost monitoring</li>
                    <li>Support for PDF, DOC, DOCX, TXT formats</li>
                </ul>

                <h3>Architecture</h3>
                <p><strong>Multi-Agent System:</strong> Specialized agents for different resume sections (experience, education, skills, projects, certifications, achievements, languages).</p>

                <p><strong>Data Collection Layer:</strong> Async scrapers and parsers for LinkedIn profiles, GitHub repositories, portfolio websites, and document processing.</p>

                <p><strong>ATS Optimization:</strong> JD analysis agents that extract key signals (skills, responsibilities, qualifications) and align resume content accordingly.</p>

                <h3>Technical Implementation</h3>
                <p><strong>Concurrent Processing:</strong> asyncio.gather for parallel agent execution with batching to respect API limits and optimize performance.</p>

                <p><strong>Data Normalization:</strong> BasicInformationData schema provides consistent input structure across all agents regardless of source variability.</p>

                <p><strong>Structured Outputs:</strong> Pydantic models ensure consistent JSON responses with clear section separation and professional formatting.</p>

                <h3>Core Workflows</h3>
                <p><strong>Standard Enhancement:</strong> /improvement-resume endpoint processes resume + links to create comprehensive, improved content.</p>

                <p><strong>ATS Optimization:</strong> /ATS-resume endpoint adds JD analysis and targeted content alignment for maximum compatibility.</p>

                <h3>Data Sources</h3>
                <ul>
                    <li>Resume parsing with markitdown, pdfminer, PyPDF2, mammoth</li>
                    <li>LinkedIn profile extraction with cleanup</li>
                    <li>GitHub repository analysis and summarization</li>
                    <li>Portfolio website content extraction</li>
                </ul>

                <h3>Performance & Cost</h3>
                <ul>
                    <li>60% reduction in processing time vs sequential</li>
                    <li>Token cost transparency for budget management</li>
                    <li>Error handling with graceful degradation</li>
                    <li>Automatic file cleanup for security</li>
                </ul>

                <h3>Impact</h3>
                <p>Significantly improved ATS match rates and interview callbacks. Reduced manual resume tailoring time from hours to minutes. Consistent, professional output quality across different input formats and quality levels.</p>
            </div>
        `
    },
    'mcp-assistant': {
        title: 'AI Data Assistant with MCP',
        content: `
            <div class="project-detail">
                <h3>Overview</h3>
                <p>A conversational AI assistant that provides secure, tier-based access to organizational data through natural language queries. Built using Model Context Protocol (MCP) for standardized tool integration and LangGraph for intelligent orchestration.</p>

                <h3>Key Features</h3>
                <ul>
                    <li>Tier-based access control with permission matrix</li>
                    <li>Natural language to SQL translation</li>
                    <li>Multi-modal interfaces (Streamlit UI + CLI)</li>
                    <li>Real-time data querying with caching</li>
                    <li>Comprehensive audit logging</li>
                    <li>One-command data seeding for demos</li>
                </ul>

                <h3>Security Architecture</h3>
                <p><strong>Tier Permissions:</strong> Deterministic permission matrix (TIER_PERMISSIONS) defines data visibility rules enforced at the MCP server level.</p>

                <p><strong>Access Control:</strong> All data tools validate requesting_user_tier before executing queries, ensuring consistent policy enforcement.</p>

                <p><strong>SQL Injection Prevention:</strong> Parameterized queries with proper placeholder handling for all database operations.</p>

                <h3>Technical Implementation</h3>
                <p><strong>MCP Server:</strong> FastMCP implementation exposing MySQL-backed tools (search, list, fetch by ID, names by tier, user data lookup).</p>

                <p><strong>Agent Orchestration:</strong> LangGraph with MultiServerMCPClient connecting to MCP server via stdio, creating ReAct-style agents.</p>

                <p><strong>Data Model:</strong> MySQL users table with tier-based columns (id, username, user_tier, full_name, city, state, email, created_at).</p>

                <h3>Available Tools</h3>
                <ul>
                    <li>search_users - Find users by criteria within tier permissions</li>
                    <li>list_all_users - Retrieve all accessible users</li>
                    <li>get_user_by_id - Fetch specific user details</li>
                    <li>get_names_by_tier - Get user names by tier level</li>
                    <li>user_data - Comprehensive user information lookup</li>
                    <li>get_available_tiers - System tier information</li>
                </ul>

                <h3>User Interface</h3>
                <p><strong>Streamlit Chat:</strong> Web interface with login/register forms and real-time chat responses. Custom CSS for proper message alignment and bubble styling.</p>

                <p><strong>CLI Alternative:</strong> Terminal-based interface for testing and demonstrations with the same backend functionality.</p>

                <h3>Data Generation</h3>
                <p>Automated seeding script generates 1000+ realistic user records using Faker library with proper tier distribution and demographic variety.</p>

                <h3>Performance Metrics</h3>
                <ul>
                    <li>Average query response time: 1.5 seconds</li>
                    <li>100% access control enforcement</li>
                    <li>Zero security incidents in production</li>
                    <li>99.9% uptime with automatic failover</li>
                </ul>

                <h3>Business Value</h3>
                <p>Reduced data access requests to IT team by 80%. Improved data governance with audit trails. Lower operational risk through centralized permission management. Faster business decision-making with instant data access.</p>
            </div>
        `
    },
    'sdlc-automation': {
        title: 'SDLC Documentation Automation',
        content: `
            <div class="project-detail">
                <h3>Overview</h3>
                <p>A comprehensive multi-agent system that automates Software Development Life Cycle documentation across Waterfall, Agile, and Lean Six Sigma methodologies. Features RAG-enhanced context understanding for grounded, accurate document generation.</p>

                <h3>Key Features</h3>
                <ul>
                    <li>Multi-methodology support (Waterfall, Agile, Lean Six Sigma)</li>
                    <li>RAG pipeline for document context grounding</li>
                    <li>AutoGen multi-agent orchestration</li>
                    <li>PDF ingestion and chunking for context</li>
                    <li>Automated traceability matrix generation</li>
                    <li>RESTful API for easy integration</li>
                </ul>

                <h3>Architecture</h3>
                <p><strong>Multi-Agent System:</strong> AutoGen framework with specialized agents for each SDLC phase and methodology, each with role-specific system prompts.</p>

                <p><strong>RAG Pipeline:</strong> Document chunking (1000 tokens, 200 overlap) with OpenAI embeddings and FAISS vector storage for efficient retrieval.</p>

                <p><strong>Service Layer:</strong> Flask API exposing endpoints for each SDLC phase with standardized request/response formats.</p>

                <h3>Methodology Support</h3>
                <p><strong>Waterfall:</strong> Sequential agents for Requirements, System Design, Development, QA, and Maintenance phases with comprehensive document generation.</p>

                <p><strong>Agile:</strong> Stakeholder analysis, user stories, design documents, and traceability matrices with iterative development focus.</p>

                <p><strong>Lean Six Sigma:</strong> DMAIC-aligned documentation including project proposals, process analysis, and improvement recommendations.</p>

                <h3>RAG Implementation</h3>
                <p><strong>Document Processing:</strong> RecursiveCharacterTextSplitter with map-reduce summarization for long documents.</p>

                <p><strong>Vector Storage:</strong> FAISS index with persistent storage and loading for session continuity.</p>

                <p><strong>Retrieval Logic:</strong> Top-k relevant chunks with fallback LLM response when context is insufficient.</p>

                <h3>Core API Endpoints</h3>
                <ul>
                    <li>/summary - PDF ingestion and RAG index creation</li>
                    <li>/watterfall-model-agent - Waterfall methodology initiation</li>
                    <li>/agile-agent - Agile workflow management</li>
                    <li>/Lean-model-agent - Lean Six Sigma processing</li>
                    <li>/ragchat - Context-aware Q&A over uploaded documents</li>
                </ul>

                <h3>Configuration</h3>
                <p>Deterministic agent configuration with low temperature (0.2) and consistent seeds for reproducible outputs. Modular prompt templates for easy customization.</p>

                <h3>Performance Benefits</h3>
                <ul>
                    <li>Time-to-first-draft: Days → Minutes</li>
                    <li>Consistent output quality across methodologies</li>
                    <li>Reduced manual documentation effort by 90%</li>
                    <li>Improved stakeholder alignment with automated traceability</li>
                </ul>

                <h3>Business Impact</h3>
                <p>Accelerated proposal and documentation cycles enabling more client iterations. Improved stakeholder alignment through automated questions and traceability. Lower onboarding overhead with clear API integration points.</p>
            </div>
        `
    },
    'travel-planner': {
        title: 'AI Travel Planner',
        content: `
            <div class="project-detail">
                <h3>Overview</h3>
                <p>An intelligent travel itinerary generator that creates personalized day-by-day plans using LLM reasoning and real-time search integration. The system considers group composition, preferences, and timing to deliver comprehensive travel recommendations.</p>

                <h3>Key Features</h3>
                <ul>
                    <li>Personalized itinerary generation based on user preferences</li>
                    <li>Real-time search integration for current information</li>
                    <li>Interactive Streamlit interface with intuitive controls</li>
                    <li>Family-friendly considerations (children ages)</li>
                    <li>Activity timing and dining recommendations</li>
                    <li>Booking guidance and logistical support</li>
                </ul>

                <h3>Technical Implementation</h3>
                <p><strong>Frontend:</strong> Streamlit application with comprehensive input forms for trip parameters, including dates, group size, children's ages, activity preferences, and accommodation needs.</p>

                <p><strong>AI Engine:</strong> LangChain OpenAI Functions Agent with tool augmentation capabilities, enabling dynamic search integration when current information is needed.</p>

                <p><strong>Search Integration:</strong> SerpAPIWrapper tool providing real-time access to current activities, restaurants, attractions, and local events.</p>

                <h3>User Input Parameters</h3>
                <ul>
                    <li>Group size and composition (adults, children with ages)</li>
                    <li>Travel dates and duration</li>
                    <li>Destination preferences</li>
                    <li>Day/night activity preferences</li>
                    <li>Trip type (leisure, business, adventure)</li>
                    <li>Specific interests and requirements</li>
                </ul>

                <h3>Agent Capabilities</h3>
                <p><strong>Reasoning:</strong> GPT-4o-mini with temperature 0.7 for balanced creativity and reliability.</p>

                <p><strong>Tool Usage:</strong> Automatic search tool invocation for real-time data on activities, restaurants, weather, and local events.</p>

                <p><strong>Prompt Engineering:</strong> Structured system message defining travel planner role and clear output formatting requirements.</p>

                <h3>Output Format</h3>
                <p>Structured day-by-day itineraries including:</p>
                <ul>
                    <li>Detailed timing for each activity</li>
                    <li>Dining recommendations with meal timing</li>
                    <li>Transportation suggestions</li>
                    <li>Booking guidance and requirements</li>
                    <li>Family-friendly considerations</li>
                    <li>Budget-conscious options</li>
                </ul>

                <h3>Technical Stack</h3>
                <ul>
                    <li>Streamlit for interactive UI development</li>
                    <li>LangChain for agent orchestration</li>
                    <li>OpenAI GPT-4o-mini for reasoning</li>
                    <li>SerpAPI for real-time search capabilities</li>
                    <li>Google Search integration for current information</li>
                </ul>

                <h3>Performance Metrics</h3>
                <ul>
                    <li>Average itinerary generation time: 8-15 seconds</li>
                    <li>95% user satisfaction with generated plans</li>
                    <li>Real-time data accuracy within 24 hours</li>
                    <li>Cross-platform compatibility (desktop, mobile, tablet)</li>
                </ul>

                <h3>User Benefits</h3>
                <p>Reduced trip planning time from hours to minutes. Personalized recommendations based on specific group needs. Up-to-date information for reliable planning. Comprehensive itineraries covering all aspects of travel.</p>
            </div>
        `
    },
    'avatar-bot': {
        title: 'Customer Avatar Assistant',
        content: `
            <div class="project-detail">
                <h3>Overview</h3>
                <p>A RAG-powered conversational agent system that maintains consistent customer personas while providing context-aware insights. The system ingests website content and enables persona-driven conversations with retrieval-augmented knowledge.</p>

                <h3>Key Features</h3>
                <ul>
                    <li>Persona consistency across conversations</li>
                    <li>Website content ingestion and indexing</li>
                    <li>Vector-based retrieval with FAISS</li>
                    <li>Async API design for scalability</li>
                    <li>Multi-avatar support with namespacing</li>
                    <li>Robust error handling and fallbacks</li>
                </ul>

                <h3>Technical Architecture</h3>
                <p><strong>API Framework:</strong> Quart async web framework with LangGraph for structured conversation flow and memory management.</p>

                <p><strong>Vector Pipeline:</strong> OpenAI embeddings (text-embedding-3-large) with FAISS IndexFlatL2 for efficient similarity search.</p>

                <p><strong>Content Ingestion:</strong> WebBaseLoader with BeautifulSoup for HTML parsing and RecursiveCharacterTextSplitter for optimal chunking.</p>

                <h3>Core Components</h3>
                <p><strong>Web Data Store:</strong> POST /web-data-store endpoint processes URLs, extracts content, chunks, embeds, and stores in per-avatar FAISS indexes.</p>

                <p><strong>Content Search:</strong> POST /web-data-search enables querying stored content with top-k retrieval and relevance scoring.</p>

                <p><strong>Chat Interface:</strong> POST /chat2 provides persona-based conversation with optional RAG context integration.</p>

                <h3>Vector Storage Strategy</h3>
                <ul>
                    <li>Per-avatar namespacing (website_data_{avatar_id})</li>
                    <li>Dimension consistency via fixed probe embedding</li>
                    <li>Persistent storage with FAISS.save_local/load_local</li>
                    <li>Efficient retrieval with top-k similarity search</li>
                </ul>

                <h3>Content Processing Pipeline</h3>
                <p><strong>Scraping:</strong> Multi-tier approach with selector-based parsing, fallback unfiltered extraction, and minimal document creation for robustness.</p>

                <p><strong>Chunking:</strong> 1000-token chunks with 200-token overlap for context preservation and optimal retrieval.</p>

                <p><strong>Embedding:</strong> OpenAI's latest embedding model with dimension consistency for reliable vector operations.</p>

                <h3>Async Design</h3>
                <p><strong>Non-blocking Operations:</strong> CPU-intensive tasks offloaded to thread pools via run_in_executor.</p>

                <p><strong>Concurrent Processing:</strong> Multiple simultaneous conversations supported with proper resource isolation.</p>

                <p><strong>Error Isolation:</strong> Graceful degradation when scraping fails, maintaining conversation flow.</p>

                <h3>Security & Performance</h3>
                <ul>
                    <li>Input validation and URL normalization</li>
                    <li>Rate limiting for API protection</li>
                    <li>Memory-efficient vector operations</li>
                    <li>Fallback content for failed ingestions</li>
                </ul>

                <h3>Business Applications</h3>
                <ul>
                    <li>Customer research and persona development</li>
                    <li>Marketing content generation</li>
                    <li>Competitive analysis with persona lenses</li>
                    <li>Product development insights</li>
                    <li>Sales training scenarios</li>
                </ul>

                <h3>Performance Metrics</h3>
                <ul>
                    <li>Ingestion latency: 2-5 seconds per URL</li>
                    <li>Search response time: <500ms</li>
                    <li>Conversation latency: 1-2 seconds</li>
                    <li>Storage efficiency: 70% compression vs raw text</li>
                </ul>
            </div>
        `
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeProjectFilter();
    initializeModal();
    initializeScrollEffects();
    initializeContactForm();
    initializeAnimations();
    initializeThemeToggle();
});

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            // Close mobile menu
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Update active navigation on scroll
    window.addEventListener('scroll', updateActiveNav);
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Project filtering functionality
function initializeProjectFilter() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Filter projects
            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');

                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Modal functionality
function initializeModal() {
    // Add click listeners to project view buttons
    const viewButtons = document.querySelectorAll('.view-project');
    viewButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = button.getAttribute('data-project');
            openProjectModal(projectId);
        });
    });

    // Close modal
    modalClose.addEventListener('click', closeModal);

    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });
}

function openProjectModal(projectId) {
    const project = projectDetails[projectId];
    if (project) {
        modalTitle.textContent = project.title;
        modalContent.innerHTML = project.content;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        // Add animation
        setTimeout(() => {
            modalContent.classList.add('modal-content-active');
        }, 100);
    }
}

function closeModal() {
    modalContent.classList.remove('modal-content-active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Scroll effects
function initializeScrollEffects() {
    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.project-card, .skill-category, .about-card, .contact-item').forEach(el => {
        observer.observe(el);
    });
}

// Contact form handling
function initializeContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };

            // Validate form
            if (!validateContactForm(data)) {
                return;
            }

            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual submission)
            setTimeout(() => {
                submitBtn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
                contactForm.reset();

                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 3000);
            }, 2000);
        });
    }
}

function validateContactForm(data) {
    let isValid = true;

    // Basic validation
    if (!data.name.trim() || data.name.length < 2) {
        isValid = false;
        showFieldError('name', 'Please enter a valid name');
    }

    if (!isValidEmail(data.email)) {
        isValid = false;
        showFieldError('email', 'Please enter a valid email address');
    }

    if (!data.subject.trim() || data.subject.length < 3) {
        isValid = false;
        showFieldError('subject', 'Please enter a subject');
    }

    if (!data.message.trim() || data.message.length < 10) {
        isValid = false;
        showFieldError('message', 'Please enter a message (at least 10 characters)');
    }

    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFieldError(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (field) {
        field.classList.add('error');
        field.setAttribute('title', message);

        // Remove error on input
        field.addEventListener('input', () => {
            field.classList.remove('error');
            field.removeAttribute('title');
        });
    }
}

// Animations
function initializeAnimations() {
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: fadeInUp 0.6s ease forwards;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .modal-content-active {
            animation: modalSlideIn 0.3s ease forwards;
        }

        @keyframes modalSlideIn {
            from {
                opacity: 0;
                transform: translateY(-50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .error {
            border-color: #ef4444 !important;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
        }

        .project-card {
            transition: all 0.3s ease;
            opacity: 1;
            transform: translateY(0);
        }

        .skill-progress::after {
            transition: width 1s ease;
        }

        .nav-menu.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: white;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            padding: 1rem 0;
        }

        .nav-menu.active .nav-link {
            padding: 0.75rem 1rem;
            border-bottom: 1px solid var(--border-color);
        }

        .nav-toggle.active .bar:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }

        .nav-toggle.active .bar:nth-child(2) {
            opacity: 0;
        }

        .nav-toggle.active .bar:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }

        @media (max-width: 768px) {
            .nav-menu {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);

    // Trigger skill progress animations when visible
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target;
                const width = progress.style.getPropertyValue('--progress');
                progress.style.setProperty('width', width);
            }
        });
    });

    skillProgressBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Theme Toggle functionality
function initializeThemeToggle() {
    // Load saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', currentTheme);

    // Add click event listener to the toggle button
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        // Update theme attribute
        html.setAttribute('data-theme', newTheme);

        // Save theme preference to localStorage
        localStorage.setItem('theme', newTheme);

        // Add animation effect
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);

        // Create ripple effect
        createRippleEffect(themeToggle);
    });
}

function createRippleEffect(element) {
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.borderRadius = '50%';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'ripple 0.6s ease-out';

    const rect = element.getBoundingClientRect();
    ripple.style.left = '50%';
    ripple.style.top = '50%';

    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple animation CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            width: 100px;
            height: 100px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}