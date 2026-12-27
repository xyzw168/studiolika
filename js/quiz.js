import {mountShell} from './shell.js';
import {apply, today} from './progress.js';
import {QUIZZES} from './quiz-data.js';
import {score} from './quiz-score.js';

export function quizPage(id) {
  mountShell('tryout', '../../');
  const questions = QUIZZES[id];
  const form = document.querySelector('#quiz');
  form.innerHTML = questions.map((item, i) => `
    <fieldset class="panel"><legend>Soal ${i + 1}</legend><p>${item.q}</p>
      ${item.o.map((text, j) => `<label class="choice"><input type="radio" name="s${i}" value="${j}" required><span>${text}</span></label>`).join('')}
      <p class="why" hidden></p>
    </fieldset>`).join('') + '<button class="pill solid">Periksa jawaban</button>';
  window.MathJax?.typesetPromise?.();

  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = questions.map((_, i) => Number(new FormData(form).get(`s${i}`)));
    const value = score(answers, questions.map(q => q.k));
    apply({type: 'quiz', result: {id, score: value, at: new Date().toISOString(), date: today()}});

    form.querySelectorAll('fieldset').forEach((set, i) => {
      const right = answers[i] === questions[i].k;
      set.classList.add(right ? 'right' : 'wrong');
      set.disabled = true;
      set.querySelectorAll('.choice')[questions[i].k].classList.add('answer-key');
      const why = set.querySelector('.why');
      why.textContent = `${right ? 'Benar.' : 'Belum tepat.'} ${questions[i].why}`;
      why.hidden = false;
    });
    form.querySelector('button').remove();
    const result = document.querySelector('#result');
    result.innerHTML = `Skor kamu ${value}. <a href="">Kerjakan lagi</a>`;
    result.focus();
    window.MathJax?.typesetPromise?.();
  });
}
