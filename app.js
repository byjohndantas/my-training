/* My Training — dados dos treinos */
const WORKOUTS = [
 {
  "id": "segunda",
  "day": "Segunda-feira",
  "name": "Costas & Bíceps",
  "focus": "Largura, espessura e bíceps",
  "exercises": [
   {
    "name": "Puxada alta na polia",
    "sets": "4",
    "reps": "8–12",
    "rest": "90 s",
    "muscle": "Costas",
    "how": "Puxe a barra em direção à parte alta do peito, mantendo o tronco estável e os cotovelos apontando para baixo.",
    "avoid": "Não balance o corpo nem puxe atrás da nuca."
   },
   {
    "name": "Remada curvada com barra",
    "sets": "4",
    "reps": "8–10",
    "rest": "120 s",
    "muscle": "Costas",
    "how": "Incline o tronco com coluna neutra e traga a barra em direção ao abdômen.",
    "avoid": "Evite arredondar a lombar ou usar impulso."
   },
   {
    "name": "Remada unilateral com halter",
    "sets": "3",
    "reps": "10–12",
    "rest": "90 s",
    "muscle": "Costas",
    "how": "Apoie uma mão, mantenha o tronco firme e conduza o cotovelo em direção ao quadril.",
    "avoid": "Não gire o tronco para levantar mais peso."
   },
   {
    "name": "Pullover na polia",
    "sets": "3",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Costas",
    "how": "Com braços levemente flexionados, leve a barra de cima para baixo em arco controlado.",
    "avoid": "Não transforme o movimento em uma extensão de tríceps."
   },
   {
    "name": "Rosca direta barra EZ",
    "sets": "3",
    "reps": "8–12",
    "rest": "90 s",
    "muscle": "Bíceps",
    "how": "Flexione os cotovelos mantendo-os próximos ao tronco.",
    "avoid": "Evite balançar o quadril."
   },
   {
    "name": "Rosca inclinada com halteres",
    "sets": "3",
    "reps": "10–12",
    "rest": "60 s",
    "muscle": "Bíceps",
    "how": "Com os braços atrás do tronco, faça a flexão sem mover os ombros.",
    "avoid": "Use amplitude confortável, sem forçar a articulação."
   },
   {
    "name": "Rosca martelo",
    "sets": "3",
    "reps": "10–12",
    "rest": "60 s",
    "muscle": "Bíceps",
    "how": "Mantenha as palmas voltadas uma para a outra e flexione os cotovelos.",
    "avoid": "Evite embalar os halteres."
   }
  ]
 },
 {
  "id": "terca",
  "day": "Terça-feira",
  "name": "Peito & Ombros",
  "focus": "Peitoral e deltoides",
  "exercises": [
   {
    "name": "Supino inclinado no Smith",
    "sets": "4",
    "reps": "8–10",
    "rest": "120 s",
    "muscle": "Peito",
    "how": "Ajuste o banco em inclinação moderada e desça a barra controladamente até a parte alta do peito.",
    "avoid": "Não exagere na inclinação nem arqueie excessivamente a lombar."
   },
   {
    "name": "Supino reto com halteres",
    "sets": "3",
    "reps": "8–12",
    "rest": "120 s",
    "muscle": "Peito",
    "how": "Desça os halteres ao lado do tórax e empurre mantendo os punhos alinhados.",
    "avoid": "Não deixe os halteres baterem no topo.",
    "photoIndex": 9
   },
   {
    "name": "Crucifixo na polia",
    "sets": "3",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Peito",
    "how": "Una as mãos à frente do peito com cotovelos suavemente flexionados.",
    "avoid": "Não use carga que force os ombros."
   },
   {
    "name": "Desenvolvimento com halteres",
    "sets": "3",
    "reps": "8–10",
    "rest": "120 s",
    "muscle": "Ombros",
    "how": "Empurre os halteres acima da cabeça sem perder o controle do tronco.",
    "avoid": "Não force amplitude dolorosa."
   },
   {
    "name": "Elevação lateral",
    "sets": "4",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Ombros",
    "how": "Eleve os braços lateralmente até próximo da linha dos ombros.",
    "avoid": "Evite impulso e encolher os ombros."
   },
   {
    "name": "Crucifixo inverso na máquina",
    "sets": "3",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Deltoide posterior",
    "how": "Abra os braços controladamente, conduzindo o movimento com os cotovelos.",
    "avoid": "Não projete a cabeça para frente."
   },
   {
    "name": "Crunch na polia",
    "sets": "3",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Abdômen",
    "how": "Ajoelhe-se diante da polia, segure a corda junto à cabeça e flexione o tronco aproximando as costelas da pelve.",
    "avoid": "Não puxe com os braços nem transforme o movimento em uma flexão de quadril.",
    "photoIndex": 35
   },
   {
    "name": "Elevação de pernas suspenso",
    "sets": "3",
    "reps": "8–12",
    "rest": "60 s",
    "muscle": "Abdômen inferior",
    "how": "Suspenso na barra, eleve os joelhos em direção ao peito sem balançar o corpo; evolua para pernas estendidas quando dominar o movimento.",
    "avoid": "Evite embalar o corpo ou arquear a lombar.",
    "photoIndex": 36,
    "type": "bodyweight"
   },
   {
    "name": "Prancha",
    "sets": "3",
    "reps": "30–45 s",
    "rest": "45 s",
    "muscle": "Core",
    "how": "Apoie os antebraços e mantenha cabeça, tronco e quadril alinhados, contraindo abdômen e glúteos.",
    "avoid": "Não deixe o quadril cair nem elevar demais.",
    "photoIndex": 37,
    "type": "timed",
    "duration": 45
   }
  ]
 },
 {
  "id": "quarta",
  "day": "Quarta-feira",
  "name": "Pernas",
  "focus": "Quadríceps, posteriores, glúteos e panturrilhas",
  "exercises": [
   {
    "name": "Leg press",
    "sets": "3",
    "reps": "10–12",
    "rest": "120 s",
    "muscle": "Quadríceps/Glúteos",
    "how": "Desça até uma amplitude que preserve a posição da pelve e empurre pelo pé inteiro.",
    "avoid": "Não trave os joelhos nem deixe a lombar arredondar.",
    "photoIndex": 15
   },
   {
    "name": "Cadeira extensora",
    "sets": "3",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Quadríceps",
    "how": "Estenda os joelhos de forma controlada e pause brevemente no alto.",
    "avoid": "Evite chutar ou soltar o peso.",
    "photoIndex": 16
   },
   {
    "name": "Hack squat",
    "sets": "3",
    "reps": "8–12",
    "rest": "120 s",
    "muscle": "Quadríceps",
    "how": "Desça com controle mantendo costas apoiadas e joelhos acompanhando os pés.",
    "avoid": "Não force profundidade que cause desconforto.",
    "photoIndex": 17
   },
   {
    "name": "Mesa flexora",
    "sets": "3",
    "reps": "10–12",
    "rest": "90 s",
    "muscle": "Posteriores",
    "how": "Flexione os joelhos sem levantar o quadril do apoio.",
    "avoid": "Evite movimentos bruscos.",
    "photoIndex": 18
   },
   {
    "name": "Stiff com barra ou halteres",
    "sets": "3",
    "reps": "8–10",
    "rest": "120 s",
    "muscle": "Posteriores/Glúteos",
    "how": "Leve o quadril para trás com coluna neutra e joelhos levemente flexionados.",
    "avoid": "Não transforme em agachamento nem arredonde a coluna.",
    "photoIndex": 19
   },
   {
    "name": "Hip thrust",
    "sets": "3",
    "reps": "10–12",
    "rest": "90 s",
    "muscle": "Glúteos",
    "how": "Estenda o quadril e faça uma pausa no topo mantendo costelas alinhadas.",
    "avoid": "Não hiperestenda a lombar.",
    "photoIndex": 20
   },
   {
    "name": "Panturrilha em pé",
    "sets": "3",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Panturrilhas",
    "how": "Desça o calcanhar com controle e suba até a contração completa.",
    "avoid": "Evite quicar.",
    "photoIndex": 21
   },
   {
    "name": "Panturrilha sentado",
    "sets": "3",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Sóleo/Panturrilhas",
    "how": "Faça flexão plantar completa com joelhos apoiados.",
    "avoid": "Não encurte o movimento.",
    "photoIndex": 22
   }
  ]
 },
 {
  "id": "quinta",
  "day": "Quinta-feira",
  "name": "Costas — Região Média",
  "focus": "Espessura, romboides e trapézio médio",
  "exercises": [
   {
    "name": "Remada cavalinho com apoio",
    "sets": "4",
    "reps": "8–12",
    "rest": "120 s",
    "muscle": "Costas médias",
    "how": "Puxe em direção ao tronco mantendo o peito apoiado e as escápulas controladas.",
    "avoid": "Não tire o peito do apoio.",
    "photoIndex": 40
   },
   {
    "name": "Remada baixa pegada aberta",
    "sets": "3",
    "reps": "10–12",
    "rest": "90 s",
    "muscle": "Costas médias",
    "how": "Puxe em direção ao abdômen alto, aproximando as escápulas sem elevar os ombros.",
    "avoid": "Não incline o tronco para trás.",
    "photoIndex": 41
   },
   {
    "name": "Remada articulada",
    "sets": "3",
    "reps": "10–12",
    "rest": "90 s",
    "muscle": "Costas médias",
    "how": "Ajuste o assento e conduza os cotovelos para trás com controle.",
    "avoid": "Não encurte a amplitude.",
    "photoIndex": 42
   },
   {
    "name": "Crucifixo inverso",
    "sets": "3",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Deltoide posterior",
    "how": "Abra os braços mantendo o peito apoiado ou o tronco estável.",
    "avoid": "Evite impulso.",
    "photoIndex": 43
   },
   {
    "name": "Face pull",
    "sets": "3",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Deltoide posterior/Trapézio",
    "how": "Puxe a corda em direção ao rosto, separando as mãos no final.",
    "avoid": "Não arqueie a lombar.",
    "photoIndex": 44
   }
  ]
 },
 {
  "id": "sexta",
  "day": "Sexta-feira",
  "name": "Superiores Completo",
  "focus": "Complemento de peito, costas e braços",
  "exercises": [
   {
    "name": "Supino inclinado máquina",
    "sets": "3",
    "reps": "10–12",
    "rest": "90 s",
    "muscle": "Peito",
    "how": "Empurre as alças mantendo escápulas apoiadas e punhos alinhados.",
    "avoid": "Não deixe os ombros avançarem."
   },
   {
    "name": "Crucifixo máquina",
    "sets": "2",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Peito",
    "how": "Aproxime os braços com movimento controlado.",
    "avoid": "Não force alongamento excessivo."
   },
   {
    "name": "Puxada alta",
    "sets": "3",
    "reps": "10–12",
    "rest": "90 s",
    "muscle": "Costas",
    "how": "Puxe à frente até a altura do peito, sem balançar.",
    "avoid": "Não puxe atrás da nuca."
   },
   {
    "name": "Remada baixa",
    "sets": "2",
    "reps": "12",
    "rest": "90 s",
    "muscle": "Costas",
    "how": "Puxe a alça ao abdômen com tronco firme.",
    "avoid": "Evite embalo."
   },
   {
    "name": "Rosca EZ",
    "sets": "2",
    "reps": "10–12",
    "rest": "60 s",
    "muscle": "Bíceps",
    "how": "Flexione os cotovelos sem mover os braços para frente.",
    "avoid": "Evite impulso."
   },
   {
    "name": "Rosca alternada",
    "sets": "2",
    "reps": "10–12",
    "rest": "60 s",
    "muscle": "Bíceps",
    "how": "Alterne os braços com controle e supinação confortável.",
    "avoid": "Não gire o tronco."
   },
   {
    "name": "Tríceps corda",
    "sets": "3",
    "reps": "10–12",
    "rest": "60 s",
    "muscle": "Tríceps",
    "how": "Estenda os cotovelos e separe levemente as pontas da corda no final.",
    "avoid": "Mantenha os cotovelos estáveis."
   },
   {
    "name": "Tríceps acima da cabeça",
    "sets": "2",
    "reps": "12",
    "rest": "60 s",
    "muscle": "Tríceps",
    "how": "Estenda os cotovelos acima da cabeça mantendo o abdômen firme.",
    "avoid": "Não arqueie a lombar."
   }
  ]
 },
 {
  "id": "sabado",
  "day": "Sábado",
  "name": "Core & Recuperação",
  "focus": "Abdômen e atividade leve",
  "exercises": [
   {
    "name": "Abdominal na polia com corda",
    "sets": "3",
    "reps": "12–15",
    "rest": "60 s",
    "muscle": "Abdômen",
    "how": "Flexione o tronco aproximando as costelas da pelve.",
    "avoid": "Não puxe apenas com os braços.",
    "photoIndex": 35
   },
   {
    "name": "Elevação de pernas suspenso",
    "sets": "3",
    "reps": "8–15",
    "rest": "60 s",
    "muscle": "Abdômen",
    "how": "Eleve os joelhos ou pernas sem balançar o corpo.",
    "avoid": "Comece com joelhos flexionados se necessário.",
    "type": "bodyweight",
    "photoIndex": 36
   },
   {
    "name": "Prancha",
    "sets": "3",
    "reps": "30–60 s",
    "rest": "45 s",
    "muscle": "Core",
    "how": "Mantenha corpo alinhado, contraindo abdômen e glúteos.",
    "avoid": "Não deixe o quadril cair.",
    "type": "timed",
    "duration": 60,
    "photoIndex": 37
   },
   {
    "name": "Prancha lateral",
    "sets": "3",
    "reps": "30–45 s",
    "rest": "45 s",
    "muscle": "Core/Oblíquos",
    "how": "Mantenha ombro, quadril e tornozelo alinhados.",
    "avoid": "Reduza o tempo se perder alinhamento.",
    "type": "timed",
    "duration": 45,
    "photoIndex": 38
   },
   {
    "name": "Bike ou caminhada leve",
    "sets": "1",
    "reps": "20–30 min",
    "rest": "—",
    "muscle": "Condicionamento",
    "how": "Mantenha ritmo confortável, que permita conversar.",
    "avoid": "Sábado é opcional; priorize recuperação.",
    "photoIndex": 39
   }
  ]
 }
];

