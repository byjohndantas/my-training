/* ================================================================
   MY TRAINING — app (o mesmo código para todos os apps)
   Os dados de cada pessoa (nome, foto, treinos, idioma) vêm do config.js
   ================================================================ */
const APP = window.APP_CONFIG || {};
const LANG = APP.lang || 'pt';
const LOCALE = LANG === 'en' ? 'en-US' : 'pt-BR';
const ASSETS = APP.assets || './assets/';
const WORKOUTS = APP.workouts || [];
const EXERCISE_IMAGES = APP.images || {};
const EN = {
 'Não foi possível salvar. O armazenamento do aparelho pode estar cheio.':'Could not save. The device storage may be full.',
 'Dia concluído. Bom trabalho!':'Day completed. Great work!',
 'Limpar as marcações e cargas deste dia?':'Clear this day’s check marks and weights?',
 'Série {n}':'Set {n}','feita':'done','peso corporal':'bodyweight',
 '✓ Todas as séries concluídas':'✓ All sets completed',
 'SÉRIE {a} DE {b}':'SET {a} OF {b}',
 'Segure a posição por {r}. O cronômetro conta {d} segundos.':'Hold the position for {r}. The timer counts {d} seconds.',
 '▶ Iniciar série cronometrada':'▶ Start timed set',
 'Peso corporal · sem carga externa':'Bodyweight · no external load',
 'CARGA (LB)':'WEIGHT (LB)','Digite o peso':'Enter weight',
 'Registrar série e iniciar descanso':'Log set and start rest','Registrar e finalizar exercício':'Log and finish exercise',
 'REGISTRO DE SÉRIES':'SET LOG','COMO FAZER':'HOW TO DO IT','Execução:':'Execution:','Atenção:':'Watch out:',
 'ÚLTIMO TREINO':'LAST WORKOUT','Ainda não há um treino anterior registrado para comparação.':'No previous workout logged yet for comparison.',
 'Desmarcar exercício':'Unmark exercise','Marcar exercício como feito':'Mark exercise as done',
 'descanso':'rest',
 'Informe a carga para registrar a série.':'Enter the weight to log this set.',
 'Exercício concluído!':'Exercise completed!','Hora da próxima série!':'Time for the next set!',
 'Pausar':'Pause','Iniciar':'Start','Foto':'Photo','Apagar foto':'Delete photo',
 'séries':'sets','{s} séries por semana · {n} exercícios':'{s} sets per week · {n} exercises',
 'Nenhum exercício para este grupo no plano atual.':'No exercises for this group in the current plan.',
 'Informe um peso válido e a data.':'Enter a valid weight and date.','Peso salvo':'Weight saved',
 'Informe uma altura válida entre 80 e 250 cm.':'Enter a valid height between 80 and 250 cm.','Altura salva':'Height saved',
 'Apagar esta foto?':'Delete this photo?',
 'TREINOS<br>CONCLUÍDOS':'WORKOUTS<br>COMPLETED','EXERCÍCIOS<br>REGISTRADOS':'EXERCISES<br>LOGGED','SÉRIES<br>SALVAS':'SETS<br>SAVED',
 'ESTA SEMANA':'THIS WEEK','ÚLTIMOS TREINOS':'RECENT WORKOUTS','exercício':'exercise','exercícios':'exercises','série':'set',
 'Sem cargas salvas.':'No weights saved.',
 'Quando você registrar as séries durante o treino, cada sessão aparece aqui.':'When you log sets during your workout, each session shows up here.',
 'MELHORES CARGAS':'BEST LIFTS','As melhores cargas aparecem aqui conforme você registra os pesos.':'Your best lifts show up here as you log weights.',
 'Substituir os dados deste aparelho pelo backup?':'Replace this device’s data with the backup?','Backup importado':'Backup imported',
 'Não foi possível ler esse backup.':'Could not read this backup.',
 'Último backup: ':'Last backup: ','Conectado. O primeiro backup sai já já.':'Connected. The first backup is on its way.',
 'Desconectado':'Disconnected','Ainda não configurado':'Not set up yet','Salvando na nuvem…':'Saving to the cloud…',
 'A chave do GitHub não funcionou. Confira a configuração.':'The GitHub key didn’t work. Check the setup.',
 'Sem internet. O backup sai quando a conexão voltar.':'No internet. The backup will run when you’re back online.',
 'Não foi possível salvar agora. Vou tentar de novo.':'Couldn’t save right now. Will try again.',
 'Escreva o repositório assim: usuario/nome-do-repositorio':'Write the repository like this: user/repository-name',
 'Cole a chave de acesso do GitHub.':'Paste the GitHub access key.','Conectando…':'Connecting…',
 'Atenção: esse repositório é PÚBLICO, qualquer pessoa veria seus dados. Continuar mesmo assim?':'Warning: this repository is PUBLIC, anyone could see your data. Continue anyway?',
 'Use um repositório privado.':'Use a private repository.',
 'Encontrei um backup na nuvem. Quer trazer esses dados para este iPhone?\n\nOK = usar o backup da nuvem\nCancelar = manter os dados deste iPhone':'Found a backup in the cloud. Bring that data to this iPhone?\n\nOK = use the cloud backup\nCancel = keep this iPhone’s data',
 'Backup na nuvem ativado':'Cloud backup turned on',
 'Chave inválida. Gere uma nova no GitHub e cole de novo.':'Invalid key. Create a new one on GitHub and paste it again.',
 'Repositório não encontrado, ou a chave não tem acesso a ele.':'Repository not found, or the key has no access to it.',
 'Não consegui conectar. Confira a internet e tente de novo.':'Couldn’t connect. Check your internet and try again.',
 'Buscando backup…':'Fetching backup…','Ainda não há backup na nuvem.':'There’s no cloud backup yet.',
 'Substituir os dados deste iPhone pelo backup da nuvem?':'Replace this iPhone’s data with the cloud backup?',
 'Dados restaurados da nuvem':'Data restored from the cloud','A chave do GitHub não funcionou.':'The GitHub key didn’t work.',
 'Não consegui buscar o backup agora.':'Couldn’t fetch the backup right now.',
 'Desligar o backup automático neste iPhone? Os backups que já estão no GitHub continuam lá.':'Turn off automatic backup on this iPhone? Backups already on GitHub stay there.',
 'Tocar rádio':'Play radio','Pausar rádio':'Pause radio','Toque para tentar de novo':'Tap to try again','Estação indisponível':'Station unavailable',
 'Marcar {x} como feito':'Mark {x} as done','Peitoral':'Chest','Ombros':'Shoulders','Bíceps':'Biceps','Tríceps':'Triceps','Abdômen':'Abs','Oblíquos':'Obliques',
 'Trapézio':'Traps','Costas':'Back','Glúteos':'Glutes','Quadríceps':'Quads','Posteriores':'Hamstrings','Panturrilhas':'Calves','Condicionamento':'Conditioning',
 'Nenhum peso registrado ainda':'No weight logged yet','Qual peso você usou?':'What weight did you use?',"Faça {r} no seu ritmo. Quando terminar, deslize para concluir.":"Do {r} at your own pace. When you finish, slide to complete.","Ao soltar, o exercício é concluído":"When you let go, the exercise is complete","TREINO DE OUTRO DIA":"WORKOUT FROM ANOTHER DAY","Este treino era de {d}. Quer registrar nesse dia no calendário?":"This was the workout for {d}. Log it on that day in the calendar?","Registrar em {d}":"Log on {d}","Deixar hoje":"Keep today","Mudar a data deste treino":"Change this workout’s date","MUDAR A DATA":"CHANGE DATE","Em qual dia este treino deveria contar?":"Which day should this workout count for?","Treino movido para {d}":"Workout moved to {d}","LADO {a} DE {b}":"SIDE {a} OF {b}","TROQUE DE LADO":"SWITCH SIDES","EXECUTANDO":"WORKING"," por lado":" per side","Segure {d} segundos de cada lado. Depois do primeiro lado, você tem 12 segundos para trocar.":"Hold {d} seconds on each side. After the first side, you get 12 seconds to switch.","Série {a} de {b}":"Set {a} of {b}","DESLIZE PARA INICIAR":"SLIDE TO START","Deslize para iniciar a série":"Slide to start the set","Ao soltar, o cronômetro da série começa":"When you let go, the set timer starts","ÚLTIMA VEZ":"LAST TIME","PRIMEIRA VEZ":"FIRST TIME","= igual":"= same","Gire para escolher o peso":"Spin to pick the weight","Última vez {w} lb":"Last time {w} lb","digitar peso":"type weight","Deslize para concluir a série":"Slide to finish the set","Deslize para finalizar o exercício":"Slide to finish the exercise","DESLIZE PARA CONCLUIR":"SLIDE TO FINISH","DESLIZE PARA FINALIZAR":"SLIDE TO COMPLETE","Ao soltar, a série é salva e o descanso começa":"Let go to save the set and start resting","Ao soltar, a última série é salva":"Let go to save the last set","ATUALIZAR PESO E MEDIDAS":"UPDATE WEIGHT & MEASURES","Atualizar peso e medidas":"Update weight and measures","desde {m}":"since {m}","IMC":"BMI","TREINOS/MÊS":"WORKOUTS/MO","SEQUÊNCIA":"STREAK","Série {a} de {b} · bora!":"Set {a} of {b} \u00b7 let\u2019s go!","HORA DE EVOLUIR":"TIME TO LEVEL UP","Atualize o seu treino":"Update your workout","Você está no mesmo treino desde {d}. Volte ao Claude para montar o próximo, com base nas suas cargas.":"You’ve been on the same workout since {d}. Go back to Claude to build the next one from your weights.","Abrir o Claude":"Open Claude","Lembrar em 7 dias":"Remind me in 7 days","Já atualizei o treino":"I already updated it","Combinado, lembro em 7 dias":"Got it, reminding you in 7 days","Boa! Próximo lembrete em 30 dias":"Nice! Next reminder in 30 days","EXERCÍCIO {a} DE {b}":"EXERCISE {a} OF {b}","PRÓXIMO":"NEXT","Ir para o próximo":"Go to next","Ficar aqui":"Stay here","1 série":"1 set","{n} séries":"{n} sets","{s} séries × {r} reps":"{s} sets × {r} reps","descanso {n} s":"rest {n} s",'última vez':'last time','Na última vez você fez {w} lb nesta série':'Last time you did {w} lb on this set',"ÚLTIMO EXERCÍCIO CONCLUÍDO":"LAST EXERCISE DONE","Você finalizou o seu treino?":"Did you finish your workout?","Vamos marcar {d} como concluído.":"We’ll mark {d} as done.","Sim, finalizar treino":"Yes, finish workout","Ainda não":"Not yet","CONSTÂNCIA":"CONSISTENCY","1 dia":"1 day","{n} dias":"{n} days","Mês anterior":"Previous month","Próximo mês":"Next month","Esqueceu de marcar um treino? Toque no dia.":"Forgot to log a workout? Tap the day.","DIA TREINADO":"TRAINED","Séries registradas neste dia.":"Sets logged on this day.","Desmarcar este dia":"Unmark this day","MARCAR TREINO":"LOG WORKOUT","Qual treino você fez neste dia?":"Which workout did you do that day?","Cancelar":"Cancel","Dia desmarcado":"Day unmarked","Treino marcado":"Workout logged",'chegando em breve':'coming soon',"1 ano":"1 year","1 ano de treino":"1 year of training","1 ano de treino completo":"1 full year of training","{n} anos":"{n} years","{n} anos de treino":"{n} years of training","{n} anos de treino completos":"{n} full years of training","30 dias de treino · {s}":"30 training days · {s}","5 recordes em {m}":"5 records in {m}","Aniversário":"Birthday","Aniversário de treino":"Training anniversary","Ano Novo":"New Year","Bata 5 recordes pessoais em {m}.":"Beat 5 personal records in {m}.","Cada novo recorde neste exercício sobe um nível.":"Every new record on this exercise moves you up a level.","Complete {n} de treino desde o seu primeiro registro.":"Complete {n} of training since your first log.","Datas especiais":"Special dates","Dia Mundial da Saúde":"World Health Day","Dia da Educação Física":"Physical Education Day","Dia do Coração":"World Heart Day","Dia monstro 2×":"Monster day 2×","Dia monstro 3×":"Monster day 3×","Dia monstro 4×":"Monster day 4×","Estações":"Seasons","Faça o seu primeiro treino de {m}.":"Do your first {m} workout.","Inverno":"Winter","Primavera":"Spring","Verão":"Summer","Outono":"Fall","Levante mais peso em um dia do que em qualquer dia anterior.":"Lift more in one day than on any day before.","Levante no mesmo dia {n}× o peso da sua média diária.":"Lift {n}× your daily average in a single day.","Levante {n} lb em {m} (peso × repetições).":"Lift {n} lb in {m} (weight × reps).","Maior volume em um dia":"Biggest day ever","Mês perfeito":"Perfect month","Natal":"Christmas","Nova melhor sequência":"New best streak","Nível {n}":"Level {n}","Passe a sua maior sequência de dias (a partir de 7 dias).":"Beat your longest streak (from 7 days up).","Primeira vez":"First time","Primeiro treino de {m}":"First {m} workout","Recorde de volume":"Volume record","Recordes por exercício":"Records by exercise","Superou a melhor sequência":"Beat the best streak","Superou a melhor sequência {n} vezes":"Beat the best streak {n} times","Todos os dias de {m} treinados":"Trained every day of {m}","Treine 30 dias nesta estação ({s} {y}).":"Train 30 days this season ({s} {y}).","Treine em 1º de setembro, Dia do Profissional de Educação Física.":"Train on September 1, Physical Education Day.","Treine em 29 de setembro, Dia Mundial do Coração.":"Train on September 29, World Heart Day.","Treine em 7 de abril, Dia Mundial da Saúde.":"Train on April 7, World Health Day.","Treine no dia de Natal.":"Train on Christmas Day.","Treine no dia do seu aniversário.":"Train on your birthday.","Treine no primeiro dia do ano.":"Train on the first day of the year.","Treine todos os dias de segunda a sábado de {m}.":"Train every Monday to Saturday of {m}.","Treinou em {d}":"Trained on {d}","{e}: {n} recordes batidos":"{e}: {n} records beaten","{n} lb levantadas em {m}":"{n} lb lifted in {m}","{n} recordes de volume em um dia":"{n} single-day volume records","{n}× a média diária em um só dia":"{n}× the daily average in one day","{x} milhões de":"{x} million","ANIVERSÁRIO":"BIRTHDAY","DATA DE NASCIMENTO":"DATE OF BIRTH","Salvar aniversário":"Save birthday","Aniversário salvo":"Birthday saved","Para a medalha do seu aniversário.":"For your birthday award.",'QUADRO DE MEDALHAS':'AWARDS','Última conquista':'Latest award','Próxima medalha':'Next award','{a} de {b} medalhas':'{a} of {b} awards',"ARRASTE PARA GIRAR · TOQUE PARA VIRAR":"DRAG TO SPIN · TAP TO FLIP","{n} dias seguidos de treino":"{n} days of training in a row","Primeiro treino concluído":"First workout completed","{n} treinos concluídos":"{n} workouts completed","Primeiro recorde pessoal":"First personal record","{n} recordes pessoais batidos":"{n} personal records beaten","16 dias de treino em {m}":"16 training days in {m}","{n} treinos de {m}":"{n} {m} workouts","Todos os meses de {y} treinados":"Trained every month of {y}","{n} semanas de treino completas":"{n} full training weeks","1 semana de treino completa":"1 full week of training","Treinou antes das 7h da manhã":"Trained before 7 a.m.","Treinou depois das 21h":"Trained after 9 p.m.","Voltou a treinar depois de 2 semanas":"Back to training after 2 weeks","Primeira foto de evolução":"First progress photo","Pernas":"Legs","Costas":"Back","Peito":"Chest","Sequência de dias":"Streaks","{n} dias seguidos":"{n}-day streak","Treine {n} dias seguidos. O domingo é descanso e não quebra a sequência.":"Train {n} days in a row. Sunday is a rest day and doesn’t break the streak.","Total de treinos":"Total workouts","Primeiro treino":"First workout","{n} treinos":"{n} workouts","Registre o seu primeiro treino.":"Log your first workout.","Complete {n} treinos.":"Complete {n} workouts.","Peso levantado":"Weight lifted","{n} lb levantadas":"{n} lb lifted","1 milhão de":"1 million","Some {n} lb levantadas (peso × repetições).":"Lift a total of {n} lb (weight × reps).","Recordes pessoais":"Personal records","Primeiro recorde":"First record","{n} recordes":"{n} records","Supere a sua melhor carga em um exercício.":"Beat your best weight on an exercise.","Faça isso {n} vezes.":"Do it {n} times.","Treine 16 dias em {m}.":"Train 16 days in {m}.","Desafio do mês":"Monthly challenge","Dias de treino":"Training days","Faça {n} treinos de {m}.":"Do {n} {m} workouts.","Especiais":"Specials","Semana perfeita":"Perfect week","Treine os 6 dias de uma semana, de segunda a sábado.":"Train all 6 days of a week, Monday to Saturday.","Ano completo":"Full year","Treine pelo menos 8 dias em todos os meses de {y}.":"Train at least 8 days in every month of {y}.","Treino cedo":"Early bird","Registre uma série antes das 7h da manhã.":"Log a set before 7 a.m.","Coruja":"Night owl","Registre uma série depois das 21h.":"Log a set after 9 p.m.","De volta!":"Welcome back!","Volte a treinar depois de 2 semanas parado.":"Get back to training after 2 weeks off.","Primeira foto":"First photo","Salve a sua primeira foto de evolução.":"Save your first progress photo.","Fechar":"Close","NOVA CONQUISTA":"NEW AWARD","CONQUISTADA":"EARNED","AINDA NÃO CONQUISTADA":"NOT EARNED YET","Conquistada em {d}":"Earned on {d}","Progresso: {a} de {b}":"Progress: {a} of {b}","INCRÍVEL!":"AWESOME!","ARRASTE PARA GIRAR":"DRAG TO SPIN","de":"of","Treinando desde {d}":"Training since {d}","SOBRE MIM":"ABOUT ME","TREINOS":"WORKOUTS","DIAS SEGUIDOS":"DAY STREAK","MEDALHAS":"AWARDS","encerrado":"ended",'Deltoide posterior':'Rear delts','TREINO DE HOJE':'TODAY’S WORKOUT','Hoje é dia de':'Today is','COMEÇAR TREINO':'START WORKOUT','Descanso':'Rest','Minimizar':'Minimize','Menos 15 segundos':'15 seconds less','Mais 15 segundos':'15 seconds more','Pular descanso':'Skip rest','Série {a} de {b} concluída':'Set {a} of {b} done','PRÓXIMA SÉRIE!':'NEXT SET!','DESCANSANDO':'RESTING','PAUSADO':'PAUSED','Continuar':'Resume','Registrar e iniciar descanso':'Log and start rest','Descansar sem registrar':'Rest without logging',
 'BACKUP NA NUVEM':'CLOUD BACKUP','Seus treinos são salvos automaticamente. Guarde este código: ele traz tudo de volta se você trocar de celular.':'Your workouts are saved automatically. Keep this code: it brings everything back if you switch phones.',
 'Trocou de celular? Restaurar com um código':'New phone? Restore with a code','CÓDIGO DE RECUPERAÇÃO':'RECOVERY CODE','Restaurar':'Restore',
 'Digite o código de recuperação completo.':'Enter the full recovery code.','Código não encontrado. Confira e tente de novo.':'Code not found. Check it and try again.',
 'Substituir os dados deste iPhone pelo backup desse código?':'Replace this iPhone’s data with the backup for this code?','Preparando o primeiro backup…':'Getting the first backup ready…'
};
const tr = (s, vars) => { let out = (LANG === 'en' && EN[s] !== undefined) ? EN[s] : s; if (vars) out = out.replace(/\{(\w+)\}/g, (_, k) => vars[k]); return out; };

