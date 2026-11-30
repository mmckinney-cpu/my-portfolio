// Milestone 3: accessible DOM interaction and public API.
const toggle = document.querySelector('#project-toggle');
const grid = document.querySelector('#featured-projects');
if (toggle && grid) {
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    grid.hidden = !grid.hidden;
    toggle.setAttribute('aria-expanded', String(!grid.hidden));
    toggle.textContent = grid.hidden ? 'Show featured projects' : 'Hide featured projects';
  });
}
const loadProfile = document.querySelector('#load-profile');
const profileStatus = document.querySelector('#profile-status');
if (loadProfile && profileStatus) {
  loadProfile.hidden = false;
  loadProfile.addEventListener('click', async () => {
    if (loadProfile.getAttribute('aria-disabled') === 'true') return;
    loadProfile.setAttribute('aria-disabled', 'true');
    profileStatus.textContent = 'Loading GitHub profile…';
    try {
      const response = await fetch('https://api.github.com/users/mmckinney-cpu');
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const profile = await response.json();
      profileStatus.textContent = profile.login + ' has ' + profile.public_repos + ' public repositories on GitHub.';
    } catch (error) {
      profileStatus.textContent = 'Unable to load GitHub data. Please try again later.';
    } finally {
      loadProfile.removeAttribute('aria-disabled');
    }
  });
}
