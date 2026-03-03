// --- User Active Time Logic ---
let totalActiveSeconds = 0;
let isActive = false;
let idleTimeout;
const IDLE_THRESHOLD = 3000; // 3 seconds

const userTimerDisplay = document.getElementById('user-timer');
const userStatusDisplay = document.getElementById('user-status');
const serverTimerDisplay = document.getElementById('server-timer');

// Helper to format time
function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [hrs, mins, secs].map(v => v.toString().padStart(2, '0')).join(':');
}

// User becomes active
function handleActivity() {
    if (!isActive) {
        isActive = true;
        userStatusDisplay.textContent = "Status: 🟢 Active";
        userStatusDisplay.className = "status-box active";
    }
    clearTimeout(idleTimeout);
    idleTimeout = setTimeout(handleIdle, IDLE_THRESHOLD);
}

// User becomes idle
function handleIdle() {
    isActive = false;
    userStatusDisplay.textContent = "Status: 🔴 Idle (Paused)";
    userStatusDisplay.className = "status-box idle";
}

// Update timer every second
setInterval(() => {
    if (isActive) {
        totalActiveSeconds++;
        userTimerDisplay.textContent = formatTime(totalActiveSeconds);
    }
}, 1000);

// Listen for events
['mousemove', 'keydown', 'scroll', 'touchstart'].forEach(evt => {
    document.addEventListener(evt, handleActivity);
});

// --- Server Uptime Logic ---
setInterval(async () => {
    try {
        const res = await fetch('/api/uptime');
        const data = await res.json();
        serverTimerDisplay.textContent = formatTime(data.uptime);
    } catch (e) {
        serverTimerDisplay.textContent = "Error";
    }
}, 1000);

// Initial start
handleActivity();
