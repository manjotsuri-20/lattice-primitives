// Reusable multiple-choice quiz.
// Markup: <div class="quiz-q" data-answer="2"><p class="prompt">..</p>
//           <button class="opt">..</button> x N <p class="why">..</p></div>
// Optional <p class="quiz-score" data-quiz-score></p> anywhere on the page.
(function () {
  function init() {
    var qs = Array.prototype.slice.call(document.querySelectorAll('.quiz-q'));
    var score = document.querySelector('[data-quiz-score]');
    var right = 0, answered = 0;
    function update() {
      if (score) score.textContent = answered === qs.length
        ? 'Score: ' + right + ' / ' + qs.length + (right === qs.length ? ' - well done.' : ' - revisit the sections you missed, then try again tomorrow.')
        : 'Answered ' + answered + ' / ' + qs.length;
    }
    qs.forEach(function (q) {
      var answer = parseInt(q.getAttribute('data-answer'), 10);
      var opts = Array.prototype.slice.call(q.querySelectorAll('button.opt'));
      opts.forEach(function (b, i) {
        b.type = 'button';
        b.addEventListener('click', function () {
          if (q.classList.contains('answered')) return;
          q.classList.add('answered');
          answered += 1;
          if (i === answer) { right += 1; b.classList.add('right'); }
          else { b.classList.add('wrong'); opts[answer].classList.add('right'); }
          update();
        });
      });
    });
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
