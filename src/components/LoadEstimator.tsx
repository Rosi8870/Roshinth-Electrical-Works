'use client';

import { useEffect, useState } from 'react';
import { showToast } from '@/lib/toast';

type PropertyPreset = {
  id: string;
  label: string;
  ledLights: number;
  profileLights: number;
  outdoorLights: number;
  ceilingFans: number;
  exhaustFans: number;
  sockets6A: number;
  sockets16A: number;
  acs: number;
  geysers: number;
  kitchenHeavy: number;
  motorHp: number;
  baseScope: string;
};

const PRESETS: PropertyPreset[] = [
  {
    id: '1bhk',
    label: '1 BHK Home',
    ledLights: 6,
    profileLights: 1,
    outdoorLights: 2,
    ceilingFans: 3,
    exhaustFans: 1,
    sockets6A: 8,
    sockets16A: 2,
    acs: 1,
    geysers: 1,
    kitchenHeavy: 1,
    motorHp: 0.5,
    baseScope: 'Compact 1 BHK full wiring, MCB distribution board & earthing',
  },
  {
    id: '2bhk',
    label: '2 BHK Home',
    ledLights: 10,
    profileLights: 2,
    outdoorLights: 3,
    ceilingFans: 4,
    exhaustFans: 2,
    sockets6A: 12,
    sockets16A: 3,
    acs: 2,
    geysers: 2,
    kitchenHeavy: 2,
    motorHp: 1,
    baseScope: 'Standard 2 BHK concealed wiring, DB dressing & inverter backup',
  },
  {
    id: '3bhk',
    label: '3 BHK Villa',
    ledLights: 16,
    profileLights: 4,
    outdoorLights: 5,
    ceilingFans: 6,
    exhaustFans: 3,
    sockets6A: 18,
    sockets16A: 4,
    acs: 3,
    geysers: 2,
    kitchenHeavy: 2,
    motorHp: 1,
    baseScope: '3 BHK villa wiring, architectural profile lights & 3-phase DB',
  },
  {
    id: '4bhk',
    label: '4 BHK+ Luxury',
    ledLights: 22,
    profileLights: 6,
    outdoorLights: 8,
    ceilingFans: 8,
    exhaustFans: 4,
    sockets6A: 24,
    sockets16A: 6,
    acs: 4,
    geysers: 3,
    kitchenHeavy: 3,
    motorHp: 1.5,
    baseScope: '4 BHK+ luxury residence with smart automation & 3-phase TPN DB',
  },
  {
    id: 'commercial',
    label: 'Shop / Showroom',
    ledLights: 18,
    profileLights: 4,
    outdoorLights: 4,
    ceilingFans: 4,
    exhaustFans: 2,
    sockets6A: 12,
    sockets16A: 3,
    acs: 2,
    geysers: 0,
    kitchenHeavy: 1,
    motorHp: 0,
    baseScope: 'Commercial 3-phase load balancing, display & signboard wiring',
  },
  {
    id: 'office',
    label: 'Office / Clinic',
    ledLights: 16,
    profileLights: 2,
    outdoorLights: 2,
    ceilingFans: 5,
    exhaustFans: 2,
    sockets6A: 20,
    sockets16A: 4,
    acs: 3,
    geysers: 0,
    kitchenHeavy: 1,
    motorHp: 0.5,
    baseScope: 'Office workstations, structured LAN cabling & online UPS wiring',
  },
  {
    id: 'church',
    label: 'Church / Hall',
    ledLights: 32,
    profileLights: 8,
    outdoorLights: 10,
    ceilingFans: 14,
    exhaustFans: 4,
    sockets6A: 16,
    sockets16A: 6,
    acs: 2,
    geysers: 0,
    kitchenHeavy: 0,
    motorHp: 1,
    baseScope: 'High-ceiling sanctuary lighting, clean-earth audio & 3-phase panel',
  },
  {
    id: 'industrial',
    label: 'Workshop / LT',
    ledLights: 14,
    profileLights: 0,
    outdoorLights: 6,
    ceilingFans: 6,
    exhaustFans: 4,
    sockets6A: 10,
    sockets16A: 6,
    acs: 1,
    geysers: 0,
    kitchenHeavy: 0,
    motorHp: 3,
    baseScope: 'LT control panel, motor starters, busbar & industrial earthing',
  },
];

