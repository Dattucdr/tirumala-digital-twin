import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Footprints,
  Info,
  MapPin,
  Moon,
  Pause,
  Play,
  ShieldAlert,
  Sun,
  Sunrise,
  Sunset,
  Users,
  X
} from 'lucide-react';
import {
  CAMERA_STOPS,
  SEVEN_DOORS_ORDER,
  TEMPLE_STRUCTURES,
  TimeOfDayPreset
} from './data/templeData';
import { DoorLabelProjected, TirumalaSceneManager } from './engine/sceneManager';

function NamamEmblem() {
  return (
    <svg viewBox="0 0 40 40" className="loading-namam" fill="none" aria-hidden="true">
      <path
        d="M9 6C10.5 22 14 29 20 31C26 29 29.5 22 31 6"
        stroke="#F6F0E0"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      <path
        d="M20 9V27"
        stroke="#C5382A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="34" r="2.2" fill="#E7BE6A" />
    </svg>
  );
}

export default function App() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const managerRef = useRef<TirumalaSceneManager | null>(null);

  const [loadPct, setLoadPct] = useState(0);
  const [loadStatus, setLoadStatus] = useState('Preparing sacred architectural data…');
  const [ready, setReady] = useState(false);

  const [stopIdx, setStopIdx] = useState(0);
  const [autoTour, setAutoTour] = useState(false);
  const [timePreset, setTimePreset] = useState<TimeOfDayPreset>('morning');
  const [showCrowd, setShowCrowd] = useState(true);
  const [showPins, setShowPins] = useState(true);
  const [exploreMode, setExploreMode] = useState<'orbit' | 'walk'>('orbit');
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [inspectorTab, setInspectorTab] = useState<'details' | 'doors'>('details');
  const [doorLabels, setDoorLabels] = useState<DoorLabelProjected[]>([]);

  const activeStop = CAMERA_STOPS[stopIdx];
  const activeStruct = TEMPLE_STRUCTURES[activeStop.structureId];

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const mgr = new TirumalaSceneManager(el, {
      onProgress: (pct, status) => {
        setLoadPct(pct);
        setLoadStatus(status);
        if (pct >= 100) {
          setTimeout(() => setReady(true), 250);
        }
      },
      onDoorLabels: (labels) => setDoorLabels(labels)
    });
    managerRef.current = mgr;

    // Expose safe read-only debug handle on window for visual verification checks
    (window as unknown as Record<string, unknown>).__tirumala = {
      goToStopIndex: (idx: number, duration = 0.05) => {
        const clamped = Math.max(0, Math.min(CAMERA_STOPS.length - 1, idx));
        setStopIdx(clamped);
        mgr.goToStop(CAMERA_STOPS[clamped], duration);
      },
      setTime: (p: TimeOfDayPreset) => {
        setTimePreset(p);
        mgr.applyTimeOfDay(p);
      },
      setInspector: (open: boolean, tab: 'details' | 'doors' = 'details') => {
        setInspectorOpen(open);
        setInspectorTab(tab);
      },
      snapshot: () => mgr.getCameraSnapshot(),
      stopCount: CAMERA_STOPS.length
    };

    return () => {
      mgr.dispose();
      managerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!autoTour || !ready) return;
    const timer = window.setInterval(() => {
      setStopIdx((prev) => {
        const next = (prev + 1) % CAMERA_STOPS.length;
        managerRef.current?.goToStop(CAMERA_STOPS[next], 2.2);
        return next;
      });
    }, 6200);
    return () => window.clearInterval(timer);
  }, [autoTour, ready]);

  const selectStop = (idx: number) => {
    const clamped = (idx + CAMERA_STOPS.length) % CAMERA_STOPS.length;
    setStopIdx(clamped);
    setAutoTour(false);
    managerRef.current?.goToStop(CAMERA_STOPS[clamped], 1.65);
  };

  const handleTime = (preset: TimeOfDayPreset) => {
    setTimePreset(preset);
    managerRef.current?.applyTimeOfDay(preset);
  };

  const toggleCrowd = () => {
    const next = !showCrowd;
    setShowCrowd(next);
    managerRef.current?.setCrowdVisible(next);
  };

  const togglePins = () => {
    const next = !showPins;
    setShowPins(next);
    managerRef.current?.setDoorPinsVisible(next);
  };

  const toggleMode = () => {
    const next = exploreMode === 'orbit' ? 'walk' : 'orbit';
    setExploreMode(next);
    managerRef.current?.setExploreMode(next);
  };

  const jumpToDoor = (doorStructureId: string) => {
    const idx = CAMERA_STOPS.findIndex((s) => s.structureId === doorStructureId);
    if (idx >= 0) {
      selectStop(idx);
      setInspectorTab('details');
    }
  };

  return (
    <div className="app-root">
      {/* 3D WebGL Canvas Host */}
      <div ref={hostRef} className="canvas-host" />

      {/* Projected 3D Seven-Door Markers */}
      {showPins && ready && (
        <div className="door-labels-layer">
          {doorLabels.map((dl) => (
            <div
              key={dl.door}
              className={`door-pin ${dl.interpretive ? 'interpretive' : ''}`}
              style={{ left: dl.x, top: dl.y }}
            >
              {dl.label}
            </div>
          ))}
        </div>
      )}

      {/* Loading Overlay */}
      <div className={`loading-overlay ${ready ? 'hidden' : ''}`}>
        <div className="loading-card">
          <NamamEmblem />
          <h1 className="loading-title">Tirumala Sri Venkateswara</h1>
          <p className="loading-sub">3D Digital Twin · Architectural Reconstruction</p>
          <div className="loading-bar-track">
            <div className="loading-bar-fill" style={{ width: `${loadPct}%` }} />
          </div>
          <p className="loading-status">{loadStatus}</p>
        </div>
      </div>

      {/* Top HUD Bar */}
      <div className="hud-top">
        <div className="hud-top-left">
          <div className="brand-card">
            <div className="brand-emblem">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                <path
                  d="M5 4C6 13 8.5 18 12 19.5C15.5 18 18 13 19 4"
                  stroke="#F6F0E0"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path d="M12 6V16.5" stroke="#C5382A" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="brand-title">{activeStop.label}</div>
              <div className="brand-meta">
                <span>{activeStruct.category}</span>
                <span className={`confidence-pill ${activeStruct.confidence}`}>
                  {activeStruct.confidence === 'VERIFIED'
                    ? 'Verified'
                    : activeStruct.confidence === 'ESTIMATED'
                      ? 'Estimated'
                      : 'Interpretive'}
                </span>
              </div>
            </div>
          </div>

          {activeStop.requiresInterpretiveAccess && (
            <div className="interpretive-banner">
              <ShieldAlert size={13} />
              <span>
                Interpretive Visualization — Restricted interior zone (no TTD photography)
              </span>
            </div>
          )}

          <div className="controls-hint">
            Drag to look · Scroll to zoom · WASD / Arrows to walk · Shift to sprint
          </div>
        </div>

        <div className="top-actions">
          <div className="chip-group" role="group" aria-label="Time of day">
            <button
              className={`icon-btn ${timePreset === 'dawn' ? 'active' : ''}`}
              onClick={() => handleTime('dawn')}
              title="Suprabhatam Dawn"
            >
              <Sunrise size={15} />
            </button>
            <button
              className={`icon-btn ${timePreset === 'morning' ? 'active' : ''}`}
              onClick={() => handleTime('morning')}
              title="Morning Daylight"
            >
              <Sun size={15} />
            </button>
            <button
              className={`icon-btn ${timePreset === 'golden' ? 'active' : ''}`}
              onClick={() => handleTime('golden')}
              title="Golden Hour"
            >
              <Sunset size={15} />
            </button>
            <button
              className={`icon-btn ${timePreset === 'night' ? 'active' : ''}`}
              onClick={() => handleTime('night')}
              title="Night Deepam Darshan"
            >
              <Moon size={15} />
            </button>
          </div>

          <div className="chip-group">
            <button
              className={`icon-btn ${showCrowd ? 'active' : ''}`}
              onClick={toggleCrowd}
              title="Toggle Devotee Queue"
            >
              <Users size={15} />
            </button>
            <button
              className={`icon-btn ${showPins ? 'active' : ''}`}
              onClick={togglePins}
              title="Toggle Seven-Door Markers"
            >
              <MapPin size={15} />
            </button>
            <button
              className={`icon-btn ${exploreMode === 'walk' ? 'active' : ''}`}
              onClick={toggleMode}
              title={exploreMode === 'walk' ? 'Switch to Orbit Mode' : 'Switch to Eye-Level Walk'}
            >
              {exploreMode === 'walk' ? <Footprints size={15} /> : <Compass size={15} />}
            </button>
          </div>

          <button
            className={`icon-btn standalone-btn ${inspectorOpen ? 'active' : ''}`}
            onClick={() => setInspectorOpen((v) => !v)}
          >
            <Info size={15} />
            <span>Reference</span>
          </button>
        </div>
      </div>

      {/* Collapsible Architectural Reference & Seven-Door Inspector */}
      <aside className={`inspector-drawer ${inspectorOpen ? '' : 'closed'}`}>
        <div className="inspector-header">
          <div className="inspector-tabs">
            <button
              className={`tab-btn ${inspectorTab === 'details' ? 'active' : ''}`}
              onClick={() => setInspectorTab('details')}
            >
              Architecture
            </button>
            <button
              className={`tab-btn ${inspectorTab === 'doors' ? 'active' : ''}`}
              onClick={() => setInspectorTab('doors')}
            >
              7 Doors Guide
            </button>
          </div>
          <button className="icon-btn" onClick={() => setInspectorOpen(false)} aria-label="Close panel">
            <X size={16} />
          </button>
        </div>

        <div className="inspector-body">
          {inspectorTab === 'details' ? (
            <>
              <div>
                <h2 className="struct-title">{activeStruct.name}</h2>
                {activeStruct.traditionalName && (
                  <p className="struct-trad">{activeStruct.traditionalName}</p>
                )}
              </div>

              <div className="info-box">
                <div className="info-label">Description</div>
                <p>{activeStruct.description}</p>
              </div>

              <div className="info-box">
                <div className="info-label">Dimensions (Verified / Modeled)</div>
                <p>{activeStruct.dimensions}</p>
              </div>

              <div className="info-box">
                <div className="info-label">Relative Position</div>
                <p>{activeStruct.relativePosition}</p>
              </div>

              <div className="info-box">
                <div className="info-label">Source References</div>
                <p>{activeStruct.sources}</p>
              </div>

              <div
                className={`info-box ${activeStruct.confidence === 'INTERPRETIVE' ? 'info-box-warn' : ''}`}
              >
                <div className="info-label">Confidence · {activeStruct.confidence}</div>
                <p>{activeStruct.confidenceNote}</p>
              </div>
            </>
          ) : (
            <>
              <div className="info-box info-box-warn">
                <div className="info-label">Seven Doors Tradition vs Physical Layout</div>
                <p>
                  Tirumala has <strong>3 major compound/portal gateways</strong> (Mahadwaram,
                  Vendi Vakili, Bangaru Vakili) followed by{' '}
                  <strong>4 inner ritual hall thresholds</strong> leading to Kulasekhara Padi —
                  not seven freestanding walls.
                </p>
              </div>

              {SEVEN_DOORS_ORDER.map((sid) => {
                const st = TEMPLE_STRUCTURES[sid];
                const isAct = activeStop.structureId === sid;
                return (
                  <button
                    key={sid}
                    className={`door-item ${isAct ? 'active' : ''}`}
                    onClick={() => jumpToDoor(sid)}
                  >
                    <div className="door-item-head">
                      <span>
                        Door {st.doorNumber}: {st.name.split(' (')[0]}
                      </span>
                      <span className={`confidence-pill ${st.confidence}`}>
                        {st.confidence === 'VERIFIED' ? 'Verified' : 'Interpretive'}
                      </span>
                    </div>
                    <div className="door-item-sub">{st.doorClassification}</div>
                  </button>
                );
              })}
            </>
          )}
        </div>
      </aside>

      {/* Bottom Guided Darshan Dock */}
      <div className="hud-bottom">
        <div className="narration-strip">{activeStop.narration}</div>
        <div className="dock-bar">
          <button
            className="icon-btn"
            onClick={() => selectStop(stopIdx - 1)}
            title="Previous viewpoint"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className={`icon-btn ${autoTour ? 'active' : ''}`}
            onClick={() => setAutoTour((v) => !v)}
            title={autoTour ? 'Pause guided tour' : 'Play guided Darshan tour'}
          >
            {autoTour ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <button
            className="icon-btn"
            onClick={() => selectStop(stopIdx + 1)}
            title="Next viewpoint"
          >
            <ChevronRight size={16} />
          </button>
          <div className="dock-divider" />
          <div className="stops-scroll">
            {CAMERA_STOPS.map((stop, idx) => (
              <button
                key={stop.id}
                className={`stop-pill ${idx === stopIdx ? 'active' : ''} ${
                  stop.doorNumber ? 'door-marker' : ''
                }`}
                onClick={() => selectStop(idx)}
              >
                {stop.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
