// Motivatsion matnlar to'plami
const quotes = [
  { text: "Muvaffaqiyat — bu har kuni takrorlanadigan kichik intizomlar yig'indisi.", author: "Robert Collier" },
  { text: "Kelajakni bashorat qilishning eng yaxshi yo'li — uni yaratishdir.", author: "Peter Drucker" },
  { text: "Bugun qilgan mehnating ertangi erkinliging poydevoridir.", author: "Motivatsiya" },
  { text: "Murakkab narsalar osonlashishidan oldin doimo qiyin bo'lib tuyuladi.", author: "Goethe" },
  { text: "G'oya 1%, uning ijrosi va intizom mehnati esa 99% natijani beradi.", author: "Edison" },
  { text: "Tana va miya birga rivojlanishi kerak — har kunlik harakat g'alaba keltiradi.", author: "Calisthenics Mindset" }
];

// Theme Toggle Logic
const themeBtn = document.getElementById('theme-btn');
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);

themeBtn.addEventListener('click', () => {
  const currentTheme = htmlEl.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  if (productivityChart) updateChartColors(newTheme);
});

// Quote Generator
const quoteTextEl = document.getElementById('quote-text');
const quoteAuthorEl = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');

function setRandomQuote() {
  const randomIdx = Math.floor(Math.random() * quotes.length);
  quoteTextEl.textContent = `"${quotes[randomIdx].text}"`;
  quoteAuthorEl.textContent = `— ${quotes[randomIdx].author}`;
}
newQuoteBtn.addEventListener('click', setRandomQuote);

// Timeline auto schedule
const todayTypeEl = document.getElementById('today-type');
const dayDescEl = document.getElementById('day-desc');
const scheduleDayTag = document.getElementById('schedule-day-tag');
const scheduleTimeline = document.getElementById('schedule-timeline');

const evenDaySchedule = [
  { time: "05:30 - 06:00", text: "Bomdod ibodati va kunni rejalash" },
  { time: "06:00 - 08:00", text: "📚 O'qish (IT): Eng qiyin modul va kodlash" },
  { time: "08:00 - 08:30", text: "Nonushta va 20 min Power Nap" },
  { time: "09:00 - 13:00", text: "📚 O'qish: Matematika & IT Kurslari" },
  { time: "15:00 - 17:00", text: "📚 O'qish (Math): Masalalar yechish va amaliyot" },
  { time: "17:30 - 18:30", text: "🤸‍♂️ Sport (Calisthenics): Yuqori tana (Pull-ups, Push-ups)" },
  { time: "19:00 - 19:40", text: "📚 O'qish (English): Yengil lug'at va audio mashq" },
  { time: "22:30 - 23:00", text: "Kun yakuni va 23:00 da uyqu" }
];

const oddDaySchedule = [
  { time: "05:30 - 06:00", text: "Bomdod ibodati va tayyorgarlik" },
  { time: "06:00 - 08:00", text: "📚 O'qish (IT): Pet-project va kod refaktoring" },
  { time: "08:00 - 08:30", text: "Nonushta va 20 min Power Nap" },
  { time: "09:00 - 13:00", text: "📚 O'qish: Ingliz tili kursi" },
  { time: "15:00 - 17:00", text: "📚 O'qish (English): IELTS Writing & Grammar" },
  { time: "17:30 - 18:30", text: "🤸‍♂️ Sport (Calisthenics): Yadro & Bilak (Core, Expander)" },
  { time: "19:00 - 19:45", text: "📚 O'qish (Math): Formulalar takrori va 5 masalasi" },
  { time: "22:30 - 23:00", text: "Kun yakuni va 23:00 da uyqu" }
];

const sundaySchedule = [
  { time: "05:30 - 06:00", text: "Bomdod ibodati" },
  { time: "09:00 - 11:00", text: "📚 O'qish: Haftalik ulgurilmagan mavzular" },
  { time: "16:00 - 17:00", text: "🤸‍♂️ Sport: Yengil cho'zilish (Stretching) va tiklanish" },
  { time: "To'liq kun", text: "Dam olish, sayr va keyingi haftaga quvvat yig'ish" }
];

