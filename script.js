(() => {
  const languageButton = document.querySelector('.language-toggle');
  const languageLabel = document.querySelector('.language-label');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');
  const year = document.querySelector('#year');

  function setLanguage(language) {
    const isChinese = language === 'zh';
    document.documentElement.lang = isChinese ? 'zh-Hans' : 'en';

    document.querySelectorAll('[data-en][data-zh]').forEach((element) => {
      element.innerHTML = isChinese ? element.dataset.zh : element.dataset.en;
    });

    languageLabel.textContent = isChinese ? 'EN' : '中文';
    languageButton.setAttribute('aria-pressed', String(isChinese));
    languageButton.setAttribute('aria-label', isChinese ? 'Switch language to English' : '切换至中文');
    document.title = isChinese
      ? 'Mamasak.pg — 用心制作，温暖每一餐。'
      : 'Mamasak.pg — A Heartwarming Bento, Made with Love';
  }

  languageButton.addEventListener('click', () => {
    const nextLanguage = document.documentElement.lang.startsWith('zh') ? 'en' : 'zh';
    setLanguage(nextLanguage);
  });

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
      navigation.classList.remove('is-open');
    });
  });

  year.textContent = new Date().getFullYear();
})();
