const { loadPage } = require('./helpers');

describe('Sobre.html', () => {
  let document;

  beforeAll(() => {
    document = loadPage('Sobre.html');
  });

  describe('HTML structure', () => {
    test('has correct language attribute', () => {
      expect(document.documentElement.getAttribute('lang')).toBe('pt-BR');
    });

    test('has charset meta tag set to UTF-8', () => {
      const charset = document.querySelector('meta[charset]');
      expect(charset).not.toBeNull();
      expect(charset.getAttribute('charset')).toBe('UTF-8');
    });

    test('has viewport meta tag', () => {
      const viewport = document.querySelector('meta[name="viewport"]');
      expect(viewport).not.toBeNull();
    });

    test('has a title element containing Sobre and UFAD', () => {
      const title = document.querySelector('title');
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('Sobre');
      expect(title.textContent).toContain('UFAD');
    });
  });

  describe('Header', () => {
    test('has a header with h1', () => {
      const h1 = document.querySelector('header h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent).toContain('UFAD');
    });

    test('header h1 matches the full organization name', () => {
      const h1 = document.querySelector('header h1');
      expect(h1.textContent).toContain('União das Associações de Futebol do Discord');
    });
  });

  describe('Navigation', () => {
    test('has nav element', () => {
      const nav = document.querySelector('nav');
      expect(nav).not.toBeNull();
    });

    test('has a link to Home page', () => {
      const links = Array.from(document.querySelectorAll('nav a'));
      const homeLink = links.find(a => a.getAttribute('href') === 'index.html');
      expect(homeLink).toBeDefined();
      expect(homeLink.textContent).toBe('Home');
    });

    test('has a link to Ranking page', () => {
      const links = Array.from(document.querySelectorAll('nav a'));
      const rankingLink = links.find(a => a.getAttribute('href') === 'ranking.html');
      expect(rankingLink).toBeDefined();
      expect(rankingLink.textContent).toBe('Ranking');
    });

    test('has at least 3 navigation links', () => {
      const links = document.querySelectorAll('nav a');
      expect(links.length).toBeGreaterThanOrEqual(3);
    });
  });

  describe('About content', () => {
    test('has a container div', () => {
      const container = document.querySelector('.container');
      expect(container).not.toBeNull();
    });

    test('has a card section', () => {
      const card = document.querySelector('.card');
      expect(card).not.toBeNull();
    });

    test('card has h2 heading "Sobre Nós"', () => {
      const h2 = document.querySelector('.card h2');
      expect(h2).not.toBeNull();
      expect(h2.textContent).toBe('Sobre Nós');
    });

    test('has multiple paragraphs of content', () => {
      const paragraphs = document.querySelectorAll('.card p');
      expect(paragraphs.length).toBeGreaterThanOrEqual(3);
    });

    test('content mentions the founding year 2024', () => {
      const card = document.querySelector('.card');
      expect(card.textContent).toContain('2024');
    });

    test('content mentions the organization full name', () => {
      const card = document.querySelector('.card');
      expect(card.textContent).toContain('União das Associações de Futebol do Discord');
    });

    test('content mentions fair play values', () => {
      const card = document.querySelector('.card');
      expect(card.textContent).toContain('fair play');
    });

    test('content mentions community mission', () => {
      const card = document.querySelector('.card');
      expect(card.textContent).toContain('comunidade');
    });
  });

  describe('Footer', () => {
    test('has a footer element', () => {
      const footer = document.querySelector('footer');
      expect(footer).not.toBeNull();
    });

    test('footer contains copyright with year and name', () => {
      const footer = document.querySelector('footer');
      expect(footer.textContent).toContain('2024');
      expect(footer.textContent).toContain('UFAD');
    });
  });

  describe('Inline styles', () => {
    test('has a style element in the head', () => {
      const style = document.querySelector('head style');
      expect(style).not.toBeNull();
    });

    test('style defines card class', () => {
      const style = document.querySelector('head style');
      expect(style.textContent).toContain('.card');
    });
  });
});