/* ================================================================
   IMAGENS E MÚSCULOS
   ================================================================ */

const MUSCLE_GROUPS = [
  {id:'chest',name:'Peitoral',file:'chest.jpg',terms:['peito','peitoral','chest']},
  {id:'reardelts',name:'Deltoide posterior',file:'deltoid-rear.jpg',terms:['deltoide posterior','rear delt']},
  {id:'shoulders',name:'Ombros',file:'deltoid-front.jpg',terms:['ombro','deltoide','shoulder','delt']},
  {id:'biceps',name:'Bíceps',file:'biceps.jpg',terms:['biceps']},
  {id:'triceps',name:'Tríceps',file:'triceps.jpg',terms:['triceps']},
  {id:'abs',name:'Abdômen',file:'abs.jpg',terms:['abdomen','core','abs']},
  {id:'obliques',name:'Oblíquos',file:'obliques.jpg',terms:['obliquo','oblique']},
  {id:'traps',name:'Trapézio',file:'trapezius.jpg',terms:['trapezio','trap']},
  {id:'lats',name:'Costas',file:'latissimus.jpg',terms:['costas','dorsal','back']},
  {id:'glutes',name:'Glúteos',file:'glutes.jpg',terms:['gluteo','glute']},
  {id:'quads',name:'Quadríceps',file:'quadriceps.jpg',terms:['quadriceps','quad']},
  {id:'hams',name:'Posteriores',file:'hamstrings.jpg',terms:['posterior','hamstring']},
  {id:'calves',name:'Panturrilhas',file:'calves.jpg',terms:['panturrilha','soleo','calves','calf']},
  {id:'cardio',name:'Condicionamento',file:'body-front.jpg',terms:['condicionamento','conditioning']}
];

const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);

/* foto presa ao código fixo do exercício (assets/exercicios/<id>.webp): nunca embaralha */
function imageFor(ex){ if (ex.id) return ASSETS + 'exercicios/' + ex.id + '.webp'; return ASSETS + (EXERCISE_IMAGES[ex.name] || ('exercise-' + String(ex.photoIndex || 1).padStart(2,'0') + '.webp')); }
function muscleFileFor(ex){
  const m = norm(ex.muscle);
  const g = MUSCLE_GROUPS.find(g => g.terms.some(t => m.includes(t)));
  return ASSETS + (g ? g.file : 'body-front.jpg');
}

/* ================================================================
   ESTADO (mesma chave e formato de antes — nada se perde)
   ================================================================ */
const KEY = APP.storageKey || 'jd_my_training_v1';
let state;
try { state = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e) { state = null; }
if (!state || typeof state !== 'object') state = {};
function normalizeState(){
  state.logs = state.logs || {};
  state.notes = state.notes || {};
  if (!Array.isArray(state.completedDays)) state.completedDays = [];
  if (!Array.isArray(state.completedDayDates)) state.completedDayDates = [];
  if (!Array.isArray(state.exerciseHistory)) state.exerciseHistory = [];
  if (!Array.isArray(state.weightHistory)) state.weightHistory = APP.defaultWeight ? [APP.defaultWeight] : [];
  state.weightHistory = state.weightHistory.filter(Boolean).map(x => (x.kg == null && x.lb != null) ? {kg: Number(x.lb)/2.2046226218, date: x.date} : x);
  if (!Array.isArray(state.progressPhotos)) state.progressPhotos = [];
  if (state.heightCm === undefined) state.heightCm = APP.defaultHeight ?? null;
  /* nomes do histórico seguem o plano atual (ex.: quando o idioma do app muda) */
  state.exerciseHistory.forEach(x => {
    if (!x || !x.key) return;
    const [dayId, n] = String(x.key).split('_'), w = WORKOUTS.find(d => d.id === dayId), ex = w && w.exercises[Number(n)];
    if (ex) x.exercise = ex.name;
  });
}
normalizeState();

function persist(){
  try { localStorage.setItem(KEY, JSON.stringify(state)); window.cloudSchedule && window.cloudSchedule(); return true; }
  catch(e){ alert(tr('Não foi possível salvar. O armazenamento do aparelho pode estar cheio.')); return false; }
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
  if (ex.type === 'timed') return ex.sets + ' sets × ' + ex.reps + (ex.perSide ? tr(' por lado') : '');
  if (ex.type === 'cardio') return ex.reps; // cardio: só o tempo (ex.: 20–30 min)
  return ex.sets + ' sets × ' + ex.reps + ' reps';
}

/* ================================================================
   HOME
   ================================================================ */
const DAY_SHORT = LANG === 'en' ? ['MON','TUE','WED','THU','FRI','SAT'] : ['SEG','TER','QUA','QUI','SEX','SÁB'];
const EN_DAYS = ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
const EN_MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];

function completedThisWeek(){
  const start = dateKey(weekStart());
  return new Set(state.completedDayDates.filter(x => x && x.date >= start).map(x => x.dayId));
}

/* Lembrete mensal de atualizar o treino: 30 dias depois que o plano começou (ou foi trocado),
   aparece um cartão no início pedindo para voltar ao Claude e montar o próximo treino. */
const PLAN_DAYS = 30;
function planSignature(){
  const t = JSON.stringify(WORKOUTS.map(d => [d.id, d.exercises.map(e => [e.name, e.sets, e.reps])]));
  let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0;
  return String(h);
}
function planCheck(){
  const sig = planSignature();
  // treino novo (mudou a lista de exercícios): a contagem recomeça sozinha
  if (state.planSig !== sig){ state.planSig = sig; state.planSince = todayKey(); state.planSnooze = ''; persist(); }
}
function planDue(){
  if (!state.planSince) return false;
  const days = Math.round((new Date(todayKey() + 'T12:00:00') - new Date(state.planSince + 'T12:00:00')) / 864e5);
  return days >= PLAN_DAYS && !(state.planSnooze && state.planSnooze > todayKey());
}
function renderPlanReminder(){
  let box = $('planReminder');
  // só aparece nos apps que ligam o lembrete em config.js (hoje, só o do John Dantas)
  if (!(window.APP_CONFIG || {}).planReminder || !planDue()){ if (box) box.remove(); return; }
  if (!box){ box = document.createElement('section'); box.id = 'planReminder'; box.className = 'card plan-card'; document.querySelector('#view-home .hero').after(box); }
  const since = new Date(state.planSince + 'T12:00:00').toLocaleDateString(LOCALE, {day: 'numeric', month: 'long'});
  box.innerHTML = `<div class="plan-top"><span class="plan-ico" aria-hidden="true">↻</span><div>
      <span class="label gold">${tr('HORA DE EVOLUIR')}</span>
      <h3>${tr('Atualize o seu treino')}</h3>
      <p class="muted">${tr('Você está no mesmo treino desde {d}. Volte ao Claude para montar o próximo, com base nas suas cargas.', {d: since})}</p></div></div>
    <div class="plan-actions">
      <a class="btn primary" href="https://claude.ai/new" target="_blank" rel="noopener">${tr('Abrir o Claude')}</a>
      <button type="button" class="btn" data-plan="snooze">${tr('Lembrar em 7 dias')}</button>
    </div>
    <button type="button" class="link-btn" data-plan="done">${tr('Já atualizei o treino')}</button>`;
  box.onclick = e => {
    const b = e.target.closest('[data-plan]'); if (!b) return;
    if (b.dataset.plan === 'snooze'){ const d = new Date(); d.setDate(d.getDate() + 7); state.planSnooze = dateKey(d); }
    else { state.planSince = todayKey(); state.planSnooze = ''; }
    persist(); renderPlanReminder(); toast(b.dataset.plan === 'snooze' ? tr('Combinado, lembro em 7 dias') : tr('Boa! Próximo lembrete em 30 dias'));
  };
}

function renderHome(){
  planCheck(); renderPlanReminder();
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
      <span class="ex-check" data-check="${i}" role="checkbox" aria-checked="${!!l.done}" aria-label="${tr('Marcar {x} como feito',{x:esc(ex.name)})}"><svg viewBox="0 0 24 24"><path d="M7 12.5l3.2 3.2L17 9"/></svg></span>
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
    persist(); renderHome(); if (l.done) setTimeout(maybeAskFinish, 300); return;
  }
  openSheet(i);
});

$('notes').addEventListener('change', e => { state.notes[WORKOUTS[selected].id] = e.target.value; persist(); });

$('completeDay').addEventListener('click', () => completeDay());
/* Muda a data de um treino (todas as séries e a marcação do dia). Com dayId, só daquele treino. */
function moveWorkoutDate(k, nk, dayId){
  const mine = key => !dayId || String(key || '').startsWith(dayId + '_');
  state.exerciseHistory.forEach(x => { if (x && x.date === k && mine(x.key)) x.date = nk; });
  state.completedDayDates.forEach(x => { if (x && x.date === k && (!dayId || x.dayId === dayId)) x.date = nk; });
  const seen = new Set(); state.completedDayDates = state.completedDayDates.filter(x => { const id = x && (x.date + '|' + x.dayId); if (seen.has(id)) return false; seen.add(id); return true; });
  Object.entries(state.logs || {}).forEach(([key, l]) => { if (l && l.sessionDate === k && mine(key)) l.sessionDate = nk; });
  persist();
}
/* Treino de outro dia feito hoje (ex.: o de sábado no domingo): oferece registrar no dia dele, se esse dia ficou sem treino */
function askPlannedDay(day){
  const idx = WORKOUTS.indexOf(day), today = todayKey(), now = new Date(today + 'T12:00:00');
  const back = ((now.getDay() + 6) % 7 - idx + 7) % 7;
  if (idx < 0 || back < 1 || back > 6) return;
  const d = new Date(now); d.setDate(d.getDate() - back);
  const nk = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  if (trainedDates().set.has(nk) || $('dayAsk')) return;
  const label = d.toLocaleDateString(LOCALE, {weekday: 'long', day: 'numeric', month: 'long'});
  const box = document.createElement('div'); box.id = 'dayAsk'; box.className = 'ask-overlay';
  box.innerHTML = `<div class="ask-card" role="dialog" aria-modal="true">
    <span class="label gold">${tr('TREINO DE OUTRO DIA')}</span>
    <h3>${esc(day.name)}</h3>
    <p class="muted">${tr('Este treino era de {d}. Quer registrar nesse dia no calendário?', {d: esc(label)})}</p>
    <button type="button" class="btn primary full" id="dayYes">${tr('Registrar em {d}', {d: esc(label)})}</button>
    <button type="button" class="link-btn" id="dayNo">${tr('Deixar hoje')}</button></div>`;
  document.body.appendChild(box);
  $('dayYes').onclick = () => { box.remove(); moveWorkoutDate(today, nk, day.id); renderHistory(); renderHome(); toast(tr('Treino movido para {d}', {d: label})); medals.check(); };
  $('dayNo').onclick = () => box.remove();
}
function completeDay(){
  const day = WORKOUTS[selected], date = todayKey();
  if (!state.completedDays.includes(day.id)) state.completedDays.push(day.id);
  if (!state.completedDayDates.some(x => x.date === date && x.dayId === day.id)) state.completedDayDates.push({date, dayId:day.id, day:day.name});
  day.exercises.forEach((ex,i) => { const k = day.id+'_'+i; state.logs[k] = state.logs[k] || {}; state.logs[k].done = true; });
  persist(); renderHome(); toast(tr('Dia concluído. Bom trabalho!'));
  medals.check();
  setTimeout(() => askPlannedDay(day), 600);
}

/* Terminou um exercício (não o último): cartão de concluído com o próximo exercício */
function askNext(i){
  const day = WORKOUTS[selected], n = day.exercises.length;
  const isDone = j => (state.logs[day.id + '_' + j] || {}).done;
  if (i === null || day.exercises.every((ex, j) => isDone(j))) return maybeAskFinish();
  if ($('nextAsk') || $('finishAsk')) return;
  let j = (i + 1) % n; while (isDone(j)) j = (j + 1) % n;
  const ex = day.exercises[i], nx = day.exercises[j], l = state.logs[day.id + '_' + i] || {};
  if (!ex || !nx) return; // trocou de dia/exercício no meio: não mostra o cartão
  const ws = (l.sets || []).map(x => parseFloat(x && x.weight)).filter(x => x > 0);
  const summary = [tr((l.sets || []).length === 1 ? '1 série' : '{n} séries', {n: (l.sets || []).length}), ws.length ? Math.max(...ws) + ' lb' : ''].filter(Boolean).join(' · ');
  const box = document.createElement('div'); box.id = 'nextAsk'; box.className = 'ask-overlay';
  box.innerHTML = `<div class="ask-card finish-card" role="dialog" aria-modal="true" aria-labelledby="nxTitle">
    <div class="finish-check" aria-hidden="true">✓</div>
    <span class="label gold">${tr('EXERCÍCIO {a} DE {b}', {a: pad(i + 1), b: pad(n)})}</span>
    <h3 id="nxTitle">${tr('Exercício concluído!')}</h3>
    <p class="muted">${esc(ex.name)}${summary ? ' · ' + summary : ''}</p>
    <div class="next-peek"><img src="${imageFor(nx)}" alt=""><div><small>${tr('PRÓXIMO')}</small><b>${esc(nx.name)}</b>
      <span>${esc(metaText(nx))}${nx.rest ? ' · ' + tr('descanso') + ' ' + esc(nx.rest) : ''}</span></div></div>
    <button type="button" class="btn primary full" id="nxGo">${tr('Ir para o próximo')} →</button>
    <button type="button" class="link-btn" id="nxStay">${tr('Ficar aqui')}</button>
  </div>`;
  document.body.appendChild(box);
  const close = () => { box.remove(); medals.check(); };
  $('nxGo').onclick = () => { box.remove(); openSheet(j); medals.check(); };
  $('nxStay').onclick = close;
  box.addEventListener('click', e => { if (e.target === box) close(); });
}

/* Terminou o último exercício: pergunta se o treino acabou, para marcar o dia como concluído */
function maybeAskFinish(){
  const day = WORKOUTS[selected], date = todayKey();
  if (state.completedDayDates.some(x => x.date === date && x.dayId === day.id)) return;
  if (!day.exercises.every((ex, i) => (state.logs[day.id + '_' + i] || {}).done)) return;
  if ($('finishAsk')) return;
  const box = document.createElement('div'); box.id = 'finishAsk'; box.className = 'ask-overlay';
  box.innerHTML = `<div class="ask-card finish-card" role="dialog" aria-modal="true" aria-labelledby="finTitle">
    <div class="finish-check" aria-hidden="true">✓</div>
    <span class="label gold">${tr('ÚLTIMO EXERCÍCIO CONCLUÍDO')}</span>
    <h3 id="finTitle">${tr('Você finalizou o seu treino?')}</h3>
    <p class="muted">${tr('Vamos marcar {d} como concluído.', {d: esc(day.name)})}</p>
    <button type="button" class="btn primary full" id="finYes">${tr('Sim, finalizar treino')}</button>
    <button type="button" class="link-btn" id="finNo">${tr('Ainda não')}</button>
  </div>`;
  document.body.appendChild(box);
  const close = () => { box.remove(); medals.check(); };
  $('finYes').onclick = () => { box.remove(); if (sheetIndex !== null) closeSheet(); completeDay(); };
  $('finNo').onclick = close;
  box.addEventListener('click', e => { if (e.target === box) close(); });
}

