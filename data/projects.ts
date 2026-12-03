export type Project = {
  slug: string;
  title: string;
  period: string;
  projectType: "personal" | "hospital" | "coursework";
  showInProjectsGrid?: boolean;
  showInGallery?: boolean;
  galleryOrder?: number;
  tags: string[];
  summary: string;
  galleryThumbnail?: string;
  projectsThumbnail?: string;
  thumbnail?: string;
  galleryThumbnailYouTubeUrl?: string;
  projectsThumbnailYouTubeUrl?: string;
  thumbnailYouTubeUrl?: string;
  keyVisualYouTubeUrl?: string;
  posterImage?: string;
  galleryImages?: string[];
  videoUrl?: string;
  description: {
    background: string;
    role: string;
    process: string;
    result: string;
  };
  paperLink?: string;
  pdfLink?: string;
};

export const projects: Project[] = [
  {
    projectType: "personal",
    showInGallery: true,
    galleryOrder: 1,
    projectsThumbnail: "/images/le-petit-care-grid.png",
    projectsThumbnailYouTubeUrl: "",
    galleryThumbnail: "/images/lpc_fig3.jpg",
    thumbnailYouTubeUrl: "https://youtu.be/4Eh8qITCD0c",
    keyVisualYouTubeUrl: "https://youtu.be/4Eh8qITCD0c",
    galleryImages: ["/images/lpc_fig1.jpg", "/images/lpc_fig2.jpg", "/images/lpc_fig3.jpg"],
    slug: "le-petit-care",
    title: "Le Petit Care: A Child-Attuned Design for Personalized ADHD Symptom Management Through AI-powered Extended Reality",
    period: "2025.01 – 2025.04",
    tags: ["Research", "UX Design", "XR", "AI"],
    summary:
      "A child-attuned AI+XR digital therapeutic concept for ADHD screening and personalized behavioral development.",
    description: {
      background:
        "Le Petit Care addresses limitations of medication-only intervention by supporting ADHD symptom management through immersive and personalized care. The project focuses on reducing stigma and negative self-identity during diagnosis and treatment, while improving accessibility and engagement for children.",
      role:
        "I contributed to HCI/UX research and service design strategy, including interview insight synthesis, child-centered interaction design, and narrative-based therapeutic flow planning for the XR experience.",
      process:
        "The team used a mixed-method process: expert interviews (child studies, psychiatry, digital healthcare), interdisciplinary literature review, and iterative prototyping in Unity+C#. We designed a storytelling framework inspired by The Little Prince, where children complete immersive missions while the system captures multimodal signals (voice, head/hand/eye movement). Based on DSM-5 aligned criteria and ADHD-RS-informed features, AI screening supports tailored behavioral training across attention, working memory, executive function, impulse control, behavioral regulation, and emotional regulation.",
      result:
        "Selected as ACM CHI 2025 Student Design Competition Finalist (CHI EA '25, Yokohama). Preliminary user study validated immersion potential and revealed clear UX improvements for dialogue length, mission clarity, and interaction affordances."
    },
    paperLink: "https://doi.org/10.1145/3706599.3720300",
    pdfLink: "/docs/le-petit-care-chi25.pdf"
  },
  {
    projectType: "coursework",
    showInGallery: false,
    galleryOrder: 2,
    thumbnail: "/images/vpt_fig1.png",
    galleryImages: ["/images/vpt_fig1.png"],
    slug: "vpt-robot",
    title: "Can It See or Just Look? The Role of Eyes and Beliefs in Visual Perspective Taking with Social Robots",
    period: "2025.04 – 2025.07",
    tags: ["Research", "Social Robot"],
    summary:
      "Coursework-based experimental HRI study at Technische Universität Berlin on how visible eyes and belief cues shape Level-1 visual perspective taking toward humanoid robots.",
    description: {
      background:
        "As social robots become more common, it is critical to understand when humans spontaneously adopt a robot's perspective. Prior findings suggested humanoid form may be enough, but appearance-based and belief-based cues were often confounded. This project disentangled those factors by testing whether visible eyes and explicit beliefs about visual capacity independently trigger VPT1.",
      role:
        "I contributed to study framing and HRI experiment design, including condition definition around robot visual morphology (eyes/no eyes) and belief manipulation (can see/cannot see), as well as interpretation of altercentric intrusion outcomes for social robot design implications.",
      process:
        "We conducted a three-experiment dot-matching paradigm based on VPT1 tasks. Experiment 1 replicated prior work with a humanoid robot with visible eyes. Experiment 2 removed visible eyes and introduced a red lamp cue indicating the robot could not see. Experiment 3 used an eye-less robot with a green lamp and instruction that it could see. Reaction time and accuracy were analyzed (mixed ANOVA + follow-up tests) to evaluate altercentric and egocentric intrusion effects.",
      result:
        "Altercentric intrusion was replicated in the visible-eyes condition but disappeared when eyes were removed, indicating that eye-like visual morphology is a critical cue for spontaneous VPT1 in this setup. Accuracy showed a general inconsistency cost, while reaction time was the more sensitive VPT signal. Experiment 3 remained inconclusive due to insufficient sample size, motivating follow-up studies with stronger belief manipulations and larger samples."
    },
    pdfLink: "/docs/vpt-social-robot-2025.pdf"
  },
  {
    projectType: "hospital",
    showInGallery: true,
    galleryOrder: 3,
    thumbnail: "/images/srped_fig1.jpg",
    galleryImages: ["/images/srped_fig1.jpg"],
    slug: "samsung-hospital",
    title: "Research on Pediatric Social Robot Interaction: Rule-Based vs. LLM-Based Systems",
    period: "2025.10 – Present",
    tags: ["Research", "UX Design", "AI", "Social Robot"],
    summary: "The Impact of Conversational Approaches in Pediatric Robot-Mediated Interventions on Children's Responses in Hospital Settings: A Comparative Study of Rule-Based vs. LLM-Based Systems",
    description: {
      background:
        "Pediatric patients in hospital settings often experience significant psychological distress, and social robots have emerged as a promising tool for emotional support and intervention. However, most existing studies examine robot-mediated interactions at the group level, with limited attention to how individual child characteristics shape responses. This gap highlights the need for studies that incorporate standardized psychometric measures to better understand variability in pediatric robot interaction.",
      role: "As part of a multidisciplinary research team at Samsung Medical Center, I was responsible for conducting the systematic literature review, administering usability and robot perception assessments during the experiment, and analyzing child responses from post-session video recordings. I am currently integrating these findings into a qualitative manuscript under preparation.",
      process:
        "Individual characteristics were assessed using JTCI, CBCL, STAI, and a custom-developed pre-session child characteristics questionnaire. Usability and robot perception were measured via UEQ-S and Godspeed administered directly with child participants, and behavioral responses were systematically observed and coded from full-session video recordings.",
      result:
        "The integrated analysis of psychometric profiles and observed behavioral responses forms the basis for describing individual difference patterns in children's reactions to robot-mediated interaction. These findings are currently being synthesized into a qualitative manuscript targeting submission to an SSCI-indexed journal."
    },
    paperLink: ""
  },
  {
    projectType: "personal",
    showInGallery: true,
    galleryOrder: 4,
    projectsThumbnail: "/images/sophybara-grid.png",
    projectsThumbnailYouTubeUrl: "",
    galleryThumbnail: "/images/dojo_fig2.png",
    thumbnailYouTubeUrl: "https://youtu.be/5hgTFwhwkB0",
    keyVisualYouTubeUrl: "https://youtu.be/5hgTFwhwkB0",
    galleryImages: ["/images/dojo_fig1.png", "/images/dojo_fig2.png", "/images/dojo_fig3.png"],
    slug: "sophybara",
    title: "SophyBARA: Reviving Philosophical Discourse through Anthropomorphic Capybara Agents",
    period: "2025.08 – Present",
    tags: ["Research", "UX Design", "AI", "Philosophy"],
    summary:
      "A RAG-based multi-agent debate platform where capybara philosophers scaffold critical inquiry through participatory AI discourse.",
    description: {
      background:
        "Traditional philosophy education often remains text-centric and one-size-fits-all, making abstract concepts difficult for novices to engage with. Existing AI philosophy tools also tend to rely on one-on-one Q&A that hides reasoning trajectories and limits dialectical friction. SophyBARA was designed to lower barriers while preserving rigor by combining approachable anthropomorphic personas with structured philosophical debate.",
      role:
        "I led the end-to-end concept design and HCI framing of SophyBARA, including interaction architecture (1:1 Chat to Arena transition), participatory intervention design, and philosophical scaffolding strategy. I also contributed to persona/UX direction for capybara philosopher agents and narrative accessibility decisions for novice users.",
      process:
        "The system was implemented as a web platform using a LangChain + FastAPI backend with a customized RAG pipeline over philosophical corpora and philosopher metadata. User questions are transformed via a Four-Axis framework (Ontological, Axiological, Methodological, Process/History), then mapped to debate agendas. In the Arena, CEDA-inspired stages (constructive speech, cross-examination, rebuttal) externalize argument flow, while turn-based user interventions support direct questioning and third-philosopher summoning for cognitive scaffolding.",
      result:
        "SophyBARA was deployed in-the-wild at a Seoul Business Agency XR/AI conference exhibition (Feb 2026). Formative feedback from 12 visitors indicated reduced psychological barriers and stronger reframing of binary thinking. The project was prepared as an ACM DIS 2026 interactive demo submission, with next steps including stronger pedagogical guidance and a structured closing mechanism for debate resolution."
    },
    pdfLink: "/docs/dis26e-sub5962-i8.pdf",
  },
  {
    projectType: "personal",
    showInGallery: true,
    galleryOrder: 5,
    projectsThumbnail: "/images/xnode-grid.png",
    projectsThumbnailYouTubeUrl: "",
    galleryThumbnail: "/images/uxr_fig1.png",
    thumbnailYouTubeUrl: "https://www.youtube.com/watch?v=5Wr0mHVSbeA",
    keyVisualYouTubeUrl: "https://www.youtube.com/watch?v=5Wr0mHVSbeA",
    galleryImages: [
      "/images/xnode-detail/xnode-0.png",
      "/images/xnode-detail/xnode-1.png",
      "/images/xnode-detail/xnode-2.png",
      "/images/xnode-detail/xnode-3.png",
      "/images/xnode-detail/xnode-4.png",
      "/images/xnode-detail/xnode-5.png",
      "/images/xnode-detail/xnode-6.png",
      "/images/xnode-detail/xnode-8.png",
      "/images/xnode-detail/xnode-9.png",
      "/images/xnode-detail/xnode-10.png"
    ],
    slug: "xreal-xmc-uxr-lab",
    title: "Xnode: An AI-assisted Collaboration Platform for XR Production Teams",
    period: "2025.04 – Present",
    tags: ["Research", "UX Design", "XR", "AI"],
    summary:
      "An AI-assisted collaboration platform for XR production teams, designed to reduce communication and decision bottlenecks.",
    description: {
      background:
        "XR content production involves multiple roles with different domain vocabularies and fragmented context across meetings and artifacts. The team identified recurring bottlenecks in cross-functional communication, shared terminology alignment, and decision traceability during fast-paced project cycles.",
      role:
        "I contributed as a user researcher in UXR Lab, helping define research questions, synthesize collaboration pain points, and shape the user-centered requirements for the platform's assistant workflows.",
      process:
        "The project followed a research-to-product flow including observation study, desk research, focus group interviews, affinity diagram sessions, in-depth interviews, prompt analysis, prototype testing, and MVP refinement. Findings were translated into product goals: domain-aware response generation, team language dictionary building via labeling, and context timeline support using meeting minutes and project data.",
      result:
        "The team proposed an architecture combining preprocessing pipelines, RAG retrieval, vector search (Supabase), and assistant orchestration (Claude API/Gemini + file search) to support project Q&A, meeting summarization, and context-aware collaboration. A demo and staged roadmap were defined for real deployment in XREAL workflows."
    },
    pdfLink: "/docs/xreal-xmc-spring-2026.pdf"
  },
  {
    projectType: "personal",
    showInProjectsGrid: false,
    showInGallery: false,
    galleryOrder: 6,
    thumbnail: "/images/acting_fig1.png",
    galleryImages: ["/images/acting_fig1.png"],
    slug: "acting-theory",
    title: "Beyond Role Prompting: An Acting Theory-Based Framework for Authentic and Consistent AI Persona Design",
    period: "2026.03 – Present",
    tags: ["Research", "AI"],
    summary:
      "A prompt design framework that reinterprets Stanislavski through Stella Adler to build imagination-based AI persona authenticity.",
    description: {
      background:
        "Many AI character personas in content and entertainment still rely on shallow role prompting (tone and adjective lists), which often fails to sustain coherence and believable behavior. This project investigates acting theory as a rigorous design resource for persona construction, while addressing the structural limitation that AI lacks lived emotional memory.",
      role:
        "I designed the core research framing and conceptual model, including the Stanislavski-Adler reinterpretation strategy, concept selection criteria for AI applicability, and prompt-level operationalization for persona design.",
      process:
        "The framework filtered acting concepts using three criteria: operability in prompt text, structural fit with AI constraints, and contribution to authenticity (consistency, contextual responsiveness, human-likeness). Key constructs were translated into prompt modules: Given Circumstances, Super-objective, Magic If, and Units & Objectives. A comparative pilot test (Claude Sonnet 4.6) contrasted baseline role prompting vs framework prompting using identical Hamlet utterance probes.",
      result:
        "Compared to baseline role prompting, the framework condition showed stronger cross-turn consistency, better context-sensitive goal shifts, and more authentic-seeming internal tension in responses. The work establishes a transferable prompt framework for AI character design and is positioned for conference submission and follow-up validation studies."
    },
  },
  {
    projectType: "hospital",
    showInGallery: false,
    galleryOrder: 7,
    thumbnail: "/images/mri_fig1.png",
    galleryImages: ["/images/mri_fig1.png"],
    slug: "mri-comb-scoping-review",
    title: "Research on Non-Sedation MRI Preparation Interventions for Children",
    period: "2026.03 – Present",
    tags: ["Research", "Healthcare"],
    summary:
      "A theory-driven scoping review mapping paediatric non-sedation MRI preparation interventions through the COM-B behaviour model.",
    description: {
      background:
        "MRI requires children to remain still in a loud, enclosed environment, which can be frightening and often leads to sedation with additional medical risk. While many preparation programmes aim to reduce sedation needs, they have usually been developed without a shared theoretical lens, making it difficult to explain heterogeneous outcomes.",
      role:
        "Prior reviews of paediatric MRI preparation interventions reported outcomes in inconsistent ways, making it difficult to identify what specific features of an intervention actually drive success. I conducted a cross-disciplinary search — spanning frameworks from health literacy, participatory pathways, and behavioural science — to find an analytical lens that could systematically explain which intervention characteristics matter and why. I identified the COM-B model as best suited for this purpose and led the scoping review using it as the organising framework, in preparation for submission to Pediatric Radiology.",
      process:
        "Following PRISMA-ScR guidelines, eligible studies were systematically identified across multiple databases and screened for inclusion. Each included intervention was mapped onto the six sub-components of the COM-B model, with recurring design patterns and measurement gaps inductively extracted across studies rather than scored at the individual study level.",
      result:
        "The synthesis showed that most interventions emphasize procedural understanding, while physical stillness training, social support design, and automatic fear reduction remain consistently undertargeted. The resulting COM-B map provides a theory-based agenda for designing more comprehensive paediatric MRI preparation programmes and defining priority outcomes for future studies."
    }
  },
  {
    projectType: "personal",
    showInGallery: false,
    galleryOrder: 8,
    projectsThumbnail: "/images/fictory-grid.png",
    galleryImages: [
      "/images/fictory-detail/fictory-182.png",
      "/images/fictory-detail/fictory-183.png",
      "/images/fictory-detail/fictory-183-1.png",
      "/images/fictory-detail/fictory-184.png",
      "/images/fictory-detail/fictory-185.png",
      "/images/fictory-detail/fictory-186.png",
      "/images/fictory-detail/fictory-187.png"
    ],
    slug: "fictory",
    title: "Nworld",
    period: "2026.05 – 2026.06",
    tags: ["Research", "UX Design", "AI"],
    summary:
      "A mobile-first AI fandom storytelling platform where users co-create episodic chat narratives with character agents, switch scene cards in real time, and compose participatory story arcs through interactive dialogue and recommendation flows.",
    description: {
      background:
        "Nworld addresses the gap between passive content consumption and active narrative participation in fandom communities. The project explores how AI-native storytelling interfaces can support emotionally engaging, user-driven story construction while preserving coherence and character voice.",
      role:
        "I led the end-to-end UX concept and interaction design direction, including fan behavior insight synthesis, narrative flow design, character-agent interaction patterns, and mobile interface strategy for episodic storytelling.",
      process:
        "The workflow combined competitive analysis, fandom journey mapping, scenario prototyping, and iterative interaction testing. Key features were refined around AI character recommendation, chat-based scene progression, and card-driven narrative branching to balance creative freedom with story continuity.",
      result:
        "The resulting concept defines a scalable product direction for AI-powered fandom storytelling, with validated UX hypotheses on immersion, creative agency, and replayability. Nworld is currently being advanced toward higher-fidelity prototype evaluation."
    }
  },
  {
    projectType: "coursework",
    showInGallery: true,
    galleryOrder: 9,
    projectsThumbnail: "/images/campus-visual-grid.png",
    galleryThumbnail: "/images/campus-visual-grid.png",
    galleryImages: [
      "/images/campus-visual-detail/campus-visual-01.png",
      "/images/campus-visual-detail/campus-visual-02.png",
      "/images/campus-visual-detail/campus-visual-03.png",
      "/images/campus-visual-detail/campus-visual-04.png",
      "/images/campus-visual-detail/campus-visual-05.png",
      "/images/campus-visual-detail/campus-visual-06.png",
      "/images/campus-visual-detail/campus-visual-07.png",
      "/images/campus-visual-detail/campus-visual-08.png",
      "/images/campus-visual-detail/campus-visual-09.png",
      "/images/campus-visual-detail/campus-visual-10.png",
      "/images/campus-visual-detail/campus-visual-11.png",
      "/images/campus-visual-detail/campus-visual-12.png",
      "/images/campus-visual-detail/campus-visual-13.png",
      "/images/campus-visual-detail/campus-visual-14.png",
      "/images/campus-visual-detail/campus-visual-15.png",
      "/images/campus-visual-detail/campus-visual-16.png",
      "/images/campus-visual-detail/campus-visual-17.png",
      "/images/campus-visual-detail/campus-visual-18.png",
      "/images/campus-visual-detail/campus-visual-19.png",
      "/images/campus-visual-detail/campus-visual-20.png",
      "/images/campus-visual-detail/campus-visual-21.png",
      "/images/campus-visual-detail/campus-visual-22.png",
      "/images/campus-visual-detail/campus-visual-23.png",
      "/images/campus-visual-detail/campus-visual-24.png",
      "/images/campus-visual-detail/campus-visual-25.png",
      "/images/campus-visual-detail/campus-visual-26.png",
      "/images/campus-visual-detail/campus-visual-27.png",
      "/images/campus-visual-detail/campus-visual-28.png",
      "/images/campus-visual-detail/campus-visual-29.png",
      "/images/campus-visual-detail/campus-visual-30.png",
      "/images/campus-visual-detail/campus-visual-31.png",
      "/images/campus-visual-detail/campus-visual-32.png",
      "/images/campus-visual-detail/campus-visual-33.png",
      "/images/campus-visual-detail/campus-visual-34.png",
      "/images/campus-visual-detail/campus-visual-35.png",
      "/images/campus-visual-detail/campus-visual-36.png"
    ],
    slug: "campus-visual-beauty-service",
    title: "Campus Visual Beauty: User Research and Service Proposal",
    period: "2023.09 – 2023.12",
    tags: ["Research", "UX Design"],
    summary:
      "A user research and service design project exploring how students enjoy campus visual beauty, and proposing interventions that bring changing natural elements into isolated indoor spaces.",
    description: {
      background:
        "Many students describe campus beauty as an important source of comfort and happiness, but day-to-day behavior often happens indoors where opportunities to experience natural visual change are limited. This project examined how visual beauty is perceived, captured, and shared in real campus life.",
      role:
        "In a five-member user research studio team, I contributed to observation planning, field data collection, FGI facilitation, insight synthesis, and concept development for service opportunities that connect visual enjoyment with everyday student routines.",
      process:
        "The project combined unstructured and structured observations across time and locations, online behavior observation, two rounds of focus group interviews, mission-based photo sharing, and a follow-up survey. Insights were clustered around change-related beauty cues (season, weather, time, lighting), photo-taking triggers, and emotional restoration behaviors.",
      result:
        "We proposed service directions including context-aware AR filters, themed campus engagement ideas, and a concept for injecting dynamic natural visuals into enclosed indoor zones (e.g., ECC leisure areas) to improve momentary wellbeing. The work established a research-backed design rationale linking visual change, photo behavior, and student happiness."
    },
    pdfLink: ""
  },
  {
    projectType: "coursework",
    showInGallery: true,
    galleryOrder: 10,
    projectsThumbnail: "/images/busking-ux-grid.png",
    galleryThumbnail: "/images/busking-ux-grid.png",
    galleryImages: [
      "/images/ux-design-2024-detail/ux-design-2024-01.png",
      "/images/ux-design-2024-detail/ux-design-2024-02.png",
      "/images/ux-design-2024-detail/ux-design-2024-03.png",
      "/images/ux-design-2024-detail/ux-design-2024-04.png",
      "/images/ux-design-2024-detail/ux-design-2024-05.png",
      "/images/ux-design-2024-detail/ux-design-2024-06.png",
      "/images/ux-design-2024-detail/ux-design-2024-07.png",
      "/images/ux-design-2024-detail/ux-design-2024-08.png",
      "/images/ux-design-2024-detail/ux-design-2024-09.png",
      "/images/ux-design-2024-detail/ux-design-2024-10.png",
      "/images/ux-design-2024-detail/ux-design-2024-11.png",
      "/images/ux-design-2024-detail/ux-design-2024-12.png",
      "/images/ux-design-2024-detail/ux-design-2024-13.png",
      "/images/ux-design-2024-detail/ux-design-2024-14.png",
      "/images/ux-design-2024-detail/ux-design-2024-15.png",
      "/images/ux-design-2024-detail/ux-design-2024-16.png",
      "/images/ux-design-2024-detail/ux-design-2024-17.png",
      "/images/ux-design-2024-detail/ux-design-2024-18.png",
      "/images/ux-design-2024-detail/ux-design-2024-19.png",
      "/images/ux-design-2024-detail/ux-design-2024-20.png",
      "/images/ux-design-2024-detail/ux-design-2024-21.png",
      "/images/ux-design-2024-detail/ux-design-2024-22.png",
      "/images/ux-design-2024-detail/ux-design-2024-23.png",
      "/images/ux-design-2024-detail/ux-design-2024-24.png",
      "/images/ux-design-2024-detail/ux-design-2024-25.png",
      "/images/ux-design-2024-detail/ux-design-2024-26.png",
      "/images/ux-design-2024-detail/ux-design-2024-27.png",
      "/images/ux-design-2024-detail/ux-design-2024-28.png",
      "/images/ux-design-2024-detail/ux-design-2024-29.png",
      "/images/ux-design-2024-detail/ux-design-2024-30.png",
      "/images/ux-design-2024-detail/ux-design-2024-31.png",
      "/images/ux-design-2024-detail/ux-design-2024-32.png",
      "/images/ux-design-2024-detail/ux-design-2024-33.png"
    ],
    slug: "busking-performer-ux-design",
    title: "Experience Design for Busking Performers",
    period: "2024.09 – 2024.12",
    tags: ["Research", "UX Design", "AR"],
    summary:
      "A UX design coursework project that researched busking performer behaviors and audience interaction, then proposed scenario-based stage concepts using spatial AR and floating hologram techniques.",
    description: {
      background:
        "Street performances rely heavily on real-time audience engagement, but performers often struggle to keep passersby attentive while simultaneously monitoring crowd reactions, stage flow, and surrounding conditions. The project set out to redesign this fragmented experience from the performer's perspective.",
      role:
        "As part of Team 2 in the 2024-2 UX Design class, I contributed to planning and conducting observations and FGI sessions, synthesizing user behavior patterns, and building performer-centered interaction scenarios that connect research insights with actionable service concepts.",
      process:
        "The team ran mixed qualitative research including agenda definition, field observation, focus group interviews, data clustering, behavior extraction, persona/scenario development, and technology mapping. Findings were translated into three performer scenarios and linked to implementation directions using Spatial Augmented Reality (SAR) and floating hologram references.",
      result:
        "The final output delivered a research-to-concept framework for busking UX: concrete behavior patterns, audience interaction pain points, and staged intervention ideas to help performers sustain attention and orchestrate audience responses more effectively in live settings."
    },
    pdfLink: "/docs/busking-ux-design-2024.pdf"
  },
  {
    projectType: "coursework",
    showInGallery: false,
    galleryOrder: 11,
    projectsThumbnail: "/images/xr-ay-detail/xr-ay-18.png",
    galleryThumbnail: "/images/xr-ay-detail/xr-ay-01.png",
    galleryImages: [
      "/images/xr-ay-detail/xr-ay-01.png",
      "/images/xr-ay-detail/xr-ay-02.png",
      "/images/xr-ay-detail/xr-ay-03.png",
      "/images/xr-ay-detail/xr-ay-04.png",
      "/images/xr-ay-detail/xr-ay-05.png",
      "/images/xr-ay-detail/xr-ay-06.png",
      "/images/xr-ay-detail/xr-ay-07.png",
      "/images/xr-ay-detail/xr-ay-08.png",
      "/images/xr-ay-detail/xr-ay-09.png",
      "/images/xr-ay-detail/xr-ay-10.png",
      "/images/xr-ay-detail/xr-ay-11.png",
      "/images/xr-ay-detail/xr-ay-12.png",
      "/images/xr-ay-detail/xr-ay-13.png",
      "/images/xr-ay-detail/xr-ay-14.png",
      "/images/xr-ay-detail/xr-ay-15.png",
      "/images/xr-ay-detail/xr-ay-16.png",
      "/images/xr-ay-detail/xr-ay-17.png",
      "/images/xr-ay-detail/xr-ay-18.png",
      "/images/xr-ay-detail/xr-ay-19.png"
    ],
    slug: "xr-ay-contamination-prevention",
    title: "XR-ay: XR-based Contamination Prevention Feedback for Surgical Environments",
    period: "2024.09 – 2024.12",
    tags: ["Research", "UX Design", "XR"],
    summary:
      "A UX design class project proposing an XR feedback system that helps inexperienced surgical trainees detect and prevent contamination events in sterile operating environments.",
    description: {
      background:
        "In operating rooms, contamination events can lead to severe outcomes such as surgical site infection and sepsis, yet novices struggle to continuously track sterile boundaries while focusing on procedures. Existing training improves awareness but does not fully prevent real-time contamination behaviors in complex environments.",
      role:
        "In a team-based UX design studio project, I contributed to problem framing, target-user definition, prior-work analysis, and interaction concept development linking contamination rules with immediate behavioral feedback in simulated surgical contexts.",
      process:
        "The project synthesized literature and benchmark research (ARSterileSim, Aseptic Technique VR, Clean-AR), defined contamination-prone actions and user needs, and mapped a staged prototyping strategy: VR simulation for interaction validation, followed by AR-oriented expansion planning with tracking and contextual visualization of sterile/non-sterile zones.",
      result:
        "The final concept, XR-ay, defined a contamination prevention feedback system that supports real-time recognition and preemptive correction of risky actions, with a clear pathway from simulation-based prototype evaluation to integration with practical XR surgical workflows."
    },
    pdfLink: "/docs/xr-ay-2024.pdf"
  },
  {
    projectType: "coursework",
    showInGallery: false,
    galleryOrder: 12,
    projectsThumbnail: "/images/abit-grid.png",
    galleryThumbnail: "/images/abit-grid.png",
    galleryImages: [
      "/images/abit/abit-07-home.jpg",
      "/images/abit/abit-01-process.png",
      "/images/abit/abit-02-scenario.png",
      "/images/abit/abit-03-keyring.png",
      "/images/abit/abit-04-map.jpg",
      "/images/abit/abit-05-select.jpg",
      "/images/abit/abit-06-editor.jpg"
    ],
    slug: "abit",
    title: "abit: 취향이 담긴 일상 블로그 글쓰기를 위한 키링과 앱 인터페이스",
    period: "2026.09 – 2026.12",
    tags: ["Research", "UX Design", "AI"],
    summary:
      "블로그를 더 쉽게 작성하고 싶은 사람들을 위해, 일상의 순간을 음성으로 모으고 위치·장소를 종합해 블로그 소재로 만들어 주는 피지컬 AI 키링과 앱을 설계했습니다.",
    description: {
      background:
        "일상 경험을 블로그 글로 옮기려면 사진을 다시 찾고, 당시 상황을 되짚고, 글 주제에 맞는 자료를 골라야 합니다. 최근 글쓰기를 미룬 20대 여성 30명을 설문한 결과 29명이 사진을 찍었지만 14명은 자료를 고르고 정리하는 번거로움 때문에 글쓰기를 멈췄습니다. 인터뷰에서는 사진만으로는 당시를 떠올리기 어려워 메신저, SNS, 지도를 다시 뒤진다는 점을 확인했습니다.",
      role:
        "혼자 진행한 학사 졸업 프로젝트로, 문헌·서비스 조사, 설문과 FGI, 디자인 목표 도출, 키링과 앱 설계, 프로토타입 제작, 사용성 평가와 Amplitude 분석까지 전 과정을 맡았습니다.",
      process:
        "설문 30명과 FGI 6명의 조사에서 세 가지 디자인 목표를 도출했습니다. 기억할 시점을 직접 표시하게 하고, 자료를 경험 단위로 찾게 하고, 글의 주제와 구성은 작성자가 정하게 합니다. 키링은 시점 표시와 짧은 음성 기록을 맡고, 앱은 시간과 장소를 기준으로 사진, 음성, 메모를 소재로 묶어 보여 주며 작성자가 고르고 배열해 직접 쓰게 합니다. 프로토타입에는 Amplitude를 연결해 소재 선택, 자료 삭제와 순서 변경, 글 입력, 등록 등 참가자의 조작을 이벤트로 수집했습니다.",
      result:
        "참가자 6명 모두 소재를 선택해 글쓰기를 시작했고 글에 담은 자료는 평균 7.2개였습니다. 5명이 글을 등록했으며 평균 7.9분이 걸렸습니다. 5명이 자료를 삭제하고 5명이 작성 중 자료를 불러와 필요한 자료만 추려 자기 말로 썼고, 이 과정에서 제목과 말투, 글의 구성에 각자의 취향이 드러났습니다. 편집 중 글이 사라지는 문제와 카드 문구를 바로 수정할 수 없는 점은 개선점으로 확인했습니다."
    }
  },
  {
    projectType: "coursework",
    showInGallery: false,
    galleryOrder: 13,
    projectsThumbnail: "/images/romanticeuro-grid.jpg",
    galleryThumbnail: "/images/romanticeuro-grid.jpg",
    galleryImages: [
      "/images/romanticeuro/reels-01-swissview.jpg",
      "/images/romanticeuro/reels-02-relationship.jpg"
    ],
    slug: "romanticeuro-ads",
    title: "로맨틱유로 Meta 릴스 광고 퍼포먼스 마케팅",
    period: "2026.11 – 2026.12",
    tags: ["Marketing", "Research"],
    summary:
      "유럽 세미패키지 여행사와 협업해 실제 Meta 릴스 광고를 집행하며, 광고 가설을 세우고 소재 영상을 직접 제작하고 랜딩 페이지 행동 데이터로 검증한 산학협력 프로젝트입니다.",
    description: {
      background:
        "여행사 대표님이 통합문의에 어떤 문의가 섞였는지 확인하기 어렵다고 해서 목표 지표를 카톡 상담 버튼 클릭으로 바꿨고, 광고할 상품과 소재의 차별점을 데이터로 정해야 했습니다.",
      role:
        "팀 프로젝트(5인)에서 전체 가설과 광고 기획 정리, 광고 소재 영상 전부 제작, 랜딩 페이지 계측 요구사항 정의와 집계 기준 정리를 맡았습니다. 계측 코드는 AI 도구를 활용해 구현했고, 무엇을 측정할지 정하고 결과를 검증하는 일은 직접 했습니다.",
      process:
        "팀원들의 광고 분석, 홈페이지·경쟁사 분석, 시장 조사를 통합해 상품과 소재 A/B 주제를 정했습니다. 스위스뷰 소재의 성과가 저조하자 저는 여행지 키워드의 영향을, 팀원은 실험 설계의 문제를 제기했고, 두 의견을 종합해 기존 실험으로는 스위스뷰 자체의 매력도를 판단하기 어렵다는 결론을 냈습니다. 같은 데이터를 두고 팀원 분석과 집계 결과가 다를 때는 집계 범위를 광고 세트 기간으로 짚어 기준을 하나로 통일했습니다.",
      result:
        "1차 광고에서 상담 클릭당 비용(CPA)을 목표 대비 약 79% 낮춰 KPI를 달성했습니다(상담 클릭 기준, 표본이 작아 경향으로 해석). 소재 A/B에서는 스위스뷰 비강조 소재의 링크 CTR이 약 34% 높아 가설과 반대 결과가 나왔고, 회고에서 변수 분리가 안 된 소재 설계를 원인으로 정리했습니다. 이를 바탕으로 관계 강조 여부만 달라지는 2차 소재를 제작해 집행했고, 2차는 진행 중입니다."
    }
  },
  {
    projectType: "personal",
    showInGallery: false,
    galleryOrder: 14,
    projectsThumbnail: "/images/jeonsim-grid.jpg",
    galleryThumbnail: "/images/jeonsim-grid.jpg",
    galleryImages: [
      "/images/coloring/jeonsim-01-exhibit.jpg",
      "/images/coloring/jeonsim-06-tray-ar.jpg",
      "/images/coloring/jeonsim-02-cards.jpg",
      "/images/coloring/jeonsim-03-ar.jpg",
      "/images/coloring/jeonsim-04-guide.png",
      "/images/coloring/jeonsim-05-card.png"
    ],
    slug: "jeonsim-cheongchun-manchan",
    title: "전심전력 청춘만찬: 급식 카드 AR 체험",
    period: "2024.05 – 2024.08",
    tags: ["UX Design", "AR"],
    summary:
      "학창 시절 급식 메뉴 12종을 게임 카드로 만들고, 카드 뒷면 QR을 찍으면 급식판 위에 3D 메뉴가 AR로 나타나는 전시 체험을 기획하고 제작했습니다.",
    description: {
      background:
        "이화여대 전시 동아리 Color:ing 9기 전시 \"전심전력 청춘예찬\"(2024.08.03~04)의 개인작입니다. 같은 청춘을 보낸 관람객이 공통으로 공유하는 기억으로 학교 급식을 골라, 청춘을 관람객 각자의 경험과 연결했습니다.",
      role:
        "개인작으로 기획, 카드 디자인, 3D 모델링, AR 구현, 체험 동선과 안내문 설계를 진행했습니다.",
      process:
        "급식 메뉴 12종을 감정 속성, 스탯, 계열을 가진 게임 카드로 해석하고, 카드 뒷면 QR로 메뉴별 3D 모델을 AR로 불러오게 했습니다. 체험 안내는 학교 가정통신문 형식으로 만들어 세계관을 유지하면서 카드 뽑기, QR 인식, 카메라 권한 허용 같은 5단계를 한 장에 전달했습니다.",
      result:
        "관람객이 급식의 추억을 꺼내며 \"그땐 급식 하나에도 전심전력이었는데\"라고 말했고, 전심전력이었던 관람객의 청춘이 닿았다고 느꼈습니다."
    }
  },
  {
    projectType: "personal",
    showInGallery: false,
    galleryOrder: 15,
    projectsThumbnail: "/images/gaenjigaeng-grid.jpg",
    galleryThumbnail: "/images/gaenjigaeng-grid.jpg",
    galleryImages: [
      "/images/coloring/gaenjigaeng-01-exhibit.jpg",
      "/images/coloring/gaenjigaeng-02-buttons.jpg",
      "/images/coloring/gaenjigaeng-03-guide.png"
    ],
    slug: "gaenjigaeng-hipgaeng-dosa",
    title: "갠지갱! 힙갱도사 납시오: 국악 인터랙티브 미디어 아트",
    period: "2023.09 – 2024.02",
    tags: ["UX Design", "Interactive Media"],
    summary:
      "관객이 3색 버튼을 누르면 국악 악기 소리와 그래픽이 반응하고, 도술서를 따라 읽으며 \"힙갱도사\"가 되어 보는 인터랙티브 미디어 아트를 기획하고 제작했습니다.",
    description: {
      background:
        "이화여대 전시 동아리 Color:ing 8기 전시 \"현실의 히어로\"의 개인작입니다. 국악의 아름다움이 우리의 일상을 아름답게 만들어 줄 수 있는 힘을 히어로에 비유해 체험으로 보여 주고자 했습니다.",
      role:
        "작품 기획, 도술서 스토리텔링, Arduino 입력 설계, TouchDesigner 구현, 사운드 구성을 혼자 진행했습니다.",
      process:
        "초음파, 모션, 온습도 센서를 차례로 실험한 뒤 관객이 쉽게 조작하고 결과를 바로 볼 수 있도록 3색 버튼과 터치 센서 입력으로 정리했습니다. 꽹과리, 장구, 북, 징을 4방위 신수와 천둥번개, 비, 구름, 바람에 대응시켜 관객이 도술서를 순서대로 읽으며 체험하게 했고, 관람 가이드가 이야기이면서 사용 설명서 역할을 하도록 설계했습니다.",
      result:
        "관객이 \"국악이 이토록 매력 있는 음악인지 처음 알았다\"고 말했고, 국악의 아름다움이 관객에게 닿았다고 느꼈습니다."
    }
  },
  {
    projectType: "personal",
    showInGallery: false,
    galleryOrder: 16,
    projectsThumbnail: "/images/train-grid.jpg",
    galleryThumbnail: "/images/train-grid.jpg",
    galleryImages: [
      "/images/coloring/train-01-play.jpg",
      "/images/coloring/train-02-poster.jpg",
      "/images/coloring/train-03-sticker.jpg",
      "/images/coloring/train-04-card.jpg"
    ],
    slug: "train-of-danger",
    title: "위험한 열차: 지하철 1호선 빌런 텍스트 노벨 게임",
    period: "2023.12 – 2024.02",
    tags: ["Game", "Storytelling"],
    summary:
      "\"지하철 1호선 빌런\" 밈을 소재로, 빌런을 퇴치하거나 회개시키며 엔딩을 맞는 선택형 텍스트 노벨 게임을 팀으로 만들고 굿즈와 전시 공간까지 하나의 세계관으로 연결했습니다.",
    description: {
      background:
        "이화여대 전시 동아리 Color:ing 8기 전시 \"현실의 히어로\"의 팀 프로젝트(4인)입니다. 모두가 아는 밈을 다른 방향으로 바라볼 계기를 주고, 전시 공간과 게임과 굿즈가 하나의 이야기로 이어지는 관람 경험을 목표로 했습니다.",
      role:
        "팀 리더 겸 PM으로 팀원 모집과 일정 조율을 맡았고, Ren'Py로 게임을 개발했으며 전체 스토리텔링과 굿즈를 기획했습니다. 캐릭터와 배경 그래픽은 팀원이 제작했습니다.",
      process:
        "기획, 디자인, 개발을 순차로 진행했고, 빌런마다 퇴치와 회개 선택지를 두어 전부 퇴치, 전부 회개, 그 외 엔딩으로 분기했습니다. 기획서에는 대사별 BGM, 표정 변화, 분기 조건 같은 구현 정보가 빠져 있어 개발 단계에서 확인이 필요했고, 이를 요구사항 표로 정리해 팀에 공유해 해결했습니다. 게임 속 요소를 투명 포카와 띠부 스티커 굿즈로 옮겼습니다.",
      result:
        "관람객들이 전시 공간, 게임, 굿즈가 하나로 연결되어 스토리를 더 잘 느낄 수 있었고, 모두가 아는 1호선 밈이 재미있게 녹아 있다고 말했습니다."
    }
  }
];
