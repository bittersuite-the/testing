const btnCheck = document.querySelector('#check');

btnCheck.addEventListener('click', function () {
  if (!confirm('Are you sure that you want to submit all your questions?')) return;

  const questions = document.querySelectorAll('.question');
  let correct = 0;

  questions.forEach(q => {
    const selected = q.querySelector("input[type='radio']:checked");
    if (!selected) return;

    // label идёт сразу после input в твоём HTML, поэтому можно взять nextElementSibling
    const label = selected.nextElementSibling;
    if (label && label.dataset.correct === 'true') {
      correct++;
    }
  });

  const total = questions.length;
  const percent = Math.round((correct / total) * 100);

  const res = document.querySelector('#resultNafic');
  res.textContent = `Your result is ${correct} / ${total} (${percent}%)`;
});