$('resetDay').addEventListener('click', () => {
  if (!confirm(tr('Limpar as marcações e cargas deste dia?'))) return;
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
  document.body.classList.remove('sheet-open', 'typing-weight');
  sheetIndex = null;
  renderHome();
}

function renderSheet(){
  document.body.classList.remove('typing-weight');
  if (sheetIndex === null) return;
  const day = WORKOUTS[selected], ex = day.exercises[sheetIndex], k = day.id + '_' + sheetIndex;
  const l = sessionLog(day.id, sheetIndex, ex);
  const total = Math.max(1, parseInt(ex.sets,10) || 1);
  const current = Math.min(total, Math.max(0, Number(l.activeSetIndex) || 0));
  const finished = current >= total;
  const prev = previousSets(k);
  // peso usado na mesma série no treino anterior (aparece apagado dentro do campo)
  const lastW = (() => {
    if (!prev) return '';
    const v = x => x && x.weight && x.weight !== 'PC' ? String(x.weight).replace(/\s*lb$/i, '') : '';
    return v(prev.sets[current]) || [...prev.sets].reverse().map(v).find(Boolean) || '';
  })();

  $('sheetCount').textContent = 'EXERCISE ' + pad(sheetIndex+1) + ' / ' + pad(day.exercises.length);
  $('sheetPrev').disabled = sheetIndex === 0;
  $('sheetNext').disabled = sheetIndex === day.exercises.length - 1;

  const setsDone = l.sets.slice(0, current).map((s,n) =>
    `<li><span>${tr('Série {n}',{n:n+1})}</span><strong>${ex.type==='timed' || ex.type==='cardio' ? tr('feita') : ex.type==='bodyweight' ? tr('peso corporal') : esc(s.weight||'—') + ' lb'}</strong></li>`).join('');

  let entry;
  if (finished){
    entry = `<div class="set-finished">${tr('✓ Todas as séries concluídas')}</div>`;
  } else if (ex.type === 'cardio'){
    // 13/12: cardio não pede peso nem tem descanso; desliza quando terminar
    entry = `<p class="muted">${tr('Faça {r} no seu ritmo. Quando terminar, deslize para concluir.',{r:esc(ex.reps)})}</p>
      <div class="slide" id="wSlide" role="button" tabindex="0" aria-label="${tr('Deslize para finalizar o exercício')}"><span class="slide-fill"></span><span class="slide-txt">${tr('DESLIZE PARA FINALIZAR')}</span><span class="knob">→</span></div>
           <p class="wheel-tip">${tr('Ao soltar, o exercício é concluído')}</p>`;
  } else if (ex.type === 'timed'){
    entry = `<div class="set-title">${tr('SÉRIE {a} DE {b}',{a:current+1,b:total})}</div>
      <p class="muted">${ex.perSide ? tr('Segure {d} segundos de cada lado. Depois do primeiro lado, você tem 12 segundos para trocar.',{d:ex.duration||45}) : tr('Segure a posição por {r}. O cronômetro conta {d} segundos.',{r:esc(ex.reps),d:ex.duration||45})}</p>
      <div class="slide" id="wSlide" role="button" tabindex="0" aria-label="${tr('Deslize para iniciar a série')}"><span class="slide-fill"></span><span class="slide-txt">${tr('DESLIZE PARA INICIAR')}</span><span class="knob">→</span></div>
           <p class="wheel-tip">${tr('Ao soltar, o cronômetro da série começa')}</p>`;
  } else {
    const input = ex.type === 'bodyweight'
      ? `<p class="muted">${tr('Peso corporal · sem carga externa')}</p>`
      : `<label class="weight-input">${tr('CARGA (LB)')}<span class="wi-box wi-card"><span class="wi-num"><input id="setWeight" inputmode="decimal" placeholder="${esc(lastW || '0')}" value="${esc(l.sets[current]?.weight || '')}"><em>lb</em></span>
          <span class="wi-side">${lastW ? `<small>${tr('ÚLTIMA VEZ')} · ${esc(lastW)} lb</small><b class="wi-delta" id="wDelta"></b>` : `<small>${tr('PRIMEIRA VEZ')}</small>`}</span></span></label>`;
    const last = current + 1 >= total;
    entry = `<div class="set-title">${tr('SÉRIE {a} DE {b}',{a:current+1,b:total})}</div>${input}
      ${`<div class="slide" id="wSlide" role="button" tabindex="0" aria-label="${!last ? tr('Deslize para concluir a série') : tr('Deslize para finalizar o exercício')}"><span class="slide-fill"></span><span class="slide-txt">${!last ? tr('DESLIZE PARA CONCLUIR') : tr('DESLIZE PARA FINALIZAR')}</span><span class="knob">→</span></div>
           <p class="wheel-tip">${!last ? tr('Ao soltar, a série é salva e o descanso começa') : tr('Ao soltar, a última série é salva')}</p>`}`;
  }

  $('sheetBody').innerHTML = `
    <div class="sheet-img"><img src="${imageFor(ex)}" alt="${esc(ex.name)}"></div>
    <div class="sheet-title">
      <span class="ex-num">${pad(sheetIndex+1)}</span>
      <h2 id="sheetName">${esc(ex.name)}</h2>
      <p class="muted">${esc(metaText(ex))} · ${tr('descanso')} ${esc(ex.rest)} · ${esc(ex.muscle)}</p>
    </div>
    <section class="card set-card">
      <div class="row-between"><span class="label">${tr('REGISTRO DE SÉRIES')}</span><strong class="gold">${current}/${total}</strong></div>
      <div class="dots">${Array.from({length:total},(_,n)=>`<i class="${n<current?'on':''}"></i>`).join('')}</div>
      ${setsDone ? `<ul class="sets-done">${setsDone}</ul>` : ''}
      ${entry}
      <p class="set-hint" id="setHint"></p>
    </section>
    <section class="card">
      <span class="label">${tr('COMO FAZER')}</span>
      <p><b>${tr('Execução:')}</b> ${esc(ex.how)}</p>
      <p><b>${tr('Atenção:')}</b> ${esc(ex.avoid)}</p>
    </section>
    <section class="card">
      <span class="label">${tr('ÚLTIMO TREINO')}${prev && prev.date ? ' · ' + new Date(prev.date+'T12:00:00').toLocaleDateString(LOCALE) : ''}</span>
      <p class="muted">${prev ? prev.sets.map((x,n) => 'S'+(n+1)+': '+esc(x.weight||'—')+(x.reps?' × '+esc(x.reps):'')).join(' · ') : tr('Ainda não há um treino anterior registrado para comparação.')}</p>
    </section>
    <button type="button" class="btn full" id="toggleDone">${l.done ? tr('Desmarcar exercício') : tr('Marcar exercício como feito')}</button>`;

  const w = $('setWeight');
  if (w){
    // selo de progresso: compara com o peso da última vez enquanto digita
    const delta = () => {
      const d = $('wDelta'); if (!d) return;
      const a = parseFloat(String(w.value).replace(',', '.')), b = parseFloat(lastW);
      if (!(a > 0) || !(b > 0)){ d.className = 'wi-delta'; d.textContent = ''; return; }
      const x = Math.round((a - b) * 10) / 10, n = Math.abs(x).toLocaleString(LOCALE);
      d.className = 'wi-delta ' + (x > 0 ? 'up' : x < 0 ? 'down' : 'same');
      d.textContent = x > 0 ? `▲ +${n} lb` : x < 0 ? `▼ −${n} lb` : tr('= igual');
    };
    const fit = () => { w.style.width = (Math.max(2, (w.value || w.placeholder).length) + 0.4) + 'ch'; }; // "lb" fica colado no número
    w.addEventListener('input', () => { l.sets[current].weight = w.value.trim(); persist(); $('setHint').textContent = ''; delta(); fit(); });
    delta(); fit();
    // ao tocar no peso, o teclado sobe: rola a tela para a barra de deslizar ficar logo acima dele (11/12)
    const keepSlide = () => {
      const sl = $('wSlide'); if (!sl || document.activeElement !== w) return;
      const vv = window.visualViewport, bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
      const tip = sl.nextElementSibling, want = (tip && tip.classList.contains('wheel-tip') ? tip : sl).getBoundingClientRect().bottom + 14;
      if (want <= bottom) return;
      let sc = sl.parentElement; while (sc && sc !== document.body && !(sc.scrollHeight > sc.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
      const by = Math.min(want - bottom, sl.getBoundingClientRect().top - (vv ? vv.offsetTop : 0) - 90); // o peso continua visível
      if (by > 0) (sc && sc !== document.body ? sc : window).scrollBy({ top: by, behavior: 'smooth' });
    };
    // enquanto digita, as barras de baixo (timer, rádio e menu) somem para não cobrir a barra de deslizar
    w.addEventListener('focus', () => { document.body.classList.add('typing-weight'); [120, 380, 700].forEach(t => setTimeout(keepSlide, t)); });
    w.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== $('setWeight')) document.body.classList.remove('typing-weight'); }, 150));
    if (window.visualViewport && !window.__keepSlideVV){ window.__keepSlideVV = true; visualViewport.addEventListener('resize', () => { const f = window.__keepSlideFn; if (f) setTimeout(f, 60); }); }
    window.__keepSlideFn = keepSlide;
  }
  if ($('wSlide')) slideToFinish($('wSlide'), () => registerSet(k, ex, l, current, total));
  const reg = $('registerSet');
  if (reg) reg.addEventListener('click', () => registerSet(k, ex, l, current, total));
  $('toggleDone').addEventListener('click', () => { l.done = !l.done; persist(); renderSheet(); });
}

/* Deslizar para concluir a série (08/12): arrastar a bolinha até o fim registra a série
   e começa o descanso. Se o peso estiver vazio, aparece o aviso e a bolinha volta. */
function slideToFinish(slide, done){
  const knob = slide.querySelector('.knob'), fill = slide.querySelector('.slide-fill');
  let x0 = null, max = 0, pos = 0;
  const set = p => { pos = Math.max(0, Math.min(max, p)); knob.style.transform = `translateX(${pos}px)`; fill.style.width = (pos + 61) + 'px'; slide.classList.toggle('ready', pos >= max * .85); };
  const back = () => { knob.style.transition = fill.style.transition = 'transform .25s, width .25s'; set(0); setTimeout(() => knob.style.transition = fill.style.transition = '', 260); };
  const end = () => {
    if (x0 === null) return; x0 = null; slide.classList.remove('drag');
    if (pos >= max * .85){ set(max); setTimeout(() => { done(); if (slide.isConnected) back(); }, 120); }
    else back();
  };
  slide.addEventListener('pointerdown', e => { max = slide.clientWidth - knob.offsetWidth - 10; x0 = e.clientX - pos; slide.classList.add('drag'); slide.setPointerCapture(e.pointerId); });
  slide.addEventListener('pointermove', e => { if (x0 !== null) set(e.clientX - x0); });
  slide.addEventListener('pointerup', end); slide.addEventListener('pointercancel', end);
  slide.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); done(); } });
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
    // por lado (prancha lateral): lado 1 → 12 s para trocar (com GO) → lado 2 → série feita e descanso
    const i = sheetIndex, sides = ex.perSide ? 2 : 1;
    const finish = () => { advanceSet(k, ex, l, current, total); if (current + 1 < total) timer.startRest(i); };
    const side = n => timer.startTimed(i, ex, () => {
      if (n < sides) timer.startTimed(i, ex, () => side(n + 1), {duration: 12, phase: tr('TROQUE DE LADO'), go: true});
      else finish();
    }, sides > 1 ? {phase: tr('LADO {a} DE {b}', {a: n, b: sides})} : {});
    side(1);
    return;
  }
  if (ex.type === 'cardio'){ l.sets[current].weight = ''; l.sets[current].reps = ex.reps; advanceSet(k, ex, l, current, total); return; }
  if (ex.type !== 'bodyweight'){
    const v = ($('setWeight')?.value || '').trim();
    if (!v){ $('setHint').textContent = tr('Informe a carga para registrar a série.'); $('setWeight').focus(); return; }
    l.sets[current].weight = v;
  } else {
    l.sets[current].weight = l.sets[current].weight || 'PC';
  }
  advanceSet(k, ex, l, current, total);
  if (current + 1 < total) timer.startRest(sheetIndex, true);
}

function advanceSet(k, ex, l, current, total){
  timer.endSet(); // série registrada: encerra o "série em andamento"
  if (ex.type === 'timed') l.sets[current].reps = (ex.duration || 45) + ' s';
  l.sets[current].t = l.sets[current].t || Date.now();
  l.activeSetIndex = Math.min(total, current + 1);
  if (l.activeSetIndex >= total) l.done = true;
  recordHistory(k, ex, l);
  persist();
  if (sheetIndex !== null) renderSheet();
  timer.syncIdle();
  if (l.done) toast(tr('Exercício concluído!'));
  if (l.done){ const at = sheetIndex, dayAt = selected; setTimeout(() => { if (selected === dayAt) askNext(at); }, 500); }
  medals.check();
}

$('sheetClose').addEventListener('click', closeSheet);
$('sheetPrev').addEventListener('click', () => { if (sheetIndex > 0){ sheetIndex--; timer.focus(sheetIndex); renderSheet(); $('exerciseSheet').scrollTop = 0; } });
$('sheetNext').addEventListener('click', () => { if (sheetIndex < WORKOUTS[selected].exercises.length-1){ sheetIndex++; timer.focus(sheetIndex); renderSheet(); $('exerciseSheet').scrollTop = 0; } });

/* ================================================================
   CRONÔMETRO DE DESCANSO
   ================================================================ */
/* "Go!" sintetizado (voz grave, estilo bip): fonte de pulsos + formantes da vogal "ô→u",
   com um estalo curto de "g" no começo. Gerado na hora pelo Web Audio, sem arquivo. */
function synthGo(c, t, dest){
  try {
    const out = c.createGain(); out.gain.value = .62; out.connect(dest);
    const env = c.createGain(); env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(1, t + .045);
    env.gain.setValueAtTime(1, t + .16);
    env.gain.exponentialRampToValueAtTime(.55, t + .3);
    env.gain.exponentialRampToValueAtTime(.0001, t + .46);
    env.connect(out);
    const src = c.createOscillator(); src.type = 'sawtooth';
    src.frequency.setValueAtTime(128, t); src.frequency.linearRampToValueAtTime(122, t + .12); src.frequency.exponentialRampToValueAtTime(96, t + .46);
    const F = [[520, 360, 5, 1.0], [880, 690, 7, .55], [2450, 2300, 10, .16], [3300, 3200, 12, .06]];
    F.forEach(([a, b2, q, g]) => {
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q;
      f.frequency.setValueAtTime(a, t); f.frequency.setValueAtTime(a, t + .14); f.frequency.exponentialRampToValueAtTime(b2, t + .42);
      const gg = c.createGain(); gg.gain.value = g * 3.2;
      src.connect(f); f.connect(gg); gg.connect(env);
    });
    src.start(t); src.stop(t + .5);
    // "g": estalo curto de ruído grave-médio logo antes da vogal
    const n = Math.floor(c.sampleRate * .03), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    const ns = c.createBufferSource(); ns.buffer = buf;
    const nf = c.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1500; nf.Q.value = 1.6;
    const ng = c.createGain(); ng.gain.value = .55;
    ns.connect(nf); nf.connect(ng); ng.connect(out); ns.start(t - .012);
  } catch(e){}
}
const timer = (() => {
  let idx = null, total = 90, remaining = 90, endAt = 0, interval = null, mode = 'rest', onDone = null, lastBeep = 6, ctx = null;
  /* depois do descanso: a série está em andamento (o relógio conta o tempo da série até o próximo descanso) */
  let setStart = 0, setTick = null;
  const endSet = () => { setStart = 0; if (setTick){ clearInterval(setTick); setTick = null; } };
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
    const inSet = !!setStart && !interval;
    $('timerLabel').textContent = inSet ? 'SET IN PROGRESS' : mode === 'timed' ? 'EXECUTION TIMER' : 'REST TIMER';
    $('timerSub').textContent = (mode === 'timed' && phase && busy) ? phase + ' · ' + tr('Série {a} de {b}', {a: setNo, b: sets}) : inSet ? tr('Série {a} de {b} · bora!', {a: setNo, b: sets}) : (remaining === 0 && !interval && endAt) ? tr('Hora da próxima série!') : 'Set ' + setNo + ' of ' + sets;
    $('timerTime').textContent = inSet ? fmt(Math.floor((Date.now() - setStart) / 1000)) : fmt(remaining);
    ring.style.setProperty('--p', inSet ? '100%' : (total ? (1 - remaining/total) * 100 : 0) + '%');
    card.classList.toggle('in-set', inSet);
    card.classList.toggle('running', !!interval);
    card.classList.toggle('finished', remaining === 0 && !!endAt && !interval);
    $('timerToggle').setAttribute('aria-label', interval ? tr('Pausar') : tr('Iniciar'));
    /* Só aparece dentro de um exercício, ou enquanto um descanso está em andamento/pausado */
    const resting = !!interval || (!!endAt && remaining > 0);
    document.body.classList.toggle('timer-visible', view === 'home' && (sheetIndex !== null || resting || inSet));
    if (window.onTimerDraw) window.onTimerDraw();
  }
  function stop(){ if (interval){ clearInterval(interval); interval = null; } }
  let phase = '', goAfter = false; // série por lado: "LADO 1 DE 2", "TROQUE DE LADO" (13/12)
  function tick(){
    remaining = Math.max(0, Math.ceil((endAt - Date.now())/1000));
    if (remaining > 0 && remaining <= 5 && remaining !== lastBeep){ lastBeep = remaining; beep(remaining === 1); }
    if (!remaining){
      stop(); beep(true);
      const cb = onDone, wasRest = mode === 'rest', go = goAfter; onDone = null; mode = 'rest'; phase = ''; goAfter = false;
      if (go) goCue();
      if (wasRest){ setStart = Date.now(); setTick = setInterval(draw, 1000); goCue(); }
      if (cb) cb();
    }
    draw();
  }
  /* Fim do descanso (10/12, opção 3): "GO" dourado dentro de anéis + "Go!" gravado pelo John depois do bip (toca por cima da rádio, como o bip) */
  const GO_ON = !!(window.APP_CONFIG && APP_CONFIG.goArt);
  // "Go!" gravado pelo John (assets/go.mp3): carregado uma vez e tocado pelo mesmo canal do bip
  let goBuf = null, goLoading = false;
  function loadGo(){
    const c = audio(); if (!GO_ON || !c || goBuf || goLoading) return; goLoading = true;
    fetch(ASSETS + 'go-v2.mp3').then(r => r.arrayBuffer())
      .then(ab => new Promise((res, rej) => c.decodeAudioData(ab, res, rej)))
      .then(b => { goBuf = b; }).catch(() => { goLoading = false; });
  }
  // "Go!" mais alto (11/12): a gravação go-v2.mp3 foi comprimida (~5 dB mais forte); se o áudio estiver dormindo, acorda e toca
  function playGo(c){
    try {
      const g = c.createGain(); g.gain.value = 1; g.connect(c.destination);
      if (goBuf){ const b = c.createBufferSource(); b.buffer = goBuf; b.connect(g); b.start(c.currentTime + .02); return; }
      synthGo(c, c.currentTime + .02, g); loadGo();
    } catch(e){}
  }
  function goCue(){
    if (!GO_ON) return;
    setTimeout(() => {
      const c = audio(); if (!c) return;
      if (c.state === 'running') playGo(c); else c.resume().then(() => playGo(c)).catch(() => {});
    }, 230);
    try {
      document.querySelectorAll('.go-cue').forEach(e => e.remove());
      const d = document.createElement('div'); d.className = 'go-cue'; d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<i></i><i class="r2"></i><b>GO</b>';
      document.body.appendChild(d);
      setTimeout(() => d.remove(), 1900);
    } catch(e){}
  }
  if (GO_ON){ const warm = () => { audio(); loadGo(); }; ['pointerdown', 'touchend'].forEach(ev => document.addEventListener(ev, warm, {capture: true, passive: true})); }
  function run(){ endSet(); audio(); loadGo(); stop(); endAt = Date.now() + remaining*1000; lastBeep = 6; interval = setInterval(tick, 200); if (window.onTimerStart) window.onTimerStart(mode); draw(); }

  return {
    focus(i){ if (interval) return; if (i !== idx) endSet(); idx = i; mode = 'rest'; total = remaining = restOf(currentEx()); endAt = 0; draw(); },
    syncIdle(){ if (interval || endAt) { draw(); return; } if (sheetIndex === null) idx = null; const ex = currentEx(); total = remaining = restOf(ex); draw(); },
    startRest(i){ idx = i; mode = 'rest'; onDone = null; total = remaining = restOf(currentEx()); run(); },
    startTimed(i, ex, cb, o){ o = o || {}; idx = i; mode = 'timed'; onDone = cb; phase = o.phase || ''; goAfter = !!o.go; total = remaining = Math.max(1, o.duration || ex.duration || 45); run(); },
    get phase(){ return phase; },
    toggle(){
      if (interval){ remaining = Math.max(0, Math.ceil((endAt - Date.now())/1000)); stop(); draw(); return; }
      if (remaining <= 0){ total = remaining = restOf(currentEx()); mode = 'rest'; }
      run();
    },
    reset(){ endSet(); stop(); onDone = null; mode = 'rest'; endAt = 0; idx = null; const ex = currentEx(); total = remaining = restOf(ex); draw(); },
    get index(){ return idx; },
    isIdle(){ return !interval && !(endAt && remaining > 0); },
    endSet(){ endSet(); draw(); },
    exIndex(){ currentEx(); return idx; },
    info(){ return {idx, total, remaining, mode, running: !!interval, finished: remaining === 0 && !!endAt && !interval, time: fmt(remaining)}; },
    adjust(d){
      if (interval){ endAt += d*1000; remaining = Math.max(0, Math.ceil((endAt - Date.now())/1000)); }
      else remaining = Math.max(0, remaining + d);
      total = Math.max(total, remaining); draw();
    },
    skip(){ endSet(); stop(); onDone = null; mode = 'rest'; remaining = 0; endAt = 0; idx = null; const ex = currentEx(); total = remaining = restOf(ex); draw(); }
  };
})();
$('timerToggle').addEventListener('click', () => {
  /* Antes de descansar, garante que a carga da série foi registrada */
  if (timer.isIdle()){
    const i = timer.exIndex(), day = WORKOUTS[selected], ex = day.exercises[i];
    const k = day.id + '_' + i, l = sessionLog(day.id, i, ex);
    const total = Math.max(1, parseInt(ex.sets,10) || 1), current = Math.min(total, Number(l.activeSetIndex) || 0);
    if (current < total && ex.type !== 'timed'){
      if (ex.type === 'cardio'){ l.sets[current].reps = ex.reps; advanceSet(k, ex, l, current, total); return; }
      if (ex.type === 'bodyweight'){ l.sets[current].weight = l.sets[current].weight || 'PC'; advanceSet(k, ex, l, current, total); if (current + 1 < total) timer.startRest(i); return; }
      askWeight(i, k, ex, l, current, total); return;
    }
  }
  timer.toggle();
});

