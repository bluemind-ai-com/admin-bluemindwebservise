import { installMotionBackground } from './motion-background.mjs';
installMotionBackground();

const steps = [
  { title: 'Your entire business. One workspace.', description: 'Manage your website, payments, invoices, employees, advertising and AI from one place.' },
  { title: 'Work smarter. Grow together.', description: 'Connect with your team, plan your work and keep products, orders, sales and insights together.' },
  { title: 'Let’s get to work.', description: 'Create your account, connect your project and start making the most of your workspace.' },
];
let index = 0;
let timer;
const content = document.querySelector('#step-content');
const progress = document.querySelector('.progress');
const back = document.querySelector('#back');
const next = document.querySelector('#next');
function showStep(value) {
  index = value;
  clearTimeout(timer);
  content.classList.add('changing');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  timer = setTimeout(() => {
    document.querySelector('#step-number').textContent = `0${index + 1} / 03`;
    document.querySelector('#step-title').textContent = steps[index].title;
    document.querySelector('#step-description').textContent = steps[index].description;
    progress.setAttribute('aria-label', `Step ${index + 1} of 3`);
    [...progress.children].forEach((item, position) => item.classList.toggle('active', position === index));
    back.disabled = index === 0;
    next.firstChild.textContent = index === 2 ? 'Get started ' : 'Next ';
    content.classList.remove('changing');
  }, reduced ? 0 : 180);
}
back.addEventListener('click', () => { if (index > 0) showStep(index - 1); });
next.addEventListener('click', () => { if (index === 2) location.assign('/signup?lang=en'); else showStep(index + 1); });
