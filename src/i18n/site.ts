export const siteCopy = {
  en: {
    company: 'Company',
    about: 'About',
    contact: 'Contact',
    cases: 'Case Studies',
    rss: 'RSS Feed',
    featuresDescription:
      'Track AI visibility, trace citations, and automate community posting and media outreach.',
    pricingDescription: 'See the latest pricing information.',
    casesDescription: 'Explore how brands use CiteVra.',
    aboutPage: {
      title: 'About CiteVra',
      description:
        'Meet the team behind CiteVra and learn what we’re building for brands in AI search.',
      sections: [
        {
          title: 'Our Team',
          body: 'We build CiteVra for the people responsible for how their brands show up in search. Our work brings together product development, search analysis, and content publishing.',
        },
        {
          title: 'Our Mission',
          body: 'Help brands understand how AI answers describe them, see which sources shape those answers, and act on what they learn.',
        },
        {
          title: 'Our Vision',
          body: 'We want brands of all sizes to be able to understand and improve their visibility in AI search, with a clear view of the sources and results behind each decision.',
        },
      ],
    },
    contactPage: {
      title: 'Contact CiteVra',
      heading: 'Let’s talk about AI visibility',
      description: 'Get in touch with CiteVra about GEO, product questions, or working together.',
      intro:
        'Tell us which brand you’re working on, where you want to improve visibility, or what you’d like to know about CiteVra.',
      formHeading: 'Send us a message',
      unavailable: 'The contact form is currently unavailable.',
      sending: 'Sending your message…',
      success: 'Thanks, your message has been sent.',
      failure: 'We couldn’t confirm that your message was sent. Please try again in a moment.',
      requiresJavaScript: 'Enable JavaScript to use this form.',
      fields: {
        firstName: 'First name',
        lastName: 'Last name',
        email: 'Email',
        message: 'Message',
        submit: 'Send message',
      },
    },
    casePage: {
      description:
        'Examples of how teams can use CiteVra to trace AI citations and decide what to publish.',
      empty: 'No case studies have been published yet.',
      example: 'Illustrative case',
      disclosure: 'This is a hypothetical scenario. It uses no customer data or measured results.',
    },
  },
  zh: {
    company: '公司',
    about: '关于',
    contact: '联系我们',
    cases: '案例',
    rss: 'RSS 订阅',
    featuresDescription: '监测品牌可见度、追踪引用，自动安排社区发帖和媒体投稿。',
    pricingDescription: '查看最新定价信息。',
    casesDescription: '了解品牌如何使用 CiteVra。',
    aboutPage: {
      title: '关于 CiteVra',
      description: '了解 CiteVra 的团队，以及我们希望为品牌解决的问题。',
      sections: [
        {
          title: '团队',
          body: '我们为负责品牌和内容的团队打造 CiteVra。我们从产品开发、搜索分析和内容发布三个方向入手，把原本分散的工作放到同一个平台上。',
        },
        {
          title: '使命',
          body: '帮助品牌看清 AI 是怎么介绍自己的、参考了哪些来源，并把这些发现用到下一步的内容工作中。',
        },
        {
          title: '愿景',
          body: '无论团队大小，都能查清品牌为什么出现在 AI 回答里，也能看见每次优化之后，品牌的提及和引用发生了什么变化。',
        },
      ],
    },
    contactPage: {
      title: '联系 CiteVra',
      heading: '聊聊你的品牌在 AI 搜索中的表现',
      description: '欢迎就 GEO、产品使用或合作事宜联系 CiteVra。',
      intro: '可以和我们说说你负责的品牌、想改善的 AI 搜索场景，或者你对 CiteVra 有哪些疑问。',
      formHeading: '给我们留言',
      unavailable: '联系表单暂未开放。',
      sending: '正在发送留言…',
      success: '留言已发送，谢谢！',
      failure: '暂时无法确认留言是否发送成功，请稍后重试。',
      requiresJavaScript: '请启用 JavaScript 后再填写留言。',
      fields: {
        firstName: '名',
        lastName: '姓',
        email: '邮箱',
        message: '留言',
        submit: '发送留言',
      },
    },
    casePage: {
      description: '看看团队怎样借助 CiteVra 查清 AI 引用的来源，找到可以发帖或投稿的渠道。',
      empty: '案例暂未发布。',
      example: '演示案例',
      disclosure: '本文为假设场景，未使用真实客户数据或实测结果。',
    },
  },
} as const;
