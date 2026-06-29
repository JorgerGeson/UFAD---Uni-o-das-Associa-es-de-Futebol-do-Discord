const { loadPage } = require('./helpers');

describe('Cross-page consistency', () => {
  let indexDoc, rankingDoc, sobreDoc;

  beforeAll(() => {
    indexDoc = loadPage('index.html');
    rankingDoc = loadPage('ranking.html');
    sobreDoc = loadPage('Sobre.html');
  });

  describe('Common HTML requirements', () => {
    const pages = ['index.html', 'ranking.html', 'Sobre.html'];

    test.each(pages)('%s has lang="pt-BR"', (page) => {
      const doc = loadPage(page);
      expect(doc.documentElement.getAttribute('lang')).toBe('pt-BR');
    });

    test.each(pages)('%s has UTF-8 charset', (page) => {
      const doc = loadPage(page);
      const charset = doc.querySelector('meta[charset]');
      expect(charset).not.toBeNull();
      expect(charset.getAttribute('charset')).toBe('UTF-8');
    });

    test.each(pages)('%s has viewport meta tag', (page) => {
      const doc = loadPage(page);
      const viewport = doc.querySelector('meta[name="viewport"]');
      expect(viewport).not.toBeNull();
    });

    test.each(pages)('%s has a title element', (page) => {
      const doc = loadPage(page);
      const title = doc.querySelector('title');
      expect(title).not.toBeNull();
      expect(title.textContent.length).toBeGreaterThan(0);
    });
  });

  describe('Consistent header', () => {
    test('all pages have the same h1 text', () => {
      const h1Index = indexDoc.querySelector('header h1').textContent;
      const h1Ranking = rankingDoc.querySelector('header h1').textContent;
      const h1Sobre = sobreDoc.querySelector('header h1').textContent;
      expect(h1Index).toBe(h1Ranking);
      expect(h1Ranking).toBe(h1Sobre);
    });

    test('all pages have a header element', () => {
      expect(indexDoc.querySelector('header')).not.toBeNull();
      expect(rankingDoc.querySelector('header')).not.toBeNull();
      expect(sobreDoc.querySelector('header')).not.toBeNull();
    });
  });

  describe('Consistent footer', () => {
    test('all pages have a footer element', () => {
      expect(indexDoc.querySelector('footer')).not.toBeNull();
      expect(rankingDoc.querySelector('footer')).not.toBeNull();
      expect(sobreDoc.querySelector('footer')).not.toBeNull();
    });

    test('all pages have the same footer text', () => {
      const footerIndex = indexDoc.querySelector('footer').textContent.trim();
      const footerRanking = rankingDoc.querySelector('footer').textContent.trim();
      const footerSobre = sobreDoc.querySelector('footer').textContent.trim();
      expect(footerIndex).toBe(footerRanking);
      expect(footerRanking).toBe(footerSobre);
    });
  });

  describe('Navigation presence', () => {
    test('all pages have a nav element', () => {
      expect(indexDoc.querySelector('nav')).not.toBeNull();
      expect(rankingDoc.querySelector('nav')).not.toBeNull();
      expect(sobreDoc.querySelector('nav')).not.toBeNull();
    });

    test('all pages have at least 2 navigation links', () => {
      expect(indexDoc.querySelectorAll('nav a').length).toBeGreaterThanOrEqual(2);
      expect(rankingDoc.querySelectorAll('nav a').length).toBeGreaterThanOrEqual(2);
      expect(sobreDoc.querySelectorAll('nav a').length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Shared structural elements', () => {
    test('all pages have a .container div', () => {
      expect(indexDoc.querySelector('.container')).not.toBeNull();
      expect(rankingDoc.querySelector('.container')).not.toBeNull();
      expect(sobreDoc.querySelector('.container')).not.toBeNull();
    });

    test('all pages have at least one .card element', () => {
      expect(indexDoc.querySelectorAll('.card').length).toBeGreaterThanOrEqual(1);
      expect(rankingDoc.querySelectorAll('.card').length).toBeGreaterThanOrEqual(1);
      expect(sobreDoc.querySelectorAll('.card').length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('Inline styles consistency', () => {
    test('all pages have inline style elements', () => {
      expect(indexDoc.querySelector('head style')).not.toBeNull();
      expect(rankingDoc.querySelector('head style')).not.toBeNull();
      expect(sobreDoc.querySelector('head style')).not.toBeNull();
    });

    test('all pages define body styling', () => {
      const pages = [indexDoc, rankingDoc, sobreDoc];
      pages.forEach(doc => {
        const style = doc.querySelector('head style');
        expect(style.textContent).toContain('body');
      });
    });

    test('all pages define header styling', () => {
      const pages = [indexDoc, rankingDoc, sobreDoc];
      pages.forEach(doc => {
        const style = doc.querySelector('head style');
        expect(style.textContent).toContain('header');
      });
    });

    test('all pages define footer styling', () => {
      const pages = [indexDoc, rankingDoc, sobreDoc];
      pages.forEach(doc => {
        const style = doc.querySelector('head style');
        expect(style.textContent).toContain('footer');
      });
    });
  });

  describe('Country data consistency', () => {
    test('ranking countries match the countries listed on index page', () => {
      const indexItems = Array.from(indexDoc.querySelectorAll('#teams ul li'));
      const indexCountries = indexItems.map(li => li.textContent.trim()).sort();

      const rankingRows = Array.from(rankingDoc.querySelectorAll('table tr')).slice(1);
      const rankingCountries = rankingRows.map(row =>
        row.querySelectorAll('td')[1].textContent.trim()
      ).sort();

      expect(indexCountries).toEqual(rankingCountries);
    });

    test('both pages list exactly 7 countries', () => {
      const indexCount = indexDoc.querySelectorAll('#teams ul li').length;
      const rankingRows = rankingDoc.querySelectorAll('table tr').length - 1;
      expect(indexCount).toBe(7);
      expect(rankingRows).toBe(7);
    });
  });
});
