import { Canvas, useFrame } from "@react-three/fiber";
import { AnimatePresence, motion } from "framer-motion";
import CountUp from "react-countup";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Building2,
  CalendarDays,
  Car,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  CreditCard,
  Eye,
  FileCheck2,
  FileText,
  Filter,
  Fuel,
  Gauge,
  Landmark,
  Layers3,
  LockKeyhole,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Plus,
  Radio,
  RefreshCw,
  ScanSearch,
  Search,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Timer,
  TrendingUp,
  Upload,
  UserCheck,
  Users,
  WalletCards,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type ViewId =
  | "discovery"
  | "asset"
  | "escrow"
  | "rentals"
  | "fleet"
  | "lending"
  | "risk"
  | "investor";

type ContextId = "buy" | "rent" | "capital";
type AssetState = "ACTIVE" | "ESCROW_LOCKED" | "RENTED";
type QueueStatus = "Pending" | "Approved" | "Rejected";

type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  location: string;
  price: number;
  dailyRate: number;
  valuation: number;
  mileage: string;
  transmission: string;
  fuel: string;
  trust: number;
  state: AssetState;
  owner: string;
  image: string;
  tags: string[];
  inspection: string;
  logbook: string;
  insurance: string;
  loanLimit: number;
  utilization: number;
};

type QueueItem = {
  id: string;
  name: string;
  doc: string;
  value: string;
  signal: string;
  status: QueueStatus;
};

const navItems: Array<{
  id: ViewId;
  label: string;
  sub: string;
  icon: typeof Car;
}> = [
  { id: "discovery", label: "Discovery", sub: "Buy, rent, pledge", icon: Search },
  { id: "asset", label: "Asset Studio", sub: "Proof cockpit", icon: Layers3 },
  { id: "escrow", label: "Escrow", sub: "M-Pesa settlement", icon: WalletCards },
  { id: "rentals", label: "Rentals", sub: "Booking controls", icon: CalendarDays },
  { id: "fleet", label: "Fleet Cockpit", sub: "Operator SaaS", icon: Building2 },
  { id: "lending", label: "Lending", sub: "Logbook capital", icon: Landmark },
  { id: "risk", label: "Risk Ops", sub: "Verification queue", icon: ShieldAlert },
  { id: "investor", label: "Investor Lab", sub: "Yield simulation", icon: BarChart3 },
];

const vehicles: Vehicle[] = [
  {
    id: "RR-001",
    make: "Toyota",
    model: "Fielder Hybrid",
    year: 2018,
    location: "Westlands, Nairobi",
    price: 1450000,
    dailyRate: 7200,
    valuation: 1520000,
    mileage: "69,400 km",
    transmission: "Automatic",
    fuel: "Hybrid",
    trust: 94,
    state: "ACTIVE",
    owner: "Lusaka Drive Motors",
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80",
    tags: ["Verified logbook", "NTSA synced", "Rental-ready"],
    inspection: "112-point inspection passed",
    logbook: "KDA 418P ownership matched",
    insurance: "Comprehensive cover active",
    loanLimit: 912000,
    utilization: 86,
  },
  {
    id: "RR-002",
    make: "Nissan",
    model: "Note e-Power",
    year: 2019,
    location: "Kilimani, Nairobi",
    price: 980000,
    dailyRate: 5400,
    valuation: 1030000,
    mileage: "54,900 km",
    transmission: "Automatic",
    fuel: "Hybrid",
    trust: 87,
    state: "ESCROW_LOCKED",
    owner: "Amani Auto Hub",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    tags: ["Buyer hold active", "Clean registry", "Escrow funded"],
    inspection: "Minor bumper repair disclosed",
    logbook: "KCY 902L escrow lock",
    insurance: "Third-party plus rider",
    loanLimit: 618000,
    utilization: 73,
  },
  {
    id: "RR-003",
    make: "Mazda",
    model: "CX-5",
    year: 2017,
    location: "Nyali, Mombasa",
    price: 2380000,
    dailyRate: 9800,
    valuation: 2450000,
    mileage: "82,100 km",
    transmission: "Automatic",
    fuel: "Diesel",
    trust: 91,
    state: "ACTIVE",
    owner: "Coast Executive Fleet",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    tags: ["Fleet maintained", "GPS tracker", "Insurance verified"],
    inspection: "Turbo pressure within range",
    logbook: "KDG 771W owner confirmed",
    insurance: "Rental policy active",
    loanLimit: 1470000,
    utilization: 92,
  },
  {
    id: "RR-004",
    make: "Subaru",
    model: "Forester XT",
    year: 2016,
    location: "Karen, Nairobi",
    price: 1980000,
    dailyRate: 8300,
    valuation: 2050000,
    mileage: "97,600 km",
    transmission: "Automatic",
    fuel: "Petrol",
    trust: 78,
    state: "RENTED",
    owner: "Mavuno Mobility",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
    tags: ["Active booking", "Deposit held", "Return due"],
    inspection: "Tyres flagged for next service",
    logbook: "KDB 664X owner confirmed",
    insurance: "Comprehensive cover active",
    loanLimit: 1180000,
    utilization: 89,
  },
  {
    id: "RR-005",
    make: "Isuzu",
    model: "D-Max Double Cab",
    year: 2020,
    location: "Eldoret",
    price: 3260000,
    dailyRate: 12500,
    valuation: 3400000,
    mileage: "61,800 km",
    transmission: "Manual",
    fuel: "Diesel",
    trust: 96,
    state: "ACTIVE",
    owner: "Rift Logistics",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
    tags: ["Commercial grade", "Telematics", "High LTV"],
    inspection: "Chassis scan clear",
    logbook: "KCZ 501M registry matched",
    insurance: "Commercial cover active",
    loanLimit: 2040000,
    utilization: 81,
  },
  {
    id: "RR-006",
    make: "Mercedes-Benz",
    model: "E250",
    year: 2015,
    location: "Lavington, Nairobi",
    price: 2850000,
    dailyRate: 15500,
    valuation: 2920000,
    mileage: "74,300 km",
    transmission: "Automatic",
    fuel: "Petrol",
    trust: 89,
    state: "ACTIVE",
    owner: "Prestige Drive KE",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    tags: ["Premium rental", "Escrow eligible", "Clean title"],
    inspection: "Electronics diagnostic clear",
    logbook: "KCK 227T owner confirmed",
    insurance: "Executive hire cover active",
    loanLimit: 1752000,
    utilization: 68,
  },
];

