import { useStore } from "../data/store";

export default function Settings() {
  const store = useStore();
  const settings = () => store.snapshot().settings;

  return (
    <div class="page">
      <header class="page-head">
        <h1>Settings</h1>
        <p>Local preferences for Chris Studio.</p>
      </header>
      <article class="card settings-card">
        <label>
          Display name
          <input class="t-focus-ring" value={settings().displayName} readonly />
        </label>
        <label>
          Email
          <input class="t-focus-ring" value={settings().email} readonly />
        </label>
        <button
          class="t-toggle t-focus-ring"
          type="button"
          data-on={settings().notifications ? "true" : "false"}
          onClick={() => void store.saveSettings({ notifications: !settings().notifications })}
        >
          <span class="t-toggle-thumb" />
          Notifications
        </button>
        <button
          class="t-toggle t-focus-ring"
          type="button"
          data-on={settings().reducedMotion ? "true" : "false"}
          onClick={() => void store.saveSettings({ reducedMotion: !settings().reducedMotion })}
        >
          <span class="t-toggle-thumb" />
          Reduced motion
        </button>
      </article>
    </div>
  );
}
