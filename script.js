// ===================================
// INES CHATBOT - VANILLA JAVASCRIPT
// ===================================

// Translations
const translations = {
    en: {
        'chatbot-title': 'Ines Assistant',
        'online': 'Online',
        'welcome-title': 'Welcome to Ines University!',
        'welcome-text': "I'm your virtual assistant. How can I help you today?",
        'sample-user-1': 'What programs does Ines offer?',
        'sample-bot-1': 'Ines University offers a wide range of programs including Computer Science, Engineering, Business Administration, and more. We have both undergraduate and graduate programs. Would you like specific information about any particular field?',
        'sample-user-2': 'How can I apply for admission?',
        'sample-bot-2': "The admission process is simple! You can apply online through our website at admissions.ines.ac.rw. You'll need to submit your academic transcripts, a copy of your ID, and complete the application form. The application deadline for the next semester is December 15th. Would you like me to guide you through the process?",
        'sample-user-3': 'What are the tuition fees?',
        'sample-bot-3': 'Tuition fees vary by program. For undergraduate programs, fees range from 1,200,000 to 1,800,000 RWF per year. Graduate programs range from 2,000,000 to 3,000,000 RWF per year. We also offer scholarships and financial aid for qualified students. Would you like more details about financial assistance?',
        'quick-programs': 'Programs',
        'quick-admission': 'Admission',
        'quick-campus': 'Campus Life',
        'quick-contact': 'Contact',
        'input-placeholder': 'Type your message here...'
    },
    fr: {
        'chatbot-title': 'Assistant Ines',
        'online': 'En ligne',
        'welcome-title': 'Bienvenue à l\'Université Ines!',
        'welcome-text': 'Je suis votre assistant virtuel. Comment puis-je vous aider aujourd\'hui?',
        'sample-user-1': 'Quels programmes propose Ines?',
        'sample-bot-1': 'L\'Université Ines propose une large gamme de programmes, notamment l\'informatique, l\'ingénierie, l\'administration des affaires, et plus encore. Nous avons des programmes de premier cycle et des cycles supérieurs. Souhaitez-vous des informations spécifiques sur un domaine particulier?',
        'sample-user-2': 'Comment puis-je postuler pour l\'admission?',
        'sample-bot-2': 'Le processus d\'admission est simple! Vous pouvez postuler en ligne via notre site Web à admissions.ines.ac.rw. Vous devrez soumettre vos relevés de notes, une copie de votre pièce d\'identité et remplir le formulaire de candidature. La date limite de candidature pour le prochain semestre est le 15 décembre. Voulez-vous que je vous guide dans le processus?',
        'sample-user-3': 'Quels sont les frais de scolarité?',
        'sample-bot-3': 'Les frais de scolarité varient selon le programme. Pour les programmes de premier cycle, les frais varient de 1 200 000 à 1 800 000 RWF par an. Les programmes d\'études supérieures varient de 2 000 000 à 3 000 000 RWF par an. Nous offrons également des bourses et une aide financière aux étudiants qualifiés. Souhaitez-vous plus de détails sur l\'aide financière?',
        'quick-programs': 'Programmes',
        'quick-admission': 'Admission',
        'quick-campus': 'Vie sur le campus',
        'quick-contact': 'Contact',
        'input-placeholder': 'Tapez votre message ici...'
    },
    rw: {
        'chatbot-title': 'Umufasha wa Ines',
        'online': 'Kuri interineti',
        'welcome-title': 'Murakaza neza kuri Kaminuza ya Ines!',
        'welcome-text': 'Ndi umufasha wawe wa elegitoronike. Nakugirira iki uyu munsi?',
        'sample-user-1': 'Ines itanga porogaramu zihe?',
        'sample-bot-1': 'Kaminuza ya Ines itanga porogaramu nyinshi zirimo Informatique, Ubwubatsi, Ubuyobozi bw\'ubucuruzi, n\'izindi. Dufite porogaramu z\'icyiciro cya kabiri n\'icyiciro cya gatatu. Wifuza amakuru yihariye ku murima runaka?',
        'sample-user-2': 'Nasaba kwinjira gute?',
        'sample-bot-2': 'Inzira yo kwinjira yoroshye! Urashobora gusaba kuri interineti ukoresheje urubuga rwacu kuri admissions.ines.ac.rw. Uzakeneye kohereza amateka yawe y\'amashuri, kopi y\'irangamuntu ryawe, no kuzuza ifishi yo gusaba. Itariki ya nyuma yo gusaba igihembwe gitaha ni 15 Ukuboza. Wifuza ko nkuyobora mu nzira?',
        'sample-user-3': 'Amafaranga y\'amashuri ni angahe?',
        'sample-bot-3': 'Amafaranga y\'amashuri aratandukanye bitewe na porogaramu. Ku byiciro bya kabiri, amafaranga ava kuri 1,200,000 kugeza 1,800,000 RWF ku mwaka. Porogaramu z\'icyiciro cya gatatu ziva kuri 2,000,000 kugeza 3,000,000 RWF ku mwaka. Dutanga kandi buruse n\'ubufasha bw\'amafaranga ku banyeshuri bujuje ibisabwa. Wifuza amakuru arambuye ku bufasha bw\'amafaranga?',
        'quick-programs': 'Porogaramu',
        'quick-admission': 'Kwinjira',
        'quick-campus': 'Ubuzima kuri Campus',
        'quick-contact': 'Twandikire',
        'input-placeholder': 'Andika ubutumwa bwawe hano...'
    },
    ar: {
        'chatbot-title': 'مساعد إينيس',
        'online': 'متصل',
        'welcome-title': 'مرحبًا بك في جامعة إينيس!',
        'welcome-text': 'أنا مساعدك الافتراضي. كيف يمكنني مساعدتك اليوم؟',
        'sample-user-1': 'ما هي البرامج التي تقدمها إينيس؟',
        'sample-bot-1': 'تقدم جامعة إينيس مجموعة واسعة من البرامج بما في ذلك علوم الحاسوب والهندسة وإدارة الأعمال والمزيد. لدينا برامج البكالوريوس والدراسات العليا. هل ترغب في الحصول على معلومات محددة حول أي مجال معين؟',
        'sample-user-2': 'كيف يمكنني التقدم للقبول؟',
        'sample-bot-2': 'عملية القبول بسيطة! يمكنك التقديم عبر الإنترنت من خلال موقعنا على admissions.ines.ac.rw. ستحتاج إلى تقديم سجلاتك الأكاديمية ونسخة من بطاقة الهوية الخاصة بك وإكمال نموذج الطلب. الموعد النهائي للتقديم للفصل الدراسي القادم هو 15 ديسمبر. هل تريد مني أن أرشدك خلال العملية؟',
        'sample-user-3': 'ما هي الرسوم الدراسية؟',
        'sample-bot-3': 'تختلف الرسوم الدراسية حسب البرنامج. بالنسبة لبرامج البكالوريوس، تتراوح الرسوم من 1,200,000 إلى 1,800,000 فرنك رواندي سنويًا. تتراوح برامج الدراسات العليا من 2,000,000 إلى 3,000,000 فرنك رواندي سنويًا. نقدم أيضًا منحًا دراسية ومساعدات مالية للطلاب المؤهلين. هل تريد المزيد من التفاصيل حول المساعدة المالية؟',
        'quick-programs': 'البرامج',
        'quick-admission': 'القبول',
        'quick-campus': 'الحياة الجامعية',
        'quick-contact': 'اتصل بنا',
        'input-placeholder': 'اكتب رسالتك هنا...'
    }
};

