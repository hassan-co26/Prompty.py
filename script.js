const toolSelect = document.getElementById('toolSelect');
const userIdea = document.getElementById('userIdea');
const generateButton = document.getElementById('generateButton');
const promptOutput = document.getElementById('promptOutput');
const copyButton = document.getElementById('copyButton');
const usageNote = document.getElementById('usageNote');
const startButton = document.getElementById('startButton');
const heroGenerate = document.getElementById('heroGenerate');
const registrationPanel = document.getElementById('registrationPanel');
const googleRegister = document.getElementById('googleRegister');
const emailRegister = document.getElementById('emailRegister');
const registerForm = document.getElementById('registerForm');
const prevStep = document.getElementById('prevStep');
const nextStep = document.getElementById('nextStep');
const registerMessage = document.getElementById('registerMessage');

const regEmail = document.getElementById('regEmail');
const regName = document.getElementById('regName');
const regPassword = document.getElementById('regPassword');
const regConfirmPassword = document.getElementById('regConfirmPassword');
const formSteps = Array.from(document.querySelectorAll('.form-step'));
const langToggle = document.getElementById('langToggle');
const mobileToggle = document.getElementById('mobileToggle');
const mobileNav = document.getElementById('mobileNav');
const toolPills = Array.from(document.querySelectorAll('.tool-pill'));
const featureCards = Array.from(document.querySelectorAll('.feature-card'));
const textElements = document.querySelectorAll('[data-text-key]');
const placeholders = document.querySelectorAll('[data-placeholder-key]');

let promptUses = Number(localStorage.getItem('promptUses') || '0');
let registered = localStorage.getItem('registered') === 'true';
let currentStep = 1;
let currentLanguage = localStorage.getItem('appLang') || 'en';
let activeTool = 'text';

