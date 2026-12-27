export const projects = [
  {
    slug: 'commchat-calls', name: 'Commchat Calls', category: 'Real-time communications', tone: 'blue',
    stack: ['.NET', 'C#', 'APIs', 'Avalonia UI', 'Janus WebRTC', 'MQTT'],
    summary: 'Backend components for a cross-platform desktop communication app with calling and messaging.',
    context: 'A cross-platform desktop application needed audio and video calling alongside messaging.',
    contribution: 'Developed backend components and integrated WebRTC services and messaging for the desktop application.',
    focus: 'Real-time communication', flow: ['Desktop app', 'Backend integration', 'Calling & messaging'],
    employer: 'TigerIT Bangladesh Ltd.'
  },
  {
    slug: 'smart-city-monitoring', name: 'Smart City Monitoring', category: 'Computer vision', tone: 'coral',
    stack: ['.NET', 'C#', 'WPF', 'SQL', 'RTSP', 'HTTP APIs'],
    summary: 'Camera-feed processing and AI model integration for vehicle, individual, and active-worker counts.',
    context: 'A monitoring workflow needed to process camera feeds and extract counts from them.',
    contribution: 'Processed RTSP feeds and integrated AI model APIs to extract vehicle, individual, and active-worker counts in a desktop workflow.',
    focus: 'Video and AI integration', flow: ['Camera feeds', 'AI model APIs', 'Count results'],
    employer: 'TigerIT Bangladesh Ltd.'
  },
  {
    slug: 'game-server', name: 'Game Server', category: 'Backend systems', tone: 'yellow',
    stack: ['Lua', 'Nakama', 'RPC', 'REST APIs'],
    summary: 'Server-side match handlers, in-game communication, and authentication integration.',
    context: 'A game backend needed to handle matches, communication, and connections to external services.',
    contribution: 'Implemented match handlers, in-game communication, RPC handling, and third-party authentication integration using Nakama and Lua.',
    focus: 'Multiplayer backend', flow: ['Game client', 'Nakama handlers', 'RPC & authentication'],
    employer: null
  },
  {
    slug: 'ecommerce-recommendation', name: 'Intelligent E-commerce Recommendation', category: 'Applied machine learning', tone: 'lime',
    stack: ['Python', 'NumPy', 'Pandas'],
    summary: 'A recommender system that provides personalized product suggestions from user preferences.',
    context: 'An e-commerce recommendation system needed to turn user preferences into personalized product suggestions.',
    contribution: 'Built the recommender using Python, NumPy, and Pandas to produce recommendations based on user preferences.',
    focus: 'Recommendation systems', flow: ['User preferences', 'Recommendation logic', 'Product suggestions'],
    employer: null
  }
];
