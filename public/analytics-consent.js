(() => {
  const measurementId = 'G-HXM22WWPKP';
  const preferenceKey = 'phathatluang-analytics-consent';
  const disableKey = `ga-disable-${measurementId}`;
  const banner = document.querySelector('[data-analytics-consent="banner"]');
  const settings = document.querySelector('[data-analytics-consent="settings"]');
  const status = (settings || banner)?.querySelector('[data-analytics-status]');
  let tagStarted = false;
  let storageUnavailable = false;

  function readChoice() {
    try {
      const choice = localStorage.getItem(preferenceKey);
      storageUnavailable = false;
      if (choice === 'granted' || choice === 'denied') return choice;
    } catch {
      storageUnavailable = true;
    }
    return null;
  }

  function startAnalytics() {
    if (tagStarted) return;
    tagStarted = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(script);
  }

  function clearAnalyticsCookies() {
    const projectDomains = ['phathatluang.com', 'phathatluang.pages.dev'];
    const domains = ['', location.hostname, ...projectDomains.filter((domain) => location.hostname.endsWith(`.${domain}`))];
    for (const name of ['_ga', `_ga_${measurementId.slice(2)}`]) {
      for (const domain of domains) {
        document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ''}`;
      }
    }
  }

  function applyChoice(choice) {
    const allowed = choice === 'granted';
    window[disableKey] = !allowed;
    if (allowed) startAnalytics();
    else clearAnalyticsCookies();

    if (banner) banner.hidden = Boolean(settings || choice || storageUnavailable);
    if (status) {
      const state = storageUnavailable ? 'unavailable' : allowed ? 'enabled' : 'disabled';
      status.textContent = status.dataset[state];
    }
    // Discard any already loaded tag when withdrawing consent, including in another tab.
    if (!allowed && tagStarted) location.reload();
  }

  function refreshChoice() {
    applyChoice(readChoice());
  }

  for (const actions of document.querySelectorAll('[data-analytics-actions]')) {
    actions.hidden = false;
    actions.addEventListener('click', (event) => {
      const choice = event.target.closest('button[data-analytics-choice]')?.dataset.analyticsChoice;
      if (!choice) return;
      try {
        localStorage.setItem(preferenceKey, choice);
      } catch {
        storageUnavailable = true;
        window[disableKey] = true;
        clearAnalyticsCookies();
        if (status) {
          status.hidden = false;
          status.textContent = status.dataset.unavailable;
        }
        return;
      }
      refreshChoice();
    });
  }

  window.addEventListener('storage', (event) => {
    if (event.key === preferenceKey || event.key === null) refreshChoice();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) refreshChoice();
  });
  refreshChoice();
})();
