import { useState, useEffect } from "react";

const C = {
  bg:       "#080808",
  surface:  "#101010",
  card:     "#141414",
  cardHigh: "#1A1A1A",
  gold:     "#C9A84C",
  goldSoft: "#E2C97E",
  goldGlow: "#C9A84C18",
  goldBorder:"#C9A84C33",
  white:    "#F5F0E8",
  muted:    "#5A5650",
  border:   "#222222",
  green:    "#4CAF7D",
  red:      "#C0392B",
};

const TABS = [
  { label: "Home",       icon: "⚡" },
  { label: "Treino",     icon: "💪" },
  { label: "Comunidade", icon: "🌀" },
  { label: "Serviços",   icon: "✦" },
  { label: "Perfil",     icon: "👤" },
];

const workoutPlan = [
  { day: "Seg", done: true,  type: "Peito + Tríceps" },
  { day: "Ter", done: true,  type: "Costas + Bíceps" },
  { day: "Qua", done: false, type: "Pernas" },
  { day: "Qui", done: false, type: "Ombro" },
  { day: "Sex", done: false, type: "Cardio" },
  { day: "Sáb", done: false, type: "Full Body" },
  { day: "Dom", done: false, type: "Descanso" },
];

// Banco de exercícios por modalidade — usado na janela de execução
const exerciseDB = {
  "Peito + Tríceps": [
    { name: "Supino Reto", sets: "4x10", tips: ["Escápulas retraídas contra o banco", "Barra desce até tocar o peito levemente", "Cotovelos a 45° do tronco, não 90°"] },
    { name: "Crucifixo Inclinado", sets: "3x12", tips: ["Leve flexão nos cotovelos sempre", "Movimento em arco, não linear", "Controle a descida — 2 segundos"] },
    { name: "Tríceps Corda", sets: "4x12", tips: ["Cotovelos fixos ao lado do tronco", "Extensão completa no final", "Não deixe o ombro compensar o movimento"] },
  ],
  "Costas + Bíceps": [
    { name: "Puxada Frontal", sets: "4x10", tips: ["Peito aberto, leve arqueamento lombar", "Puxe com os cotovelos, não com as mãos", "Barra desce até a altura do queixo"] },
    { name: "Remada Curvada", sets: "4x10", tips: ["Tronco a 45°, costas neutras", "Cotovelos próximos ao corpo", "Evite usar embalo do quadril"] },
    { name: "Rosca Direta", sets: "3x12", tips: ["Cotovelos fixos, sem balançar", "Controle a fase negativa", "Não trave o cotovelo no topo"] },
  ],
  "Pernas": [
    { name: "Agachamento Livre", sets: "4x10", tips: ["Joelhos seguem a direção dos pés", "Quadril desce antes do tronco inclinar", "Peso distribuído no meio do pé"] },
    { name: "Leg Press 45°", sets: "4x12", tips: ["Não trave os joelhos no topo", "Pés na largura dos ombros", "Descida controlada, sem ricochete"] },
    { name: "Cadeira Extensora", sets: "3x15", tips: ["Movimento lento na fase negativa", "Não jogue o tronco para trás", "Extensão completa sem travar"] },
  ],
  "Ombro": [
    { name: "Desenvolvimento Halteres", sets: "4x10", tips: ["Cotovelos levemente à frente do corpo", "Não desça além de 90° no ombro", "Core contraído para proteger a lombar"] },
    { name: "Elevação Lateral", sets: "3x15", tips: ["Eleve até a linha do ombro, não mais", "Cotovelos com leve flexão fixa", "Movimento controlado, sem embalo"] },
  ],
  "Cardio": [
    { name: "Corrida Intervalada", sets: "20min", tips: ["1min forte + 1min leve, alternando", "Postura ereta, olhar à frente", "Respiração ritmada com a passada"] },
    { name: "Bike Ergométrica", sets: "25min", tips: ["Joelho quase estendido no pedal mais baixo", "Mantenha cadência constante", "Ajuste o banco antes de começar"] },
  ],
  "Full Body": [
    { name: "Burpee", sets: "4x12", tips: ["Mãos no chão antes de saltar os pés", "Salto final com extensão completa", "Mantenha o core contraído na prancha"] },
    { name: "Kettlebell Swing", sets: "4x15", tips: ["Movimento vem do quadril, não do braço", "Costas retas durante todo o movimento", "Joelhos levemente flexionados"] },
  ],
  "Descanso": [],
};

const groups = [
  { name: "Corrida Manhã",     members: 38, time: "06:00",    icon: "🏃" },
  { name: "Grupo Dev",         members: 14, time: "20:00",    icon: "💻" },
  { name: "Rolê de Bike",      members: 22, time: "Sáb 07h",  icon: "🚴" },
];

const supplements = [
  { name: "Creatina", dose: "5g",  taken: true,  time: "Manhã" },
  { name: "Whey",     dose: "30g", taken: false, time: "Pós-treino" },
];

const bills = [
  { name: "Internet", value: "R$ 99",  due: "Hoje",  urgent: true  },
  { name: "Academia", value: "R$ 89",  due: "18/06", urgent: false },
  { name: "Spotify",  value: "R$ 21",  due: "22/06", urgent: false },
];

const shopping = ["Frango (1kg)", "Arroz integral", "Brócolis", "Whey Protein", "Ovos (dz)"];

const places = [
  { name: "Parque Villa-Lobos", type: "Natureza",    dist: "3km" },
  { name: "Feira da Liberdade", type: "Gastronomia", dist: "5km" },
  { name: "MASP",               type: "Cultura",     dist: "7km" },
];

