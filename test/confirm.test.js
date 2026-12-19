// 確認画面の文字づくり（assets/confirm.js のうち、DOMに触らない部分）をテストする。
// 実行：npm test
const test = require('node:test');
const assert = require('node:assert');
const confirm = require('../wp-content/themes/sample-koumuten-child/assets/confirm.js');

test('日付が入っているとき、「2026年12月24日」の形になる', () => {
  const field = { type: 'date', value: '2026-12-24' };

  const text = confirm.formatValue(field);

  assert.strictEqual(text, '2026年12月24日');
});

test('任意の項目が空のとき、「（未入力）」になる', () => {
  const field = { type: 'tel', value: '   ' };

  const text = confirm.formatValue(field);

  assert.strictEqual(text, '（未入力）');
});

test('同意のチェックが入っているとき、「同意する」になる', () => {
  const field = { type: 'checkbox', value: '1', checked: true };

  const text = confirm.formatValue(field);

  assert.strictEqual(text, '同意する');
});

test('HTMLのような文字が入っているとき、そのままの文字として返す', () => {
  const field = { type: 'text', value: '<script>alert(1)</script>' };

  const text = confirm.formatValue(field);

  assert.strictEqual(text, '<script>alert(1)</script>');
});

test('必須の項目が空のとき、その見出しを返す', () => {
  const fields = [
    { label: 'お名前', type: 'text', value: '', required: true },
    { label: '電話番号', type: 'tel', value: '', required: false },
    { label: '個人情報の取り扱い', type: 'checkbox', checked: false, required: true },
  ];

  const missing = confirm.findMissingRequired(fields);

  assert.deepStrictEqual(missing, ['お名前', '個人情報の取り扱い']);
});

test('必須の項目がすべて入っているとき、足りない項目は0件になる', () => {
  const fields = [
    { label: 'お名前', type: 'text', value: '架空 花子', required: true },
    { label: '個人情報の取り扱い', type: 'checkbox', checked: true, required: true },
  ];

  const missing = confirm.findMissingRequired(fields);

  assert.deepStrictEqual(missing, []);
});

test('確認画面の行を作るとき、見出しと表示用の値の組になる', () => {
  const fields = [
    { label: 'お名前', type: 'text', value: '架空 花子' },
    { label: 'ご希望の連絡日', type: 'date', value: '' },
  ];

  const rows = confirm.buildConfirmRows(fields);

  assert.deepStrictEqual(rows, [
    { label: 'お名前', value: '架空 花子' },
    { label: 'ご希望の連絡日', value: '（未入力）' },
  ]);
});