function askWeight(i, k, ex, l, current, total){
  let box = $('weightAsk');
  if (!box){
    box = document.createElement('div'); box.id = 'weightAsk'; box.className = 'ask-overlay';
    box.innerHTML = `<div class="ask-card" role="dialog" aria-modal="true" aria-labelledby="askTitle">
      <span class="label gold" id="askSub"></span>
      <h3 id="askTitle">${tr('Qual peso você usou?')}</h3>
      <p class="muted" id="askName"></p>
      <label class="weight-input">${tr('CARGA (LB)')}<input id="askInput" inputmode="decimal" placeholder="${tr('Digite o peso')}"></label>
      <p class="set-hint" id="askHint"></p>
      <button type="button" class="btn primary full" id="askSave">${tr('Registrar e iniciar descanso')}</button>
      <button type="button" class="link-btn" id="askSkip">${tr('Descansar sem registrar')}</button>
    </div>`;
    document.body.appendChild(box);
    box.addEventListener('click', e => { if (e.target === box) box.hidden = true; });
  }
  const prev = previousSets(k);
  const guess = l.sets[current].weight || (current > 0 && l.sets[current-1].weight) || (prev && prev.sets[current] && prev.sets[current].weight) || '';
  $('askSub').textContent = tr('SÉRIE {a} DE {b}', {a: current+1, b: total});
  $('askName').textContent = ex.name;
  $('askInput').value = guess; $('askHint').textContent = '';
  box.hidden = false;
  setTimeout(() => { $('askInput').focus(); $('askInput').select(); }, 50);
  $('askSave').onclick = () => {
    const v = $('askInput').value.trim();
    if (!v){ $('askHint').textContent = tr('Informe a carga para registrar a série.'); $('askInput').focus(); return; }
    l.sets[current].weight = v; box.hidden = true;
    advanceSet(k, ex, l, current, total);
    if (current + 1 < total) timer.startRest(i);
  };
  $('askInput').onkeydown = e => { if (e.key === 'Enter') $('askSave').click(); };
  $('askSkip').onclick = () => { box.hidden = true; timer.toggle(); };
}
$('timerReset').addEventListener('click', () => { const i = timer.index; timer.reset(); if (i !== null) timer.focus(i); });


/* ================================================================
   DESCANSO EM TELA CHEIA (opção 1, aprovada em 07/12)
   Abre sozinho quando o descanso começa. "Minimizar" volta ao app
   com o cronômetro pequeno; tocar nele reabre a tela cheia.
   ================================================================ */
(() => {
  let open = false, closeTimer = null;
  const el = document.createElement('section');
  el.id = 'restFocus'; el.className = 'rest-focus'; el.hidden = true;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', tr('Descanso'));
  el.innerHTML = `
    <button type="button" class="rf-min" id="rfMin"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>${tr('Minimizar')}</button>
    <div class="rf-body">
      <span class="rf-kicker" id="rfKicker">REST TIME</span>
      <h3 class="rf-ex" id="rfEx"></h3>
      <span class="rf-sub" id="rfSub"></span>
      <div class="rf-ring" id="rfRing"><div><b id="rfTime">00:00</b><small id="rfState"></small></div></div>
      <div class="rf-ctl">
        <button type="button" class="rf-s" id="rfMinus" aria-label="${tr('Menos 15 segundos')}">−15s</button>
        <button type="button" class="rf-p" id="rfToggle" aria-label="${tr('Pausar')}">
          <svg class="i-pause" viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>
          <svg class="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>
        </button>
        <button type="button" class="rf-s" id="rfPlus" aria-label="${tr('Mais 15 segundos')}">+15s</button>
      </div>
      <button type="button" class="rf-skip" id="rfSkip">${tr('Pular descanso')}</button>
    </div>`;
  document.body.appendChild(el);

  function show(){ clearTimeout(closeTimer); closeTimer = null; open = true; el.hidden = false; document.body.classList.add('rest-open'); sync(); }
  function hide(){ clearTimeout(closeTimer); closeTimer = null; open = false; el.hidden = true; document.body.classList.remove('rest-open'); }

  function sync(){
    if (!open) return;
    const t = timer.info(), day = WORKOUTS[selected], ex = day.exercises[t.idx] || day.exercises[0];
    const l = state.logs[day.id + '_' + t.idx] || {};
    const sets = Math.max(1, parseInt(ex.sets,10) || 1), done = Math.min(sets, Number(l.activeSetIndex) || 0);
    const w = done > 0 && l.sets && l.sets[done-1] ? l.sets[done-1].weight : '';
    $('rfKicker').textContent = t.mode === 'timed' ? (timer.phase || 'EXECUTION') : 'REST TIME';
    $('rfEx').textContent = ex.name;
    $('rfSub').textContent = tr('Série {a} de {b} concluída', {a: done, b: sets}) + (w && w !== 'PC' ? ' · ' + w + ' lb' : '');
    $('rfTime').textContent = t.time;
    $('rfRing').style.setProperty('--p', (t.total ? (1 - t.remaining/t.total) * 100 : 0) + '%');
    el.classList.toggle('running', t.running);
    el.classList.toggle('finished', t.finished);
    $('rfState').textContent = t.finished ? tr('PRÓXIMA SÉRIE!') : t.running ? (t.mode === 'timed' ? (timer.phase || tr('EXECUTANDO')) : tr('DESCANSANDO')) : tr('PAUSADO');
    $('rfToggle').setAttribute('aria-label', t.running ? tr('Pausar') : tr('Continuar'));
    // fim do descanso: minimiza na hora (o "GO" aparece por cima da tela do exercício)
    if (t.finished && !closeTimer) closeTimer = setTimeout(hide, 50);
  }

  window.onTimerDraw = sync;
  window.onTimerStart = mode => { if (mode === 'rest') show(); };
  $('rfMin').addEventListener('click', hide);
  $('rfToggle').addEventListener('click', () => timer.toggle());
  $('rfMinus').addEventListener('click', () => timer.adjust(-15));
  $('rfPlus').addEventListener('click', () => timer.adjust(15));
  $('rfSkip').addEventListener('click', () => { timer.skip(); hide(); });
  el.addEventListener('click', e => { if (el.classList.contains('finished') && !e.target.closest('button')) hide(); });
  /* tocar no cronômetro pequeno reabre a tela cheia */
  ['timerRing', 'timerLabel', 'timerSub'].forEach(id => $(id).addEventListener('click', () => { if (!timer.isIdle()) show(); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) hide(); });
})();

/* ================================================================
   MY PROGRESS
   ================================================================ */
function renderProgress(){
  const hist = [...state.weightHistory].sort((a,b) => b.date.localeCompare(a.date));
  const latest = hist[0] || null;
  $('currentWeight').textContent = latest ? Number(latest.kg).toLocaleString(LOCALE, {maximumFractionDigits:1}) : '—';
  $('weightMeta').textContent = latest ? (Number(latest.kg) * 2.2046226218).toFixed(1) + ' lb · ' + new Date(latest.date + 'T12:00:00').toLocaleDateString(LOCALE) : tr('Nenhum peso registrado ainda');
  $('currentHeight').textContent = state.heightCm ? (Number(state.heightCm)/100).toFixed(2) + ' m' : '';
  $('weightInput').value = latest ? Number(latest.kg.toFixed ? latest.kg.toFixed(1) : latest.kg) : '';
  $('heightInput').value = state.heightCm || '';
  $('weightDateInput').value = todayKey();
  $('weightHistory').innerHTML = hist.map(x => `<div class="list-row"><span>${new Date(x.date+'T12:00:00').toLocaleDateString(LOCALE)}</span><strong>${esc(Math.round(x.kg*10)/10)} kg <small>${(x.kg*2.2046226218).toFixed(1)} lb</small></strong></div>`).join('');
  $('photoHistory').innerHTML = state.progressPhotos.map((p,i) => ({p,i})).reverse().map(({p,i}) =>
    `<figure><img src="${p.data}" alt="${tr('Foto')} ${esc(p.position)}"><figcaption>${esc(p.position)} · ${new Date(p.date+'T12:00:00').toLocaleDateString(LOCALE)}</figcaption><button type="button" data-del-photo="${i}" aria-label="${tr('Apagar foto')}">×</button></figure>`).join('');
  renderMuscles();
  renderMedalCard();
  renderBirthday();
  renderProgressLayout(hist);
}

/* Layout do My Progress (opção 1, aprovada em 08/12): peso com gráfico e variação no topo,
   fileira de números, medalhas e mapa muscular; os campos de peso/altura/aniversário
   ficam escondidos e abrem no lápis. */
function renderProgressLayout(hist){
  const view = $('view-progress'), wcard = view.querySelector('.weight-card');
  const form = $('saveWeight').closest('.card'), whist = $('weightHistory').closest('.card');
  const photos = view.querySelector('.photo-grid').closest('.card'), muscles = $('muscleChips').closest('.card');
  if (!$('progStats')){
    form.id = 'progForm'; form.classList.add('prog-form'); form.hidden = true;
    form.querySelector('.label').textContent = tr('ATUALIZAR PESO E MEDIDAS');
    wcard.insertAdjacentHTML('afterbegin', `<button type="button" class="prog-edit" id="progEdit" aria-label="${tr('Atualizar peso e medidas')}">✎</button>`);
    wcard.insertAdjacentHTML('beforeend', `<div id="progDelta"></div><div id="progChart"></div>`);
    $('progEdit').addEventListener('click', () => { form.hidden = !form.hidden; $('progEdit').classList.toggle('on', !form.hidden); if (!form.hidden) form.scrollIntoView({behavior: 'smooth', block: 'center'}); });
    const stats = document.createElement('div'); stats.id = 'progStats'; stats.className = 'prog-stats';
    // ordem: peso + gráfico, formulário (fechado), números, medalhas, mapa muscular, fotos, histórico de peso
    wcard.after(form); form.after(stats); stats.after($('medalCard')); $('medalCard').after(muscles); muscles.after(photos); photos.after(whist);
    $('saveWeight').addEventListener('click', () => setTimeout(() => { form.hidden = true; $('progEdit').classList.remove('on'); }, 50));
  }
  // variação desde o primeiro registro e gráfico do peso
  const asc = [...hist].reverse();
  const first = asc[0], last = asc[asc.length - 1];
  // a altura vai para a linha de baixo (o canto de cima fica para o lápis)
  if (state.heightCm && last) $('weightMeta').textContent += ' · ' + (state.heightCm / 100).toLocaleString(LOCALE, {minimumFractionDigits: 2}) + ' m';
  const diff = first && last && asc.length > 1 ? Math.round((last.kg - first.kg) * 10) / 10 : null;
  const since = first ? new Date(first.date + 'T12:00:00').toLocaleDateString(LOCALE, {month: 'short'}).replace('.', '') : '';
  $('progDelta').innerHTML = diff === null ? '' : `<span class="prog-chip ${diff > 0 ? 'up' : ''}">${diff < 0 ? '↓' : diff > 0 ? '↑' : '='} ${Math.abs(diff).toLocaleString(LOCALE)} kg ${tr('desde {m}', {m: since})}</span>`;
  $('progChart').innerHTML = asc.length > 1 ? weightChart(asc.slice(-12)) : '';
  // números
  const st = medals.stats(), mon = todayKey().slice(0, 7), ml = medals.latest();
  const bmi = last && state.heightCm ? (last.kg / Math.pow(state.heightCm / 100, 2)) : null;
  const cells = [
    [bmi ? bmi.toLocaleString(LOCALE, {maximumFractionDigits: 1}) : '—', tr('IMC')],
    [st.perMonth[mon] || 0, tr('TREINOS/MÊS')],
    [st.current || 0, tr('SEQUÊNCIA')],
    [ml.count, tr('MEDALHAS')],
  ];
  $('progStats').innerHTML = cells.map(([v, l]) => `<div class="prog-stat"><b>${v}</b><small>${l}</small></div>`).join('');
}
function weightChart(pts){
  const W = 320, H = 110, pad = 8, ys = pts.map(p => p.kg), lo = Math.min(...ys), hi = Math.max(...ys), span = (hi - lo) || 1;
  const xy = pts.map((p, i) => [pad + i * (W - 2 * pad) / (pts.length - 1), pad + (hi - p.kg) / span * (H - 2 * pad - 14)]);
  const line = xy.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
  return `<svg class="prog-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="pcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8ad63" stop-opacity=".42"/><stop offset="1" stop-color="#e8ad63" stop-opacity="0"/></linearGradient></defs>
    <path d="${line} L${xy[xy.length-1][0].toFixed(1)} ${H} L${xy[0][0].toFixed(1)} ${H}Z" fill="url(#pcg)"/>
    <path d="${line}" fill="none" stroke="#f6d39a" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
  </svg><div class="prog-dots">${xy.map((q, i) => `<i style="left:${q[0] / W * 100}%;top:${q[1] / H * 100}%" class="${i === xy.length - 1 ? 'last' : ''}"></i>`).join('')}</div>`;
}

/* Data de nascimento (para a medalha de aniversário), logo abaixo da altura */
function renderBirthday(){
  if (!$('birthdayInput')){
    const after = $('saveHeight').closest('.fields');
    after.insertAdjacentHTML('afterend', `<span class="label spaced">${tr('ANIVERSÁRIO')}</span>
      <div class="fields one">
        <label>${tr('DATA DE NASCIMENTO')}<input id="birthdayInput" type="date"></label>
        <button type="button" class="btn" id="saveBirthday">${tr('Salvar aniversário')}</button>
      </div>
      <p class="muted small-note">${tr('Para a medalha do seu aniversário.')}</p>`);
    $('saveBirthday').addEventListener('click', () => {
      const v = $('birthdayInput').value; if (!v) return;
      state.birthday = v; persist(); toast(tr('Aniversário salvo')); medals.check();
    });
  }
  $('birthdayInput').value = state.birthday || '';
}

/* Cartão do quadro de medalhas na aba Progress: mostra a medalha mais recente e abre o quadro */
function renderMedalCard(){
  let card = $('medalCard');
  if (!card){
    card = document.createElement('button'); card.type = 'button'; card.id = 'medalCard'; card.className = 'card medal-card';
    card.addEventListener('click', () => go('me'));
    const head = document.querySelector('#view-progress .page-head'); head.parentNode.insertBefore(card, head.nextSibling);
  }
  const d = medals.latest(), m = d.last || d.next;
  card.innerHTML = `
    <img src="${m ? m.img : ''}" alt="" class="${d.last ? '' : 'off'}">
    <span class="mc-text">
      <span class="label">${tr('QUADRO DE MEDALHAS')}</span>
      <strong>${m ? esc(m.title) : ''}</strong>
      <span class="muted">${d.last ? tr('Última conquista') + ' · ' : tr('Próxima medalha') + ' · '}${tr('{a} de {b} medalhas', {a: d.count, b: d.total})}</span>
    </span>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`;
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
  $('muscleChips').innerHTML = MUSCLE_GROUPS.map(g => `<button type="button" class="${g.id===muscleSel?'active':''}" data-muscle="${g.id}">${tr(g.name)}<small>${muscleStats(g).sets} ${tr('séries')}</small></button>`).join('');
  const g = MUSCLE_GROUPS.find(x => x.id === muscleSel), s = muscleStats(g);
  $('muscleDetail').innerHTML = `<img src="${ASSETS}${g.file}" alt="${tr(g.name)}"><div><h4>${tr(g.name)}</h4><p class="gold">${tr('{s} séries por semana · {n} exercícios',{s:s.sets,n:s.items.length})}</p><p class="muted">${s.items.length ? s.items.map(esc).join(' · ') : tr('Nenhum exercício para este grupo no plano atual.')}</p></div>`;
}
$('muscleChips').addEventListener('click', e => { const b = e.target.closest('[data-muscle]'); if (b){ muscleSel = b.dataset.muscle; renderMuscles(); } });