const services = [
  { name: "Ana Lima",    role: "Lash Designer",     dist: "1.2km", rating: 4.9, price: "R$ 80",  reviews: 142, emoji: "💅" },
  { name: "Rafael Cruz", role: "Personal Trainer",  dist: "2.1km", rating: 4.8, price: "R$ 120", reviews: 89,  emoji: "🏋️" },
  { name: "Camila Reis", role: "Fotógrafa",         dist: "3.4km", rating: 5.0, price: "R$ 200", reviews: 67,  emoji: "📸" },
  { name: "João Melo",   role: "Barbeiro",          dist: "0.8km", rating: 4.7, price: "R$ 45",  reviews: 210, emoji: "✂️" },
  { name: "Bia Torres",  role: "Nutricionista",     dist: "4.2km", rating: 4.9, price: "R$ 150", reviews: 55,  emoji: "🥗" },
];

const feedPosts = [
  { user: "Ana",    text: "Finalizei os 10km hoje cedo! Quem vai amanhã? 🏃‍♀️", time: "20min", followers: 18200  },
  { user: "Marcos", text: "Pomodoro + lofi = foco total nos estudos 💻",           time: "1h",    followers: 640    },
  { user: "Carla",  text: "Parque Villa-Lobos sábado às 7h, tô dentro 🚴",         time: "2h",    followers: 102000 },
];

const profileMedia = [
  { type: "img", emoji: "🏃", label: "Corrida 10km" },
  { type: "img", emoji: "💪", label: "Treino" },
  { type: "vid", emoji: "🌅", label: "Amanhecer" },
  { type: "img", emoji: "🍽️", label: "Almoço fit" },
  { type: "vid", emoji: "🚴", label: "Bike ride" },
  { type: "img", emoji: "☕", label: "Café da manhã" },
  { type: "img", emoji: "🧘", label: "Meditação" },
  { type: "vid", emoji: "🎯", label: "Meta batida" },
  { type: "img", emoji: "🌿", label: "Natureza" },
];

// Sistema de Níveis Vortex — baseado em seguidores
const tiers = [
  { name: "Bronze",   min: 0,       color: "#A66A4C", glow: "#A66A4C22", icon: "◆" },
  { name: "Prata",    min: 1000,    color: "#C9C9D4", glow: "#C9C9D422", icon: "◆◆" },
  { name: "Ouro",     min: 10000,   color: "#C9A84C", glow: "#C9A84C33", icon: "◆◆◆" },
  { name: "Platina",  min: 100000,  color: "#E2E8EC", glow: "#E2E8EC33", icon: "✦✦✦" },
  { name: "Diamante", min: 1000000, color: "#B9E8FF", glow: "#B9E8FF33", icon: "✦✦✦✦" },
];

function getTier(followers) {
  let current = tiers[0];
  for (const t of tiers) {
    if (followers >= t.min) current = t;
  }
  return current;
}

function getNextTier(followers) {
  return tiers.find(t => t.min > followers) || null;
}

const myFollowers = 12400; // mock — usuário exemplo está em Ouro


// ─── Primitives ──────────────────────────────────────────────────────────────

function Divider() {
  return <div style={{ height: 1, background: C.border, margin: "4px 0 12px" }} />;
}

function Card({ children, style = {}, glow = false }) {
  return (
    <div style={{
      background: C.card,
      border: `1px solid ${glow ? C.goldBorder : C.border}`,
      borderRadius: 14,
      padding: 16,
      marginBottom: 10,
      boxShadow: glow ? `0 0 24px ${C.goldGlow}` : "none",
      ...style,
    }}>
      {children}
    </div>
  );
}

function Label({ children }) {
  return (
    <div style={{
      fontSize: 10, color: C.gold, letterSpacing: 3,
      textTransform: "uppercase", marginBottom: 10, marginTop: 6,
      fontWeight: 600,
    }}>
      {children}
    </div>
  );
}

function GoldBadge({ children }) {
  return (
    <span style={{
      background: C.goldGlow,
      border: `1px solid ${C.goldBorder}`,
      color: C.goldSoft,
      fontSize: 10, fontWeight: 700,
      padding: "3px 8px", borderRadius: 20,
      letterSpacing: 1,
    }}>
      {children}
    </span>
  );
}

