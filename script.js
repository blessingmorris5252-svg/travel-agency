// ===== 1. PACKAGE FILTER BY REGION =====
const filterButtons = document.querySelectorAll('.filter-btn');
const packages = document.querySelectorAll('.package');
const statusText = document.getElementById('filter-status');

function filterPackages(region) {
  let shown = 0;

  packages.forEach(function (card) {
    // A card matches when "all" is chosen or its data-region equals the chosen region
    const matches = region === 'all' || card.dataset.region === region;
    card.classList.toggle('hidden', !matches);
    if (matches) shown++;
  });

  // Update the active button and tell screen readers which one is pressed
  filterButtons.forEach(function (btn) {
    const isActive = btn.dataset.region === region;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive);
  });

  // Show how many packages are visible
  statusText.textContent = shown === 0
    ? 'No packages in this region yet. Contact us for a custom trip.'
    : 'Showing ' + shown + (shown === 1 ? ' package' : ' packages');
}

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterPackages(btn.dataset.region);
  });
});

filterPackages('all'); // run once on page load


// ===== 2. "ENQUIRE" BUTTONS PRE-FILL THE FORM =====
document.querySelectorAll('.enquire-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    document.getElementById('package').value = btn.dataset.package;
    document.getElementById('enquiry').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('name').focus({ preventScroll: true });
  });
});


// ===== 3. ENQUIRY FORM VALIDATION =====
const form = document.getElementById('enquiry-form');
const success = document.getElementById('form-success');

function setError(id, message) {
  document.getElementById('err-' + id).textContent = message;
  document.getElementById(id).closest('.field').classList.toggle('invalid', message !== '');
  return message === '';
}

form.addEventListener('submit', function (event) {
  event.preventDefault(); // stop the page from reloading
  success.textContent = '';

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const pack = form.package.value;
  const travellers = Number(form.travellers.value);

  // Each check returns true when the field is valid
  const results = [
    setError('name', name.length < 2 ? 'Enter your full name.' : ''),
    setError('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Enter a valid email address.'),
    setError('package', pack === '' ? 'Choose a package or Custom trip.' : ''),
    setError('travellers', travellers < 1 || travellers > 30 ? 'Enter a number from 1 to 30.' : '')
  ];

  if (results.every(Boolean)) {
    // A real site would send the data to a server here (fetch, or a form service)
    success.textContent = 'Thank you, ' + name.split(' ')[0] + '. We have your enquiry about ' + pack + ' and will reply by email within one working day.';
    form.reset();
    form.travellers.value = 2;
  }
});


// ===== 4. FOOTER YEAR =====
document.getElementById('year').textContent = new Date().getFullYear();