$('saveWeight').addEventListener('click', () => {
  const kg = Number($('weightInput').value), date = $('weightDateInput').value;
  if (!kg || kg <= 0 || !date){ alert(tr('Informe um peso válido e a data.')); return; }
  state.weightHistory = state.weightHistory.filter(x => x.date !== date);
  state.weightHistory.push({kg, date}); persist(); renderProgress(); toast(tr('Peso salvo'));
});
$('saveHeight').addEventListener('click', () => {
  const cm = Number($('heightInput').value);
  if (!cm || cm < 80 || cm > 250){ alert(tr('Informe uma altura válida entre 80 e 250 cm.')); return; }
  state.heightCm = cm; persist(); renderProgress(); toast(tr('Altura salva'));
});
document.querySelectorAll('[data-photo]').forEach(input => input.addEventListener('change', async () => {
  const file = input.files[0]; if (!file) return;
  const data = await shrinkImage(file);
  state.progressPhotos.push({position: input.dataset.photo, date: todayKey(), data});
  if (!persist()) state.progressPhotos.pop();
  input.value = ''; renderProgress(); medals.check();
}));
$('photoHistory').addEventListener('click', e => {
  const b = e.target.closest('[data-del-photo]'); if (!b) return;
  if (!confirm(tr('Apagar esta foto?'))) return;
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
/* Calendário de constância: dias treinados em dourado; toque num dia para marcar um treino esquecido */
let calOffset = 0;
function trainedDates(){
  const set = new Set(), logged = new Set();
  state.completedDayDates.forEach(x => x && x.date && set.add(x.date));
  state.exerciseHistory.forEach(x => { if (x && x.date && (x.sets || []).some(s => s && (s.weight || s.reps))){ set.add(x.date); logged.add(x.date); } });
  return {set, logged};
}
function calendarHTML(){
  const now = new Date(), base = new Date(now.getFullYear(), now.getMonth() + calOffset, 1);
  const y = base.getFullYear(), m = base.getMonth(), {set} = trainedDates(), today = todayKey();
  const heads = LANG === 'en' ? ['S','M','T','W','T','F','S'] : ['D','S','T','Q','Q','S','S'];
  const cells = [];
  for (let i = 0; i < base.getDay(); i++) cells.push('<span></span>');
  let count = 0;
  for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++){
    const k = y + '-' + pad(m + 1) + '-' + pad(d), on = set.has(k), fut = k > today;
    if (on) count++;
    cells.push(`<button type="button" data-cal="${k}" class="${on ? 'on' : ''} ${k === today ? 'today' : ''} ${new Date(y, m, d).getDay() === 0 ? 'sun' : ''}" ${fut ? 'disabled' : ''}>${d}</button>`);
  }
  const title = base.toLocaleDateString(LOCALE, {month: 'long', year: 'numeric'});
  return `<section class="card cal-card">
    <div class="row-between"><span class="label">${tr('CONSTÂNCIA')}</span><strong class="gold">${count === 1 ? tr('1 dia') : tr('{n} dias', {n: count})}</strong></div>
    <div class="cal-nav"><button type="button" data-calnav="-1" aria-label="${tr('Mês anterior')}">‹</button><b>${esc(title.charAt(0).toUpperCase() + title.slice(1))}</b><button type="button" data-calnav="1" aria-label="${tr('Próximo mês')}" ${calOffset >= 0 ? 'disabled' : ''}>›</button></div>
    <div class="cal-grid">${heads.map(h => `<i>${h}</i>`).join('')}${cells.join('')}</div>
    <p class="muted cal-tip">${tr('Esqueceu de marcar um treino? Toque no dia.')}</p>
  </section>`;
}
$('historyDashboard').addEventListener('click', e => {
  const nav = e.target.closest('[data-calnav]');
  if (nav){ calOffset = Math.min(0, calOffset + Number(nav.dataset.calnav)); renderHistory(); return; }
  const b = e.target.closest('[data-cal]'); if (b) calendarDay(b.dataset.cal);
});
function calendarDay(k){
  const {logged} = trainedDates(), marks = state.completedDayDates.filter(x => x && x.date === k);
  const when = new Date(k + 'T12:00:00').toLocaleDateString(LOCALE, {weekday: 'long', day: 'numeric', month: 'long'});
  const box = document.createElement('div'); box.className = 'ask-overlay'; box.id = 'calAsk';
  const close = () => box.remove();
  let body;
  if (marks.length || logged.has(k)){
    const names = [...new Set(marks.map(x => x.day || (WORKOUTS.find(w => w.id === x.dayId) || {}).name).filter(Boolean))];
    body = `<span class="label gold">${tr('DIA TREINADO')}</span><h3>${esc(when)}</h3>
      <p class="muted">${names.length ? esc(names.join(' · ')) : ''}${logged.has(k) ? (names.length ? ' · ' : '') + tr('Séries registradas neste dia.') : ''}</p>
      ${marks.length && !logged.has(k) ? `<button type="button" class="btn full" id="calUnmark">${tr('Desmarcar este dia')}</button>` : ''}
      <button type="button" class="btn full" id="calMove">${tr('Mudar a data deste treino')}</button>
      <button type="button" class="link-btn" id="calClose">${tr('Fechar')}</button>`;
  } else {
    const wd = new Date(k + 'T12:00:00').getDay(), guess = WORKOUTS[(wd + 6) % 7] ? (wd + 6) % 7 : 0;
    body = `<span class="label gold">${tr('MARCAR TREINO')}</span><h3>${esc(when)}</h3>
      <p class="muted">${tr('Qual treino você fez neste dia?')}</p>
      <div class="cal-pick">${WORKOUTS.map((w, i) => `<button type="button" data-pick="${i}" class="${i === guess && wd !== 0 ? 'sel' : ''}">${esc(w.name)}</button>`).join('')}</div>
      <button type="button" class="link-btn" id="calClose">${tr('Cancelar')}</button>`;
  }
  box.innerHTML = `<div class="ask-card" role="dialog" aria-modal="true">${body}</div>`;
  document.body.appendChild(box);
  box.addEventListener('click', e => {
    if (e.target === box || e.target.id === 'calClose') return close();
    // 13/12: treino feito em outro dia (ex.: o de sábado feito no domingo) vai para a data certa
    if (e.target.id === 'calMove'){
      const opts = [];
      for (let i = 1; i <= 7; i++){ const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() - i); opts.push(d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())); }
      box.querySelector('.ask-card').innerHTML = `<span class="label gold">${tr('MUDAR A DATA')}</span><h3>${esc(when)}</h3>
        <p class="muted">${tr('Em qual dia este treino deveria contar?')}</p>
        <div class="cal-pick">${opts.map(d => `<button type="button" data-move="${d}">${esc(new Date(d + 'T12:00:00').toLocaleDateString(LOCALE, {weekday: 'long', day: 'numeric', month: 'short'}))}</button>`).join('')}</div>
        <button type="button" class="link-btn" id="calClose">${tr('Cancelar')}</button>`;
      return;
    }
    const mv = e.target.closest('[data-move]');
    if (mv){
      const nk = mv.dataset.move;
      moveWorkoutDate(k, nk);
      close(); renderHistory(); renderHome();
      toast(tr('Treino movido para {d}', {d: new Date(nk + 'T12:00:00').toLocaleDateString(LOCALE, {weekday: 'long', day: 'numeric'})}));
      medals.check(); return;
    }
    if (e.target.id === 'calUnmark'){
      state.completedDayDates = state.completedDayDates.filter(x => !(x && x.date === k));
      persist(); close(); renderHistory(); renderHome(); toast(tr('Dia desmarcado'));
      return;
    }
    const p = e.target.closest('[data-pick]');
    if (p){
      const w = WORKOUTS[+p.dataset.pick];
      state.completedDayDates.push({date: k, dayId: w.id, day: w.name, manual: true});
      persist(); close(); renderHistory(); renderHome(); toast(tr('Treino marcado'));
      medals.check();
    }
  });
}

function renderHistory(){
  const host = $('historyDashboard');
  const sessions = state.exerciseHistory.filter(x => x && x.date);
  const completedDates = [...new Set(state.completedDayDates.map(x => x.date).filter(Boolean))];
  const totalSets = sessions.reduce((n,x) => n + (x.sets||[]).filter(s => s && (s.weight || s.reps)).length, 0);
  const grouped = {};
  sessions.forEach(x => (grouped[x.date] = grouped[x.date] || []).push(x));
  const dates = Object.keys(grouped).sort((a,b) => b.localeCompare(a));
  const names = LANG === 'en' ? ['SUN','MON','TUE','WED','THU','FRI','SAT'] : ['DOM','SEG','TER','QUA','QUI','SEX','SÁB'];
  const ws = weekStart();
  const week = Array.from({length:7}, (_,i) => { const d = new Date(ws); d.setDate(d.getDate()+i); const k = dateKey(d); return {label:names[d.getDay()], done: completedDates.includes(k), today: k === todayKey()}; });
  const fmt = d => new Date(d+'T12:00:00').toLocaleDateString(LOCALE, {day:'2-digit', month:'short', year:'numeric'});
  const records = {};
  sessions.forEach(x => {
    const v = (x.sets||[]).map(s => Number(String(s.weight||'').replace(',','.'))).filter(n => Number.isFinite(n) && n > 0);
    if (!v.length) return; const best = Math.max(...v);
    if (!records[x.exercise] || best > records[x.exercise].best) records[x.exercise] = {best, date:x.date};
  });
  const top = Object.entries(records).sort((a,b) => b[1].best - a[1].best).slice(0,5);

  host.innerHTML = `
    <section class="stats">
      <div class="card"><strong>${completedDates.length}</strong><span>${tr('TREINOS<br>CONCLUÍDOS')}</span></div>
      <div class="card"><strong>${sessions.length}</strong><span>${tr('EXERCÍCIOS<br>REGISTRADOS')}</span></div>
      <div class="card"><strong>${totalSets}</strong><span>${tr('SÉRIES<br>SALVAS')}</span></div>
    </section>
    <section class="card">
      <div class="row-between"><span class="label">${tr('ESTA SEMANA')}</span><strong class="gold">${week.filter(x=>x.done).length}/6</strong></div>
      <div class="week">${week.map(x => `<div class="${x.done?'done':''} ${x.today?'today':''}"><i>${x.done?'✓':''}</i><span>${x.label}</span></div>`).join('')}</div>
    </section>
    ${calendarHTML()}
    <section class="card">
      <span class="label">${tr('ÚLTIMOS TREINOS')}</span>
      ${dates.length ? dates.slice(0,10).map(date => `<div class="session"><div class="session-date"><b>${fmt(date)}</b><small>${grouped[date].length} ${grouped[date].length===1?tr('exercício'):tr('exercícios')}</small></div>${grouped[date].map(x => `<details><summary><span>${esc(x.exercise)}</span><small>${(()=>{const n=(x.sets||[]).filter(s=>s&&(s.weight||s.reps)).length;return n+' '+(n===1?tr('série'):tr('séries'))})()}</small></summary><div class="set-lines">${(x.sets||[]).map((s,i) => (s && (s.weight||s.reps)) ? `<div><span>${tr('Série {n}',{n:i+1})}</span><strong>${esc(s.weight||'—')}${s.weight && s.weight!=='PC' && !String(s.weight).includes('lb') ? ' lb' : ''}</strong>${s.reps?`<strong>${esc(s.reps)}</strong>`:''}</div>` : '').join('') || '<p class="muted">'+tr('Sem cargas salvas.')+'</p>'}</div></details>`).join('')}</div>`).join('') : '<p class="muted empty">'+tr('Quando você registrar as séries durante o treino, cada sessão aparece aqui.')+'</p>'}
    </section>
    <section class="card">
      <span class="label">${tr('MELHORES CARGAS')}</span>
      ${top.length ? top.map(([n,r]) => `<div class="list-row"><span>${esc(n)}<small>${fmt(r.date)}</small></span><strong>${r.best.toLocaleString(LOCALE)} <small>LB</small></strong></div>`).join('') : '<p class="muted empty">'+tr('As melhores cargas aparecem aqui conforme você registra os pesos.')+'</p>'}
    </section>`;
}

$('exportBtn').addEventListener('click', () => {
  const a = document.createElement('a'), u = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], {type:'application/json'}));
  a.href = u; a.download = (APP.backupName || 'my-training-backup') + '-' + todayKey() + '.json'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
});
$('importBtn').addEventListener('click', () => $('importFile').click());
$('importFile').addEventListener('change', async e => {
  try {
    const data = JSON.parse(await e.target.files[0].text());
    if (!data || typeof data !== 'object' || !data.logs) throw 0;
    if (!confirm(tr('Substituir os dados deste aparelho pelo backup?'))) return;
    state = data; normalizeState(); persist(); renderAll(); toast(tr('Backup importado'));
  } catch(err){ alert(tr('Não foi possível ler esse backup.')); }
  e.target.value = '';
});

/* ================================================================
   BACKUP NA NUVEM (repositório privado no GitHub)
   A chave fica só neste aparelho, separada dos dados do treino.
   ================================================================ */