const initialQueue: QueueItem[] = [
  {
    id: "USR-8492",
    name: "Davies Mutuku",
    doc: "Logbook",
    value: "KES 2.38M",
    signal: "VIN mismatch needs manual review",
    status: "Pending",
  },
  {
    id: "USR-3012",
    name: "Edwin Ohana",
    doc: "National ID",
    value: "Trust tier upgrade",
    signal: "Selfie and ID OCR match at 98.2%",
    status: "Pending",
  },
  {
    id: "AST-7710",
    name: "Coast Executive Fleet",
    doc: "Insurance",
    value: "12 vehicle renewal",
    signal: "Policy active but one plate omitted",
    status: "Pending",
  },
];

const trustSignals = [
  { label: "National ID match", value: "Verified", icon: UserCheck },
  { label: "M-Pesa line ownership", value: "Safaricom matched", icon: Phone },
  { label: "Active contract integrity", value: "No disputes", icon: ShieldCheck },
  { label: "Asset registry sync", value: "5 documents clear", icon: FileCheck2 },
];

const formatKes = (amount: number) =>
  new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>("investor");
  const [context, setContext] = useState<ContextId>("buy");
  const [query, setQuery] = useState("");
  const [selectedAssetId, setSelectedAssetId] = useState(vehicles[0].id);
  const [holdAsset, setHoldAsset] = useState<Vehicle | null>(null);
  const [trustOpen, setTrustOpen] = useState(false);

  const selectedAsset = useMemo(
    () => vehicles.find((vehicle) => vehicle.id === selectedAssetId) ?? vehicles[0],
    [selectedAssetId],
  );

  const openAsset = (vehicle: Vehicle) => {
    setSelectedAssetId(vehicle.id);
    setActiveView("asset");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand-lockup" onClick={() => setActiveView("investor")} type="button">
          <span className="brand-mark">
            <RadarSweep />
          </span>
          <span>
            <strong>Ride Radar</strong>
            <small>Vehicle economy OS</small>
          </span>
        </button>

        <nav className="sidebar-nav" aria-label="Primary demo modules">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${activeView === item.id ? "active" : ""}`}
                onClick={() => setActiveView(item.id)}
                type="button"
              >
                <Icon size={19} />
                <span>
                  <strong>{item.label}</strong>
                  <small>{item.sub}</small>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-proof">
          <span className="proof-label">Demo stack</span>
          <div className="proof-row">
            <ShieldCheck size={16} />
            Trust score engine
          </div>
          <div className="proof-row">
            <CreditCard size={16} />
            Escrow settlement
          </div>
          <div className="proof-row">
            <Activity size={16} />
            Fleet telemetry
          </div>
        </div>
      </aside>

      <main className="main-canvas">
        <GlobalTrustHeader open={trustOpen} onOpenChange={setTrustOpen} />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {activeView === "discovery" && (
              <DiscoveryView
                context={context}
                onContextChange={setContext}
                query={query}
                onQueryChange={setQuery}
                onOpenAsset={openAsset}
                onEscrowHold={setHoldAsset}
              />
            )}
            {activeView === "asset" && (
              <AssetStudioView asset={selectedAsset} onNavigate={setActiveView} />
            )}
            {activeView === "escrow" && <EscrowView asset={selectedAsset} />}
            {activeView === "rentals" && <RentalsView asset={selectedAsset} />}
            {activeView === "fleet" && <FleetCockpitView />}
            {activeView === "lending" && <LendingView asset={selectedAsset} />}
            {activeView === "risk" && <RiskOpsView />}
            {activeView === "investor" && (
              <InvestorLabView
                onExplore={() => {
                  setContext("buy");
                  setActiveView("discovery");
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="mobile-nav" aria-label="Mobile modules">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={activeView === item.id ? "active" : ""}
              onClick={() => setActiveView(item.id)}
              type="button"
              aria-label={item.label}
            >
              <Icon size={21} />
              <span>{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
        <button type="button" onClick={() => setActiveView("investor")} aria-label="More modules">
          <Menu size={21} />
          <span>More</span>
        </button>
      </nav>

      <EscrowHoldModal asset={holdAsset} onClose={() => setHoldAsset(null)} />
    </div>
  );
}

function GlobalTrustHeader({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <div
      className="trust-header"
      onMouseEnter={() => onOpenChange(true)}
      onMouseLeave={() => onOpenChange(false)}
    >
      <button className="trust-pill" onClick={() => onOpenChange(!open)} type="button">
        <ShieldCheck size={18} />
        <span>Trust score</span>
        <strong>92</strong>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="trust-popover"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            <div className="popover-title">
              <span>Audited trust profile</span>
              <BadgeCheck size={18} />
            </div>
            {trustSignals.map((signal) => {
              const Icon = signal.icon;
              return (
                <div className="trust-signal" key={signal.label}>
                  <Icon size={16} />
                  <span>{signal.label}</span>
                  <strong>{signal.value}</strong>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DiscoveryView({
  context,
  onContextChange,
  query,
  onQueryChange,
  onOpenAsset,
  onEscrowHold,
}: {
  context: ContextId;
  onContextChange: (context: ContextId) => void;
  query: string;
  onQueryChange: (query: string) => void;
  onOpenAsset: (vehicle: Vehicle) => void;
  onEscrowHold: (vehicle: Vehicle) => void;
}) {
  const filteredVehicles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return vehicles.filter((vehicle) => {
      const haystack = [vehicle.make, vehicle.model, vehicle.location, vehicle.owner, ...vehicle.tags]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(normalized)) return false;
      if (context === "rent") return vehicle.state !== "ESCROW_LOCKED";
      if (context === "capital") return vehicle.loanLimit > 900000;
      return true;
    });
  }, [context, query]);

  const contextCopy = {
    buy: {
      title: "Verified vehicle marketplace",
      body: "Browse cars with logbook proof, inspection telemetry, and escrow settlement ready before the first call.",
      metric: "KES 12.9M",
      label: "escrow-ready inventory",
    },
    rent: {
      title: "Rental marketplace and fleet demand",
      body: "Expose vehicles to verified renters with dynamic deposits, calendar controls, and handover evidence.",
      metric: "84.2%",
      label: "active fleet utilization",
    },
    capital: {
      title: "Logbook capital unlock",
      body: "Turn verified cars into collateral with risk scoring, instant LTV bands, and compliant repayment rails.",
      metric: "KES 7.8M",
      label: "available loan limit",
    },
  }[context];

  return (
    <section className="workspace discovery-workspace">
      <div className="workspace-hero discovery-hero">
        <div>
          <span className="eyebrow">Unified discovery hub</span>
          <h1>{contextCopy.title}</h1>
          <p>{contextCopy.body}</p>
        </div>
        <div className="hero-metric">
          <span>{contextCopy.label}</span>
          <strong>{contextCopy.metric}</strong>
        </div>
      </div>

      <div className="context-tabs" role="tablist" aria-label="Discovery context">
        <button
          className={context === "buy" ? "active" : ""}
          onClick={() => onContextChange("buy")}
          type="button"
        >
          <Car size={18} />
          Buy vehicles
        </button>
        <button
          className={context === "rent" ? "active" : ""}
          onClick={() => onContextChange("rent")}
          type="button"
        >
          <CalendarDays size={18} />
          Rent from fleets
        </button>
        <button
          className={context === "capital" ? "active" : ""}
          onClick={() => onContextChange("capital")}
          type="button"
        >
          <Landmark size={18} />
          Unlock capital
        </button>
      </div>

      <div className="search-panel">
        <label className="search-box">
          <Search size={20} />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search make, model, owner, or location..."
          />
        </label>
        <button className="icon-command" type="button" aria-label="Open filters">
          <SlidersHorizontal size={20} />
          <span>Filters</span>
        </button>
        <button className="icon-command subtle" type="button" aria-label="Verified only">
          <ShieldCheck size={20} />
          <span>Verified only</span>
        </button>
      </div>

      <div className="asset-grid">
        {filteredVehicles.map((vehicle) => (
          <AssetCard
            key={vehicle.id}
            vehicle={vehicle}
            context={context}
            onOpen={() => {
              if (vehicle.state === "ESCROW_LOCKED") {
                onEscrowHold(vehicle);
                return;
              }
              onOpenAsset(vehicle);
            }}
          />
        ))}
      </div>
    </section>
  );
}

function AssetCard({
  vehicle,
  context,
  onOpen,
}: {
  vehicle: Vehicle;
  context: ContextId;
  onOpen: () => void;
}) {
  const stateMeta = {
    ACTIVE: { label: "Verified", icon: CheckCircle2 },
    ESCROW_LOCKED: { label: "In escrow", icon: LockKeyhole },
    RENTED: { label: "Unavailable", icon: Timer },
  }[vehicle.state];
  const StateIcon = stateMeta.icon;
  const contextValue =
    context === "rent"
      ? `${formatKes(vehicle.dailyRate)} / day`
      : context === "capital"
        ? `${formatKes(vehicle.loanLimit)} loan limit`
        : formatKes(vehicle.price);

  return (
    <button
      className={`asset-card state-${vehicle.state.toLowerCase()}`}
      onClick={onOpen}
      type="button"
    >
      <span className="asset-image-wrap">
        <img src={vehicle.image} alt={`${vehicle.make} ${vehicle.model}`} loading="lazy" />
        <span className="asset-status">
          <StateIcon size={14} />
          {stateMeta.label}
        </span>
      </span>
      <span className="asset-card-body">
        <span className="asset-title-row">
          <strong>
            {vehicle.make} {vehicle.model}
          </strong>
          <small>{vehicle.year}</small>
        </span>
        <span className="asset-price">{contextValue}</span>
        <span className="asset-location">
          <MapPin size={14} />
          {vehicle.location}
        </span>
        <span className="asset-metrics">
          <span>
            <Gauge size={14} />
            {vehicle.mileage}
          </span>
          <span>
            <Fuel size={14} />
            {vehicle.fuel}
          </span>
        </span>
        <span className="trust-meter">
          <span>
            <Shield size={14} />
            Asset trust
          </span>
          <strong>{vehicle.trust}</strong>
        </span>
      </span>
    </button>
  );
}

function AssetStudioView({
  asset,
  onNavigate,
}: {
  asset: Vehicle;
  onNavigate: (view: ViewId) => void;
}) {
  const [activeHotspot, setActiveHotspot] = useState("engine");

  const hotspotDetails = {
    engine: {
      title: "Engine hotspot active",
      status: "Mechanically verified",
      detail: "Compression ratio 10.5:1 with clean OBD diagnostic scan.",
    },
    chassis: {
      title: "Chassis scan active",
      status: "No structural flags",
      detail: "VIN alignment, underbody scan, and frame weld check passed.",
    },
    registry: {
      title: "Registry proof active",
      status: "Ownership matched",
      detail: `${asset.logbook}. Registry record is linked to seller wallet.`,
    },
  }[activeHotspot as "engine" | "chassis" | "registry"];

  return (
    <section className="workspace">
      <div className="asset-studio-layout">
        <div className="studio-main">
          <div className="section-heading">
            <span className="eyebrow">Immersive asset detail</span>
            <h1>
              {asset.make} {asset.model}
            </h1>
            <p>
              A verified digital asset object combining sale eligibility, rental readiness, and
              collateral value in one proof cockpit.
            </p>
          </div>

          <div className="studio-canvas-panel">
            <Canvas
              camera={{ position: [5, 3, 6], fov: 42 }}
              gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
              dpr={[1, 1.8]}
              data-testid="asset-canvas"
            >
              <color attach="background" args={["#090b10"]} />
              <ambientLight intensity={0.72} />
              <directionalLight position={[4, 8, 6]} intensity={2.1} />
              <directionalLight position={[-4, 2, -5]} intensity={0.7} color="#00e5ff" />
              <VehicleMesh activeHotspot={activeHotspot} onHotspotChange={setActiveHotspot} />
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.88, 0]}>
                <circleGeometry args={[3.6, 64]} />
                <meshBasicMaterial color="#000000" transparent opacity={0.38} />
              </mesh>
            </Canvas>
            <div className="canvas-caption">
              <span>WebGL proof studio</span>
              <strong>{asset.id}</strong>
            </div>
            <div className="canvas-hotspot-strip">
              {[
                ["engine", "Engine"],
                ["chassis", "Chassis"],
                ["registry", "Registry"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  className={activeHotspot === id ? "active" : ""}
                  type="button"
                  onClick={() => setActiveHotspot(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="asset-side-panel">
          <div className="asset-photo-panel">
            <img src={asset.image} alt={`${asset.make} ${asset.model}`} />
            <div>
              <span>{asset.location}</span>
              <strong>{formatKes(asset.price)}</strong>
            </div>
          </div>

          <div className="hotspot-readout">
            <span className="readout-dot" />
            <span>{hotspotDetails.title}</span>
            <strong>{hotspotDetails.status}</strong>
            <p>{hotspotDetails.detail}</p>
          </div>

          <div className="document-stack">
            <h2>Document audit stack</h2>
            <AuditRow icon={FileCheck2} title="NTSA logbook validation" detail={asset.logbook} />
            <AuditRow icon={Wrench} title="Inspection telemetry" detail={asset.inspection} />
            <AuditRow icon={ShieldCheck} title="Insurance policy" detail={asset.insurance} />
          </div>

          <div className="action-row">
            <button className="primary-action" onClick={() => onNavigate("escrow")} type="button">
              Start escrow <ArrowRight size={18} />
            </button>
            <button className="secondary-action" onClick={() => onNavigate("rentals")} type="button">
              Book rental
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}

function VehicleMesh({
  activeHotspot,
  onHotspotChange,
}: {
  activeHotspot: string;
  onHotspotChange: (id: string) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const [manualControl, setManualControl] = useState(false);
  const materials = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({
        color: "#00d4ff",
        metalness: 0.72,
        roughness: 0.28,
        emissive: "#00222b",
        emissiveIntensity: 0.25,
      }),
      glass: new THREE.MeshStandardMaterial({
        color: "#101820",
        metalness: 0.2,
        roughness: 0.08,
        transparent: true,
        opacity: 0.72,
      }),
      tire: new THREE.MeshStandardMaterial({
        color: "#111216",
        metalness: 0.2,
        roughness: 0.58,
      }),
    }),
    [],
  );

  useFrame((_, delta) => {
    if (group.current && !manualControl) {
      group.current.rotation.y += delta * 0.28;
    }
  });

  useEffect(() => {
    return () => {
      group.current?.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
    };
  }, []);

  return (
    <group
      ref={group}
      onPointerDown={() => setManualControl(true)}
      onPointerUp={() => setManualControl(false)}
      onPointerMove={(event) => {
        if (manualControl && group.current) {
          group.current.rotation.y += event.nativeEvent.movementX * 0.008;
          group.current.rotation.x = clamp(
            group.current.rotation.x + event.nativeEvent.movementY * 0.002,
            -0.24,
            0.24,
          );
        }
      }}
      position={[0, -0.08, 0]}
    >
      <mesh material={materials.body} position={[0, 0.05, 0]}>
        <boxGeometry args={[3.8, 0.62, 1.62]} />
      </mesh>
      <mesh material={materials.body} position={[-0.62, 0.65, 0]}>
        <boxGeometry args={[1.72, 0.78, 1.42]} />
      </mesh>
      <mesh material={materials.glass} position={[-0.68, 0.75, 0.03]}>
        <boxGeometry args={[1.18, 0.48, 1.48]} />
      </mesh>
      <mesh material={materials.body} position={[1.65, 0.2, 0]}>
        <boxGeometry args={[0.56, 0.42, 1.5]} />
      </mesh>
      {[
        [-1.28, -0.34, 0.88],
        [1.28, -0.34, 0.88],
        [-1.28, -0.34, -0.88],
        [1.28, -0.34, -0.88],
      ].map(([x, y, z]) => (
        <mesh key={`${x}-${z}`} rotation={[Math.PI / 2, 0, 0]} material={materials.tire} position={[x, y, z]}>
          <cylinderGeometry args={[0.34, 0.34, 0.24, 32]} />
        </mesh>
      ))}
      <mesh position={[1.95, 0.17, 0.47]}>
        <boxGeometry args={[0.04, 0.16, 0.18]} />
        <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[1.95, 0.17, -0.47]}>
        <boxGeometry args={[0.04, 0.16, 0.18]} />
        <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={1.6} />
      </mesh>
      <StudioHotspot
        id="engine"
        active={activeHotspot === "engine"}
        position={[1.05, 0.62, 0.86]}
        onSelect={onHotspotChange}
      />
      <StudioHotspot
        id="chassis"
        active={activeHotspot === "chassis"}
        position={[-0.15, -0.08, -1.08]}
        onSelect={onHotspotChange}
      />
      <StudioHotspot
        id="registry"
        active={activeHotspot === "registry"}
        position={[-1.65, 0.78, 0.86]}
        onSelect={onHotspotChange}
      />
    </group>
  );
}

function StudioHotspot({
  id,
  active,
  position,
  onSelect,
}: {
  id: string;
  active: boolean;
  position: [number, number, number];
  onSelect: (id: string) => void;
}) {
  return (
    <group
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(id);
      }}
    >
      <mesh>
        <sphereGeometry args={[active ? 0.12 : 0.09, 24, 24]} />
        <meshStandardMaterial
          color={active ? "#00e5ff" : "#ffb02e"}
          emissive={active ? "#00e5ff" : "#ffb02e"}
          emissiveIntensity={active ? 1.35 : 0.85}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[active ? 0.21 : 0.16, 0.012, 10, 40]} />
        <meshBasicMaterial color={active ? "#00e5ff" : "#ffb02e"} transparent opacity={0.82} />
      </mesh>
    </group>
  );
}

function AuditRow({
  icon: Icon,
  title,
  detail,
}: {
  icon: typeof Car;
  title: string;
  detail: string;
}) {
  return (
    <div className="audit-row">
      <Icon size={18} />
      <span>
        <strong>{title}</strong>
        <small>{detail}</small>
      </span>
      <Eye size={16} />
    </div>
  );
}

function EscrowView({ asset }: { asset: Vehicle }) {
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "pending" | "success">("idle");
  const platformFee = Math.min(asset.price * 0.015, 30000);
  const holdDeposit = asset.price * 0.04;
  const sellerNet = asset.price - platformFee;

  const startPayment = () => {
    setPaymentStatus("pending");
    window.setTimeout(() => setPaymentStatus("success"), 2100);
  };

  return (
    <section className="workspace">
      <div className="workspace-hero">
        <div>
          <span className="eyebrow">Escrow settlement pipeline</span>
          <h1>M-Pesa controlled payment lock</h1>
          <p>
            The buyer funds escrow first. Ride Radar releases the seller net only after asset
            proof, registry checks, and transfer signatures are complete.
          </p>
        </div>
        <div className="hero-metric">
          <span>Transaction value</span>
          <strong>{formatKes(asset.price)}</strong>
        </div>
      </div>

      <div className="escrow-grid">
        <div className="panel ledger-panel">
          <div className="section-heading compact">
            <span className="eyebrow">Ledger breakdown</span>
            <h2>
              {asset.make} {asset.model}
            </h2>
          </div>
          <LedgerLine label="Purchase price" value={asset.price} />
          <LedgerLine label="Platform escrow take-rate" value={platformFee} />
          <LedgerLine label="Required hold deposit" value={holdDeposit} />
          <LedgerLine label="Net seller transfer target" value={sellerNet} highlight />
          <div className="settlement-card">
            <CreditCard size={24} />
            <span>
              <strong>Paybill reconciliation simulated</strong>
              <small>Webhook: STK accepted, escrow wallet listening.</small>
            </span>
          </div>
          <button
            className="primary-action full"
            onClick={startPayment}
            disabled={paymentStatus === "pending"}
            type="button"
          >
            {paymentStatus === "success" ? "Escrow funded" : "Initiate M-Pesa STK push"}
            <Smartphone size={18} />
          </button>
        </div>

        <div className="panel progress-panel">
          <h2>Settlement state machine</h2>
          {[
            ["Offer accepted", "Complete", CheckCircle2],
            ["Buyer escrow funded", paymentStatus === "success" ? "Complete" : "Waiting", WalletCards],
            ["NTSA transfer verified", "Next", FileCheck2],
            ["Seller funds released", "Locked", LockKeyhole],
          ].map(([label, status, Icon]) => (
            <div className={`progress-row ${status.toString().toLowerCase()}`} key={label.toString()}>
              <Icon size={18} />
              <span>{label.toString()}</span>
              <strong>{status.toString()}</strong>
            </div>
          ))}
        </div>
      </div>

      <PaymentOverlay status={paymentStatus} onClose={() => setPaymentStatus("idle")} />
    </section>
  );
}

function LedgerLine({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div className={`ledger-line ${highlight ? "highlight" : ""}`}>
      <span>{label}</span>
      <strong>{formatKes(value)}</strong>
    </div>
  );
}

function PaymentOverlay({
  status,
  onClose,
}: {
  status: "idle" | "pending" | "success";
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {status !== "idle" && (
        <motion.div
          className="payment-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="payment-modal"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
          >
            {status === "pending" ? (
              <>
                <span className="loader-ring" />
                <h2>Waiting for M-Pesa approval</h2>
                <p>Interaction is locked while the simulated webhook confirms wallet funding.</p>
              </>
            ) : (
              <>
                <CheckCircle2 size={48} className="success-icon" />
                <h2>Escrow wallet funded</h2>
                <p>Settlement advanced. Registry transfer and seller payout remain protected.</p>
                <button className="primary-action" onClick={onClose} type="button">
                  Continue
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function RentalsView({ asset }: { asset: Vehicle }) {
  const [rangeStart, setRangeStart] = useState<number | null>(14);
  const [rangeEnd, setRangeEnd] = useState<number | null>(18);
  const lockedDays = [4, 5, 6, 22, 23, 24, 25];
  const selectedDays =
    rangeStart && rangeEnd ? Math.abs(rangeEnd - rangeStart) + 1 : rangeStart ? 1 : 0;
  const deposit = Math.round(asset.dailyRate * selectedDays * (asset.trust > 88 ? 1.6 : 2.4));

  const toggleDay = (day: number) => {
    if (lockedDays.includes(day)) return;
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(day);
      setRangeEnd(null);
      return;
    }
    setRangeEnd(day < rangeStart ? rangeStart : day);
    if (day < rangeStart) setRangeStart(day);
  };

  return (
    <section className="workspace">
      <div className="workspace-hero">
        <div>
          <span className="eyebrow">Tenant booking interface</span>
          <h1>Risk-adjusted rental checkout</h1>
          <p>
            Trust score, vehicle tier, and active bookings change deposits and availability before a
            renter reaches payment.
          </p>
        </div>
        <div className="hero-metric">
          <span>Selected asset</span>
          <strong>
            {asset.make} {asset.model}
          </strong>
        </div>
      </div>

      <div className="booking-grid">
        <div className="panel calendar-panel">
          <div className="panel-header">
            <div>
              <span className="eyebrow">June 2026</span>
              <h2>Availability calendar</h2>
            </div>
            <button className="icon-only" type="button" aria-label="Refresh calendar">
              <RefreshCw size={18} />
            </button>
          </div>
          <div className="calendar-grid">
            {Array.from({ length: 30 }, (_, index) => index + 1).map((day) => {
              const disabled = lockedDays.includes(day);
              const selected =
                !!rangeStart &&
                (day === rangeStart ||
                  day === rangeEnd ||
                  (!!rangeEnd && day > Math.min(rangeStart, rangeEnd) && day < Math.max(rangeStart, rangeEnd)));
              return (
                <button
                  key={day}
                  className={`${disabled ? "disabled" : ""} ${selected ? "selected" : ""}`}
                  onClick={() => toggleDay(day)}
                  disabled={disabled}
                  type="button"
                >
                  <span>{day}</span>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="panel rental-summary">
          <h2>Booking contract preview</h2>
          <SummaryRow label="Daily rate" value={formatKes(asset.dailyRate)} />
          <SummaryRow label="Selected rental days" value={`${selectedDays || 1} days`} />
          <SummaryRow label="Vehicle trust" value={`${asset.trust}/100`} />
          <div className="risk-pill">
            <ShieldCheck size={18} />
            <span>
              <strong>{asset.trust > 88 ? "Standard deposit tier" : "Elevated deposit tier"}</strong>
              <small>Deposit updates automatically from renter and asset risk.</small>
            </span>
          </div>
          <SummaryRow label="Refundable deposit" value={formatKes(deposit || asset.dailyRate * 2)} strong />
          <button className="primary-action full" type="button">
            Reserve and hold deposit <ArrowRight size={18} />
          </button>
        </aside>
      </div>
    </section>
  );
}

function SummaryRow({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className={`summary-row ${strong ? "strong" : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function FleetCockpitView() {
  return (
    <section className="workspace">
      <div className="workspace-hero">
        <div>
          <span className="eyebrow">Owner and fleet operator command center</span>
          <h1>Fleet cockpit active</h1>
          <p>
            A SaaS surface for rental operators to manage earnings, utilization, vehicle health,
            and live deployment telemetry.
          </p>
        </div>
        <button className="primary-action" type="button">
          Add new vehicle <Plus size={18} />
        </button>
      </div>

      <div className="metric-strip">
        <MetricCard label="Total revenue" value="KES 1,240,500" trend="+12.4%" icon={CircleDollarSign} />
        <MetricCard label="Utilization" value="84.2%" trend="Active days" icon={Activity} />
        <MetricCard label="Alerts" value="2" trend="Low fuel units" icon={AlertTriangle} warning />
      </div>

      <div className="fleet-grid">
        <div className="panel telemetry-map">
          <div className="map-toolbar">
            <span>
              <Radio size={17} />
              Live telemetry map
            </span>
            <strong>3 units streaming</strong>
          </div>
          <div className="map-stage">
            <span className="road road-a" />
            <span className="road road-b" />
            <span className="road road-c" />
            <span className="map-marker marker-a">
              <Navigation size={18} />
            </span>
            <span className="map-marker marker-b">
              <Car size={18} />
            </span>
            <span className="map-marker marker-c">
              <Fuel size={18} />
            </span>
            <div className="map-callout">
              <strong>Unit 01 moving</strong>
              <span>Mombasa Road, heading 127 deg</span>
            </div>
          </div>
        </div>

        <div className="panel deployment-panel">
          <h2>Active deployments</h2>
          {[
            ["Unit 01", "Moving", "Mombasa Road", "KES 18,400"],
            ["Unit 02", "Stationary", "Westlands", "KES 9,200"],
            ["Unit 03", "Return due", "JKIA", "KES 14,900"],
            ["Unit 04", "Service hold", "Industrial Area", "KES 0"],
          ].map(([unit, status, location, revenue]) => (
            <div className="deployment-row" key={unit}>
              <span>
                <strong>{unit}</strong>
                <small>{location}</small>
              </span>
              <em>{status}</em>
              <b>{revenue}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MetricCard({
  label,
  value,
  trend,
  icon: Icon,
  warning,
}: {
  label: string;
  value: string;
  trend: string;
  icon: typeof Car;
  warning?: boolean;
}) {
  return (
    <div className={`metric-card ${warning ? "warning" : ""}`}>
      <Icon size={23} />
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{trend}</small>
    </div>
  );
}

function LendingView({ asset }: { asset: Vehicle }) {
  const [mileage, setMileage] = useState(74000);
  const [requested, setRequested] = useState(asset.loanLimit * 0.72);
  const adjustedValuation = Math.max(asset.valuation - mileage * 1.8, asset.valuation * 0.78);
  const maxOffer = adjustedValuation * 0.62;
  const riskRate = asset.trust >= 90 ? 3.2 : 4.4;
  const approvedAmount = Math.min(requested, maxOffer);

  return (
    <section className="workspace">
      <div className="workspace-hero">
        <div>
          <span className="eyebrow">Capital intake and evaluation engine</span>
          <h1>Logbook loan offer simulation</h1>
          <p>
            The demo evaluates asset value, trust tier, and requested capital to produce a
            transparent collateral-backed offer.
          </p>
        </div>
        <div className="hero-metric">
          <span>Asset LTV ceiling</span>
          <strong>{formatKes(maxOffer)}</strong>
        </div>
      </div>

      <div className="lending-grid">
        <div className="panel pledge-form">
          <h2>Collateral pledge form</h2>
          <label>
            Logbook ID
            <span className="input-shell">
              <FileText size={18} />
              <input value={`${asset.id}-LOGBOOK`} readOnly />
            </span>
          </label>
          <label>
            VIN registration string
            <span className="input-shell">
              <ScanSearch size={18} />
              <input value="JTDKB20U897-KENYA-VERIFIED" readOnly />
            </span>
          </label>
          <label>
            Current mileage
            <input
              className="plain-input"
              type="range"
              min="20000"
              max="180000"
              step="1000"
              value={mileage}
              onChange={(event) => setMileage(Number(event.target.value))}
            />
            <small>{mileage.toLocaleString()} km</small>
          </label>
          <label>
            Requested capital
            <input
              className="plain-input"
              type="range"
              min="0"
              max={asset.loanLimit}
              step="25000"
              value={requested}
              onChange={(event) => setRequested(Number(event.target.value))}
            />
            <small>{formatKes(requested)}</small>
          </label>
          <button className="secondary-action upload-action" type="button">
            <Upload size={18} />
            Attach logbook scans
          </button>
        </div>

        <aside className="panel valuation-panel">
          <span className="eyebrow">Instant valuation output</span>
          <h2>{formatKes(approvedAmount)}</h2>
          <p>Indicative approved amount after valuation, mileage, and trust score adjustment.</p>
          <div className="valuation-stack">
            <SummaryRow label="Adjusted market value" value={formatKes(adjustedValuation)} />
            <SummaryRow label="Monthly service rate" value={`${riskRate}%`} />
            <SummaryRow label="Offer-to-value ratio" value={`${Math.round((approvedAmount / adjustedValuation) * 100)}%`} />
          </div>
          <div className="amortization">
            {[
              ["Disbursement", "Today", "complete"],
              ["Installment 1", "Jul 13", "active"],
              ["Installment 2", "Aug 13", "future"],
              ["Installment 3", "Sep 13", "future"],
            ].map(([title, date, state]) => (
              <div className={`timeline-node ${state}`} key={title}>
                <span />
                <strong>{title}</strong>
                <small>{date}</small>
              </div>
            ))}
          </div>
          <button className="primary-action full" type="button">
            Send offer by M-Pesa <Send size={18} />
          </button>
        </aside>
      </div>
    </section>
  );
}

function RiskOpsView() {
  const [queue, setQueue] = useState(initialQueue);
  const [selectedId, setSelectedId] = useState(initialQueue[0].id);
  const selected = queue.find((item) => item.id === selectedId) ?? queue[0];

  const updateStatus = (id: string, status: QueueStatus) => {
    setQueue((items) => items.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  return (
    <section className="workspace">
      <div className="workspace-hero">
        <div>
          <span className="eyebrow">Institutional admin and risk control panel</span>
          <h1>Operations verification terminal</h1>
          <p>
            Manual review keeps high-value transactions safe while the trust engine ranks fraud
            signals and document inconsistencies.
          </p>
        </div>
        <button className="icon-command" type="button">
          <Filter size={18} />
          Filter: Auto
        </button>
      </div>

      <div className="risk-grid">
        <div className="panel queue-panel">
          <h2>Operational queue</h2>
          {queue.map((item) => (
            <button
              className={`queue-row ${selectedId === item.id ? "active" : ""}`}
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              type="button"
            >
              <span>
                <strong>{item.id}</strong>
                <small>{item.name}</small>
              </span>
              <em>{item.doc}</em>
              <b className={item.status.toLowerCase()}>{item.status}</b>
            </button>
          ))}
        </div>

        <div className="panel verification-viewer">
          <div className="panel-header">
            <div>
              <span className="eyebrow">{selected.id}</span>
              <h2>{selected.name}</h2>
            </div>
            <div className="queue-actions">
              <button type="button" onClick={() => updateStatus(selected.id, "Approved")}>
                Approve
              </button>
              <button type="button" onClick={() => updateStatus(selected.id, "Rejected")}>
                Reject
              </button>
            </div>
          </div>
          <div className="dual-pane">
            <div>
              <span>Uploaded document</span>
              <div className="document-preview">
                <FileCheck2 size={38} />
                <strong>{selected.doc}</strong>
                <small>{selected.value}</small>
              </div>
            </div>
            <div>
              <span>Registry comparison</span>
              <div className="registry-preview">
                <CheckCircle2 size={32} />
                <strong>{selected.signal}</strong>
                <small>Risk model confidence: 91.7%</small>
              </div>
            </div>
          </div>
        </div>

        <div className="panel audit-table">
          <h2>Escrow and dispute audit log</h2>
          {[
            ["TRX-9012", "Escrow funded", "KES 1.45M", "2 min ago"],
            ["TRX-7712", "Deposit refund held", "KES 64K", "18 min ago"],
            ["LOAN-4408", "Late payment flagged", "KES 82K", "42 min ago"],
            ["TRX-1180", "Seller payout released", "KES 2.31M", "1 hr ago"],
          ].map(([id, event, value, time]) => (
            <div className="audit-log-row" key={id}>
              <strong>{id}</strong>
              <span>{event}</span>
              <b>{value}</b>
              <small>{time}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InvestorLabView({ onExplore }: { onExplore: () => void }) {
  const [valuation, setValuation] = useState(1800000);
  const [days, setDays] = useState(112);
  const [capital, setCapital] = useState(850000);

  const marketplaceYield = clamp(valuation * 0.015, 0, 30000);
  const rentalYield = valuation * 0.0032 * days * 0.15;
  const lendingYield = capital * 0.025;
  const totalYield = marketplaceYield + rentalYield + lendingYield;

  return (
    <section className="workspace investor-workspace">
      <div className="pitch-column">
        <span className="eyebrow">Interactive investor pitch</span>
        <h1>Vehicles become liquid, rentable, and financeable.</h1>
        <p>
          Ride Radar is the trust and transaction layer for Africa's vehicle economy: marketplace
          escrow, rental operations, and logbook lending share one verification graph.
        </p>
        <div className="pitch-timeline">
          {[
            ["01", "The trapped capital", "Idle and unverifiable cars cannot move safely through markets."],
            ["02", "The system architecture", "Identity, asset proof, escrow, and lifecycle state unify every transaction."],
            ["03", "Core monetization", "Sales take-rate, rentals, lending fees, verification, and fleet SaaS compound."],
            ["04", "Market scale", "Kenya is the wedge for East African asset-backed mobility finance."],
          ].map(([index, title, copy]) => (
            <div className="timeline-chapter" key={index}>
              <span>{index}</span>
              <strong>{title}</strong>
              <small>{copy}</small>
            </div>
          ))}
        </div>
        <button className="primary-action" onClick={onExplore} type="button">
          Open live product demo <ArrowRight size={18} />
        </button>
      </div>

      <div className="simulation-column">
        <div className="panel simulator-panel">
          <div className="panel-header">
            <div>
              <span className="eyebrow">Ecosystem yield simulation lab</span>
              <h2>Per-asset revenue potential</h2>
            </div>
            <Zap size={24} />
          </div>

          <SliderControl
            label="Vehicle market valuation"
            value={valuation}
            min={800000}
            max={5000000}
            step={50000}
            display={formatKes(valuation)}
            onChange={setValuation}
          />
          <SliderControl
            label="Active utilization window"
            value={days}
            min={10}
            max={180}
            step={1}
            display={`${days} days`}
            onChange={setDays}
          />
          <SliderControl
            label="Collateral capital allocation"
            value={capital}
            min={0}
            max={2500000}
            step={25000}
            display={formatKes(capital)}
            onChange={setCapital}
          />

          <div className="yield-grid">
            <YieldTile label="Marketplace escrow take" value={marketplaceYield} icon={WalletCards} />
            <YieldTile label="Rental platform yield" value={rentalYield} icon={CalendarDays} />
            <YieldTile label="Lending fee capture" value={lendingYield} icon={Landmark} />
            <YieldTile label="Total asset LTV output" value={totalYield} icon={TrendingUp} featured />
          </div>
        </div>

        <div className="architecture-band">
          {[
            [ShieldCheck, "Trust score"],
            [Car, "Asset object"],
            [WalletCards, "Escrow rail"],
            [Landmark, "Lending offer"],
          ].map(([Icon, label], index) => (
            <div className="architecture-node" key={label.toString()}>
              <Icon size={20} />
              <span>{label.toString()}</span>
              {index < 3 && <ChevronRight size={16} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SliderControl({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="slider-control">
      <span>
        <strong>{label}</strong>
        <b>{display}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

function YieldTile({
  label,
  value,
  icon: Icon,
  featured,
}: {
  label: string;
  value: number;
  icon: typeof Car;
  featured?: boolean;
}) {
  return (
    <div className={`yield-tile ${featured ? "featured" : ""}`}>
      <Icon size={22} />
      <span>{label}</span>
      <strong>
        <CountUp end={value} duration={0.4} separator="," prefix="KES " preserveValue />
      </strong>
    </div>
  );
}

function EscrowHoldModal({
  asset,
  onClose,
}: {
  asset: Vehicle | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {asset && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="hold-modal"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
          >
            <button className="modal-close" onClick={onClose} type="button" aria-label="Close">
              <X size={18} />
            </button>
            <LockKeyhole size={38} />
            <h2>Asset is currently locked in escrow</h2>
            <p>
              {asset.make} {asset.model} has a funded buyer hold. Investors can still inspect the
              state change, but the marketplace card blocks purchase actions until settlement
              clears.
            </p>
            <button className="primary-action full" onClick={onClose} type="button">
              Understood
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function RadarSweep() {
  return (
    <svg viewBox="0 0 44 44" role="img" aria-label="Ride Radar mark">
      <circle cx="22" cy="22" r="19" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="2" />
      <path d="M22 22 36 10" stroke="#00e5ff" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 28c4 6 16 8 24 1" fill="none" stroke="#ffb02e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="22" cy="22" r="4" fill="#00e5ff" />
    </svg>
  );
}