function autoDetectSchedule() {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const dateNum = now.getDate();
  const weekDays = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
  const currentDayName = weekDays[dayOfWeek];

  let selectedSchedule = [];
  let dayTagText = "";
  let descText = "";

  if (dayOfWeek === 0) {
    selectedSchedule = sundaySchedule;
    dayTagText = "Yakshanba Rejasi";
    descText = "Hordiq va haftalik tahlil kuni";
    todayTypeEl.textContent = `${currentDayName}, ${dateNum}-sana — Dam olish kuni`;
  } else {
    const isEven = dateNum % 2 === 0;
    if (isEven) {
      selectedSchedule = evenDaySchedule;
      dayTagText = "Juft Kun Rejasi";
      descText = "O'qish (IT/Math) + Calisthenics Upper Body";
      todayTypeEl.textContent = `${currentDayName}, ${dateNum}-sana (Juft kun)`;
    } else {
      selectedSchedule = oddDaySchedule;
      dayTagText = "Toq Kun Rejasi";
      descText = "O'qish (English/IT) + Calisthenics Core/Forearms";
      todayTypeEl.textContent = `${currentDayName}, ${dateNum}-sana (Toq kun)`;
    }
  }

  scheduleDayTag.textContent = dayTagText;
  dayDescEl.textContent = descText;

  scheduleTimeline.innerHTML = selectedSchedule.map(item => `
    <div class="timeline-item">
      <span class="timeline-time">${item.time}</span>
      <span class="timeline-text">${item.text}</span>
    </div>
  `).join('');
}

// Pomodoro Timer
let timeLeft = 3000;
let timerId = null;
let isWorkMode = true;

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const workModeBtn = document.getElementById('work-mode');
const breakModeBtn = document.getElementById('break-mode');
const modeBadge = document.getElementById('mode-badge');

