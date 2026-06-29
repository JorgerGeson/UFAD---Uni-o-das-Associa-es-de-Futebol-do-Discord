const { loadPage } = require('./helpers');

describe('index.html', () => {
  let document;

  beforeAll(() => {
    document = loadPage('index.html');
  });

  describe('HTML structure', () => {
    test('has correct doctype and language attribute', () => {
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
      expect(viewport.getAttribute('content')).toContain('width=device-width');
    });

    test('has a title element with UFAD', () => {
      const title = document.querySelector('title');
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('UFAD');
    });
  });

  describe('Header', () => {
    test('has a header element', () => {
      const header = document.querySelector('header');
      expect(header).not.toBeNull();
    });

    test('header contains h1 with UFAD name', () => {
      const h1 = document.querySelector('header h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent).toContain('UFAD');
      expect(h1.textContent).toContain('União das Associações de Futebol do Discord');
    });
  });

  describe('Navigation', () => {
    test('has a nav element', () => {
      const nav = document.querySelector('nav');
      expect(nav).not.toBeNull();
    });

    test('nav contains links', () => {
      const links = document.querySelectorAll('nav a');
      expect(links.length).toBeGreaterThanOrEqual(2);
    });

    test('has a link to Sobre page', () => {
      const links = Array.from(document.querySelectorAll('nav a'));
      const sobreLink = links.find(a => a.getAttribute('href') === 'Sobre.html');
      expect(sobreLink).toBeDefined();
      expect(sobreLink.textContent).toBe('Sobre');
    });

    test('has a link to ranking page', () => {
      const links = Array.from(document.querySelectorAll('nav a'));
      const rankingLink = links.find(a => a.getAttribute('href') === 'ranking.html');
      expect(rankingLink).toBeDefined();
      expect(rankingLink.textContent).toBe('Ranking');
    });
  });

  describe('Content sections', () => {
    test('has a container div', () => {
      const container = document.querySelector('.container');
      expect(container).not.toBeNull();
    });

    test('has welcome card with id "home"', () => {
      const homeCard = document.querySelector('#home');
      expect(homeCard).not.toBeNull();
      expect(homeCard.classList.contains('card')).toBe(true);
    });

    test('welcome card has h2 heading', () => {
      const h2 = document.querySelector('#home h2');
      expect(h2).not.toBeNull();
      expect(h2.textContent).toContain('Bem-vindo');
    });

    test('has about card with id "about"', () => {
      const aboutCard = document.querySelector('#about');
      expect(aboutCard).not.toBeNull();
      expect(aboutCard.classList.contains('card')).toBe(true);
    });

    test('has teams card with id "teams"', () => {
      const teamsCard = document.querySelector('#teams');
      expect(teamsCard).not.toBeNull();
      expect(teamsCard.classList.contains('card')).toBe(true);
    });

    test('has contact card with id "contact"', () => {
      const contactCard = document.querySelector('#contact');
      expect(contactCard).not.toBeNull();
      expect(contactCard.classList.contains('card')).toBe(true);
    });

    test('has exactly 4 card sections', () => {
      const cards = document.querySelectorAll('.card');
      expect(cards.length).toBe(4);
    });
  });

  describe('Associated countries list', () => {
    test('teams section contains an unordered list', () => {
      const ul = document.querySelector('#teams ul');
      expect(ul).not.toBeNull();
    });

    test('lists exactly 7 countries', () => {
      const items = document.querySelectorAll('#teams ul li');
      expect(items.length).toBe(7);
    });

    test('lists all expected countries', () => {
      const items = Array.from(document.querySelectorAll('#teams ul li'));
      const countries = items.map(li => li.textContent.trim());
      expect(countries).toContain('Açores-Portugal');
      expect(countries).toContain('Canadá');
      expect(countries).toContain('Estados Unidos');
      expect(countries).toContain('México');
      expect(countries).toContain('País da Gama');
      expect(countries).toContain('Polândia');
      expect(countries).toContain('Suname');
    });
  });

  describe('Contact section', () => {
    test('contains email address', () => {
      const contactCard = document.querySelector('#contact');
      expect(contactCard.textContent).toContain('contato@ufad.com');
    });
  });

  describe('Footer', () => {
    test('has a footer element', () => {
      const footer = document.querySelector('footer');
      expect(footer).not.toBeNull();
    });

    test('footer contains copyright text', () => {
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

    test('style contains body rules', () => {
      const style = document.querySelector('head style');
      expect(style.textContent).toContain('body');
    });

    test('style contains header rules', () => {
      const style = document.querySelector('head style');
      expect(style.textContent).toContain('header');
    });

    test('style contains nav rules', () => {
      const style = document.querySelector('head style');
      expect(style.textContent).toContain('nav');
    });
  });
});