const translations = {
  en: {
    brandTitle: 'Ai Prompty',
    brandSubtitle: 'The easiest AI prompt generator for ChatGPT, Claude, Gemini and more.',
    navHome: 'Home',
    navAdvertise: 'Advertise',
    navWebsite: 'Website ▾',
    navFeatures: 'Features',
    navLibrary: 'Secret Prompts',
    navFeaturesLink: 'Features',
    navEngineering: 'AI Prompt Engineering',
    topStart: 'Start Now',
    heroEyebrow: 'No registration until after 5 uses',
    heroTitle: 'Ai Prompty — AI Prompt Generator',
    heroDescription: 'Welcome to Ai Prompty, the most user-friendly free AI prompt generator. Enter your idea, and our AI creates a clear, concise professional prompt in seconds.',
    heroAction: 'Generate Prompt',
    heroExplore: 'Explore Tools',
    toolText: 'Text Prompt',
    toolImage: 'Image Prompt',
    toolVideo: 'Video Prompt',
    toolHumanizer: 'Humanizer',
    toolChecker: 'Prompt Check',
    toolDetector: 'Text Detect',
    toolImageToText: 'Image to Text',
    toolTwoImages: 'Two Images',
    panelTitle: 'Prompt Generator',
    chooseTool: 'Choose a tool',
    optionText: 'Text Prompt Generator',
    optionImage: 'Image Prompt Generator',
    optionVideo: 'Video Prompt Generator',
    optionHumanizer: 'Humanizer Tool',
    optionChecker: 'Prompt Checker',
    optionDetector: 'AI Text Detector',
    optionImageToText: 'Image to Text',
    optionTwoImages: 'Two Images to Prompt',
    optionDescription: 'Product Description',
    ideaLabel: 'Enter your idea',
    ideaPlaceholder: 'Describe the prompt you want to create...',
    generateButton: 'Generate Prompt',
    resultLabel: 'Generated Prompt',
    copyButton: 'Copy Prompt',
    registerTitle: 'Register to keep using Ai Prompty',
    registerSubtitle: 'You can use the app without sign-up for 5 prompt generations. After that, register in 4 easy steps.',
    googleRegister: 'Register with Google',
    emailRegister: 'Register with Email',
    stepEmail: 'Email address',
    stepName: 'Your name',
    stepPassword: 'Password',
    stepConfirm: 'Confirm password',
    stepBack: 'Back',
    stepNext: 'Next',
    stepFinish: 'Finish',
    registrationSuccess: 'Registration successful. You can now continue generating prompts.',
    promptLimitMessage: 'Registration is required to continue after 5 uses.',
    ideaRequired: 'Enter your idea to generate a prompt.',
    usageRegistered: 'Registered users can generate unlimited prompts.',
    usageRemaining: 'You have {remaining} free prompt generation attempts remaining.',
    copiedButton: 'Copied',
    invalidEmail: 'Enter a valid email address.',
    invalidName: 'Enter your name to continue.',
    invalidPassword: 'Password must be at least 6 characters long.',
    invalidConfirm: 'Passwords do not match.',
    stepIndicator1: 'Step 1 of 4',
    stepIndicator2: 'Step 2 of 4',
    stepIndicator3: 'Step 3 of 4',
    stepIndicator4: 'Step 4 of 4',
    emailPlaceholder: 'name@example.com',
    namePlaceholder: 'Your name',
    passwordPlaceholder: 'Create a password',
    confirmPasswordPlaceholder: 'Confirm your password',
  },
  ar: {
    brandTitle: 'آي برومبتي',
    brandSubtitle: 'أسهل مولد تعليمات AI لـ ChatGPT و Claude و Gemini والمزيد.',
    navHome: 'الرئيسية',
    navAdvertise: 'أعلن معنا',
    navWebsite: 'الموقع ▾',
    navFeatures: 'الميزات',
    navLibrary: 'مكتبة الإرشادات',
    navFeaturesLink: 'الميزات',
    navEngineering: 'هندسة التعليمات',
    topStart: 'ابدأ الآن',
    heroEyebrow: 'بدون تسجيل حتى 5 محاولات',
    heroTitle: 'آي برومبتي — مولد تعليمات AI',
    heroDescription: 'مرحبًا بك في آي برومبتي. أدخل فكرتك وسينشئ الذكاء الاصطناعي تعليمات واضحة وموجزة في ثوانٍ.',
    heroAction: 'توليد التعليمات',
    heroExplore: 'استكشف الأدوات',
    toolText: 'تعليمات نصية',
    toolImage: 'تعليمات صورة',
    toolVideo: 'تعليمات فيديو',
    toolHumanizer: 'تحسين النص',
    toolChecker: 'فحص التعليمات',
    toolDetector: 'كشف النص',
    toolImageToText: 'من النص إلى صورة',
    toolTwoImages: 'صورتان',
    panelTitle: 'مولد التعليمات',
    chooseTool: 'اختر أداة',
    optionText: 'مولد تعليمات نصية',
    optionImage: 'مولد تعليمات صورة',
    optionVideo: 'مولد تعليمات فيديو',
    optionHumanizer: 'أداة تحسين النص',
    optionChecker: 'فحص التعليمات',
    optionDetector: 'كاشف نص AI',
    optionImageToText: 'من الصورة إلى نص',
    optionTwoImages: 'صورتان إلى تعليمات',
    optionDescription: 'مولد وصف المنتج',
    ideaLabel: 'أدخل فكرتك',
    ideaPlaceholder: 'وصف التعليمات التي تريد إنشاءها...',
    generateButton: 'توليد التعليمات',
    resultLabel: 'التعليمات المولدة',
    copyButton: 'نسخ التعليمات',
    registerTitle: 'سجل للاستمرار في استخدام آي برومبتي',
    registerSubtitle: 'يمكنك استخدام التطبيق بدون تسجيل حتى 5 مرات توليد. بعد ذلك قم بالتسجيل في 4 خطوات سهلة.',
    googleRegister: 'التسجيل عبر جوجل',
    emailRegister: 'التسجيل عبر البريد',
    stepEmail: 'البريد الإلكتروني',
    stepName: 'اسمك',
    stepPassword: 'كلمة المرور',
    stepConfirm: 'تأكيد كلمة المرور',
    stepBack: 'عودة',
    stepNext: 'التالي',
    stepFinish: 'إنهاء',
    registrationSuccess: 'تم التسجيل بنجاح. يمكنك الآن المتابعة.',
    promptLimitMessage: 'التسجيل مطلوب للاستمرار بعد 5 محاولات.',
    ideaRequired: 'أدخل فكرتك لتوليد التعليمات.',
    usageRegistered: 'يمكن للمستخدمين المسجلين توليد تعليمات غير محدودة.',
    usageRemaining: 'لديك {remaining} محاولات مجانية لتوليد التعليمات.',
    copiedButton: 'تم النسخ',
    invalidEmail: 'أدخل عنوان بريد إلكتروني صالحاً.',
    invalidName: 'أدخل اسمك للاستمرار.',
    invalidPassword: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.',
    invalidConfirm: 'كلمتا المرور غير متطابقتين.',
    stepIndicator1: 'الخطوة 1 من 4',
    stepIndicator2: 'الخطوة 2 من 4',
    stepIndicator3: 'الخطوة 3 من 4',
    stepIndicator4: 'الخطوة 4 من 4',
    emailPlaceholder: 'name@example.com',
    namePlaceholder: 'اسمك',
    passwordPlaceholder: 'إنشاء كلمة مرور',
    confirmPasswordPlaceholder: 'تأكيد كلمة المرور',
  },
};

