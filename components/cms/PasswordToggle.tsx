'use client';
import { useEffect, type ReactNode } from 'react';

const eye = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
const eyeOff = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-2.9 3.9M6.6 6.6A17.4 17.4 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="m2 2 20 20"/></svg>';

// Adds a show/hide button to every password field of the admin (login, first account, reset, change password).
function enhance(input: HTMLInputElement) {
  if (input.dataset.pwToggle) return;
  input.dataset.pwToggle = '1';
  const wrap = input.parentElement;
  if (!wrap) return;
  wrap.classList.add('cms-pw-wrap');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'cms-pw-toggle';
  const render = () => {
    const visible = input.type === 'text';
    button.innerHTML = visible ? eyeOff : eye;
    button.setAttribute('aria-label', visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
    button.setAttribute('aria-pressed', String(visible));
    button.title = visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe';
  };
  button.addEventListener('mousedown', (event) => event.preventDefault()); // keep focus and caret in the field
  button.addEventListener('click', () => { input.type = input.type === 'password' ? 'text' : 'password'; render(); });
  render();
  input.insertAdjacentElement('afterend', button);
}

export function PasswordToggle({ children }: { children?: ReactNode }) {
  useEffect(() => {
    const scan = () => document.querySelectorAll<HTMLInputElement>('input[type="password"]:not([data-pw-toggle])').forEach(enhance);
    scan();
    const observer = new MutationObserver(scan);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return <>{children}</>;
}
