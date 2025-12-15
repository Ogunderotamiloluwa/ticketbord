import { GoogleGenAI } from "@google/genai";

// --- Configuration & Constants ---

const APP_NAME = "HolidayTix";
const API_KEY = typeof process !== 'undefined' && process.env ? process.env.API_KEY : '';
const COMPANY_EMAIL = "ogunderotamiloluwa@gmail.com";

// --- Event Generator Logic (Enhanced for Realism) ---
const REALISTIC_EVENTS = [
  {
    title: 'Mariah Carey: Christmas Time',
    artist: 'Mariah Carey',
    image: 'https://images.unsplash.com/photo-1587905067134-27e6b0f00432?q=80&w=1000',
    category: 'Concert',
    date: '2024-12-17T19:30:00',
    venue: 'Barclays Center',
    location: 'Brooklyn, NY',
    priceRange: { min: 129, max: 1250 },
    desc: 'The Queen of Christmas returns for her biggest holiday tour yet, featuring all her festive hits and dazzling costumes.'
  },
  {
    title: 'Trans-Siberian Orchestra: The Lost Christmas Eve',
    artist: 'Trans-Siberian Orchestra',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000',
    category: 'Concert',
    date: '2024-12-21T15:00:00',
    venue: 'Prudential Center',
    location: 'Newark, NJ',
    priceRange: { min: 65, max: 280 },
    desc: 'The multi-platinum progressive rock group brings back their monumental rock opera with lasers, lights, and pyrotechnics.'
  },
  {
    title: 'Radio City Christmas Spectacular',
    artist: 'The Rockettes',
    image: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=1000',
    category: 'Theater',
    date: '2024-12-24T14:00:00',
    venue: 'Radio City Music Hall',
    location: 'New York, NY',
    priceRange: { min: 95, max: 450 },
    desc: 'A New York tradition since 1933. Precision dancing, the Living Nativity, and the arrival of Santa Claus.'
  },
  {
    title: 'NBA Christmas: Lakers vs. Warriors',
    artist: 'NBA Special',
    image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=1000',
    category: 'Sports',
    date: '2024-12-25T20:00:00',
    venue: 'Chase Center',
    location: 'San Francisco, CA',
    priceRange: { min: 250, max: 3500 },
    desc: 'The ultimate holiday showdown featuring LeBron James and Stephen Curry in a primetime matchup.'
  },
  {
    title: 'New Year\'s Eve at The Sphere',
    artist: 'Anyma',
    image: 'https://images.unsplash.com/photo-1467293622093-9f15c96be70f?q=80&w=1000',
    category: 'Nightlife',
    date: '2024-12-31T21:00:00',
    venue: 'The Sphere',
    location: 'Las Vegas, NV',
    priceRange: { min: 400, max: 2000 },
    desc: 'Ring in 2025 with the world\'s most immersive visual experience. A sensory journey unlike any other.'
  },
  {
    title: 'The Nutcracker',
    artist: 'American Ballet Theatre',
    image: 'https://images.unsplash.com/photo-1516710485189-e160f9485b0d?q=80&w=1000',
    category: 'Theater',
    date: '2024-12-20T19:00:00',
    venue: 'Segerstrom Center',
    location: 'Costa Mesa, CA',
    priceRange: { min: 49, max: 180 },
    desc: 'Alexei Ratmansky\'s celebrated production featuring stunning sets and costumes.'
  },
  {
    title: 'NHL Winter Classic 2025',
    artist: 'Blackhawks vs. Blues',
    image: 'https://images.unsplash.com/photo-1515703403366-26c9d3cf48b4?q=80&w=1000',
    category: 'Sports',
    date: '2025-01-01T13:00:00',
    venue: 'Wrigley Field',
    location: 'Chicago, IL',
    priceRange: { min: 180, max: 900 },
    desc: 'Outdoor hockey returns to the friendly confines of Wrigley Field to kick off the new year.'
  },
  {
    title: 'Andrea Bocelli: Holiday Tour',
    artist: 'Andrea Bocelli',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1000',
    category: 'Concert',
    date: '2024-12-18T20:00:00',
    venue: 'Madison Square Garden',
    location: 'New York, NY',
    priceRange: { min: 185, max: 1500 },
    desc: 'The world\'s most beloved tenor performs holiday classics and operatic favorites.'
  }
];

// Combine strict realistic events with some generated fillers for volume
const CITIES = ['New York, NY', 'London, UK', 'Los Angeles, CA', 'Sydney, AU', 'Denver, CO', 'Paris, FR', 'Chicago, IL', 'Las Vegas, NV'];
const VENUES = ['O2 Arena', 'Hollywood Bowl', 'Sydney Opera House', 'Red Rocks', 'Wembley Stadium', 'Crypto.com Arena'];

function generateAllEvents() {
    let events = [...REALISTIC_EVENTS].map((e, i) => ({...e, id: `real-${i}`}));
    const CATS = ['Concert', 'Sports', 'Theater', 'Nightlife'];
    const ARTISTS = ['Coldplay', 'Adele', 'The Weeknd', 'Bad Bunny', 'Drake'];
    for(let i=0; i<40; i++) {
         const cat = CATS[Math.floor(Math.random() * CATS.length)];
         const cityIdx = Math.floor(Math.random() * CITIES.length);
         const date = new Date(2024, 11, Math.floor(Math.random() * 30) + 1).toISOString();
         events.push({
            id: `gen-${i}`,
            title: `${cat} Series: ${CITIES[cityIdx].split(',')[0]} Live`,
            artist: ARTISTS[Math.floor(Math.random() * ARTISTS.length)],
            image: 'https://images.unsplash.com/photo-1514525253440-b393452e3383?q=80&w=1000',
            category: cat,
            date: date,
            venue: VENUES[Math.floor(Math.random() * VENUES.length)],
            location: CITIES[cityIdx],
            priceRange: { min: 80, max: 300 },
            desc: 'A verified authentic experience for the holiday season.'
         });
    }
    return events.sort((a,b) => new Date(a.date) - new Date(b.date));
}

const EVENTS = generateAllEvents();

// --- State Management ---

const state = {
    view: 'home',
    user: null, 
    cart: [],
    selectedEvent: null,
    selectedSeats: [],
    searchQuery: '',
    selectedCategory: 'All',
    timerInterval: null,
    chatOpen: false,
    paymentMethod: 'card',
    verificationCode: null,
    recoveryCode: null,
    recoveryEmail: null
};

// --- Services ---

let aiClient = null;
const getAiClient = () => {
    if (!aiClient) aiClient = new GoogleGenAI({ apiKey: API_KEY });
    return aiClient;
};