const cloud = (() => {
  const CFG_KEY = APP.cloudKey || 'jd_my_training_cloud';
  const FILE = APP.backupFile || 'backup.json';
  let cfg; try { cfg = JSON.parse(localStorage.getItem(CFG_KEY) || '{}'); } catch(e){ cfg = {}; }
  let sha = null, timer = null, busy = false, again = false, lastSent = null;
  const saveCfg = () => { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch(e){} };
  const on = () => !!(cfg.repo && cfg.token && cfg.ready);
  const api = (path, opts = {}) => fetch('https://api.github.com/repos/' + cfg.repo + '/contents/' + path, {
    ...opts, cache: 'no-store',
    headers: {'Authorization': 'Bearer ' + cfg.token, 'Accept': opts.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(opts.body ? {'Content-Type':'application/json'} : {})}
  });
  const b64 = str => { const bytes = new TextEncoder().encode(str); let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(bin); };
  const fmtTime = t => t ? new Date(t).toLocaleString(LOCALE, {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'}) : '—';

  function status(msg, kind){
    const el = $('cloudStatus'); if (!el) return;
    el.textContent = msg; el.dataset.kind = kind || '';
  }
  function drawCard(){
    const connected = on();
    $('cloudSetup').hidden = connected;
    $('cloudConnected').hidden = !connected;
    $('cloudRepoName').textContent = cfg.repo || '';
    if (connected) status(cfg.lastSync ? tr('Último backup: ') + fmtTime(cfg.lastSync) : tr('Conectado. O primeiro backup sai já já.'), 'ok');
    else status(cfg.repo ? tr('Desconectado') : tr('Ainda não configurado'), '');
    $('cloudRepo').value = cfg.repo || APP.defaultRepo || '';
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
    busy = true; status(tr('Salvando na nuvem…'), 'busy');
    try {
      for (let attempt = 0; attempt < 2; attempt++){
        if (!sha){ const m = await api(FILE); if (m.ok) sha = (await m.json()).sha; else if (m.status === 401 || m.status === 403) throw new Error('auth'); }
        const now = new Date();
        const r = await api(FILE, {method:'PUT', body: JSON.stringify({message: 'Backup ' + now.toLocaleString(LOCALE), content: b64(JSON.stringify(state, null, 1)), ...(sha ? {sha} : {})})});
        if (r.ok){ sha = (await r.json()).content.sha; lastSent = body; cfg.lastSync = Date.now(); saveCfg(); status(tr('Último backup: ') + fmtTime(cfg.lastSync), 'ok'); break; }
        if (r.status === 401 || r.status === 403) throw new Error('auth');
        if ((r.status === 409 || r.status === 422) && attempt === 0){ sha = null; continue; }
        throw new Error('http ' + r.status);
      }
    } catch(e){
      status(e.message === 'auth' ? tr('A chave do GitHub não funcionou. Confira a configuração.') : (navigator.onLine === false ? tr('Sem internet. O backup sai quando a conexão voltar.') : tr('Não foi possível salvar agora. Vou tentar de novo.')), 'err');
      clearTimeout(timer); timer = setTimeout(upload, 60000);
    }
    busy = false;
    if (again){ again = false; schedule(); }
  }
  function schedule(){ if (!on()) return; clearTimeout(timer); timer = setTimeout(upload, 3000); }

  async function connect(){
    const repo = $('cloudRepo').value.trim().replace(/^https?:\/\/github\.com\//,'').replace(/\.git$/,'').replace(/\/$/,'');
    const token = $('cloudToken').value.trim();
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)){ status(tr('Escreva o repositório assim: usuario/nome-do-repositorio'), 'err'); return; }
    if (!token){ status(tr('Cole a chave de acesso do GitHub.'), 'err'); return; }
    cfg = {repo, token, ready:false}; sha = null; lastSent = null;
    status(tr('Conectando…'), 'busy');
    try {
      const check = await fetch('https://api.github.com/repos/' + repo, {headers:{'Authorization':'Bearer ' + token, 'Accept':'application/vnd.github+json'}});
      if (check.status === 401) throw new Error('auth');
      if (check.status === 404) throw new Error('notfound');
      if (!check.ok) throw new Error('http ' + check.status);
      const info = await check.json();
      if (!info.private && !confirm(tr('Atenção: esse repositório é PÚBLICO, qualquer pessoa veria seus dados. Continuar mesmo assim?'))){ cfg = {}; status(tr('Use um repositório privado.'), 'err'); return; }
      const remote = await fetchRemote();
      if (remote && remote.data && remote.data.logs && confirm(tr('Encontrei um backup na nuvem. Quer trazer esses dados para este iPhone?\n\nOK = usar o backup da nuvem\nCancelar = manter os dados deste iPhone'))){
        state = remote.data; normalizeState(); localStorage.setItem(KEY, JSON.stringify(state)); lastSent = JSON.stringify(state);
      }
      cfg.ready = true; saveCfg(); $('cloudToken').value = '';
      drawCard(); renderAll(); upload();
      toast(tr('Backup na nuvem ativado'));
    } catch(e){
      cfg = {}; saveCfg();
      status(e.message === 'auth' ? tr('Chave inválida. Gere uma nova no GitHub e cole de novo.') : e.message === 'notfound' ? tr('Repositório não encontrado, ou a chave não tem acesso a ele.') : tr('Não consegui conectar. Confira a internet e tente de novo.'), 'err');
    }
  }

  async function restore(){
    if (!on()) return;
    status(tr('Buscando backup…'), 'busy');
    try {
      const remote = await fetchRemote();
      if (!remote){ status(tr('Ainda não há backup na nuvem.'), 'err'); return; }
      if (!confirm(tr('Substituir os dados deste iPhone pelo backup da nuvem?'))){ drawCard(); return; }
      state = remote.data; normalizeState(); localStorage.setItem(KEY, JSON.stringify(state)); lastSent = JSON.stringify(state);
      renderAll(); drawCard(); toast(tr('Dados restaurados da nuvem'));
    } catch(e){ status(e.message === 'auth' ? tr('A chave do GitHub não funcionou.') : tr('Não consegui buscar o backup agora.'), 'err'); }
  }

  function disconnect(){
    if (!confirm(tr('Desligar o backup automático neste iPhone? Os backups que já estão no GitHub continuam lá.'))) return;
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
   BACKUP AUTOMÁTICO (Firebase) — sem nenhuma configuração para quem usa
   Liga sozinho quando o config.js tem "firebase". Cada aparelho recebe um
   código de recuperação; os dados ficam em backups/{código} no Firestore.
   ================================================================ */
const autoCloud = (() => {
  const FB = APP.firebase;
  if (!FB || !FB.apiKey) return {draw(){}};
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const CODE_KEY = KEY + '_recovery_code';
  const SYNC_KEY = KEY + '_autocloud';
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const makeCode = () => { const r = new Uint32Array(12); crypto.getRandomValues(r); let c = ''; for (let i = 0; i < 12; i++){ c += ABC[r[i] % 32]; if (i % 4 === 3 && i < 11) c += '-'; } return (APP.codePrefix || 'MT') + '-' + c; };
  const cleanCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').trim();
  let code = localStorage.getItem(CODE_KEY);
  if (!code){ code = makeCode(); try { localStorage.setItem(CODE_KEY, code); } catch(e){} }
  let meta; try { meta = JSON.parse(localStorage.getItem(SYNC_KEY) || '{}'); } catch(e){ meta = {}; }
  meta.photos = meta.photos || {};
  const saveMeta = () => { try { localStorage.setItem(SYNC_KEY, JSON.stringify(meta)); } catch(e){} };
  let fbp = null, timer = null, busy = false, again = false, lastSent = null, lastError = '';

  function ready(){
    if (fbp) return fbp;
    fbp = (async () => {
      const [{initializeApp}, auth, fs] = await Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')]);
      const app = initializeApp(FB);
      const a = auth.getAuth(app);
      if (!a.currentUser) await auth.signInAnonymously(a);
      return {fs, db: fs.getFirestore(app)};
    })();
    fbp.catch(() => { fbp = null; });
    return fbp;
  }
  /* fotos vão em documentos separados (limite de tamanho do Firestore) */
  function ensurePhotoIds(){
    let changed = false;
    state.progressPhotos.forEach(p => { if (p && !p.id){ p.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); changed = true; } });
    if (changed) localStorage.setItem(KEY, JSON.stringify(state));
  }
  function slimState(){
    const copy = JSON.parse(JSON.stringify(state));
    copy.progressPhotos = (copy.progressPhotos || []).map(p => ({id:p.id, position:p.position, date:p.date}));
    return JSON.stringify(copy);
  }
  async function upload(){
    if (busy){ again = true; return; }
    ensurePhotoIds();
    const body = slimState();
    const photoIds = state.progressPhotos.map(p => p.id);
    const photosPending = photoIds.some(id => !meta.photos[id]) || Object.keys(meta.photos).some(id => !photoIds.includes(id));
    if (body === lastSent && !photosPending) return;
    busy = true; draw();
    try {
      const {fs, db} = await ready();
      const ref = fs.doc(db, 'backups', code);
      for (const p of state.progressPhotos){
        if (meta.photos[p.id]) continue;
        await fs.setDoc(fs.doc(db, 'backups', code, 'photos', p.id), {position:p.position, date:p.date, data:p.data});
        meta.photos[p.id] = 1; saveMeta();
      }
      for (const id of Object.keys(meta.photos)){
        if (photoIds.includes(id)) continue;
        await fs.deleteDoc(fs.doc(db, 'backups', code, 'photos', id));
        delete meta.photos[id]; saveMeta();
      }
      await fs.setDoc(ref, {app: APP.slug || '', name: APP.name || '', updatedAt: fs.serverTimestamp(), state: body});
      lastSent = body; meta.last = Date.now(); lastError = ''; saveMeta();
    } catch(e){
      lastError = navigator.onLine === false ? 'offline' : 'error';
      clearTimeout(timer); timer = setTimeout(upload, 60000);
    }
    busy = false; draw();
    if (again){ again = false; schedule(); }
  }
  function schedule(){ clearTimeout(timer); timer = setTimeout(upload, 3000); }

  async function restore(){
    const input = $('acCodeInput'), other = cleanCode(input && input.value);
    if (!other || other.length < 10){ acStatus(tr('Digite o código de recuperação completo.'), 'err'); return; }
    acStatus(tr('Buscando backup…'), 'busy');
    try {
      const {fs, db} = await ready();
      const snap = await fs.getDoc(fs.doc(db, 'backups', other));
      if (!snap.exists()){ acStatus(tr('Código não encontrado. Confira e tente de novo.'), 'err'); return; }
      if (!confirm(tr('Substituir os dados deste iPhone pelo backup desse código?'))){ draw(); return; }
      const data = JSON.parse(snap.data().state);
      const photos = await fs.getDocs(fs.collection(db, 'backups', other, 'photos'));
      const byId = {}; photos.forEach(d => byId[d.id] = d.data());
      data.progressPhotos = (data.progressPhotos || []).filter(p => byId[p.id]).map(p => ({...p, data: byId[p.id].data}));
      state = data; normalizeState(); localStorage.setItem(KEY, JSON.stringify(state));
      code = other; localStorage.setItem(CODE_KEY, code);
      meta = {photos: Object.fromEntries(data.progressPhotos.map(p => [p.id, 1])), last: Date.now()}; saveMeta();
      lastSent = slimState();
      renderAll(); draw(); toast(tr('Dados restaurados da nuvem'));
    } catch(e){ acStatus(tr('Não consegui buscar o backup agora.'), 'err'); }
  }

  function acStatus(msg, kind){ const el = $('acStatus'); if (el){ el.textContent = msg; el.dataset.kind = kind || ''; } }
  const fmtTime = t => new Date(t).toLocaleString(LOCALE, {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'});
  function draw(){
    let card = $('autoCloudCard');
    if (!card){
      const gh = $('cloudCard'); if (gh) gh.hidden = true;
      card = document.createElement('section'); card.className = 'card cloud-card'; card.id = 'autoCloudCard';
      card.innerHTML = `<div class="row-between"><span class="label">${tr('BACKUP NA NUVEM')}</span><span class="cloud-dot" aria-hidden="true"></span></div>
        <p class="cloud-status" id="acStatus" aria-live="polite"></p>
        <p class="muted">${tr('Seus treinos são salvos automaticamente. Guarde este código: ele traz tudo de volta se você trocar de celular.')}</p>
        <div class="recovery-code" id="acCode"></div>
        <details class="ac-restore"><summary>${tr('Trocou de celular? Restaurar com um código')}</summary>
          <label class="field">${tr('CÓDIGO DE RECUPERAÇÃO')}<input id="acCodeInput" type="text" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="${(APP.codePrefix||'MT')}-XXXX-XXXX-XXXX"></label>
          <button type="button" class="btn full" id="acRestore">${tr('Restaurar')}</button>
        </details>`;
      const host = $('historyDashboard'); host.parentNode.insertBefore(card, host.nextSibling);
      $('acRestore').addEventListener('click', restore);
    }
    $('acCode').textContent = code;
    if (busy) acStatus(tr('Salvando na nuvem…'), 'busy');
    else if (lastError === 'offline') acStatus(tr('Sem internet. O backup sai quando a conexão voltar.'), 'err');
    else if (lastError) acStatus(tr('Não foi possível salvar agora. Vou tentar de novo.'), 'err');
    else acStatus(meta.last ? tr('Último backup: ') + fmtTime(meta.last) : tr('Preparando o primeiro backup…'), meta.last ? 'ok' : 'busy');
  }

  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer){ clearTimeout(timer); upload(); } });
  window.addEventListener('online', schedule);
  const prev = window.cloudSchedule;
  window.cloudSchedule = () => { prev && prev(); schedule(); };
  schedule();
  return {draw};
})();


/* ================================================================
   MEDALHAS — coleção, tela "Sobre mim" e comemoração
   Regras:
   • Uma medalha só aparece como conquistada DEPOIS da comemoração.
   • A comemoração só acontece com a pessoa usando o app (após um toque).
   • Várias medalhas novas aparecem uma de cada vez.
   ================================================================ */
const medals = (() => {
  const EN_IMG = /^(total|month|year|legs|back|chest|anniv|xpr|first|perfect)-/;
  const img = (id, pic) => { const f = pic || id; return ASSETS + 'medals/' + f + (LANG === 'en' && EN_IMG.test(f) ? '-en' : '') + '.webp'; };
  const pic = m => img(m.id, m.pic);
  const times = m => m.repeat ? (state.medalCounts[m.id] || 0) : 0;
  const FIRST_WORD = LANG === 'en'
    ? {segunda: 'Back', terca: 'Chest', quarta: 'Legs', quinta: 'Mid-back', sexta: 'Upper body', sabado: 'Core'}
    : {segunda: 'Costas', terca: 'Peito', quarta: 'Pernas', quinta: 'Dorsais', sexta: 'Superiores', sabado: 'Core'};
  const SEASONS = ['inverno', 'primavera', 'verao', 'outono'];
  const SEASON_NAME = {inverno: tr('Inverno'), primavera: tr('Primavera'), verao: tr('Verão'), outono: tr('Outono')};
  // estação do hemisfério norte; o inverno (dez–fev) leva o ano em que termina
  const seasonOf = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return m === 12 ? ['inverno', y + 1] : m <= 2 ? ['inverno', y] : [SEASONS[Math.floor(m / 3)], y]; };
  const MONTH_NAMES = LANG === 'en'
    ? ['January','February','March','April','May','June','July','August','September','October','November','December']
    : ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  const MUSCLE_DAYS = {legs: ['quarta'], back: ['segunda','quinta'], chest: ['terca','sexta']};
  const MUSCLE_WORD = {legs: tr('Pernas'), back: tr('Costas'), chest: tr('Peito')};

  /* -------- estatísticas a partir dos registros -------- */
  function stats(){
    const days = {}; // data -> Set(dayId)
    const add = (date, dayId) => { if (!date) return; (days[date] = days[date] || new Set()).add(dayId || ''); };
    state.exerciseHistory.forEach(x => { if (x && x.date && (x.sets || []).some(s => s && (s.weight || s.reps))) add(x.date, String(x.key || '').split('_')[0]); });
    state.completedDayDates.forEach(x => add(x && x.date, x && x.dayId));
    const dates = Object.keys(days).sort();
    const isSunday = k => new Date(k + 'T12:00:00').getDay() === 0;
    const step = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dateKey(d); };
    // sequência: domingo é descanso e não quebra a sequência
    let best = 0, run = 0, bestStreaks = 0, inRecord = false;
    if (dates.length){
      for (let k = dates[0]; k <= dates[dates.length - 1]; k = step(k, 1)){
        if (isSunday(k)) continue;
        if (days[k]){
          run++;
          if (run > best){ if (best >= 7 && !inRecord){ bestStreaks++; inRecord = true; } best = run; }
        } else { run = 0; inRecord = false; }
      }
    }
    let current = 0, k = todayKey();
    if (!days[k]) k = step(k, -1);
    for (let guard = 0; guard < 2000; guard++, k = step(k, -1)){
      if (isSunday(k)) continue;
      if (days[k]) current++; else break;
    }
    // volume (peso × repetições) e recordes
    let volume = 0, records = 0, early = false, night = false;
    const bestBy = {}, prBy = {}, dayVol = {}, monthRec = {};
    [...state.exerciseHistory].filter(x => x && x.date).sort((a,b) => a.date.localeCompare(b.date)).forEach(x => {
      const [dayId, n] = String(x.key || '').split('_'), w = WORKOUTS.find(d => d.id === dayId), ex = w && w.exercises[Number(n)];
      const planReps = ex ? parseInt(ex.reps, 10) || 10 : 10;
      let top = 0;
      (x.sets || []).forEach(s => {
        if (!s) return;
        const kg = parseFloat(String(s.weight || '').replace(',', '.'));
        if (kg > 0){ const v = kg * (parseInt(s.reps, 10) || planReps); volume += v; dayVol[x.date] = (dayVol[x.date] || 0) + v; top = Math.max(top, kg); }
        if (s.t){ const h = new Date(s.t).getHours(); if (h < 7) early = true; if (h >= 21) night = true; }
      });
      if (top > 0){
        if (bestBy[x.key] !== undefined && top > bestBy[x.key]){ records++; prBy[x.key] = (prBy[x.key] || 0) + 1; const mk = x.date.slice(0, 7); monthRec[mk] = (monthRec[mk] || 0) + 1; }
        bestBy[x.key] = Math.max(bestBy[x.key] || 0, top);
      }
    });
    // meses, anos, semanas perfeitas, volta depois de pausa
    const perMonth = {};
    dates.forEach(d => { const m = d.slice(0, 7); perMonth[m] = (perMonth[m] || 0) + 1; });
    const fullYears = [];
    for (let y = 2026; y <= new Date().getFullYear(); y++){
      if (Array.from({length:12}, (_, i) => perMonth[y + '-' + pad(i+1)] || 0).every(n => n >= 8)) fullYears.push(y);
    }
    let perfectWeeks = 0;
    const weeks = {};
    dates.forEach(d => { const dt = new Date(d + 'T12:00:00'); if (dt.getDay() === 0) return; dt.setDate(dt.getDate() - ((dt.getDay() + 6) % 7)); const wk = dateKey(dt); weeks[wk] = (weeks[wk] || 0) + 1; });
    Object.values(weeks).forEach(n => { if (n >= 6) perfectWeeks++; });
    let comeback = false;
    for (let i = 1; i < dates.length; i++){
      if ((new Date(dates[i] + 'T12:00:00') - new Date(dates[i-1] + 'T12:00:00')) / 864e5 >= 14) comeback = true;
    }
    const muscle = {};
    Object.entries(MUSCLE_DAYS).forEach(([m, ids]) => { muscle[m] = dates.filter(d => ids.some(id => days[d].has(id))).length; });
    // dia monstro, recorde de volume e volume por mês
    const volDates = Object.keys(dayVol).sort(), monthVol = {};
    let monsterX = 0, volRecords = 0, sum = 0, top = 0;
    volDates.forEach((d, i) => {
      const v = dayVol[d];
      if (i >= 5){ monsterX = Math.max(monsterX, Math.floor(v / (sum / i))); if (v > top) volRecords++; }
      sum += v; top = Math.max(top, v);
      monthVol[d.slice(0, 7)] = (monthVol[d.slice(0, 7)] || 0) + v;
    });
    // aniversário de treino (anos completos desde o primeiro treino)
    let years = 0;
    if (dates[0]){ const a = new Date(dates[0] + 'T12:00:00'), t = new Date(todayKey() + 'T12:00:00'); years = t.getFullYear() - a.getFullYear() - ((t.getMonth() * 100 + t.getDate()) < (a.getMonth() * 100 + a.getDate()) ? 1 : 0); }
    const perSeason = {}, mmdd = new Set(), dayIds = new Set();
    dates.forEach(d => { const [k, y] = seasonOf(d); perSeason[k + '-' + y] = (perSeason[k + '-' + y] || 0) + 1; mmdd.add(d); days[d].forEach(id => dayIds.add(id)); });
    return {workouts: dates.length, best, current, volume, records, early, night, perMonth, fullYears, perfectWeeks, comeback, muscle,
            photos: state.progressPhotos.length, first: dates[0] || null, days, prBy, monsterX, volRecords, bestStreaks, years,
            perSeason, trainedOn: mmdd, dayIds, monthVol, monthRec};
  }

  /* -------- catálogo -------- */
  const fmtN = n => Number(n).toLocaleString(LOCALE);
  function catalog(st){
    const list = [];
    const fam = (family, title, items) => list.push({family, title, items});
    fam('streak', tr('Sequência de dias'), [3,7,14,30,60,100,180,365,500,730,1000].map(n => ({id: 'streak-' + n, title: tr('{n} dias seguidos', {n}), desc: tr('Treine {n} dias seguidos. O domingo é descanso e não quebra a sequência.', {n}), cur: st.best, goal: n})));
    fam('total', tr('Total de treinos'), [1,10,25,50,100,250,500,1000].map(n => ({id: 'total-' + n, title: n === 1 ? tr('Primeiro treino') : tr('{n} treinos', {n}), desc: n === 1 ? tr('Registre o seu primeiro treino.') : tr('Complete {n} treinos.', {n}), cur: st.workouts, goal: n})));
    fam('volume', tr('Peso levantado'), [[10e3,'10k'],[50e3,'50k'],[100e3,'100k'],[250e3,'250k'],[500e3,'500k'],[1e6,'1m'],...[2,3,4,5,6,7,8,9,10,15,20,25,30,40,50].map(x => [x * 1e6, x + 'm'])].map(([n, l]) => ({id: 'vol-' + l, title: tr('{n} lb levantadas', {n: l === '1m' ? tr('1 milhão de') : n > 1e6 ? tr('{x} milhões de', {x: n / 1e6}) : fmtN(n)}), desc: tr('Some {n} lb levantadas (peso × repetições).', {n: fmtN(n)}), cur: Math.round(st.volume), goal: n})));
    const near = arr => { const i = arr.findIndex(m => m.cur < m.goal && !state.medals[m.id]); return i < 0 ? arr : arr.slice(0, Math.max(i + 2, 8)); };
    list.forEach(f => { if (f.family === 'streak' || f.family === 'volume') f.items = near(f.items); });
    fam('records', tr('Recordes pessoais'), [1,10,25,50,100].map(n => ({id: 'pr-' + n, title: n === 1 ? tr('Primeiro recorde') : tr('{n} recordes', {n}), desc: tr('Supere a sua melhor carga em um exercício.') + (n > 1 ? ' ' + tr('Faça isso {n} vezes.', {n}) : ''), cur: st.records, goal: n})));
    // desafio do mês: do primeiro mês com treino até o mês atual
    const now = new Date(), months = [];
    const start = st.first ? new Date(st.first + 'T12:00:00') : now;
    for (let d = new Date(start.getFullYear(), start.getMonth(), 1); d <= now; d.setMonth(d.getMonth() + 1)){
      const y = d.getFullYear(), m = d.getMonth();
      if (y < 2026 || (y === 2026 && m < 10) || y > 2029) continue;
      const key = y + '-' + pad(m+1), mName = MONTH_NAMES[m].toLowerCase() + ' ' + y;
      // até dezembro de 2026: 16 dias; depois o desafio muda a cada mês (dias, recordes ou peso levantado)
      const kind = key <= '2026-12' ? 0 : (y * 12 + m) % 3;
      const ch = [
        {desc: tr('Treine 16 dias em {m}.', {m: mName}), cur: st.perMonth[key] || 0, goal: 16, kind: 'days'},
        {desc: tr('Bata 5 recordes pessoais em {m}.', {m: mName}), cur: st.monthRec[key] || 0, goal: 5, kind: 'records'},
        {desc: tr('Levante {n} lb em {m} (peso × repetições).', {n: fmtN(50000), m: mName}), cur: Math.round(st.monthVol[key] || 0), goal: 50000, kind: 'volume'},
      ][kind];
      months.push({id: 'month-' + key, title: MONTH_NAMES[m] + ' ' + y, ...ch, expired: key < todayKey().slice(0, 7)});
    }
    fam('month', tr('Desafio do mês'), months.reverse());
    fam('muscle', tr('Dias de treino'), ['legs','back','chest'].flatMap(m => [10,25,50,100].map(n => ({id: m + '-' + n, title: MUSCLE_WORD[m] + ' ×' + n, desc: tr('Faça {n} treinos de {m}.', {n, m: MUSCLE_WORD[m].toLowerCase()}), cur: st.muscle[m], goal: n}))));
    // primeira vez em cada dia de treino
    fam('first', tr('Primeira vez'), WORKOUTS.filter(d => FIRST_WORD[d.id]).map(d => ({id: 'first-' + d.id, title: tr('Primeiro treino de {m}', {m: FIRST_WORD[d.id].toLowerCase()}),
      desc: tr('Faça o seu primeiro treino de {m}.', {m: FIRST_WORD[d.id].toLowerCase()}), cur: st.dayIds.has(d.id) ? 1 : 0, goal: 1})));
    // recordes por exercício: cada novo recorde sobe um nível (até 12)
    const xpr = [];
    WORKOUTS.forEach(d => d.exercises.forEach((ex, i) => {
      const n = st.prBy[d.id + '_' + i] || 0; if (!n) return;
      const lv = Math.min(n, 12);
      xpr.push({id: 'xpr-' + d.id + '_' + i, pic: 'xpr-' + lv, title: ex.name + ' · ' + tr('Nível {n}', {n: lv}), level: lv, ex: ex.name,
        desc: tr('Cada novo recorde neste exercício sobe um nível.'), cur: n, goal: 1, repeat: true});
    }));
    fam('xpr', tr('Recordes por exercício'), xpr);
    // aniversário de treino: mostra até o próximo
    fam('anniv', tr('Aniversário de treino'), Array.from({length: Math.min(20, st.years + 1)}, (_, i) => i + 1).map(n => ({id: 'anniv-' + n,
      title: n === 1 ? tr('1 ano de treino') : tr('{n} anos de treino', {n}), desc: tr('Complete {n} de treino desde o seu primeiro registro.', {n: n === 1 ? tr('1 ano') : tr('{n} anos', {n})}), cur: st.years, goal: n})));
    // estações: 30 dias de treino na estação (do primeiro treino até a estação atual)
    const seasons = [], [curS, curY] = seasonOf(todayKey()), firstS = st.first ? seasonOf(st.first) : [curS, curY];
    const sIdx = (k, y) => y * 4 + SEASONS.indexOf(k);
    for (let i = sIdx(...firstS); i <= sIdx(curS, curY); i++){
      const k = SEASONS[((i % 4) + 4) % 4], yy = Math.floor(i / 4);
      if (yy < 2026 || yy > 2030) continue;
      seasons.push({id: 'season-' + k + '-' + yy, title: SEASON_NAME[k] + ' ' + yy, desc: tr('Treine 30 dias nesta estação ({s} {y}).', {s: SEASON_NAME[k].toLowerCase(), y: yy}),
        cur: st.perSeason[k + '-' + yy] || 0, goal: 30, expired: i < sIdx(curS, curY)});
    }
    fam('season', tr('Estações'), seasons.reverse());
    // datas especiais e de saúde: aparecem no ano atual (e nos anteriores se conquistadas)
    const bday = state.birthday ? state.birthday.slice(5) : '';
    const DATES = [
      ['special-natal', '12-25', tr('Natal'), tr('Treine no dia de Natal.')],
      ['special-anonovo', '01-01', tr('Ano Novo'), tr('Treine no primeiro dia do ano.')],
      ...(bday ? [['special-aniver', bday, tr('Aniversário'), tr('Treine no dia do seu aniversário.')]] : []),
      ['health-saude', '04-07', tr('Dia Mundial da Saúde'), tr('Treine em 7 de abril, Dia Mundial da Saúde.')],
      ['health-edfisica', '09-01', tr('Dia da Educação Física'), tr('Treine em 1º de setembro, Dia do Profissional de Educação Física.')],
      ['health-coracao', '09-29', tr('Dia do Coração'), tr('Treine em 29 de setembro, Dia Mundial do Coração.')],
    ];
    const dated = [], thisY = now.getFullYear();
    for (let yy = 2026; yy <= Math.min(2030, thisY); yy++) DATES.forEach(([base, md, name, desc]) => {
      const id = base + '-' + yy, done = st.trainedOn.has(yy + '-' + md);
      if (!done && !state.medals[id] && yy + '-' + md < todayKey()) return;
      dated.push({id, title: name + ' ' + yy, desc, cur: done ? 1 : 0, goal: 1, expired: yy + '-' + md < todayKey()});
    });
    fam('dates', tr('Datas especiais'), dated.reverse());
    // mês perfeito: todos os dias de segunda a sábado do mês (mês atual + meses já conquistados)
    const perfect = [];
    for (let d = new Date(2026, 10, 1); d <= now && d.getFullYear() <= 2029; d.setMonth(d.getMonth() + 1)){
      const yy = d.getFullYear(), mm = d.getMonth(), key = yy + '-' + pad(mm + 1), id = 'perfect-' + key;
      const isCur = key === todayKey().slice(0, 7);
      if (!isCur && !state.medals[id]) continue;
      let goal = 0, cur = 0;
      for (let x = new Date(yy, mm, 1); x.getMonth() === mm; x.setDate(x.getDate() + 1)){
        if (x.getDay() === 0) continue; goal++; if (st.days[dateKey(x)]) cur++;
      }
      perfect.push({id, title: tr('Mês perfeito') + ' · ' + MONTH_NAMES[mm] + ' ' + yy, desc: tr('Treine todos os dias de segunda a sábado de {m}.', {m: MONTH_NAMES[mm].toLowerCase() + ' ' + yy}), cur, goal});
    }
    fam('perfect', tr('Mês perfeito'), perfect.reverse());
    const y = now.getFullYear();
    fam('special', tr('Especiais'), [
      {id: 'monster-2', title: tr('Dia monstro 2×'), desc: tr('Levante no mesmo dia {n}× o peso da sua média diária.', {n: 2}), cur: st.monsterX, goal: 2},
      {id: 'monster-3', title: tr('Dia monstro 3×'), desc: tr('Levante no mesmo dia {n}× o peso da sua média diária.', {n: 3}), cur: st.monsterX, goal: 3},
      {id: 'monster-4', title: tr('Dia monstro 4×'), desc: tr('Levante no mesmo dia {n}× o peso da sua média diária.', {n: 4}), cur: st.monsterX, goal: 4},
      {id: 'volrecord', title: tr('Recorde de volume'), desc: tr('Levante mais peso em um dia do que em qualquer dia anterior.'), cur: st.volRecords, goal: 1, repeat: true},
      {id: 'beststreak', title: tr('Nova melhor sequência'), desc: tr('Passe a sua maior sequência de dias (a partir de 7 dias).'), cur: st.bestStreaks, goal: 1, repeat: true},
      {id: 'week', title: tr('Semana perfeita'), desc: tr('Treine os 6 dias de uma semana, de segunda a sábado.'), cur: st.perfectWeeks, goal: 1, repeat: true},
      {id: 'year-' + y, title: tr('Ano completo') + ' ' + y, desc: tr('Treine pelo menos 8 dias em todos os meses de {y}.', {y}), cur: st.fullYears.includes(y) ? 1 : 0, goal: 1},
      {id: 'early', title: tr('Treino cedo'), desc: tr('Registre uma série antes das 7h da manhã.'), cur: st.early ? 1 : 0, goal: 1},
      {id: 'night', title: tr('Coruja'), desc: tr('Registre uma série depois das 21h.'), cur: st.night ? 1 : 0, goal: 1},
      {id: 'comeback', title: tr('De volta!'), desc: tr('Volte a treinar depois de 2 semanas parado.'), cur: st.comeback ? 1 : 0, goal: 1},
      {id: 'photo', title: tr('Primeira foto'), desc: tr('Salve a sua primeira foto de evolução.'), cur: st.photos, goal: 1},
    ]);
    st.fullYears.filter(v => v !== y).forEach(v => list[list.length - 1].items.push({id: 'year-' + v, title: tr('Ano completo') + ' ' + v, desc: '', cur: 1, goal: 1}));
    return list;
  }

  /* -------- conquistas e fila -------- */
  state.medals = state.medals || {};
  state.medalQueue = state.medalQueue || [];
  state.medalCounts = state.medalCounts || {};
  const owned = id => !!state.medals[id] && !state.medalQueue.includes(id);

  // medalhas ganhas agora (depois da abertura do app) são mostradas na hora; as acumuladas, uma por dia
  let booted = false; const fresh = new Set();
  function evaluate(){
    const st = stats(); let changed = false;
    catalog(st).forEach(f => f.items.forEach(m => {
      if (m.cur >= m.goal && !state.medals[m.id]){ state.medals[m.id] = todayKey(); state.medalQueue.push(m.id); if (booted) fresh.add(m.id); if (m.repeat) state.medalCounts[m.id] = m.cur; changed = true; }
      else if (m.repeat && m.cur > (state.medalCounts[m.id] || 0)){
        // conquistou de novo: comemora outra vez
        if (state.medalCounts[m.id] && !state.medalQueue.includes(m.id)){ state.medalQueue.push(m.id); state.medals[m.id] = todayKey(); if (booted) fresh.add(m.id); }
        state.medalCounts[m.id] = m.cur; changed = true;
      }
    }));
    if (changed) persist();
    return st;
  }
  function find(id){
    const st = stats();
    for (const f of catalog(st)) for (const m of f.items) if (m.id === id) return {...m, st};
    return null;
  }

  /* -------- som de conquista (sino de cristal em acorde) -------- */
  let actx = null;
  function chime(){
    try {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      actx = actx || new A(); if (actx.state !== 'running') actx.resume();
      const t0 = actx.currentTime + 0.02, out = actx.createGain(); out.gain.value = 0.55;
      const delay = actx.createDelay(); delay.delayTime.value = 0.19;
      const fb = actx.createGain(); fb.gain.value = 0.32; const wet = actx.createGain(); wet.gain.value = 0.35;
      out.connect(actx.destination); out.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(actx.destination);
      const bell = (f, t, v, dur) => {
        [[1, 1], [2.01, 0.35], [3.02, 0.12], [4.17, 0.06]].forEach(([mul, amp]) => {
          const o = actx.createOscillator(), g = actx.createGain();
          o.type = 'sine'; o.frequency.value = f * mul;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v * amp, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur / mul ** 0.3);
          o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.1);
        });
      };
      // pad suave
      [261.63, 392.0].forEach(f => { const o = actx.createOscillator(), g = actx.createGain(); o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.06, t0 + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.2);
        o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + 2.3); });
      // arpejo dó maior subindo, e o acorde final
      [1046.5, 1318.5, 1568.0, 2093.0].forEach((f, i) => bell(f, t0 + 0.11 * i, 0.22, 1.6));
      [1046.5, 1318.5, 1568.0, 2093.0, 2637.0].forEach(f => bell(f, t0 + 0.62, 0.10, 2.4));
    } catch(e){}
  }

  /* -------- fogos atrás da medalha -------- */
  function fireworks(canvas){
    /* faíscas finas, só no tom dourado do app, discretas */
    const ctx = canvas.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = canvas.width = canvas.offsetWidth * dpr, H = canvas.height = canvas.offsetHeight * dpr;
    const parts = [], cx = W / 2, cy = H * 0.40;
    const burst = (x, y, n, speed) => { for (let i = 0; i < n; i++){ const a = Math.random() * Math.PI * 2, v = (0.55 + Math.random() * 0.6) * speed * dpr;
      parts.push({x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, decay: 0.012 + Math.random() * 0.01, w: (0.5 + Math.random() * 0.5) * dpr, l: 200 + Math.random() * 35}); } };
    let t = 0, alive = true, raf;
    const schedule = [[0, cx, cy, 46, 4.2], [26, cx - W * 0.26, cy - H * 0.13, 26, 3], [40, cx + W * 0.26, cy - H * 0.15, 26, 3], [70, cx, cy - H * 0.22, 30, 3.4]];
    function frame(){
      if (!alive) return;
      t++;
      schedule.forEach(([at, x, y, n, sp]) => { if (t === at) burst(x, y, n, sp); });
      if (t > 90 && t % 24 === 0) burst(cx + (Math.random() - .5) * W * 0.6, cy + (Math.random() - .5) * H * 0.3, 10, 2);
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = 'round';
      for (let i = parts.length - 1; i >= 0; i--){
        const p = parts[i]; p.px = p.x; p.py = p.y;
        p.x += p.vx; p.y += p.vy; p.vy += 0.025 * dpr; p.vx *= 0.975; p.vy *= 0.975; p.life -= p.decay;
        if (p.life <= 0){ parts.splice(i, 1); continue; }
        ctx.strokeStyle = `hsla(36, 80%, ${70 + p.life * 15}%, ${p.life * 0.55})`;
        ctx.lineWidth = p.w;
        ctx.beginPath(); ctx.moveTo(p.x - p.vx * 3, p.y - p.vy * 3); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    }
    frame();
    return () => { alive = false; cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); };
  }

  /* -------- medalha 3D: camadas de espessura, brilho que segue o dedo e verso com informações -------- */
  function feat(m){
    const n = (m.id.match(/-(\d+)$/) || [])[1], id = m.id;
    if (id.startsWith('streak-')) return tr('{n} dias seguidos de treino', {n});
    if (id.startsWith('total-')) return n === '1' ? tr('Primeiro treino concluído') : tr('{n} treinos concluídos', {n});
    if (id.startsWith('vol-')) return m.title;
    if (id.startsWith('pr-')) return n === '1' ? tr('Primeiro recorde pessoal') : tr('{n} recordes pessoais batidos', {n});
    if (id.startsWith('month-')) return m.kind === 'records' ? tr('5 recordes em {m}', {m: m.title.toLowerCase()}) : m.kind === 'volume' ? tr('{n} lb levantadas em {m}', {n: fmtN(50000), m: m.title.toLowerCase()}) : tr('16 dias de treino em {m}', {m: m.title.toLowerCase()});
    if (id.startsWith('anniv-')) return n === '1' ? tr('1 ano de treino completo') : tr('{n} anos de treino completos', {n});
    if (id.startsWith('season-')) return tr('30 dias de treino · {s}', {s: m.title});
    if (id.startsWith('special-') || id.startsWith('health-')) return tr('Treinou em {d}', {d: m.title});
    if (id.startsWith('xpr-')) return tr('{e}: {n} recordes batidos', {e: m.ex, n: m.cur});
    if (id.startsWith('first-')) return m.title;
    if (id.startsWith('perfect-')) return tr('Todos os dias de {m} treinados', {m: m.title.split(' · ').pop().toLowerCase()});
    if (id.startsWith('monster-')) return tr('{n}× a média diária em um só dia', {n: id.slice(8)});
    if (id === 'volrecord') return times(m) > 1 ? tr('{n} recordes de volume em um dia', {n: times(m)}) : tr('Maior volume em um dia');
    if (id === 'beststreak') return times(m) > 1 ? tr('Superou a melhor sequência {n} vezes', {n: times(m)}) : tr('Superou a melhor sequência');
    if (/^(legs|back|chest)-/.test(id)) return tr('{n} treinos de {m}', {n, m: MUSCLE_WORD[id.split('-')[0]].toLowerCase()});
    if (id.startsWith('year-')) return tr('Todos os meses de {y} treinados', {y: id.slice(5)});
    return {week: (state.medalCounts.week || 1) > 1 ? tr('{n} semanas de treino completas', {n: state.medalCounts.week}) : tr('1 semana de treino completa'),
      early: tr('Treinou antes das 7h da manhã'), night: tr('Treinou depois das 21h'), comeback: tr('Voltou a treinar depois de 2 semanas'),
      photo: tr('Primeira foto de evolução')}[id] || m.title;
  }
  /* formato do verso de cada medalha (ouro liso, para a frase gravada) */
  // verso: mesmo formato da joia da frente (número de lados da lapidação)
  function backShape(id){
    if (id.startsWith('year-')) return 'g16';
    if (/^(vol-|anniv-|monster-)/.test(id) || id === 'volrecord') return 'g12';
    if (/^(total-|xpr-)/.test(id)) return 'g10';
    if (/^(month-|perfect-|legs-|back-|chest-|first-)/.test(id)) return 'g6';
    if (id.startsWith('pr-')) return 'g5';
    return 'g8';
  }
  function coinHTML(src, m, has, when){
    const layers = Array.from({length: 10}, (_, i) => `<img class="coin-layer" src="${src}" alt="" style="transform:translateZ(${-(i+1) * 1.6}px);filter:brightness(${0.55 - i * 0.03}) saturate(.6)">`).join('');
    const backText = has
      ? `<span>MY TRAINING</span><b>${esc(feat(m))}</b>${when ? `<em>${esc(when)}</em>` : ''}<i>${esc(APP.name || 'John Dantas')}</i>`
      : `<span>MY TRAINING</span><b>${esc(m.title)}</b><em>${esc(tr('Progresso: {a} de {b}', {a: fmtN(Math.min(m.cur, m.goal)), b: fmtN(m.goal)}))}</em>`;
    return `<div class="coin">${layers}
      <div class="coin-back shape-${backShape(m.id)}"><img src="${ASSETS}medals/back-${backShape(m.id)}.webp" alt=""><div class="coin-back-text">${backText}</div></div>
      <img class="coin-face" src="${src}" alt="">
      <div class="coin-glare" style="-webkit-mask-image:url('${src}');mask-image:url('${src}')"></div></div>`;
  }
  /* Toda a rotação é feita em JavaScript (sem animação de CSS), o que funciona igual no Safari do iPhone.
     • entrada: vem de trás girando  • parada: de tempos em tempos dá uma volta inteira
     • arrastar: gira com o dedo e continua girando com o embalo  • toque: vira a medalha */
  function makeDraggable(stage, entrance){
    const coin = stage.querySelector('.coin');
    let rx = 0, ry = entrance ? -1080 : 0, z = entrance ? -1200 : 0, sc = entrance ? 0.4 : 1;
    let vel = 0, dragging = false, moved = 0, sx = 0, sy = 0, startRy = 0, lastX = 0, lastT = 0;
    let mode = entrance ? 'enter' : 'idle', anim = null, idleSince = performance.now(), raf;
    const ease = t => 1 - Math.pow(1 - t, 3);
    const apply = () => {
      const tf = `translateZ(${z}px) scale(${sc}) rotateX(${rx}deg) rotateY(${ry}deg)`;
      coin.style.webkitTransform = tf; coin.style.transform = tf;
      const f = ((ry % 360) + 540) % 360 - 180;
      coin.style.setProperty('--gx', (50 + f * 0.9) + '%');
    };
    const tween = (to, ms, done) => { anim = {from: ry, to, start: performance.now(), ms, done}; mode = 'tween'; };
    const nearest = v => Math.round(v / 180) * 180;
    const loop = now => {
      if (mode === 'enter'){
        const k = Math.min(1, (now - idleSince) / 1500), e = ease(k);
        ry = -1080 * (1 - e); z = -1200 * (1 - e); sc = 0.4 + 0.6 * e;
        coin.style.opacity = Math.min(1, k * 4);
        if (k >= 1){ ry = 0; z = 0; sc = 1; mode = 'idle'; idleSince = now; }
      } else if (mode === 'tween'){
        const k = Math.min(1, (now - anim.start) / anim.ms);
        ry = anim.from + (anim.to - anim.from) * ease(k); rx *= 0.9;
        if (k >= 1){ ry = anim.to; mode = 'idle'; idleSince = now; anim.done && anim.done(); }
      } else if (mode === 'spin'){            // embalo depois de soltar o dedo
        ry += vel; vel *= 0.955; rx *= 0.92;
        if (Math.abs(vel) < 0.7){ tween(nearest(ry + vel * 6), 700); }
      } else if (mode === 'idle'){
        const t = (now - idleSince) / 1000, base = nearest(ry);
        rx = Math.sin(t * 0.9) * 4;
        if (t > 3.2){ tween(base + 360, 1800); }   // dá uma volta inteira sozinha
        else ry = base + Math.sin(t * 1.3) * 10;
      }
      apply();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const down = (x, y) => { if (mode === 'enter') return; dragging = true; mode = 'drag'; moved = 0; sx = x; sy = y; startRy = ry; lastX = x; lastT = performance.now(); vel = 0; };
    const move = (x, y) => {
      if (!dragging) return;
      moved = Math.max(moved, Math.abs(x - sx) + Math.abs(y - sy));
      const now = performance.now(), dx = x - lastX;
      if (now > lastT) vel = vel * 0.6 + (dx / 1.4) * 0.4 * (16 / Math.max(8, now - lastT));
      lastX = x; lastT = now;
      ry = startRy + (x - sx) / 1.4;
      rx = Math.max(-35, Math.min(35, -(y - sy) / 3));
    };
    const up = () => {
      if (!dragging) return; dragging = false;
      if (moved < 8){ tween(nearest(ry) + 180, 750); return; }   // toque: vira
      if (Math.abs(vel) > 1.5){ mode = 'spin'; vel = Math.max(-40, Math.min(40, vel)); } else tween(nearest(ry), 600);
    };
    stage.addEventListener('pointerdown', e => { down(e.clientX, e.clientY); try { stage.setPointerCapture(e.pointerId); } catch(err){} });
    stage.addEventListener('pointermove', e => move(e.clientX, e.clientY));
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
    // iPhones mais antigos: eventos de toque
    if (!window.PointerEvent){
      stage.addEventListener('touchstart', e => { const t = e.touches[0]; down(t.clientX, t.clientY); }, {passive: true});
      stage.addEventListener('touchmove', e => { const t = e.touches[0]; move(t.clientX, t.clientY); e.preventDefault(); }, {passive: false});
      stage.addEventListener('touchend', up);
    }
    apply();
    return () => cancelAnimationFrame(raf);
  }

  /* -------- comemoração e detalhe -------- */
  let showing = false;
  function overlay(m, {celebrate, index, count, onClose}){
    const el = document.createElement('section');
    el.className = 'award' + (celebrate ? ' celebrate' : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    const has = owned(m.id) || celebrate;
    const when = state.medals[m.id] ? new Date(state.medals[m.id] + 'T12:00:00').toLocaleDateString(LOCALE, {day: 'numeric', month: 'long', year: 'numeric'}) : '';
    const repeat = m.repeat && !m.pic && times(m) > 1 ? ' ×' + times(m) : '';
    el.innerHTML = `
      <canvas class="award-fw"></canvas>
      <button type="button" class="award-x" aria-label="${tr('Fechar')}">✕</button>
      <div class="award-body">
        <div class="award-kick">${celebrate ? tr('NOVA CONQUISTA') : has ? tr('CONQUISTADA') : tr('AINDA NÃO CONQUISTADA')}</div>
        <div class="award-stage ${has ? '' : 'locked'}">${coinHTML(pic(m), m, has, when)}</div>
        <h3>${esc(m.title)}${repeat}</h3>
        <p>${esc(m.desc)}</p>
        <p class="award-when">${has ? (when ? tr('Conquistada em {d}', {d: when}) : '') : tr('Progresso: {a} de {b}', {a: fmtN(Math.min(m.cur, m.goal)), b: fmtN(m.goal)})}</p>
        ${celebrate ? `<button type="button" class="award-go">${tr('INCRÍVEL!')}</button>` : ''}
        <small>${tr('ARRASTE PARA GIRAR · TOQUE PARA VIRAR')}${count > 1 ? ' · ' + (index + 1) + ' ' + tr('de') + ' ' + count : ''}</small>
      </div>`;
    document.body.appendChild(el);
    const stopDrag = makeDraggable(el.querySelector('.award-stage'), celebrate);
    let stopFw = () => {};
    if (celebrate){
      chime();
      setTimeout(() => { if (el.isConnected) stopFw = fireworks(el.querySelector('.award-fw')); }, 900);
    }
    const close = () => { stopDrag(); stopFw(); el.classList.add('out'); setTimeout(() => { el.remove(); onClose && onClose(); }, 350); };
    el.querySelector('.award-x').addEventListener('click', close);
    const go = el.querySelector('.award-go'); if (go) go.addEventListener('click', close);
    return el;
  }

  /* Ritmo (09/12): medalha ganha agora aparece na hora. As acumuladas (ganhas antes e ainda
     não mostradas) saem uma por dia; primeiro as novas, depois as que se repetem. */
  function nextInQueue(){
    const q = state.medalQueue, f = q.find(id => fresh.has(id));
    if (f) return f;
    if (allToday()) return q[0];
    if (state.lastBacklog === todayKey()) return null;
    const isRep = id => !!state.medalCounts[id];
    return q.find(id => !isRep(id)) || q[0];
  }
  // dia de entregar todas as acumuladas de uma vez (config "deliverAllOn": "AAAA-MM-DD")
  function allToday(){ return !!(window.APP_CONFIG && APP_CONFIG.deliverAllOn === todayKey()); }
  function celebrateNext(){
    const id = state.medalQueue.length ? nextInQueue() : null;
    if (!id){ showing = false; return; }
    showing = true;
    const m = find(id) || {id, title: id, desc: '', cur: 1, goal: 1};
    if (!fresh.has(id)) state.lastBacklog = todayKey();
    state.medals[id] = todayKey(); persist();
    overlay(m, {celebrate: true, index: 0, count: 1, onClose: () => {
      state.medalQueue = state.medalQueue.filter(x => x !== id); fresh.delete(id); persist();
      showing = false; if (view === 'me') renderMe();
      // se ganhou mais de uma agora, mostra a próxima em seguida
      if (state.medalQueue.some(x => fresh.has(x)) || (allToday() && state.medalQueue.length)){ showing = true; setTimeout(() => celebrateNext(), 600); }
    }});
  }
  /* chamada depois de uma ação da pessoa (toque) */
  function check(){
    evaluate(); booted = true;
    if (showing || !state.medalQueue.length) return;
    if ($('splash') || $('todayIntro') || $('finishAsk') || $('calAsk') || $('nextAsk')) return;
    if (!nextInQueue()) return;
    showing = true; // evita abrir duas comemorações ao mesmo tempo
    setTimeout(() => celebrateNext(), 450);
  }
  // voltou para o app: espera o próximo toque para comemorar o que ficou guardado
  let waitTap = true;
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') waitTap = true; });
  document.addEventListener('pointerup', () => {
    if (!waitTap || $('splash') || $('todayIntro')) return;
    waitTap = false; check();
  }, true);

  /* -------- tela "Sobre mim" -------- */
  const sec = document.createElement('section');
  sec.className = 'view'; sec.id = 'view-me'; sec.hidden = true;
  document.querySelector('main').appendChild(sec);

  function renderMe(){
    const st = evaluate(), cat = catalog(st);
    const fixed = cat.flatMap(f => f.items).filter(m => !m.expired || owned(m.id));
    const got = fixed.filter(m => owned(m.id)).length;
    const hist = [...state.weightHistory].sort((a,b) => b.date.localeCompare(a.date))[0];
    const since = st.first ? new Date(st.first + 'T12:00:00').toLocaleDateString(LOCALE, {month: 'short', year: 'numeric'}) : '';
    const info = [since && tr('Treinando desde {d}', {d: since}), hist && (Math.round(hist.kg * 10) / 10).toLocaleString(LOCALE) + ' kg', state.heightCm && (state.heightCm / 100).toFixed(2).replace('.', LANG === 'en' ? '.' : ',') + ' m'].filter(Boolean).join(' · ');
    sec.innerHTML = `
      <div class="me-head">
        <div class="me-photo"><img src="${document.querySelector('.avatar img').getAttribute('src')}" alt=""></div>
        <div><span class="label gold">${tr('SOBRE MIM')}</span><h2>${esc(APP.name || 'John Dantas')}</h2><p class="muted">${esc(info)}</p></div>
      </div>
      <div class="me-stats">
        <div><b>${st.workouts}</b><span>${tr('TREINOS')}</span></div>
        <div><b>${st.current}${st.current ? '🔥' : ''}</b><span>${tr('DIAS SEGUIDOS')}</span></div>
        <div><b>${got}</b><span>${tr('MEDALHAS')}</span></div>
      </div>
      ${cat.map(f => f.items.length ? `
        <section class="me-fam">
          <div class="row-between"><span class="label">${esc(f.title)}</span><span class="label gold">${f.items.filter(m => owned(m.id)).length}/${f.items.length}</span></div>
          <div class="me-grid">${f.items.map(m => {
            const on = owned(m.id), rep = m.repeat && !m.pic && times(m) > 1 ? ' ×' + times(m) : '';
            return `<button type="button" class="me-medal ${on ? 'on' : 'off'}" data-medal="${m.id}">
              <img src="${pic(m)}" alt="" loading="lazy"><span>${esc(m.title)}${rep}</span>
              ${on ? '' : `<small>${state.medalQueue.includes(m.id) ? tr('chegando em breve') : m.expired ? tr('encerrado') : fmtN(Math.min(m.cur, m.goal)) + ' / ' + fmtN(m.goal)}</small>`}</button>`; }).join('')}
          </div>
        </section>` : '').join('')}`;
  }
  sec.addEventListener('click', e => {
    const b = e.target.closest('[data-medal]'); if (!b) return;
    const m = find(b.dataset.medal); if (m) overlay(m, {celebrate: false});
  });

  /* medalha mais recente (para o cartão na aba Progress) */
  function latest(){
    const st = stats(), all = catalog(st).flatMap(f => f.items);
    const got = all.filter(m => owned(m.id)).sort((a, b) => (state.medals[b.id] || '').localeCompare(state.medals[a.id] || ''));
    const next = all.filter(m => !owned(m.id) && !m.expired).sort((a, b) => (b.cur / b.goal) - (a.cur / a.goal))[0];
    return {count: got.length, total: all.filter(m => !m.expired || owned(m.id)).length, last: got[0] ? {...got[0], img: pic(got[0])} : null, next: next ? {...next, img: pic(next)} : null};
  }
  return {check, evaluate, renderMe, owned, stats, latest};
})();