/* ================================================================
   IMAGENS E MÚSCULOS
   ================================================================ */
const EXERCISE_IMAGES = {
  "Puxada alta na polia": "puxada-alta.png",
  "Remada curvada com barra": "exercise-02.webp",
  "Remada unilateral com halter": "exercise-03.webp",
  "Pullover na polia": "exercise-04.webp",
  "Rosca direta barra EZ": "rosca-ez.png",
  "Rosca inclinada com halteres": "exercise-06.webp",
  "Rosca martelo": "exercise-07.webp",
  "Supino inclinado no Smith": "exercise-08.webp",
  "Supino reto com halteres": "exercise-09.webp",
  "Crucifixo na polia": "exercise-10.webp",
  "Desenvolvimento com halteres": "exercise-11.webp",
  "Elevação lateral": "exercise-12.webp",
  "Crucifixo inverso na máquina": "exercise-13.webp",
  "Crunch na polia": "exercise-35.webp",
  "Elevação de pernas suspenso": "exercise-36.webp",
  "Prancha": "exercise-37.webp",
  "Leg press": "exercise-15.webp",
  "Cadeira extensora": "exercise-16.webp",
  "Hack squat": "exercise-17.webp",
  "Mesa flexora": "exercise-18.webp",
  "Stiff com barra ou halteres": "exercise-19.webp",
  "Hip thrust": "exercise-20.webp",
  "Panturrilha em pé": "exercise-21.webp",
  "Panturrilha sentado": "exercise-22.webp",
  "Remada cavalinho com apoio": "exercise-40.webp",
  "Remada baixa pegada aberta": "exercise-41.webp",
  "Remada articulada": "exercise-42.webp",
  "Crucifixo inverso": "exercise-43.webp",
  "Face pull": "exercise-44.webp",
  "Supino inclinado máquina": "supino-inclinado-maquina.png",
  "Crucifixo máquina": "crucifixo-maquina.png",
  "Puxada alta": "puxada-alta.png",
  "Remada baixa": "remada-baixa.png",
  "Rosca EZ": "rosca-ez.png",
  "Rosca alternada": "rosca-alternada.png",
  "Tríceps corda": "triceps-corda.png",
  "Tríceps acima da cabeça": "triceps-acima-da-cabeca.png",
  "Abdominal na polia com corda": "exercise-35.webp",
  "Prancha lateral": "exercise-38.webp",
  "Bike ou caminhada leve": "exercise-39.webp"
};