const getAIEventInsights = async (event) => {
    try {
        const ai = getAiClient();
        const model = 'gemini-2.5-flash';
        const prompt = `Write a 2-sentence hype summary for: ${event.title} by ${event.artist}, Category: ${event.category}. Holiday theme.`;
        const response = await ai.models.generateContent({ model, contents: prompt });
        return response.text.trim();
    } catch (error) {
        return "Experience the magic of the season with this unforgettable verified event!";
    }
};

const getAIChatResponse = async (userMessage) => {
    try {
        const ai = getAiClient();
        const model = 'gemini-2.5-flash';
        const systemPrompt = "You are a friendly customer support agent for HolidayTix. Help users buy tickets, explain that this is a demo site, and help with refunds (policy: full refund 24h before event). Keep answers short and helpful.";
        const chat = ai.chats.create({ model, config: { systemInstruction: systemPrompt } });
        const response = await ai.models.generateContent({ 
            model, 
            contents: `User asked: "${userMessage}". Answer as HolidayTix support.` 
        });
        return response.text.trim();
    } catch (error) {
        console.error(error);
        return "I'm having trouble connecting to the North Pole right now. Please try again later.";
    }
};

// --- Toast Notification System ---

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const id = Date.now();
    const colorClass = type === 'success' ? 'bg-green-600' : (type === 'error' ? 'bg-red-600' : 'bg-blue-600');
    const icon = type === 'success' ? 'check-circle' : (type === 'error' ? 'alert-circle' : 'info');
    const title = type === 'success' ? 'Success' : (type === 'error' ? 'Error' : 'Notification');
    
    const toastHtml = `
        <div id="toast-${id}" class="${colorClass} text-white px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-3 min-w-[300px] transform transition-all duration-300 translate-x-full border border-white/10 backdrop-blur-md">
            <i data-lucide="${icon}" class="w-6 h-6"></i>
            <div>
                <p class="font-bold text-sm">${title}</p>
                <p class="text-sm opacity-90">${message}</p>
            </div>
        </div>
    `;
    
    container.innerHTML += toastHtml;
    refreshIcons();
    
    setTimeout(() => {
        const el = document.getElementById(`toast-${id}`);
        if(el) el.classList.remove('translate-x-full');
    }, 10);
    
    setTimeout(() => {
        const el = document.getElementById(`toast-${id}`);
        if(el) {
            el.classList.add('translate-x-full', 'opacity-0');
            setTimeout(() => el.remove(), 300);
        }
    }, 5000);
}

// Special persistent toast for simulated emails
function showEmailSimulationToast(code, email, subject = "Verification Code", body = null) {
    const container = document.getElementById('toast-container');
    const id = 'email-' + Date.now();
    
    const content = body ? `<p class="text-xs text-white mt-1 leading-relaxed">${body}</p>` : `
        <div class="mt-2 bg-white/10 p-3 rounded-lg border border-white/5">
            <p class="text-xs text-gray-400 mb-1">Your Code:</p>
            <p class="text-2xl font-mono font-bold tracking-widest text-white">${code}</p>
        </div>
    `;

    const html = `
    <div id="${id}" class="bg-slate-800/90 backdrop-blur-xl border border-white/20 text-white p-4 rounded-2xl shadow-2xl flex items-start space-x-4 max-w-sm transform transition-all duration-500 translate-y-[-20px] opacity-0 animate-in fade-in slide-in-from-top-10">
        <div class="bg-red-500 rounded-full p-2 mt-1 shrink-0">
            <i data-lucide="mail" class="w-5 h-5 text-white"></i>
        </div>
        <div class="flex-1">
            <h4 class="font-bold text-sm text-red-400">New Email Notification</h4>
            <p class="text-xs text-gray-300 mt-0.5">To: ${email}</p>
            <p class="text-xs text-white font-semibold mt-1">Subject: ${subject}</p>
            ${content}
            <p class="text-[10px] text-gray-500 mt-2 italic">*Simulated email for demo purposes*</p>
        </div>
        <button onclick="document.getElementById('${id}').remove()" class="text-gray-400 hover:text-white"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
    `;
    
    container.innerHTML += html;
    refreshIcons();
    
    setTimeout(() => {
        const el = document.getElementById(id);
        if(el) {
            el.classList.remove('translate-y-[-20px]', 'opacity-0');
        }
    }, 100);
}

// --- DOM & View Helpers ---

const appContainer = document.getElementById('app-container');

function refreshIcons() {
    if (window.lucide) window.lucide.createIcons();
}

function updateNavActions() {
    const container = document.getElementById('nav-actions');
    const mobileContainer = document.getElementById('mobile-auth-actions');
    const cartCount = state.cart.length;
    
    if (state.user) {
        container.innerHTML = `
            <div class="hidden md:flex items-center space-x-2 text-red-400 font-medium cursor-default">
                <i data-lucide="shield-check" class="h-5 w-5"></i>
                <span>${state.user.name}</span>
            </div>
             <button onclick="window.app.logout()" class="hidden md:flex items-center space-x-1 cursor-pointer hover:text-white transition text-sm text-slate-400">
                <span>Sign Out</span>
            </button>
            <button onclick="window.app.renderTickets()" class="p-2.5 rounded-full bg-white/5 hover:bg-red-600 transition-colors relative border border-white/10">
                <i data-lucide="ticket" class="h-5 w-5"></i>
                <span class="${cartCount > 0 ? '' : 'hidden'} absolute -top-1 -right-1 h-5 w-5 bg-green-500 text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-slate-900">${cartCount}</span>
            </button>
            <div class="md:hidden cursor-pointer" onclick="window.app.toggleMobileMenu()"><i data-lucide="menu" class="h-6 w-6"></i></div>
        `;
        
        mobileContainer.innerHTML = `
            <div class="p-4 bg-slate-800 rounded-xl mb-4">
                <div class="flex items-center space-x-3 mb-3">
                    <div class="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center text-red-400 font-bold">${state.user.name.charAt(0)}</div>
                    <div>
                        <p class="font-bold text-white">${state.user.name}</p>
                        <p class="text-xs text-slate-400">${state.user.email}</p>
                    </div>
                </div>
                <button onclick="window.app.logout(); window.app.toggleMobileMenu()" class="w-full py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm text-white">Sign Out</button>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="hidden md:flex items-center space-x-1 cursor-pointer hover:text-red-400 transition">
                <span class="text-sm font-medium">Help</span>
            </div>
            <div onclick="window.app.openAuth('login')" class="hidden md:flex items-center space-x-1 cursor-pointer hover:text-red-400 transition">
                <i data-lucide="user" class="h-5 w-5"></i>
                <span class="text-sm font-medium">Sign In</span>
            </div>
            <button onclick="window.app.renderTickets()" class="p-2.5 rounded-full bg-white/5 hover:bg-red-600 transition-colors relative border border-white/10">
                <i data-lucide="ticket" class="h-5 w-5"></i>
                <span class="${cartCount > 0 ? '' : 'hidden'} absolute -top-1 -right-1 h-5 w-5 bg-green-500 text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-slate-900">${cartCount}</span>
            </button>
            <div class="md:hidden cursor-pointer" onclick="window.app.toggleMobileMenu()"><i data-lucide="menu" class="h-6 w-6"></i></div>
        `;

        mobileContainer.innerHTML = `
            <button onclick="window.app.openAuth('login'); window.app.toggleMobileMenu()" class="w-full py-3 bg-red-600 text-white font-bold rounded-xl mb-3 shadow-lg">Sign In</button>
            <button onclick="window.app.openAuth('signup'); window.app.toggleMobileMenu()" class="w-full py-3 bg-slate-700 text-white font-bold rounded-xl">Create Account</button>
        `;
    }
    refreshIcons();
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
    } else {
        menu.classList.add('hidden');
    }
}