function Avatar({ initial, size = 36 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: `linear-gradient(135deg, ${C.gold}, #8B6914)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 800, fontSize: size * 0.38, color: C.bg, flexShrink: 0,
    }}>
      {initial}
    </div>
  );
}

function TierBadge({ tier, size = "md" }) {
  const isSmall = size === "sm";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      background: tier.glow,
      border: `1px solid ${tier.color}55`,
      color: tier.color,
      fontSize: isSmall ? 9 : 11,
      fontWeight: 800,
      padding: isSmall ? "2px 7px" : "4px 10px",
      borderRadius: 20,
      letterSpacing: 1,
      textTransform: "uppercase",
    }}>
      <span style={{ fontSize: isSmall ? 8 : 10 }}>{tier.icon}</span>
      {tier.name}
    </span>
  );
}

// ─── Tabs ────────────────────────────────────────────────────────────────────

function HomeTab() {
  return (
    <div>
      {/* Vortex Score */}
      <Card glow style={{ padding: 20, marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 10, color: C.gold, letterSpacing: 3, textTransform: "uppercase", fontWeight: 600 }}>
              Vortex Score
            </div>
            <div style={{ fontSize: 52, fontWeight: 900, color: C.white, lineHeight: 1, marginTop: 4 }}>78</div>
            <div style={{ fontSize: 12, color: C.green, marginTop: 4, fontWeight: 600 }}>↑ +5 esta semana</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🌀</div>
            {[["Treinos", "2/5"], ["Suplementos", "✓"], ["Contas", "1 pendente"]].map(([k, v]) => (
              <div key={k} style={{ fontSize: 11, color: C.muted, marginBottom: 2 }}>
                <span style={{ color: C.white }}>{v}</span> {k}
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 14, background: C.border, borderRadius: 3, height: 3 }}>
          <div style={{ width: "78%", height: "100%", borderRadius: 3, background: `linear-gradient(90deg, #8B6914, ${C.goldSoft})` }} />
        </div>
      </Card>

      <Label>Treino de hoje</Label>
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 12, color: C.muted }}>Quarta-feira</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>Pernas 🦵</div>
          </div>
          <button style={{
            background: `linear-gradient(135deg, ${C.gold}, #8B6914)`,
            color: C.bg, border: "none", borderRadius: 10,
            padding: "9px 18px", fontSize: 13, fontWeight: 800, cursor: "pointer",
          }}>
            Iniciar
          </button>
        </div>
      </Card>

      <Label>Suplementos</Label>
      {supplements.map(s => (
        <Card key={s.name} style={{ padding: "12px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 8,
                background: s.taken ? C.green + "18" : C.border,
                border: `1px solid ${s.taken ? C.green + "44" : C.border}`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15,
              }}>
                {s.taken ? "✓" : "○"}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{s.dose} · {s.time}</div>
              </div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: s.taken ? C.green : C.gold }}>
              {s.taken ? "Tomado" : "Pendente"}
            </div>
          </div>
        </Card>
      ))}

      <Label>Rolê da semana</Label>
      {places.map(p => (
        <Card key={p.name} style={{ padding: "12px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{p.type} · {p.dist}</div>
            </div>
            <span style={{ fontSize: 16, color: C.gold }}>◆</span>
          </div>
        </Card>
      ))}
    </div>
  );
}

// ─── Exercise Execution Modal ───────────────────────────────────────────────

function ExerciseModal({ workoutType, onClose }) {
  const exercises = exerciseDB[workoutType] || [];
  const [activeIdx, setActiveIdx] = useState(0);
  const ex = exercises[activeIdx];

  if (!ex) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(0,0,0,0.82)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 16,
      backdropFilter: "blur(4px)",
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        width: "100%", maxWidth: 400,
        background: `linear-gradient(160deg, #141108, #0a0a0a)`,
        border: `1px solid ${C.goldBorder}`,
        borderRadius: 20,
        boxShadow: `0 0 60px ${C.goldGlow}, 0 0 120px #C9A84C0A`,
        overflow: "hidden",
        maxHeight: "88vh",
        display: "flex", flexDirection: "column",
      }}>
        {/* Header */}
        <div style={{
          padding: "16px 18px 14px",
          borderBottom: `1px solid ${C.border}`,
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div>
            <div style={{ fontSize: 9, color: C.gold, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700 }}>
              Execução Guiada · Lyra
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>{workoutType}</div>
          </div>
          <button onClick={onClose} style={{
            background: "none", border: `1px solid ${C.border}`,
            color: C.muted, borderRadius: 8, width: 30, height: 30,
            fontSize: 14, cursor: "pointer",
          }}>
            ✕
          </button>
        </div>

        {/* Exercise selector pills */}
        <div style={{ display: "flex", gap: 6, padding: "12px 18px 0", overflowX: "auto" }}>
          {exercises.map((e, i) => (
            <button key={e.name} onClick={() => setActiveIdx(i)} style={{
              background: i === activeIdx ? `linear-gradient(135deg, ${C.gold}, #8B6914)` : C.card,
              border: `1px solid ${i === activeIdx ? C.gold : C.border}`,
              color: i === activeIdx ? C.bg : C.muted,
              borderRadius: 20, padding: "6px 12px",
              fontSize: 11, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap",
            }}>
              {e.name}
            </button>
          ))}
        </div>

        {/* Visual placeholder — animação/vídeo do exercício */}
        <div style={{
          margin: "16px 18px 0",
          height: 180, borderRadius: 14,
          background: `radial-gradient(circle at 50% 40%, #1c1608, #0a0a0a)`,
          border: `1px solid ${C.goldBorder}`,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%",
            border: `2px solid ${C.gold}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 26, color: C.goldSoft,
            boxShadow: `0 0 30px ${C.goldGlow}`,
          }}>
            ▶
          </div>
          <div style={{ fontSize: 10, color: C.muted, marginTop: 10, letterSpacing: 1 }}>
            Demonstração em vídeo
          </div>
          <div style={{
            position: "absolute", top: 10, right: 10,
            background: C.goldGlow, border: `1px solid ${C.goldBorder}`,
            borderRadius: 6, padding: "2px 8px",
            fontSize: 9, color: C.goldSoft, fontWeight: 700,
          }}>
            {ex.sets}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "16px 18px 8px", overflowY: "auto", flex: 1 }}>
          <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 4 }}>{ex.name}</div>
          <div style={{ fontSize: 12, color: C.gold, fontWeight: 700, marginBottom: 14 }}>{ex.sets}</div>

          <div style={{ fontSize: 10, color: C.muted, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontWeight: 700 }}>
            Pontos de atenção
          </div>
          {ex.tips.map((tip, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
              <div style={{
                width: 18, height: 18, borderRadius: "50%",
                background: C.goldGlow, border: `1px solid ${C.goldBorder}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 9, color: C.goldSoft, fontWeight: 800, flexShrink: 0, marginTop: 1,
              }}>
                {i + 1}
              </div>
              <div style={{ fontSize: 13, color: "#D8D4C8", lineHeight: 1.4 }}>{tip}</div>
            </div>
          ))}

          <div style={{
            marginTop: 14, padding: "10px 12px",
            background: C.goldGlow, border: `1px solid ${C.goldBorder}`,
            borderRadius: 10, fontSize: 12, color: C.goldSoft,
            display: "flex", gap: 8, alignItems: "center",
          }}>
            <span>✦</span>
            <span>Pergunte à Lyra se tiver dúvida na execução</span>
          </div>
        </div>

        {/* Footer nav */}
        <div style={{ display: "flex", gap: 8, padding: "12px 18px 18px" }}>
          <button
            disabled={activeIdx === 0}
            onClick={() => setActiveIdx(i => Math.max(0, i - 1))}
            style={{
              flex: 1, padding: "11px 0", borderRadius: 10,
              background: "none", border: `1px solid ${C.border}`,
              color: activeIdx === 0 ? C.muted : C.white,
              fontWeight: 700, fontSize: 13, cursor: activeIdx === 0 ? "default" : "pointer",
              opacity: activeIdx === 0 ? 0.4 : 1,
            }}
          >
            ← Anterior
          </button>
          <button
            disabled={activeIdx === exercises.length - 1}
            onClick={() => setActiveIdx(i => Math.min(exercises.length - 1, i + 1))}
            style={{
              flex: 1, padding: "11px 0", borderRadius: 10,
              background: `linear-gradient(135deg, ${C.gold}, #8B6914)`,
              border: "none", color: C.bg,
              fontWeight: 800, fontSize: 13,
              cursor: activeIdx === exercises.length - 1 ? "default" : "pointer",
              opacity: activeIdx === exercises.length - 1 ? 0.5 : 1,
            }}
          >
            Próximo →
          </button>
        </div>
      </div>
    </div>
  );
}