const MUSCLE_GROUPS = [
  {id:'chest',name:'Peitoral',file:'chest.jpg',terms:['peito','peitoral']},
  {id:'shoulders',name:'Ombros',file:'deltoid-front.jpg',terms:['ombro','deltoide']},
  {id:'biceps',name:'Bíceps',file:'biceps.jpg',terms:['biceps']},
  {id:'triceps',name:'Tríceps',file:'triceps.jpg',terms:['triceps']},
  {id:'abs',name:'Abdômen',file:'abs.jpg',terms:['abdomen','core']},
  {id:'obliques',name:'Oblíquos',file:'obliques.jpg',terms:['obliquo']},
  {id:'traps',name:'Trapézio',file:'trapezius.jpg',terms:['trapezio']},
  {id:'lats',name:'Costas',file:'latissimus.jpg',terms:['costas','dorsal']},
  {id:'glutes',name:'Glúteos',file:'glutes.jpg',terms:['gluteo']},
  {id:'quads',name:'Quadríceps',file:'quadriceps.jpg',terms:['quadriceps']},
  {id:'hams',name:'Posteriores',file:'hamstrings.jpg',terms:['posterior']},
  {id:'calves',name:'Panturrilhas',file:'calves.jpg',terms:['panturrilha','soleo']},
  {id:'cardio',name:'Condicionamento',file:'body-front.jpg',terms:['condicionamento']}
];

const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);

function imageFor(ex){ return './assets/' + (EXERCISE_IMAGES[ex.name] || ('exercise-' + String(ex.photoIndex || 1).padStart(2,'0') + '.webp')); }
function muscleFileFor(ex){
  const m = norm(ex.muscle);
  const g = MUSCLE_GROUPS.find(g => g.terms.some(t => m.includes(t)));
  return './assets/' + (g ? g.file : 'body-front.jpg');
}

/* ================================================================
   ESTADO (mesma chave e formato de antes — nada se perde)
   ================================================================ */
const KEY = 'jd_my_training_v1';
let state;
try { state = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e) { state = null; }
if (!state || typeof state !== 'object') state = {};
function normalizeState(){
  state.logs = state.logs || {};
  state.notes = state.notes || {};
  if (!Array.isArray(state.completedDays)) state.completedDays = [];
  if (!Array.isArray(state.completedDayDates)) state.completedDayDates = [];
  if (!Array.isArray(state.exerciseHistory)) state.exerciseHistory = [];
  if (!Array.isArray(state.weightHistory)) state.weightHistory = [{kg:70, date:'2026-11-16'}];
  if (!Array.isArray(state.progressPhotos)) state.progressPhotos = [];
  if (state.heightCm === undefined) state.heightCm = 168;
}
normalizeState();

function persist(){
  try { localStorage.setItem(KEY, JSON.stringify(state)); window.cloudSchedule && window.cloudSchedule(); return true; }
  catch(e){ alert('Não foi possível salvar. O armazenamento do aparelho pode estar cheio.'); return false; }
}

const pad = n => String(n).padStart(2,'0');
const dateKey = d => d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate());
const todayKey = () => dateKey(new Date());
function weekStart(){ const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() - ((d.getDay()+6)%7)); return d; }

let selected = Math.min((new Date().getDay()+6)%7, 5);
let view = 'home';

/* Prepara o registro do exercício para a sessão de hoje.
   Se havia séries de outro dia, elas vão para o histórico antes de zerar. */
function sessionLog(dayId, i, ex){
  const k = dayId + '_' + i;
  const l = state.logs[k] || {};
  const setCount = Math.max(1, parseInt(ex.sets,10) || 1);
  const today = todayKey();
  if (!Array.isArray(l.sets)) l.sets = Array.from({length:setCount}, (_,n) => ({weight: n===0 ? (l.weight||'') : '', reps: n===0 ? (l.reps||'') : ''}));
  if (l.sessionDate !== today){
    const old = l.sets.filter(Boolean);
    if (old.some(x => x.weight || x.reps)){
      if (l.sessionDate){
        let a = state.exerciseHistory.find(x => x && x.key === k && x.date === l.sessionDate);
        if (!a){ a = {key:k, date:l.sessionDate, exercise:ex.name, sets:[]}; state.exerciseHistory.push(a); }
        a.exercise = ex.name; a.sets = JSON.parse(JSON.stringify(l.sets));
      } else {
        state.legacyExerciseLogs = state.legacyExerciseLogs || {};
        state.legacyExerciseLogs[k] = JSON.parse(JSON.stringify(l.sets));
      }
    }
    l.sets = Array.from({length:setCount}, () => ({weight:'', reps:''}));
    l.weight = ''; l.reps = ''; l.activeSetIndex = 0;
    if (l.sessionDate) l.done = false;
    l.sessionDate = today;
  }
  while (l.sets.length < setCount) l.sets.push({weight:'', reps:''});
  state.logs[k] = l;
  return l;
}

function previousSets(k){
  const today = todayKey();
  const prev = state.exerciseHistory.filter(x => x && x.key === k && x.date && x.date < today).sort((a,b) => b.date.localeCompare(a.date))[0];
  if (prev && Array.isArray(prev.sets)) return {sets: prev.sets, date: prev.date};
  const legacy = state.legacyExerciseLogs && state.legacyExerciseLogs[k];
  return Array.isArray(legacy) ? {sets: legacy, date: null} : null;
}

function metaText(ex){
  if (ex.type === 'timed') return ex.sets + ' sets × ' + ex.reps;
  return ex.sets + ' sets × ' + ex.reps + ' reps';
}

/* ================================================================
   HOME
   ================================================================ */
const DAY_SHORT = ['SEG','TER','QUA','QUI','SEX','SÁB'];
const EN_DAYS = ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
const EN_MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];