function Stepper({
  title,
  sub,
  value,
  min = 0,
  onChange,
}: {
  title: string;
  sub: string;
  value: number;
  min?: number;
  onChange: (val: number) => void;
}) {
  return (
    <div className="stepper-row">
      <div>
        <strong>{title}</strong>
        <span>{sub}</span>
      </div>
      <div className="stepper-ctrl">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label={`Decrease ${title}`}
        >
          -
        </button>
        <span className="mono">{value}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          aria-label={`Increase ${title}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function LoadEstimator() {
  const [presetId, setPresetId] = useState('2bhk');
  const [wiringType, setWiringType] = useState('Concealed PVC Conduit (New Build)');
  const [floors, setFloors] = useState('Ground + 1 Floor');

  // Lighting & Fans (Separate)
  const [ledLights, setLedLights] = useState(10);
  const [profileLights, setProfileLights] = useState(2);
  const [outdoorLights, setOutdoorLights] = useState(3);
  const [ceilingFans, setCeilingFans] = useState(4);
  const [exhaustFans, setExhaustFans] = useState(2);

  // Sockets & Heavy Loads (Separate)
  const [sockets6A, setSockets6A] = useState(12);
  const [sockets16A, setSockets16A] = useState(3);
  const [acs, setAcs] = useState(2);
  const [geysers, setGeysers] = useState(2);
  const [kitchenHeavy, setKitchenHeavy] = useState(2);
  const [motorHp, setMotorHp] = useState(1);
  const [evChargerKw, setEvChargerKw] = useState(0);

  // Automation, Backup & Safety Add-ons
  const [smartSwitches, setSmartSwitches] = useState(false);
  const [autoWaterCtrl, setAutoWaterCtrl] = useState(true);
  const [motionSensors, setMotionSensors] = useState(false);
  const [cctvWiring, setCctvWiring] = useState(true);
  const [smartGate, setSmartGate] = useState(false);
  const [inverterBackup, setInverterBackup] = useState(true);
  const [solarPrep, setSolarPrep] = useState(false);
  const [chemicalEarthing, setChemicalEarthing] = useState(true);
  const [generatorAts, setGeneratorAts] = useState(false);
  const [dbDressing, setDbDressing] = useState(true);

  const [location, setLocation] = useState('Nagercoil');
  const [showSheetModal, setShowSheetModal] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSheetModal(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const applyPreset = (p: PropertyPreset) => {
    setPresetId(p.id);
    setLedLights(p.ledLights);
    setProfileLights(p.profileLights);
    setOutdoorLights(p.outdoorLights);
    setCeilingFans(p.ceilingFans);
    setExhaustFans(p.exhaustFans);
    setSockets6A(p.sockets6A);
    setSockets16A(p.sockets16A);
    setAcs(p.acs);
    setGeysers(p.geysers);
    setKitchenHeavy(p.kitchenHeavy);
    setMotorHp(p.motorHp);
  };

  // Detailed Wattage Calculations
  const lightingWatts = ledLights * 20 + profileLights * 30 + outdoorLights * 40;
  const fanWatts = ceilingFans * 65 + exhaustFans * 45;
  const socketWatts = sockets6A * 60 + sockets16A * 600;
  const heavyWatts =
    acs * 1800 +
    geysers * 2000 +
    kitchenHeavy * 1500 +
    motorHp * 746 +
    evChargerKw * 1000;

  const connectedWatts = lightingWatts + fanWatts + socketWatts + heavyWatts;
  const demandWatts = connectedWatts * 0.72; // realistic diversity factor
  const connectedKw = (connectedWatts / 1000).toFixed(2);
  const demandKw = (demandWatts / 1000).toFixed(2);

  const isThreePhase =
    demandWatts > 5000 ||
    acs >= 3 ||
    motorHp >= 2 ||
    evChargerKw >= 7.4 ||
    ['4bhk', 'commercial', 'church', 'industrial'].includes(presetId);

  const recommendedPhase = isThreePhase ? '3-Phase (415V)' : 'Single-Phase (230V)';

  // Circuit counts
  const lightingCircuits = Math.max(1, Math.ceil((ledLights + profileLights + outdoorLights + ceilingFans + exhaustFans) / 10));
  const powerCircuits = Math.max(1, Math.ceil((sockets6A * 0.35 + sockets16A + kitchenHeavy) / 3));
  const dedicatedCircuits = acs + geysers + (motorHp > 0 ? 1 : 0) + (evChargerKw > 0 ? 1 : 0);
  const totalMcbs = lightingCircuits + powerCircuits + dedicatedCircuits;

  let recommendedDb = '8-Way SPN DB';
  if (isThreePhase) {
    recommendedDb = totalMcbs > 18 ? '8-Way / 12-Way TPN DB' : '6-Way TPN DB';
  } else if (totalMcbs > 10) {
    recommendedDb = '12-Way / 16-Way SPN DB';
  }

  let recommendedBreaker = '32A DP MCB + 40A RCCB (30mA)';
  if (isThreePhase) {
    recommendedBreaker =
      demandWatts > 10000
        ? '63A 4-Pole Isolator + 63A RCCB + SPD'
        : '40A 4-Pole Isolator + 40A RCCB + SPD';
  } else if (demandWatts > 3500) {
    recommendedBreaker = '40A DP MCB + 40A RCCB (30mA) + SPD';
  }

  let recommendedInverter = 'Not selected';
  if (inverterBackup) {
    const backupLoad = lightingWatts + fanWatts + sockets6A * 35;
    if (backupLoad <= 850) recommendedInverter = '1100 VA (1 Battery)';
    else if (backupLoad <= 1550) recommendedInverter = '1800–2000 VA (2 Batteries)';
    else recommendedInverter = '3 kVA+ Online / Sine-Wave UPS';
  }

  const incomerCable = isThreePhase
    ? demandWatts > 11000
      ? '10.0 sq.mm 4-Core Armoured / FRLS'
      : '6.0 sq.mm 4-Core FRLS Copper'
    : demandWatts > 3500
      ? '6.0 sq.mm FRLS Copper'
      : '4.0 sq.mm FRLS Copper';

  const activePreset = PRESETS.find((p) => p.id === presetId) || PRESETS[1];

  const selectedAddons = [
    smartSwitches ? 'Smart Wi-Fi / Touch Switchboards' : null,
    autoWaterCtrl ? 'Automatic Water Tank & Motor Controller' : null,
    motionSensors ? 'Motion Sensor / Dusk-to-Dawn Timers' : null,
    cctvWiring ? 'CCTV & DVR/NVR Power' : null,
    smartGate ? 'Smart Gate / Video Doorbell Power' : null,
    inverterBackup ? `Inverter / UPS (${recommendedInverter})` : null,
    solarPrep ? 'Solar ACDB/DCDB & Net-Meter Prep' : null,
    chemicalEarthing ? 'Chemical Earthing & Surge Protection' : null,
    generatorAts ? 'Generator / ATS Changeover' : null,
    dbDressing ? 'Color-Coded DB Panel Dressing' : null,
  ].filter(Boolean) as string[];

  const sendToWhatsApp = () => {
    const msg = encodeURIComponent(
      `⚡ Detailed Electrical Load & Estimate Request\n\n` +
        `🏠 Property: ${activePreset.label} (${floors})\n` +
        `🔧 Wiring Type: ${wiringType}\n` +
        `📍 Location: ${location.trim() || 'Nagercoil'}\n\n` +
        `🔌 Total Connected Load: ${connectedKw} kW (Demand ~${demandKw} kW)\n` +
        `⚙️ Recommended Supply: ${recommendedPhase}\n` +
        `🛡️ DB & Breaker: ${recommendedDb} | ${recommendedBreaker}\n\n` +
        `💡 Lighting & Fans:\n` +
        `• LED Lights: ${ledLights} | Profile Lights: ${profileLights} | Outdoor: ${outdoorLights}\n` +
        `• Ceiling Fans: ${ceilingFans} | Exhaust Fans: ${exhaustFans}\n\n` +
        `🔌 Sockets & Heavy Loads:\n` +
        `• 6A Sockets: ${sockets6A} | 16A Sockets: ${sockets16A}\n` +
        `• ACs: ${acs} | Geysers: ${geysers} | Kitchen Heavy: ${kitchenHeavy}\n` +
        `• Motor: ${motorHp} HP | EV Charger: ${evChargerKw > 0 ? `${evChargerKw} kW` : 'None'}\n\n` +
        `✨ Automation & Safety:\n` +
        `${selectedAddons.length > 0 ? selectedAddons.map((a) => `• ${a}`).join('\n') : '• Standard Setup'}\n\n` +
        `Please share an inspection slot and itemized quotation.`
    );
    window.open(`https://wa.me/918220296610?text=${msg}`, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your detailed load sheet!', 'success');
  };

  return (
    <>
      <div className="glass-card estimator-single">
        <span className="eyebrow">1. Property &amp; Wiring Scope</span>
        <h2 style={{ fontSize: '1.45rem', marginBottom: 14 }}>Building Configuration</h2>

        <div className="preset-pills">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`filter-pill${presetId === p.id ? ' active' : ''}`}
              onClick={() => applyPreset(p)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="qb-row" style={{ marginBottom: 24 }}>
          <div className="qb-field">
            <label htmlFor="est-wiring">Wiring Method</label>
            <select
              id="est-wiring"
              value={wiringType}
              onChange={(e) => setWiringType(e.target.value)}
            >
              <option value="Concealed PVC Conduit (New Build)">Concealed PVC Conduit (New Build)</option>
              <option value="Surface Casing / Conduit">Surface Casing / Conduit</option>
              <option value="Rewiring / Renovation">Rewiring / Renovation</option>
            </select>
          </div>
          <div className="qb-field">
            <label htmlFor="est-floors">Floors / Levels</label>
            <select id="est-floors" value={floors} onChange={(e) => setFloors(e.target.value)}>
              <option value="Ground Only">Ground Only</option>
              <option value="Ground + 1 Floor">Ground + 1 Floor</option>
              <option value="Ground + 2 Floors">Ground + 2 Floors</option>
              <option value="3+ Floors / Multi-Level">3+ Floors / Multi-Level</option>
            </select>
          </div>
        </div>

        <span className="eyebrow">2. Lighting &amp; Fans (Separate)</span>
        <div className="stepper-list stepper-grid-2" style={{ marginBottom: 24 }}>
          <Stepper title="LED / Tube Lights" sub="~20W each" value={ledLights} onChange={setLedLights} />
          <Stepper title="Profile / Cove Lights" sub="~30W each" value={profileLights} onChange={setProfileLights} />
          <Stepper title="Outdoor / Gate Lights" sub="~40W each" value={outdoorLights} onChange={setOutdoorLights} />
          <Stepper title="Ceiling Fans" sub="~65W each" value={ceilingFans} onChange={setCeilingFans} />
          <Stepper title="Exhaust / Wall Fans" sub="~45W each" value={exhaustFans} onChange={setExhaustFans} />
        </div>

        <span className="eyebrow">3. Sockets &amp; Heavy Appliances (Separate)</span>
        <div className="stepper-list stepper-grid-2" style={{ marginBottom: 24 }}>
          <Stepper title="6A Normal Sockets" sub="TV, Wi-Fi (~60W avg)" value={sockets6A} onChange={setSockets6A} />
          <Stepper title="16A Power Sockets" sub="Fridge, washer, iron" value={sockets16A} onChange={setSockets16A} />
          <Stepper title="Split ACs (1.5 / 2T)" sub="~1,800W dedicated" value={acs} onChange={setAcs} />
          <Stepper title="Water Heaters" sub="~2,000W dedicated" value={geysers} onChange={setGeysers} />
          <Stepper title="Kitchen Heavy Points" sub="Induction / Oven (~1.5kW)" value={kitchenHeavy} onChange={setKitchenHeavy} />

          <div className="stepper-row">
            <div>
              <strong>Water / Sump Motor</strong>
              <span>Horsepower (HP)</span>
            </div>
            <select
              value={motorHp}
              onChange={(e) => setMotorHp(parseFloat(e.target.value))}
              className="est-select"
              aria-label="Select motor horsepower"
            >
              <option value={0}>None</option>
              <option value={0.5}>0.5 HP</option>
              <option value={1}>1.0 HP</option>
              <option value={1.5}>1.5 HP</option>
              <option value={2}>2.0 HP</option>
              <option value={3}>3.0 HP (3-Ph)</option>
            </select>
          </div>

          <div className="stepper-row">
            <div>
              <strong>EV Charger Point</strong>
              <span>Dedicated circuit</span>
            </div>
            <select
              value={evChargerKw}
              onChange={(e) => setEvChargerKw(parseFloat(e.target.value))}
              className="est-select"
              aria-label="Select EV charger rating"
            >
              <option value={0}>None</option>
              <option value={3.3}>3.3 kW</option>
              <option value={7.4}>7.4 kW</option>
            </select>
          </div>
        </div>

        <span className="eyebrow">4. Automation, Backup &amp; Safety</span>
        <div className="addon-grid addon-grid-3" style={{ marginBottom: 20 }}>
          <label className={`addon-check${smartSwitches ? ' checked' : ''}`}>
            <input type="checkbox" checked={smartSwitches} onChange={(e) => setSmartSwitches(e.target.checked)} />
            <span>Wi-Fi Smart Switches</span>
          </label>
          <label className={`addon-check${autoWaterCtrl ? ' checked' : ''}`}>
            <input type="checkbox" checked={autoWaterCtrl} onChange={(e) => setAutoWaterCtrl(e.target.checked)} />
            <span>Auto Tank Controller</span>
          </label>
          <label className={`addon-check${motionSensors ? ' checked' : ''}`}>
            <input type="checkbox" checked={motionSensors} onChange={(e) => setMotionSensors(e.target.checked)} />
            <span>Motion Sensors</span>
          </label>
          <label className={`addon-check${cctvWiring ? ' checked' : ''}`}>
            <input type="checkbox" checked={cctvWiring} onChange={(e) => setCctvWiring(e.target.checked)} />
            <span>CCTV Power Wiring</span>
          </label>
          <label className={`addon-check${smartGate ? ' checked' : ''}`}>
            <input type="checkbox" checked={smartGate} onChange={(e) => setSmartGate(e.target.checked)} />
            <span>Smart Gate / Doorbell</span>
          </label>
          <label className={`addon-check${inverterBackup ? ' checked' : ''}`}>
            <input type="checkbox" checked={inverterBackup} onChange={(e) => setInverterBackup(e.target.checked)} />
            <span>Inverter / UPS Backup</span>
          </label>
          <label className={`addon-check${solarPrep ? ' checked' : ''}`}>
            <input type="checkbox" checked={solarPrep} onChange={(e) => setSolarPrep(e.target.checked)} />
            <span>Solar ACDB / DCDB</span>
          </label>
          <label className={`addon-check${chemicalEarthing ? ' checked' : ''}`}>
            <input type="checkbox" checked={chemicalEarthing} onChange={(e) => setChemicalEarthing(e.target.checked)} />
            <span>Chemical Earthing</span>
          </label>
          <label className={`addon-check${generatorAts ? ' checked' : ''}`}>
            <input type="checkbox" checked={generatorAts} onChange={(e) => setGeneratorAts(e.target.checked)} />
            <span>Generator / ATS</span>
          </label>
          <label className={`addon-check${dbDressing ? ' checked' : ''}`}>
            <input type="checkbox" checked={dbDressing} onChange={(e) => setDbDressing(e.target.checked)} />
            <span>DB Panel Dressing</span>
          </label>
        </div>

        <div className="est-submit-bar">
          <div className="qb-field" style={{ flex: 1 }}>
            <label htmlFor="est-loc">Site Town / Area</label>
            <input
              id="est-loc"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Nagercoil, Marthandam, Thuckalay"
            />
          </div>
          <button
            type="button"
            className="btn btn-primary est-ok-btn"
            onClick={() => setShowSheetModal(true)}
          >
            <i className="fas fa-bolt" /> OK — Show Engineering Sheet
          </button>
        </div>
      </div>

      {/* Popup Modal for Live Engineering Sheet */}
      {showSheetModal && (
        <div
          className="quick-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSheetModal(false);
          }}
        >
          <div
            className="quick-modal glass-card est-sheet-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Engineering Load Sheet"
          >
            <button
              type="button"
              className="quick-modal-close"
              aria-label="Close engineering sheet"
              onClick={() => setShowSheetModal(false)}
            >
              <i className="fas fa-times" />
            </button>

            <span className="eyebrow" style={{ marginBottom: 6 }}>Live Engineering Sheet</span>
            <h2 style={{ fontSize: '1.4rem', marginBottom: 4 }}>Recommended Setup</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', marginBottom: 14 }}>
              {activePreset.label} ({floors}) • {activePreset.baseScope}
            </p>

            <div className="est-metrics" style={{ marginBottom: 14 }}>
              <div className="est-metric-card">
                <span className="cm-label">Connected Load</span>
                <strong className="text-gradient">{connectedKw} kW</strong>
                <small>Peak demand ~{demandKw} kW</small>
              </div>
              <div className="est-metric-card">
                <span className="cm-label">Supply Phase</span>
                <strong>{recommendedPhase}</strong>
                <small>{isThreePhase ? 'Balanced 3-phase' : 'Standard 1-phase'}</small>
              </div>
            </div>

            <div className="est-specs">
              <div className="est-spec-row">
                <span>Suggested DB Size</span>
                <strong className="mono">{recommendedDb}</strong>
              </div>
              <div className="est-spec-row">
                <span>Main Breaker &amp; RCCB</span>
                <strong className="mono">{recommendedBreaker}</strong>
              </div>
              <div className="est-spec-row">
                <span>Total MCB Circuits</span>
                <strong className="mono">
                  {totalMcbs} ({lightingCircuits}L / {powerCircuits}P / {dedicatedCircuits}D)
                </strong>
              </div>
              <div className="est-spec-row">
                <span>Main Incomer Cable</span>
                <strong className="mono">{incomerCable}</strong>
              </div>
              <div className="est-spec-row">
                <span>Sub-Circuit Wires</span>
                <strong className="mono">1.5 / 2.5 / 4.0 sq.mm FRLS</strong>
              </div>
              <div className="est-spec-row">
                <span>Inverter / UPS Sizing</span>
                <strong className="mono">{recommendedInverter}</strong>
              </div>
            </div>

            <div className="est-modal-actions">
              <button type="button" onClick={sendToWhatsApp} className="btn btn-primary">
                <i className="fab fa-whatsapp" /> Send to WhatsApp
              </button>
              <a href="tel:8220296610" className="btn btn-secondary">
                <i className="fas fa-phone" /> Call +91 8220296610
              </a>
            </div>

            <p style={{ fontSize: '0.73rem', color: 'var(--text-subtle)', marginTop: 10 }}>
              * L = Lighting, P = Power, D = Dedicated AC/Geyser/Motor/EV. Final BOQ confirmed on-site.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