// --- Auth System ---

function openAuth(mode = 'login') {
    const modal = document.getElementById('auth-modal');
    const content = document.getElementById('auth-content');
    modal.classList.remove('hidden');
    
    if (mode === 'login') {
        content.innerHTML = `
            <div class="p-8">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold font-holiday text-red-500">Welcome Back</h2>
                    <button onclick="window.app.closeAuth()" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-6 h-6"></i></button>
                </div>
                <form onsubmit="window.app.handleLogin(event)" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-slate-400 mb-1">Email Address</label>
                        <input type="email" name="email" required placeholder="you@example.com" class="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none transition text-white">
                        <p id="login-error" class="text-red-500 text-xs mt-1 hidden"></p>
                    </div>
                    <div>
                        <div class="flex justify-between mb-1">
                            <label class="block text-sm font-medium text-slate-400">Password</label>
                            <button type="button" onclick="window.app.openAuth('forgot')" class="text-sm text-red-400 hover:text-red-300">Forgot Password?</button>
                        </div>
                        <input type="password" name="password" required placeholder="••••••••" class="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none transition text-white">
                    </div>
                    <button type="submit" class="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg shadow-lg transition transform active:scale-95">Sign In</button>
                </form>
                <div class="mt-6 text-center text-sm text-slate-400">
                    Don't have an account? <button onclick="window.app.openAuth('signup')" class="text-blue-400 hover:underline">Sign Up</button>
                </div>
            </div>
        `;
    } else if (mode === 'signup') {
         content.innerHTML = `
             <div class="p-8">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold font-holiday text-green-500">Create Account</h2>
                    <button onclick="window.app.closeAuth()" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-6 h-6"></i></button>
                </div>
                <form onsubmit="window.app.handleSignup(event)" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-slate-400 mb-1">Full Name</label>
                        <input type="text" name="name" required placeholder="Santa Claus" class="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none transition text-white">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-slate-400 mb-1">Email Address</label>
                        <input type="email" name="email" required placeholder="you@example.com" class="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none transition text-white">
                        <p id="signup-error" class="text-red-500 text-xs mt-1 hidden"></p>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-slate-400 mb-1">Password</label>
                        <input type="password" name="password" required placeholder="••••••••" class="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none transition text-white">
                    </div>
                    <button type="submit" class="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg shadow-lg transition transform active:scale-95">Create Account</button>
                </form>
                <div class="mt-6 text-center text-sm text-slate-400">
                    Already have an account? <button onclick="window.app.openAuth('login')" class="text-blue-400 hover:underline">Sign In</button>
                </div>
            </div>
        `;
    } else if (mode === 'forgot') {
        content.innerHTML = `
            <div class="p-8">
                <div class="flex justify-between items-center mb-6">
                    <div class="flex items-center space-x-3">
                        <div class="bg-red-500/20 p-2 rounded-full">
                            <i data-lucide="key-round" class="w-6 h-6 text-red-500"></i>
                        </div>
                        <h2 class="text-2xl font-bold font-holiday text-white">Account Recovery</h2>
                    </div>
                    <button onclick="window.app.closeAuth()" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-6 h-6"></i></button>
                </div>
                <p class="text-slate-400 text-sm mb-6">Enter your email address and we will send you a verification code to reset your password.</p>
                <form onsubmit="window.app.handleForgotRequest(event)" class="space-y-6">
                    <div>
                        <label class="block text-sm font-medium text-slate-400 mb-1">Email Address</label>
                        <input type="email" name="email" required placeholder="you@example.com" class="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none transition text-white">
                    </div>
                    <button type="submit" class="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg shadow-lg transition transform active:scale-95">Send Recovery Code</button>
                </form>
                <div class="mt-6 text-center text-sm text-slate-400">
                    <button onclick="window.app.openAuth('login')" class="text-slate-300 hover:text-white flex items-center justify-center mx-auto"><i data-lucide="arrow-left" class="w-4 h-4 mr-2"></i> Back to Login</button>
                </div>
            </div>
        `;
    } else if (mode === 'recovery') {
         content.innerHTML = `
            <div class="p-8">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold font-holiday text-white">Reset Password</h2>
                    <button onclick="window.app.closeAuth()" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-6 h-6"></i></button>
                </div>
                <div class="bg-blue-900/20 border border-blue-500/20 rounded-lg p-3 mb-6 flex items-start space-x-3">
                    <i data-lucide="mail-check" class="w-5 h-5 text-blue-400 mt-0.5"></i>
                    <div>
                        <p class="text-sm text-blue-200">Code sent to <span class="font-bold text-white">${state.recoveryEmail}</span></p>
                    </div>
                </div>
                <form onsubmit="window.app.handleRecoveryReset(event)" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-slate-400 mb-1">Verification Code</label>
                        <input type="text" name="code" required placeholder="Enter 6-digit code" maxlength="6" class="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none transition text-white font-mono text-center tracking-widest text-xl">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-slate-400 mb-1">New Password</label>
                        <input type="password" name="password" required placeholder="New secure password" class="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none transition text-white">
                    </div>
                    <button type="submit" class="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg shadow-lg transition transform active:scale-95">Reset Password</button>
                </form>
            </div>
        `;
    }
    refreshIcons();
}

function closeAuth() {
    document.getElementById('auth-modal').classList.add('hidden');
}

function handleLogin(e) {
    e.preventDefault();
    const email = e.target.email.value;
    const errorMsg = document.getElementById('login-error');
    
    // Updated Relaxed Email Check (Standard Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorMsg.innerText = "Error: Please enter a valid email address.";
        errorMsg.classList.remove('hidden');
        return;
    }

    state.user = { name: email.split('@')[0], email: email };
    closeAuth();
    updateNavActions();
    if (state.view === 'details') updateOrderSummary();
    showToast(`Welcome back, ${state.user.name}!`);
}