function TreinoTab() {
  const [openWorkout, setOpenWorkout] = useState(null);

  return (
    <div>
      <Label>Semana atual</Label>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, marginBottom: 16 }}>
        {workoutPlan.map(d => (
          <div key={d.day} style={{
            background: d.done ? C.goldGlow : C.card,
            border: `1px solid ${d.done ? C.goldBorder : C.border}`,
            borderRadius: 10, padding: "8px 0",
            textAlign: "center",
          }}>
            <div style={{ fontSize: 9, color: C.muted, letterSpacing: 1 }}>{d.day}</div>
            <div style={{ fontSize: 13, marginTop: 4, color: d.done ? C.goldSoft : C.muted }}>
              {d.done ? "✦" : "·"}
            </div>
          </div>
        ))}
      </div>

      {workoutPlan.map(d => (
        <Card
          key={d.day}
          style={{ padding: "13px 16px", cursor: d.type !== "Descanso" ? "pointer" : "default" }}
        >
          <div
            onClick={() => d.type !== "Descanso" && setOpenWorkout(d.type)}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
          >
            <div>
              <div style={{ fontSize: 11, color: C.muted, letterSpacing: 1 }}>{d.day.toUpperCase()}</div>
              <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>
                {d.type} {d.type !== "Descanso" && <span style={{ color: C.gold, fontSize: 11 }}>▶</span>}
              </div>
            </div>
            <GoldBadge>
              {d.done ? "Concluído" : d.type === "Descanso" ? "Rest" : "Pendente"}
            </GoldBadge>
          </div>
        </Card>
      ))}

      {openWorkout && (
        <ExerciseModal workoutType={openWorkout} onClose={() => setOpenWorkout(null)} />
      )}
    </div>
  );
}