function translateText(key, replacements = {}) {
  let text = translations[currentLanguage][key] || '';
  Object.keys(replacements).forEach((token) => {
    text = text.replace(`{${token}}`, replacements[token]);
  });
  return text;
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('rtl', currentLanguage === 'ar');
  textElements.forEach((el) => {
    const key = el.dataset.textKey;
    if (key) {
      el.textContent = translateText(key);
    }
  });
  placeholders.forEach((el) => {
    const key = el.dataset.placeholderKey;
    if (key) {
      el.placeholder = translateText(key);
    }
  });
  langToggle.textContent = currentLanguage === 'ar' ? 'EN' : 'عربى';
  localStorage.setItem('appLang', currentLanguage);
}

function activateTool(tool) {
  activeTool = tool;
  toolPills.forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.tool === tool);
  });
  toolSelect.value = tool;
  userIdea.placeholder = translateText('ideaPlaceholder');
}

function toggleMobileNav() {
  const isOpen = mobileNav.classList.toggle('active');
  mobileNav.setAttribute('aria-hidden', !isOpen);
}

function updateUsageNote() {
  const remaining = Math.max(0, 5 - promptUses);
  if (registered) {
    usageNote.textContent = translateText('usageRegistered');
  } else if (remaining > 0) {
    usageNote.textContent = translateText('usageRemaining', { remaining });
  } else {
    usageNote.textContent = translateText('promptLimitMessage');
  }
}

function showRegistration() {
  registerForm.classList.add('active');
  showFormStep(1);
}

function showFormStep(step) {
  currentStep = step;
  formSteps.forEach((stepCard) => {
    stepCard.classList.toggle('active', Number(stepCard.dataset.step) === step);
  });
  prevStep.style.display = step === 1 ? 'none' : 'inline-flex';
nextStep.textContent = step === formSteps.length ? translateText('stepFinish') : translateText('stepNext');
  prevStep.textContent = translateText('stepBack');
  registerMessage.textContent = '';
}

function validateStep(step) {
  if (step === 1) {
    if (!regEmail.value.trim() || !regEmail.value.includes('@')) {
      registerMessage.textContent = translateText('invalidEmail');
      return false;
    }
  }
  if (step === 2) {
    if (!regName.value.trim()) {
      registerMessage.textContent = translateText('invalidName');
      return false;
    }
  }
  if (step === 3) {
    if (regPassword.value.length < 6) {
      registerMessage.textContent = translateText('invalidPassword');
      return false;
    }
  }
  if (step === 4) {
    if (regConfirmPassword.value !== regPassword.value) {
      registerMessage.textContent = translateText('invalidConfirm');
      return false;
    }
  }
  registerMessage.textContent = '';
  return true;
}

