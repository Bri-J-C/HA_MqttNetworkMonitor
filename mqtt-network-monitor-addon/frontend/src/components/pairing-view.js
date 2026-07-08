import { LitElement, html, css } from 'lit';
import { sharedStyles } from '../styles/shared.js';
import {
  listPairingCredentials,
  mintEnrollmentKey,
  mintPairingToken,
  revokePairingCredential,
} from '../services/api.js';

/**
 * Admin UI for minting pairing credentials.
 *
 * There are two flavours:
 *   - One-shot token  (MQTT-XXXX-XXXX, 30min default, single-use)
 *   - Fleet enrollment key (FLEET-..., time-windowed, max-uses)
 *
 * The admin pastes the displayed code into the monitor-client installer.
 * Credentials are listed live with a revoke button.
 */
class PairingView extends LitElement {
  static properties = {
    _credentials: { state: true },
    _minting: { state: true },
    _justMinted: { state: true },
    _ttlMinutes: { state: true },
    _windowMinutes: { state: true },
    _maxUses: { state: true },
  };

  static styles = [sharedStyles, css`
    :host {
      display: block;
      max-width: 1000px;
      margin: 0 auto;
      padding: 24px 20px 64px;
      color: #fff;
      font-family: var(--font-display, 'Inter', sans-serif);
    }
    h1 { font-size: 24px; margin: 0 0 8px; font-weight: 700; }
    .subtitle { color: rgba(255,255,255,0.5); margin: 0 0 24px; font-size: 14px; }
    .card {
      background: #0d0d1f;
      border: 1px solid rgba(255,255,255,0.05);
      border-radius: 12px;
      padding: 20px 24px;
      margin-bottom: 20px;
    }
    .card h2 { font-size: 16px; margin: 0 0 4px; font-weight: 600; }
    .card p { color: rgba(255,255,255,0.5); font-size: 13px; margin: 0 0 16px; }
    .row { display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap; }
    .field { display: flex; flex-direction: column; gap: 4px; }
    .field label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: rgba(255,255,255,0.4); }
    .field input {
      background: #1a1a2e;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 6px;
      color: #fff;
      padding: 8px 12px;
      font-size: 14px;
      width: 100px;
      font-family: inherit;
    }
    button.primary {
      background: var(--accent, #00D4FF);
      color: #000;
      border: none;
      border-radius: 6px;
      padding: 9px 18px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s;
    }
    button.primary:hover { background: #33e0ff; }
    button.primary:disabled { opacity: 0.5; cursor: not-allowed; }
    button.ghost {
      background: transparent;
      color: #ff5555;
      border: 1px solid rgba(255,85,85,0.3);
      border-radius: 4px;
      padding: 4px 10px;
      font-size: 12px;
      cursor: pointer;
      font-family: inherit;
    }
    button.ghost:hover { background: rgba(255,85,85,0.1); }

    .mint-result {
      background: rgba(0,212,255,0.08);
      border: 1px solid rgba(0,212,255,0.3);
      border-radius: 8px;
      padding: 16px;
      margin-top: 16px;
    }
    .code {
      font-family: 'SF Mono', 'Consolas', monospace;
      font-size: 22px;
      font-weight: 700;
      color: var(--accent, #00D4FF);
      letter-spacing: 2px;
      user-select: all;
    }
    .hint { font-size: 12px; color: rgba(255,255,255,0.5); margin-top: 6px; }
    .copy-btn {
      margin-left: 12px;
      background: transparent;
      color: var(--accent, #00D4FF);
      border: 1px solid rgba(0,212,255,0.3);
      border-radius: 4px;
      padding: 4px 10px;
      font-size: 12px;
      cursor: pointer;
      font-family: inherit;
      vertical-align: middle;
    }
    .copy-btn:hover { background: rgba(0,212,255,0.1); }

    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
    th, td { text-align: left; padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.05); }
    th { color: rgba(255,255,255,0.4); text-transform: uppercase; font-size: 11px; letter-spacing: 0.5px; font-weight: 500; }
    td.id { font-family: 'SF Mono', monospace; color: #fff; }
    td.kind { color: rgba(255,255,255,0.6); }
    .empty { color: rgba(255,255,255,0.4); text-align: center; padding: 24px; font-size: 13px; }
    .error { color: #ff5555; margin-top: 8px; font-size: 13px; }

    .install-cmd {
      margin-top: 12px;
      background: #1a1a2e;
      border-radius: 6px;
      padding: 10px 14px;
      font-family: 'SF Mono', monospace;
      font-size: 12px;
      color: rgba(255,255,255,0.7);
      overflow-x: auto;
      white-space: nowrap;
    }
  `];

  constructor() {
    super();
    this._credentials = [];
    this._minting = false;
    this._justMinted = null;
    this._ttlMinutes = 30;
    this._windowMinutes = 60;
    this._maxUses = 25;
  }

  connectedCallback() {
    super.connectedCallback();
    this._refresh();
    this._refreshInterval = setInterval(() => this._refresh(), 10_000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._refreshInterval);
  }

  async _refresh() {
    try {
      this._credentials = await listPairingCredentials();
    } catch (_) {
      /* handled via toast */
    }
  }

  async _mintToken() {
    this._minting = true;
    try {
      const res = await mintPairingToken(this._ttlMinutes);
      this._justMinted = {
        kind: 'one_shot',
        code: res.token,
        expiresIn: res.expires_in_seconds,
      };
      this._refresh();
    } finally {
      this._minting = false;
    }
  }