// Current language
let currentLanguage = 'en';

// DOM Elements
const languageBtn = document.getElementById('languageBtn');
const languageDropdown = document.getElementById('languageDropdown');
const currentLangSpan = document.getElementById('currentLang');
const languageOptions = document.querySelectorAll('.language-option');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');
const typingIndicator = document.getElementById('typingIndicator');
const quickActionBtns = document.querySelectorAll('.quick-action-btn');

// ===================================
// LANGUAGE SWITCHING
// ===================================

// Toggle language dropdown
languageBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    languageBtn.classList.toggle('active');
    languageDropdown.classList.toggle('active');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!languageBtn.contains(e.target) && !languageDropdown.contains(e.target)) {
        languageBtn.classList.remove('active');
        languageDropdown.classList.remove('active');
    }
});

// Language selection
languageOptions.forEach(option => {
    option.addEventListener('click', () => {
        const lang = option.getAttribute('data-lang');
        const dir = option.getAttribute('data-dir');
        
        // Update current language
        currentLanguage = lang;
        
        // Update language button text
        const langCodes = { en: 'EN', fr: 'FR', rw: 'RW', ar: 'AR' };
        currentLangSpan.textContent = langCodes[lang];
        
        // Update document direction
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', dir);
        
        // Update selected state
        languageOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        
        // Close dropdown
        languageBtn.classList.remove('active');
        languageDropdown.classList.remove('active');
        
        // Update all translations
        updateTranslations();
    });
});

