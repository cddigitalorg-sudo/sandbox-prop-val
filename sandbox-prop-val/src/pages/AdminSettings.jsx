import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { getSettings, updateSettings, ApiError } from "../api/client";
import { DEFAULT_TRIAGE_SETTINGS } from "../utils/constants";

function NumberField({ label, value, onChange, suffix, step = 1 }) {
  return (
    <div className="pv-field">
      <label className="pv-label">{label}</label>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input
          type="number"
          step={step}
          className="pv-input"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        {suffix && <span className="pv-help">{suffix}</span>}
      </div>
    </div>
  );
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <div className="pv-toggle-row">
      <span>{label}</span>
      <span className="pv-switch">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="pv-switch__track" />
      </span>
    </div>
  );
}

export default function AdminSettings() {
  const [settings, setSettings] = useState(DEFAULT_TRIAGE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    getSettings()
      .then((data) => data && setSettings(data))
      .catch((err) => {
        setInfo(
          err instanceof ApiError
            ? `Showing Phase 1 defaults — couldn't load saved settings (${err.message}).`
            : "Showing Phase 1 defaults — couldn't load saved settings."
        );
      })
      .finally(() => setLoading(false));
  }, []);

  function patchSF(patch) {
    setSettings((s) => ({ ...s, singleFamily: { ...s.singleFamily, ...patch } }));
  }
  function patchCondo(patch) {
    setSettings((s) => ({ ...s, condo: { ...s.condo, ...patch } }));
  }
  function patchThresholds(patch) {
    setSettings((s) => ({ ...s, thresholds: { ...s.thresholds, ...patch } }));
  }

  async function handleSave() {
    setSaving(true);
    setSaveMessage("");
    try {
      await updateSettings(settings);
      setSaveMessage("Settings saved.");
    } catch (err) {
      setSaveMessage(err instanceof ApiError ? err.message : "Couldn't save settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="pv-skeleton" style={{ height: 28, width: 240, marginBottom: 20 }} />
        <div className="pv-skeleton" style={{ height: 300 }} />
      </AdminLayout>
    );
  }

  const sf = settings.singleFamily;
  const condo = settings.condo;
  const th = settings.thresholds;

  return (
    <AdminLayout>
      <div className="pv-admin__topbar">
        <h1>Triage settings</h1>
        <button type="button" className="pv-btn pv-btn--primary" onClick={handleSave} disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </button>
      </div>

      {info && <div className="pv-alert pv-alert--error">{info}</div>}
      {saveMessage && <div className="pv-alert pv-alert--success">{saveMessage}</div>}

      <div className="pv-settings-grid">
        <div className="pv-card pv-card--pad">
          <h3 style={{ fontSize: "1.05rem" }}>Single-family homes</h3>
          <NumberField label="Max distance" suffix="miles" step={0.1} value={sf.radiusMiles} onChange={(v) => patchSF({ radiusMiles: v })} />
          <NumberField label="Fallback distance if &lt;3 comps" suffix="miles" step={0.1} value={sf.radiusFallbackMiles} onChange={(v) => patchSF({ radiusFallbackMiles: v })} />
          <NumberField label="Max sale age" suffix="months" value={sf.recencyMonths} onChange={(v) => patchSF({ recencyMonths: v })} />
          <NumberField label="Fallback sale age" suffix="months" value={sf.recencyFallbackMonths} onChange={(v) => patchSF({ recencyFallbackMonths: v })} />
          <NumberField label="Minimum comps required" value={sf.minComps} onChange={(v) => patchSF({ minComps: v })} />
          <NumberField label="Ideal comps" value={sf.idealComps} onChange={(v) => patchSF({ idealComps: v })} />
          <NumberField label="Sqft similarity band — min" suffix="%" value={sf.sqftBandMin} onChange={(v) => patchSF({ sqftBandMin: v })} />
          <NumberField label="Sqft similarity band — max" suffix="%" value={sf.sqftBandMax} onChange={(v) => patchSF({ sqftBandMax: v })} />
          <NumberField label="Bed/bath tolerance" suffix="± beds/baths" value={sf.bedBathTolerance} onChange={(v) => patchSF({ bedBathTolerance: v })} />
          <NumberField label="Year built tolerance" suffix="± years" value={sf.yearBuiltTolerance} onChange={(v) => patchSF({ yearBuiltTolerance: v })} />
          <ToggleRow
            label="Exclude distressed / non-arms length"
            checked={sf.excludeDistressed}
            onChange={(v) => patchSF({ excludeDistressed: v })}
          />
        </div>

        <div className="pv-card pv-card--pad">
          <h3 style={{ fontSize: "1.05rem" }}>Condos</h3>
          <NumberField label="Max distance" suffix="miles" step={0.1} value={condo.radiusMiles} onChange={(v) => patchCondo({ radiusMiles: v })} />
          <NumberField label="Sale age — min" suffix="months" value={condo.recencyMonthsMin} onChange={(v) => patchCondo({ recencyMonthsMin: v })} />
          <NumberField label="Sale age — max" suffix="months" value={condo.recencyMonthsMax} onChange={(v) => patchCondo({ recencyMonthsMax: v })} />
          <NumberField label="Minimum comps required" value={condo.minComps} onChange={(v) => patchCondo({ minComps: v })} />
          <NumberField label="Sqft similarity band — min" suffix="%" value={condo.sqftBandMin} onChange={(v) => patchCondo({ sqftBandMin: v })} />
          <NumberField label="Sqft similarity band — max" suffix="%" value={condo.sqftBandMax} onChange={(v) => patchCondo({ sqftBandMax: v })} />
          <ToggleRow
            label="Exclude distressed / non-arms length"
            checked={condo.excludeDistressed}
            onChange={(v) => patchCondo({ excludeDistressed: v })}
          />
        </div>
      </div>

      <div className="pv-card pv-card--pad" style={{ marginTop: 24 }}>
        <h3 style={{ fontSize: "1.05rem" }}>Recommendation thresholds</h3>
        <p className="pv-help" style={{ marginBottom: 16 }}>
          Delta% = (County Value − Mid Estimate) / County Value
        </p>
        <div className="pv-settings-grid">
          <div>
            <NumberField label="Proceed — minimum comps" value={th.proceedMinComps} onChange={(v) => patchThresholds({ proceedMinComps: v })} />
            <NumberField label="Proceed — minimum delta" suffix="%" value={th.proceedDeltaPct} onChange={(v) => patchThresholds({ proceedDeltaPct: v })} />
          </div>
          <div>
            <NumberField label="Needs review — delta range low" suffix="%" value={th.reviewDeltaPctLow} onChange={(v) => patchThresholds({ reviewDeltaPctLow: v })} />
            <NumberField label="Needs review — delta range high" suffix="%" value={th.reviewDeltaPctHigh} onChange={(v) => patchThresholds({ reviewDeltaPctHigh: v })} />
          </div>
          <div>
            <NumberField label="Not recommended — below delta" suffix="%" value={th.notRecommendedDeltaPct} onChange={(v) => patchThresholds({ notRecommendedDeltaPct: v })} />
            <NumberField label="Minimum comps floor" value={th.minCompsFloor} onChange={(v) => patchThresholds({ minCompsFloor: v })} />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
