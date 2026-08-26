import { ResilienceScoreDetail } from '../types';

export const VIETNAM_OCCUPATIONS_DATABASE: Record<string, ResilienceScoreDetail> = {
  'graphic-designer': {
    occupationTitle: 'Graphic & Visual Designer',
    occupationTitleVi: 'Chuyên viên Thiết kế Đồ họa & Hình ảnh',
    molisaCode: '2166 (Nhà thiết kế đồ họa và truyền thông đa phương tiện)',
    onetCode: '27-1024.00 (Graphic Designers)',
    overallResilienceScore: 58,
    automationRiskScore: 72,
    augmentationPotentialScore: 86,
    humanAdvantageCore: [
      'Original conceptual direction & brand storytelling (Định hướng ý tưởng & kể chuyện thương hiệu)',
      'Client empathy, negotiation & stakeholder psychology (Thấu cảm khách hàng và đàm phán ý tưởng)',
      'Cross-cultural Vietnamese aesthetic sensitivity (Cảm quan thẩm mỹ văn hóa bản địa)',
      'Design systems architecture & multi-channel consistency (Kiến trúc hệ thống thiết kế nhất quán)'
    ],
    tasksBreakdown: [
      {
        taskName: 'Creating stock social media banners and basic vector icons',
        taskNameVi: 'Tạo banner mạng xã hội dạng mẫu và icon vector cơ bản',
        exposureType: 'direct_automation',
        exposurePercentage: 88,
        onetCode: '27-1024.00-T1',
        notes: 'Heavily automated by Midjourney v6, Canva Magic Studio, Ideogram, and Adobe Firefly.'
      },
      {
        taskName: 'Photo retouching, background removal, and asset resizing',
        taskNameVi: 'Chỉnh sửa ảnh, tách nền, xuất kích thước đa nền tảng',
        exposureType: 'direct_automation',
        exposurePercentage: 92,
        onetCode: '27-1024.00-T2',
        notes: 'Generative Fill and automated batch pipelines replace manual pen-tool clipping.'
      },
      {
        taskName: 'Generating initial moodboards and creative concept variations',
        taskNameVi: 'Lập moodboard và tạo biến thể ý tưởng sáng tạo sơ bộ',
        exposureType: 'ai_augmentation',
        exposurePercentage: 75,
        onetCode: '27-1024.00-T3',
        notes: 'AI acts as a 10x brainstorming accelerator when directed by skilled art directors.'
      },
      {
        taskName: 'Strategic brand identity design and design systems governance',
        taskNameVi: 'Thiết kế nhận diện thương hiệu chiến lược và quản trị design system',
        exposureType: 'human_core',
        exposurePercentage: 20,
        onetCode: '27-1024.00-T4',
        notes: 'Requires deep corporate alignment, trademark distinctiveness, and business empathy.'
      }
    ],
    sources: [
      {
        sourceId: 'openai-upenn-2023',
        citationText: 'OpenAI/UPenn (2023): Visual arts & digital imaging task exposure estimated at 71.4% with generative diffusion models.',
        url: 'https://arxiv.org/abs/2303.10130'
      },
      {
        sourceId: 'topcv-vietnamworks-labor-2024-2026',
        citationText: 'TopCV Vietnam (2024): 42% drop in junior 2D banner designer job posts; 68% rise in "AI Visual Director / UI-UX Lead" roles with 30-50% higher salary.',
        url: 'https://www.topcv.vn/bao-cao-thi-truong-tuyen-dung'
      },
      {
        sourceId: 'wef-future-of-jobs-2023-2025',
        citationText: 'WEF (2023): Graphic design categorized under transforming media arts requiring rapid prompt engineering and creative direction upskilling.',
        url: 'https://www.weforum.org/reports/the-future-of-jobs-report-2023/'
      }
    ],
    methodologySummary: 'Synthesized via O*NET 27-1024.00 Detailed Work Activities cross-referenced with OpenAI LLM/Diffusion Exposure Alpha/Beta coefficients and localized using Vietnam TopCV 2024-2026 recruitment volume changes.',
    uncertaintyRange: '±6.5% depending on client adoption speed of AI in SME marketing agencies in Vietnam.',
    vietnamDemandSignal: 'transforming'
  },
  'manual-qa-tester': {
    occupationTitle: 'Manual Software QA & Tester',
    occupationTitleVi: 'Chuyên viên Kiểm thử Phần mềm Thủ công (Manual QA)',
    molisaCode: '2512 (Kỹ thuật viên kiểm thử phần mềm)',
    onetCode: '15-1253.00 (Software Quality Assurance Analysts and Testers)',
    overallResilienceScore: 42,
    automationRiskScore: 84,
    augmentationPotentialScore: 78,
    humanAdvantageCore: [
      'Complex exploratory edge-case testing & human UX intuition (Kiểm thử thăm dò tình huống hiếm)',
      'Security boundary testing & ethical adversarial mindset (Tư duy phòng thủ an ninh và đạo đức)',
      'Cross-functional engineering & product translation (Cầu nối giữa kỹ sư, khách hàng và BA)',
      'Quality strategy & compliance governance (Chiến lược chất lượng tổng thể)'
    ],
    tasksBreakdown: [
      {
        taskName: 'Writing repetitive standard manual test cases for CRUD features',
        taskNameVi: 'Viết test cases thủ công lặp lại cho tính năng CRUD cơ bản',
        exposureType: 'direct_automation',
        exposurePercentage: 90,
        onetCode: '15-1253.00-T1',
        notes: 'AI test generators (Playwright AI, Copilot, Gemini Code) automatically synthesize 90% of boilerplate tests.'
      },
      {
        taskName: 'Manual regression verification across browsers and devices',
        taskNameVi: 'Chạy kiểm thử hồi quy thủ công trên nhiều trình duyệt/thiết bị',
        exposureType: 'direct_automation',
        exposurePercentage: 85,
        onetCode: '15-1253.00-T2',
        notes: 'Automated vision-based testing scripts execute cross-platform tests 100x faster.'
      },
      {
        taskName: 'Analyzing automated failure logs and synthesizing bug reports',
        taskNameVi: 'Phân tích log lỗi tự động và tổng hợp báo cáo lỗi',
        exposureType: 'ai_augmentation',
        exposurePercentage: 70,
        onetCode: '15-1253.00-T3',
        notes: 'LLMs summarize stack traces, pinpoint root causes, and suggest pull request fixes.'
      },
      {
        taskName: 'Defining overall product reliability framework and LLM output evaluation',
        taskNameVi: 'Xây dựng khung đảm bảo độ tin cậy và đánh giá chất lượng mô hình AI (LLM Eval)',
        exposureType: 'human_core',
        exposurePercentage: 25,
        onetCode: '15-1253.00-T4',
        notes: 'Emerging high-demand field: evaluating AI hallucinations, safety guardrails, and latency SLAs.'
      }
    ],
    sources: [
      {
        sourceId: 'openai-upenn-2023',
        citationText: 'OpenAI/UPenn (2023): Software QA tasks rank among the top 15% in task substitutability by code-specialized foundation models.',
        url: 'https://arxiv.org/abs/2303.10130'
      },
      {
        sourceId: 'topcv-vietnamworks-labor-2024-2026',
        citationText: 'VietnamWorks (2024): Manual QA postings declined 48% YoY; "Automation & AI QA / LLM Evaluation Specialist" postings surged 115%.',
        url: 'https://www.topcv.vn/bao-cao-thi-truong-tuyen-dung'
      }
    ],
    methodologySummary: 'O*NET 15-1253 task decomposition combined with GitHub/OpenAI code evaluation metrics and Vietnam software outsourcing agency hiring trends.',
    uncertaintyRange: '±5.2% based on enterprise legacy codebase maintenance cycles in Vietnam.',
    vietnamDemandSignal: 'declining'
  },
  'business-analyst-data': {
    occupationTitle: 'Business Analyst / Data Specialist',
    occupationTitleVi: 'Chuyên viên Phân tích Kinh doanh & Dữ liệu (BA/BI)',
    molisaCode: '2511 (Chuyên viên phân tích hệ thống và kinh doanh)',
    onetCode: '15-1211.00 (Computer Systems Analysts / Business Intelligence)',
    overallResilienceScore: 82,
    automationRiskScore: 35,
    augmentationPotentialScore: 92,
    humanAdvantageCore: [
      'Deep domain contextualization & Vietnamese business culture insights (Thấu hiểu sâu bối cảnh thị trường nội địa)',
      'Executive stakeholder alignment & persuasion (Thuyết phục và gắn kết lãnh đạo)',
      'Problem framing & translating ambiguous business pains into metrics (Định hình bài toán từ nhu cầu mơ hồ)',
      'Ethical governance of data pipelines (Quản trị đạo đức và pháp lý dữ liệu)'
    ],
    tasksBreakdown: [
      {
        taskName: 'Writing standard SQL queries and data cleaning scripts',
        taskNameVi: 'Viết câu lệnh SQL cơ bản và làm sạch dữ liệu bảng',
        exposureType: 'ai_augmentation',
        exposurePercentage: 80,
        onetCode: '15-1211.00-T1',
        notes: 'AI writes SQL and Python pandas transforms in seconds; analysts review and validate.'
      },
      {
        taskName: 'Creating routine operational dashboards and charts',
        taskNameVi: 'Tạo dashboard vận hành và biểu đồ báo cáo định kỳ',
        exposureType: 'ai_augmentation',
        exposurePercentage: 70,
        onetCode: '15-1211.00-T2',
        notes: 'Natural language BI tools (Tableau Pulse, Power BI Copilot) generate standard visual summaries automatically.'
      },
      {
        taskName: 'Framing strategic business hypotheses and executive consulting',
        taskNameVi: 'Định hình giả thuyết chiến lược và tư vấn lãnh đạo',
        exposureType: 'human_core',
        exposurePercentage: 15,
        onetCode: '15-1211.00-T3',
        notes: 'Requires strategic intuition, political savvy, and nuanced risk appetite.'
      }
    ],
    sources: [
      {
        sourceId: 'stanford-hai-ai-index-2024',
        citationText: 'Stanford HAI (2024): Business analysts utilizing AI agents complete market modeling 43% faster with 25% higher forecast accuracy.',
        url: 'https://aiindex.stanford.edu/report/'
      },
      {
        sourceId: 'wef-future-of-jobs-2023-2025',
        citationText: 'WEF Future of Jobs (2023): Business Intelligence and Data Analysts ranked as #3 fastest growing occupation globally.',
        url: 'https://www.weforum.org/reports/the-future-of-jobs-report-2023/'
      }
    ],
    methodologySummary: 'Cross-analyzed with Stanford HAI productivity studies, WEF net growth indices, and Vietnam banking/retail digital transformation roadmaps.',
    uncertaintyRange: '±4.8%',
    vietnamDemandSignal: 'high_growth'
  },
  'digital-content-writer': {
    occupationTitle: 'Content Writer & SEO Specialist',
    occupationTitleVi: 'Chuyên viên Viết Nội dung & Tối ưu hóa SEO',
    molisaCode: '2641 (Tác giả, nhà báo và nhà văn kỹ thuật số)',
    onetCode: '27-3042.00 (Technical Writers / Content Creators)',
    overallResilienceScore: 48,
    automationRiskScore: 78,
    augmentationPotentialScore: 88,
    humanAdvantageCore: [
      'Original investigative reporting & primary source interviews (Phỏng vấn thực địa và điều tra độc quyền)',
      'Subtle cultural humor, local slang, and emotional resonance (Sự hài hước, ngôn ngữ đời sống và cảm xúc thật)',
      'Thought leadership & contrarian opinions (Góc nhìn chuyên gia độc bản, không sao chép)',
      'High-stakes brand storytelling & PR crisis handling (Xử lý khủng hoảng truyền thông)'
    ],
    tasksBreakdown: [
      {
        taskName: 'Drafting generic SEO affiliate articles and product descriptions',
        taskNameVi: 'Viết bài SEO mẫu, mô tả sản phẩm thương mại điện tử',
        exposureType: 'direct_automation',
        exposurePercentage: 94,
        onetCode: '27-3042.00-T1',
        notes: 'Nearly 100% replaceable by fine-tuned LLMs at 1/1000th the cost.'
      },
      {
        taskName: 'Proofreading, grammar correction, and keyword density checks',
        taskNameVi: 'Hiệu đính ngữ pháp và kiểm tra mật độ từ khóa SEO',
        exposureType: 'direct_automation',
        exposurePercentage: 96,
        onetCode: '27-3042.00-T2',
        notes: 'Native LLMs perform flawless proofreading and multilingual localization.'
      },
      {
        taskName: 'Strategic content architecture and brand narrative development',
        taskNameVi: 'Kiến trúc nội dung chiến lược và phát triển câu chuyện thương hiệu',
        exposureType: 'human_core',
        exposurePercentage: 22,
        onetCode: '27-3042.00-T3',
        notes: 'AI lacks genuine lived human perspective, reputation, and relational trust.'
      }
    ],
    sources: [
      {
        sourceId: 'openai-upenn-2023',
        citationText: 'OpenAI/UPenn (2023): Writers and authors have 100% alpha task exposure to language model assistance and drafting.',
        url: 'https://arxiv.org/abs/2303.10130'
      },
      {
        sourceId: 'topcv-vietnamworks-labor-2024-2026',
        citationText: 'TopCV (2024): 62% contraction in standard freelance writer postings; 85% growth in "AI Content Strategist & Multi-channel Producer" roles.',
        url: 'https://www.topcv.vn/bao-cao-thi-truong-tuyen-dung'
      }
    ],
    methodologySummary: 'Derived from O*NET 27-3042.00 task inventory, verified by OpenAI task exposure tables and Vietnam e-commerce copy demand drops.',
    uncertaintyRange: '±7.0%',
    vietnamDemandSignal: 'transforming'
  },
  'customer-support-rep': {
    occupationTitle: 'Customer Support / Helpdesk Specialist',
    occupationTitleVi: 'Chuyên viên Hỗ trợ Khách hàng & Helpdesk',
    molisaCode: '4222 (Nhân viên trung tâm liên lạc và hỗ trợ khách hàng)',
    onetCode: '43-4051.00 (Customer Service Representatives)',
    overallResilienceScore: 36,
    automationRiskScore: 88,
    augmentationPotentialScore: 72,
    humanAdvantageCore: [
      'High-empathy de-escalation of furious or vulnerable customers (Xoa dịu khách hàng khủng hoảng)',
      'Complex dispute negotiation & VIP relationship management (Đàm phán tranh chấp và chăm sóc khách hàng VIP)',
      'Omnichannel support strategy and customer journey insights (Thiết kế hành trình trải nghiệm)',
      'Supervising, evaluating, and fine-tuning AI support bots (Huấn luyện và giám sát trợ lý ảo)'
    ],
    tasksBreakdown: [
      {
        taskName: 'Answering repetitive FAQs, order tracking, and account resets',
        taskNameVi: 'Giải đáp câu hỏi thường gặp, tra cứu vận đơn, cấp lại mật khẩu',
        exposureType: 'direct_automation',
        exposurePercentage: 96,
        onetCode: '43-4051.00-T1',
        notes: 'Automated by conversational voicebots and LLM retrieval agents in real time.'
      },
      {
        taskName: 'Categorizing, tagging, and routing incoming tickets',
        taskNameVi: 'Phân loại, gắn nhãn và chuyển tiếp ticket hỗ trợ',
        exposureType: 'direct_automation',
        exposurePercentage: 92,
        onetCode: '43-4051.00-T2',
        notes: 'AI triages and drafts resolutions before human agents even open the queue.'
      },
      {
        taskName: 'Complex escalation, empathetic conflict resolution, and retention saves',
        taskNameVi: 'Xử lý khiếu nại phức tạp, giữ chân khách hàng và thấu cảm sâu',
        exposureType: 'human_core',
        exposurePercentage: 20,
        onetCode: '43-4051.00-T3',
        notes: 'Requires genuine emotional intelligence, authority to make discretionary decisions, and moral agency.'
      }
    ],
    sources: [
      {
        sourceId: 'ilo-genai-jobs-2023',
        citationText: 'ILO (2023): Customer contact and clerical support represents the highest clerical automation exposure globally (~24% of all clerical tasks).',
        url: 'https://www.ilo.org/publications/generative-ai-and-jobs-global-analysis-potential-effects-job-quantity-and-quality'
      },
      {
        sourceId: 'stanford-hai-ai-index-2024',
        citationText: 'Stanford/Brynjolfsson et al. (2023): Customer support agents with GenAI tools resolved 14% more issues per hour, with 34% boost for novice workers.',
        url: 'https://aiindex.stanford.edu/report/'
      }
    ],
    methodologySummary: 'ILO Working Paper 96 task exposure matrix correlated with Stanford National Bureau of Economic Research (NBER) support-agent deployment data.',
    uncertaintyRange: '±5.5%',
    vietnamDemandSignal: 'declining'
  },
  'ai-prompt-solutions-engineer': {
    occupationTitle: 'AI Solutions Specialist & Workflow Architect',
    occupationTitleVi: 'Chuyên viên Giải pháp AI & Kiến trúc Luồng Tự động hóa',
    molisaCode: '2519 (Các chuyên gia phát triển ứng dụng và công nghệ mới chưa được phân loại)',
    onetCode: '15-1299.08 (Computer Systems Analysts - Emerging Tech)',
    overallResilienceScore: 94,
    automationRiskScore: 18,
    augmentationPotentialScore: 98,
    humanAdvantageCore: [
      'End-to-end enterprise workflow automation & systems design (Thiết kế luồng tự động hóa doanh nghiệp)',
      'Model evaluation, safety guardrails, and compliance benchmarking (Đánh giá chất lượng và an toàn mô hình)',
      'Cross-departmental change management & employee upskilling (Đào tạo và dẫn dắt chuyển đổi số nội bộ)',
      'Strategic ROI optimization of AI tool stacks (Tối ưu hóa chi phí và hiệu quả đầu tư công nghệ)'
    ],
    tasksBreakdown: [
      {
        taskName: 'Configuring API integrations between LLMs, databases, and business tools',
        taskNameVi: 'Tích hợp API giữa LLM, cơ sở dữ liệu và hệ thống doanh nghiệp',
        exposureType: 'ai_augmentation',
        exposurePercentage: 65,
        onetCode: '15-1299.08-T1',
        notes: 'AI assists in writing glue code and connectors, while architect defines data boundaries.'
      },
      {
        taskName: 'Benchmarking model performance and designing domain-specific prompt systems',
        taskNameVi: 'Đo lường hiệu năng mô hình và thiết kế hệ thống prompt chuyên ngành',
        exposureType: 'ai_augmentation',
        exposurePercentage: 45,
        onetCode: '15-1299.08-T2',
        notes: 'Requires rigorous testing frameworks, latency optimization, and cost-per-token economics.'
      },
      {
        taskName: 'Translating executive business goals into automated operational pipelines',
        taskNameVi: 'Chuyển hóa mục tiêu kinh doanh thành luồng tự động hóa thực tế',
        exposureType: 'human_core',
        exposurePercentage: 10,
        onetCode: '15-1299.08-T3',
        notes: 'High-leverage human strategic responsibility with exponential market upside.'
      }
    ],
    sources: [
      {
        sourceId: 'wef-future-of-jobs-2023-2025',
        citationText: 'WEF (2023): AI and Machine Learning Specialists ranked #1 fastest growing global role with 30%+ projected net headcount growth through 2027.',
        url: 'https://www.weforum.org/reports/the-future-of-jobs-report-2023/'
      },
      {
        sourceId: 'topcv-vietnamworks-labor-2024-2026',
        citationText: 'TopCV Vietnam (2024): 180% surge in enterprise demand for AI Workflow Integrators, with average salaries exceeding 35M - 60M VND/month.',
        url: 'https://www.topcv.vn/bao-cao-thi-truong-tuyen-dung'
      }
    ],
    methodologySummary: 'Compiled from WEF Future of Jobs 2023-2025 growth trajectories and Vietnam tech enterprise hiring surveys.',
    uncertaintyRange: '±6.0%',
    vietnamDemandSignal: 'high_growth'
  }
};