function handleSignup(e) {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const errorMsg = document.getElementById('signup-error');

    // Updated Relaxed Email Check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorMsg.innerText = "Error: Please enter a valid email address.";
        errorMsg.classList.remove('hidden');
        return;
    }

    state.user = { name, email };
    closeAuth();
    updateNavActions();
    if (state.view === 'details') updateOrderSummary();
    showToast(`Account created! Welcome, ${state.user.name}.`);
}

function handleForgotRequest(e) {
    e.preventDefault();
    const email = e.target.email.value;
    
    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Simulate sending code
    const btn = e.target.querySelector('button');
    btn.innerHTML = `<div class="flex items-center justify-center"><div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div> Sending...</div>`;
    btn.disabled = true;

    state.recoveryEmail = email;
    state.recoveryCode = Math.floor(100000 + Math.random() * 900000);

    setTimeout(() => {
        showEmailSimulationToast(state.recoveryCode, email, "Password Reset Code");
        openAuth('recovery');
    }, 1500);
}

function handleRecoveryReset(e) {
    e.preventDefault();
    const code = e.target.code.value;
    const password = e.target.password.value;

    if (parseInt(code) !== state.recoveryCode) {
        alert("Invalid verification code. Please check your simulated email notification.");
        return;
    }

    if (password.length < 4) {
        alert("Password is too short.");
        return;
    }

    const btn = e.target.querySelector('button');
    btn.innerHTML = 'Resetting...';
    btn.disabled = true;

    setTimeout(() => {
        showToast("Password reset successfully! Please sign in.");
        state.recoveryCode = null;
        state.recoveryEmail = null;
        openAuth('login');
    }, 1500);
}

function logout() {
    state.user = null;
    state.cart = [];
    state.view = 'home';
    renderHome();
    updateNavActions();
    showToast("Signed out successfully.");
}

// --- Chat System ---

function toggleChat() {
    const chatWindow = document.getElementById('chat-window');
    state.chatOpen = !state.chatOpen;
    if (state.chatOpen) {
        chatWindow.classList.remove('hidden');
        document.getElementById('chat-input').focus();
    } else {
        chatWindow.classList.add('hidden');
    }
}

async function handleChatSubmit(e) {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    const history = document.getElementById('chat-messages');
    history.innerHTML += `
        <div class="flex items-start justify-end">
            <div class="bg-blue-600 text-sm text-white p-3 rounded-2xl rounded-tr-none max-w-[85%]">
                ${msg}
            </div>
            <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center ml-2 flex-shrink-0">
                <i data-lucide="user" class="w-3 h-3 text-white"></i>
            </div>
        </div>
    `;
    input.value = '';
    history.scrollTop = history.scrollHeight;

    const loadingId = 'chat-loading-' + Date.now();
    history.innerHTML += `
        <div id="${loadingId}" class="flex items-start">
            <div class="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                <i data-lucide="bot" class="w-3 h-3 text-gray-400"></i>
            </div>
            <div class="bg-slate-800 text-sm text-gray-200 p-3 rounded-2xl rounded-tl-none">
                <span class="animate-pulse">...</span>
            </div>
        </div>
    `;
    history.scrollTop = history.scrollHeight;
    refreshIcons();

    const response = await getAIChatResponse(msg);
    document.getElementById(loadingId).remove();

    history.innerHTML += `
        <div class="flex items-start">
            <div class="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                <i data-lucide="bot" class="w-3 h-3 text-gray-400"></i>
            </div>
            <div class="bg-slate-800 text-sm text-gray-200 p-3 rounded-2xl rounded-tl-none max-w-[85%]">
                ${response}
            </div>
        </div>
    `;
    history.scrollTop = history.scrollHeight;
    refreshIcons();
}

// --- Snow Effect ---
function createSnowflakes() {
    const container = document.getElementById('snow-container');
    if(!container) return;
    container.innerHTML = ''; 
    for(let i=0; i<30; i++) {
        const flake = document.createElement('div');
        flake.innerHTML = '❄';
        flake.className = 'snowflake';
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.animationDuration = Math.random() * 3 + 5 + 's';
        flake.style.opacity = Math.random() * 0.5 + 0.3;
        flake.style.fontSize = Math.random() * 10 + 10 + 'px';
        container.appendChild(flake);
        flake.addEventListener('animationend', () => {
            flake.style.top = '-10px';
            flake.style.left = Math.random() * 100 + 'vw';
            void flake.offsetWidth;
            flake.style.animation = 'none';
            setTimeout(() => { flake.style.animation = `fall ${Math.random() * 3 + 5}s linear forwards`; }, 10);
        });
    }
}

// --- Checkout Verification Flow ---

function triggerVerification() {
    // 1. PAYMENT VALIDATION LOGIC
    if (state.paymentMethod === 'card') {
        const num = document.getElementById('card-number').value;
        const exp = document.getElementById('card-expiry').value;
        const cvc = document.getElementById('card-cvc').value;

        if (!num || !exp || !cvc) {
            showToast("Please fill in all credit card details.", "error");
            return;
        }
        if (num.length < 12) {
             showToast("Please enter a valid card number.", "error");
             return;
        }
    }

    const btn = document.querySelector('button[onclick="window.app.triggerVerification()"]');
    if(btn) {
        btn.innerHTML = `<div class="flex items-center justify-center"><div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div> Sending...</div>`;
        btn.disabled = true;
    }

    // Generate Code
    const code = Math.floor(100000 + Math.random() * 900000);
    state.verificationCode = code;

    setTimeout(() => {
        // Prepare Modal
        const modal = document.getElementById('verify-modal');
        const modalContentContainer = modal.querySelector('div.bg-slate-900'); 
        
        modalContentContainer.innerHTML = `
            <div class="flex justify-center mb-6">
                <div class="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <i data-lucide="shield-check" class="w-8 h-8 text-blue-500"></i>
                </div>
            </div>
            <h3 class="text-2xl font-bold text-white mb-2">Verify Your Identity</h3>
            <p class="text-slate-400 mb-6 text-sm">For your security, we've sent a 6-digit code to <span id="verify-email-display" class="text-white font-bold">${state.user.email}</span>.</p>
            
            <div class="mb-6">
                <input type="text" id="verify-code-input" placeholder="Enter 6-digit code" maxlength="6" class="w-full bg-slate-800 border-2 border-slate-700 rounded-xl px-4 py-4 text-center text-2xl tracking-widest text-white focus:border-blue-500 focus:outline-none transition font-mono uppercase" />
            </div>
            
            <button onclick="window.app.submitVerification()" class="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition shadow-lg mb-4">
                Verify & Purchase
            </button>
            <div class="flex justify-between items-center px-2">
                <button onclick="window.app.closeVerify()" class="text-slate-500 hover:text-white text-sm">Cancel</button>
                <button onclick="window.app.resendVerification()" class="text-blue-400 hover:text-blue-300 text-sm font-medium">Resend Code</button>
            </div>
        `;
        refreshIcons();

        modal.classList.remove('hidden');
        document.getElementById('verify-code-input').value = '';
        document.getElementById('verify-code-input').focus();
        
        showEmailSimulationToast(code, state.user.email);
    }, 1500);
}

