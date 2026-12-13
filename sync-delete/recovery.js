// 用復原碼刪除雲端同步的資料：解讀復原碼、算出槽與權杖、呼叫 DELETE /v1/group。
//
// 照 Docs/SYNC-CLOUD-WIRE.md 第 7 節（復原碼）與 Docs/SYNC-CLOUD-SERVICE.md 第 2.1、3.8 節（身分、刪除）。
// 參考實作是 Tools/sync-cloud-vectors/cloud.py 的 recovery_decode、recovery_keys；
// 測試資料 sync-cloud-v1.json 的 recovery（decode、keys）由 Tools/sync-delete-web/check.py 逐筆比。
//
// 復原碼只在這個瀏覽器裡用：送出去的只有槽代號與權杖（伺服器本來就認得的那兩樣），
// 復原碼、算出來的私鑰都不送、不存。
(function (root) {
  'use strict';

  var ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  var DATA = 26;              // 前 26 個字是數值，後 2 個是檢查字
  var SALT = 'vgm-sync-cloud v1 recovery';

  // 回 { rc: Uint8Array(16) } 或 { error: 'length' | 'char' | 'check' | 'range' }。
  function decode(text) {
    var kept = [];
    for (var ch of String(text)) {
      var c = ch.codePointAt(0);
      if ((c >= 0xFF10 && c <= 0xFF19) || (c >= 0xFF21 && c <= 0xFF3A) || (c >= 0xFF41 && c <= 0xFF5A)) {
        c -= 0xFEE0;          // 全形的英數字換成半形
      }
      if ((c >= 0x30 && c <= 0x39) || (c >= 0x41 && c <= 0x5A)) {
        kept.push(String.fromCharCode(c));
      } else if (c >= 0x61 && c <= 0x7A) {
        kept.push(String.fromCharCode(c - 32));
      }                       // 其他（空白、-、換行、標點、中文字）一律略過
    }
    if (kept.length !== 28) return { error: 'length' };
    var symbols = [];
    for (var i = 0; i < kept.length; i++) {
      var v = ALPHABET.indexOf(kept[i]);
      if (v < 0) return { error: 'char' };
      symbols.push(v);
    }
    var sum = 0, weighted = 0;
    for (var j = 0; j < symbols.length; j++) {
      sum += symbols[j];
      weighted += (j + 1) * symbols[j];
    }
    if (sum % 31 !== 0 || weighted % 31 !== 0) return { error: 'check' };
    var n = 0n;
    for (var k = 0; k < DATA; k++) n = n * 31n + BigInt(symbols[k]);
    if (n >= (1n << 128n)) return { error: 'range' };
    var rc = new Uint8Array(16);
    for (var b = 15; b >= 0; b--) {
      rc[b] = Number(n & 0xFFn);
      n >>= 8n;
    }
    return { rc: rc };
  }

  function utf8(s) { return new TextEncoder().encode(s); }

  function hex(bytes) {
    var out = '';
    for (var i = 0; i < bytes.length; i++) out += (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16);
    return out;
  }

  // HKDF-SHA256（RFC 5869）：同一個 salt 與 ikm，各自的 info。WebCrypto 的 HKDF 一次做完 Extract 與 Expand。
  async function expand(subtle, key, info, length) {
    var bits = await subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: utf8(SALT), info: utf8(info) }, key, length * 8);
    return new Uint8Array(bits);
  }

  // 回 { slot: 32 個小寫十六進位字, token: 64 個 }。
  async function credentials(rc, subtle) {
    subtle = subtle || root.crypto.subtle;
    var key = await subtle.importKey('raw', rc, 'HKDF', false, ['deriveBits']);
    var slot = await expand(subtle, key, 'slot', 16);
    var token = await expand(subtle, key, 'token', 32);
    return { slot: hex(slot), token: hex(token) };
  }

  // 呼叫刪除。回 { outcome: 'deleted' | 'gone' | 'unknown' | 'busy' | 'offline' | 'failed', reason?, status? }。
  //   deleted：204，剛剛刪掉了。
  //   gone：410，這個槽以前在：reason 是 deleted（已經刪過了）、removed（換過復原碼或被移除）、expired（太久沒連線、自動刪了）。
  //   unknown：401，伺服器不認得（不是 Vigatamala 的復原碼，或早就刪了而且刪除的記號也過期了）。
  //   busy：429、503，晚一點再試。
  //   offline：連不上（沒有網路，或伺服器沒讓這個網頁呼叫）。
  async function deleteGroup(server, creds, fetchImpl) {
    fetchImpl = fetchImpl || root.fetch.bind(root);
    var response;
    try {
      response = await fetchImpl(server + '/v1/group', {
        method: 'DELETE',
        headers: { 'X-Sync-Slot': creds.slot, 'X-Sync-Token': creds.token },
        cache: 'no-store',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
      });
    } catch (e) {
      return { outcome: 'offline' };
    }
    var status = response.status;
    if (status === 204) return { outcome: 'deleted', status: status };
    var body = {};
    try { body = await response.json(); } catch (e) { body = {}; }
    if (status === 410) return { outcome: 'gone', reason: body.reason || '', status: status };
    if (status === 401) return { outcome: 'unknown', status: status };
    if (status === 429 || status >= 500) return { outcome: 'busy', status: status };
    return { outcome: 'failed', status: status };
  }

  var api = { ALPHABET: ALPHABET, decode: decode, credentials: credentials, deleteGroup: deleteGroup, hex: hex };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.VGMSyncDelete = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
