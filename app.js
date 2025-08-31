(function(){
  const listEl = document.getElementById('list');
  const scoreEl = document.getElementById('score');
  const scanBtn = document.getElementById('scan');

  scanBtn.addEventListener('click', () => {
    listEl.innerHTML = '';
    let issues = [];

    // Demo: find elements with inline style or too many classes
    const els = document.querySelectorAll('body *');
    els.forEach(el => {
      const classes = el.classList || [];
      if (classes.length >= 4) {
        issues.push({el, msg:`Over-stacked classes (${classes.length})`});
      }
      if (el.getAttribute('style')) {
        issues.push({el, msg:`Inline styles detected`});
      }
    });

    // Render results
    if (issues.length === 0) {
      listEl.innerHTML = '<div class="card">No issues found 🎉</div>';
      scoreEl.textContent = 'Score: 100';
    } else {
      scoreEl.textContent = `Score: ${Math.max(0, 100 - issues.length*2)}`;
      issues.forEach((i, idx) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.textContent = `Issue #${idx+1}: ${i.msg}`;
        listEl.appendChild(card);
      });
    }
  });
})();