function handlePayPalCheckout() {
    const btn = document.getElementById('paypal-btn');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = `<div class="flex items-center justify-center"><div class="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-900 mr-2"></div> Connecting...</div>`;
    btn.disabled = true;

    // Simulate PayPal Pop-up/Login Process
    setTimeout(() => {
        btn.innerHTML = `<span class="italic font-extrabold flex items-center"><i data-lucide="check" class="w-5 h-5 mr-2"></i> Authorized</span>`;
        btn.classList.remove('bg-[#FFC439]');
        btn.classList.add('bg-green-500', 'text-white');
        
        setTimeout(() => {
             triggerVerification(); // Proceed to verification after auth
        }, 800);
    }, 2000);
}

function resendVerification() {
    const code = Math.floor(100000 + Math.random() * 900000);
    state.verificationCode = code;
    showEmailSimulationToast(code, state.user.email);
}

function closeVerify() {
    document.getElementById('verify-modal').classList.add('hidden');
    if (state.view === 'checkout') renderCheckout(); 
}

function submitVerification() {
    const code = document.getElementById('verify-code-input').value;
    
    if (parseInt(code) !== state.verificationCode) {
        alert(`Incorrect code. Please use the code shown in the notification: ${state.verificationCode}`);
        return;
    }

    const btn = document.querySelector('button[onclick="window.app.submitVerification()"]');
    btn.innerHTML = 'Verifying...';
    btn.disabled = true;

    // --- PAYMENT PROCESSING SIMULATION ---
    const modalContent = document.querySelector('#verify-modal > div > div');
    
    setTimeout(() => {
        // 1. Show Processing
        modalContent.innerHTML = `
            <div class="flex flex-col items-center py-10 animate-in fade-in duration-300">
                <div class="relative mb-6">
                    <div class="animate-spin rounded-full h-20 w-20 border-4 border-slate-700 border-t-blue-500"></div>
                    <div class="absolute inset-0 flex items-center justify-center">
                        <i data-lucide="lock" class="w-6 h-6 text-slate-500"></i>
                    </div>
                </div>
                <h3 class="text-xl font-bold text-white animate-pulse">Processing Payment...</h3>
                <p class="text-slate-400 text-sm mt-2">Securely communicating with bank</p>
            </div>
        `;
        refreshIcons();

        setTimeout(() => {
            // 2. Show Success
            modalContent.innerHTML = `
                <div class="flex flex-col items-center py-10 animate-in zoom-in duration-500">
                    <div class="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.6)]">
                        <i data-lucide="check" class="w-12 h-12 text-white stroke-[3]"></i>
                    </div>
                    <h3 class="text-3xl font-bold text-white mb-2">Payment Successful!</h3>
                    <p class="text-slate-300 text-sm">Receipt sent to ${state.user.email}</p>
                    <p class="text-green-400 text-sm font-bold mt-4">Generating Tickets...</p>
                </div>
            `;
            refreshIcons();
            
            // 3. COMPANY EMAIL NOTIFICATION LOGIC
            // Generate detailed report
            const subtotal = state.selectedSeats.reduce((acc, s) => acc + s.price, 0);
            const total = (subtotal * 1.15 + 2.95).toFixed(2);
            const seatList = state.selectedSeats.map(s => `${s.section} Row ${s.row}-${s.number}`).join(', ');
            
            const companyReport = `
                Customer: ${state.user.name} (${state.user.email})
                Event: ${state.selectedEvent.title}
                Seats: ${seatList}
                Total Paid: $${total}
                Date: ${new Date().toLocaleString()}
                Status: PAID
            `;
            
            // Simulate sending to company
            setTimeout(() => {
                showEmailSimulationToast(
                    "Order #88219", 
                    COMPANY_EMAIL, 
                    `New Order Alert: ${state.selectedEvent.title}`,
                    companyReport.replace(/\n/g, '<br>')
                );
            }, 1000);

            // 4. Finalize and Redirect
            setTimeout(() => {
                closeVerify();
                state.cart.push({ event: state.selectedEvent, seats: state.selectedSeats });
                showToast(`Order Confirmed!`);
                renderTickets();
            }, 3000);
            
        }, 2000); 
        
    }, 800); 
}

// --- Renderers ---

