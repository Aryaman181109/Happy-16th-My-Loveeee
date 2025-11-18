// Password check for message page
function checkPassword(){
  const correct = "181109";
  const val = document.getElementById('pwd').value;
  const err = document.getElementById('err');
  const secret = document.getElementById('secret');
  if(val === correct){
    err.textContent = '';
    secret.style.display = 'block';
    secret.setAttribute('aria-hidden','false');
    secret.scrollIntoView({behavior:'smooth', block:'center'});
  } else {
    err.textContent = 'Wrong password. Try again.';
    secret.style.display = 'none';
    secret.setAttribute('aria-hidden','true');
  }
}
