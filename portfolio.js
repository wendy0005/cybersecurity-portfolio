const menu = document.querySelector('#menu');
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

function onSelection(selector, update) {
  const buttons = document.querySelectorAll(selector);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      update(button.textContent);
    });
  }
}

const output = document.querySelector('#output');
const profile = {
  whoami: output.querySelector('p').innerHTML,
  focus: 'Reading sign-in logs and deciding when an alert needs a closer look.',
  projects: '<a href="#projects">Explore four sign-in events</a><br><a href="#roadmap">See my planned labs</a>',
  certs: '<a href="#certifications">GitHub Foundations</a><br>Earned July 16, 2026.'
};
onSelection('.commands button', command => {
  output.querySelector('strong').textContent = '>> ' + command;
  output.querySelector('p').innerHTML = profile[command];
});

const finding = document.querySelector('#finding');
const analysisBySource = {
  'All events': [finding.querySelector('h3').textContent, finding.querySelector('p').textContent],
  '192.0.2.17': [
    'Three failures in 34 seconds',
    'None of the sign-ins from this address succeeded in the sample. A mistyped password could explain the pattern. Check earlier records and other accounts for the same source.'
  ],
  '192.0.2.42': [
    'Success from another address',
    'The account signed in from this address 15 seconds after the last failure. A change of network can also change an IP address, so the records alone cannot identify the person or device.'
  ]
};
onSelection('.filters button', source => {
  for (const row of document.querySelectorAll('tbody tr')) {
    row.hidden = source !== 'All events' && row.cells[1].textContent !== source;
  }
  const [title, explanation] = analysisBySource[source];
  finding.querySelector('h3').textContent = title;
  finding.querySelector('p').textContent = explanation;
});