function completeRegistration(source) {
  registered = true;
  localStorage.setItem('registered', 'true');
  localStorage.setItem('promptUses', '0');
  localStorage.setItem('registeredEmail', regEmail.value.trim() || source);
  updateUsageNote();
  registerMessage.textContent = translateText('registrationSuccess');
  registerMessage.style.color = 'var(--success)';
  promptUses = 0;
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function generatePrompt() {
  const idea = userIdea.value.trim();
  if (!idea) {
    promptOutput.textContent = translateText('ideaRequired');
    return;
  }

  if (!registered && promptUses >= 5) {
    promptOutput.textContent = translateText('promptLimitMessage');
    showRegistration();
    return;
  }

  const tool = toolSelect.value;
  const prompt = buildPromptSummary(idea, tool);
  promptOutput.textContent = prompt;
  promptUses += 1;
  localStorage.setItem('promptUses', String(promptUses));
  updateUsageNote();

  if (!registered && promptUses >= 5) {
    setTimeout(showRegistration, 500);
  }
}

function buildPromptSummary(idea, tool) {
  const action = {
    text: 'generate a concise text prompt',
    image: 'generate a brief image prompt',
    video: 'generate a short video prompt',
    humanizer: 'rewrite text to sound more natural and human',
    checker: 'review a prompt for clarity and quality',
    detector: 'detect whether text appears AI-written',
    imageToText: 'generate a short image-to-text prompt',
    twoImages: 'combine two images into one prompt description',
    description: 'generate a compact product description prompt',
  }[tool] || 'generate a concise prompt';

  const cleanIdea = idea.replace(/\*/g, '').trim();
  const prompt = [
    `Goal: ${action} for this request.`,
    `Context: ${cleanIdea}`,
    `Instructions: keep it brief, professional, and focused on the user goal.`,
    `Constraints: avoid irrelevant details, keep the response short and summary-style.`,
    `Output: one concise prompt in a clear structure.`,
    `Iteration: ask clarifying questions if needed.`,
  ].join(' ');

  return prompt;
}

function copyPrompt() {
  const text = promptOutput.textContent.trim();
  if (!text) {
    return;
  }
  navigator.clipboard.writeText(text).then(() => {
    copyButton.textContent = translateText('copiedButton');
    setTimeout(() => {
      copyButton.textContent = translateText('copyButton');
    }, 1200);
  });
}

generateButton.addEventListener('click', generatePrompt);
heroGenerate.addEventListener('click', () => {
  document.querySelector('.hero-panel').scrollIntoView({ behavior: 'smooth' });
  userIdea.focus();
});
startButton.addEventListener('click', () => {
  document.querySelector('.hero-panel').scrollIntoView({ behavior: 'smooth' });
});
copyButton.addEventListener('click', copyPrompt);
googleRegister.addEventListener('click', () => {
  completeRegistration('google@example.com');
});
emailRegister.addEventListener('click', () => {
  registerForm.classList.add('active');
  showFormStep(1);
});
prevStep.addEventListener('click', () => {
  if (currentStep > 1) {
    showFormStep(currentStep - 1);
  }
});
nextStep.addEventListener('click', () => {
  if (!validateStep(currentStep)) {
    return;
  }
  if (currentStep < formSteps.length) {
    showFormStep(currentStep + 1);
    return;
  }
  completeRegistration(regEmail.value.trim());
});

toolPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    activateTool(pill.dataset.tool);
  });
});

toolSelect.addEventListener('change', (event) => {
  activateTool(event.target.value);
});

langToggle.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
  applyLanguage();
  showFormStep(currentStep);
});

featureCards.forEach((card) => {
  card.addEventListener('click', () => {
    const tool = card.dataset.tool;
    if (tool) {
      activateTool(tool);
      scrollToSection('hero');
    }
  });
  card.addEventListener('keypress', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      card.click();
    }
  });
});

mobileToggle.addEventListener('click', toggleMobileNav);

updateUsageNote();
applyLanguage();
activateTool(activeTool);