function completedThisWeek(){
  const start = dateKey(weekStart());
  return new Set(state.completedDayDates.filter(x => x && x.date >= start).map(x => x.dayId));
}

function renderHome(){
  const day = WORKOUTS[selected];
  const doneWeek = completedThisWeek();
  $('days').innerHTML = WORKOUTS.map((w,i) =>
    `<button type="button" class="day ${i===selected?'active':''} ${doneWeek.has(w.id)?'done':''}" data-i="${i}" aria-pressed="${i===selected}">${DAY_SHORT[i]}${doneWeek.has(w.id)?'<i>✓</i>':''}</button>`).join('');

  const d = new Date(weekStart()); d.setDate(d.getDate() + selected);
  $('heroDate').textContent = EN_DAYS[d.getDay()] + ', ' + EN_MONTHS[d.getMonth()] + ' ' + d.getDate();
  $('dayTitle').textContent = day.name;
  $('dayFocus').textContent = day.focus;
  $('notes').value = state.notes[day.id] || '';
  $('exerciseTotal').textContent = day.exercises.length + ' EXERCISES';

  let doneCount = 0;
  $('exerciseList').innerHTML = day.exercises.map((ex,i) => {
    const l = sessionLog(day.id, i, ex);
    if (l.done) doneCount++;
    return `<button type="button" class="ex-card ${l.done?'is-done':''}" data-i="${i}">
      <span class="ex-img"><img src="${imageFor(ex)}" alt="" loading="lazy"></span>
      <span class="ex-info">
        <span class="ex-num">${pad(i+1)}</span>
        <span class="ex-name">${esc(ex.name)}</span>
        <span class="ex-meta">${esc(metaText(ex))}</span>
      </span>
      <span class="ex-muscle"><img src="${muscleFileFor(ex)}" alt="${esc(ex.muscle)}" loading="lazy"></span>
      <span class="ex-check" data-check="${i}" role="checkbox" aria-checked="${!!l.done}" aria-label="Marcar ${esc(ex.name)} como feito"><svg viewBox="0 0 24 24"><path d="M7 12.5l3.2 3.2L17 9"/></svg></span>
    </button>`;
  }).join('');
  persist();

  const total = day.exercises.length;
  const pct = total ? Math.round(doneCount / total * 100) : 0;
  $('workoutPct').textContent = pct + '%';
  $('workoutBar').style.width = pct + '%';
  $('workoutCount').textContent = doneCount + ' of ' + total + ' exercises completed';
  timer.syncIdle();
}

$('days').addEventListener('click', e => {
  const b = e.target.closest('.day'); if (!b) return;
  selected = +b.dataset.i; timer.reset(); renderHome();
});

$('exerciseList').addEventListener('click', e => {
  const check = e.target.closest('[data-check]');
  const card = e.target.closest('.ex-card');
  if (!card) return;
  const i = +card.dataset.i;
  if (check){
    e.stopPropagation();
    const k = WORKOUTS[selected].id + '_' + i;
    const l = state.logs[k] || {}; l.done = !l.done; state.logs[k] = l;
    persist(); renderHome(); return;
  }
  openSheet(i);
});

$('notes').addEventListener('change', e => { state.notes[WORKOUTS[selected].id] = e.target.value; persist(); });

$('completeDay').addEventListener('click', () => {
  const day = WORKOUTS[selected], date = todayKey();
  if (!state.completedDays.includes(day.id)) state.completedDays.push(day.id);
  if (!state.completedDayDates.some(x => x.date === date && x.dayId === day.id)) state.completedDayDates.push({date, dayId:day.id, day:day.name});
  day.exercises.forEach((ex,i) => { const k = day.id+'_'+i; state.logs[k] = state.logs[k] || {}; state.logs[k].done = true; });
  persist(); renderHome(); toast('Dia concluído. Bom trabalho!');
});

$('resetDay').addEventListener('click', () => {
  if (!confirm('Limpar as marcações e cargas deste dia?')) return;
  const day = WORKOUTS[selected], today = todayKey();
  state.completedDays = state.completedDays.filter(id => id !== day.id);
  state.completedDayDates = state.completedDayDates.filter(x => !(x.dayId === day.id && x.date === today));
  day.exercises.forEach((ex,i) => {
    const k = day.id+'_'+i;
    delete state.logs[k];
    state.exerciseHistory = state.exerciseHistory.filter(x => !(x.key === k && x.date === today));
  });
  timer.reset(); persist(); renderHome();
});

/* ================================================================
   TELA DO EXERCÍCIO
   ================================================================ */
let sheetIndex = null;

function openSheet(i){
  sheetIndex = i;
  timer.focus(i);
  renderSheet();
  $('exerciseSheet').hidden = false;
  document.body.classList.add('sheet-open');
  timer.syncIdle();
  $('exerciseSheet').scrollTop = 0;
}
function closeSheet(){
  $('exerciseSheet').hidden = true;
  document.body.classList.remove('sheet-open');
  sheetIndex = null;
  renderHome();
}

function renderSheet(){
  if (sheetIndex === null) return;
  const day = WORKOUTS[selected], ex = day.exercises[sheetIndex], k = day.id + '_' + sheetIndex;
  const l = sessionLog(day.id, sheetIndex, ex);
  const total = Math.max(1, parseInt(ex.sets,10) || 1);
  const current = Math.min(total, Math.max(0, Number(l.activeSetIndex) || 0));
  const finished = current >= total;
  const prev = previousSets(k);

  $('sheetCount').textContent = 'EXERCISE ' + pad(sheetIndex+1) + ' / ' + pad(day.exercises.length);
  $('sheetPrev').disabled = sheetIndex === 0;
  $('sheetNext').disabled = sheetIndex === day.exercises.length - 1;

  const setsDone = l.sets.slice(0, current).map((s,n) =>
    `<li><span>Série ${n+1}</span><strong>${ex.type==='timed' ? 'feita' : ex.type==='bodyweight' ? 'peso corporal' : esc(s.weight||'—') + ' lb'}</strong></li>`).join('');

  let entry;
  if (finished){
    entry = `<div class="set-finished">✓ Todas as séries concluídas</div>`;
  } else if (ex.type === 'timed'){
    entry = `<div class="set-title">SÉRIE ${current+1} DE ${total}</div>
      <p class="muted">Segure a posição por ${esc(ex.reps)}. O cronômetro conta ${ex.duration||45} segundos.</p>
      <button type="button" class="btn primary full" id="registerSet">▶ Iniciar série cronometrada</button>`;
  } else {
    const input = ex.type === 'bodyweight'
      ? `<p class="muted">Peso corporal · sem carga externa</p>`
      : `<label class="weight-input">CARGA (LB)<input id="setWeight" inputmode="decimal" placeholder="Digite o peso" value="${esc(l.sets[current]?.weight || '')}"></label>`;
    entry = `<div class="set-title">SÉRIE ${current+1} DE ${total}</div>${input}
      <button type="button" class="btn primary full" id="registerSet">${current+1 < total ? 'Registrar série e iniciar descanso' : 'Registrar e finalizar exercício'}</button>`;
  }

  $('sheetBody').innerHTML = `
    <div class="sheet-img"><img src="${imageFor(ex)}" alt="${esc(ex.name)}"></div>
    <div class="sheet-title">
      <span class="ex-num">${pad(sheetIndex+1)}</span>
      <h2 id="sheetName">${esc(ex.name)}</h2>
      <p class="muted">${esc(metaText(ex))} · descanso ${esc(ex.rest)} · ${esc(ex.muscle)}</p>
    </div>
    <section class="card set-card">
      <div class="row-between"><span class="label">REGISTRO DE SÉRIES</span><strong class="gold">${current}/${total}</strong></div>
      <div class="dots">${Array.from({length:total},(_,n)=>`<i class="${n<current?'on':''}"></i>`).join('')}</div>
      ${setsDone ? `<ul class="sets-done">${setsDone}</ul>` : ''}
      ${entry}
      <p class="set-hint" id="setHint"></p>
    </section>
    <section class="card">
      <span class="label">COMO FAZER</span>
      <p><b>Execução:</b> ${esc(ex.how)}</p>
      <p><b>Atenção:</b> ${esc(ex.avoid)}</p>
    </section>
    <section class="card">
      <span class="label">ÚLTIMO TREINO${prev && prev.date ? ' · ' + new Date(prev.date+'T12:00:00').toLocaleDateString('pt-BR') : ''}</span>
      <p class="muted">${prev ? prev.sets.map((x,n) => 'S'+(n+1)+': '+esc(x.weight||'—')+(x.reps?' × '+esc(x.reps):'')).join(' · ') : 'Ainda não há um treino anterior registrado para comparação.'}</p>
    </section>
    <button type="button" class="btn full" id="toggleDone">${l.done ? 'Desmarcar exercício' : 'Marcar exercício como feito'}</button>`;

  const w = $('setWeight');
  if (w) w.addEventListener('input', () => { l.sets[current].weight = w.value.trim(); persist(); });
  const reg = $('registerSet');
  if (reg) reg.addEventListener('click', () => registerSet(k, ex, l, current, total));
  $('toggleDone').addEventListener('click', () => { l.done = !l.done; persist(); renderSheet(); });
}

