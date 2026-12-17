import { createElement } from '../dom';
import { samples } from '../samples';
import { icon } from './icons';

/**
 * Sample navigation inside a sample page: "Home" first, then the six samples. A fixed column on wide screens,
 * a drawer (opened from the page's "Switch sample" button) below 1280px.
 */
export interface SampleNav {
  element: HTMLElement;
  setActive(id: string): void;
  setOpen(open: boolean): void;
  isOpen(): boolean;
}

export function createSampleNav(onNavigate: () => void): SampleNav {
  const element = createElement('nav', {
    className: 'sample-nav',
    id: 'sample-nav',
    attrs: { 'aria-label': 'Samples' }
  });
  const back = createElement('a', { className: 'sample-nav__back', attrs: { href: '#/' } });
  back.append(icon('arrow_back', 18), createElement('span', { text: 'Home' }));
  element.append(back);
  const list = createElement('ol', { className: 'sample-nav__list' });
  const links = new Map<string, HTMLAnchorElement>();
  for (const sample of samples) {
    const li = createElement('li');
    const a = createElement('a', { className: 'sample-nav__item', attrs: { href: `#/${sample.id}/demo` } });
    a.append(icon(sample.icon, 18), createElement('span', { text: sample.title }));
    a.addEventListener('click', onNavigate);
    li.append(a);
    list.append(li);
    links.set(sample.id, a);
  }
  back.addEventListener('click', onNavigate);
  element.append(list);
  return {
    element,
    setActive: (id) =>
      links.forEach((a, key) => {
        if (key === id) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      }),
    setOpen: (open) => element.classList.toggle('is-open', open),
    isOpen: () => element.classList.contains('is-open')
  };
}
