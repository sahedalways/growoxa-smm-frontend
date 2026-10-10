/* Platform detail data and renderer for the dedicated service-list route. */
(() => {
  const platformData = {
    youtube: {
      name: 'YouTube', mark: 'YT', color: '#ff3030', ink: '#ffffff',
      description: 'Explore channel-focused services for video creators and growing communities.',
      services: [
        { name: 'Subscribers', type: 'Audience', rate: 0.32, description: 'Illustrative audience option for a YouTube channel.' },
        { name: 'Views', type: 'Views & plays', rate: 0.44, description: 'Illustrative view option for eligible public videos.' },
        { name: 'Likes', type: 'Engagement', rate: 0.60, description: 'Illustrative engagement option for public video content.' },
      ],
    },
    facebook: {
      name: 'Facebook', mark: 'f', color: '#1877f2', ink: '#ffffff',
      description: 'Find platform-focused services for pages, creators, and communities.',
      services: [
        { name: 'Followers', type: 'Audience', rate: 0.24, description: 'Illustrative audience option for a Facebook profile or page.' },
        { name: 'Page likes', type: 'Engagement', rate: 0.29, description: 'Illustrative engagement option for an eligible public page.' },
        { name: 'Post reach', type: 'Views & plays', rate: 0.18, description: 'Illustrative reach option for eligible public posts.' },
      ],
    },
    instagram: {
      name: 'Instagram', mark: 'IG', color: '#d94d83', ink: '#ffffff',
      description: 'Browse creator and brand services for a visual-first social presence.',
      services: [
        { name: 'Followers', type: 'Audience', rate: 1.20, description: 'Illustrative audience option for an Instagram profile.' },
        { name: 'Likes', type: 'Engagement', rate: 0.19, description: 'Illustrative engagement option for eligible public posts.' },
        { name: 'Reels views', type: 'Views & plays', rate: 0.33, description: 'Illustrative view option for eligible public Reels.' },
      ],
    },
    tiktok: {
      name: 'TikTok', mark: 'TT', color: '#1a2028', ink: '#ffffff',
      description: 'Explore options built for short-form creators and video campaigns.',
      services: [
        { name: 'Followers', type: 'Audience', rate: 0.27, description: 'Illustrative audience option for a TikTok profile.' },
        { name: 'Likes', type: 'Engagement', rate: 0.38, description: 'Illustrative engagement option for eligible public videos.' },
        { name: 'Video views', type: 'Views & plays', rate: 0.21, description: 'Illustrative view option for eligible public videos.' },
      ],
    },
    telegram: {
      name: 'Telegram', mark: 'TG', color: '#229ed9', ink: '#ffffff',
      description: 'Discover channel and community services for your next campaign.',
      services: [
        { name: 'Members', type: 'Audience', rate: 0.29, description: 'Illustrative audience option for a Telegram channel or group.' },
        { name: 'Reactions', type: 'Engagement', rate: 0.55, description: 'Illustrative engagement option for eligible public posts.' },
        { name: 'Post views', type: 'Views & plays', rate: 0.42, description: 'Illustrative view option for eligible public posts.' },
      ],
    },
    x: {
      name: 'X / Twitter', mark: 'X', color: '#272b30', ink: '#ffffff',
      description: 'Browse services for building an audience and joining conversations.',
      services: [
        { name: 'Followers', type: 'Audience', rate: 0.38, description: 'Illustrative audience option for an X profile.' },
        { name: 'Likes', type: 'Engagement', rate: 0.24, description: 'Illustrative engagement option for eligible public posts.' },
        { name: 'Reposts', type: 'Engagement', rate: 0.31, description: 'Illustrative engagement option for eligible public posts.' },
      ],
    },
    linkedin: {
      name: 'LinkedIn', mark: 'in', color: '#0a66c2', ink: '#ffffff',
      description: 'Find professional-network services for profiles, pages, and posts.',
      services: [
        { name: 'Followers', type: 'Audience', rate: 0.46, description: 'Illustrative audience option for a LinkedIn profile or page.' },
        { name: 'Reactions', type: 'Engagement', rate: 0.28, description: 'Illustrative engagement option for eligible public posts.' },
        { name: 'Page views', type: 'Views & plays', rate: 0.38, description: 'Illustrative view option for a LinkedIn page.' },
      ],
    },
    discord: {
      name: 'Discord', mark: 'DS', color: '#5865f2', ink: '#ffffff',
      description: 'Explore community-focused services for servers and members.',
      services: [
        { name: 'Members', type: 'Audience', rate: 0.55, description: 'Illustrative audience option for a Discord server.' },
        { name: 'Reactions', type: 'Engagement', rate: 0.32, description: 'Illustrative engagement option for eligible messages.' },
        { name: 'Server joins', type: 'Audience', rate: 0.65, description: 'Illustrative community growth option for a server.' },
      ],
    },
    spotify: {
      name: 'Spotify', mark: '♪', color: '#1db954', ink: '#06140b',
      description: 'Browse music and artist services for tracks, releases, and profiles.',
      services: [
        { name: 'Followers', type: 'Audience', rate: 0.45, description: 'Illustrative audience option for an artist profile.' },
        { name: 'Plays', type: 'Views & plays', rate: 0.75, description: 'Illustrative play option for eligible tracks.' },
        { name: 'Monthly listeners', type: 'Views & plays', rate: 1.20, description: 'Illustrative listener option for eligible artist profiles.' },
      ],
    },
    twitch: {
      name: 'Twitch', mark: 'TW', color: '#9146ff', ink: '#ffffff',
      description: 'Find streaming services for live creators and their communities.',
      services: [
        { name: 'Followers', type: 'Audience', rate: 0.62, description: 'Illustrative audience option for a Twitch channel.' },
        { name: 'Live views', type: 'Views & plays', rate: 0.92, description: 'Illustrative view option for eligible live streams.' },
        { name: 'Video views', type: 'Views & plays', rate: 0.88, description: 'Illustrative view option for eligible channel videos.' },
      ],
    },
    soundcloud: {
      name: 'SoundCloud', mark: 'SC', color: '#ff6b16', ink: '#ffffff',
      description: 'Explore audio and artist services for tracks, albums, and profiles.',
      services: [
        { name: 'Followers', type: 'Audience', rate: 0.52, description: 'Illustrative audience option for a SoundCloud profile.' },
        { name: 'Likes', type: 'Engagement', rate: 0.37, description: 'Illustrative engagement option for eligible tracks.' },
        { name: 'Plays', type: 'Views & plays', rate: 0.41, description: 'Illustrative play option for eligible tracks.' },
      ],
    },
  };

  const content = document.querySelector('#platform-detail-content');
  const unavailable = document.querySelector('#platform-detail-unavailable');
  const serviceSection = document.querySelector('#platform-service-section');
  const signupSection = document.querySelector('#platform-detail-signup');
  const title = document.querySelector('#platform-detail-title');
  const description = document.querySelector('#platform-detail-description');
  const mark = document.querySelector('#platform-detail-mark');
  const breadcrumb = document.querySelector('#platform-detail-breadcrumb');
  const serviceTitleName = document.querySelector('#platform-services-title-name');
  const serviceCount = document.querySelector('#platform-service-count');
  const serviceGrid = document.querySelector('#platform-service-grid');
  const registerLink = document.querySelector('#platform-detail-register');

  if (!content || !unavailable || !serviceSection || !signupSection || !title || !description || !mark || !breadcrumb || !serviceTitleName || !serviceCount || !serviceGrid || !registerLink) return;

  const requestedPlatform = new URLSearchParams(window.location.search).get('platform')?.toLocaleLowerCase();
  const platform = requestedPlatform ? platformData[requestedPlatform] : null;

  if (!platform) {
    unavailable.hidden = false;
    content.hidden = true;
    serviceSection.hidden = true;
    signupSection.hidden = true;
    document.title = 'Platform Not Found | PulseGrow';
    return;
  }

  const makeElement = (tagName, className, text) => {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const makeServiceCard = (service) => {
    const card = makeElement('article', 'platform-service-card');
    card.setAttribute('role', 'listitem');

    const top = makeElement('div', 'platform-service-card-top');
    const category = makeElement('span', 'platform-service-category', service.type);
    const markWrap = makeElement('span', 'platform-service-platform-mark', platform.mark);
    markWrap.setAttribute('aria-hidden', 'true');
    markWrap.style.setProperty('--platform-color', platform.color);
    markWrap.style.setProperty('--platform-ink', platform.ink);
    top.append(category, markWrap);

    const heading = makeElement('h3', 'platform-service-name', service.name);
    const copy = makeElement('p', 'platform-service-description', service.description);

    const rate = makeElement('div', 'platform-service-rate');
    const rateCopy = makeElement('div', 'platform-service-rate-copy', 'Example rate');
    const rateValueWrap = makeElement('div', 'platform-service-rate-value-wrap');
    const rateValue = makeElement('strong', 'platform-service-rate-value', `$${service.rate.toFixed(2)}`);
    const rateUnit = makeElement('span', 'platform-service-rate-unit', 'per 1,000');
    rateValueWrap.append(rateValue, rateUnit);
    rate.append(rateCopy, rateValueWrap);

    const link = makeElement('a', 'platform-service-link');
    link.href = '/register/';
    link.setAttribute('aria-label', `Create an account to explore ${platform.name} ${service.name.toLocaleLowerCase()}`);
    link.append(makeElement('span', '', 'Explore service'), makeElement('span', 'platform-service-link-arrow', '↗'));

    card.append(top, heading, copy, rate, link);
    return card;
  };

  mark.textContent = platform.mark;
  mark.style.setProperty('--platform-color', platform.color);
  mark.style.setProperty('--platform-ink', platform.ink);
  title.textContent = `${platform.name} services`;
  description.textContent = platform.description;
  breadcrumb.textContent = platform.name;
  serviceTitleName.textContent = platform.name;
  serviceCount.textContent = `${platform.services.length} example services`;
  serviceGrid.setAttribute('aria-label', `Example services for ${platform.name}`);
  serviceGrid.replaceChildren(...platform.services.map(makeServiceCard));
  registerLink.setAttribute('aria-label', `Create an account to explore ${platform.name} services`);

  const pageTitle = `${platform.name} Services | PulseGrow`;
  document.title = pageTitle;
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', pageTitle);
  document.querySelector('meta[name="description"]')?.setAttribute('content', `${platform.description} View illustrative ${platform.name} service options in the PulseGrow panel.`);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', `${platform.description} View illustrative options in the PulseGrow panel.`);

  content.hidden = false;
  unavailable.hidden = true;
  serviceSection.hidden = false;
  signupSection.hidden = false;
})();