function renderHome() {
    state.view = 'home';
    state.selectedEvent = null;
    state.selectedSeats = [];
    clearInterval(state.timerInterval);
    document.getElementById('main-footer').style.display = 'block';
    updateNavActions();

    const filteredEvents = EVENTS.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                              event.artist.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                              event.location.toLowerCase().includes(state.searchQuery.toLowerCase());
        const matchesCategory = state.selectedCategory === 'All' || event.category === state.selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const categoryButtons = ['All', 'Concert', 'Sports', 'Theater', 'Nightlife'].map(cat => `
        <button onclick="window.app.setCategory('${cat}')" class="flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-300 ${state.selectedCategory === cat ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)] scale-105' : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'}">
            <span>${cat}</span>
        </button>
    `).join('');

    const eventsHtml = filteredEvents.length === 0 ? `<div class="col-span-full text-center py-20 text-slate-500"><p class="text-xl">No events found.</p><button onclick="window.app.clearFilters()" class="mt-4 text-red-400 hover:underline">Clear filters</button></div>` : 
    filteredEvents.map((event, index) => `
        <div onclick="window.app.renderDetails('${event.id}')" class="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-red-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(220,38,38,0.15)] hover:-translate-y-1 cursor-pointer fade-in-up" style="animation-delay: ${Math.min(index * 0.05, 1)}s">
            <div class="relative h-56 overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 opacity-80"></div>
                <img src="${event.image}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy" />
                <div class="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/10 flex items-center"><i data-lucide="calendar" class="w-3 h-3 mr-1.5 text-red-400"></i>${new Date(event.date).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}</div>
                 <div class="absolute top-4 right-4 z-20 bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded border border-white/10 flex items-center"><i data-lucide="shield-check" class="w-3 h-3 mr-1"></i>VERIFIED</div>
            </div>
            <div class="p-6 relative z-20">
                <span class="text-xs font-bold text-red-500 uppercase tracking-wider">${event.category}</span>
                <h3 class="font-bold text-xl text-white mb-1 leading-tight group-hover:text-red-400 transition-colors line-clamp-1">${event.title}</h3>
                <p class="text-slate-400 text-sm mb-4 font-medium line-clamp-1">${event.artist}</p>
                <div class="flex items-center text-slate-500 text-xs mb-6"><i data-lucide="map-pin" class="w-3 h-3 mr-1"></i>${event.venue}, ${event.location.split(',')[0]}</div>
                <div class="flex items-center justify-between pt-4 border-t border-slate-700/50">
                    <div><span class="text-xs text-slate-500 block">From</span><span class="text-white font-bold text-lg">$${event.priceRange.min}</span></div>
                    <button class="bg-white/5 hover:bg-white/10 text-white border border-white/10 p-2 rounded-full transition group-hover:bg-red-600 group-hover:border-red-600"><i data-lucide="arrow-right" class="w-5 h-5"></i></button>
                </div>
            </div>
        </div>
    `).join('');

    appContainer.innerHTML = `
        <div class="relative overflow-hidden min-h-[500px] flex items-center">
            <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=2000')] bg-cover bg-center z-0 opacity-40"></div>
            <div class="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/50 to-slate-950 z-0"></div>
            <div class="relative z-10 max-w-7xl mx-auto px-4 text-center pt-10">
                <div class="inline-flex items-center bg-blue-600/20 backdrop-blur-md px-4 py-2 rounded-full border border-blue-500/30 text-sm text-blue-200 mb-6 border-l-4 border-l-blue-500">
                    <i data-lucide="shield-check" class="w-4 h-4 mr-2"></i>
                    <span>Official Verified Ticket Source</span>
                </div>
                <h1 class="text-6xl md:text-8xl font-holiday font-bold mb-6 text-white drop-shadow-[0_0_15px_rgba(255,0,0,0.5)]">Merry <span class="text-red-500">Christmas</span></h1>
                <p class="text-lg md:text-2xl text-slate-200 max-w-2xl mx-auto mb-10 leading-relaxed">Secure seats for the season's most in-demand verified events.</p>
                 <button onclick="document.getElementById('events-section').scrollIntoView({behavior: 'smooth'})" class="bg-gradient-to-r from-red-600 to-red-500 text-white font-bold py-4 px-10 rounded-full shadow-[0_0_30px_rgba(220,38,38,0.6)] transition transform hover:scale-105">Find Verified Tickets</button>
            </div>
        </div>
        <div id="events-section" class="relative z-20 -mt-10 max-w-7xl mx-auto px-4"><div class="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl overflow-x-auto no-scrollbar"><div class="flex md:justify-center space-x-4 min-w-max">${categoryButtons}</div></div></div>
        <div class="max-w-7xl mx-auto px-4 py-16"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">${eventsHtml}</div></div>
    `;
    refreshIcons();
    createSnowflakes();
}

async function renderDetails(eventId) {
    state.view = 'details';
    const event = EVENTS.find(e => e.id === eventId);
    state.selectedEvent = event;
    state.selectedSeats = [];
    document.getElementById('main-footer').style.display = 'block';
    updateNavActions();

    appContainer.innerHTML = `<div class="flex items-center justify-center h-screen bg-slate-950"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mb-4"></div></div>`;
    const aiInsight = await getAIEventInsights(event);

    appContainer.innerHTML = `
        <div class="relative h-72 md:h-[400px] w-full group">
            <div class="absolute inset-0 bg-gradient-to-b from-slate-900/20 via-slate-900/60 to-slate-950 z-10"></div>
            <img src="${event.image}" class="w-full h-full object-cover" />
            <button onclick="window.app.renderHome()" class="absolute top-6 left-6 z-20 p-2.5 bg-black/40 text-white rounded-full hover:bg-white hover:text-black backdrop-blur-md border border-white/10"><i data-lucide="arrow-left" class="w-6 h-6"></i></button>
            <div class="absolute bottom-0 left-0 p-8 z-20 w-full max-w-7xl mx-auto">
                 <div class="inline-flex items-center space-x-2 bg-red-600/90 backdrop-blur px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider mb-4 shadow-lg text-white"><span>${event.category}</span></div>
                <h1 class="text-4xl md:text-6xl font-black mb-2 tracking-tight text-white drop-shadow-lg">${event.title}</h1>
                <div class="flex items-center text-slate-300 mt-2"><i data-lucide="shield-check" class="w-5 h-5 text-blue-500 mr-2"></i> Verified Event • ${event.venue}</div>
            </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 py-8 md:grid md:grid-cols-3 md:gap-12 relative z-20">
            <div class="md:col-span-2 space-y-8">
                <div class="bg-gradient-to-r from-red-900/30 to-slate-900 p-6 rounded-2xl border border-red-500/30 relative overflow-hidden">
                    <div class="flex items-center mb-3 relative z-10"><div class="bg-gradient-to-r from-amber-400 to-orange-500 text-black text-[10px] px-2 py-1 rounded mr-2 font-bold tracking-widest">AI SUMMARY</div></div>
                    <p class="text-gray-200 italic text-lg leading-relaxed relative z-10 font-light">"${aiInsight}"</p>
                 </div>
                  <div class="bg-[#1e293b] rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
                    <div class="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
                        <div><h2 class="font-bold text-xl text-white">Select Seats</h2><p class="text-sm text-gray-400">Real-time availability</p></div>
                        <div class="flex space-x-2 text-xs text-gray-400"><div class="flex items-center"><div class="w-3 h-3 bg-green-500 rounded-full mr-2"></div>Selected</div><div class="flex items-center"><div class="w-3 h-3 bg-blue-600 rounded-full mr-2"></div>Available</div></div>
                    </div>
                    <div class="h-[400px] bg-slate-900 overflow-auto p-4 flex justify-center relative" id="seat-map-grid"><div id="grid-inner" class="mt-8"></div></div>
                  </div>
            </div>
            <div class="md:col-span-1 mt-6 md:mt-0">
                <div class="sticky top-24 bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden ring-1 ring-white/5">
                    <div class="p-6 border-b border-slate-800 bg-slate-800/50"><h3 class="font-bold text-xl text-white">Order Summary</h3></div>
                    <div class="p-6 space-y-6" id="order-summary-content"><div class="text-center py-10 text-gray-600"><p>Select seats to proceed</p></div></div>
                </div>
            </div>
        </div>
    `;
    renderSeatMap(event.priceRange.min);
    updateOrderSummary();
    refreshIcons();
}

