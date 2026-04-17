import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// ============================================================
// ICONS
// ============================================================
const Icon = ({ d, size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
    </svg>
);
const IHome     = () => <Icon d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />;
const IUsers    = () => <Icon d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zm14 10v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />;
const ITeam     = () => <Icon d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />;
const IChart    = () => <Icon d="M18 20V10M12 20V4M6 20v-6" />;
const ITrophy   = () => <Icon d="M8 21h8m-4-4v4M7 4H4l3 9a5 5 0 0010 0l3-9h-3M7 4h10" />;
const IFile     = () => <Icon d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" />;
const ISettings = () => <Icon d="M12 15a3 3 0 100-6 3 3 0 000 6zm6.93-3c0-.346-.023-.687-.07-1.02l2.2-1.72-2.1-3.64-2.59.87a7.017 7.017 0 00-1.76-1.02L14.22 3h-4.2l-.38 2.47a7.017 7.017 0 00-1.77 1.02L5.28 5.62 3.18 9.26l2.2 1.72C5.14 11.313 5.12 11.653 5.12 12s.02.687.07 1.02L3 14.74l2.1 3.64 2.59-.87c.54.39 1.13.72 1.77 1.02L9.8 21h4.2l.38-2.47a7.017 7.017 0 001.76-1.02l2.59.87 2.1-3.64-2.2-1.72c.045-.333.07-.674.07-1.02z" />;
const ILogout   = () => <Icon d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />;
const IPlus     = () => <Icon d="M12 5v14M5 12h14" />;
const IEdit     = () => <Icon d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />;
const ITrash    = () => <Icon d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />;
const ICheck    = () => <Icon d="M20 6L9 17l-5-5" />;
const IX        = () => <Icon d="M18 6L6 18M6 6l12 12" />;
const IMenu     = () => <Icon d="M3 12h18M3 6h18M3 18h18" />;
const IClose    = () => <Icon d="M18 6L6 18M6 6l12 12" />;
const IEye      = () => <Icon d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zm11-3a3 3 0 100 6 3 3 0 000-6z" />;
const IDown     = () => <Icon d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />;
const IAlert    = () => <Icon d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01" />;
const IToggle   = () => <Icon d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 8v4M12 16h.01" />;

// ============================================================
// STATIC DATA
// ============================================================
const EQUIPES_STATIC = [
    { id: 13, nom: "Intelligence Artificielle", code: "EIA",  icon: "🤖", color: "#6366f1" },
    { id: 14, nom: "Réseaux & Systèmes",        code: "ERSD", icon: "🌐", color: "#14b8a6" },
    { id: 15, nom: "Sécurité Informatique",     code: "ESI",  icon: "🔐", color: "#f59e0b" },
    { id: 16, nom: "Bioinformatique",            code: "EBI",  icon: "🧬", color: "#ec4899" },
];

const TYPE_CONFIG = {
    "Article":    { color: "#6366f1", emoji: "📄" },
    "Conférence": { color: "#a855f7", emoji: "🎤" },
    "Thèse":      { color: "#ec4899", emoji: "🎓" },
    "Ouvrage":    { color: "#f59e0b", emoji: "📚" },
};

const GRADES_POSSIBLES = ["Doctorant", "MA", "Chercheur libre", "Pr", "MCA", "MCB"];

// ============================================================
// CHEF LABO DASHBOARD
// ============================================================
export default function ChefLaboDashboard({ user }) {
    const navigate    = useNavigate();
    const currentUser = user || JSON.parse(localStorage.getItem("loggedUser")) || {};

    const [activeSection, setActiveSection] = useState("dashboard");
    const [sidebarOpen, setSidebarOpen]     = useState(true);

    // Data states
    const [equipes, setEquipes]         = useState([]);
    const [chercheurs, setChercheurs]   = useState([]);
    const [productions, setProductions] = useState([]);
    const [chefs, setChefs]             = useState([]);
    const [users, setUsers]             = useState([]);
    const [loading, setLoading]         = useState(true);

    // Modal states
    const [showEquipeModal, setShowEquipeModal]   = useState(false);
    const [showChefModal, setShowChefModal]       = useState(false);
    const [showUserModal, setShowUserModal]       = useState(false);
    const [showArbModal, setShowArbModal]         = useState(false);
    const [editEquipe, setEditEquipe]             = useState(null);
    const [editChef, setEditChef]                 = useState(null);
    const [selectedUser, setSelectedUser]         = useState(null);
    const [selectedProd, setSelectedProd]         = useState(null);
    const [confirmDel, setConfirmDel]             = useState({ open: false, type: "", id: null });
    const [msg, setMsg]                           = useState("");

    // Form states
    const [equipeForm, setEquipeForm] = useState({ nom: "", code: "", description: "" });
    const [chefForm, setChefForm]     = useState({ id_user: "", id_equipe: "" });
    const [arbNote, setArbNote]       = useState("");

    useEffect(() => {
        fetchAll();
    }, []);

    // ---------------- FETCH FUNCTIONS ----------------

// 1️⃣ fetchEquipes
const fetchEquipes = async () => {
    try {
        const res = await fetch("/api/labo.php?action=get_equipes");
        const r = await res.json();
        if (r.success) setEquipes(r.equipes);
        else setEquipes(EQUIPES_STATIC);
    } catch {
        setEquipes(EQUIPES_STATIC);
    }
};

// 2️⃣ fetchChercheurs (✅ تم التصحيح)
const fetchChercheurs = async () => {
    try {
        const res = await fetch("/api/labo.php?action=get_chercheurs");
        const r = await res.json();
        if (r.success) setChercheurs(r.chercheurs);
    } catch (err) {
        console.error("Erreur chercheurs:", err);
    }
};

// 3️⃣ fetchProductions
const fetchProductions = async () => {
    try {
        const res = await fetch("/api/labo.php?action=get_all_productions");
        const r = await res.json();
        if (r.success) setProductions(r.productions);
    } catch (err) {
        console.error("Erreur productions:", err);
    }
};

// 4️⃣ fetchUsers
const fetchUsers = async () => {
    try {
        const res = await fetch("/api/labo.php?action=get_users");
        const r = await res.json();
        if (r.success) setUsers(r.users);
    } catch (err) {
        console.error("Erreur users:", err);
    }
};

// ---------------- FETCH ALL ----------------

const fetchAll = async () => {
    setLoading(true);
    try {
        await Promise.all([
            fetchEquipes(),
            fetchChercheurs(),
            fetchProductions(),
            fetchUsers(),
        ]);
    } catch (err) {
        console.error("Global fetch error:", err);
    } finally {
        setLoading(false);
    }
};
    // ---- CHEF NOMINATION ----
    const handleNominerChef = async () => {
        if (!chefForm.id_user || !chefForm.id_equipe) { setMsg("⚠️ Champs obligatoires"); return; }
        try {
            const res = await fetch("/api/labo.php?action=nominer_chef", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...chefForm, id_user_labo: currentUser.id_user }),
            });
            const r = await res.json();
            if (r.success) { setShowChefModal(false); fetchUsers(); setMsg(""); }
            else setMsg(`❌ ${r.error}`);
        } catch { setMsg("❌ Erreur serveur"); }
    };

    // ---- TOGGLE USER ----
    const handleToggleUser = async (id_user, active) => {
        try {
            const res = await fetch("/api/labo.php?action=toggle_user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id_user, active: !active, id_user_labo: currentUser.id_user }),
            });
            const r = await res.json();
            if (r.success) fetchUsers();
            else alert(r.error);
        } catch { alert("Erreur serveur"); }
    };

    // ---- ARBITRAGE ----
    const handleArbitrage = async (action) => {
        if (!arbNote.trim()) { setMsg("⚠️ Note obligatoire"); return; }
        try {
            const newStatus = action === "approve" ? "Validée" : "Rejetée";
            const res = await fetch("/api/production_update.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id_prod: selectedProd.id_prod,
                    status: newStatus,
                    indication: `[ChefLabo] ${arbNote}`,
                }),
            });
            const r = await res.json();
            if (r.success) { setShowArbModal(false); setSelectedProd(null); setArbNote(""); fetchProductions(); }
            else setMsg(`❌ ${r.error}`);
        } catch { setMsg("❌ Erreur serveur"); }
    };

    const handleLogout = () => { localStorage.removeItem("loggedUser"); navigate('/login'); };

    // ============================================================
    // COMPUTED STATS
    // ============================================================
    const totalProds      = productions.length;
    const validatedProds  = productions.filter(p => p.status === "Validée").length;
    const pendingProds    = productions.filter(p => p.status === "En attente").length;
    const totalChercheurs = chercheurs.length;

    const topChercheurs = [...chercheurs]
        .map(c => ({
            ...c,
            total: productions.filter(p => p.id_chercheur == c.id_chercheur && p.status === "Validée").length,
        }))
        .sort((a, b) => b.total - a.total)
        .slice(0, 3);

    const topEquipes = (equipes.length > 0 ? equipes : EQUIPES_STATIC)
        .map(eq => ({
            ...eq,
            total: productions.filter(p => p.id_equipe == eq.id && p.status === "Validée").length,
        }))
        .sort((a, b) => b.total - a.total)
        .slice(0, 3);

    const prodsByYear = productions.reduce((acc, p) => {
        if (p.status === "Validée") acc[p.annee] = (acc[p.annee] || 0) + 1;
        return acc;
    }, {});

    const prodsByType = Object.keys(TYPE_CONFIG).map(t => ({
        type: t,
        count: productions.filter(p => p.type_prod === t && p.status === "Validée").length,
        color: TYPE_CONFIG[t].color,
        emoji: TYPE_CONFIG[t].emoji,
    }));

    const classeAProds = productions.filter(p => p.classe === "A" && p.status === "Validée").length;
    const classeBProds = productions.filter(p => p.classe === "B" && p.status === "Validée").length;

    const disputedProds = productions.filter(p =>
        p.status === "Rejetée" || (p.status === "En cours" && p.indication)
    );

    // ============================================================
    // STYLES
    // ============================================================
    const S = {
        app:     { display: "flex", height: "100vh", background: "#020817", fontFamily: "'Sora', 'Inter', sans-serif", color: "white", overflow: "hidden" },
        sidebar: { width: sidebarOpen ? 256 : 68, minWidth: sidebarOpen ? 256 : 68, background: "linear-gradient(180deg, #0a0f1e 0%, #050c18 100%)", borderRight: "1px solid rgba(99,102,241,0.12)", display: "flex", flexDirection: "column", transition: "width 0.3s ease", zIndex: 100, position: "relative" },
        sidebarHeader: { padding: "22px 16px", borderBottom: "1px solid rgba(99,102,241,0.1)", display: "flex", alignItems: "center", gap: 12, minHeight: 68 },
        logo:    { background: "linear-gradient(135deg, #4f46e5, #7c3aed)", borderRadius: 12, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, flexShrink: 0, boxShadow: "0 0 20px rgba(99,102,241,0.4)" },
        logoText:{ background: "linear-gradient(135deg, #818cf8, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: 800, fontSize: 13, whiteSpace: "nowrap", letterSpacing: "0.02em" },
        navItem: (active) => ({
            display: "flex", alignItems: "center", gap: 12, padding: "11px 16px", borderRadius: 10,
            margin: "2px 8px", cursor: "pointer", transition: "all 0.2s",
            background: active ? "linear-gradient(135deg, rgba(79,70,229,0.2), rgba(124,58,237,0.15))" : "transparent",
            color: active ? "#818cf8" : "#64748b",
            borderLeft: active ? "2px solid #6366f1" : "2px solid transparent",
        }),
        main:    { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "#020817" },
        topbar:  { height: 64, background: "rgba(10,15,30,0.95)", borderBottom: "1px solid rgba(99,102,241,0.1)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", backdropFilter: "blur(10px)", flexShrink: 0 },
        content: { flex: 1, overflowY: "auto", padding: 28 },
        card:    { background: "rgba(10,15,30,0.8)", border: "1px solid rgba(99,102,241,0.12)", borderRadius: 18, padding: 22, backdropFilter: "blur(10px)" },
        kpi:     (color) => ({ background: `linear-gradient(135deg, rgba(10,15,30,0.9), rgba(10,15,30,0.7))`, border: `1px solid ${color}25`, borderRadius: 18, padding: 22, flex: 1, minWidth: 160, position: "relative", overflow: "hidden" }),
        btn:     (v = "primary") => ({
            background: v === "primary" ? "linear-gradient(135deg, #4f46e5, #7c3aed)" :
                v === "danger"   ? "rgba(239,68,68,0.15)"  :
                v === "success"  ? "rgba(16,185,129,0.15)" :
                v === "warning"  ? "rgba(245,158,11,0.15)" : "rgba(255,255,255,0.06)",
            border: v === "danger"  ? "1px solid rgba(239,68,68,0.35)" :
                v === "success"     ? "1px solid rgba(16,185,129,0.35)" :
                v === "warning"     ? "1px solid rgba(245,158,11,0.35)" : "none",
            color: v === "danger" ? "#f87171" : v === "success" ? "#34d399" : v === "warning" ? "#fbbf24" : "white",
            padding: "8px 16px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 12,
            display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s",
        }),
        modal:   { position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, backdropFilter: "blur(4px)" },
        modalBox:{ background: "linear-gradient(135deg, #0d1224, #0a0f1e)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 22, padding: 32, width: 500, maxWidth: "92vw", maxHeight: "90vh", overflowY: "auto" },
        input:   { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 10, padding: "10px 14px", color: "white", width: "100%", fontSize: 13, marginBottom: 12, boxSizing: "border-box", outline: "none" },
        textarea:{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 10, padding: "10px 14px", color: "white", width: "100%", fontSize: 13, marginBottom: 12, boxSizing: "border-box", resize: "vertical", minHeight: 90, outline: "none" },
        select:  { background: "#0d1224", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 10, padding: "10px 14px", color: "white", width: "100%", fontSize: 13, marginBottom: 12, cursor: "pointer", outline: "none" },
        label:   { color: "#64748b", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6, display: "block" },
        title:   { fontSize: 24, fontWeight: 800, marginBottom: 4, background: "linear-gradient(135deg, #e2e8f0, #94a3b8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
        sub:     { color: "#475569", fontSize: 13, marginBottom: 28 },
        badge:   (color) => ({ background: `${color}20`, color, border: `1px solid ${color}35`, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }),
    };

    const navItems = [
        { id: "dashboard",  label: "Vue Globale",       icon: <IHome /> },
        { id: "equipes",    label: "Équipes",            icon: <ITeam /> },
        { id: "comptes",    label: "Comptes",            icon: <IUsers /> },
        { id: "arbitrage",  label: "Arbitrage",          icon: <IAlert />, badge: disputedProds.length },
        { id: "statistiques", label: "Statistiques BI", icon: <IChart /> },
        { id: "rapports",   label: "Rapports",           icon: <IFile /> },
    ];

    // ============================================================
    // SECTIONS
    // ============================================================

    const renderDashboard = () => (
        <div>
            <div style={{ marginBottom: 28 }}>
                <div style={{ ...S.title, fontSize: 26 }}>Bonjour, Prof. {currentUser.prenom} 👋</div>
                <div style={S.sub}>Tableau de bord global — Chef de Laboratoire</div>
            </div>

            {/* KPIs */}
            <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
                {[
                    { label: "Publications Totales", value: totalProds,      color: "#6366f1", icon: "📚", sub: `${validatedProds} validées` },
                    { label: "Chercheurs",            value: totalChercheurs, color: "#14b8a6", icon: "👥", sub: `${(equipes.length || EQUIPES_STATIC.length)} équipes` },
                    { label: "En attente validation", value: pendingProds,    color: "#f59e0b", icon: "⏳", sub: "à modérer" },
                    { label: "Classe A / IF élevé",  value: classeAProds,    color: "#10b981", icon: "🏅", sub: `+ ${classeBProds} classe B` },
                ].map((k, i) => (
                    <div key={i} style={S.kpi(k.color)}>
                        <div style={{ position: "absolute", top: -20, right: -20, fontSize: 70, opacity: 0.06 }}>{k.icon}</div>
                        <div style={{ fontSize: 22, marginBottom: 6 }}>{k.icon}</div>
                        <div style={{ fontSize: 36, fontWeight: 900, color: k.color, lineHeight: 1 }}>{k.value}</div>
                        <div style={{ fontSize: 12, color: "#64748b", fontWeight: 600, marginTop: 6 }}>{k.label}</div>
                        <div style={{ fontSize: 11, color: k.color + "99", marginTop: 2 }}>{k.sub}</div>
                    </div>
                ))}
            </div>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {/* Top Chercheurs */}
                <div style={{ ...S.card, flex: 1, minWidth: 280 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                        <ITrophy /> Top 3 Chercheurs
                    </div>
                    {topChercheurs.length === 0 ? (
                        <div style={{ color: "#475569", fontSize: 13, textAlign: "center", padding: 20 }}>Aucune donnée</div>
                    ) : topChercheurs.map((c, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 2 ? "1px solid rgba(99,102,241,0.08)" : "none" }}>
                            <div style={{ fontSize: 22, width: 32, textAlign: "center" }}>{["🥇","🥈","🥉"][i]}</div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 700, fontSize: 13 }}>{c.prenom} {c.nom}</div>
                                <div style={{ color: "#64748b", fontSize: 11 }}>{c.grade}</div>
                            </div>
                            <div style={{ fontSize: 20, fontWeight: 900, color: ["#ffd700","#9ca3af","#cd7f32"][i] }}>{c.total}</div>
                        </div>
                    ))}
                </div>

                {/* Top Équipes */}
                <div style={{ ...S.card, flex: 1, minWidth: 280 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                        <ITeam /> Top 3 Équipes
                    </div>
                    {topEquipes.map((eq, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 2 ? "1px solid rgba(99,102,241,0.08)" : "none" }}>
                            <div style={{ fontSize: 22, width: 32, textAlign: "center" }}>{["🥇","🥈","🥉"][i]}</div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 700, fontSize: 13 }}>{eq.icon} {eq.nom}</div>
                                <div style={{ color: "#64748b", fontSize: 11 }}>Code: {eq.code}</div>
                            </div>
                            <div style={{ fontSize: 20, fontWeight: 900, color: eq.color }}>{eq.total}</div>
                        </div>
                    ))}
                </div>

                {/* Productions par type */}
                <div style={{ ...S.card, flex: 1, minWidth: 220 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 16 }}>📊 Par Type</div>
                    {prodsByType.map((b, i) => {
                        const pct = totalProds ? Math.round((b.count / validatedProds) * 100) || 0 : 0;
                        return (
                            <div key={i} style={{ marginBottom: 12 }}>
                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                                    <span style={{ fontSize: 12, color: b.color, fontWeight: 700 }}>{b.emoji} {b.type}</span>
                                    <span style={{ fontSize: 12, color: "#64748b" }}>{b.count}</span>
                                </div>
                                <div style={{ height: 5, background: "rgba(255,255,255,0.06)", borderRadius: 3 }}>
                                    <div style={{ height: "100%", width: `${pct}%`, background: b.color, borderRadius: 3, transition: "width 0.6s ease" }} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );

    const renderEquipes = () => (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
                <div>
                    <div style={S.title}>Administration des Équipes</div>
                    <div style={S.sub}>Créer, modifier, supprimer les équipes de recherche</div>
                </div>
                <button style={S.btn("primary")} onClick={() => { setEquipeForm({ nom: "", code: "", description: "" }); setEditEquipe(null); setMsg(""); setShowEquipeModal(true); }}>
                    <IPlus /> Nouvelle Équipe
                </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                {(equipes.length > 0 ? equipes : EQUIPES_STATIC).map(eq => {
                    const eqColor = eq.color || "#6366f1";
                    const count   = productions.filter(p => p.id_equipe == eq.id && p.status === "Validée").length;
                    const members = chercheurs.filter(c => c.id_equipe == eq.id).length;
                    return (
                        <div key={eq.id} style={{ ...S.card, borderColor: `${eqColor}30`, position: "relative" }}>
                            <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: `radial-gradient(circle, ${eqColor}12, transparent)`, borderRadius: "0 18px 0 100%", pointerEvents: "none" }} />
                            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                                <div style={{ width: 50, height: 50, borderRadius: 14, background: `${eqColor}15`, border: `1px solid ${eqColor}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{eq.icon || "🔬"}</div>
                                <div>
                                    <div style={{ fontWeight: 800, fontSize: 14 }}>{eq.nom}</div>
                                    <div style={{ color: "#64748b", fontSize: 11, marginTop: 2 }}>Code: {eq.code}</div>
                                </div>
                            </div>
                            <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                                <div style={{ flex: 1, background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "10px 12px", textAlign: "center" }}>
                                    <div style={{ fontSize: 22, fontWeight: 900, color: eqColor }}>{members}</div>
                                    <div style={{ fontSize: 10, color: "#64748b" }}>Membres</div>
                                </div>
                                <div style={{ flex: 1, background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "10px 12px", textAlign: "center" }}>
                                    <div style={{ fontSize: 22, fontWeight: 900, color: "#10b981" }}>{count}</div>
                                    <div style={{ fontSize: 10, color: "#64748b" }}>Publications</div>
                                </div>
                            </div>
                            <div style={{ display: "flex", gap: 8 }}>
                                <button style={{ ...S.btn("secondary"), flex: 1, justifyContent: "center" }} onClick={() => {
                                    setEditEquipe(eq);
                                    setEquipeForm({ nom: eq.nom, code: eq.code, description: eq.description || "" });
                                    setMsg(""); setShowEquipeModal(true);
                                }}><IEdit /> Modifier</button>
                                <button style={{ ...S.btn("danger"), padding: "8px 12px" }} onClick={() => setConfirmDel({ open: true, type: "equipe", id: eq.id })}><ITrash /></button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );

    const renderComptes = () => {
        const chefEquipeUsers = users.filter(u => u.role === "ChefEquipe");
        const chercheurUsers  = users.filter(u => u.role === "Chercheur");
        const activeUsers     = users.filter(u => u.actif == 1 || u.actif === true || u.actif === undefined);

        return (
            <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
                    <div>
                        <div style={S.title}>Gouvernance des Comptes</div>
                        <div style={S.sub}>Gérer les comptes et nommer les chefs d'équipes</div>
                    </div>
                    <button style={S.btn("primary")} onClick={() => { setChefForm({ id_user: "", id_equipe: "" }); setMsg(""); setShowChefModal(true); }}>
                        <IUsers /> Nommer un Chef
                    </button>
                </div>

                {/* Chefs d'équipe */}
                <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 12, color: "#818cf8" }}>👑 Chefs d'Équipe ({chefEquipeUsers.length})</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                    {chefEquipeUsers.length === 0 ? (
                        <div style={{ ...S.card, textAlign: "center", padding: 30, color: "#475569" }}>Aucun chef d'équipe</div>
                    ) : chefEquipeUsers.map(u => {
                        const eq = (equipes.length > 0 ? equipes : EQUIPES_STATIC).find(e => e.id == u.id_equipe);
                        const isActive = u.actif == 1 || u.actif === true || u.actif === undefined;
                        return (
                            <div key={u.id_user} style={{ ...S.card, display: "flex", alignItems: "center", gap: 14, opacity: isActive ? 1 : 0.5 }}>
                                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#4f46e5,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, flexShrink: 0 }}>
                                    {u.prenom?.[0]}{u.nom?.[0]}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 700, fontSize: 14 }}>{u.prenom} {u.nom}</div>
                                    <div style={{ color: "#64748b", fontSize: 12 }}>{u.email}</div>
                                    {eq && <div style={{ color: "#818cf8", fontSize: 11, marginTop: 2 }}>{eq.icon} {eq.nom}</div>}
                                </div>
                                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                    <span style={S.badge(isActive ? "#10b981" : "#ef4444")}>{isActive ? "✅ Actif" : "❌ Inactif"}</span>
                                    <button style={S.btn(isActive ? "danger" : "success")} onClick={() => handleToggleUser(u.id_user, isActive)}>
                                        {isActive ? "Désactiver" : "Activer"}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Chercheurs */}
                <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 12, color: "#14b8a6" }}>🔬 Chercheurs ({chercheurUsers.length})</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {chercheurUsers.slice(0, 20).map(u => {
                        const isActive = u.actif == 1 || u.actif === true || u.actif === undefined;
                        return (
                            <div key={u.id_user} style={{ ...S.card, display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", opacity: isActive ? 1 : 0.5 }}>
                                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#14b8a6,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, flexShrink: 0 }}>
                                    {u.prenom?.[0]}{u.nom?.[0]}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 600, fontSize: 13 }}>{u.prenom} {u.nom}</div>
                                    <div style={{ color: "#64748b", fontSize: 11 }}>{u.grade} · {u.email}</div>
                                </div>
                                <span style={S.badge(isActive ? "#10b981" : "#ef4444")}>{isActive ? "Actif" : "Inactif"}</span>
                                <button style={{ ...S.btn(isActive ? "danger" : "success"), fontSize: 11, padding: "6px 12px" }} onClick={() => handleToggleUser(u.id_user, isActive)}>
                                    {isActive ? "Désactiver" : "Activer"}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    const renderArbitrage = () => (
        <div>
            <div style={S.title}>Arbitrage & Litiges</div>
            <div style={S.sub}>Intervenir sur les productions contestées ou mal validées</div>

            {disputedProds.length === 0 ? (
                <div style={{ ...S.card, textAlign: "center", padding: 56, color: "#475569" }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>⚖️</div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>Aucun litige en cours</div>
                    <div style={{ fontSize: 13, marginTop: 4 }}>Toutes les productions sont en ordre.</div>
                </div>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {disputedProds.map(p => (
                        <div key={p.id_prod} style={{ ...S.card, borderColor: "rgba(245,158,11,0.25)" }}>
                            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                                <div style={{ fontSize: 24, marginTop: 2 }}>{TYPE_CONFIG[p.type_prod]?.emoji || "📄"}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{p.titre}</div>
                                    <div style={{ color: "#64748b", fontSize: 12, marginBottom: 6 }}>{p.type_prod} · {p.annee}</div>
                                    {p.indication && (
                                        <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#fbbf24" }}>
                                            💬 {p.indication}
                                        </div>
                                    )}
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: 6, flexShrink: 0 }}>
                                    <span style={S.badge(p.status === "Rejetée" ? "#ef4444" : "#f59e0b")}>{p.status}</span>
                                    <button style={S.btn("warning")} onClick={() => { setSelectedProd(p); setArbNote(""); setMsg(""); setShowArbModal(true); }}>
                                        ⚖️ Arbitrer
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    const renderStatistiques = () => {
        const years   = Object.keys(prodsByYear).sort();
        const maxYear = Math.max(...Object.values(prodsByYear), 1);

        const prodsByEquipe = (equipes.length > 0 ? equipes : EQUIPES_STATIC).map(eq => ({
            ...eq,
            count: productions.filter(p => p.id_equipe == eq.id && p.status === "Validée").length,
        }));
        const maxEq = Math.max(...prodsByEquipe.map(e => e.count), 1);

        return (
            <div>
                <div style={S.title}>Statistiques BI</div>
                <div style={S.sub}>Analyse comparative et indicateurs de performance du laboratoire</div>

                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
                    {/* Par Année */}
                    <div style={{ ...S.card, flex: 2, minWidth: 320 }}>
                        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 20 }}>📅 Productions par Année</div>
                        {years.length === 0 ? (
                            <div style={{ color: "#475569", fontSize: 13 }}>Aucune donnée</div>
                        ) : (
                            <div style={{ display: "flex", gap: 10, alignItems: "flex-end", height: 160 }}>
                                {years.map(y => (
                                    <div key={y} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                                        <div style={{ fontSize: 12, fontWeight: 800, color: "#818cf8" }}>{prodsByYear[y]}</div>
                                        <div style={{ width: "100%", height: `${Math.max((prodsByYear[y] / maxYear) * 130, 8)}px`, background: "linear-gradient(to top, #4f46e5, #818cf8)", borderRadius: "6px 6px 0 0", transition: "height 0.5s" }} />
                                        <div style={{ fontSize: 10, color: "#64748b" }}>{y}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Par Équipe */}
                    <div style={{ ...S.card, flex: 2, minWidth: 320 }}>
                        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 20 }}>👥 Productions par Équipe</div>
                        {prodsByEquipe.map((eq, i) => (
                            <div key={i} style={{ marginBottom: 14 }}>
                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                                    <span style={{ fontSize: 12, color: eq.color || "#6366f1", fontWeight: 700 }}>{eq.icon} {eq.code}</span>
                                    <span style={{ fontSize: 12, color: "#64748b" }}>{eq.count} pub.</span>
                                </div>
                                <div style={{ height: 7, background: "rgba(255,255,255,0.06)", borderRadius: 4 }}>
                                    <div style={{ height: "100%", width: `${Math.max((eq.count / maxEq) * 100, 0)}%`, background: eq.color || "#6366f1", borderRadius: 4, transition: "width 0.6s ease" }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Qualité */}
                    <div style={{ ...S.card, flex: 1, minWidth: 200 }}>
                        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 20 }}>🏅 Qualité des Publications</div>
                        {[
                            { label: "Classe A", value: classeAProds, color: "#10b981" },
                            { label: "Classe B", value: classeBProds, color: "#6366f1" },
                            { label: "Autres",   value: validatedProds - classeAProds - classeBProds, color: "#64748b" },
                        ].map((q, i) => (
                            <div key={i} style={{ marginBottom: 14 }}>
                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                                    <span style={{ fontSize: 12, color: q.color, fontWeight: 700 }}>{q.label}</span>
                                    <span style={{ fontSize: 12, color: "#64748b" }}>{q.value}</span>
                                </div>
                                <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3 }}>
                                    <div style={{ height: "100%", width: `${validatedProds ? Math.round((q.value / validatedProds) * 100) : 0}%`, background: q.color, borderRadius: 3 }} />
                                </div>
                            </div>
                        ))}
                        <div style={{ borderTop: "1px solid rgba(99,102,241,0.12)", paddingTop: 14, marginTop: 4 }}>
                            <div style={{ fontSize: 11, color: "#64748b", marginBottom: 8, fontWeight: 700 }}>RÉPARTITION</div>
                            {prodsByType.map((b, i) => (
                                <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                                    <span style={{ color: "#94a3b8" }}>{b.emoji} {b.type}</span>
                                    <span style={{ color: b.color, fontWeight: 700 }}>{b.count}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Classement complet chercheurs */}
                <div style={S.card}>
                    <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                        <ITrophy /> Classement Global des Chercheurs
                    </div>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ borderBottom: "1px solid rgba(99,102,241,0.12)" }}>
                                {["#", "Chercheur", "Équipe", "Grade", "Articles", "Conf.", "Thèses", "Ouvrages", "Classe A", "Total"].map(h => (
                                    <th key={h} style={{ padding: "10px 8px", textAlign: "left", fontSize: 10, color: "#64748b", fontWeight: 700, textTransform: "uppercase" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {[...chercheurs]
                                .map(c => ({
                                    ...c,
                                    total:    productions.filter(p => p.id_chercheur == c.id_chercheur && p.status === "Validée").length,
                                    articles: productions.filter(p => p.id_chercheur == c.id_chercheur && p.type_prod === "Article"    && p.status === "Validée").length,
                                    confs:    productions.filter(p => p.id_chercheur == c.id_chercheur && p.type_prod === "Conférence" && p.status === "Validée").length,
                                    theses:   productions.filter(p => p.id_chercheur == c.id_chercheur && p.type_prod === "Thèse"      && p.status === "Validée").length,
                                    ouvrages: productions.filter(p => p.id_chercheur == c.id_chercheur && p.type_prod === "Ouvrage"    && p.status === "Validée").length,
                                    classeA:  productions.filter(p => p.id_chercheur == c.id_chercheur && p.classe === "A"             && p.status === "Validée").length,
                                }))
                                .sort((a, b) => b.total - a.total)
                                .map((c, i) => {
                                    const eq = (equipes.length > 0 ? equipes : EQUIPES_STATIC).find(e => e.id == c.id_equipe);
                                    return (
                                        <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                                            <td style={{ padding: "9px 8px", color: "#64748b", fontSize: 12, fontWeight: 700 }}>{i + 1}</td>
                                            <td style={{ padding: "9px 8px", fontWeight: 700, fontSize: 12 }}>{c.prenom} {c.nom}</td>
                                            <td style={{ padding: "9px 8px", fontSize: 11, color: eq?.color || "#64748b" }}>{eq?.icon} {eq?.code || "—"}</td>
                                            <td style={{ padding: "9px 8px", fontSize: 11, color: "#94a3b8" }}>{c.grade}</td>
                                            <td style={{ padding: "9px 8px", color: "#6366f1", fontWeight: 700, fontSize: 12 }}>{c.articles}</td>
                                            <td style={{ padding: "9px 8px", color: "#a855f7", fontWeight: 700, fontSize: 12 }}>{c.confs}</td>
                                            <td style={{ padding: "9px 8px", color: "#ec4899", fontWeight: 700, fontSize: 12 }}>{c.theses}</td>
                                            <td style={{ padding: "9px 8px", color: "#f59e0b", fontWeight: 700, fontSize: 12 }}>{c.ouvrages}</td>
                                            <td style={{ padding: "9px 8px" }}><span style={{ background: "rgba(16,185,129,0.15)", color: "#10b981", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 800 }}>{c.classeA}</span></td>
                                            <td style={{ padding: "9px 8px", fontSize: 16, fontWeight: 900, color: "#818cf8" }}>{c.total}</td>
                                        </tr>
                                    );
                                })}
                        </tbody>
                    </table>
                    {chercheurs.length === 0 && <div style={{ color: "#475569", textAlign: "center", padding: 20, fontSize: 13 }}>Aucune donnée</div>}
                </div>
            </div>
        );
    };

    const renderRapports = () => (
        <div>
            <div style={S.title}>Rapports Stratégiques</div>
            <div style={S.sub}>Générer les bilans globaux du laboratoire pour les instances universitaires</div>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {[
                    { icon: "📋", title: "Bilan Semestriel", desc: "Synthèse des 6 derniers mois — productions, validations, membres actifs, classement équipes.", color: "#6366f1" },
                    { icon: "📅", title: "Bilan Annuel Global", desc: "Rapport complet de l'année — KPIs, classements, statistiques qualité (IF, Classe A/B), export PDF.", color: "#10b981" },
                    { icon: "🏅", title: "Rapport Qualité", desc: "Analyse des publications par Impact Factor et classement — revues A/B, conférences indexées.", color: "#f59e0b" },
                    { icon: "📊", title: "Export Excel", desc: "Export complet de toutes les productions du laboratoire au format Excel pour traitement externe.", color: "#a855f7" },
                ].map((r, i) => (
                    <div key={i} style={{ ...S.card, flex: 1, minWidth: 240, borderColor: `${r.color}20` }}>
                        <div style={{ fontSize: 36, marginBottom: 14 }}>{r.icon}</div>
                        <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 8 }}>{r.title}</div>
                        <div style={{ color: "#64748b", fontSize: 12, lineHeight: 1.6, marginBottom: 20 }}>{r.desc}</div>
                        <a href={`/api/rapport_labo.php?type=${r.title.toLowerCase().replace(/ /g,"_")}&id_user=${currentUser.id_user}`}
                            target="_blank" rel="noreferrer"
                            style={{ ...S.btn("primary"), textDecoration: "none", justifyContent: "center", background: `linear-gradient(135deg, ${r.color}cc, ${r.color}88)` }}>
                            <IDown /> Générer
                        </a>
                    </div>
                ))}
            </div>

            {/* Résumé rapide */}
            <div style={{ ...S.card, marginTop: 20 }}>
                <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 16 }}>📌 Résumé Instantané — {new Date().getFullYear()}</div>
                <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                    {[
                        { label: "Publications totales",   value: totalProds,      color: "#6366f1" },
                        { label: "Validées",               value: validatedProds,  color: "#10b981" },
                        { label: "Chercheurs actifs",      value: totalChercheurs, color: "#14b8a6" },
                        { label: "Équipes",                value: equipes.length || EQUIPES_STATIC.length, color: "#a855f7" },
                        { label: "Classe A",               value: classeAProds,    color: "#fbbf24" },
                    ].map((s, i) => (
                        <div key={i} style={{ textAlign: "center", minWidth: 100 }}>
                            <div style={{ fontSize: 32, fontWeight: 900, color: s.color }}>{s.value}</div>
                            <div style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const sections = { dashboard: renderDashboard, equipes: renderEquipes, comptes: renderComptes, arbitrage: renderArbitrage, statistiques: renderStatistiques, rapports: renderRapports };

    // ============================================================
    // RENDER
    // ============================================================
    return (
        <div style={S.app}>
            {/* SIDEBAR */}
            <div style={S.sidebar}>
                <div style={S.sidebarHeader}>
                    <div style={S.logo}>🔬</div>
                    {sidebarOpen && <div style={S.logoText}>Lab Management</div>}
                </div>
                {sidebarOpen && (
                    <div style={{ padding: 14, borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
                        <div style={{ background: "linear-gradient(135deg, rgba(79,70,229,0.12), rgba(124,58,237,0.08))", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 12, padding: "12px 14px" }}>
                            <div style={{ fontWeight: 800, fontSize: 13 }}>{currentUser.prenom} {currentUser.nom}</div>
                            <div style={{ color: "#818cf8", fontSize: 11, fontWeight: 700, marginTop: 2 }}>Chef de Laboratoire</div>
                            <div style={{ color: "#475569", fontSize: 10, marginTop: 2 }}>{currentUser.email}</div>
                        </div>
                    </div>
                )}
                <nav style={{ flex: 1, padding: "12px 0", overflowY: "auto" }}>
                    {navItems.map(item => (
                        <div key={item.id} style={S.navItem(activeSection === item.id)} onClick={() => setActiveSection(item.id)}>
                            <span style={{ flexShrink: 0 }}>{item.icon}</span>
                            {sidebarOpen && <span style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>{item.label}</span>}
                            {sidebarOpen && item.badge > 0 && (
                                <span style={{ background: "#ef4444", color: "white", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 900, flexShrink: 0 }}>{item.badge}</span>
                            )}
                        </div>
                    ))}
                </nav>
                <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(99,102,241,0.1)" }}>
                    <div style={{ ...S.navItem(false), color: "#ef4444" }} onClick={handleLogout}>
                        <ILogout />
                        {sidebarOpen && <span style={{ fontSize: 13, fontWeight: 600 }}>Déconnexion</span>}
                    </div>
                </div>
            </div>

            {/* MAIN */}
            <div style={S.main}>
                <div style={S.topbar}>
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", padding: 6 }}>
                        {sidebarOpen ? <IClose /> : <IMenu />}
                    </button>
                    <div style={{ flex: 1, fontWeight: 700, fontSize: 15, color: "#e2e8f0" }}>
                        {navItems.find(n => n.id === activeSection)?.label}
                    </div>
                    {disputedProds.length > 0 && (
                        <div style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 20, padding: "4px 12px", fontSize: 11, color: "#fbbf24", fontWeight: 700, cursor: "pointer" }} onClick={() => setActiveSection("arbitrage")}>
                            ⚠️ {disputedProds.length} litige(s) en attente
                        </div>
                    )}
                    <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,#4f46e5,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14, boxShadow: "0 0 12px rgba(99,102,241,0.3)" }}>
                        {(currentUser.prenom || "?")[0]}{(currentUser.nom || "?")[0]}
                    </div>
                </div>
                <div style={S.content}>
                    {loading && activeSection === "dashboard" ? (
                        <div style={{ textAlign: "center", padding: 60, color: "#475569" }}>⏳ Chargement des données…</div>
                    ) : sections[activeSection]?.()}
                </div>
            </div>

            {/* MODAL — Équipe */}
            {showEquipeModal && (
                <div style={S.modal}><div style={S.modalBox}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                        <div style={{ fontWeight: 800, fontSize: 18 }}>{editEquipe ? "✏️ Modifier l'équipe" : "➕ Nouvelle Équipe"}</div>
                        <button onClick={() => setShowEquipeModal(false)} style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}><IClose /></button>
                    </div>
                    <label style={S.label}>Nom de l'équipe *</label>
                    <input style={S.input} placeholder="Équipe Intelligence Artificielle" value={equipeForm.nom} onChange={e => setEquipeForm({ ...equipeForm, nom: e.target.value })} />
                    <label style={S.label}>Code *</label>
                    <input style={S.input} placeholder="EIA" value={equipeForm.code} onChange={e => setEquipeForm({ ...equipeForm, code: e.target.value })} />
                    <label style={S.label}>Description</label>
                    <textarea style={S.textarea} placeholder="Description de l'équipe…" value={equipeForm.description} onChange={e => setEquipeForm({ ...equipeForm, description: e.target.value })} />
                    {msg && <div style={{ color: "#fbbf24", fontSize: 12, marginBottom: 12 }}>{msg}</div>}
                    <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                        <button style={{ ...S.btn("secondary"), flex: 1, justifyContent: "center" }} onClick={() => setShowEquipeModal(false)}>Annuler</button>
                        <button style={{ ...S.btn("primary"), flex: 1, justifyContent: "center" }} onClick={handleSaveEquipe}><ICheck /> Sauvegarder</button>
                    </div>
                </div></div>
            )}

            {/* MODAL — Nommer Chef */}
            {showChefModal && (
                <div style={S.modal}><div style={S.modalBox}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                        <div style={{ fontWeight: 800, fontSize: 18 }}>👑 Nommer un Chef d'Équipe</div>
                        <button onClick={() => setShowChefModal(false)} style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}><IClose /></button>
                    </div>
                    <label style={S.label}>Chercheur *</label>
                    <select style={S.select} value={chefForm.id_user} onChange={e => setChefForm({ ...chefForm, id_user: e.target.value })}>
                        <option value="">-- Sélectionner un chercheur --</option>
                        {users.filter(u => u.role === "Chercheur").map(u => (
                            <option key={u.id_user} value={u.id_user}>{u.prenom} {u.nom} ({u.grade})</option>
                        ))}
                    </select>
                    <label style={S.label}>Équipe *</label>
                    <select style={S.select} value={chefForm.id_equipe} onChange={e => setChefForm({ ...chefForm, id_equipe: e.target.value })}>
                        <option value="">-- Sélectionner une équipe --</option>
                        {(equipes.length > 0 ? equipes : EQUIPES_STATIC).map(eq => (
                            <option key={eq.id} value={eq.id}>{eq.icon} {eq.nom}</option>
                        ))}
                    </select>
                    {msg && <div style={{ color: "#fbbf24", fontSize: 12, marginBottom: 12 }}>{msg}</div>}
                    <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                        <button style={{ ...S.btn("secondary"), flex: 1, justifyContent: "center" }} onClick={() => setShowChefModal(false)}>Annuler</button>
                        <button style={{ ...S.btn("primary"), flex: 1, justifyContent: "center" }} onClick={handleNominerChef}><ICheck /> Nommer</button>
                    </div>
                </div></div>
            )}

            {/* MODAL — Arbitrage */}
            {showArbModal && selectedProd && (
                <div style={S.modal}><div style={S.modalBox}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                        <div style={{ fontWeight: 800, fontSize: 18 }}>⚖️ Arbitrage</div>
                        <button onClick={() => setShowArbModal(false)} style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}><IClose /></button>
                    </div>
                    <div style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 12, padding: 14, marginBottom: 20 }}>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{selectedProd.titre}</div>
                        <div style={{ color: "#64748b", fontSize: 12, marginTop: 4 }}>{selectedProd.type_prod} · {selectedProd.annee}</div>
                    </div>
                    <label style={S.label}>Note d'arbitrage *</label>
                    <textarea style={S.textarea} placeholder="Justification de la décision d'arbitrage…" value={arbNote} onChange={e => { setArbNote(e.target.value); setMsg(""); }} />
                    {msg && <div style={{ color: "#fbbf24", fontSize: 12, marginBottom: 12 }}>{msg}</div>}
                    <div style={{ display: "flex", gap: 10 }}>
                        <button style={{ ...S.btn("secondary"), flex: 1, justifyContent: "center" }} onClick={() => setShowArbModal(false)}>Annuler</button>
                        <button style={{ ...S.btn("danger"), flex: 1, justifyContent: "center" }} onClick={() => handleArbitrage("reject")}><IX /> Rejeter</button>
                        <button style={{ ...S.btn("success"), flex: 1, justifyContent: "center" }} onClick={() => handleArbitrage("approve")}><ICheck /> Valider</button>
                    </div>
                </div></div>
            )}

            {/* MODAL — Confirm Delete */}
            {confirmDel.open && (
                <div style={S.modal}><div style={{ ...S.modalBox, width: 380, textAlign: "center" }}>
                    <div style={{ fontSize: 44, marginBottom: 12 }}>🗑️</div>
                    <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 8 }}>Confirmer la suppression</div>
                    <div style={{ color: "#64748b", fontSize: 13, marginBottom: 24 }}>Cette action est irréversible.</div>
                    <div style={{ display: "flex", gap: 10 }}>
                        <button style={{ ...S.btn("secondary"), flex: 1, justifyContent: "center" }} onClick={() => setConfirmDel({ open: false, type: "", id: null })}>Annuler</button>
                        <button style={{ ...S.btn("danger"), flex: 1, justifyContent: "center" }} onClick={() => {
                            if (confirmDel.type === "equipe") handleDeleteEquipe(confirmDel.id);
                        }}>🗑️ Supprimer</button>
                    </div>
                </div></div>
            )}
        </div>
    );
}