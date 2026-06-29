const { loadPage } = require('./helpers');

describe('ranking.html', () => {
  let document;

  beforeAll(() => {
    document = loadPage('ranking.html');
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

    test('has a title element containing Ranking and UFAD', () => {
      const title = document.querySelector('title');
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('Ranking');
      expect(title.textContent).toContain('UFAD');
    });
  });

  describe('Header', () => {
    test('has a header with h1', () => {
      const h1 = document.querySelector('header h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent).toContain('UFAD');
    });
  });

  describe('Navigation', () => {
    test('has nav element with links', () => {
      const links = document.querySelectorAll('nav a');
      expect(links.length).toBeGreaterThanOrEqual(2);
    });

    test('has a link back to Home', () => {
      const links = Array.from(document.querySelectorAll('nav a'));
      const homeLink = links.find(a => a.getAttribute('href') === 'index.html');
      expect(homeLink).toBeDefined();
      expect(homeLink.textContent).toBe('Home');
    });

    test('has a link to Sobre page', () => {
      const links = Array.from(document.querySelectorAll('nav a'));
      const sobreLink = links.find(a =>
        a.getAttribute('href').toLowerCase() === 'sobre.html'
      );
      expect(sobreLink).toBeDefined();
    });
  });

  describe('Ranking table', () => {
    test('has a table element', () => {
      const table = document.querySelector('table');
      expect(table).not.toBeNull();
    });

    test('table has header row with Posição, País, Pontos', () => {
      const headers = document.querySelectorAll('table th');
      expect(headers.length).toBe(3);
      expect(headers[0].textContent).toBe('Posição');
      expect(headers[1].textContent).toBe('País');
      expect(headers[2].textContent).toBe('Pontos');
    });

    test('table has 7 data rows (one per country)', () => {
      const rows = document.querySelectorAll('table tr');
      // 1 header row + 7 data rows = 8 total
      expect(rows.length).toBe(8);
    });

    test('positions are sequential from 1 to 7', () => {
      const rows = Array.from(document.querySelectorAll('table tr')).slice(1);
      rows.forEach((row, index) => {
        const cells = row.querySelectorAll('td');
        expect(cells[0].textContent.trim()).toBe(String(index + 1));
      });
    });

    test('first place is Estados Unidos', () => {
      const firstDataRow = document.querySelectorAll('table tr')[1];
      const cells = firstDataRow.querySelectorAll('td');
      expect(cells[1].textContent.trim()).toBe('Estados Unidos');
    });

    test('last place is Suname', () => {
      const rows = document.querySelectorAll('table tr');
      const lastRow = rows[rows.length - 1];
      const cells = lastRow.querySelectorAll('td');
      expect(cells[1].textContent.trim()).toBe('Suname');
    });

    test('points are in descending order', () => {
      const rows = Array.from(document.querySelectorAll('table tr')).slice(1);
      const points = rows.map(row => {
        const pointsText = row.querySelectorAll('td')[2].textContent.trim();
        return parseFloat(pointsText.replace(',', '.'));
      });
      for (let i = 0; i < points.length - 1; i++) {
        expect(points[i]).toBeGreaterThanOrEqual(points[i + 1]);
      }
    });

    test('all countries from the ranking are present', () => {
      const rows = Array.from(document.querySelectorAll('table tr')).slice(1);
      const countries = rows.map(row =>
        row.querySelectorAll('td')[1].textContent.trim()
      );
      expect(countries).toContain('Estados Unidos');
      expect(countries).toContain('Polândia');
      expect(countries).toContain('País da Gama');
      expect(countries).toContain('Açores-Portugal');
      expect(countries).toContain('México');
      expect(countries).toContain('Canadá');
      expect(countries).toContain('Suname');
    });

    test('each row has exactly 3 cells', () => {
      const rows = Array.from(document.querySelectorAll('table tr')).slice(1);
      rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        expect(cells.length).toBe(3);
      });
    });

    test('points values are valid numbers', () => {
      const rows = Array.from(document.querySelectorAll('table tr')).slice(1);
      rows.forEach(row => {
        const pointsText = row.querySelectorAll('td')[2].textContent.trim();
        const value = parseFloat(pointsText.replace(',', '.'));
        expect(value).not.toBeNaN();
        expect(value).toBeGreaterThanOrEqual(0);
      });
    });
  });

  describe('Ranking card', () => {
    test('has ranking section with id "ranking"', () => {
      const ranking = document.querySelector('#ranking');
      expect(ranking).not.toBeNull();
    });

    test('ranking section has h2 heading', () => {
      const h2 = document.querySelector('#ranking h2');
      expect(h2).not.toBeNull();
      expect(h2.textContent).toContain('Ranking');
    });

    test('ranking section has card class', () => {
      const ranking = document.querySelector('#ranking');
      expect(ranking.classList.contains('card')).toBe(true);
    });
  });

  describe('Footer', () => {
    test('has a footer element', () => {
      const footer = document.querySelector('footer');
      expect(footer).not.toBeNull();
    });

    test('footer contains copyright info', () => {
      const footer = document.querySelector('footer');
      expect(footer.textContent).toContain('2024');
      expect(footer.textContent).toContain('UFAD');
    });
  });

  describe('Inline styles', () => {
    test('has table styling rules', () => {
      const style = document.querySelector('head style');
      expect(style).not.toBeNull();
      expect(style.textContent).toContain('table');
    });

    test('has alternating row styling', () => {
      const style = document.querySelector('head style');
      expect(style.textContent).toContain('nth-child');
    });
  });
});