function updateTimerDisplay() {
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function startTimer() {
  if (timerId !== null) return;
  timerId = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimerDisplay();
    } else {
      clearInterval(timerId);
      timerId = null;
      alert(isWorkMode ? "Dars/Mashq tugadi! Tanaffus qiling." : "Tanaffus tugadi! Ishga qaytamiz.");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  pauseTimer();
  timeLeft = isWorkMode ? 3000 : 600;
  updateTimerDisplay();
}

workModeBtn.addEventListener('click', () => {
  isWorkMode = true;
  modeBadge.textContent = 'Fokus Rejim';
  workModeBtn.classList.add('active');
  breakModeBtn.classList.remove('active');
  resetTimer();
});

breakModeBtn.addEventListener('click', () => {
  isWorkMode = false;
  modeBadge.textContent = 'Tanaffus Rejim';
  breakModeBtn.classList.add('active');
  workModeBtn.classList.remove('active');
  timeLeft = 600;
  pauseTimer();
  updateTimerDisplay();
});

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Tasks with Categories (O'qish & Sport Calisthenics)
const taskInput = document.getElementById('task-input');
const categorySelect = document.getElementById('category-select');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const taskCounter = document.getElementById('task-counter');
const progressBar = document.getElementById('progress-bar');
const streakBadge = document.getElementById('streak-badge');

let tasks = JSON.parse(localStorage.getItem('ui_tasks_v3')) || [
  { category: "oqish", text: "📚 O'qish: 1 soat IT loyiha kodi ustida ishlash", completed: false },
  { category: "sport", text: "🤸‍♂️ Sport: 4 set Turnik (Pull-ups) x 8-10 ta", completed: true },
  { category: "sport", text: "🤸‍♂️ Sport: 4 set Push-ups x 15-20 ta", completed: false },
  { category: "sport", text: "🤸‍♂️ Sport: Hand Expander bilak mashqi (3 set)", completed: true },
  { category: "oqish", text: "📚 O'qish: Matematika - Vektorlar mavzusida 5 ta misol", completed: false }
];

let historyData = JSON.parse(localStorage.getItem('productivity_history')) || {
  labels: ["Dush", "Sesh", "Chor", "Pay", "Jum", "Shan", "Yak"],
  scores: [60, 75, 80, 70, 90, 85, 0]
};

function saveAndRender() {
  localStorage.setItem('ui_tasks_v3', JSON.stringify(tasks));
  renderTasks();
  updateDailyResult();
}

function renderTasks() {
  taskList.innerHTML = '';
  let completedCount = 0;

  tasks.forEach((task, idx) => {
    if (task.completed) completedCount++;
    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');

    const catBadgeClass = task.category === 'sport' ? 'badge-sport' : 'badge-oqish';
    const catLabel = task.category === 'sport' ? '🤸‍♂️ SPORT' : '📚 O`QISH';

    li.innerHTML = `
      <div class="task-content" onclick="toggleTask(${idx})">
        <div class="checkbox-custom">${task.completed ? '✓' : ''}</div>
        <div class="task-details">
          <span class="task-cat-tag ${catBadgeClass}">${catLabel}</span>
          <span class="task-text">${task.text}</span>
        </div>
      </div>
      <button class="delete-btn" onclick="deleteTask(event, ${idx})">✕</button>
    `;
    taskList.appendChild(li);
  });

  const percent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;
  taskCounter.textContent = `${completedCount}/${tasks.length} (${percent}%)`;
  progressBar.style.width = `${percent}%`;
}

function addTask() {
  const text = taskInput.value.trim();
  const category = categorySelect.value;
  if (text) {
    const icon = category === 'sport' ? '🤸‍♂️ Sport: ' : '📚 O`qish: ';
    tasks.push({ category, text: icon + text, completed: false });
    taskInput.value = '';
    saveAndRender();
  }
}

window.toggleTask = function(idx) {
  tasks[idx].completed = !tasks[idx].completed;
  saveAndRender();
};

window.deleteTask = function(e, idx) {
  e.stopPropagation();
  tasks.splice(idx, 1);
  saveAndRender();
};

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addTask(); });

// Analytics Chart
let productivityChart = null;

function initChart() {
  const ctx = document.getElementById('productivityChart').getContext('2d');
  const isDark = htmlEl.getAttribute('data-theme') === 'dark';

  productivityChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: historyData.labels,
      datasets: [{
        label: 'Samaradorlik %',
        data: historyData.scores,
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.15)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#10b981',
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          min: 0,
          max: 100,
          ticks: { color: isDark ? '#94a3b8' : '#64748b' },
          grid: { color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }
        },
        x: {
          ticks: { color: isDark ? '#94a3b8' : '#64748b' },
          grid: { display: false }
        }
      }
    }
  });
}

function updateChartColors(theme) {
  if (!productivityChart) return;
  const isDark = theme === 'dark';
  productivityChart.options.scales.y.ticks.color = isDark ? '#94a3b8' : '#64748b';
  productivityChart.options.scales.y.grid.color = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  productivityChart.options.scales.x.ticks.color = isDark ? '#94a3b8' : '#64748b';
  productivityChart.update();
}

function updateDailyResult() {
  const completedCount = tasks.filter(t => t.completed).length;
  const percent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;
  
  historyData.scores[historyData.scores.length - 1] = percent;
  localStorage.setItem('productivity_history', JSON.stringify(historyData));
  
  if (productivityChart) {
    productivityChart.data.datasets[0].data = historyData.scores;
    productivityChart.update();
  }

  const highDays = historyData.scores.filter(s => s >= 60).length;
  streakBadge.textContent = `🔥 Intizom: ${highDays} kun super!`;
}

// Initial Loading
setRandomQuote();
autoDetectSchedule();
updateTimerDisplay();
renderTasks();
initChart();