  async _mintFleet() {
    this._minting = true;
    try {
      const res = await mintEnrollmentKey(this._windowMinutes, this._maxUses);
      this._justMinted = {
        kind: 'enrollment',
        code: res.key,
        expiresIn: res.expires_in_seconds,
        maxUses: res.max_uses,
      };
      this._refresh();
    } finally {
      this._minting = false;
    }
  }

  async _revoke(credId) {
    if (!confirm(`Revoke credential ${credId}? Any pending install using this will fail.`)) return;
    await revokePairingCredential(credId);
    if (this._justMinted && this._justMinted.code === credId) this._justMinted = null;
    this._refresh();
  }

  async _copy(code) {
    // HA Ingress serves the addon over http:// internally, so
    // navigator.clipboard is undefined (secure-context only). Fall back to
    // the synchronous execCommand path which still works on http origins.
    let ok = false;
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
        ok = true;
      }
    } catch (_) { /* fall through */ }
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = code;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      document.body.removeChild(ta);
    }
    this._copiedAt = ok ? Date.now() : 0;
    this._copiedCode = ok ? code : null;
    this.requestUpdate();
    if (ok) {
      setTimeout(() => { this._copiedCode = null; this.requestUpdate(); }, 1500);
    }
  }

  _renderMintedCard() {
    if (!this._justMinted) return '';
    const m = this._justMinted;
    const mins = Math.round(m.expiresIn / 60);
    return html`
      <div class="mint-result">
        <div style="margin-bottom:6px; font-size:12px; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing:0.5px;">
          ${m.kind === 'one_shot' ? 'One-shot token' : 'Fleet enrollment key'} — valid ${mins} min${m.kind === 'enrollment' ? `, ${m.maxUses} uses` : ''}
        </div>
        <span class="code">${m.code}</span>
        <button class="copy-btn" @click=${() => this._copy(m.code)}>${this._copiedCode === m.code ? 'Copied ✓' : 'Copy'}</button>
        <div class="hint">
          Paste into the installer. CLI equivalent:
        </div>
        <div class="install-cmd">mqtt-network-monitor-setup ${m.kind === 'one_shot' ? '--token' : '--fleet-key'} ${m.code} --ha-host &lt;this-host&gt;</div>
      </div>
    `;
  }

  _renderCredentialsTable() {
    if (!this._credentials || this._credentials.length === 0) {
      return html`<div class="empty">No active credentials.</div>`;
    }
    const now = Date.now() / 1000;
    return html`
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Kind</th>
            <th>Expires</th>
            <th>Usage</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${this._credentials.map(c => {
            const remainSec = Math.max(0, Math.round((c.expires_at || 0) - now));
            const remainMin = Math.round(remainSec / 60);
            const usage = c.kind === 'enrollment'
              ? `${c.used || 0} / ${c.max_uses || 0}`
              : (c.consumed ? 'used' : 'fresh');
            return html`
              <tr>
                <td class="id">${c.id}</td>
                <td class="kind">${c.kind === 'enrollment' ? 'fleet' : 'one-shot'}</td>
                <td>${remainMin}m</td>
                <td>${usage}</td>
                <td><button class="ghost" @click=${() => this._revoke(c.id)}>Revoke</button></td>
              </tr>
            `;
          })}
        </tbody>
      </table>
    `;
  }

  render() {
    return html`
      <h1>Pairing</h1>
      <p class="subtitle">Generate credentials to pair monitor clients. Each client gets its own certificate during install — there are no shared broker passwords.</p>

      <div class="card">
        <h2>Add a device</h2>
        <p>Mint a one-shot token, then paste it into the installer on the target machine.</p>
        <div class="row">
          <div class="field">
            <label>Valid for</label>
            <input type="number" min="1" max="1440" .value=${this._ttlMinutes} @change=${(e) => this._ttlMinutes = Number(e.target.value) || 30}>
          </div>
          <div class="field">
            <label>minutes</label>
            <button class="primary" ?disabled=${this._minting} @click=${this._mintToken}>Generate token</button>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Fleet enrollment</h2>
        <p>Mint a multi-use key for automated/bulk install (GPO, SCCM, Ansible). Valid for a time-window; revoke when the rollout completes.</p>
        <div class="row">
          <div class="field">
            <label>Window</label>
            <input type="number" min="1" max="1440" .value=${this._windowMinutes} @change=${(e) => this._windowMinutes = Number(e.target.value) || 60}>
          </div>
          <div class="field">
            <label>minutes</label>
          </div>
          <div class="field">
            <label>Max uses</label>
            <input type="number" min="1" max="10000" .value=${this._maxUses} @change=${(e) => this._maxUses = Number(e.target.value) || 25}>
          </div>
          <div class="field">
            <label>&nbsp;</label>
            <button class="primary" ?disabled=${this._minting} @click=${this._mintFleet}>Generate enrollment key</button>
          </div>
        </div>
      </div>

      ${this._renderMintedCard()}

      <div class="card">
        <h2>Active credentials</h2>
        <p>Credentials expire automatically; revoke sooner if the rollout is done.</p>
        ${this._renderCredentialsTable()}
      </div>
    `;
  }
}

customElements.define('pairing-view', PairingView);
