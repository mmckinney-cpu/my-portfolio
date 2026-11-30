// 1. Update visible content when a button is clicked.
const greeting = document.querySelector('#greeting');
const greetingButton = document.querySelector('#greeting-button');
let alternateGreeting = false;

greetingButton.addEventListener('click', () => {
  alternateGreeting = !alternateGreeting;
  greeting.textContent = alternateGreeting
    ? 'Thanks for exploring my JavaScript demo!'
    : 'Welcome to my portfolio!';
});

// 2. Update a CSS class and text as the visitor types.
const previewInput = document.querySelector('#preview-input');
const preview = document.querySelector('#preview');

previewInput.addEventListener('input', () => {
  const text = previewInput.value.trim();
  preview.classList.toggle('active', text.length > 0);
  preview.textContent = text || 'Your text will appear here.';
});

// 3. Create, append and remove list items.
const skillsForm = document.querySelector('#skills-form');
const skillInput = document.querySelector('#skill-input');
const skillsList = document.querySelector('#skills-list');
const skillsStatus = document.querySelector('#skills-status');

function addSkill(skill) {
  const listItem = document.createElement('li');
  const skillLabel = document.createElement('span');
  const removeButton = document.createElement('button');

  skillLabel.textContent = skill;
  removeButton.type = 'button';
  removeButton.className = 'button';
  removeButton.textContent = 'Remove';
  removeButton.setAttribute('aria-label', 'Remove ' + skill);

  removeButton.addEventListener('click', () => {
    listItem.remove();
    skillsStatus.textContent = skill + ' removed.';
    skillInput.focus();
  });

  listItem.appendChild(skillLabel);
  listItem.appendChild(removeButton);
  skillsList.appendChild(listItem);
}

['HTML', 'CSS', 'JavaScript'].forEach(addSkill);

skillsForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const skill = skillInput.value.trim();
  if (!skill) {
    skillsStatus.textContent = 'Please enter a skill.';
    skillInput.focus();
    return;
  }
  addSkill(skill);
  skillsStatus.textContent = skill + ' added.';
  skillInput.value = '';
  skillInput.focus();
});