function ComunidadeTab() {
  const [following, setFollowing] = useState({ Ana: false, Marcos: true, Carla: false });

  const toggleFollow = (user) => {
    setFollowing(prev => ({ ...prev, [user]: !prev[user] }));
  };

  return (
    <div>
      <Label>Grupos</Label>
      {groups.map(g => (
        <Card key={g.name}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: C.goldGlow, border: `1px solid ${C.goldBorder}`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
              }}>
                {g.icon}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{g.name}</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>
                  {g.members} membros · {g.time}
                </div>
              </div>
            </div>
            <button style={{
              background: "none", border: `1px solid ${C.goldBorder}`,
              color: C.goldSoft, borderRadius: 8, padding: "6px 14px",
              fontSize: 12, cursor: "pointer", fontWeight: 700,
            }}>
              Entrar
            </button>
          </div>
        </Card>
      ))}

      <Label>Feed</Label>
      {feedPosts.map((post, i) => {
        const isFollowing = following[post.user];
        return (
          <Card key={i}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <Avatar initial={post.user[0]} size={34} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{post.user}</span>
                    <TierBadge tier={getTier(post.followers)} size="sm" />
                    <span style={{ color: C.muted, fontWeight: 400, fontSize: 11 }}>· {post.time}</span>
                  </div>
                  <button
                    onClick={() => toggleFollow(post.user)}
                    style={{
                      flexShrink: 0,
                      background: isFollowing ? "none" : `linear-gradient(135deg, ${C.gold}, #8B6914)`,
                      border: `1px solid ${isFollowing ? C.border : C.gold}`,
                      color: isFollowing ? C.muted : C.bg,
                      borderRadius: 8, padding: "4px 11px",
                      fontSize: 11, fontWeight: 700, cursor: "pointer",
                    }}
                  >
                    {isFollowing ? "Seguindo" : "Seguir"}
                  </button>
                </div>
                <div style={{ fontSize: 13, color: "#C8C4B8", marginTop: 4, lineHeight: 1.5 }}>{post.text}</div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function ServicosTab() {
  const [radius, setRadius] = useState(10);
  const [category, setCategory] = useState("Todos");
  const categories = ["Todos", "Beleza", "Fitness", "Foto", "Saúde"];

  return (
    <div>
      {/* Radius slider */}
      <Card glow>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Raio de busca</div>
          <GoldBadge>{radius} km</GoldBadge>
        </div>
        <input
          type="range" min={1} max={20} value={radius}
          onChange={e => setRadius(Number(e.target.value))}
          style={{ width: "100%", accentColor: C.gold, cursor: "pointer" }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: C.muted, marginTop: 4 }}>
          <span>1 km</span><span>20 km</span>
        </div>
      </Card>

      {/* Category filter */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14, overflowX: "auto", paddingBottom: 4 }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setCategory(cat)} style={{
            background: category === cat ? `linear-gradient(135deg, ${C.gold}, #8B6914)` : C.card,
            border: `1px solid ${category === cat ? C.gold : C.border}`,
            color: category === cat ? C.bg : C.muted,
            borderRadius: 20, padding: "6px 14px",
            fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap",
          }}>
            {cat}
          </button>
        ))}
      </div>

      <Label>{services.length} profissionais próximos</Label>
      {services.map(s => (
        <Card key={s.name} style={{ padding: "14px 16px" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: C.goldGlow, border: `1px solid ${C.goldBorder}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, flexShrink: 0,
            }}>
              {s.emoji}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 1 }}>{s.role}</div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 800, color: C.goldSoft }}>{s.price}</div>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8, alignItems: "center" }}>
                <span style={{ fontSize: 12, color: C.gold, fontWeight: 700 }}>★ {s.rating}</span>
                <span style={{ fontSize: 11, color: C.muted }}>{s.reviews} avaliações</span>
                <span style={{ fontSize: 11, color: C.muted }}>· {s.dist}</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button style={{
              flex: 1, background: `linear-gradient(135deg, ${C.gold}, #8B6914)`,
              color: C.bg, border: "none", borderRadius: 8,
              padding: "8px", fontSize: 12, fontWeight: 800, cursor: "pointer",
            }}>
              Agendar
            </button>
            <button style={{
              flex: 1, background: "none",
              border: `1px solid ${C.goldBorder}`,
              color: C.goldSoft, borderRadius: 8,
              padding: "8px", fontSize: 12, fontWeight: 700, cursor: "pointer",
            }}>
              Ver perfil
            </button>
          </div>
        </Card>
      ))}
    </div>
  );
}

function PerfilTab() {
  const [view, setView] = useState("grid");
  const tier = getTier(myFollowers);
  const nextTier = getNextTier(myFollowers);
  const progress = nextTier
    ? Math.min(100, ((myFollowers - tier.min) / (nextTier.min - tier.min)) * 100)
    : 100;

  return (
    <div>
      {/* Profile hero */}
      <Card glow style={{ textAlign: "center", padding: "24px 16px" }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: `linear-gradient(135deg, ${C.gold}, #8B6914)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: 30, color: C.bg,
          margin: "0 auto 12px",
          boxShadow: `0 0 32px ${C.goldGlow}`,
        }}>
          L
        </div>
        <div style={{ fontSize: 22, fontWeight: 800 }}>Lucas</div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
          <TierBadge tier={tier} />
        </div>
        <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>Membro desde Jun 2026</div>

        <div style={{ display: "flex", justifyContent: "center", gap: 28, marginTop: 18 }}>
          {[
            [myFollowers.toLocaleString("pt-BR"), "Seguidores"],
            ["340", "Seguindo"],
            ["38", "Treinos"],
          ].map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: C.goldSoft }}>{val}</div>
              <div style={{ fontSize: 10, color: C.muted, letterSpacing: 1, textTransform: "uppercase" }}>{lbl}</div>
            </div>
          ))}
        </div>

        {/* Progress to next tier */}
        {nextTier && (
          <div style={{ marginTop: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 10, color: C.muted, letterSpacing: 1 }}>
                {tier.name.toUpperCase()}
              </span>
              <span style={{ fontSize: 10, color: nextTier.color, letterSpacing: 1, fontWeight: 700 }}>
                {nextTier.name.toUpperCase()} EM {(nextTier.min - myFollowers).toLocaleString("pt-BR")}
              </span>
            </div>
            <div style={{ background: C.border, borderRadius: 3, height: 4 }}>
              <div style={{
                width: `${progress}%`, height: "100%", borderRadius: 3,
                background: `linear-gradient(90deg, ${tier.color}, ${nextTier.color})`,
              }} />
            </div>
          </div>
        )}
      </Card>

      {/* Sistema de níveis */}
      <Label>Sistema de níveis Vortex</Label>
      <Card style={{ padding: "14px 16px" }}>
        {tiers.map((t, i) => (
          <div key={t.name} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "8px 0",
            borderBottom: i < tiers.length - 1 ? `1px solid ${C.border}` : "none",
            opacity: t.name === tier.name ? 1 : 0.55,
          }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: t.color }}>{t.icon}</span>
              <span style={{ fontSize: 13, fontWeight: t.name === tier.name ? 800 : 500, color: t.name === tier.name ? C.white : C.muted }}>
                {t.name}
              </span>
            </div>
            <span style={{ fontSize: 11, color: C.muted }}>
              {t.min === 0 ? "0+" : `${t.min.toLocaleString("pt-BR")}+`}
            </span>
          </div>
        ))}
      </Card>

      {/* Meu perfil info */}
      <Label>Meu perfil</Label>
      {[
        { icon: "🎯", label: "Objetivo",  value: "Hipertrofia" },
        { icon: "⚖️", label: "Peso",      value: "78 kg" },
        { icon: "📍", label: "Cidade",    value: "São Paulo" },
        { icon: "🌙", label: "Rotina",    value: "Manhã" },
      ].map(item => (
        <Card key={item.label} style={{ padding: "12px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <span style={{ fontSize: 14, color: C.muted }}>{item.label}</span>
            </div>
            <span style={{ fontSize: 14, fontWeight: 700 }}>{item.value}</span>
          </div>
        </Card>
      ))}

      {/* Media gallery */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6, marginBottom: 10 }}>
        <Label>Minha galeria</Label>
        <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
          {["grid", "list"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{
              background: view === v ? C.goldGlow : "none",
              border: `1px solid ${view === v ? C.goldBorder : C.border}`,
              color: view === v ? C.goldSoft : C.muted,
              borderRadius: 7, padding: "4px 10px",
              fontSize: 11, cursor: "pointer", fontWeight: 600,
            }}>
              {v === "grid" ? "⊞" : "☰"}
            </button>
          ))}
        </div>
      </div>

      {view === "grid" ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 3 }}>
          {profileMedia.map((m, i) => (
            <div key={i} style={{
              aspectRatio: "1",
              background: C.cardHigh,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              position: "relative", overflow: "hidden",
            }}>
              <div style={{ fontSize: 28 }}>{m.emoji}</div>
              {m.type === "vid" && (
                <div style={{
                  position: "absolute", top: 6, right: 6,
                  background: C.gold, borderRadius: 4,
                  fontSize: 8, fontWeight: 800, color: C.bg, padding: "2px 5px",
                }}>
                  VID
                </div>
              )}
              <div style={{ fontSize: 9, color: C.muted, marginTop: 4, textAlign: "center", padding: "0 4px" }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>
      ) : (
        profileMedia.map((m, i) => (
          <Card key={i} style={{ padding: "12px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: C.cardHigh, border: `1px solid ${C.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, flexShrink: 0,
              }}>
                {m.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{m.label}</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>Jun 2026</div>
              </div>
              {m.type === "vid" && <GoldBadge>VID</GoldBadge>}
            </div>
          </Card>
        ))
      )}
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

