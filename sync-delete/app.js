// 畫面：輸入復原碼 → 確認 → 刪除 → 結果。邏輯在 recovery.js，文字在 strings.js。
(function () {
  'use strict';

  var PRODUCTION = 'https://sync.link2us.link';
  var POLICY = 'https://privacy.link2us.link/';
  var LANGS = ['zh-Hant', 'zh-Hans', 'en', 'ja', 'ko'];
  var S = window.VGMSyncDeleteStrings;
  var R = window.VGMSyncDelete;
  var params = new URLSearchParams(location.search);

  // 只有在這台電腦自己（127.0.0.1、localhost）開這一頁時，才可以用 ?server= 指到本機的開發伺服器測試。
  // 放在網站上時一律是正式的同步伺服器：不讓別人做一條連結，把算出來的權杖送到別的地方。
  function serverURL() {
    var local = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
    var asked = params.get('server');
    if (local && asked && /^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(asked)) return asked;
    return PRODUCTION;
  }

  function pickLanguage() {
    var asked = params.get('lang');
    if (asked && S[asked]) return asked;
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < prefs.length; i++) {
      var tag = String(prefs[i]).toLowerCase();
      if (tag.indexOf('zh') === 0) {
        if (/hant|-tw|-hk|-mo/.test(tag)) return 'zh-Hant';
        return 'zh-Hans';
      }
      if (tag.indexOf('ja') === 0) return 'ja';
      if (tag.indexOf('ko') === 0) return 'ko';
      if (tag.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  var lang = pickLanguage();
  var t = S[lang];

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (k === 'text') node.textContent = attrs[k];
        else if (k === 'className') node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      }
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function fill(template, n) { return template.replace('%d', String(n)); }

  function render() {
    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
    var app = document.getElementById('app');
    app.textContent = '';

    var langs = el('nav', { className: 'langs', 'aria-label': 'Language' });
    LANGS.forEach(function (code) {
      if (code === lang) {
        langs.appendChild(el('span', { className: 'current', 'aria-current': 'true', text: S[code].languageName }));
      } else {
        var a = el('a', { href: '?lang=' + code + (params.get('server') ? '&server=' + encodeURIComponent(params.get('server')) : ''), lang: S[code].htmlLang, text: S[code].languageName });
        langs.appendChild(a);
      }
    });

    // 兩行、會換行的框：手機上 28 個字（加連字號 34 個）一行放不下，看得到全部才好對照紙上的復原碼。
    var input = el('textarea', {
      id: 'code', rows: '2', autocomplete: 'off', autocapitalize: 'characters', autocorrect: 'off',
      spellcheck: 'false', 'aria-describedby': 'hint message', placeholder: 'XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XXXX',
    });
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && !event.isComposing) {      // Enter 送出（換行對復原碼沒有意義）
        event.preventDefault();
        form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true }));
      }
    });
    var message = el('p', { id: 'message', className: 'message', role: 'status', 'aria-live': 'polite' });
    var submit = el('button', { type: 'submit', className: 'danger', text: t.submit });
    var form = el('form', { id: 'form', novalidate: 'novalidate' }, [
      el('label', { for: 'code', className: 'label', text: t.label }),
      el('p', { id: 'hint', className: 'hint', text: t.hint }),
      input,
      submit,
    ]);

    var confirmBox = el('section', { id: 'confirm', className: 'confirm', hidden: 'hidden', 'aria-labelledby': 'confirm-title' }, [
      el('h2', { id: 'confirm-title', text: t.confirmTitle }),
      el('p', { text: t.confirmBody }),
      el('div', { className: 'row' }, [
        el('button', { type: 'button', id: 'cancel', className: 'plain', text: t.cancel }),
        el('button', { type: 'button', id: 'go', className: 'danger', text: t.confirmDelete }),
      ]),
    ]);

    var policyLink = el('a', { href: POLICY, text: t.policy });
    var main = el('main', null, [
      el('h1', { text: t.title }),
      el('p', { text: t.intro }),
      el('p', { className: 'note', text: t.inApp }),
      form,
      confirmBox,
      message,
      el('h2', { text: t.howTitle }),
      el('p', { text: t.how }),
      el('h2', { text: t.whatTitle }),
      el('ul', null, [el('li', { text: t.whatDeleted }), el('li', { text: t.whatKept }), el('li', { text: t.whatLog })]),
      el('h2', { text: t.noCodeTitle }),
      el('ul', null, [el('li', { text: t.noCodeDevice }), el('li', { text: t.noCodeNone })]),
      el('p', { className: 'footer' }, [document.createTextNode(t.contact + ' '), policyLink]),
    ]);
    app.appendChild(langs);
    app.appendChild(main);

    if (!(window.crypto && window.crypto.subtle && typeof BigInt === 'function' && window.fetch)) {
      submit.disabled = true;
      message.textContent = t.noCrypto;
      return;
    }

    var pending = null;     // 確認之前先記住解出來的 16 bytes；取消或做完就丟掉

    function say(text, kind) {
      message.textContent = text;
      message.className = 'message' + (kind ? ' ' + kind : '');
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var result = R.decode(input.value);
      if (result.error) {
        var count = 0;
        for (var ch of input.value) if (/[0-9A-Za-z０-９Ａ-Ｚａ-ｚ]/.test(ch)) count++;
        if (result.error === 'length') say(fill(count < 28 ? t.tooShort : t.tooLong, count), 'error');
        else say(t.typo, 'error');
        input.focus();
        return;
      }
      pending = result.rc;
      say('');
      form.hidden = true;
      confirmBox.hidden = false;
      document.getElementById('go').focus();
    });

    document.getElementById('cancel').addEventListener('click', function () {
      pending = null;
      confirmBox.hidden = true;
      form.hidden = false;
      input.focus();
    });

    document.getElementById('go').addEventListener('click', async function () {
      if (!pending) return;
      var rc = pending;
      pending = null;
      confirmBox.hidden = true;
      say(t.working);
      var outcome;
      try {
        var creds = await R.credentials(rc);
        outcome = await R.deleteGroup(serverURL(), creds);
      } catch (e) {
        outcome = { outcome: 'failed', status: 0 };
      }
      rc.fill(0);
      var done = outcome.outcome === 'deleted' || outcome.outcome === 'gone';
      if (done) input.value = '';
      form.hidden = false;
      switch (outcome.outcome) {
        case 'deleted': say(t.deleted, 'ok'); break;
        case 'gone':
          if (outcome.reason === 'removed') say(t.goneRemoved, 'error');
          else if (outcome.reason === 'expired') say(t.goneExpired, 'ok');
          else say(t.goneDeleted, 'ok');
          break;
        case 'unknown': say(t.unknown, 'error'); break;
        case 'busy': say(t.busy, 'error'); break;
        case 'offline': say(t.offline, 'error'); break;
        default: say(fill(t.failed, outcome.status || 0), 'error');
      }
      message.setAttribute('tabindex', '-1');
      message.focus();
    });
  }

  render();
})();