function renderSeatMap(basePrice) {
    const gridInner = document.getElementById('grid-inner');
    gridInner.innerHTML = '';
    const gridDiv = document.createElement('div');
    gridDiv.className = 'grid grid-cols-12 gap-2 min-w-[600px]';
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    rows.forEach((row, rIndex) => {
        for(let i=1; i<=12; i++) {
            const seatId = `${row}${i}`;
            const isSold = Math.random() < 0.3;
            const price = rIndex < 3 ? Math.floor(basePrice * 1.5) : basePrice;
            const section = rIndex < 3 ? 'Premium' : 'Standard';
            const btn = document.createElement('button');
            btn.className = `w-8 h-8 rounded-t-lg transition-transform focus:outline-none seat-btn text-[8px] flex items-center justify-center font-bold text-white/50`;
            btn.innerText = row + i;
            if (isSold) {
                btn.classList.add('bg-slate-700', 'cursor-not-allowed', 'opacity-30');
                btn.disabled = true;
            } else {
                btn.classList.add('bg-blue-600', 'cursor-pointer', 'hover:scale-125', 'hover:bg-blue-500');
                btn.onclick = () => toggleSeat({id: seatId, row, number: i, price, section});
            }
            if (state.selectedSeats.find(s => s.id === seatId)) {
                btn.classList.remove('bg-blue-600');
                btn.classList.add('bg-green-500', 'shadow-[0_0_10px_#22c55e]');
            }
            gridDiv.appendChild(btn);
        }
    });
    gridInner.appendChild(gridDiv);
}

function toggleSeat(seat) {
    const exists = state.selectedSeats.find(s => s.id === seat.id);
    if (exists) {
        state.selectedSeats = state.selectedSeats.filter(s => s.id !== seat.id);
    } else {
        if (state.selectedSeats.length >= 6) { alert("Max 6 tickets per order"); return; }
        state.selectedSeats.push(seat);
    }
    renderSeatMap(state.selectedEvent.priceRange.min);
    updateOrderSummary();
}

function updateOrderSummary() {
    const container = document.getElementById('order-summary-content');
    if (state.selectedSeats.length === 0) {
        container.innerHTML = `<div class="text-center py-10 text-gray-600"><p>Select seats to proceed</p></div>`;
        return;
    }
    const total = state.selectedSeats.reduce((acc, s) => acc + s.price, 0);
    
    let btnHtml = '';
    if (state.user) {
        btnHtml = `<button onclick="window.app.renderCheckout()" class="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 transition-all shadow-lg hover:shadow-red-600/25 hover:-translate-y-0.5">Proceed to Checkout</button>`;
    } else {
        btnHtml = `<button onclick="window.app.openAuth('login')" class="w-full py-4 rounded-xl font-bold text-white bg-slate-700 hover:bg-slate-600 transition-all shadow-lg flex items-center justify-center"><i data-lucide="lock" class="w-4 h-4 mr-2"></i> Login to Continue</button>`;
    }

    const html = `
        <div class="space-y-4">
            ${state.selectedSeats.map(s => `
                <div class="flex justify-between items-center text-sm pb-4 border-b border-slate-800">
                    <div><span class="font-bold block text-white text-base">${s.section} • Row ${s.row}</span><span class="text-gray-400">Seat ${s.number}</span></div>
                    <span class="font-bold text-red-400">$${s.price}</span>
                </div>
            `).join('')}
             <div class="flex justify-between items-center pt-4 border-t border-slate-800">
                <span class="text-gray-400">Total</span>
                <span class="text-2xl font-bold text-white">$${total}</span>
            </div>
            ${btnHtml}
        </div>
    `;
    container.innerHTML = html;
    refreshIcons();
}

