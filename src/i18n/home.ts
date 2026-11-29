import { aiEngines } from '../lib/ai-engines';

export type HomeLocale = 'en' | 'zh';

export const demoUrl = 'https://app.citevra.ai';

export const homeLocales = {
  en: { lang: 'en', hreflang: 'en', href: '/', label: 'English' },
  zh: { lang: 'zh-Hans', hreflang: 'zh-Hans', href: '/zh/', label: '简体中文' },
} as const;

export const homeCopy = {
  en: {
    title: 'CiteVra | AI Visibility & Generative Engine Optimization',
    description:
      'The AI visibility and GEO platform to track brand mentions, discover cited sources, and publish content where it can make a difference.',
    slogan: 'The AI visibility and GEO platform to help your brands win in',
    home: 'CiteVra home',
    nav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    footerNav: 'Footer navigation',
    menu: 'Menu',
    platform: 'Features',
    product: 'Product',
    resources: 'Resources',
    pricing: 'Pricing',
    featuresDescription: 'Track visibility, find citations, and publish content.',
    pricingDescription: 'See pricing information for CiteVra.',
    blogDescription: 'Guides and insights on AI visibility and GEO.',
    languagePicker: 'Select language',
    switchLight: 'Switch to light mode',
    switchDark: 'Switch to dark mode',
    faq: 'FAQ',
    demo: 'Explore the demo',
    howItWorks: 'How it works',
    heroLabel: 'AI VISIBILITY · GEO PLATFORM',
    headline: ['Win AI visibility', 'at the source.'],
    heroMessage:
      'See what AI engines cite. In one click, CiteVra can draft and publish a community post or prepare an article and submit it to relevant publishers on your behalf.',
    platformKicker: 'THE PLATFORM',
    platformTitle: ['From AI answers', 'to source-level action.'],
    platformDescription:
      'Trace AI answers back to the sources they cite, publish where it matters, and track changes in brand mentions and citations.',
    steps: [
      {
        title: 'Track AI visibility.',
        description:
          'Monitor the prompts your buyers ask and see where AI engines mention, recommend, and cite your brand.',
      },
      {
        title: 'Find the sources.',
        description:
          'See which communities, publications, and domains show up in AI answers, and spot where competitors have a presence.',
      },
      {
        title: 'Publish, then measure.',
        description:
          'Choose an opportunity. CiteVra handles drafting and publishing or submission, then tracks changes in brand mentions and citations.',
      },
    ],
    publishingLink: 'Explore one-click publishing',
    outreachTitle: ['One-click publishing', 'and media outreach.'],
    outreachKicker: 'FROM CITATION TO PUBLICATION',
    outreachDescription:
      'Choose a community or publication that already informs AI answers in your category. One click starts the workflow, and CiteVra handles the rest.',
    channels: {
      community: {
        title: 'Generate and publish community posts',
        description:
          'Choose a relevant community and topic. CiteVra automatically writes a discussion post and publishes it to the selected community on your behalf.',
      },
      editorial: {
        title: 'Generate articles and submit them to media',
        description:
          'CiteVra drafts an article, contacts relevant industry publications, and submits the article for publication on your behalf. Publishers make the final publication decision.',
      },
    },
    faqTitle: 'Common questions.',
    faqs: [
      {
        question: 'What is generative engine optimization (GEO)?',
        answer:
          'GEO is the practice of improving how often and how accurately your brand appears in AI-generated answers. It includes tracking relevant prompts, understanding cited sources, and improving the information available about your brand.',
      },
      {
        question: 'How does CiteVra help influence citations?',
        answer:
          'CiteVra finds sources AI engines already cite. You can launch a community post or media submission from a relevant opportunity and track what changes. AI engines choose what they cite.',
      },
      {
        question: 'Do I have to write, post, or pitch the content myself?',
        answer:
          'Choose a community post or media submission and start it with one click. CiteVra drafts the content and publishes the post or contacts the publisher and submits the article on your behalf.',
      },
      {
        question: 'How does CiteVra compare with Profound, Peec AI, and OtterlyAI?',
        answer:
          'Profound combines AI search insights with marketing agents. Peec AI emphasizes visibility, rankings, and sentiment. OtterlyAI pairs AI search monitoring with prompt research and content audits. CiteVra connects citation tracking to one-click publishing and outreach. When you find a relevant source, CiteVra can draft and publish a community post or write an article, contact relevant industry media, and submit it for you. Publishers decide what to run, and AI engines decide what to cite.',
      },
      {
        question: 'Which AI engines can I track?',
        answer: `CiteVra tracks brand visibility and citations across ${new Intl.ListFormat('en').format(aiEngines.map(({ name }) => name))}.`,
      },
    ],
    closing: ['Find your next', 'citation opportunity.'],
    footer: 'AI visibility & generative engine optimization',
    preview: {
      label: 'Interactive product preview',
      explorer: 'CITATION EXPLORER',
      preview: 'PRODUCT PREVIEW',
      tracked: 'TRACKED PROMPT',
      prompt: 'Best project management tools for agencies',
      engines: 'AI engine',
      sources: 'Top cited sources',
      citations: (count: string) => `${count} citations`,
      noAction: 'No suggested action',
      sample: 'ILLUSTRATIVE DATA',
      types: {
        community: 'Community discussion',
        reviews: 'Software reviews',
        editorial: 'Editorial coverage',
      },
      actions: { community: 'Community posts', editorial: 'Media submissions' },
    },
  },
  zh: {
    title: 'CiteVra｜AI 可见度监测与 GEO 优化平台',
    description:
      '用 CiteVra 追踪品牌在 AI 回答里的提及、推荐和引用，找出值得发帖或投稿的社区和媒体。',
    slogan: '用 CiteVra 提升品牌在 AI 回答里的可见度，覆盖',
    home: 'CiteVra 首页',
    nav: '主导航',
    mobileNav: '移动端导航',
    footerNav: '页脚导航',
    menu: '菜单',
    platform: '特性',
    product: '产品',
    resources: '资源',
    pricing: '定价',
    featuresDescription: '监测品牌可见度、追踪引用，一键发帖或投稿。',
    pricingDescription: '查看 CiteVra 的定价信息。',
    blogDescription: '了解 AI 可见度监测与 GEO 的方法和实践。',
    languagePicker: '选择语言',
    switchLight: '切换到浅色模式',
    switchDark: '切换到深色模式',
    faq: '常见问题',
    demo: '查看演示',
    howItWorks: '了解产品功能',
    heroLabel: 'AI 可见度监测 · GEO 优化',
    headline: ['让你的品牌', '出现在 AI 回答里'],
    heroMessage:
      '查清 AI 引用了哪些来源。选好渠道，点一下，CiteVra 就能自动写好并发布社区帖子，或代你写稿、联系媒体并投稿。',
    platformKicker: '产品功能',
    platformTitle: ['先弄清 AI 引用了什么，', '再决定从哪里做起'],
    platformDescription:
      '从客户常问的问题入手，查清回答参考了哪些来源。选好渠道后，用 CiteVra 一键发帖或投稿，再看品牌曝光有没有变化。',
    steps: [
      {
        title: '看品牌有没有被提到',
        description:
          '持续追踪潜在客户常问的问题，了解不同 AI 平台有没有提到你、推荐你，或者引用你的内容。',
      },
      {
        title: '查回答参考了什么',
        description:
          '找出 AI 经常引用的社区讨论、媒体报道和评测网站，看看竞争对手在哪些地方已经有了曝光。',
      },
      {
        title: '一键发帖或投稿',
        description:
          '选定发布机会后，CiteVra 代你写好并发出社区帖子，或把稿件投给相关媒体。之后还能继续追踪品牌提及和引用的变化。',
      },
    ],
    publishingLink: '了解一键发帖与投稿',
    outreachTitle: ['社区发帖、媒体投稿，', '都能一键发起'],
    outreachKicker: '从发现到发布',
    outreachDescription:
      '从 AI 常引用的社区和媒体里选好目标，一键发起。写帖、发帖、联系媒体和投稿，都可以交给 CiteVra。',
    channels: {
      community: {
        title: '自动生成并发布社区帖子',
        description: '选好社区和话题，CiteVra 会自动写好讨论帖，代你发到对应社区。',
      },
      editorial: {
        title: '自动写稿并向媒体投稿',
        description: 'CiteVra 会生成稿件，联系相关行业媒体并代你提交。稿件是否刊发，由媒体决定。',
      },
    },
    faqTitle: '常见问题',
    faqs: [
      {
        question: '什么是 GEO（生成式引擎优化）？',
        answer:
          'GEO 的目标是让品牌更容易出现在 AI 回答里，也让 AI 对品牌的介绍更准确。可以先追踪客户常问的问题，看看 AI 参考了哪些来源，再补充或改进这些渠道里的品牌资料。',
      },
      {
        question: '怎么提高品牌被 AI 引用的机会？',
        answer:
          '先找出 AI 常引用的社区和媒体，再从合适的渠道发帖或投稿。CiteVra 可以代你完成这些操作，之后继续追踪引用有没有变化。最终引用什么，由 AI 平台自行决定。',
      },
      {
        question: '发帖和投稿需要我自己操作吗？',
        answer:
          '选好渠道后，一键就可以发起。社区帖子由CiteVra 写好并代发，媒体稿件也由CiteVra 生成，并代你联系媒体、提交稿件。',
      },
      {
        question: 'CiteVra 和 Profound、Peec AI、OtterlyAI 有什么区别？',
        answer:
          'Profound 把 AI 搜索分析和营销智能体放在同一个平台。Peec AI 侧重看品牌出现得多不多、排在哪、评价如何。OtterlyAI 提供 AI 搜索监测、提问研究和内容诊断。用 CiteVra 查到 AI 常引用的来源后，可以直接选渠道，一键让平台写好并代发社区帖子，或代你写稿、联系行业媒体并投稿。媒体决定是否刊发，AI 平台决定是否引用。',
      },
      {
        question: 'CiteVra 支持监测哪些 AI 平台？',
        answer: `目前支持 ${aiEngines.map(({ name }) => name).join('、')}。CiteVra 会记录品牌有没有被提到，以及回答引用了哪些来源。`,
      },
    ],
    closing: ['用一个例子', '看看 AI 都引用了什么'],
    footer: 'AI 可见度监测与生成式引擎优化',
    preview: {
      label: 'AI 引用分析演示',
      explorer: '引用分析',
      preview: '产品演示',
      tracked: '监测的问题',
      prompt: '做客户项目的团队，用什么项目管理工具比较好？',
      engines: '选择 AI 平台',
      sources: '引用最多的来源',
      citations: (count: string) => `被引用 ${count} 次`,
      noAction: '暂无建议',
      sample: '示例数据',
      types: { community: '社区讨论', reviews: '软件评测', editorial: '媒体报道' },
      actions: { community: '社区发帖', editorial: '媒体投稿' },
    },
  },
};