function recordHistory(k, ex, l){
  const date = todayKey();
  let s = state.exerciseHistory.find(x => x.key === k && x.date === date);
  if (!s){ s = {key:k, date, exercise:ex.name, sets:[]}; state.exerciseHistory.push(s); }
  s.exercise = ex.name;
  s.sets = JSON.parse(JSON.stringify(l.sets));
  l.weight = l.sets.map(x => x.weight).filter(Boolean).join(' / ');
}

function registerSet(k, ex, l, current, total){
  if (ex.type === 'timed'){
    timer.startTimed(sheetIndex, ex, () => advanceSet(k, ex, l, current, total));
    return;
  }
  if (ex.type !== 'bodyweight'){
    const v = ($('setWeight')?.value || '').trim();
    if (!v){ $('setHint').textContent = 'Informe a carga para registrar a série.'; $('setWeight').focus(); return; }
    l.sets[current].weight = v;
  } else {
    l.sets[current].weight = l.sets[current].weight || 'PC';
  }
  advanceSet(k, ex, l, current, total);
  if (current + 1 < total) timer.startRest(sheetIndex, true);
}

function advanceSet(k, ex, l, current, total){
  if (ex.type === 'timed') l.sets[current].reps = (ex.duration || 45) + ' s';
  l.activeSetIndex = Math.min(total, current + 1);
  if (l.activeSetIndex >= total) l.done = true;
  recordHistory(k, ex, l);
  persist();
  if (sheetIndex !== null) renderSheet();
  timer.syncIdle();
  if (l.done) toast('Exercício concluído!');
}

$('sheetClose').addEventListener('click', closeSheet);
$('sheetPrev').addEventListener('click', () => { if (sheetIndex > 0){ sheetIndex--; timer.focus(sheetIndex); renderSheet(); $('exerciseSheet').scrollTop = 0; } });
$('sheetNext').addEventListener('click', () => { if (sheetIndex < WORKOUTS[selected].exercises.length-1){ sheetIndex++; timer.focus(sheetIndex); renderSheet(); $('exerciseSheet').scrollTop = 0; } });

/* ================================================================
   CRONÔMETRO DE DESCANSO
   ================================================================ */
const timer = (() => {
  let idx = null, total = 90, remaining = 90, endAt = 0, interval = null, mode = 'rest', onDone = null, lastBeep = 6, ctx = null;
  const ring = $('timerRing'), card = $('timerCard');
  const fmt = n => pad(Math.floor(n/60)) + ':' + pad(n%60);
  const restOf = ex => Math.max(1, parseInt(ex.rest,10) || 60);

  function audio(){
    try { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; if (!ctx) ctx = new A(); if (ctx.state !== 'running') ctx.resume().catch(()=>{}); return ctx; } catch(e){ return null; }
  }
  function beep(final){
    const c = audio(); if (!c || c.state !== 'running') return;
    try {
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
      o.type = 'sine'; o.frequency.setValueAtTime(final ? 1480 : 920, t);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(final ? .9 : .7, t+.015); g.gain.exponentialRampToValueAtTime(.0001, t+.2);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+.21);
    } catch(e){}
  }
  function currentEx(){
    const day = WORKOUTS[selected];
    if (idx === null || !day.exercises[idx]){
      const first = day.exercises.findIndex((ex,i) => !(state.logs[day.id+'_'+i] || {}).done);
      idx = first < 0 ? 0 : first;
    }
    return day.exercises[idx];
  }
  function draw(){
    const ex = currentEx(), day = WORKOUTS[selected];
    const l = state.logs[day.id+'_'+idx] || {};
    const sets = Math.max(1, parseInt(ex.sets,10) || 1);
    const busy = !!interval || (endAt && remaining > 0);
    const setNo = Math.min(sets, Math.max(1, (Number(l.activeSetIndex) || 0) + (mode === 'rest' && busy ? 0 : 1)));
    $('timerLabel').textContent = mode === 'timed' ? 'EXECUTION TIMER' : 'REST TIMER';
    $('timerSub').textContent = (remaining === 0 && !interval && endAt) ? 'Hora da próxima série!' : 'Set ' + setNo + ' of ' + sets;
    $('timerTime').textContent = fmt(remaining);
    ring.style.setProperty('--p', (total ? (1 - remaining/total) * 100 : 0) + '%');
    card.classList.toggle('running', !!interval);
    card.classList.toggle('finished', remaining === 0 && !!endAt && !interval);
    $('timerToggle').setAttribute('aria-label', interval ? 'Pausar' : 'Iniciar');
    /* Só aparece dentro de um exercício, ou enquanto um descanso está em andamento/pausado */
    const resting = !!interval || (!!endAt && remaining > 0);
    document.body.classList.toggle('timer-visible', view === 'home' && (sheetIndex !== null || resting));
  }
  function stop(){ if (interval){ clearInterval(interval); interval = null; } }
  function tick(){
    remaining = Math.max(0, Math.ceil((endAt - Date.now())/1000));
    if (remaining > 0 && remaining <= 5 && remaining !== lastBeep){ lastBeep = remaining; beep(remaining === 1); }
    if (!remaining){
      stop(); beep(true);
      try { navigator.vibrate && navigator.vibrate([140,90,140,90,140]); } catch(e){}
      const cb = onDone; onDone = null; mode = 'rest';
      if (cb) cb();
    }
    draw();
  }
  function run(){ audio(); stop(); endAt = Date.now() + remaining*1000; lastBeep = 6; interval = setInterval(tick, 200); draw(); }

  return {
    focus(i){ if (interval) return; idx = i; mode = 'rest'; total = remaining = restOf(currentEx()); endAt = 0; draw(); },
    syncIdle(){ if (interval || endAt) { draw(); return; } if (sheetIndex === null) idx = null; const ex = currentEx(); total = remaining = restOf(ex); draw(); },
    startRest(i){ idx = i; mode = 'rest'; onDone = null; total = remaining = restOf(currentEx()); run(); },
    startTimed(i, ex, cb){ idx = i; mode = 'timed'; onDone = cb; total = remaining = Math.max(1, ex.duration || 45); run(); },
    toggle(){
      if (interval){ remaining = Math.max(0, Math.ceil((endAt - Date.now())/1000)); stop(); draw(); return; }
      if (remaining <= 0){ total = remaining = restOf(currentEx()); mode = 'rest'; }
      run();
    },
    reset(){ stop(); onDone = null; mode = 'rest'; endAt = 0; idx = null; const ex = currentEx(); total = remaining = restOf(ex); draw(); },
    get index(){ return idx; }
  };
})();
$('timerToggle').addEventListener('click', () => timer.toggle());
$('timerReset').addEventListener('click', () => { const i = timer.index; timer.reset(); if (i !== null) timer.focus(i); });