// Update translations
function updateTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
    
    // Update placeholder
    const placeholderKey = chatInput.getAttribute('data-i18n-placeholder');
    if (placeholderKey && translations[currentLanguage] && translations[currentLanguage][placeholderKey]) {
        chatInput.placeholder = translations[currentLanguage][placeholderKey];
    }
}

// ===================================
// TEXT-TO-SPEECH
// ===================================

let currentSpeech = null;

// Add click event to all TTS buttons
document.addEventListener('click', (e) => {
    if (e.target.closest('.tts-button')) {
        const button = e.target.closest('.tts-button');
        const messageContent = button.closest('.message-content');
        const text = messageContent.querySelector('p').textContent;
        
        toggleSpeech(button, text);
    }
});

function toggleSpeech(button, text) {
    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
        alert('Sorry, your browser does not support text-to-speech.');
        return;
    }
    
    // If already speaking, stop
    if (currentSpeech && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        document.querySelectorAll('.tts-button').forEach(btn => {
            btn.classList.remove('playing');
        });
        currentSpeech = null;
        return;
    }
    
    // Create new speech
    currentSpeech = new SpeechSynthesisUtterance(text);
    
    // Set language based on current selection
    const langCodes = {
        en: 'en-US',
        fr: 'fr-FR',
        rw: 'en-US', // Fallback to English for Kinyarwanda
        ar: 'ar-SA'
    };
    currentSpeech.lang = langCodes[currentLanguage] || 'en-US';
    
    // Set voice properties
    currentSpeech.rate = 0.9;
    currentSpeech.pitch = 1;
    currentSpeech.volume = 1;
    
    // Add event listeners
    currentSpeech.onstart = () => {
        button.classList.add('playing');
    };
    
    currentSpeech.onend = () => {
        button.classList.remove('playing');
        currentSpeech = null;
    };
    
    currentSpeech.onerror = () => {
        button.classList.remove('playing');
        currentSpeech = null;
    };
    
    // Speak
    window.speechSynthesis.speak(currentSpeech);
}

// ===================================
// CHAT FUNCTIONALITY
// ===================================

// Handle form submission
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addUserMessage(message);
    
    // Clear input
    chatInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate bot response
    setTimeout(() => {
        hideTypingIndicator();
        addBotMessage(getBotResponse(message));
    }, 1500 + Math.random() * 1000);
});