function renderCheckout() {
    state.view = 'checkout';
    document.getElementById('main-footer').style.display = 'block';
    
    let timeLeft = 600;
    state.timerInterval = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
            clearInterval(state.timerInterval);
            alert("Time expired!");
            renderDetails(state.selectedEvent.id);
        }
        const m = Math.floor(timeLeft / 60);
        const s = timeLeft % 60;
        const el = document.getElementById('checkout-timer');
        if(el) el.innerText = `${m}:${s < 10 ? '0' : ''}${s}`;
    }, 1000);

    const subtotal = state.selectedSeats.reduce((acc, s) => acc + s.price, 0);
    const fees = subtotal * 0.15;
    const total = subtotal + fees + 2.95;

    appContainer.innerHTML = `
        <div class="min-h-screen bg-gray-50 pt-6 pb-20 px-4 text-gray-900">
             <div class="max-w-6xl mx-auto mb-8">
                <button onclick="window.app.renderDetails('${state.selectedEvent.id}')" class="text-gray-500 hover:text-gray-900 flex items-center text-sm font-medium"><i data-lucide="arrow-left" class="w-4 h-4 mr-1"></i> Back to Event</button>
            </div>
            <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                <div class="md:col-span-2 space-y-6">
                     <div class="flex justify-between items-end mb-2">
                        <h1 class="text-3xl font-extrabold text-gray-900">Secure Checkout</h1>
                        <div class="flex items-center text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-100"><i data-lucide="timer" class="w-4 h-4 mr-2"></i><span class="font-mono font-bold" id="checkout-timer">10:00</span></div>
                    </div>

                     <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                        <h2 class="font-bold text-lg mb-4 text-gray-900">Payment Method</h2>
                        <div class="flex space-x-4 mb-6">
                            <button onclick="window.app.setPaymentMethod('card')" id="pm-card" class="flex-1 py-3 px-4 rounded-xl border-2 ${state.paymentMethod === 'card' ? 'border-red-500 bg-red-50 text-red-700' : 'border-gray-200 hover:border-gray-300'} font-bold flex items-center justify-center transition-all">
                                <i data-lucide="credit-card" class="w-5 h-5 mr-2"></i> Card
                            </button>
                            <button onclick="window.app.setPaymentMethod('paypal')" id="pm-paypal" class="flex-1 py-3 px-4 rounded-xl border-2 ${state.paymentMethod === 'paypal' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300'} font-bold flex items-center justify-center transition-all">
                                <span class="font-bold italic">PayPal</span>
                            </button>
                        </div>
                        
                        <div id="card-form" class="${state.paymentMethod === 'card' ? 'block' : 'hidden'} space-y-5 animate-in fade-in">
                             <div>
                                <label class="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Card Number</label>
                                <input type="text" id="card-number" placeholder="0000 0000 0000 0000" class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 outline-none text-gray-700" />
                            </div>
                            <div class="grid grid-cols-2 gap-6">
                                <div>
                                    <label class="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Expiration</label>
                                    <input type="text" id="card-expiry" placeholder="MM/YY" class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 outline-none text-gray-700" />
                                </div>
                                <div>
                                    <label class="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">CVV</label>
                                    <input type="password" id="card-cvc" placeholder="123" class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 outline-none text-gray-700" />
                                </div>
                            </div>
                        </div>

                        <div id="paypal-view" class="${state.paymentMethod === 'paypal' ? 'block' : 'hidden'} text-center py-6 animate-in fade-in">
                            <p class="text-gray-500 mb-4">You will be redirected to PayPal to complete your purchase safely.</p>
                            <button id="paypal-btn" onclick="window.app.handlePayPalCheckout()" class="bg-[#FFC439] text-blue-900 font-bold py-3 px-8 rounded-full hover:brightness-105 transition shadow-sm w-full max-w-sm mx-auto flex items-center justify-center">
                                Pay with <span class="italic font-extrabold ml-1">PayPal</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div class="md:col-span-1">
                    <div class="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 sticky top-24">
                        <div class="mb-6 flex space-x-4">
                            <img src="${state.selectedEvent.image}" class="w-20 h-20 rounded-lg object-cover shadow-md" />
                            <div><h3 class="font-bold text-gray-900 leading-tight">${state.selectedEvent.title}</h3><p class="text-sm text-gray-500 mt-1">${new Date(state.selectedEvent.date).toLocaleDateString()}</p></div>
                        </div>
                        <div class="space-y-3 mb-6 text-sm text-gray-600">
                             <div class="flex justify-between"><span>Tickets (${state.selectedSeats.length})</span><span class="font-medium text-gray-900">$${subtotal.toFixed(2)}</span></div>
                             <div class="flex justify-between"><span>Service Fees</span><span class="font-medium text-gray-900">$${fees.toFixed(2)}</span></div>
                             <div class="flex justify-between"><span>Processing</span><span class="font-medium text-gray-900">$2.95</span></div>
                        </div>
                        <div class="border-t border-gray-100 pt-4 mb-6"><div class="flex justify-between items-center font-black text-2xl text-gray-900"><span>Total</span><span>$${total.toFixed(2)}</span></div></div>
                         <button onclick="window.app.triggerVerification()" class="${state.paymentMethod === 'paypal' ? 'hidden' : 'block'} w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl shadow-lg transition transform active:scale-95">Place Order</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    refreshIcons();
}

function setPaymentMethod(method) {
    state.paymentMethod = method;
    renderCheckout();
}

function renderTickets() {
    state.view = 'tickets';
    document.getElementById('main-footer').style.display = 'none';
    updateNavActions();

    if (state.cart.length === 0) {
        appContainer.innerHTML = `<div class="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white p-4"><div class="bg-white/5 p-8 rounded-full mb-6"><i data-lucide="ticket" class="w-16 h-16 text-slate-500"></i></div><h2 class="text-3xl font-bold font-holiday text-red-400 mb-2">No tickets yet</h2><button onclick="window.app.renderHome()" class="px-8 py-3 bg-red-600 hover:bg-red-500 text-white rounded-full font-bold transition">Find Events</button></div>`;
        refreshIcons();
        return;
    }

    const ticketsHtml = state.cart.map(order => {
        return order.seats.map(seat => `
            <div class="bg-white rounded-3xl overflow-hidden shadow-2xl transform transition hover:scale-[1.01] mb-6 max-w-md w-full mx-auto">
                <div class="bg-gradient-to-r from-red-600 to-red-500 p-6 text-white text-center relative overflow-hidden">
                    <div class="relative z-10"><p class="text-sm font-medium opacity-90 uppercase tracking-widest flex justify-center items-center"><i data-lucide="shield-check" class="w-3 h-3 mr-2"></i> ${order.event.category} Verified</p><h2 class="text-2xl font-extrabold mt-1">${order.event.artist}</h2></div>
                    <div class="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
                </div>
                <div class="p-6 text-gray-900">
                    <h3 class="text-xl font-bold leading-tight mb-4 text-center">${order.event.title}</h3>
                    <div class="grid grid-cols-2 gap-4 mb-6 bg-gray-50 p-4 rounded-xl border border-gray-100"><div class="text-center"><p class="text-xs text-gray-500 font-bold uppercase">Date</p><p class="font-bold">${new Date(order.event.date).toLocaleDateString()}</p></div><div class="text-center"><p class="text-xs text-gray-500 font-bold uppercase">Time</p><p class="font-bold">${new Date(order.event.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p></div></div>
                    <div class="flex justify-between bg-slate-900 text-white p-4 rounded-xl mb-6"><div class="text-center flex-1 border-r border-gray-700"><p class="text-xs text-gray-400 uppercase">Sec</p><p class="font-bold text-lg">${seat.section}</p></div><div class="text-center flex-1 border-r border-gray-700"><p class="text-xs text-gray-400 uppercase">Row</p><p class="font-bold text-lg">${seat.row}</p></div><div class="text-center flex-1"><p class="text-xs text-gray-400 uppercase">Seat</p><p class="font-bold text-lg">${seat.number}</p></div></div>
                    <div class="flex flex-col items-center justify-center space-y-4"><div class="w-48 h-48 bg-gray-100 rounded-lg relative overflow-hidden flex items-center justify-center group shadow-inner"><div class="grid grid-cols-4 gap-2 opacity-80">${Array(16).fill(0).map(() => `<div class="w-8 h-8 ${Math.random() > 0.5 ? 'bg-black' : 'bg-transparent'}"></div>`).join('')}</div><div class="absolute top-0 left-0 w-full h-1 bg-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.5)] animate-scan"></div></div><p class="text-xs text-gray-400">Scan at gate • ID Required</p></div>
                </div>
            </div>
        `).join('');
    }).join('');

    appContainer.innerHTML = `<div class="min-h-screen bg-slate-950 py-6 px-4 flex flex-col items-center"><div class="w-full max-w-md mb-6 flex justify-between items-center"><button onclick="window.app.renderHome()" class="text-white flex items-center hover:text-red-400 transition"><i data-lucide="arrow-left" class="w-4 h-4 mr-2"></i> Events</button><h1 class="text-white text-xl font-bold font-holiday">My Verified Tickets</h1><div class="w-8"></div></div><div class="w-full max-w-md">${ticketsHtml}</div></div>`;
    refreshIcons();
}

function handleSearch(query) { state.searchQuery = query; if(state.view === 'home') renderHome(); }
function setCategory(cat) { state.selectedCategory = cat; renderHome(); }
function clearFilters() { state.searchQuery = ''; state.selectedCategory = 'All'; document.getElementById('global-search').value = ''; renderHome(); }

window.app = {
    renderHome, renderDetails, renderCheckout, renderTickets, handleSearch, setCategory, clearFilters, setPaymentMethod,
    openAuth, closeAuth, handleLogin, handleSignup, logout, toggleChat, handleChatSubmit,
    toggleMobileMenu, triggerVerification, closeVerify, submitVerification, resendVerification,
    handleForgotRequest, handleRecoveryReset, handlePayPalCheckout
};

// Initial Render
renderHome();
createSnowflakes();
