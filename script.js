const $ = id => document.getElementById(id);
document.querySelectorAll('[data-k]').forEach(el => el.textContent = PARTY[el.dataset.k]);
if (PARTY.mapUrl) $('map').href = PARTY.mapUrl; else $('map').hidden = true;

const form = $('form'), f = form.elements;
$('open').onclick = () => $('dlg').showModal();
$('close').onclick = () => $('dlg').close();
form.onchange = () => $('counts').hidden = f.attend.value === 'no';

function check(d) {
  if (!d.child || !d.parent) return "Please tell us both names 😊";
  const digits = d.phone.replace(/\D/g, '').length;
  if (!/^\+?[\d\s()-]+$/.test(d.phone) || digits < 7 || digits > 15) return "Please enter a valid phone number.";
  if (!d.attend) return "Please choose whether you're joining us.";
  if (d.attend === 'yes' && ![d.adults, d.children].every(n => /^\d+$/.test(n) && +n <= 20))
    return "Adults and children must be whole numbers from 0 to 20.";
  return "";
}

let busy = false;
form.onsubmit = async e => {
  e.preventDefault();
  if (busy) return;
  const d = { attend: f.attend.value };
  ['child','parent','phone','adults','children','notes','website'].forEach(k => d[k] = f[k].value.trim());
  if (d.attend === 'no') d.adults = d.children = '0';
  $('err').textContent = check(d);
  if ($('err').textContent) return;
  busy = true; $('send').disabled = true; $('send').textContent = 'Sending…';
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
  try {
    if (!PARTY.scriptUrl) throw new Error('not connected');
    // URLSearchParams avoids a CORS preflight, which Apps Script cannot answer
    const res = await fetch(PARTY.scriptUrl, { method: 'POST', body: new URLSearchParams(d), signal: stop.signal });
    const out = await res.json();
    if (!out.ok) throw new Error(out.error);
    form.hidden = true; $('done').hidden = false;
    $('done').textContent = out.duplicate
      ? "We already have an RSVP for this name and number. To change it, please message Kanish's parents."
      : d.attend === 'yes' ? "Hooray! 🎉 Your seats on Kanish's train are saved. See you there!"
      : "Thank you for letting us know. We'll miss you! ❤️";
    if (d.attend === 'yes') confetti();
  } catch (x) {
    $('err').textContent = "Your RSVP didn't go through. Your answers are still here, so please try again.";
    busy = false; $('send').disabled = false; $('send').textContent = 'Send RSVP';
  } finally { clearTimeout(timer); }
};

function confetti() {
  for (let i = 0; i < 50; i++) {
    const s = document.createElement('span');
    s.className = 'bit';
    s.style.cssText = `left:${Math.random()*100}%;background:hsl(${i*47},85%,70%);animation-delay:${Math.random()}s`;
    $('dlg').append(s);
    setTimeout(() => s.remove(), 6000);
  }
}