// Add user message
function addUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${escapeHtml(text)}</p>
        </div>
        <div class="message-avatar user-avatar">
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Add bot message
function addBotMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.innerHTML = `
        <div class="message-avatar bot-avatar">
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h10v2H7z"/>
                <circle cx="9" cy="10" r="1.5"/>
                <circle cx="15" cy="10" r="1.5"/>
                <path d="M12 17.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
            </svg>
        </div>
        <div class="message-content">
            <p>${escapeHtml(text)}</p>
            <button class="tts-button" aria-label="Read aloud" title="Listen to this message">
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
            </button>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Show typing indicator
function showTypingIndicator() {
    typingIndicator.style.display = 'flex';
    scrollToBottom();
}

// Hide typing indicator
function hideTypingIndicator() {
    typingIndicator.style.display = 'none';
}

// Scroll to bottom
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Get bot response (simple keyword matching)
function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    const responses = {
        en: {
            programs: "Ines University offers programs in Computer Science, Software Engineering, Information Technology, Business Administration, Civil Engineering, Electrical Engineering, and more. Which field interests you?",
            admission: "To apply for admission, visit admissions.ines.ac.rw. You'll need your transcripts, ID copy, and completed application form. Need help with the process?",
            fees: "Undergraduate programs: 1,200,000-1,800,000 RWF/year. Graduate programs: 2,000,000-3,000,000 RWF/year. Scholarships are available!",
            campus: "Our campus features modern facilities including computer labs, library, sports facilities, and student accommodation. Would you like a virtual tour?",
            contact: "You can reach us at: Email: info@ines.ac.rw, Phone: +250 788 123 456, Address: Musanze, Rwanda",
            default: "I'm here to help! You can ask me about programs, admission, fees, campus life, or contact information. What would you like to know?"
        },
        fr: {
            programs: "L'Université Ines propose des programmes en informatique, génie logiciel, technologies de l'information, administration des affaires, génie civil, génie électrique, et plus encore. Quel domaine vous intéresse?",
            admission: "Pour postuler, visitez admissions.ines.ac.rw. Vous aurez besoin de vos relevés de notes, d'une copie de votre pièce d'identité et du formulaire de candidature rempli. Besoin d'aide?",
            fees: "Programmes de premier cycle: 1 200 000-1 800 000 RWF/an. Programmes d'études supérieures: 2 000 000-3 000 000 RWF/an. Des bourses sont disponibles!",
            campus: "Notre campus dispose d'installations modernes, notamment des laboratoires informatiques, une bibliothèque, des installations sportives et un hébergement étudiant. Voulez-vous une visite virtuelle?",
            contact: "Vous pouvez nous joindre à: Email: info@ines.ac.rw, Téléphone: +250 788 123 456, Adresse: Musanze, Rwanda",
            default: "Je suis là pour vous aider! Vous pouvez me poser des questions sur les programmes, l'admission, les frais, la vie sur le campus ou les coordonnées. Que voulez-vous savoir?"
        },
        rw: {
            programs: "Kaminuza ya Ines itanga porogaramu muri Informatique, Software Engineering, Ikoranabuhanga, Ubuyobozi bw'ubucuruzi, Ubwubatsi bwa Sivili, Ubwubatsi bw'amashanyarazi, n'izindi. Ni ubuhe bwoko bukubera?",
            admission: "Kugira ngo usabe kwinjira, sura admissions.ines.ac.rw. Uzakeneye amateka yawe y'amashuri, kopi y'irangamuntu, n'ifishi yuzuye. Ukeneye ubufasha?",
            fees: "Porogaramu z'icyiciro cya kabiri: 1,200,000-1,800,000 RWF/umwaka. Porogaramu z'icyiciro cya gatatu: 2,000,000-3,000,000 RWF/umwaka. Buruse zirahari!",
            campus: "Campus yacu ifite ibikoresho bigezweho harimo laboratoire za mudasobwa, isomero, ibikoresho bya siporo, n'aho abanyeshuri batuye. Wifuza uruzinduko rwa elegitoronike?",
            contact: "Urashobora kuduhamagara kuri: Imeri: info@ines.ac.rw, Telefone: +250 788 123 456, Aderesi: Musanze, Rwanda",
            default: "Ndi hano kugirango nkufashe! Urashobora kumbaza ibibazo kuri porogaramu, kwinjira, amafaranga, ubuzima kuri campus, cyangwa amakuru yo kuvugana. Wifuza kumenya iki?"
        },
        ar: {
            programs: "تقدم جامعة إينيس برامج في علوم الحاسوب وهندسة البرمجيات وتكنولوجيا المعلومات وإدارة الأعمال والهندسة المدنية والهندسة الكهربائية والمزيد. أي مجال يهمك؟",
            admission: "للتقدم للقبول، قم بزيارة admissions.ines.ac.rw. ستحتاج إلى سجلاتك ونسخة من الهوية ونموذج الطلب المكتمل. هل تحتاج مساعدة؟",
            fees: "برامج البكالوريوس: 1,200,000-1,800,000 فرنك رواندي/سنة. برامج الدراسات العليا: 2,000,000-3,000,000 فرنك رواندي/سنة. المنح الدراسية متاحة!",
            campus: "يحتوي حرمنا الجامعي على مرافق حديثة بما في ذلك مختبرات الكمبيوتر والمكتبة والمرافق الرياضية وسكن الطلاب. هل تريد جولة افتراضية؟",
            contact: "يمكنك التواصل معنا على: البريد الإلكتروني: info@ines.ac.rw، الهاتف: +250 788 123 456، العنوان: موسانزي، رواندا",
            default: "أنا هنا للمساعدة! يمكنك أن تسألني عن البرامج أو القبول أو الرسوم أو الحياة الجامعية أو معلومات الاتصال. ماذا تريد أن تعرف؟"
        }
    };
    
    const langResponses = responses[currentLanguage] || responses.en;
    
    if (lowerMessage.includes('program') || lowerMessage.includes('course') || lowerMessage.includes('study') || 
        lowerMessage.includes('programme') || lowerMessage.includes('porogaramu') || lowerMessage.includes('برنامج')) {
        return langResponses.programs;
    } else if (lowerMessage.includes('admission') || lowerMessage.includes('apply') || lowerMessage.includes('enroll') ||
               lowerMessage.includes('kwinjira') || lowerMessage.includes('قبول')) {
        return langResponses.admission;
    } else if (lowerMessage.includes('fee') || lowerMessage.includes('cost') || lowerMessage.includes('tuition') ||
               lowerMessage.includes('price') || lowerMessage.includes('amafaranga') || lowerMessage.includes('رسوم')) {
        return langResponses.fees;
    } else if (lowerMessage.includes('campus') || lowerMessage.includes('facility') || lowerMessage.includes('facilities') ||
               lowerMessage.includes('حرم')) {
        return langResponses.campus;
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email') ||
               lowerMessage.includes('address') || lowerMessage.includes('twandikire') || lowerMessage.includes('اتصال')) {
        return langResponses.contact;
    } else {
        return langResponses.default;
    }
}

// ===================================
// QUICK ACTIONS
// ===================================

quickActionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');
        
        const quickMessages = {
            en: {
                programs: "What programs does Ines offer?",
                admission: "How can I apply for admission?",
                campus: "Tell me about campus life",
                contact: "How can I contact Ines?"
            },
            fr: {
                programs: "Quels programmes propose Ines?",
                admission: "Comment puis-je postuler pour l'admission?",
                campus: "Parlez-moi de la vie sur le campus",
                contact: "Comment puis-je contacter Ines?"
            },
            rw: {
                programs: "Ines itanga porogaramu zihe?",
                admission: "Nasaba kwinjira gute?",
                campus: "Mbwira ku buzima kuri campus",
                contact: "Nashobora guhamagara Ines gute?"
            },
            ar: {
                programs: "ما هي البرامج التي تقدمها إينيس؟",
                admission: "كيف يمكنني التقدم للقبول؟",
                campus: "أخبرني عن الحياة الجامعية",
                contact: "كيف يمكنني الاتصال بإينيس؟"
            }
        };
        
        const message = quickMessages[currentLanguage][action] || quickMessages.en[action];
        chatInput.value = message;
        chatInput.focus();
    });
});

// ===================================
// INITIALIZATION
// ===================================

// Set initial language
document.querySelector('.language-option[data-lang="en"]').classList.add('selected');

// Focus input on load
chatInput.focus();

// Auto-scroll to bottom on load
scrollToBottom();

console.log('Ines Chatbot initialized successfully!');
