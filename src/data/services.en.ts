import type { ServiceContent, ServiceSlug } from './services'

/** English content for each service. Albanian (in services.ts) stays the primary version. */
export const servicesEn: Record<ServiceSlug, ServiceContent> = {
  'web-design': {
    title: 'Website Design & Development',
    h1: 'Website design and development for businesses',
    seoTitle: 'Website Design & Development in Albania | WebLab',
    seoDescription: 'We design and build websites for businesses in Albania: presentation sites, corporate websites and landing pages that are fast, mobile-friendly and Google-ready.',
    short: 'Websites that present your business with credibility and turn visitors into enquiries.',
    headline: 'Websites that work for your business, even when you’re not there.',
    description: [
      'Your website is often the first contact a customer has with your business. Within seconds they decide whether to trust you. We design and build websites that earn that trust: clear, fast and made to look good on every screen.',
      'From a presentation site with a few sections to a corporate website with many pages, every project is built on your business’s structure, message and goals — not on a ready-made template.',
    ],
    capabilities: ['Corporate websites', 'Business presentation sites', 'Landing pages', 'Custom websites', 'Responsive development'],
    included: [
      'Analysis of goals and site structure',
      'Unique UI/UX design, approved by you before development',
      'Responsive development for phone, tablet and desktop',
      'Contact forms and clear calls to action',
      'Basic SEO: titles, descriptions, semantic structure',
      'Image and loading-speed optimization',
      'Integration with Google Maps, social media and other tools',
      'Guidance on updating content after launch',
    ],
    benefits: [
      { title: 'A professional image', text: 'A website that presents your business at the level of quality you deliver.' },
      { title: 'More enquiries', text: 'Structure and calls to action that guide visitors towards a call, a message or a quote request.' },
      { title: 'Easier to find', text: 'A clean technical foundation that helps search engines understand your site.' },
      { title: 'Ready to grow', text: 'New pages, languages or features can be added without rebuilding the site.' },
    ],
    sections: [
      {
        title: 'What kinds of websites we build',
        text: 'The right type depends on what you want visitors to do: call you, request a quote or buy.',
        items: [
          { title: 'Presentation website', text: 'Explains who you are, what you offer and how to reach you. A good fit for offices, clinics, salons and local services.' },
          { title: 'Corporate website', text: 'Separate pages for services, team, news or branches, with a structure that can expand over time.' },
          { title: 'Landing page', text: 'A single page for one offer, campaign or new product, built around one action.' },
          { title: 'Website that sells', text: 'If you also want to take orders, we build it as a store with a cart and an admin panel.', link: 'e-commerce' },
        ],
      },
      {
        title: 'Design and development by the same team',
        text: 'Design decides how the site looks and reads. Development decides how fast it opens and how well it works on every device.',
        items: [
          { title: 'Design', text: 'We define the structure, the order of information, colors and typography. You approve the look before any coding starts.' },
          { title: 'Development', text: 'We turn the design into clean code that adapts to every screen and includes the forms and links you need.' },
          { title: 'Preparing for Google', text: 'Every page gets its own title, description and structure, so search engines understand what it is about.' },
          { title: 'After launch', text: 'Updates, backups and improvements can continue with us.', link: 'digital-solutions' },
        ],
      },
      {
        title: 'What affects the cost of a website',
        text: 'We don’t quote before we understand the project. These are the factors that change a quote the most.',
        items: [
          { title: 'Number of pages and languages', text: 'Five sections in one language take less work than many pages in two or three languages.' },
          { title: 'Features', text: 'An admin panel, a booking system or a connection to other systems adds development time.' },
          { title: 'Content', text: 'When texts and photos are ready, work moves faster. If they are missing, we help you structure them.' },
        ],
      },
    ],
    suitable: ['Local businesses & services', 'Companies & professional offices', 'Clinics, studios & salons', 'Restaurants & tourism', 'Startups & new ventures', 'Independent professionals'],
    process: ['Discovery meeting & goals', 'Site structure & content', 'Visual design for approval', 'Development & testing', 'Launch & handover'],
    faq: [
      { q: 'How long does a website take?', a: 'It depends on the size and the content. We give you the exact timeline in the quote, once we understand the project.' },
      { q: 'Can I update the content myself?', a: 'Yes. Depending on your needs, the site can be built with a content management system and we show you how to use it.' },
      { q: 'What if I don’t have texts and photos yet?', a: 'We help you structure the content and suggest how to prepare it, so the website isn’t delayed.' },
      { q: 'Will my website show up on Google?', a: 'We build it so that Google can read and understand it without obstacles. Ranking also depends on competition, content and time, so we don’t promise specific positions.' },
    ],
  },

  'e-commerce': {
    title: 'Online Stores & E-commerce',
    h1: 'Online store development for your business',
    seoTitle: 'Online Store & E-commerce Development in Albania | WebLab',
    seoDescription: 'We build online stores for businesses in Albania: product catalog, cart, cash on delivery or card payments and an admin panel for managing orders.',
    short: 'Online stores built to sell: a clear catalog, convincing products and a smooth checkout.',
    headline: 'Online stores that make buying easy and selling consistent.',
    description: [
      'A successful online store is not just a list of products. It is an experience that guides the customer from discovery to payment, without unnecessary steps and without doubts.',
      'We build stores with well-organized catalogs, product pages that sell, and a simple cart and checkout. When the required services and credentials are available, we also integrate online payments.',
    ],
    capabilities: ['Online stores', 'Product catalogs', 'Shopping cart', 'Product pages', 'Checkout', 'Payment integration'],
    included: [
      'Category and product filter structure',
      'Product page design focused on conversion',
      'Optimized shopping cart and checkout',
      'Online payment integration (when the service and credentials are available)',
      'Delivery options, cash on delivery and order notifications',
      'Panel for managing products and orders',
      'Optimization for phones, where most purchases happen',
      'Basic SEO for categories and products',
    ],
    benefits: [
      { title: 'Sell 24/7', text: 'Your store stays open even when your physical shop is closed.' },
      { title: 'Friction-free buying', text: 'Fewer steps to payment means fewer abandoned carts.' },
      { title: 'Simple management', text: 'Add products, change prices and track orders without technical knowledge.' },
      { title: 'A stronger brand', text: 'A store with a clear identity builds more trust than a simple social media profile.' },
    ],
    sections: [
      {
        title: 'What your online store includes',
        text: 'Customers see a simple store. You get the tools to run it every day.',
        items: [
          { title: 'Catalog', text: 'Categories and filters that take customers to the product in a few clicks.' },
          { title: 'Product page', text: 'Photos, price, variants and delivery information in one place, with a clearly visible buy button.' },
          { title: 'Checkout', text: 'A cart and checkout with few steps, designed for phones first.' },
          { title: 'Admin panel', text: 'Add products, change prices and track orders without needing a developer.' },
        ],
      },
      {
        title: 'Payments and delivery in Albania',
        text: 'These decisions are best made early, because they affect how the store is built.',
        items: [
          { title: 'Cash on delivery', text: 'Customers order online and pay when they receive the product. You can launch without card payments.' },
          { title: 'Card payments', text: 'These require an agreement with a bank or payment provider that accepts your business. Once the credentials are ready, we do the integration.' },
          { title: 'Delivery', text: 'We set up zones, costs and order notifications around the courier or method you use.' },
        ],
      },
      {
        title: 'When to move from social media to an online store',
        text: 'Many businesses start by selling through messages. A store becomes useful when:',
        items: [
          { title: 'There are too many messages', text: 'Price, sizes and availability are written on the page, so customers don’t need to ask.' },
          { title: 'Your catalog is growing', text: 'Every product has its own place and doesn’t get lost among old posts.' },
          { title: 'You want customers from Google', text: 'Category and product pages can be found by people who don’t follow you on social media.' },
          { title: 'You want to use both', text: 'Social media brings the visitors, the store takes the orders.', link: 'social-media' },
        ],
      },
    ],
    suitable: ['Retail shops', 'Fashion & accessories brands', 'Cosmetics & natural products', 'Artisan food & drinks', 'Furniture & home decor', 'Businesses selling only on social media'],
    process: ['Product & customer analysis', 'Catalog structure', 'Store design', 'Development, payments & delivery', 'Order testing & launch'],
    faq: [
      { q: 'Which payment methods can I use?', a: 'It depends on your country and bank. We can integrate card payments through the available providers, as well as cash on delivery.' },
      { q: 'Can I manage the products myself?', a: 'Yes. The store comes with an admin panel where you add products, photos and prices and track orders.' },
      { q: 'I have many products. Can we import them?', a: 'Yes, in most cases products can be imported from an Excel or CSV file.' },
      { q: 'How much does an online store cost?', a: 'It depends on the number of products, payment methods, delivery and the features of the admin panel. Once you tell us about these, we send you a clear quote.' },
    ],
  },

  'social-media': {
    title: 'Social Media Management',
    h1: 'Social media management for businesses',
    seoTitle: 'Social Media Management in Albania | WebLab',
    seoDescription: 'Instagram and Facebook management for businesses in Albania: strategy, content calendar, post and story design, publishing and a monthly report.',
    short: 'A consistent presence on Instagram and Facebook, with content that looks professional and speaks to your audience.',
    headline: 'Social media with a strategy, a clear style and a steady rhythm.',
    description: [
      'Social media is your everyday shop window. When posts are random or lack identity, the brand loses credibility. When they are planned and consistent, they build recognition and trust.',
      'We manage your Instagram and Facebook with a clear content plan, creative design for posts and stories, and a visual language that connects with your website.',
    ],
    capabilities: ['Instagram & Facebook', 'Content planning', 'Post & story design', 'Visual consistency', 'Social strategy', 'Audience engagement'],
    included: [
      'Analysis of current profiles and competitors',
      'Content strategy and monthly calendar',
      'Creative design for posts, carousels and stories',
      'Visual templates aligned with your brand identity',
      'Captions and hashtags',
      'Publishing and scheduling posts',
      'Comment and message management, as agreed',
      'Monthly performance report with recommendations',
    ],
    benefits: [
      { title: 'Time saved', text: 'You focus on your business; we make sure your profile stays active and consistent.' },
      { title: 'A recognizable identity', text: 'Colors, typography and style that make your brand stand out in the feed.' },
      { title: 'A more engaged audience', text: 'Content designed for the people you want to reach, not just posting to stay active.' },
      { title: 'Data-driven decisions', text: 'Simple reports that show what works and what to improve.' },
    ],
    sections: [
      {
        title: 'What a month with us looks like',
        text: 'Every month follows the same rhythm, so you always know what is happening with your profiles.',
        items: [
          { title: 'Plan', text: 'We prepare the calendar with topics, dates and formats. Nothing is published without your approval.' },
          { title: 'Content', text: 'We design the posts, carousels and stories and write the captions in your brand’s voice.' },
          { title: 'Publishing', text: 'Posts go out according to the calendar. We manage comments and messages as agreed.' },
          { title: 'Report', text: 'At the end of the month you see what worked and what we suggest changing.' },
        ],
      },
      {
        title: 'Instagram and Facebook play different roles',
        text: 'The same post rarely works equally well on both, so we adapt the content to each.',
        items: [
          { title: 'Instagram management', text: 'Your brand’s visual shop window. We focus on the look of the profile, carousels, stories and an easily recognized style.' },
          { title: 'Facebook management', text: 'Suited to practical information, events and talking to customers, who often look there for opening hours and contact details.' },
          { title: 'The link to your website', text: 'The profile sparks interest; the website gives the details and receives the enquiry.', link: 'web-design' },
        ],
      },
      {
        title: 'What we need from you',
        text: 'A few things at the start, so that the content shows your real business.',
        items: [
          { title: 'Access to the profiles', text: 'Permission to publish on the Facebook page and Instagram account you want us to manage.' },
          { title: 'Photos and information', text: 'Photos of your products, premises or work, plus the offers and events you want to announce.' },
          { title: 'A contact person', text: 'Someone who approves the calendar and answers our questions about the business.' },
        ],
      },
    ],
    suitable: ['Restaurants, cafés & pizzerias', 'Beauty & aesthetics salons', 'Fashion & cosmetics brands', 'Gyms & fitness studios', 'Hotels & tourism', 'Growing local businesses'],
    process: ['Profile audit', 'Strategy & visual identity', 'Content calendar', 'Creation & publishing', 'Reporting & optimization'],
    faq: [
      { q: 'How many posts per month are included?', a: 'Packages are tailored to your needs. The number of posts and stories is agreed with you in the quote.' },
      { q: 'Do I approve posts before they go live?', a: 'Yes. The monthly calendar is shared with you for approval before anything is published.' },
      { q: 'Do you also manage paid ads?', a: 'We can help with simple ad campaigns, based on your goals and budget.' },
    ],
  },

  'digital-solutions': {
    title: 'Redesign, Maintenance & SEO',
    h1: 'Website redesign, maintenance and SEO',
    seoTitle: 'Website Redesign, Maintenance & SEO in Albania | WebLab',
    seoDescription: 'Website redesign, speed optimization, regular maintenance and basic SEO, so your website looks right and gets found on Google.',
    short: 'Redesign, maintenance, speed and basic SEO for websites that need to perform better.',
    headline: 'Your website exists. Now let’s make it perform.',
    description: [
      'Many businesses have a website that once worked, but today looks dated, loads slowly or can’t be found on Google. You don’t always need to start from scratch.',
      'We analyze your existing website, find what is holding it back and improve it: from a full redesign to speed optimization, regular maintenance and SEO basics.',
    ],
    capabilities: ['Website redesign', 'Maintenance', 'Performance optimization', 'Basic SEO', 'Digital brand presence'],
    included: [
      'Audit of the existing site: design, speed, structure, SEO',
      'Full or partial website redesign',
      'Speed and image optimization',
      'Security updates, backups and monitoring',
      'Google Search Console and Google Business Profile setup',
      'Basic optimization of titles, descriptions and structure',
      'Ongoing changes and improvements as needed',
      'Advice on your brand’s digital presence',
    ],
    benefits: [
      { title: 'A faster website', text: 'Visitors don’t wait. A fast website keeps more people and ranks better.' },
      { title: 'Peace of mind', text: 'Updates, backups and regular checks, without you having to think about them.' },
      { title: 'Better visibility', text: 'SEO basics and a Google business profile help local customers find you.' },
      { title: 'Investment protected', text: 'We improve what you have, without throwing away previous work when it isn’t necessary.' },
    ],
    sections: [
      {
        title: 'How to tell your website needs work',
        text: 'Open your site on a phone and check whether you notice any of these.',
        items: [
          { title: 'It doesn’t work well on phones', text: 'Text is small, buttons are hard to tap or you have to zoom in to read.' },
          { title: 'It opens slowly', text: 'Heavy images and old code drive visitors away before they see what you offer.' },
          { title: 'It can’t be found on Google', text: 'It doesn’t appear even for your business name, or it appears with a title that says nothing.' },
          { title: 'Nobody updates it', text: 'Prices, contact details or services have changed, but the site still shows the old ones.' },
        ],
      },
      {
        title: 'Redesign or a new website?',
        text: 'We answer after the audit. These usually decide it:',
        items: [
          { title: 'When a redesign is enough', text: 'The technical base is healthy and the look, structure or speed needs improving.' },
          { title: 'When a new website is worth it', text: 'The platform is no longer supported, every small change is expensive or the business has changed.', link: 'web-design' },
          { title: 'What must be preserved', text: 'Old addresses should redirect to the new ones, so you don’t lose visitors coming from Google.' },
        ],
      },
      {
        title: 'What basic SEO includes',
        text: 'SEO is the work that helps Google understand your site and customers find it.',
        items: [
          { title: 'Titles and descriptions', text: 'Every page explains its content clearly, in the words your customers use.' },
          { title: 'Google Search Console', text: 'We set it up so you can see which pages are indexed and which searches bring people to you.' },
          { title: 'Google Business Profile', text: 'We help you complete the profile that appears on Google and Maps with accurate information.' },
        ],
      },
    ],
    suitable: ['Businesses with a dated website', 'Websites that load slowly', 'Businesses not found on Google', 'Companies without a technical team', 'Brands refreshing their image', 'Websites that need maintenance'],
    process: ['Audit & diagnosis', 'Prioritized improvement plan', 'Implementing changes', 'Measuring & testing', 'Ongoing maintenance'],
    faq: [
      { q: 'Can you improve a website you didn’t build?', a: 'Yes. We start with an audit and tell you whether it is worth improving or rebuilding.' },
      { q: 'What does maintenance include?', a: 'Updates, backups, security checks and small content changes, depending on the package you choose.' },
      { q: 'Do you guarantee first place on Google?', a: 'No — and nobody can honestly guarantee it. We build the technical foundation and structure that make your website easier to find.' },
    ],
  },
}