/* ================================================================
   NAVEGAÇÃO
   ================================================================ */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);
function go(v){
  view = v;
  document.body.dataset.view = v;
  ['home','progress','history','me'].forEach(x => $('view-'+x).hidden = x !== v);
  document.querySelectorAll('.tabbar [data-go]').forEach(b => b.classList.toggle('active', b.dataset.go === v));
  if (v === 'progress') renderProgress();
  if (v === 'history'){ renderHistory(); cloud.drawCard(); autoCloud.draw(); }
  if (v === 'home') renderHome();
  if (v === 'me') medals.renderMe();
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
  // Hunter.FM (em HLS, o formato que o iPhone toca sem problema): rádios só de internet, música o tempo todo e sem locutor (no app em português vêm primeiro)
  const BR_STATIONS = [
    {name:'Hunter.FM Hits Brasil', url:'https://hls.hunter.fm/hitsbrasil.m3u8'},
    {name:'Hunter.FM Pop', url:'https://hls.hunter.fm/pop.m3u8'},
  ];
  const WORLD_STATIONS = [
    {name:'K-POP Workout', url:'https://stream.revma.ihrhls.com/zc9003/hls.m3u8'},
    {name:'Cardio Mix', url:'https://stream.revma.ihrhls.com/zc7250/hls.m3u8'},
    {name:'Lost 80s', url:'https://stream.revma.ihrhls.com/zc7934/hls.m3u8'},
    {name:'iHeart80s', url:'https://stream.revma.ihrhls.com/zc5060/hls.m3u8'},
    {name:'Hip Hop Workout', url:'https://stream.revma.ihrhls.com/zc7785/hls.m3u8'},
    {name:'iHeart2000s', url:'https://stream.revma.ihrhls.com/zc6850/hls.m3u8'}
  ];
  const stations = LANG === 'en' ? [...WORLD_STATIONS, ...BR_STATIONS] : [...BR_STATIONS, ...WORLD_STATIONS];
  const audioEl = $('radioAudio'), menu = $('radioMenu'), card = $('radioCard');
  let current = 0, hls = null, loaded = false;
  /* Controles do sistema (tela de bloqueio, Central de Controle e AirPods):
     o toque duplo/triplo no AirPods e os botões ⏮ ⏭ trocam de estação. */
  const ms = 'mediaSession' in navigator ? navigator.mediaSession : null;
  const syncSession = () => {
    if (!ms) return;
    try {
      ms.metadata = new MediaMetadata({title: stations[current].name, artist: 'My Training', album: 'My Radio',
        artwork: [{src: new URL(ASSETS + 'radio-cover.png', location.href).href, sizes: '512x512', type: 'image/png'}]});
      ms.playbackState = audioEl.paused ? 'paused' : 'playing';
    } catch(e){}
  };
  const draw = () => {
    syncSession();
    $('radioName').textContent = stations[current].name;
    card.classList.toggle('playing', !audioEl.paused);
    $('radioPlay').setAttribute('aria-label', audioEl.paused ? tr('Tocar rádio') : tr('Pausar rádio'));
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
    // só as estações .m3u8 precisam do hls.js; as outras tocam direto
    if (!/\.m3u8(\?|$)/.test(url) || audioEl.canPlayType('application/vnd.apple.mpegurl')) audioEl.src = url;
    else {
      try { await loadHls(); if (window.Hls && window.Hls.isSupported()){ hls = new window.Hls(); hls.loadSource(url); hls.attachMedia(audioEl); } else audioEl.src = url; }
      catch(e){ audioEl.src = url; }
    }
    loaded = true; draw();
  }
  async function play(){
    try { if (!loaded) await load(current); await audioEl.play(); }
    catch(e){ $('radioName').textContent = tr('Toque para tentar de novo'); }
    draw();
  }
  stations.forEach((s,i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s.name; b.addEventListener('click', async () => { menu.hidden = true; const was = !audioEl.paused; await load(i); if (was) play(); }); $('radioStations').appendChild(b); });
  $('radioPlay').addEventListener('click', () => audioEl.paused ? play() : (audioEl.pause(), draw()));
  if (ms){
    const set = (action, fn) => { try { ms.setActionHandler(action, fn); } catch(e){} };
    const step = n => async () => { await load(current + n); play(); };
    set('play', () => play());
    set('pause', () => { audioEl.pause(); draw(); });
    set('stop', () => { audioEl.pause(); draw(); });
    set('nexttrack', step(1));
    set('previoustrack', step(-1));
    // rádio ao vivo não tem como avançar/voltar segundos: sem isso o iPhone mostra ⏮ ⏭ no lugar de ±15 s
    ['seekforward', 'seekbackward', 'seekto'].forEach(a => set(a, null));
    audioEl.addEventListener('play', syncSession); audioEl.addEventListener('pause', syncSession);
  }
  $('radioPrev').addEventListener('click', async () => { const was = !audioEl.paused; await load(current-1); if (was) play(); });
  $('radioNext').addEventListener('click', async () => { const was = !audioEl.paused; await load(current+1); if (was) play(); });
  const toggleMenu = e => { e.stopPropagation(); menu.hidden = !menu.hidden; };
  $('radioMenuBtn').addEventListener('click', toggleMenu);
  $('radioStation').addEventListener('click', toggleMenu);
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) menu.hidden = true; });
  $('radioVolume').addEventListener('input', e => audioEl.volume = Number(e.target.value));
  audioEl.volume = .75;
  audioEl.addEventListener('play', draw); audioEl.addEventListener('pause', draw);
  audioEl.addEventListener('error', () => { if (loaded) $('radioName').textContent = tr('Estação indisponível'); });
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

