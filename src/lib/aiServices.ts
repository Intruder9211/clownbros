/** AI services. Each entry gets its own page at /services/ai-solutions/<slug>. */
export interface AiService {
  slug: string;
  title: string;
  /** One line for menus and cards. */
  short: string;
  /** Page headline: the second part is shown in the accent style. */
  headline: [string, string];
  intro: string;
  includes: { title: string; desc: string }[];
  steps: { title: string; desc: string }[];
  goodFor: string[];
  stack: string[];
}

export const AI_SERVICES: AiService[] = [
  {
    slug: 'ai-chatbots',
    title: '24/7 Customer Chat Assistant',
    short: 'Answer customers on your website or app',
    headline: ['A helper that answers', 'while you’re busy.'],
    intro:
      'Chatbots and in-app assistants that answer common questions, collect enquiries and pass the tricky ones to your team.',
    includes: [
      { title: 'Website chatbot', desc: 'Matches your brand and answers from your own services, prices and policies.' },
      { title: 'In-app assistant', desc: 'Guides people inside your web or mobile app, so they need less support.' },
      { title: 'Lead capture', desc: 'Collects name, number and requirement, then sends it to you.' },
      { title: 'Human handover', desc: 'Passes the chat to your team when the AI is not sure.' },
    ],
    steps: [
      { title: 'Collect', desc: 'We gather the questions your customers really ask.' },
      { title: 'Build', desc: 'We connect the assistant to your information and set its limits.' },
      { title: 'Test & launch', desc: 'You try it first. We fix weak answers, then put it live.' },
    ],
    goodFor: ['Businesses that get the same questions every day', 'Online stores and booking sites', 'Apps that need in-built help'],
    stack: ['OpenAI / Claude', 'Website', 'Mobile App', 'WhatsApp'],
  },
  {
    slug: 'ai-data-copilot',
    title: 'Ask Your Business Data',
    short: 'Ask your business data questions in plain words',
    headline: ['Ask your data', 'a simple question.'],
    intro:
      'Type a question like “Which product sold most last month?” and get an answer from your own data, without writing formulas or waiting for a report.',
    includes: [
      { title: 'Plain-language questions', desc: 'Your team asks in everyday words and gets a table, chart or summary.' },
      { title: 'Connected to your data', desc: 'Works with Excel, Google Sheets or your database.' },
      { title: 'Shows its working', desc: 'Every answer shows where the numbers came from, so you can check it.' },
      { title: 'Access control', desc: 'People only see the data they are allowed to see.' },
    ],
    steps: [
      { title: 'Connect', desc: 'We link your sheets or database with read-only access.' },
      { title: 'Teach', desc: 'We explain your business terms to it, such as what counts as a sale.' },
      { title: 'Check & launch', desc: 'We compare its answers with your real reports before you rely on it.' },
    ],
    goodFor: ['Owners who wait days for a simple report', 'Sales and operations teams', 'Businesses running on many Excel files'],
    stack: ['OpenAI / Claude', 'Excel', 'Google Sheets', 'Your Database'],
  },
  {
    slug: 'ai-agents',
    title: 'Automate Repetitive Work',
    short: 'Let AI handle repetitive multi-step work',
    headline: ['Give the repeat work', 'to an AI agent.'],
    intro:
      'AI agents that finish a whole task, not just one reply: read an email, check your records, update the sheet and draft the follow-up.',
    includes: [
      { title: 'Lead follow-up', desc: 'Sorts new enquiries and drafts replies for you to approve.' },
      { title: 'Document handling', desc: 'Reads invoices, forms and emails, and fills in the details for you.' },
      { title: 'Tool connections', desc: 'Works with your email, sheets, CRM and other tools you already use.' },
      { title: 'Approval steps', desc: 'Important actions wait for your OK, and every step is logged.' },
    ],
    steps: [
      { title: 'Pick one task', desc: 'We start with the job that wastes the most time.' },
      { title: 'Build the workflow', desc: 'We connect your tools and decide where a person must approve.' },
      { title: 'Run & improve', desc: 'We watch real runs, fix mistakes and then add the next task.' },
    ],
    goodFor: ['Teams copying data between tools', 'Businesses losing leads to slow replies', 'Back-office and admin work'],
    stack: ['OpenAI / Claude', 'Workflow Automation', 'CRM', 'Email & Sheets'],
  },
  {
    slug: 'rag-systems',
    title: 'AI That Knows Your Documents',
    short: 'AI that answers from your own documents',
    headline: ['AI that reads', 'your documents first.'],
    intro:
      'The AI looks through your own files before it answers, so replies come from your documents and show exactly where they came from.',
    includes: [
      { title: 'Document search', desc: 'Find answers across PDFs, Word files, policies and manuals.' },
      { title: 'Answers with sources', desc: 'Each reply points to the document it came from.' },
      { title: 'Easy updates', desc: 'Change a document and the AI uses the new version.' },
      { title: 'Private access', desc: 'Set which team can ask about which documents.' },
    ],
    steps: [
      { title: 'Organise', desc: 'We collect and clean the documents you want to use.' },
      { title: 'Prepare', desc: 'We make them searchable by meaning, not just by exact words.' },
      { title: 'Test & launch', desc: 'We check it with real questions and tune it where it misses.' },
    ],
    goodFor: ['Companies with lots of PDFs and manuals', 'Support and HR teams', 'Anyone who needs answers they can verify'],
    stack: ['OpenAI / Claude', 'Smart Search', 'PDF & Word', 'Source Links'],
  },
  {
    slug: 'on-premise-ai',
    title: 'Private AI for Your Business',
    short: 'Private AI on your own servers, tuned on your data',
    headline: ['Your own AI,', 'on your own servers.'],
    intro:
      'We set up AI models on your own computers or servers and fine-tune them on your data, so sensitive information does not have to go to an outside AI company.',
    includes: [
      { title: 'Installed on your servers', desc: 'An open-source AI model installed and running on hardware you control.' },
      { title: 'Trained on your data', desc: 'The model learns your terms, formats and writing style.' },
      { title: 'Private by design', desc: 'It can run without sending your data to outside AI services.' },
      { title: 'Team handover', desc: 'We show your team how to use it and document the setup.' },
    ],
    steps: [
      { title: 'Check', desc: 'We look at your data, hardware and whether extra training is really needed.' },
      { title: 'Set up & tune', desc: 'We install the model and train it on the data you approve.' },
      { title: 'Compare & hand over', desc: 'We test it against the original model, then hand it to your team.' },
    ],
    goodFor: ['Businesses with sensitive or personal data', 'Companies that cannot use cloud AI', 'Teams that need AI in their own style'],
    stack: ['Open-Source AI', 'Trained on Your Data', 'Private Server', 'Works Offline'],
  },
];

export const aiServiceHref = (slug: string) => `/services/ai-solutions/${slug}`;
