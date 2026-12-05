const academyLessonIds = new Set(academyModules.flatMap(module => module.lessons.map(lesson => lesson.id)));
function normalizeAcademyProgress(value) {
  return {
    last: academyLessonIds.has(value?.last) ? value.last : academyLessonIds.values().next().value,
    completed: Array.isArray(value?.completed)
      ? [...new Set(value.completed.filter(id => academyLessonIds.has(id)))] : []
  };
}

const renderAcademy = (() => {
  const progressKey = 'appProblemSolving_academy_v1';
  const lessons = academyModules.flatMap(module => module.lessons);
  const knownIds = academyLessonIds;
  let progress = normalizeAcademyProgress();
  let showResources = false;

  function persist() {
    s.academy = normalizeAcademyProgress(progress);
    if (!save()) return false;
    try {
      localStorage.setItem(progressKey, JSON.stringify(s.academy));
    } catch {}
    return true;
  }

  function catalogue() {
    return academyModules.map((module, index) => {
      const completed = module.lessons.filter(lesson => progress.completed.includes(lesson.id)).length;
      const isActive = !showResources && module.lessons.some(lesson => lesson.id === progress.last);
      return '<details class="academy-module"'+(isActive ? ' open' : '')+'>'
        +'<summary><span>'+ (index+1) +'. '+esc(module.title)+'</span>'
        +'<small>'+completed+'/'+module.lessons.length+'</small></summary>'
        +'<div class="academy-lesson-list">'+module.lessons.map(lesson => {
          const active = lesson.id === progress.last && !showResources;
          return '<button type="button" class="academy-lesson-link'+(active?' active':'')+'" data-academy-lesson="'+lesson.id+'"'
            +(active?' aria-current="true"':'')+'><span>'+esc(lesson.name)+'</span><small>'
            +esc(lesson.level)+(progress.completed.includes(lesson.id) ? ' · Completata' : '')+'</small></button>';
        }).join('')+'</div></details>';
    }).join('');
  }

  function table(caption, headings, rows) {
    return '<div class="academy-table-wrap" role="region" aria-label="'+esc(caption)+'" tabindex="0">'
      +'<table class="academy-table"><caption>'+esc(caption)+'</caption><thead><tr>'
      +headings.map(heading => '<th scope="col">'+esc(heading)+'</th>').join('')
      +'</tr></thead><tbody>'+rows.map(([label, ...cells]) => '<tr><th scope="row">'+esc(label)+'</th>'
        +cells.map(cell => '<td>'+esc(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  }

  function labData(lessonId) {
    const lab = lessons.find(lesson => lesson.id === lessonId)?.lab;
    if (lab) return table(...lab);
    if (lessonId === '9-1') {
      return table('Tensione di commutazione (V) · dati didattici inventati', ['Relè', '+23 °C iniziale', '−40 °C · 30 min', '−40 °C · 60 min', '+23 °C ripristino'], [
        ['1', '6,31', '8,42', '8,58', '6,35'],
        ['2', '6,48', '8,91', '9,37', '6,52'],
        ['3', '6,25', '8,20', '8,36', '6,28'],
        ['4', '6,52', '9,05', '9,61', '6,55'],
        ['5', '6,38', '8,55', '8,74', '6,41']
      ]);
    }
    if (lessonId === '9-2') {
      return table('Confronto a −40 °C dopo 60 min · dati didattici inventati', ['Misura', 'Grasso attuale', 'Grasso nuovo'], [
        ['Pezzi', '12', '12'],
        ['Media', '8,95 V', '8,20 V'],
        ['Deviazione standard', '0,47 V', '0,23 V'],
        ['Sopra 9,0 V', '6 su 12', '0 su 12']
      ]);
    }
    return '';
  }

  function lessonView(lesson) {
    const index = lessons.indexOf(lesson);
    const module = academyModules.find(item => item.lessons.includes(lesson));
    const questions = lesson.questions.map((question, q) =>
      '<fieldset><legend>'+esc(question.question)+'</legend>'
      +question.options.map((option, i) => '<label><input type="radio" name="academy-q'+q
        +'" value="'+i+'" required> '+esc(option)+'</label>').join('')
      +'</fieldset>'
    ).join('');
    return '<section class="academy-reading" aria-labelledby="academy-current-title">'
      +'<p class="academy-label">'+esc(lesson.level)+' · '+esc(module.title)+'</p>'
      +'<h3 id="academy-current-title" tabindex="-1">'+esc(lesson.name)+'</h3>'
      +'<p>'+esc(lesson.lesson)+'</p>'
      +'<div class="academy-example"><h4>Esempio svolto</h4><p>'+esc(lesson.example)+'</p></div>'
      +labData(lesson.id)
      +'<h4>Esercizio</h4><p>'+esc(lesson.exercise)+'</p>'
      +(lesson.exercise ? '<label>Scrivi qui la tua risposta<textarea rows="3"></textarea></label>' : '')
      +'<details class="academy-solution"><summary>Mostra la soluzione</summary><p>'+esc(lesson.solution)+'</p></details>'
      +'<form id="academy-quiz"><h4>Verifica la lezione</h4>'+questions
      +'<button type="submit" class="academy-primary">Controlla le risposte</button>'
      +'<div id="academy-feedback" role="status" aria-live="polite"></div></form>'
      +'<p class="academy-reference">Nel manuale · '+esc(module.reference)+'</p>'
      +'<div class="row academy-next">'
      +(index>0?'<button type="button" data-academy-lesson="'+lessons[index-1].id+'">Lezione precedente</button>':'')
      +(index<lessons.length-1?'<button type="button" data-academy-lesson="'+lessons[index+1].id+'">Lezione successiva</button>':'')
      +'</div></section>';
  }

  function resourceView() {
    return '<section class="academy-reading" aria-labelledby="academy-current-title">'
      +'<h3 id="academy-current-title" tabindex="-1">Strumenti di consultazione</h3>'
      +academyResources.map(([title, entries]) => '<details class="academy-resource"><summary>'+esc(title)+'</summary>'
        +'<dl>'+entries.map(([term, description]) => '<dt>'+esc(term)+'</dt><dd>'+esc(description)+'</dd>').join('')
        +'</dl></details>').join('')
      +'<p class="academy-reference">Nel manuale · Appendici A–F</p></section>';
  }

  function verify(lesson, form) {
    const responses = new FormData(form);
    const correct = lesson.questions.map((question, i) =>
      responses.get('academy-q'+i) === String(question.correct)
    );
    const total = correct.filter(Boolean).length;
    const passed = total === lesson.questions.length;
    let persisted = true;
    if (passed) {
      if (!progress.completed.includes(lesson.id)) progress.completed.push(lesson.id);
      persisted = persist();
      $('academy-catalogue').innerHTML = catalogue();
      $('academy-progress').textContent = progress.completed.length+' su '+lessons.length+' completate';
    }
    $('academy-feedback').innerHTML = '<p><strong>'+total+'/'+lesson.questions.length+' risposte corrette. '
      +(passed ? 'Lezione completata.' : 'Rileggi le spiegazioni e riprova.')+'</strong></p>'
      +(persisted ? '' : '<p>Il browser non ha salvato l’avanzamento. La lezione resta completata nella sessione attuale.</p>')
      +'<ol>'+lesson.questions.map((question, index) =>
        '<li><strong>'+(correct[index]?'Corretta. ':'Da rivedere. ')+'</strong>'+esc(question.explanation)+'</li>'
      ).join('')+'</ol>';
  }

  function draw(focus = false) {
    const lesson = lessons.find(item => item.id === progress.last);
    const main = $('main');
    main.innerHTML = '<section class="academy-intro"><div><h2>Academy</h2>'
      +'<p>Problem Solving industriale per produzione e qualità. Tutti gli esempi usano dati didattici inventati.</p></div>'
      +'<div><strong id="academy-progress">'+progress.completed.length+' su '+lessons.length+' completate</strong>'
      +'<small>Usa Sincronizza adesso per aggiornare gli altri dispositivi</small></div></section>'
      +'<div class="academy-layout"><aside class="academy-sidebar" aria-label="Programma Academy">'
      +'<button type="button" data-academy-resources aria-pressed="'+showResources+'">Schede, modelli e formule</button>'
      +'<button type="button" data-academy-reset>Azzera avanzamento</button>'
      +'<div id="academy-catalogue">'+catalogue()+'</div></aside>'
      +(showResources ? resourceView() : lessonView(lesson))+'</div>';
    main.querySelector('.academy-layout').addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      const lessonId = button.dataset.academyLesson;
      if (knownIds.has(lessonId)) {
        progress.last = lessonId;
        showResources = false;
        persist();
      } else if (button.hasAttribute('data-academy-resources')) {
        showResources = !showResources;
      } else if (button.hasAttribute('data-academy-reset')) {
        if (!confirm('Azzerare i progressi di Academy?')) return;
        progress = normalizeAcademyProgress();
        showResources = false;
        persist();
      } else {
        return;
      }
      draw(true);
    });
    $('academy-quiz')?.addEventListener('submit', event => {
      event.preventDefault();
      verify(lesson, event.currentTarget);
    });
    if (focus) $('academy-current-title').focus();
  }

  return () => {
    let legacy;
    if (!s.academy) {
      try { legacy = JSON.parse(localStorage.getItem(progressKey)); } catch {}
    }
    progress = normalizeAcademyProgress(s.academy ?? legacy);
    draw();
  };
})();