if ('serviceWorker' in navigator && location.protocol.startsWith('http')){
  navigator.serviceWorker.register('./sw.js').catch(() => {});
  // guarda as fotos dos exercícios, dos músculos e as medalhas do quadro para o app funcionar sem internet
  navigator.serviceWorker.ready.then(reg => {
    const urls = new Set();
    WORKOUTS.forEach(d => d.exercises.forEach(ex => { urls.add(imageFor(ex)); urls.add(muscleFileFor(ex)); }));
    MUSCLE_GROUPS.forEach(g => urls.add(ASSETS + g.file));
    document.querySelectorAll('img[src]').forEach(i => urls.add(i.getAttribute('src')));
    const abs = [...urls].filter(Boolean).map(u => new URL(u, location.href).href);
    setTimeout(() => reg.active && reg.active.postMessage({type: 'warm', urls: abs}), 4000);
  }).catch(() => {});
}

/* ================================================================
   TREINO DE HOJE (opção 3, Músculos) — aparece depois do BORA TREINAR
   Mostra o corpo, os músculos trabalhados e os números do treino do dia.
   ================================================================ */
const todayIntro = (() => {
  const BACK = ['lats','reardelts','traps','glutes','hams','calves'];
  const el = document.createElement('section');
  el.id = 'todayIntro'; el.className = 'today-intro';
  document.body.appendChild(el);
  function render(){
    const day = WORKOUTS[selected]; if (!day) { el.remove(); return; }
    const ex = day.exercises;
    const sets = ex.reduce((n, e) => n + (parseInt(e.sets,10) || 0), 0);
    const mins = Math.max(5, Math.round(ex.reduce((n, e) => n + (parseInt(e.sets,10) || 1) * ((parseInt(e.rest,10) || 0) + 40), 0) / 300) * 5);
    const byMuscle = {}, byGroup = {};
    ex.forEach(e => {
      const n = parseInt(e.sets,10) || 1;
      byMuscle[e.muscle] = (byMuscle[e.muscle] || 0) + n;
      const m = norm(e.muscle), g = MUSCLE_GROUPS.find(g => g.terms.some(t => m.includes(t)));
      if (g && g.id !== 'cardio') byGroup[g.id] = (byGroup[g.id] || 0) + n;
    });
    if (byGroup.shoulders && byGroup.reardelts){ byGroup.shoulders += byGroup.reardelts; delete byGroup.reardelts; }
    const muscles = Object.entries(byMuscle).sort((a,b) => b[1]-a[1]).slice(0,3).map(x => x[0]);
    const groups = Object.entries(byGroup).sort((a,b) => b[1]-a[1]).slice(0,2).map(x => MUSCLE_GROUPS.find(g => g.id === x[0]));
    const body = groups.length && BACK.includes(groups[0].id) ? 'body-back.jpg' : 'body-front.jpg';
    el.innerHTML = `
      <div class="ti-kick">${tr('TREINO DE HOJE')}</div>
      <h1 class="ti-title">${tr('Hoje é dia de')} <em>${esc(day.name)}</em></h1>
      <div class="ti-visual">
        <img class="ti-body" src="${ASSETS}${body}" alt="">
        <div class="ti-parts">${groups.map(g => `<img src="${ASSETS}${g.file}" alt="${esc(tr(g.name))}">`).join('')}</div>
      </div>
      <div class="ti-chips">${muscles.map(m => `<span>🔥 ${esc(m)}</span>`).join('')}</div>
      <div class="ti-chips">
        <span><b>${ex.length}</b> ${tr('exercícios')}</span><span><b>${sets}</b> ${tr('séries')}</span><span>≈ <b>${mins}</b> min</span>
      </div>
      <button type="button" class="ti-go" id="tiGo">${tr('COMEÇAR TREINO')} <b>→</b></button>`;
    $('tiGo').addEventListener('click', hide);
  }
  // depois de "Começar treino" o app abre sempre do topo
  function hide(){ window.scrollTo(0, 0); el.classList.add('hide'); setTimeout(() => { window.scrollTo(0, 0); el.remove(); medals.check(); }, 600); }
  render();
  return {render, hide};
})();

/* O app sempre abre no treino do dia. Se ficou aberto de um dia para o
   outro, volta sozinho para o dia de hoje quando a pessoa retorna. */
(() => {
  let openedOn = todayKey();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || todayKey() === openedOn) return;
    openedOn = todayKey();
    selected = Math.min((new Date().getDay()+6)%7, 5);
    if (!$('exerciseSheet').hidden) closeSheet();
    timer.reset(); go('home');
  });
})();

/* Tela de boas-vindas: um toque em qualquer lugar abre o treino */
(() => {
  const s = $('splash'); if (!s) return;
  const hide = () => { s.classList.add('hide'); setTimeout(() => s.remove(), 800); };
  s.addEventListener('click', hide);
  s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') hide(); });
})();

go('home');
