// Typing Effect
const text = 'Front-End Developer';
let i = 0;
function typing() {
  if (i < text.length) {
    document.getElementById('typing').innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 100);
  }
}
typing();

// Dark Mode
const toggleBtn = document.getElementById('themeToggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem(
    'theme',
    document.body.classList.contains('dark') ? 'dark' : 'light',
  );
});
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}

// Contact Form EmailJS
const form = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  emailjs
    .send('service_kstc83e', 'template_xtymdv9', {
      from_name: name,
      from_email: email,
      message: message,
    })
    .then(
      function (response) {
        successMessage.style.color = 'green';
        successMessage.innerText = 'Message sent successfully! ✅';
        form.reset();
      },
      function (error) {
        successMessage.style.color = 'red';
        successMessage.innerText = 'Oops! Something went wrong.';
      },
    );
});