// ─── Login Screen ────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login"); // "login" | "signup"

  const inputStyle = {
    width: "100%",
    background: C.card,
    border: `1px solid ${C.border}`,
    borderRadius: 12,
    padding: "14px 16px",
    fontSize: 14,
    color: C.white,
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div style={{
      background: `radial-gradient(circle at 50% 20%, #14110a, ${C.bg} 60%)`,
      minHeight: "100vh", color: C.white,
      fontFamily: "'Inter', system-ui, sans-serif",
      display: "flex", flexDirection: "column",
      maxWidth: 420, margin: "0 auto",
      padding: "0 28px",
    }}>
      {/* Logo + tagline */}
      <div style={{
        flex: "0 0 auto",
        display: "flex", flexDirection: "column", alignItems: "center",
        paddingTop: "18vh", paddingBottom: 36,
      }}>
        <div style={{
          width: 96, height: 96, borderRadius: 26,
          background: `radial-gradient(circle at 40% 35%, #1a1400, #0a0a0a)`,
          border: `1px solid ${C.goldBorder}`,
          boxShadow: `0 0 50px ${C.goldGlow}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 22,
        }}>
          <svg width="56" height="56" viewBox="0 0 160 160">
            <defs>
              <radialGradient id="gLogin" cx="42%" cy="38%" r="65%">
                <stop offset="0%" stopColor="#F0D878"/>
                <stop offset="40%" stopColor="#C9A84C"/>
                <stop offset="100%" stopColor="#6B4F10"/>
              </radialGradient>
            </defs>
            <path d="M 80 80 C 80 71, 87 64, 96 64 C 112 64, 124 76, 124 92 C 124 114, 106 130, 84 130 C 56 130, 34 108, 34 80 C 34 46, 62 18, 96 18 C 136 18, 164 50, 164 90"
              fill="none" stroke="url(#gLogin)" strokeWidth="7" strokeLinecap="round"/>
            <path d="M 80 80 C 80 75, 75 70, 70 70 C 62 70, 56 76, 56 84 C 56 96, 66 106, 80 106 C 100 106, 116 90, 116 70 C 116 44, 96 26, 72 26"
              fill="none" stroke="url(#gLogin)" strokeWidth="5" strokeLinecap="round" opacity="0.75"/>
            <circle cx="80" cy="80" r="4.5" fill="#E2C97E"/>
          </svg>
        </div>

        <div style={{
          fontSize: 26, fontWeight: 900, letterSpacing: 7,
          textTransform: "uppercase",
          background: `linear-gradient(90deg, #8B6914, ${C.goldSoft}, #8B6914)`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          VORTEX
        </div>
        <div style={{
          fontSize: 11, color: C.muted, letterSpacing: 4,
          textTransform: "uppercase", marginTop: 8,
        }}>
          Live in Motion
        </div>
      </div>

      {/* Form */}
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
          {["login", "signup"].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{
              flex: 1, padding: "10px 0", borderRadius: 10,
              background: mode === m ? C.goldGlow : "none",
              border: `1px solid ${mode === m ? C.goldBorder : C.border}`,
              color: mode === m ? C.goldSoft : C.muted,
              fontSize: 13, fontWeight: 700, cursor: "pointer",
            }}>
              {m === "login" ? "Entrar" : "Criar conta"}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={inputStyle}
          />
        </div>

        {mode === "login" && (
          <div style={{ textAlign: "right", marginTop: 10 }}>
            <span style={{ fontSize: 12, color: C.muted, cursor: "pointer" }}>
              Esqueci minha senha
            </span>
          </div>
        )}

        <button
          onClick={onLogin}
          style={{
            width: "100%", marginTop: 22,
            background: `linear-gradient(135deg, ${C.gold}, #8B6914)`,
            color: C.bg, border: "none", borderRadius: 12,
            padding: "15px 0", fontSize: 14, fontWeight: 800,
            letterSpacing: 1, cursor: "pointer",
            boxShadow: `0 4px 24px ${C.goldGlow}`,
          }}
        >
          {mode === "login" ? "Entrar no Vortex" : "Criar minha conta"}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "26px 0" }}>
          <div style={{ flex: 1, height: 1, background: C.border }} />
          <span style={{ fontSize: 11, color: C.muted }}>ou continue com</span>
          <div style={{ flex: 1, height: 1, background: C.border }} />
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {["Google", "Apple"].map(provider => (
            <button key={provider} style={{
              flex: 1, padding: "12px 0", borderRadius: 12,
              background: C.card, border: `1px solid ${C.border}`,
              color: C.white, fontSize: 13, fontWeight: 600, cursor: "pointer",
            }}>
              {provider}
            </button>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", paddingBottom: 28 }}>
        <span style={{ fontSize: 11, color: C.muted }}>
          Ao continuar, você aceita os Termos e a Privacidade do Vortex
        </span>
      </div>
    </div>
  );
}

// ─── Loading Screen ──────────────────────────────────────────────────────────

function LoadingScreen({ onDone }) {
  const [spin, setSpin] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setSpin(s => s + 1), 16);
    const timeout = setTimeout(onDone, 2200);
    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, [onDone]);

  return (
    <div style={{
      background: `radial-gradient(circle at 50% 45%, #14110a, ${C.bg} 65%)`,
      minHeight: "100vh", color: C.white,
      fontFamily: "'Inter', system-ui, sans-serif",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      maxWidth: 420, margin: "0 auto",
    }}>
      <div style={{
        width: 110, height: 110,
        display: "flex", alignItems: "center", justifyContent: "center",
        transform: `rotate(${spin * 1.8}deg)`,
      }}>
        <svg width="100" height="100" viewBox="0 0 160 160">
          <defs>
            <radialGradient id="gLoad" cx="42%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#F0D878"/>
              <stop offset="40%" stopColor="#C9A84C"/>
              <stop offset="100%" stopColor="#6B4F10"/>
            </radialGradient>
          </defs>
          <path d="M 80 80 C 80 71, 87 64, 96 64 C 112 64, 124 76, 124 92 C 124 114, 106 130, 84 130 C 56 130, 34 108, 34 80 C 34 46, 62 18, 96 18 C 136 18, 164 50, 164 90"
            fill="none" stroke="url(#gLoad)" strokeWidth="7" strokeLinecap="round"/>
          <path d="M 80 80 C 80 75, 75 70, 70 70 C 62 70, 56 76, 56 84 C 56 96, 66 106, 80 106 C 100 106, 116 90, 116 70 C 116 44, 96 26, 72 26"
            fill="none" stroke="url(#gLoad)" strokeWidth="5" strokeLinecap="round" opacity="0.75"/>
          <circle cx="80" cy="80" r="4.5" fill="#E2C97E"/>
        </svg>
      </div>

      <div style={{
        fontSize: 24, fontWeight: 900, letterSpacing: 7,
        textTransform: "uppercase", marginTop: 28,
        background: `linear-gradient(90deg, #8B6914, ${C.goldSoft}, #8B6914)`,
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}>
        VORTEX
      </div>
      <div style={{
        fontSize: 11, color: C.muted, letterSpacing: 4,
        textTransform: "uppercase", marginTop: 10,
      }}>
        Live in Motion
      </div>
    </div>
  );
}

// ─── Plans Screen ────────────────────────────────────────────────────────────

function PlansScreen({ onSelect }) {
  const plans = [
    {
      id: "free",
      name: "Vortex Free",
      price: "R$ 0",
      period: "/sempre",
      tagline: "Para começar sua jornada",
      features: [
        "Plano de treino semanal",
        "Lista de compras e contas",
        "Feed da comunidade",
        "Até 3 grupos por vez",
        "Galeria limitada (30 itens)",
      ],
      highlight: false,
    },
    {
      id: "estelar",
      name: "Vortex Estelar",
      price: "R$ 24,90",
      period: "/mês",
      tagline: "Sua vida no próximo nível",
      features: [
        "Tudo do plano Free",
        "Criação ilimitada de grupos",
        "Assistente Lyra com IA",
        "Galeria ilimitada",
        "Desafios exclusivos",
        "Badge Estelar no perfil",
      ],
      highlight: true,
    },
  ];

  return (
    <div style={{
      background: C.bg, minHeight: "100vh", color: C.white,
      fontFamily: "'Inter', system-ui, sans-serif",
      display: "flex", flexDirection: "column",
      maxWidth: 420, margin: "0 auto",
      padding: "0 20px",
    }}>
      <div style={{ textAlign: "center", padding: "10vh 0 28px" }}>
        <div style={{ fontSize: 22, fontWeight: 800 }}>Escolha seu plano</div>
        <div style={{ fontSize: 13, color: C.muted, marginTop: 6 }}>
          Você pode mudar de plano quando quiser
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        {plans.map(plan => (
          <div
            key={plan.id}
            onClick={() => onSelect(plan.id)}
            style={{
              background: plan.highlight
                ? `linear-gradient(160deg, #1c1608, #0e0c06)`
                : C.card,
              border: `1.5px solid ${plan.highlight ? C.gold : C.border}`,
              borderRadius: 18,
              padding: 20,
              cursor: "pointer",
              position: "relative",
              boxShadow: plan.highlight ? `0 0 40px ${C.goldGlow}` : "none",
            }}
          >
            {plan.highlight && (
              <div style={{
                position: "absolute", top: -10, right: 20,
                background: `linear-gradient(135deg, ${C.gold}, #8B6914)`,
                color: C.bg, fontSize: 10, fontWeight: 800,
                padding: "4px 10px", borderRadius: 20, letterSpacing: 1,
              }}>
                MAIS POPULAR
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 17, fontWeight: 800, color: plan.highlight ? C.goldSoft : C.white }}>
                  {plan.name}
                </div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{plan.tagline}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: plan.highlight ? C.goldSoft : C.white }}>
                  {plan.price}
                </div>
                <div style={{ fontSize: 11, color: C.muted }}>{plan.period}</div>
              </div>
            </div>

            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 9 }}>
              {plan.features.map(f => (
                <div key={f} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <span style={{ color: plan.highlight ? C.goldSoft : C.green, fontSize: 12, marginTop: 1 }}>✓</span>
                  <span style={{ fontSize: 13, color: "#D8D4C8" }}>{f}</span>
                </div>
              ))}
            </div>

            <button style={{
              width: "100%", marginTop: 18,
              background: plan.highlight ? `linear-gradient(135deg, ${C.gold}, #8B6914)` : "none",
              border: plan.highlight ? "none" : `1px solid ${C.goldBorder}`,
              color: plan.highlight ? C.bg : C.goldSoft,
              borderRadius: 10, padding: "12px 0",
              fontSize: 13, fontWeight: 800, cursor: "pointer",
            }}>
              {plan.id === "free" ? "Continuar grátis" : "Assinar Estelar"}
            </button>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", padding: "20px 0 28px" }}>
        <span style={{ fontSize: 11, color: C.muted }}>
          Cancele quando quiser, sem multas
        </span>
      </div>
    </div>
  );
}

export default function VortexApp() {
  const [stage, setStage] = useState("login"); // login | loading | plans | app
  const [activeTab, setActiveTab] = useState(0);
  const [plan, setPlan] = useState(null);

  if (stage === "login") {
    return <LoginScreen onLogin={() => setStage("loading")} />;
  }

  if (stage === "loading") {
    return <LoadingScreen onDone={() => setStage("plans")} />;
  }

  if (stage === "plans") {
    return <PlansScreen onSelect={(planId) => { setPlan(planId); setStage("app"); }} />;
  }

  const tabComponents = [HomeTab, TreinoTab, ComunidadeTab, ServicosTab, PerfilTab];

  const ActiveComponent = tabComponents[activeTab];

  return (
    <div style={{
      background: C.bg, minHeight: "100vh", color: C.white,
      fontFamily: "'Inter', system-ui, sans-serif",
      display: "flex", flexDirection: "column",
      maxWidth: 420, margin: "0 auto", position: "relative",
    }}>
      {/* Header */}
      <div style={{
        padding: "18px 20px 12px",
        borderBottom: `1px solid ${C.border}`,
        background: C.bg,
        position: "sticky", top: 0, zIndex: 10,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 10, color: C.muted, letterSpacing: 3, textTransform: "uppercase" }}>
              Domingo, 15 Jun
            </div>
            <div style={{ fontSize: 21, fontWeight: 800, marginTop: 2 }}>
              Olá, Lucas 👋
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              background: C.goldGlow, border: `1px solid ${C.goldBorder}`,
              borderRadius: 20, padding: "4px 10px",
              fontSize: 11, color: C.goldSoft, fontWeight: 700,
            }}>
              🔥 12 dias
            </div>
            <Avatar initial="L" size={36} />
          </div>
        </div>
      </div>

      {/* Wordmark */}
      <div style={{
        textAlign: "center", padding: "8px 0 4px",
        borderBottom: `1px solid ${C.border}`,
        background: C.surface,
      }}>
        <span style={{
          fontSize: 13, fontWeight: 900, letterSpacing: 6,
          textTransform: "uppercase",
          background: `linear-gradient(90deg, #8B6914, ${C.goldSoft}, #8B6914)`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          VORTEX
        </span>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 14px 90px" }}>
        <ActiveComponent />
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0,
        left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 420,
        background: C.surface,
        borderTop: `1px solid ${C.border}`,
        display: "flex", zIndex: 20,
      }}>
        {TABS.map((tab, i) => (
          <button key={tab.label} onClick={() => setActiveTab(i)} style={{
            flex: 1, padding: "10px 0 14px",
            background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
            color: activeTab === i ? C.goldSoft : C.muted,
            transition: "color 0.2s",
          }}>
            <span style={{ fontSize: 17 }}>{tab.icon}</span>
            <span style={{ fontSize: 9, fontWeight: activeTab === i ? 700 : 400, letterSpacing: 1 }}>
              {tab.label.toUpperCase()}
            </span>
            {activeTab === i && (
              <div style={{
                width: 16, height: 1.5,
                background: `linear-gradient(90deg, ${C.gold}, ${C.goldSoft})`,
                borderRadius: 2, marginTop: -1,
              }} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
