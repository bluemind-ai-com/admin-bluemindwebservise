import { installMotionBackground } from './motion-background.mjs';
installMotionBackground();

const text = {
  ar: { login: 'تسجيل الدخول', signup: 'إنشاء حساب', reset: 'نسيت كلمة المرور', name: 'الاسم الكامل', email: 'البريد الإلكتروني', password: 'كلمة المرور', confirm: 'تأكيد كلمة المرور', submitReset: 'إرسال رابط الاستعادة', create: 'إنشاء حساب جديد', back: 'العودة لتسجيل الدخول', unavailable: 'الخدمة غير متاحة حالياً. يرجى المحاولة لاحقاً أو التواصل مع فريق BlueMind.', mismatch: 'كلمتا المرور غير متطابقتين.' },
  en: { login: 'Sign in', signup: 'Create account', reset: 'Forgot password?', name: 'Full name', email: 'Email address', password: 'Password', confirm: 'Confirm password', submitReset: 'Send reset link', create: 'Create an account', back: 'Back to sign in', unavailable: 'This service is currently unavailable. Please try again later or contact the BlueMind team.', mismatch: 'The passwords do not match.' },
  sv: { login: 'Logga in', signup: 'Skapa konto', reset: 'Glömt lösenord?', name: 'Fullständigt namn', email: 'E-postadress', password: 'Lösenord', confirm: 'Bekräfta lösenord', submitReset: 'Skicka återställningslänk', create: 'Skapa ett konto', back: 'Tillbaka till inloggning', unavailable: 'Tjänsten är inte tillgänglig just nu. Försök igen senare eller kontakta BlueMind-teamet.', mismatch: 'Lösenorden matchar inte.' }
};
const socialText = {
  ar: { or: 'أو', google: 'المتابعة باستخدام Google' },
  en: { or: 'Or', google: 'Continue with Google' },
  sv: { or: 'Eller', google: 'Fortsätt med Google' }
};
const adminText = { ar: 'دخول الإدارة والموظفين', en: 'Team sign in', sv: 'Inloggning för teamet' };
let language = new URLSearchParams(location.search).get('lang') || 'ar';
if (!text[language]) language = 'ar';
const form = document.querySelector('#auth-form');
const fields = document.querySelector('#fields');
const status = document.querySelector('#status');
const values = new Map();
const mode = () => location.pathname === '/admin/login' ? 'admin' : location.pathname === '/signup' ? 'signup' : location.pathname === '/forgot-password' ? 'reset' : 'login';
function render() {
  const t = text[language], view = mode();
  const heading = view === 'admin' ? adminText[language] : t[view];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelector('#language').value = language;
  document.querySelector('#language').setAttribute('aria-label', language === 'ar' ? 'اللغة' : language === 'sv' ? 'Språk' : 'Language');
  document.querySelector('#form-title').textContent = heading;
  document.title = `${heading} | BlueMind Workspace`;
  document.querySelector('#submit').textContent = view === 'reset' ? t.submitReset : view === 'admin' ? t.login : t[view];
  document.querySelector('#social-login').hidden = view !== 'login' && view !== 'signup';
  document.querySelector('#divider-label').textContent = socialText[language].or;
  document.querySelector('#google-label').textContent = socialText[language].google;
  fields.replaceChildren();
  for (const name of [ ...(view === 'signup' ? ['name'] : []), 'email', ...(view !== 'reset' ? ['password'] : []), ...(view === 'signup' ? ['confirm'] : []) ]) {
    const label = document.createElement('label'), title = document.createElement('span'), input = document.createElement('input');
    label.className = 'field';
    title.textContent = t[name];
    input.name = name;
    input.id = name;
    input.required = true;
    input.type = name === 'email' ? 'email' : ['password', 'confirm'].includes(name) ? 'password' : 'text';
    input.autocomplete = name === 'confirm' || (name === 'password' && view === 'signup') ? 'new-password' : name === 'password' ? 'current-password' : name;
    input.dir = name === 'email' ? 'ltr' : 'auto';
    if (input.type === 'password' && view === 'signup') input.minLength = 8;
    input.value = values.get(`${view}:${name}`) ?? (name === 'email' ? values.get('email') || '' : '');
    input.addEventListener('input', () => {
      values.set(`${view}:${name}`, input.value);
      if (name === 'email') values.set('email', input.value);
      status.textContent = '';
    });
    label.append(title, input); fields.append(label);
    if (name === 'password' && view === 'login') fields.append(createLink('/forgot-password', t.reset, 'forgot-link'));
  }
  const links = document.querySelector('#account-links');
  links.replaceChildren();
  for (const [path, title] of view === 'login' ? [['/signup', t.create]] : view === 'admin' ? [] : [['/login', t.back]]) links.append(createLink(path, title));
  links.hidden = view === 'admin';
  links.setAttribute('aria-label', language === 'ar' ? 'الحساب' : 'Account');
  status.textContent = '';
}
function createLink(path, title, className = '') {
  const link = document.createElement('a');
  link.href = `${path}?lang=${language}`;
  link.textContent = title;
  link.className = className;
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); history.pushState({}, '', link.href); render();
  });
  return link;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const t = text[language];
  status.textContent = mode() === 'signup' && form.elements.password.value !== form.elements.confirm.value ? t.mismatch : t.unavailable;
});
document.querySelector('#language').addEventListener('change', event => {
  language = event.target.value;
  history.replaceState({}, '', `${location.pathname}?lang=${language}`);
  render();
});
addEventListener('popstate', () => { const candidate = new URLSearchParams(location.search).get('lang'); if (text[candidate]) language = candidate; render(); });
render();
