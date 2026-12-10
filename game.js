document.addEventListener('DOMContentLoaded', function() {

    // === 1. PHÁO HOA (XÓA HẲN CANVAS KHI TẮT ĐỂ MẤT 100% & GIẢI PHÓNG RAM) ===
    const container = document.getElementById('fireworks-container');
    let fireworks = null;
    let fireworksEnabled = localStorage.getItem('tet_fireworks') !== 'false' && localStorage.getItem('tet_low_ram') !== 'true';
    let fireworkBurstTimeout = null;

    function createFireworksInstance() {
        if (fireworks || !container) return;
        container.style.display = 'block';
        fireworks = new Fireworks.default(container, {
            hue: { min: 0, max: 360 }, delay: { min: 45, max: 90 }, rocketsPoint: { min: 20, max: 80 },
            opacity: 0.45, acceleration: 1.05, friction: 0.97, gravity: 1.5, particles: 45,
            traceLength: 3, traceSpeed: 10, explosion: 4, intensity: 15, flickering: 35, lineStyle: 'round'
        });
    }

    function destroyFireworksInstance() {
        if (fireworkBurstTimeout) {
            clearTimeout(fireworkBurstTimeout);
            fireworkBurstTimeout = null;
        }
        if (fireworks) {
            try { fireworks.stop(true); } catch (e) { try { fireworks.stop(); } catch (e2) {} }
            fireworks = null;
        }
        if (container) {
            container.innerHTML = '';
            container.style.display = 'none';
        }
    }

    function syncFireworksState() {
        if (!fireworksEnabled) {
            destroyFireworksInstance();
            return;
        }
        if (document.visibilityState === 'visible') {
            createFireworksInstance();
            if (fireworks) fireworks.start();
        } else if (fireworks) {
            fireworks.pause();
        }
    }
    syncFireworksState();

    document.addEventListener('visibilitychange', syncFireworksState);

    document.getElementById('firework-btn').addEventListener('click', () => {
        if (!fireworksEnabled) {
            fireworksEnabled = true;
            document.getElementById('toggle-fireworks-chk').checked = true;
            localStorage.setItem('tet_fireworks', 'true');
        }
        syncFireworksState();
        if (fireworks) {
            fireworks.updateOptions({ intensity: 45, particles: 85 });
            if (fireworkBurstTimeout) clearTimeout(fireworkBurstTimeout);
            fireworkBurstTimeout = setTimeout(() => {
                if (fireworks) fireworks.updateOptions({ intensity: 15, particles: 45 });
            }, 4000);
        }
        const sfx = document.getElementById('firework-sound');
        if (sfx) { sfx.currentTime = 0; sfx.play().catch(() => {}); }
    });

    // === 2. ĐẾM NGƯỢC TẾT 2027 ===
    const tetDate = new Date(2027, 1, 6, 0, 0, 0).getTime();
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = tetDate - now;
        if (distance < 0) return;
        document.getElementById("days").innerText = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0');
        document.getElementById("hours").innerText = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
        document.getElementById("minutes").innerText = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
        document.getElementById("seconds").innerText = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0');
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // === 2.5. TÙY CHỈNH GIAO DIỆN TẾT & CHẾ ĐỘ SIÊU NHẸ ===
    const themes = {
        red:    { primary: '#d32f2f', gradRed: 'linear-gradient(135deg, #D31027 0%, #EA384D 100%)', gold: 'linear-gradient(135deg, #FDC830 0%, #F37335 100%)', accent: '#FDC830', overlay: 'rgba(20, 5, 5, 0.55)', lowBg: 'linear-gradient(160deg, #5a0b0b 0%, #1f0303 100%)' },
        gold:   { primary: '#e65100', gradRed: 'linear-gradient(135deg, #e65100 0%, #fb8c00 100%)', gold: 'linear-gradient(135deg, #FFE082 0%, #FFB300 100%)', accent: '#FFD54F', overlay: 'rgba(35, 20, 0, 0.55)', lowBg: 'linear-gradient(160deg, #5c2a00 0%, #241000 100%)' },
        pink:   { primary: '#c2185b', gradRed: 'linear-gradient(135deg, #ad1457 0%, #ec407a 100%)', gold: 'linear-gradient(135deg, #ff80ab 0%, #FFD54F 100%)', accent: '#ff9eb5', overlay: 'rgba(35, 5, 20, 0.55)', lowBg: 'linear-gradient(160deg, #580b2c 0%, #210311 100%)' },
        green:  { primary: '#1b5e20', gradRed: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)', gold: 'linear-gradient(135deg, #FDC830 0%, #a5d6a7 100%)', accent: '#FDC830', overlay: 'rgba(5, 28, 10, 0.55)', lowBg: 'linear-gradient(160deg, #0b3b14 0%, #031707 100%)' },
        purple: { primary: '#6a1b9a', gradRed: 'linear-gradient(135deg, #4a148c 0%, #8e24aa 100%)', gold: 'linear-gradient(135deg, #FDC830 0%, #ce93d8 100%)', accent: '#FDC830', overlay: 'rgba(22, 5, 35, 0.58)', lowBg: 'linear-gradient(160deg, #330b52 0%, #130321 100%)' }
    };

    function applyTheme(themeKey) {
        const t = themes[themeKey] || themes.red;
        const root = document.documentElement;
        root.style.setProperty('--primary-red', t.primary);
        root.style.setProperty('--gradient-red', t.gradRed);
        root.style.setProperty('--gold-gradient', t.gold);
        root.style.setProperty('--accent-color', t.accent);
        root.style.setProperty('--bg-overlay', t.overlay);
        root.style.setProperty('--lowram-bg', t.lowBg);

        document.querySelectorAll('.theme-option-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === themeKey);
        });
        localStorage.setItem('tet_theme', themeKey);
    }

    const themeModal = document.getElementById('theme-modal');
    const openThemeBtn = document.getElementById('open-theme-btn');
    const closeThemeBtn = document.getElementById('close-theme-btn');
    const toggleFireworksChk = document.getElementById('toggle-fireworks-chk');
    const toggleLowRamChk = document.getElementById('toggle-lowram-chk');
    const modalOverlay = document.getElementById('modal-overlay');
    const musicModal = document.getElementById('music-player-modal');

    function closeAllModals() {
        musicModal.classList.remove('active');
        themeModal.classList.remove('active');
        modalOverlay.classList.remove('active');
    }

    openThemeBtn.addEventListener('click', () => {
        musicModal.classList.remove('active');
        themeModal.classList.add('active');
        modalOverlay.classList.add('active');
    });
    closeThemeBtn.addEventListener('click', closeAllModals);

    document.querySelectorAll('.theme-option-btn').forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
    });

    toggleFireworksChk.checked = fireworksEnabled;
    toggleFireworksChk.addEventListener('change', (e) => {
        fireworksEnabled = e.target.checked;
        localStorage.setItem('tet_fireworks', String(fireworksEnabled));
        syncFireworksState();
    });

    const savedLowRam = localStorage.getItem('tet_low_ram') === 'true';
    toggleLowRamChk.checked = savedLowRam;
    if (savedLowRam) document.documentElement.classList.add('low-ram-mode');
    toggleLowRamChk.addEventListener('change', (e) => {
        const isLow = e.target.checked;
        document.documentElement.classList.toggle('low-ram-mode', isLow);
        localStorage.setItem('tet_low_ram', String(isLow));
        if (isLow) {
            fireworksEnabled = false;
            toggleFireworksChk.checked = false;
            localStorage.setItem('tet_fireworks', 'false');
            syncFireworksState();
        }
    });

    applyTheme(localStorage.getItem('tet_theme') || 'red');

    // === 3. TRÌNH PHÁT NHẠC & LỊCH SỬ YOUTUBE ===
    let currentSongIndex = 0; let isShuffle = false; let isRepeat = false;
    const musicAudio = document.getElementById('tet-music');
    const openPlayerBtn = document.getElementById('open-player-btn');
    const closePlayerBtn = document.getElementById('close-player-btn');
    const playerTitle = document.getElementById('player-song-title');
    const playerArtist = document.getElementById('player-song-artist');
    const mainPlayBtn = document.getElementById('main-play-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const shuffleBtn = document.getElementById('shuffle-btn');
    const repeatBtn = document.getElementById('repeat-btn');
    const currTimeEl = document.getElementById('curr-time');
    const totalDurationEl = document.getElementById('total-duration');
    const progressFill = document.getElementById('progress-fill');
    const progressBarContainer = document.getElementById('progress-bar-container');
    const mainPlayIcon = mainPlayBtn.querySelector('i');
    const songToast = document.getElementById('song-toast');

    function showToast(message, isRaw = false) {
        songToast.innerText = isRaw ? message : "🎵 Đang phát: " + message;
        songToast.style.display = 'block';
    }
    function hideToast() { songToast.style.display = 'none'; }
    function setPlayingState(isPlaying) {
        if (isPlaying) { document.body.classList.add('music-playing'); showToast(playlist[currentSongIndex].title); }
        else { document.body.classList.remove('music-playing'); hideToast(); }
    }

    function openPlayer() {
        themeModal.classList.remove('active');
        musicModal.classList.add('active');
        modalOverlay.classList.add('active');
        if (!musicAudio.src && document.getElementById('yt-iframe-container').style.display !== 'block') loadSong(currentSongIndex);
        updatePlayerInfo();
    }
    openPlayerBtn.addEventListener('click', openPlayer);
    closePlayerBtn.addEventListener('click', closeAllModals);
    modalOverlay.addEventListener('click', closeAllModals);

    function loadSong(index) { musicAudio.src = playlist[index].url; updatePlayerInfo(); }
    function updatePlayerInfo() {
        if (document.getElementById('yt-iframe-container').style.display !== 'block') {
            playerTitle.innerText = playlist[currentSongIndex].title;
            playerArtist.innerText = playlist[currentSongIndex].artist;
        }
    }

    function playMusic() {
        const ytContainer = document.getElementById('yt-iframe-container');
        if (ytContainer) { ytContainer.innerHTML = ""; ytContainer.style.display = 'none'; }

        updatePlayerInfo();
        musicAudio.play().then(() => {
            mainPlayIcon.classList.remove('fa-play'); mainPlayIcon.classList.add('fa-pause'); setPlayingState(true);
        }).catch(() => {});
    }

    function pauseMusic() {
        musicAudio.pause(); mainPlayIcon.classList.remove('fa-pause'); mainPlayIcon.classList.add('fa-play'); setPlayingState(false);
    }

    mainPlayBtn.addEventListener('click', () => { musicAudio.paused ? playMusic() : pauseMusic(); });
    function nextSong() {
        if (isShuffle) {
            let newIndex;
            do { newIndex = Math.floor(Math.random() * playlist.length); } while (newIndex === currentSongIndex && playlist.length > 1);
            currentSongIndex = newIndex;
        } else {
            currentSongIndex = (currentSongIndex + 1) % playlist.length;
        }
        loadSong(currentSongIndex); playMusic();
    }
    function prevSong() {
        if (isShuffle) {
            let newIndex;
            do { newIndex = Math.floor(Math.random() * playlist.length); } while (newIndex === currentSongIndex && playlist.length > 1);
            currentSongIndex = newIndex;
        } else {
            currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
        }
        loadSong(currentSongIndex); playMusic();
    }
    nextBtn.addEventListener('click', nextSong); prevBtn.addEventListener('click', prevSong);
    musicAudio.addEventListener('ended', () => { if (isRepeat) { musicAudio.currentTime = 0; musicAudio.play(); } else { nextSong(); } });
    shuffleBtn.addEventListener('click', () => { isShuffle = !isShuffle; shuffleBtn.classList.toggle('active', isShuffle); });
    repeatBtn.addEventListener('click', () => { isRepeat = !isRepeat; repeatBtn.classList.toggle('active', isRepeat); });
    function formatTime(seconds) { if (isNaN(seconds)) return "0:00"; const min = Math.floor(seconds / 60); const sec = Math.floor(seconds % 60); return `${min}:${sec < 10 ? '0' + sec : sec}`; }
    musicAudio.addEventListener('timeupdate', () => { if (musicAudio.duration) { const progressPercent = (musicAudio.currentTime / musicAudio.duration) * 100; progressFill.style.width = `${progressPercent}%`; currTimeEl.innerText = formatTime(musicAudio.currentTime); } });
    musicAudio.addEventListener('loadedmetadata', () => { totalDurationEl.innerText = formatTime(musicAudio.duration); });
    progressBarContainer.addEventListener('click', (e) => {
        const duration = musicAudio.duration;
        if (!isNaN(duration) && duration > 0) {
            const width = progressBarContainer.clientWidth;
            const clickX = e.offsetX;
            musicAudio.currentTime = (clickX / width) * duration;
        }
    });

    const YT_HISTORY_KEY = 'tet_yt_history';
    const ytHistoryBtn = document.getElementById('yt-history-btn');
    const ytHistoryPanel = document.getElementById('yt-history-panel');

    function getYtHistory() {
        try { return JSON.parse(localStorage.getItem(YT_HISTORY_KEY)) || []; }
        catch (e) { return []; }
    }

    function saveToYtHistory(id, title) {
        let list = getYtHistory().filter(item => item.id !== id);
        list.unshift({ id, title: title || `Video YouTube (${id})` });
        if (list.length > 15) list = list.slice(0, 15);
        localStorage.setItem(YT_HISTORY_KEY, JSON.stringify(list));
        if (ytHistoryPanel.style.display === 'block') renderYtHistory();
    }

    function renderYtHistory() {
        const list = getYtHistory();
        if (list.length === 0) {
            ytHistoryPanel.innerHTML = '<p style="font-size:0.85rem; color:#777; text-align:center; margin:8px 0;">Chưa có lịch sử nhạc YouTube nào.</p>';
            return;
        }

        ytHistoryPanel.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; padding-bottom:4px; border-bottom:1px solid #ddd;">
                <span style="font-size:0.82rem; font-weight:800; color:#555;">Lịch sử gần đây (${list.length})</span>
                <button id="clear-yt-history-btn" style="background:none; border:none; color:#d32f2f; font-size:0.8rem; font-weight:700; cursor:pointer;">Xóa hết</button>
            </div>
        `;

        list.forEach(item => {
            const row = document.createElement('div');
            row.className = 'yt-history-item';
            row.innerHTML = `
                <i class="fa-brands fa-youtube" style="color:#d32f2f;"></i>
                <span class="yt-history-title" title="${item.title}">${item.title}</span>
                <button class="yt-del-one" title="Xóa" style="background:none; border:none; color:#999; cursor:pointer; padding:2px 5px;"><i class="fas fa-times"></i></button>
            `;
            row.querySelector('.yt-history-title').onclick = () => {
                playYoutube(item.id, item.title, document.getElementById('yt-iframe-container'), document.getElementById('yt-search-input'), false);
                ytHistoryPanel.style.display = 'none';
                ytHistoryBtn.classList.remove('active');
            };
            row.querySelector('.yt-del-one').onclick = (e) => {
                e.stopPropagation();
                const updated = getYtHistory().filter(x => x.id !== item.id);
                localStorage.setItem(YT_HISTORY_KEY, JSON.stringify(updated));
                renderYtHistory();
            };
            ytHistoryPanel.appendChild(row);
        });

        document.getElementById('clear-yt-history-btn').onclick = () => {
            localStorage.removeItem(YT_HISTORY_KEY);
            renderYtHistory();
        };
    }

    ytHistoryBtn.addEventListener('click', () => {
        const isOpen = ytHistoryPanel.style.display === 'block';
        ytHistoryPanel.style.display = isOpen ? 'none' : 'block';
        ytHistoryBtn.classList.toggle('active', !isOpen);
        if (!isOpen) renderYtHistory();
    });

    function extractYoutubeId(url) {
        try {
            if (url.includes('youtu.be/')) return url.split('youtu.be/')[1].split(/[?&]/)[0];
            if (url.includes('youtube.com/watch')) return new URLSearchParams(url.split('?')[1]).get('v');
            if (url.includes('youtube.com/shorts/')) return url.split('shorts/')[1].split(/[?&]/)[0];
        } catch (e) {}
        return "";
    }

    async function performYoutubeSearch() {
        const ytInput = document.getElementById('yt-search-input');
        const ytContainer = document.getElementById('yt-iframe-container');
        const searchBtn = document.getElementById('search-yt-btn');

        if (!ytInput || !ytContainer) return;
        const inputValue = ytInput.value.trim();

        if (!inputValue) {
            alert("Vui lòng nhập tên bài hát hoặc dán link!");
            return;
        }

        if (inputValue.includes('youtu.be/') || inputValue.includes('youtube.com/')) {
            const videoId = extractYoutubeId(inputValue);
            if (videoId) {
                playYoutube(videoId, `Video YouTube (${videoId})`, ytContainer, ytInput, true);
                return;
            }
        }

        if (!musicAudio.paused) pauseMusic();

        const originalBtnText = searchBtn.innerHTML;
        searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        searchBtn.disabled = true;
        showToast("🔍 Đang tìm bài hát...", true);

        try {
            const workerUrl = `https://yt-search-tet.v02581941.workers.dev/?q=${encodeURIComponent(inputValue)}`;
            const response = await fetch(workerUrl);
            const data = await response.json();

            if (data.items && data.items.length > 0) {
                const foundId = data.items[0].id.videoId;
                const videoTitle = data.items[0].snippet.title;
                playYoutube(foundId, videoTitle, ytContainer, ytInput, true);
            } else {
                alert("Không tìm thấy kết quả hoặc Worker YouTube đã hết lượt tìm hôm nay!");
                hideToast();
            }
        } catch (error) {
            alert("Lỗi kết nối đến Worker YouTube. Vui lòng thử lại!");
            hideToast();
        }

        searchBtn.innerHTML = originalBtnText;
        searchBtn.disabled = false;
    }

    function playYoutube(id, title, container, inputElement, shouldSaveHistory = true) {
        if (!musicAudio.paused) pauseMusic();

        container.style.display = 'block';
        container.style.height = 'auto';

        const isLocalFile = window.location.protocol === 'file:';
        const originParam = !isLocalFile ? `&origin=${encodeURIComponent(window.location.origin)}` : '';

        container.innerHTML = `
            <iframe
                style="width: 100%; aspect-ratio: 16/9; border: none; display: block;"
                src="https://www.youtube.com/embed/${id}?autoplay=1${originParam}"
                title="YouTube Music"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
            </iframe>
            <button type="button" id="stop-yt-btn" style="width:100%; margin-top:8px; padding:8px; border-radius:10px; border:none; background:#f1f1f1; color:#d32f2f; font-family:'Nunito'; font-weight:800; font-size:0.85rem; cursor:pointer;">⏹️ Tắt Video YouTube (Giải phóng RAM)</button>
            ${isLocalFile ? '<p style="font-size: 0.78rem; color: #d32f2f; margin-top: 6px; font-weight: 700;">⚠️ Đang mở từ file:// nên YouTube chặn phát (Lỗi 153). Hãy mở qua https:// hoặc localhost!</p>' : ''}
        `;

        document.getElementById('stop-yt-btn').onclick = () => {
            container.innerHTML = '';
            container.style.display = 'none';
            hideToast();
            updatePlayerInfo();
        };

        const cleanTitle = title.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
        document.getElementById('player-song-title').innerText = cleanTitle.substring(0, 35) + (cleanTitle.length > 35 ? "..." : "");
        document.getElementById('player-song-artist').innerText = "Nguồn: YouTube";
        showToast(cleanTitle);

        inputElement.value = `https://www.youtube.com/watch?v=${id}`;
        if (shouldSaveHistory) saveToYtHistory(id, cleanTitle);
    }

    const btnToAttach = document.getElementById('search-yt-btn');
    const inputToAttach = document.getElementById('yt-search-input');
    if (btnToAttach) btnToAttach.onclick = performYoutubeSearch;
    if (inputToAttach) {
        inputToAttach.onkeypress = function(e) {
            if (e.key === 'Enter') performYoutubeSearch();
        };
    }

    // === 4. GAME BẦU CUA & LÔ TÔ ===
    const shakeButton = document.getElementById('shake-bau-cua');
    const bauCuaResultArea = document.getElementById('bau-cua-result-area');
    shakeButton.addEventListener('click', () => {
        bauCuaResultArea.innerHTML = "🎲 🎲 🎲";
        bauCuaResultArea.classList.add('shaking');
        shakeButton.disabled = true;
        setTimeout(() => {
            const item1 = bauCuaItems[Math.floor(Math.random() * 6)];
            const item2 = bauCuaItems[Math.floor(Math.random() * 6)];
            const item3 = bauCuaItems[Math.floor(Math.random() * 6)];
            bauCuaResultArea.innerHTML = `<span>${item1}</span><span>${item2}</span><span>${item3}</span>`;
            bauCuaResultArea.classList.remove('shaking');
            shakeButton.disabled = false;
        }, 450);
    });

    const lotoButton = document.getElementById('call-loto');
    const lotoResultArea = document.getElementById('loto-result-area');
    let lotoNumbers = [];
    function resetLoto() { lotoNumbers = Array.from({length: 90}, (_, i) => i + 1); lotoResultArea.innerText = "..."; }
    document.getElementById('reset-loto').addEventListener('click', resetLoto);
    lotoButton.addEventListener('click', () => {
        if (lotoNumbers.length === 0) { lotoResultArea.innerText = "Hết số!"; return; }
        lotoResultArea.innerText = lotoNumbers.splice(Math.floor(Math.random() * lotoNumbers.length), 1)[0];
    });
    resetLoto();

    // === 5. GAME ĐỐ VUI (CHỌN THỜI GIAN TRƯỚC KHI CHƠI + 40 CÂU / 1000 ĐIỂM + BẢNG XẾP HẠNG) ===
    const QUIZ_LB_KEY = 'tet_quiz_leaderboard';
    const TOTAL_QUESTIONS = 40;
    const MAX_QUIZ_SCORE = 1000;
    let gameQuiz = [];
    let currentQuizIndex = 0;
    let currentScore = 0;
    let correctCount = 0;
    let quizTimerInterval = null;
    let quizTimeLimit = 90;
    let quizTimeLeft = 90;
    let isCurrentQuizAnswered = false;

    const quizSetupPanel = document.getElementById('quiz-setup-panel');
    const quizActiveArea = document.getElementById('quiz-active-area');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const restartQuizSetupBtn = document.getElementById('restart-quiz-setup-btn');
    const quizTimerBadge = document.getElementById('quiz-timer-badge');
    const toggleLbBtn = document.getElementById('toggle-leaderboard-btn');
    const lbPanel = document.getElementById('quiz-leaderboard-panel');
    const playPanel = document.getElementById('quiz-play-panel');
    const lbListEl = document.getElementById('quiz-leaderboard-list');

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function formatMMSS(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function getLeaderboard() {
        try { return JSON.parse(localStorage.getItem(QUIZ_LB_KEY)) || []; }
        catch (e) { return []; }
    }

    function saveLeaderboardEntry(name, score, correct) {
        const list = getLeaderboard();
        const today = new Date();
        const dateStr = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;
        list.push({ name: name || "Khách Xuân", score, correct, date: dateStr });
        list.sort((a, b) => b.score - a.score || b.correct - a.correct);
        localStorage.setItem(QUIZ_LB_KEY, JSON.stringify(list.slice(0, 10)));
    }

    function renderLeaderboard() {
        if (!lbListEl) return;
        const list = getLeaderboard();
        if (list.length === 0) {
            lbListEl.innerHTML = '<p style="text-align:center; color:#777; font-size:0.95rem; margin:12px 0;">Chưa có thành tích nào. Hãy hoàn thành 40 câu để ghi danh đầu tiên nhé!</p>';
            return;
        }
        lbListEl.innerHTML = '';
        list.forEach((item, idx) => {
            const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
            const row = document.createElement('div');
            row.className = 'lb-row';
            row.innerHTML = `
                <span class="lb-rank">${medal}</span>
                <span class="lb-name">${item.name}</span>
                <span style="font-size:0.82rem; color:#777;">(${item.correct}/${TOTAL_QUESTIONS})</span>
                <span class="lb-score">${item.score}đ</span>
            `;
            lbListEl.appendChild(row);
        });
    }

    if (toggleLbBtn) {
        toggleLbBtn.addEventListener('click', () => {
            const showingLb = lbPanel.style.display === 'block';
            lbPanel.style.display = showingLb ? 'none' : 'block';
            playPanel.style.display = showingLb ? 'block' : 'none';
            toggleLbBtn.classList.toggle('active', !showingLb);
            if (!showingLb) renderLeaderboard();
        });
    }

    function updateQuizTimerDisplay() {
        if (!quizTimerBadge) return;
        quizTimerBadge.innerText = `⏱️ ${formatMMSS(quizTimeLeft)}`;
        quizTimerBadge.classList.toggle('urgent', quizTimeLeft <= 15);
    }

    function stopQuizTimer() {
        if (quizTimerInterval) {
            clearInterval(quizTimerInterval);
            quizTimerInterval = null;
        }
    }

    function startQuizTimer(q) {
        stopQuizTimer();
        quizTimeLeft = quizTimeLimit;
        updateQuizTimerDisplay();

        quizTimerInterval = setInterval(() => {
            if (isCurrentQuizAnswered) { stopQuizTimer(); return; }
            quizTimeLeft--;
            updateQuizTimerDisplay();

            if (quizTimeLeft <= 0) {
                stopQuizTimer();
                isCurrentQuizAnswered = true;
                const allBtns = document.querySelectorAll('.quiz-option-btn');
                allBtns.forEach(b => b.disabled = true);
                if (allBtns[q.ans]) allBtns[q.ans].classList.add('correct');

                document.getElementById('quiz-feedback').innerHTML =
                    `<span class='feedback-wrong'>⏰ Hết giờ! Đáp án đúng là: <b>${q.opts[q.ans]}</b></span><br><span class='feedback-explain'>💡 Giải thích: ${q.explain}</span>`;
                document.getElementById('next-quiz-btn').style.display = 'inline-block';
            }
        }, 1000);
    }

    document.querySelectorAll('#quiz-time-presets .time-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#quiz-time-presets .time-preset-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            quizTimeLimit = parseInt(btn.dataset.qsec, 10) || 90;
        });
    });

    function backToQuizSetup() {
        stopQuizTimer();
        if (quizActiveArea) quizActiveArea.style.display = 'none';
        if (quizSetupPanel) quizSetupPanel.style.display = 'block';
    }

    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', () => {
            currentQuizIndex = 0;
            currentScore = 0;
            correctCount = 0;
            quizSetupPanel.style.display = 'none';
            quizActiveArea.style.display = 'block';
            initQuizData();
            loadQuiz();
        });
    }

    if (restartQuizSetupBtn) {
        restartQuizSetupBtn.addEventListener('click', backToQuizSetup);
    }

    function initQuizData() {
        gameQuiz = [
            ...shuffleArray([...questionBank.easy]).slice(0, 10).map(q => ({...q, pts: 10, lvl: "Dễ"})),
            ...shuffleArray([...questionBank.medium]).slice(0, 10).map(q => ({...q, pts: 15, lvl: "Trung Bình"})),
            ...shuffleArray([...questionBank.hard]).slice(0, 10).map(q => ({...q, pts: 25, lvl: "Khó"})),
            ...shuffleArray([...questionBank.super]).slice(0, 5).map(q => ({...q, pts: 40, lvl: "Siêu Khó"})),
            ...shuffleArray([...questionBank.extreme]).slice(0, 5).map(q => ({...q, pts: 60, lvl: "Cực Khó"}))
        ];
    }

    function loadQuiz() {
        if (currentQuizIndex >= gameQuiz.length) {
            stopQuizTimer();
            document.getElementById('quiz-progress').innerText = `Hoàn thành ${TOTAL_QUESTIONS}/${TOTAL_QUESTIONS}`;
            document.getElementById('quiz-progress-fill').style.width = '100%';
            document.getElementById('quiz-badge-container').innerHTML = '';
            document.getElementById('quiz-feedback').innerHTML = '';
            document.getElementById('next-quiz-btn').style.display = 'none';
            quizTimerBadge.innerText = '⏱️ Xong';
            quizTimerBadge.classList.remove('urgent');

            let rank = "Cố gắng hơn ở lần sau nhé! 💪";
            if (currentScore >= 850) rank = "Bậc thầy Tết Cổ Truyền! 🏆";
            else if (currentScore >= 600) rank = "Rất am hiểu văn hóa Tết! 🎉";
            else if (currentScore >= 350) rank = "Khá lắm! 🌸";

            document.getElementById('quiz-question').innerHTML =
                `🎉 Hoàn thành ${TOTAL_QUESTIONS} câu hỏi!<br>
                Tổng điểm: <span style="color: var(--primary-red); font-size: 1.7rem;">${currentScore} / ${MAX_QUIZ_SCORE}</span>
                <span style="font-size:0.95rem; color:#555;">(Đúng ${correctCount}/${TOTAL_QUESTIONS} câu)</span><br>
                <small style="color: #666;">${rank}</small>`;

            const optsDiv = document.getElementById('quiz-options');
            optsDiv.innerHTML = `
                <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-bottom:10px;">
                    <input type="text" id="quiz-player-name" placeholder="Nhập tên lưu bảng xếp hạng..." maxlength="24" style="flex:1; min-width:180px; padding:10px 14px; border-radius:50px; border:2px solid #ddd; font-family:'Nunito'; font-weight:700; outline:none;">
                    <button class="game-button" id="save-quiz-score-btn"><i class="fas fa-save"></i> Lưu Điểm</button>
                </div>
                <div style="text-align:center;">
                    <button class="game-button reset-button" id="replay-quiz-btn"><i class="fas fa-redo"></i> Chơi Lại</button>
                </div>
            `;

            document.getElementById('save-quiz-score-btn').onclick = () => {
                const nameInput = document.getElementById('quiz-player-name');
                const playerName = nameInput.value.trim() || "Khách Xuân";
                saveLeaderboardEntry(playerName, currentScore, correctCount);
                lbPanel.style.display = 'block';
                playPanel.style.display = 'none';
                toggleLbBtn.classList.add('active');
                renderLeaderboard();
            };

            document.getElementById('replay-quiz-btn').onclick = backToQuizSetup;
            return;
        }

        isCurrentQuizAnswered = false;
        const q = gameQuiz[currentQuizIndex];
        document.getElementById('quiz-question').innerText = q.q;
        document.getElementById('quiz-score').innerText = `Điểm: ${currentScore} / ${MAX_QUIZ_SCORE}`;

        let badgeClass = 'diff-easy';
        if (q.lvl === "Trung Bình") badgeClass = 'diff-medium';
        if (q.lvl === "Khó") badgeClass = 'diff-hard';
        if (q.lvl === "Siêu Khó") badgeClass = 'diff-super';
        if (q.lvl === "Cực Khó") badgeClass = 'diff-extreme';
        document.getElementById('quiz-badge-container').innerHTML = `<span class="difficulty-badge ${badgeClass}">${q.lvl} - ${q.pts} điểm</span>`;

        document.getElementById('quiz-feedback').innerHTML = "";
        document.getElementById('next-quiz-btn').style.display = 'none';

        const optsDiv = document.getElementById('quiz-options');
        optsDiv.innerHTML = "";
        q.opts.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option-btn';
            btn.innerText = opt;
            btn.onclick = () => {
                if (isCurrentQuizAnswered) return;
                isCurrentQuizAnswered = true;
                stopQuizTimer();

                const allBtns = optsDiv.querySelectorAll('.quiz-option-btn');
                allBtns.forEach(b => b.disabled = true);

                if (allBtns[q.ans]) allBtns[q.ans].classList.add('correct');

                if (idx === q.ans) {
                    currentScore += q.pts;
                    correctCount++;
                    document.getElementById('quiz-feedback').innerHTML =
                        `<span class='feedback-correct'>Chính xác! (+${q.pts} điểm) 🎉</span><br><span class='feedback-explain'>💡 Giải thích: ${q.explain}</span>`;
                } else {
                    btn.classList.add('wrong');
                    document.getElementById('quiz-feedback').innerHTML =
                        `<span class='feedback-wrong'>Sai rồi! Đáp án đúng là: <b>${q.opts[q.ans]}</b></span><br><span class='feedback-explain'>💡 Giải thích: ${q.explain}</span>`;
                }
                document.getElementById('quiz-score').innerText = `Điểm: ${currentScore} / ${MAX_QUIZ_SCORE}`;
                document.getElementById('next-quiz-btn').style.display = 'inline-block';
            };
            optsDiv.appendChild(btn);
        });

        document.getElementById('quiz-progress').innerText = `Câu ${currentQuizIndex + 1}/${TOTAL_QUESTIONS}`;
        document.getElementById('quiz-progress-fill').style.width = `${(currentQuizIndex / TOTAL_QUESTIONS) * 100}%`;
        startQuizTimer(q);
    }

    const nextQuizBtn = document.getElementById('next-quiz-btn');
    if (nextQuizBtn) {
        nextQuizBtn.addEventListener('click', () => { currentQuizIndex++; loadQuiz(); });
    }

    // === 6. GAME NỐI CHỮ ===
    const AI_WORD_WORKER_URL = "https://noichutetgeminiapi.v02581941.workers.dev";

    let currentTopic = 'tet';
    let lastWord = "";
    let usedWords = new Set();
    let isBotThinking = false;
    let isWordGameOver = false;
    let wordGameSession = 0;

    let selectedWordSeconds = 60;
    let wordTimeLeft = 60;
    let wordTimerInterval = null;
    let validUserWordCount = 0;

    const wordTimerBadge = document.getElementById('word-timer-badge');
    const wordSetupPanel = document.getElementById('word-setup-panel');
    const wordPlayArea = document.getElementById('word-play-area');
    const wordCustomBox = document.getElementById('word-custom-time-box');
    const wordCustomMinutesInput = document.getElementById('word-custom-minutes');

    document.querySelectorAll('#word-time-presets .time-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#word-time-presets .time-preset-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            const val = btn.dataset.sec;
            if (val === 'custom') {
                wordCustomBox.style.display = 'block';
                selectedWordSeconds = 'custom';
            } else {
                wordCustomBox.style.display = 'none';
                selectedWordSeconds = parseInt(val, 10);
            }
        });
    });

    function updateWordTimerUI() {
        wordTimerBadge.innerText = `⏳ ${formatMMSS(Math.max(0, wordTimeLeft))}`;
        wordTimerBadge.classList.toggle('urgent', wordTimeLeft > 0 && wordTimeLeft <= 15);
    }

    function stopWordTimer() {
        if (wordTimerInterval) {
            clearInterval(wordTimerInterval);
            wordTimerInterval = null;
        }
    }

    function startWordTimer() {
        stopWordTimer();
        updateWordTimerUI();
        wordTimerInterval = setInterval(() => {
            if (isWordGameOver) { stopWordTimer(); return; }
            if (isBotThinking) return;

            wordTimeLeft--;
            updateWordTimerUI();

            if (wordTimeLeft <= 0) {
                stopWordTimer();
                isWordGameOver = true;
                isBotThinking = false;
                wordGameSession++;
                addMessage(`⏰ Hết giờ rồi! Bạn đã nối thành công ${validUserWordCount} từ hợp lệ. Bấm 🔄 để chơi ván mới!`, 'bot');
            }
        }, 1000);
    }

    function getTwoWordTopicList() {
        const list = wordTopics[currentTopic] || [];
        return list.filter(w => w.trim().split(/\s+/).length === 2);
    }

    window.selectTopic = function(topic, btnEl) {
        currentTopic = topic;
        document.querySelectorAll('.topic-btn').forEach(btn => {
            btn.classList.remove('selected');
            if (!btnEl && btn.getAttribute('onclick')?.includes(`'${topic}'`)) {
                btn.classList.add('selected');
            }
        });
        if (btnEl) btnEl.classList.add('selected');

        if (wordPlayArea.style.display === 'block') {
            resetWordGame();
        }
    }

    function addMessage(text, sender) {
        const box = document.getElementById('word-chain-box');
        const div = document.createElement('div');
        div.className = `chat-msg chat-${sender}`;
        div.innerText = text;
        box.appendChild(div);
        box.scrollTop = box.scrollHeight;
    }

    function isValidInput(text) {
        const lower = text.toLowerCase();
        const validChars = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵýỷỹ\s]+$/;
        if (!validChars.test(text)) return "Từ không được chứa số hoặc ký tự lạ nha!";

        const words = text.trim().split(/\s+/);
        if (words.length !== 2) return "Luật chơi chỉ dùng từ có đúng 2 chữ thôi nha!";

        for (let bad of badWords) { if (lower.includes(bad)) return "Từ này hơi nhạy cảm nha! 😅"; }
        return null;
    }

    function checkLogic(userWord) {
        const words = userWord.trim().split(/\s+/);
        const lastPart = words[words.length - 1].toLowerCase();
        if (stopWords.includes(lastPart)) return `Kết thúc bằng từ "${lastPart}" thì khó nối lắm, đổi từ khác nha!`;
        return null;
    }

    function startWordGameSession() {
        let initialSec = 60;
        if (selectedWordSeconds === 'custom') {
            const mins = parseInt(wordCustomMinutesInput.value, 10);
            if (isNaN(mins) || mins < 1 || mins > 60) {
                alert("Vui lòng nhập số phút tùy chỉnh từ 1 đến 60!");
                return;
            }
            initialSec = mins * 60;
        } else {
            initialSec = selectedWordSeconds;
        }

        wordGameSession++;
        isBotThinking = false;
        isWordGameOver = false;
        validUserWordCount = 0;
        wordTimeLeft = initialSec;
        usedWords.clear();

        wordSetupPanel.style.display = 'none';
        wordPlayArea.style.display = 'block';
        document.getElementById('word-chain-box').innerHTML = '';

        const topicList = getTwoWordTopicList();
        const start = topicList[Math.floor(Math.random() * topicList.length)];
        lastWord = start;
        usedWords.add(start.toLowerCase());

        addMessage(`Chủ đề: ${currentTopic === 'tet' ? 'Tết' : currentTopic === 'family' ? 'Gia đình' : 'Món ăn'}. Tớ ra trước:`, 'bot');
        addMessage(start, 'bot');
        startWordTimer();
        document.getElementById('word-input').focus();
    }

    const startWordBtn = document.getElementById('start-word-game-btn');
    if (startWordBtn) startWordBtn.addEventListener('click', startWordGameSession);

    window.sendWord = function() {
        if (isBotThinking) return;
        if (isWordGameOver) {
            addMessage("Ván này đã kết thúc rồi! Bạn bấm nút chơi lại (🔄) bên cạnh để chơi ván mới nhé.", 'bot');
            return;
        }

        const input = document.getElementById('word-input');
        const rawWord = input.value.trim().replace(/\s+/g, ' ');
        if (!rawWord) return;

        const errorMsg = isValidInput(rawWord);
        if (errorMsg) { addMessage(errorMsg, 'bot'); input.value = ''; return; }
        const logicError = checkLogic(rawWord);
        if (logicError) { addMessage(logicError, 'bot'); input.value = ''; return; }

        if (usedWords.has(rawWord.toLowerCase())) {
            addMessage(`Từ "${rawWord}" đã được dùng rồi, bạn chọn từ khác nha! 😅`, 'bot');
            input.value = '';
            return;
        }

        if (lastWord) {
            const lastSyl = lastWord.trim().split(/\s+/).pop().toLowerCase();
            const firstSyl = rawWord.trim().split(/\s+/)[0].toLowerCase();
            if (lastSyl !== firstSyl) {
                addMessage(`Sai luật rồi! Phải bắt đầu bằng chữ "${lastSyl}" mới đúng.`, 'bot');
                input.value = '';
                return;
            }
        }

        addMessage(rawWord, 'user');
        usedWords.add(rawWord.toLowerCase());
        lastWord = rawWord;
        validUserWordCount++;
        input.value = '';

        wordTimeLeft += 30;
        updateWordTimerUI();
        wordTimerBadge.classList.add('bonus-flash');
        setTimeout(() => wordTimerBadge.classList.remove('bonus-flash'), 700);
        addMessage("⏱️ +30 giây (Từ hợp lệ)", 'system');

        const userLastSyl = rawWord.trim().split(/\s+/).pop().toLowerCase();
        const currentSession = wordGameSession;
        isBotThinking = true;
        input.placeholder = "Máy đang nghĩ từ...";

        setTimeout(async () => {
            try {
                if (currentSession !== wordGameSession) return;

                const twoWordList = getTwoWordTopicList();
                const candidates = twoWordList.filter(w =>
                    w.toLowerCase().startsWith(userLastSyl + " ") &&
                    !usedWords.has(w.toLowerCase())
                );

                if (candidates.length > 0) {
                    const botWord = candidates[Math.floor(Math.random() * candidates.length)];
                    usedWords.add(botWord.toLowerCase());
                    lastWord = botWord;
                    addMessage(botWord, 'bot');
                    return;
                }

                const res = await fetch(AI_WORD_WORKER_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        topic: currentTopic,
                        startWord: userLastSyl,
                        usedWords: Array.from(usedWords)
                    })
                });
                const data = await res.json();
                if (currentSession !== wordGameSession) return;

                const aiWord = data?.word ? data.word.trim().replace(/\s+/g, ' ') : null;
                const aiParts = aiWord ? aiWord.toLowerCase().split(' ') : [];

                if (
                    aiWord &&
                    aiParts.length === 2 &&
                    aiParts[0] === userLastSyl &&
                    !usedWords.has(aiWord.toLowerCase()) &&
                    !badWords.some(b => aiWord.toLowerCase().includes(b))
                ) {
                    usedWords.add(aiWord.toLowerCase());
                    lastWord = aiWord;
                    addMessage(aiWord, 'bot');
                } else {
                    const topicName = currentTopic === 'tet' ? 'Tết' : currentTopic === 'family' ? 'Gia đình' : 'Món ăn';
                    addMessage(`Chữ "${userLastSyl}" trong chủ đề ${topicName} tớ hết từ 2 chữ để nối rồi. Bạn thắng! 🏆`, 'bot');
                    isWordGameOver = true;
                    stopWordTimer();
                    lastWord = "";
                }
            } catch (error) {
                if (currentSession === wordGameSession) {
                    addMessage(`Chữ "${userLastSyl}" khó quá, tớ chịu thua! 🏳️`, 'bot');
                    isWordGameOver = true;
                    stopWordTimer();
                    lastWord = "";
                }
            } finally {
                if (currentSession === wordGameSession) {
                    isBotThinking = false;
                    input.placeholder = "Nhập từ nối tiếp...";
                }
            }
        }, 450);
    }

    window.resetWordGame = function() {
        wordGameSession++;
        stopWordTimer();
        isBotThinking = false;
        isWordGameOver = false;
        usedWords.clear();
        wordTimerBadge.innerText = '⏳ --:--';
        wordTimerBadge.classList.remove('urgent', 'bonus-flash');
        wordPlayArea.style.display = 'none';
        wordSetupPanel.style.display = 'block';
    }

});
