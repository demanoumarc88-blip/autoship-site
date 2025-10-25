document.getElementById('trackBtn').addEventListener('click', async function (e) {
  e.preventDefault();
  const tn = document.getElementById('tn').value.trim();
  const out = document.getElementById('trackResult');
  if (!tn) { out.innerText = 'Please enter a tracking number.'; return; }
  out.innerHTML = '<div>Looking up <strong>' + tn + '</strong> ...</div>';
  setTimeout(()=>{
    out.innerHTML = '<div><strong>Status:</strong> In transit<br/><small>Last update: 2025-10-24 10:12 UTC</small></div>';
  }, 800);
});

document.getElementById('sendBtn').addEventListener('click', async function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const out = document.getElementById('contactResult');
  if (!name || !email || !message) { out.innerText = 'Please fill all fields.'; return; }
  out.innerText = 'Sending...';
  setTimeout(()=>{
    out.innerText = 'Message sent — we will contact you soon.';
    document.getElementById('contactForm').reset();
  }, 900);
});
