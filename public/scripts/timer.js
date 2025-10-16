let time = 15;
const timer = setInterval(() => {
  time--;
  document.getElementById('timer').textContent = time;
  if (time <= 0) {
    clearInterval(timer);
    document.querySelector('form').submit();
  }
}, 1000);