/* ================================================================
   MY PROGRESS
   ================================================================ */
function renderProgress(){
  const hist = [...state.weightHistory].sort((a,b) => b.date.localeCompare(a.date));
  const latest = hist[0] || {kg:70, date:'2026-11-16'};
  $('currentWeight').textContent = Number(latest.kg).toLocaleString('pt-BR', {maximumFractionDigits:1});
  $('currentWeightLb').textContent = (Number(latest.kg) * 2.2046226218).toFixed(1) + ' lb';
  $('weightDate').textContent = new Date(latest.date + 'T12:00:00').toLocaleDateString('pt-BR');
  $('currentHeight').textContent = state.heightCm ? (Number(state.heightCm)/100).toFixed(2) + ' m' : '';
  $('weightInput').value = latest.kg;
  $('heightInput').value = state.heightCm || '';
  $('weightDateInput').value = todayKey();
  $('weightHistory').innerHTML = hist.map(x => `<div class="list-row"><span>${new Date(x.date+'T12:00:00').toLocaleDateString('pt-BR')}</span><strong>${esc(x.kg)} kg <small>${(x.kg*2.2046226218).toFixed(1)} lb</small></strong></div>`).join('');
  $('photoHistory').innerHTML = state.progressPhotos.map((p,i) => ({p,i})).reverse().map(({p,i}) =>
    `<figure><img src="${p.data}" alt="Foto ${esc(p.position)}"><figcaption>${esc(p.position)} · ${new Date(p.date+'T12:00:00').toLocaleDateString('pt-BR')}</figcaption><button type="button" data-del-photo="${i}" aria-label="Apagar foto">×</button></figure>`).join('');
  renderMuscles();
}

let muscleSel = 'lats';
function muscleStats(g){
  let sets = 0; const items = [];
  WORKOUTS.forEach(day => day.exercises.forEach(ex => {
    const m = norm(ex.muscle);
    if (g.terms.some(t => m.includes(t))){ sets += parseInt(ex.sets,10) || 0; items.push(ex.name + ' (' + day.day.split('-')[0] + ')'); }
  }));
  return {sets, items};
}
function renderMuscles(){
  $('muscleChips').innerHTML = MUSCLE_GROUPS.map(g => `<button type="button" class="${g.id===muscleSel?'active':''}" data-muscle="${g.id}">${g.name}<small>${muscleStats(g).sets} séries</small></button>`).join('');
  const g = MUSCLE_GROUPS.find(x => x.id === muscleSel), s = muscleStats(g);
  $('muscleDetail').innerHTML = `<img src="./assets/${g.file}" alt="${g.name}"><div><h4>${g.name}</h4><p class="gold">${s.sets} séries por semana · ${s.items.length} exercícios</p><p class="muted">${s.items.length ? s.items.map(esc).join(' · ') : 'Nenhum exercício para este grupo no plano atual.'}</p></div>`;
}
$('muscleChips').addEventListener('click', e => { const b = e.target.closest('[data-muscle]'); if (b){ muscleSel = b.dataset.muscle; renderMuscles(); } });

$('saveWeight').addEventListener('click', () => {
  const kg = Number($('weightInput').value), date = $('weightDateInput').value;
  if (!kg || kg <= 0 || !date){ alert('Informe um peso válido e a data.'); return; }
  state.weightHistory = state.weightHistory.filter(x => x.date !== date);
  state.weightHistory.push({kg, date}); persist(); renderProgress(); toast('Peso salvo');
});
$('saveHeight').addEventListener('click', () => {
  const cm = Number($('heightInput').value);
  if (!cm || cm < 80 || cm > 250){ alert('Informe uma altura válida entre 80 e 250 cm.'); return; }
  state.heightCm = cm; persist(); renderProgress(); toast('Altura salva');
});
document.querySelectorAll('[data-photo]').forEach(input => input.addEventListener('change', async () => {
  const file = input.files[0]; if (!file) return;
  const data = await shrinkImage(file);
  state.progressPhotos.push({position: input.dataset.photo, date: todayKey(), data});
  if (!persist()) state.progressPhotos.pop();
  input.value = ''; renderProgress();
}));
$('photoHistory').addEventListener('click', e => {
  const b = e.target.closest('[data-del-photo]'); if (!b) return;
  if (!confirm('Apagar esta foto?')) return;
  state.progressPhotos.splice(+b.dataset.delPhoto, 1); persist(); renderProgress();
});
/* Reduz a foto para não lotar o armazenamento do Safari */
function shrinkImage(file){
  return new Promise(resolve => {
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 900, s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width*s); c.height = Math.round(img.height*s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', .82));
      };
      img.onerror = () => resolve(r.result);
      img.src = r.result;
    };
    r.readAsDataURL(file);
  });
}

/* ================================================================
   HISTORY
   ================================================================ */
