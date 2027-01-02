import {toast} from './dom.js?v=10';

export const privateLink = session => `${location.origin}${location.pathname}#s=${session}`;

export async function copyText(text, done = 'Copied') {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const holder = document.createElement('textarea');
    holder.value = text;
    holder.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(holder);
    holder.select();
    const worked = document.execCommand('copy');
    holder.remove();
    if (!worked) {
      toast('Copying isn’t allowed here. Press and hold the text instead.');
      return;
    }
  }
  toast(done);
}

export const openWhatsApp = text => window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');

export const plannerLink = () => `${location.origin}${location.pathname}`;
export const friendsText = () => `Planning a trip for two? You each answer the same questions on your own, and it finds the trips that suit you both. Start your own plan here: ${plannerLink()}`;

export const inviteText = session =>
  `I’ve started planning our honeymoon. There are a few questions for each of us to answer on our own, and then it brings our answers together. Pick your name and set a PIN: ${privateLink(session)}`;

export const nudgeText = session => `I’ve finished my honeymoon questions. Yours are waiting whenever you like: ${privateLink(session)}`;

export function printOnly(node) {
  document.body.dataset.printing = 'one';
  node.dataset.print = 'true';
  const restore = () => {
    delete document.body.dataset.printing;
    delete node.dataset.print;
    window.removeEventListener('afterprint', restore);
  };
  window.addEventListener('afterprint', restore);
  window.print();
}
