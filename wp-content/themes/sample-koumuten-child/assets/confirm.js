/**
 * お問い合わせフォームの確認画面（Contact Form 7 用）。
 * 入力 → 「入力内容を確認する」→ 確認画面 → 「送信する」の順にする。
 * 値は textContent で表示し、HTMLとしては扱わない。
 */
(function () {
  'use strict';

  /** 確認画面に出す1行分の文字にする（DOMに触らないのでテストできる） */
  function formatValue(field) {
    var value = (field.value || '').trim();
    if (value === '') return '（未入力）';
    if (field.type === 'date') {
      var m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) return Number(m[1]) + '年' + Number(m[2]) + '月' + Number(m[3]) + '日';
    }
    if (field.type === 'checkbox') return field.checked ? '同意する' : '同意しない';
    return value;
  }

  function buildConfirmRows(fields) {
    return fields.map(function (field) {
      return { label: field.label, value: formatValue(field) };
    });
  }

  /** 必須なのに空の項目の見出しを返す */
  function findMissingRequired(fields) {
    return fields
      .filter(function (field) {
        if (!field.required) return false;
        if (field.type === 'checkbox') return !field.checked;
        return (field.value || '').trim() === '';
      })
      .map(function (field) {
        return field.label;
      });
  }

  var api = {
    formatValue: formatValue,
    buildConfirmRows: buildConfirmRows,
    findMissingRequired: findMissingRequired,
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
    return;
  }

  // ---------- ここから下はブラウザでだけ動く ----------

  function readFields(form) {
    var fields = [];
    form.querySelectorAll('.contact-table tr').forEach(function (row) {
      var th = row.querySelector('th');
      var input = row.querySelector('input, select, textarea');
      if (!th || !input) return;
      var label = th.childNodes[0] ? th.childNodes[0].textContent.trim() : th.textContent.trim();
      fields.push({
        label: label,
        type: input.type,
        value: input.value,
        checked: input.checked,
        required: !!row.querySelector('.required'),
      });
    });
    return fields;
  }

  function renderConfirm(panel, rows) {
    var table = panel.querySelector('.confirm-table');
    table.textContent = '';
    rows.forEach(function (r) {
      var tr = document.createElement('tr');
      var th = document.createElement('th');
      var td = document.createElement('td');
      th.textContent = r.label;
      td.textContent = r.value;
      tr.appendChild(th);
      tr.appendChild(td);
      table.appendChild(tr);
    });
  }

  function setup(form) {
    var panel = form.querySelector('.confirm-panel');
    var confirmButton = form.querySelector('.js-confirm');
    var backButton = form.querySelector('.js-back');
    var error = form.querySelector('.confirm-error');
    if (!panel || !confirmButton || !backButton) return;

    form.classList.add('has-confirm');

    confirmButton.addEventListener('click', function () {
      var fields = readFields(form);
      var missing = findMissingRequired(fields);
      if (missing.length) {
        error.textContent = '次の項目を入力してください：' + missing.join('、');
        return;
      }
      error.textContent = '';
      renderConfirm(panel, buildConfirmRows(fields));
      form.classList.add('is-confirming');
      form.scrollIntoView({ behavior: 'smooth' });
    });

    backButton.addEventListener('click', function () {
      form.classList.remove('is-confirming');
    });

    // サーバー側のチェックで弾かれたら入力画面に戻し、エラーを見せる。送信できたら入力画面に戻す
    var wrapper = form.closest('.wpcf7');
    ['wpcf7invalid', 'wpcf7spam', 'wpcf7mailfailed', 'wpcf7mailsent'].forEach(function (name) {
      wrapper.addEventListener(name, function () {
        form.classList.remove('is-confirming');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.wpcf7-form').forEach(setup);
  });
})();