function renderHistory(){
  const host = $('historyDashboard');
  const sessions = state.exerciseHistory.filter(x => x && x.date);
  const completedDates = [...new Set(state.completedDayDates.map(x => x.date).filter(Boolean))];
  const totalSets = sessions.reduce((n,x) => n + (x.sets||[]).filter(s => s && (s.weight || s.reps)).length, 0);
  const grouped = {};
  sessions.forEach(x => (grouped[x.date] = grouped[x.date] || []).push(x));
  const dates = Object.keys(grouped).sort((a,b) => b.localeCompare(a));
  const names = ['DOM','SEG','TER','QUA','QUI','SEX','SÁB'];
  const ws = weekStart();
  const week = Array.from({length:7}, (_,i) => { const d = new Date(ws); d.setDate(d.getDate()+i); const k = dateKey(d); return {label:names[d.getDay()], done: completedDates.includes(k), today: k === todayKey()}; });
  const fmt = d => new Date(d+'T12:00:00').toLocaleDateString('pt-BR', {day:'2-digit', month:'short', year:'numeric'});
  const records = {};
  sessions.forEach(x => {
    const v = (x.sets||[]).map(s => Number(String(s.weight||'').replace(',','.'))).filter(n => Number.isFinite(n) && n > 0);
    if (!v.length) return; const best = Math.max(...v);
    if (!records[x.exercise] || best > records[x.exercise].best) records[x.exercise] = {best, date:x.date};
  });
  const top = Object.entries(records).sort((a,b) => b[1].best - a[1].best).slice(0,5);

  host.innerHTML = `
    <section class="stats">
      <div class="card"><strong>${completedDates.length}</strong><span>TREINOS<br>CONCLUÍDOS</span></div>
      <div class="card"><strong>${sessions.length}</strong><span>EXERCÍCIOS<br>REGISTRADOS</span></div>
      <div class="card"><strong>${totalSets}</strong><span>SÉRIES<br>SALVAS</span></div>
    </section>
    <section class="card">
      <div class="row-between"><span class="label">ESTA SEMANA</span><strong class="gold">${week.filter(x=>x.done).length}/6</strong></div>
      <div class="week">${week.map(x => `<div class="${x.done?'done':''} ${x.today?'today':''}"><i>${x.done?'✓':''}</i><span>${x.label}</span></div>`).join('')}</div>
    </section>
    <section class="card">
      <span class="label">ÚLTIMOS TREINOS</span>
      ${dates.length ? dates.slice(0,10).map(date => `<div class="session"><div class="session-date"><b>${fmt(date)}</b><small>${grouped[date].length} ${grouped[date].length===1?'exercício':'exercícios'}</small></div>${grouped[date].map(x => `<details><summary><span>${esc(x.exercise)}</span><small>${(()=>{const n=(x.sets||[]).filter(s=>s&&(s.weight||s.reps)).length;return n+(n===1?' série':' séries')})()}</small></summary><div class="set-lines">${(x.sets||[]).map((s,i) => (s && (s.weight||s.reps)) ? `<div><span>Série ${i+1}</span><strong>${esc(s.weight||'—')}${s.weight && s.weight!=='PC' && !String(s.weight).includes('lb') ? ' lb' : ''}</strong>${s.reps?`<strong>${esc(s.reps)}</strong>`:''}</div>` : '').join('') || '<p class="muted">Sem cargas salvas.</p>'}</div></details>`).join('')}</div>`).join('') : '<p class="muted empty">Quando você registrar as séries durante o treino, cada sessão aparece aqui.</p>'}
    </section>
    <section class="card">
      <span class="label">MELHORES CARGAS</span>
      ${top.length ? top.map(([n,r]) => `<div class="list-row"><span>${esc(n)}<small>${fmt(r.date)}</small></span><strong>${r.best.toLocaleString('pt-BR')} <small>LB</small></strong></div>`).join('') : '<p class="muted empty">As melhores cargas aparecem aqui conforme você registra os pesos.</p>'}
    </section>`;
}

$('exportBtn').addEventListener('click', () => {
  const a = document.createElement('a'), u = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], {type:'application/json'}));
  a.href = u; a.download = 'my-training-backup-' + todayKey() + '.json'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
});
$('importBtn').addEventListener('click', () => $('importFile').click());
$('importFile').addEventListener('change', async e => {
  try {
    const data = JSON.parse(await e.target.files[0].text());
    if (!data || typeof data !== 'object' || !data.logs) throw 0;
    if (!confirm('Substituir os dados deste aparelho pelo backup?')) return;
    state = data; normalizeState(); persist(); renderAll(); toast('Backup importado');
  } catch(err){ alert('Não foi possível ler esse backup.'); }
  e.target.value = '';
});

/* ================================================================
   BACKUP NA NUVEM (repositório privado no GitHub)
   A chave fica só neste aparelho, separada dos dados do treino.
   ================================================================ */
const cloud = (() => {
  const CFG_KEY = 'jd_my_training_cloud';
  const FILE = 'backup.json';
  let cfg; try { cfg = JSON.parse(localStorage.getItem(CFG_KEY) || '{}'); } catch(e){ cfg = {}; }
  let sha = null, timer = null, busy = false, again = false, lastSent = null;
  const saveCfg = () => { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch(e){} };
  const on = () => !!(cfg.repo && cfg.token && cfg.ready);
  const api = (path, opts = {}) => fetch('https://api.github.com/repos/' + cfg.repo + '/contents/' + path, {
    ...opts, cache: 'no-store',
    headers: {'Authorization': 'Bearer ' + cfg.token, 'Accept': opts.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(opts.body ? {'Content-Type':'application/json'} : {})}
  });
  const b64 = str => { const bytes = new TextEncoder().encode(str); let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(bin); };
  const fmtTime = t => t ? new Date(t).toLocaleString('pt-BR', {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'}) : '—';

  function status(msg, kind){
    const el = $('cloudStatus'); if (!el) return;
    el.textContent = msg; el.dataset.kind = kind || '';
  }
  function drawCard(){
    const connected = on();
    $('cloudSetup').hidden = connected;
    $('cloudConnected').hidden = !connected;
    $('cloudRepoName').textContent = cfg.repo || '';
    if (connected) status(cfg.lastSync ? 'Último backup: ' + fmtTime(cfg.lastSync) : 'Conectado. O primeiro backup sai já já.', 'ok');
    else status(cfg.repo ? 'Desconectado' : 'Ainda não configurado', '');
    $('cloudRepo').value = cfg.repo || 'byjohndantas/my-training-dados';
  }

  async function fetchRemote(){
    const meta = await api(FILE);
    if (meta.status === 404) return null;
    if (meta.status === 401 || meta.status === 403) throw new Error('auth');
    if (!meta.ok) throw new Error('http ' + meta.status);
    const info = await meta.json(); sha = info.sha;
    const raw = await api(FILE, {raw: true});
    if (!raw.ok) throw new Error('http ' + raw.status);
    return {data: JSON.parse(await raw.text()), sha: info.sha};
  }

  async function upload(){
    if (!on()) return;
    if (busy){ again = true; return; }
    const body = JSON.stringify(state);
    if (body === lastSent) return;
    busy = true; status('Salvando na nuvem…', 'busy');
    try {
      for (let attempt = 0; attempt < 2; attempt++){
        if (!sha){ const m = await api(FILE); if (m.ok) sha = (await m.json()).sha; else if (m.status === 401 || m.status === 403) throw new Error('auth'); }
        const now = new Date();
        const r = await api(FILE, {method:'PUT', body: JSON.stringify({message: 'Backup ' + now.toLocaleString('pt-BR'), content: b64(JSON.stringify(state, null, 1)), ...(sha ? {sha} : {})})});
        if (r.ok){ sha = (await r.json()).content.sha; lastSent = body; cfg.lastSync = Date.now(); saveCfg(); status('Último backup: ' + fmtTime(cfg.lastSync), 'ok'); break; }
        if (r.status === 401 || r.status === 403) throw new Error('auth');
        if ((r.status === 409 || r.status === 422) && attempt === 0){ sha = null; continue; }
        throw new Error('http ' + r.status);
      }
    } catch(e){
      status(e.message === 'auth' ? 'A chave do GitHub não funcionou. Confira a configuração.' : (navigator.onLine === false ? 'Sem internet. O backup sai quando a conexão voltar.' : 'Não foi possível salvar agora. Vou tentar de novo.'), 'err');
      clearTimeout(timer); timer = setTimeout(upload, 60000);
    }
    busy = false;
    if (again){ again = false; schedule(); }
  }
  function schedule(){ if (!on()) return; clearTimeout(timer); timer = setTimeout(upload, 3000); }

  async function connect(){
    const repo = $('cloudRepo').value.trim().replace(/^https?:\/\/github\.com\//,'').replace(/\.git$/,'').replace(/\/$/,'');
    const token = $('cloudToken').value.trim();
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)){ status('Escreva o repositório assim: usuario/nome-do-repositorio', 'err'); return; }
    if (!token){ status('Cole a chave de acesso do GitHub.', 'err'); return; }
    cfg = {repo, token, ready:false}; sha = null; lastSent = null;
    status('Conectando…', 'busy');
    try {
      const check = await fetch('https://api.github.com/repos/' + repo, {headers:{'Authorization':'Bearer ' + token, 'Accept':'application/vnd.github+json'}});
      if (check.status === 401) throw new Error('auth');
      if (check.status === 404) throw new Error('notfound');
      if (!check.ok) throw new Error('http ' + check.status);
      const info = await check.json();
      if (!info.private && !confirm('Atenção: esse repositório é PÚBLICO, qualquer pessoa veria seus dados. Continuar mesmo assim?')){ cfg = {}; status('Use um repositório privado.', 'err'); return; }
      const remote = await fetchRemote();
      if (remote && remote.data && remote.data.logs && confirm('Encontrei um backup na nuvem. Quer trazer esses dados para este iPhone?\n\nOK = usar o backup da nuvem\nCancelar = manter os dados deste iPhone')){
        state = remote.data; normalizeState(); localStorage.setItem(KEY, JSON.stringify(state)); lastSent = JSON.stringify(state);
      }
      cfg.ready = true; saveCfg(); $('cloudToken').value = '';
      drawCard(); renderAll(); upload();
      toast('Backup na nuvem ativado');
    } catch(e){
      cfg = {}; saveCfg();
      status(e.message === 'auth' ? 'Chave inválida. Gere uma nova no GitHub e cole de novo.' : e.message === 'notfound' ? 'Repositório não encontrado, ou a chave não tem acesso a ele.' : 'Não consegui conectar. Confira a internet e tente de novo.', 'err');
    }
  }

  async function restore(){
    if (!on()) return;
    status('Buscando backup…', 'busy');
    try {
      const remote = await fetchRemote();
      if (!remote){ status('Ainda não há backup na nuvem.', 'err'); return; }
      if (!confirm('Substituir os dados deste iPhone pelo backup da nuvem?')){ drawCard(); return; }
      state = remote.data; normalizeState(); localStorage.setItem(KEY, JSON.stringify(state)); lastSent = JSON.stringify(state);
      renderAll(); drawCard(); toast('Dados restaurados da nuvem');
    } catch(e){ status(e.message === 'auth' ? 'A chave do GitHub não funcionou.' : 'Não consegui buscar o backup agora.', 'err'); }
  }

  function disconnect(){
    if (!confirm('Desligar o backup automático neste iPhone? Os backups que já estão no GitHub continuam lá.')) return;
    cfg = {repo: cfg.repo}; saveCfg(); drawCard();
  }

  $('cloudConnect').addEventListener('click', connect);
  $('cloudNow').addEventListener('click', () => { lastSent = null; upload(); });
  $('cloudRestore').addEventListener('click', restore);
  $('cloudOff').addEventListener('click', disconnect);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer){ clearTimeout(timer); upload(); } });
  window.addEventListener('online', () => schedule());
  window.cloudSchedule = schedule;
  drawCard();
  if (on()) schedule();
  return {drawCard, get on(){ return on(); }};
})();

