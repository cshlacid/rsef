// Runs the site's own code without a browser and prints what each page shows to a newcomer, as JSON:
// { page: { title, html } }. tools/pages.mjs puts that into files. Used as: node tools/render.mjs es
// The few parts of a browser the pages need are imitated here; what isn't needed is missing on purpose, so that
// a page that starts to use more fails here and not silently.
const lang = process.argv[2], root = new URL('../', import.meta.url).href;
const VOID = ['br', 'input', 'hr', 'img'];
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

class Node {
  constructor(tag) { Object.assign(this, { tag, attributes: {}, kids: [], parent: null }); }
  // content
  append(...nodes) {
    for (const n of nodes) {
      const kid = n instanceof Node ? n : String(n);
      if (kid instanceof Node) {
        kid.remove();
        kid.parent = this;
      }
      this.kids.push(kid);
    }
  }
  remove() {
    if (this.parent) this.parent.kids = this.parent.kids.filter((k) => k !== this);
    this.parent = null;
  }
  replaceChildren(...nodes) {
    for (const k of [...this.kids]) if (k instanceof Node) k.remove();
    this.kids = [];
    this.append(...nodes);
  }
  before() {} // only the header is placed this way, and tools/pages.mjs writes that itself
  after() {}
  get textContent() { return this.kids.map((k) => k.textContent ?? k).join(''); }
  set textContent(text) { this.replaceChildren(...(text === '' ? [] : [text])); }
  set innerHTML(html) { this.kids = [Object.assign(new Node('#html'), { html })]; }
  get firstChild() { return this.kids[0]; }
  querySelector(tag) {
    for (const k of this.kids) {
      const found = k instanceof Node && (k.tag === tag ? k : k.querySelector(tag));
      if (found) return found;
    }
    return null;
  }
  // attributes
  setAttribute(name, value) { this.attributes[name] = String(value); }
  get className() { return this.attributes.class ?? ''; }
  set className(value) { this.attributes.class = value; }
  get classList() {
    const now = () => new Set(this.className.split(' ').filter(Boolean)), put = (set) => { this.className = [...set].join(' '); };
    return {
      add: (...names) => put(new Set([...now(), ...names])),
      remove: (...names) => put([...now()].filter((n) => !names.includes(n))),
      toggle: (name, on = !now().has(name)) => put(on ? new Set([...now(), name]) : [...now()].filter((n) => n !== name)),
    };
  }
  get isConnected() { return this === app || Boolean(this.parent?.isConnected); }
  addEventListener() {}
  focus() {}
  scrollIntoView() {}
  get outer() {
    if (this.html) return this.html;
    const attributes = Object.entries(this.attributes).filter(([k, v]) => k !== 'class' || v).map(([k, v]) => (v === '' && k !== 'value' ? ` ${k}` : ` ${k}="${esc(v)}"`)).join('');
    return `<${this.tag}${attributes}>${VOID.includes(this.tag) ? '' : `${this.inner}</${this.tag}>`}`;
  }
  get inner() { return this.kids.map((k) => k.outer ?? esc(k)).join(''); }
}
for (const name of ['max', 'value', 'disabled', 'hidden'])
  Object.defineProperty(Node.prototype, name, { set(v) { if (v === false) delete this.attributes[name]; else this.setAttribute(name, v === true ? '' : v); } });

const app = new Node('main'), others = { app, menu: new Node('nav') };
const events = {};
const location = { search: '', hostname: 'localhost', href: '', get hash() { return new URL(this.href).hash; }, replace: (to) => { throw new Error(`left for ${to}`); } };
const history = { replaceState: (_, __, to) => { location.href = new URL(to, location.href).href; } };
Object.assign(globalThis, {
  location, history,
  document: {
    documentElement: { lang: lang === 'tw' ? 'zh-Hant' : lang }, title: '',
    createElement: (tag) => new Node(tag),
    getElementById: (id) => others[id] ?? null,
    addEventListener() {},
  },
  addEventListener: (kind, f) => { events[kind] = f; },
  scrollTo() {},
  Audio: class { addEventListener() {} load() {} play() { return new Promise(() => {}); } pause() {} },
  MediaRecorder: true, AudioContext: true, // the page for saying words aloud shows its exercise
  setTimeout() {},
});
globalThis.window = globalThis;
Object.defineProperty(globalThis, 'navigator', { value: { languages: [lang], mediaDevices: { getUserMedia: true } } });
Object.defineProperty(globalThis, 'localStorage', { value: { getItem: () => null, setItem() {}, removeItem() {} } });
Math.random = () => 0.5; // the same files every time

const home = root + (lang === 'en' ? '' : `${lang}/`);
location.href = home;
await import('../js/app.js');
const { LESSONS } = await import('../js/course.js');
const out = {};
for (const page of ['how', 'letters', 'practice', 'signs', 'keyboard', 'speak', 'speed', 'lines', 'credits', ...LESSONS.map((l) => `lesson-${l.id}`)]) {
  location.href = `${home}${page}/`;
  events.popstate();
  if (location.href !== `${home}${page}/`) throw new Error(`${page} is not a page of its own`);
  out[page] = { title: document.title, html: app.inner };
}
process.stdout.write(JSON.stringify(out));
