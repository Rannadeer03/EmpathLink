// ─── Mock Data Store ────────────────────────────────────────────────
// All data is local/in-memory for the hackathon demo.

export const MOCK_USER = {
    id: 'user-001',
    displayName: 'Alex Morgan',
    email: 'demo@empathlink.com',
    language: 'English',
    empathyScore: 82,
    listeningCredits: 340,
    streak: 7,
    sessionsAttended: 24,
    avatarColor: '#6366F1',
    initials: 'AM',
};

export const BADGES = [
    { id: 'b1', name: 'First Listener', icon: '🎧', earned: true, description: 'Completed your first listening session' },
    { id: 'b2', name: 'Active Listener', icon: '🌟', earned: true, description: 'Attended 10 listening sessions' },
    { id: 'b3', name: 'Empathy Expert', icon: '💡', earned: true, description: 'Scored 80+ empathy score' },
    { id: 'b4', name: 'Community Supporter', icon: '🤝', earned: false, description: 'Helped 5 new members' },
    { id: 'b5', name: '7-Day Streak', icon: '🔥', earned: true, description: 'Attended sessions 7 days in a row' },
    { id: 'b6', name: 'Certified Facilitator', icon: '🏅', earned: false, description: 'Complete all training levels' },
];

export const CERTIFICATIONS = [
    { id: 'c1', level: 1, title: 'Active Listener', earned: true, date: '2026-02-10' },
    { id: 'c2', level: 2, title: 'Empathy Practitioner', earned: true, date: '2026-03-01' },
    { id: 'c3', level: 3, title: 'Certified Facilitator', earned: false, date: null },
];

export const UPCOMING_SESSIONS = [
    { id: 's1', title: 'Student Stress Support Circle', participants: 5, time: '10:30 AM', language: 'English', type: 'Public' },
    { id: 's2', title: 'Workplace Communication Group', participants: 4, time: '12:00 PM', language: 'English', type: 'Private' },
    { id: 's3', title: 'Mental Wellness Circle', participants: 6, time: '3:00 PM', language: 'Hindi', type: 'Public' },
    { id: 's4', title: 'Conflict Resolution Workshop', participants: 4, time: '5:30 PM', language: 'English', type: 'Event' },
];

export const SESSION_HISTORY = [
    { id: 'h1', title: 'Mental Wellness Circle', date: '2026-03-08', duration: '45 min', empathyGained: 3, credits: 25, role: 'Listener' },
    { id: 'h2', title: 'Workplace Communication', date: '2026-03-07', duration: '30 min', empathyGained: 2, credits: 18, role: 'Speaker' },
    { id: 'h3', title: 'Student Stress Support', date: '2026-03-06', duration: '60 min', empathyGained: 5, credits: 35, role: 'Facilitator' },
    { id: 'h4', title: 'Active Listening Workshop', date: '2026-03-05', duration: '50 min', empathyGained: 4, credits: 28, role: 'Listener' },
];

export const LISTENING_ROOM_PARTICIPANTS = [
    { id: 'p1', name: 'Alex Morgan', initials: 'AM', color: '#6366F1', isSpeaking: false, isMuted: false, credits: 340 },
    { id: 'p2', name: 'Priya Sharma', initials: 'PS', color: '#22C55E', isSpeaking: true, isMuted: false, credits: 210 },
    { id: 'p3', name: 'Carlos Ruiz', initials: 'CR', color: '#38BDF8', isSpeaking: false, isMuted: true, credits: 185 },
    { id: 'p4', name: 'Aisha K.', initials: 'AK', color: '#F472B6', isSpeaking: false, isMuted: false, credits: 290 },
    { id: 'p5', name: 'Leo T.', initials: 'LT', color: '#FB923C', isSpeaking: false, isMuted: false, credits: 120 },
];

export const SPEAKING_QUEUE = [
    { id: 'q1', participantId: 'p2', name: 'Priya Sharma', initials: 'PS', color: '#22C55E', status: 'speaking' },
    { id: 'q2', participantId: 'p4', name: 'Aisha K.', initials: 'AK', color: '#F472B6', status: 'waiting' },
    { id: 'q3', participantId: 'p1', name: 'Alex Morgan', initials: 'AM', color: '#6366F1', status: 'waiting' },
    { id: 'q4', participantId: 'p5', name: 'Leo T.', initials: 'LT', color: '#FB923C', status: 'waiting' },
];

export const CHAT_MESSAGES = [
    { id: 'm1', sender: 'Aisha K.', initials: 'AK', color: '#F472B6', text: 'Thank you for sharing, Priya. That takes courage.', time: '10:24 AM' },
    { id: 'm2', sender: 'Leo T.', initials: 'LT', color: '#FB923C', text: 'I can relate to that feeling deeply.', time: '10:25 AM' },
    { id: 'm3', sender: 'Carlos Ruiz', initials: 'CR', color: '#38BDF8', text: '🙏 Sending support your way.', time: '10:26 AM' },
];