/* ================================================================
   NAVEGAÇÃO
   ================================================================ */
function go(v){
  view = v;
  document.body.dataset.view = v;
  ['home','progress','history'].forEach(x => $('view-'+x).hidden = x !== v);
  document.querySelectorAll('.tabbar [data-go]').forEach(b => b.classList.toggle('active', b.dataset.go === v));
  if (v === 'progress') renderProgress();
  if (v === 'history'){ renderHistory(); cloud.drawCard(); }
  if (v === 'home') renderHome();
  timer.syncIdle();
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { if (!$('exerciseSheet').hidden) closeSheet(); go(b.dataset.go); }));

function renderAll(){ renderHome(); if (view === 'progress') renderProgress(); if (view === 'history') renderHistory(); }

let toastTimer;
function toast(msg){
  let t = $('toast'); if (!t){ t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ================================================================
   MY RADIO
   ================================================================ */
(() => {
  const stations = [
    {name:'K-POP Workout', url:'https://stream.revma.ihrhls.com/zc9003/hls.m3u8'},
    {name:'Cardio Mix', url:'https://stream.revma.ihrhls.com/zc7250/hls.m3u8'},
    {name:'Lost 80s', url:'https://stream.revma.ihrhls.com/zc7934/hls.m3u8'},
    {name:'iHeart80s', url:'https://stream.revma.ihrhls.com/zc5060/hls.m3u8'},
    {name:'Hip Hop Workout', url:'https://stream.revma.ihrhls.com/zc7785/hls.m3u8'},
    {name:'iHeart2000s', url:'https://stream.revma.ihrhls.com/zc6850/hls.m3u8'}
  ];
  const audioEl = $('radioAudio'), menu = $('radioMenu'), card = $('radioCard');
  let current = 0, hls = null, loaded = false;
  const draw = () => {
    $('radioName').textContent = stations[current].name;
    card.classList.toggle('playing', !audioEl.paused);
    $('radioPlay').setAttribute('aria-label', audioEl.paused ? 'Tocar rádio' : 'Pausar rádio');
    [...$('radioStations').children].forEach((b,i) => b.classList.toggle('active', i === current));
  };
  const loadHls = () => new Promise((res, rej) => {
    if (window.Hls) return res();
    const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s);
  });
  async function load(i){
    current = (i + stations.length) % stations.length;
    if (hls){ hls.destroy(); hls = null; }
    audioEl.pause();
    const url = stations[current].url;
    if (audioEl.canPlayType('application/vnd.apple.mpegurl')) audioEl.src = url;
    else {
      try { await loadHls(); if (window.Hls && window.Hls.isSupported()){ hls = new window.Hls(); hls.loadSource(url); hls.attachMedia(audioEl); } else audioEl.src = url; }
      catch(e){ audioEl.src = url; }
    }
    loaded = true; draw();
  }
  async function play(){
    try { if (!loaded) await load(current); await audioEl.play(); }
    catch(e){ $('radioName').textContent = 'Toque para tentar de novo'; }
    draw();
  }
  stations.forEach((s,i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s.name; b.addEventListener('click', async () => { menu.hidden = true; const was = !audioEl.paused; await load(i); if (was) play(); }); $('radioStations').appendChild(b); });
  $('radioPlay').addEventListener('click', () => audioEl.paused ? play() : (audioEl.pause(), draw()));
  $('radioPrev').addEventListener('click', async () => { const was = !audioEl.paused; await load(current-1); if (was) play(); });
  $('radioNext').addEventListener('click', async () => { const was = !audioEl.paused; await load(current+1); if (was) play(); });
  const toggleMenu = e => { e.stopPropagation(); menu.hidden = !menu.hidden; };
  $('radioMenuBtn').addEventListener('click', toggleMenu);
  $('radioStation').addEventListener('click', toggleMenu);
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) menu.hidden = true; });
  $('radioVolume').addEventListener('input', e => audioEl.volume = Number(e.target.value));
  audioEl.volume = .75;
  audioEl.addEventListener('play', draw); audioEl.addEventListener('pause', draw);
  audioEl.addEventListener('error', () => { if (loaded) $('radioName').textContent = 'Estação indisponível'; });
  draw();
})();

/* ================================================================
   iPhone: evita zoom acidental com dois dedos
   ================================================================ */
(() => {
  const stop = e => { if (e.cancelable) e.preventDefault(); };
  document.addEventListener('gesturestart', stop, {passive:false});
  document.addEventListener('gesturechange', stop, {passive:false});
  document.addEventListener('touchmove', e => { if (e.touches && e.touches.length > 1) stop(e); }, {passive:false});
})();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(() => {});

/* Tela de boas-vindas: um toque em qualquer lugar abre o treino */
(() => {
  const s = $('splash'); if (!s) return;
  const hide = () => { s.classList.add('hide'); setTimeout(() => s.remove(), 800); };
  s.addEventListener('click', hide);
  s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') hide(); });
})();

go('home');