export const AI_SUGGESTIONS = [
    'That sounds really difficult. Would you like to share more?',
    'I can hear how much this has affected you.',
    'Thank you for trusting us with this.',
    'Your feelings are completely valid.',
    'How did that experience make you feel?',
];

export const COURSES = [
    {
        id: 'course1',
        title: 'Active Listening',
        icon: '🎧',
        color: '#6366F1',
        progress: 100,
        lessons: 5,
        duration: '45 min',
        description: 'Master the art of truly hearing what others say without judgment.',
        completed: true,
        lessons_content: [
            { id: 'l1', title: 'What is Active Listening?', content: 'Active listening is the practice of fully concentrating, understanding, responding, and remembering what is being said. It differs from simply hearing, which is a passive process.', quiz: { question: 'What differentiates active listening from hearing?', options: ['Volume of sound', 'Intentional focus and engagement', 'Language spoken', 'Physical proximity'], answer: 1 } },
            { id: 'l2', title: 'Non-verbal Cues', content: 'Over 70% of communication is non-verbal. Eye contact, nodding, and open body language signal to the speaker that you are engaged and receptive.', quiz: { question: 'What percentage of communication is non-verbal?', options: ['30%', '50%', '70%', '90%'], answer: 2 } },
        ],
    },
    {
        id: 'course2',
        title: 'Emotional Validation',
        icon: '💚',
        color: '#22C55E',
        progress: 60,
        lessons: 4,
        duration: '35 min',
        description: 'Learn how to acknowledge and accept another person\'s emotional experience.',
        completed: false,
        lessons_content: [
            { id: 'l1', title: 'What is Validation?', content: 'Emotional validation means recognizing and accepting another person\'s feelings without judgment. It does not mean agreeing — it means showing that feelings make sense.', quiz: { question: 'What does emotional validation require?', options: ['Agreement', 'Acknowledgment without judgment', 'Advice giving', 'Problem solving'], answer: 1 } },
        ],
    },
    {
        id: 'course3',
        title: 'Conflict Resolution',
        icon: '🤝',
        color: '#38BDF8',
        progress: 20,
        lessons: 6,
        duration: '55 min',
        description: 'Navigate disagreements constructively and find common ground.',
        completed: false,
        lessons_content: [
            { id: 'l1', title: 'Understanding Conflict', content: 'Conflict is a natural part of human interaction. The goal isn\'t to eliminate conflict but to approach it constructively. Most conflicts arise from unmet needs, not incompatible people.', quiz: { question: 'What is the core goal of conflict resolution?', options: ['Eliminating conflict', 'Winning the argument', 'Constructive engagement', 'Avoiding the issue'], answer: 2 } },
        ],
    },
    {
        id: 'course4',
        title: 'Compassionate Communication',
        icon: '🕊️',
        color: '#F472B6',
        progress: 0,
        lessons: 5,
        duration: '40 min',
        description: 'Speak with kindness, clarity, and empathy using NVC principles.',
        completed: false,
        lessons_content: [
            { id: 'l1', title: 'Non-Violent Communication', content: 'NVC (Non-Violent Communication) focuses on Observations, Feelings, Needs, and Requests. It builds bridges rather than walls between people.', quiz: { question: 'What are the 4 components of NVC?', options: ['Facts, Opinions, Arguments, Conclusions', 'Observations, Feelings, Needs, Requests', 'Questions, Answers, Feedback, Actions', 'Goals, Tactics, Results, Reviews'], answer: 1 } },
        ],
    },
];

export const FLAGGED_ITEMS = [
    { id: 'f1', session: 'Mental Wellness Circle', user: 'Anonymous_247', type: 'Abusive Language', severity: 'High', time: '10:12 AM', status: 'pending' },
    { id: 'f2', session: 'Workplace Comm Group', user: 'User_K91', type: 'Harassment', severity: 'Medium', time: '9:45 AM', status: 'pending' },
    { id: 'f3', session: 'Student Support', user: 'TechStudent_22', type: 'Distress Signal', severity: 'High', time: '9:20 AM', status: 'resolved' },
];

export const ACTIVE_SESSIONS_ADMIN = [
    { id: 'as1', title: 'Student Stress Support', participants: 5, duration: '22 min', status: 'active', flagged: 0 },
    { id: 'as2', title: 'Mental Wellness Circle', participants: 4, duration: '38 min', status: 'active', flagged: 1 },
    { id: 'as3', title: 'Conflict Resolution', participants: 6, duration: '15 min', status: 'paused', flagged: 0 },
];

export const EMPATHY_TRENDS = [
    { day: 'Mon', score: 74 },
    { day: 'Tue', score: 76 },
    { day: 'Wed', score: 78 },
    { day: 'Thu', score: 75 },
    { day: 'Fri', score: 80 },
    { day: 'Sat', score: 83 },
    { day: 'Sun', score: 82 },
];
