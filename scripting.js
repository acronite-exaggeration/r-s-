// _______________________________________ EXAGGERATION _______________________________________

// _______________________________________ LOADING BLOCK _______________________________________

const GAME_VERSION = '3.3.4',
gett = id => localStorage.getItem(id),
ele = id => document.getElementById(id),
flor = n => (Math.random() * n) | 0,
rand = (n = 1) => Math.random() * n;

function imgload(w) {
    const list = [], fol = ['bgis/b', 'prototypes/loco', 'prototypes/proto', 'others/'][Math.min(3,w)], r = [4,3,5,9,5,2],
    ii = [
        ['life', 'graphene', 'statup', 'statdown', 'smoke', 'sparkx', 'explosion', 'esburst', 'hvburst', 'flame'],
        ['barrel', 'barrelx', 'crate', 'rock', 'scrap', 'scrapx'],
        ['cross', 'burst', 'xgr']
    ];
    for (let i = 0; i <= r[w]; i++) {
        const img = new Image();
        img.src = fol + (w < 3 ? i : ii[w-3][i]) + `.webp?v=${GAME_VERSION}`;
        list.push(img);
    }
    return list;
}

function on(t, ...ids) {
    const z = Number.isInteger(t);
    if (!z) ids.unshift(t);
    ids.forEach(id => {
        setTimeout(() => {
            const e = ele(id);
            if (!e) return;
            e.style.pointerEvents = 'auto';
            e.style.transition = 'opacity 0.7s ease';
            e.style.opacity = 0;
            e.style.display = z ? 'block' : 'flex';
            requestAnimationFrame(() => {
                requestAnimationFrame(() => { e.style.opacity = 1 });
            });
        }, 50);
    });
}

function off(...ids) {
    ids.forEach(id => {
        setTimeout(() => {
            const e = ele(id);
            if (!e) return;
            e.style.pointerEvents = 'none';
            e.style.transition = 'opacity 0.7s ease';
            e.style.opacity = 0;
            setTimeout(() => { e.style.display = 'none' } , 750);
        }, 50);
    });
}





// _______________________________________ VARIABLE BLOCK _______________________________________

let trainMax, acc, fri, difi, tops, monsterUp, monsterBase, monsterMax, bgImg, trainImg, monsterImg, trainscale, diesel, bgChange, fide, hide, ww, CW, CH, k, l, editx, resizeTimer, loopA, lastE, eSpark, shaki, advancing, bursting, flashing,
uploop, doloop, reas, started, lifeX, lifeY, extralife, tsmp, righto, lefto, pressT, challenge, monsta, swich, crash, ski, ending, sidez, textint, interl, colint, pp, gameRunning = false, gamePaused = false,
isfps = +gett('isfpsc') ?? 1, crystals = [], obstacles = [], gpBlocks = [], signData = [],
[page, what, line, lastF, cameraX, speedX, remind, reach, border, lasttime, kb, lastly, shiftime, turn, startY, monsterCount, monsterSpeed, gpGot, run, exp, trackk, spdx, dist, generate, lastCleanup, lastOb, frames, lastfpx] = Array(28).fill(0),
[fOP, mono, requirement, spawner, timer, endx] = [0.75, 1, 50, 20, 400, 70000], [musicOn, colChange, allowed, exuping, popx, braver, braverr, gpgp] = Array(8).fill(true);

const stat = { x: 0 , rtx: false , plot: 0 }, train = { x: 60 , y: 0 , width: 300 , height: 100 , top: true },
[gameMusic, storyMusic, st, canvas, runup, spdd, distt] = [ele('musicB'), ele('musicV'), ele('storyText'), ele('gameCanvasX'), ele('runnerScore') , ele('trainSpeed') , ele('trainDistance')],
audios = ['shift', 'treasure', 'explode', 'roarx'].map(name => new Audio(`audios/${name}.mp3?v=${GAME_VERSION}`)),
cols = ['#85ff85', '#ffd979', '#ff6464', '#63aeff', '#9476fe'], cryCol = ['#00f0ff', '#ff00f0', '#00ff88', '#ffee00', '#ff6600', '#df0000', '#5800df'],
storiez = [
    'The year is 2076. A few years ago, something tragic happened... No one knows the full truth. Many believe it was a space attack.',
    'The outer world was scorched by high-radiation storms and hyper-active thunder, forcing us to hide in the Graphene caves.',
    "But even these caves aren't safe — Graphene Monsters roam within, mutated by radiation gone wrong, always hunting us.",
    'The elders say our only goal is to reach the Final Station — the end of this journey — while collecting rare Graphene and staying alive.',
    'We are the last hope of mankind, defying fate and outrunning death from the very beginning.',
    "The world was left shattered by chaos, hunger, and steel... Who would've thought old rusty trains would become our last salvation?",
    'They were heavy, durable, metallic — we modified these trains to shift tracks in hyper-dangerous conditions.',
    "And now... you're the pilot of this unstoppable beast — shifting rails and dodging doom until the very end.",
    "These trains are the sci-fi beasts of this era. That's what we call them — RAIL SHIFTER... (*__*)"
],
modalData = [[
    ['Use <strong>Arrow Keys / A & D</strong> to move<br>Press <strong>Space / S / Shift</strong> to switch tracks<br>Screen buttons for Touchscreen clarity...'],
    ['<strong>M</strong> for Mute-Unmute<br><strong>C</strong> for collecting Graphene or ExtraLife...💰<br><strong>P</strong> for Pause-Resume'],
    ['Avoid obstacles or you will crash...🚧<br>Stay alert of the Graphene Monster...👾<br>Collect ExtraLife and Benefit your Rail Shifter ❤️'],
    ['Slow down the <strong>Monster</strong> using ADVANCE...<br>Collect Minimum Graphene to unlock ADVANCE button...🎯<br>Reaching stations saves checkpoints...🚉'],
    ['Access the Sidebar if got confused...☰<br>After dying, press <strong>Continue button</strong> to resume from last checkpoint<br>Benefit from <strong>Pause-Continue & Music-Toggle</strong> features...'],
    [`Make top scores and enjoy the GamePlay...!<br>Don't forget to share a Feedback & further queries...<br>/EXAGGERATION/<br>[Version : ${GAME_VERSION}]`]
],[
    [`This game was designed and developed by <strong>Acronite Monsta</strong><br>This is the first ever game that I developed<br>All my basics and imagination are here... Enjoy!<br><strong>[Version : ${GAME_VERSION}]</strong>`],
    [`Brought to you by <strong>Exaggeration</strong> gaming studio...<br>Passionate about games, code, and creativity.. Hope you enjoy playing!<br>Feel free to share feedback & have fun 🎮<br><strong>[Version : ${GAME_VERSION}]</strong>`],
    ['Games often play a great role in <strong>Entertainment</strong><br>My Homeland and Nature has no artificial competitors!<br>But still games have their own place in each of us...<br><strong>/EXAGGERATION/</strong>']
]],
smokers = [], ctx = canvas.getContext('2d'), query = ['🔥 Why these obstacles... Hmm...', '🔥 Why only me ─ *****', '🔥 Damn... This monster', '🔥 What the Hell ─ *****'],
[backx, trainx, monsterx, obi, offImgs] = [imgload(0), imgload(1), imgload(2), imgload(4), imgload(5)], [lifeImg, gpImg, statUp, statDown, smokeImg, sparkImg, expImg, esburstImg, hvburstImg, flameImg] = imgload(3);






// _______________________________________ DIFFICULTY + SKIN SETTINGS _______________________________________

function editz(ed) {
    const dt = [8, 12, 18, 24, [5, 1], [6, 1.5], [8, 2.7], [10, 5]];
    let a = 'tr';
    if (ed < 4) {
        trainMax = dt[ed] * editx;
        acc = trainMax/25;
        fri = trainMax/35;
        tops = 24/dt[ed];
    } else {
        a = 'mr';
        [monsterBase, monsterUp] = dt[ed].map(x => x * editx);
        difi = ed - 4;
        monsterMax = monsterBase * 2;
    }
    localStorage.setItem(a + 'Edit', ed);
}

function setupSelector(x) {
    on('selector');
    ele('tit').innerText = ['Choose Train Speed','Choose Monster Difficulty'][x];
    ele('dd').innerText = ['More Speed, means Sharp Reflexes...!','Monster troubles more in higher Difficulties!'][x];
    const [slider, options] = [ele('slidez'), ele('opts')], col = ['#a9942a', '#007f04', '#cd6d00', '#7f0000'], label = ['Slow', 'Fast', 'Easy', 'Hard'], emoji = ['🐢', '😎', '🔥🔥', '⚡⚡⚡', '✌️', '😎', '😈🔥', '☠️☠️☠️'],
    buttons = options.querySelectorAll('.selectX');
    slider.value = (+gett(['trEdit','mrEdit'][x]) - x * 4) ?? 1;
    if (x) [col[0], col[1]] = [col[1], col[0]];
    buttons.forEach((btn, i) => {
        if (!(i % 2)) btn.innerText = label[x * 2 + i/2];
    })
    
    function updateSlider() {
        const value = +slider.value, c = col[value], ii = value + x * 4, pos = value * 100/3;
        buttons.forEach(btn => {
            const sel = +btn.dataset.value === value;
            btn.classList.toggle('selected', sel);
            if (sel) btn.style.setProperty('--colx', c);
        });
        slider.style.setProperty('--slider-pos', `${pos}%`);
        slider.style.background = c;
        ele('em').innerText = emoji[ii];
        editz(ii);
    }

    buttons.forEach(btn => {
        btn.onclick = () => {
            slider.value = btn.dataset.value;
            updateSlider();
        };
    });
    slider.oninput = updateSlider;
    updateSlider();
}

function usage(rank, skin) {
    let d = 'bg';
    if (skin === 0) {
        bgChange = false;
        bgImg = backx[rank];
    } else if (skin === 1) {
        d = 'tr';
        trainImg = trainx[rank];
        diesel = rank % 2 === 0;
        trainscale = diesel ? 3.5 : 3;
        train.width = train.height * trainscale;
    } else if (skin === 2) {
        d = 'mr';
        monsterImg = monsterx[rank];
    } else {
        bgChange = true;
        climate();
    }

    localStorage.setItem(d + 'Data', JSON.stringify([rank, skin]));
    const allImgs = document.querySelectorAll(skin === 1 ? '#s2 img' : '#s1 img');
    allImgs.forEach((img, i) => {
        if (skin === 2 ? i > 5 : i < 6) {
            const index = skin === 2 ? i - 6 : i;
            img.classList.toggle('selected', index === rank);
        }
    });
}

function skinz(s) {
    ele('ts').innerText = 'Choose Your ' + ['Train','Dimension','Monster'][s];
    on('skin');
    [ele('s1').style.display, ele('s2').style.display] = s ? ['flex', 'none'] : ['none', 'block'];
    if (s) {
        const imgx = document.querySelectorAll('#s1 img');
        imgx.forEach((img, i) => {
            img.style.display = (s === 1 ? i < 6 : i > 5) ? 'block' : 'none';
        })
    }
}





// _______________________________________ MODAL BLOCK _______________________________________

function showing() {
    ele('headi').innerText = `${['📘 Game Instructions' ,'👨‍💻 About the Developer'][what]}`;
    const it = modalData[what];
    ele('content').innerHTML = it[page];
    page ? on(1,'previous') : off('previous');
    page === it.length - 1 ? off('next') : on(1,'next');
}

function pagerx(t) {
    const n = modalData[what].length, m = page + t;
    if (ele('modal').style.display !== 'flex' || m < 0 || m >= n) return;
    page = m;
    showing();
    audiox(0);
}

function modling(a) {
    [what, page] = [a,0];
    showing();
    on('modal');
}





// _______________________________________ AUDIO BLOCK _______________________________________

function fadeOutMusic(m) {
    if (fide) clearInterval(fide);
    const music = m ? gameMusic : storyMusic;
    hide = setInterval(() => {
        if (music.volume > 0.05) {
            music.volume -= 0.05;
        } else {
            music.volume = 0;
            music.pause();
            clearInterval(hide);
        }
    }, 40);
}

function fadeInMusic(m) {
    if (hide) clearInterval(hide);
    const music = m ? gameMusic : storyMusic;
    music.play();
    music.volume = 0;
    fide = setInterval(() => {
        if (music.volume < 0.95) {
            music.volume += 0.05;
        } else {
            music.volume = 1;
            clearInterval(fide);
        }
    }, 40);
}

function musicToggle() {
    if (!gameRunning || gamePaused || crash) return;
    musicOn = !musicOn;
    musicOn ? fadeInMusic(1) : fadeOutMusic(1);
    ele('musicBtn').textContent = musicOn ? '🔊' : '🔇';
}

function audiox(a) {
    const aud = audios[a];
    aud.currentTime = '0';
    aud.play();
}





// _______________________________________ VIDEO BLOCK _______________________________________

function coloring() {
    const c = ['#690b0b', '#70540c', '#005b00', '#064385'];
    for (let i = c.length - 1; i > 0; i--) {
        const j = flor(i + 1);
        [c[i], c[j]] = [c[j], c[i]];
    }
    const cc = `linear-gradient(90deg, ${c.join(',')})`;
    let [b1, b2] = [ele('bg1'), ele('bg2')];
    if (colChange) [b1, b2] = [b2, b1];
    b1.style.background = cc;
    b1.style.opacity = 1;
    b2.style.opacity = 0;
    colChange = !colChange;
}

function showLine() {
    st.innerText = '';
    let i = 0;
    clearInterval(interl);
    const l = storiez[line];
    interl = setInterval(() => {
        st.innerText += l[i];
        i++;
        if (i >= l.length) clearInterval(interl);
    }, 40);
}

function storyEnd() {
    [interl,colint,textint].forEach(i => clearInterval(i));
    off('storyContainer');
    setTimeout(() => {
        ele('nextBtn').innerText = 'NEXT';
        on('skipBtn');
    }, 800);
    fadeOutMusic();
    line = 0;
}

function story() {
    storyMusic.currentTime = '0';
    on('storyContainer');
    showLine();
    fadeInMusic();
    st.style.color = cols[flor(5)];
    coloring();
    colint = setInterval(coloring, 2500);
    textint = setInterval(() => { st.style.color = cols[flor(5)] } , 7000);
}

function storyNext() {
    if (ele('storyContainer').style.display !== 'flex') return;
    line++;
    audiox(0);
    if (line < storiez.length) {
        showLine();
        if (line > storiez.length - 2) {
            off('skipBtn');
            ele('nextBtn').innerText = 'END';
        }
    } else {
        storyEnd();
    }
}





// _______________________________________ CANVAS + SCALING BLOCK _______________________________________

async function goFullscreen() {
    const elem = document.body;
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
        elem.msRequestFullscreen();
    }
    if (screen.orientation && screen.orientation.lock) {
        try {
            await screen.orientation.lock('landscape');
            console.log('Orientation locked to landscape');
        } catch (err) {
            console.warn('Orientation lock failed:', err);
        }
    }
}

function fullx(o) {
    const e = ele('fulBtn');
    e.style.opacity = '0';
    if (o) {
        pp = setTimeout(() => { e.style.display = 'none' }, 700);
    } else {
        clearTimeout(pp);
        requestAnimationFrame(() => {
            e.style.display = 'block';
            e.style.opacity = 0.5;
        });
    }
}

const wait = ms => new Promise(r => setTimeout(r, ms));

function resiz() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(1,0,0,1,0,0);
    CW = canvas.width;
    CH = canvas.height;
    train.height = CH * 0.17;
    [train.x, train.width, l, editx] = [CW/25, train.height * trainscale, CH * 0.47, Math.max(CH,CW)/1300];
    train.y = k = CH * 0.25;
    ending = endx * editx;
    editz(+(gett('trEdit') ?? 1));
    editz(+(gett('mrEdit') ?? 5));
    const isPortrait = window.innerHeight > window.innerWidth;
    ele('rotateWarning').style.display = isPortrait ? 'flex' : 'none';
    if (!gameRunning || gamePaused || isPortrait) return;
    gamePaused = isPortrait;
    requestAnimationFrame(() => {
        if (uploop) cancelAnimationFrame(uploop);
        if (doloop) cancelAnimationFrame(doloop);
        update();
    })
}

function waitUntilNoRotateWarning() {
    return new Promise(resolve => {
        const check = () => {
            const warning = ele('rotateWarning');
            const isHidden = !warning || warning.style.display === 'none';
            isHidden ? resolve() : setTimeout(check, 100);
        };
        check();
    });
}

window.addEventListener('load', async () => {
    fullx();
    resiz();
    await waitUntilNoRotateWarning();
    await wait(1500);
    on('studioIntro', 'version');
    await wait(2500);
    off('studioIntro');
    await wait(1500);
    ele('studioIntro').innerHTML = `<h3>EXAGGERATION Studio Presents...</h3>`;
    on('studioIntro');
    await wait(2500);
    off('studioIntro', 'version');
    await wait(1500);
    on('menu');
    ['bg','tr','mr'].forEach(x => {
        const [y,z] = JSON.parse(gett(x + 'Data'));
        usage(y,z);
    });
    setFps();
});

window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resiz, 100);
});

function fuller() {
    const isFull = document.fullscreenElement !== null || document.webkitFullscreenElement !== null || browserFullscreen.matches;
    fullx(isFull);
}

const browserFullscreen = window.matchMedia('(display-mode: fullscreen)');
browserFullscreen.addEventListener('change', fuller);
document.addEventListener('fullscreenchange', fuller);






// _______________________________________ SIDEBAR & GAME OVER BLOCK _______________________________________

function sideToggle() {
    if (!gameRunning || bursting || flashing || crash || sidez) return;
    setLife(false);
    on('sidebar', 'dark');
    off('fpsx', 'envy');
    sidez = gamePaused = true;
    if (musicOn) fadeOutMusic(1);
}

function taskResume() {
    if (isfps) on('fpsx');
    off('dark', 'sidebar');
    on('envy');
    sidez = gamePaused = false;
    if (musicOn) fadeInMusic(1);
    update();
    setLife(extralife);
}

function gOver() {
    off('gameCanvasX', 'envy');
    setLife(false);
    ele('gameReason').innerText = 'GAME OVER : ' + ['THE TRAIN DONE COLLISION', 'MONSTER DESTROYED THE TRAIN'][reas];
    ele('conBtn').innerText = cpKey() !== null ? 'Continue' : 'Restart';
    on('gameOver');
    allowed = true;started = false;
}

function gEnd() {
    off('gameCanvasX', 'gameOver', 'sidebar');
    on('endu');
    setTimeout(() => on('enduBtn'), 2000);
    sidez = started = false;
}

function ends() {
    sidez = started = false;
    off('gameCanvasX', 'gameOver', 'sidebar', 'dark', 'endu', 'enduBtn');
    setTimeout(() => on('menuxBtn'), 2000);
}

function conCp() {
    off('gameOver');
    startGame();
    setTimeout(() => showPopup(query[flor(2) + reas * 2]), 4500);
}





// _______________________________________ CHECKPOINT, STATS & ACHIEVEMENTS BLOCK _______________________________________

const cpKey = () => gett(`trainGameCheckpoint_${difi}`),
warns = () => on(1, 'warn', ['default','reset'][ww]);

function saveCp() {
    const cpData = [run + Math.floor((reach - CW * 10)/50), dist + reach, exp, gpGot, stat.plot + 1, requirement, difi]
    localStorage.setItem(`trainGameCheckpoint_${difi}`, JSON.stringify(cpData));
}

function loadCp() {
    reach = cameraX = exp = run = speedX = monsterCount = kb = gpGot = border = dist = stat.plot = smokers.length = 0; gameRunning = popx = true;
    [mono, requirement, monsterSpeed, ski, advancing, gamePaused, crash, challenge, monsta] = [1, 50, monsterBase, (18000 + rand(7000)) * editx];
    if (bgChange) climate();
    genX();
    setLife(extralife);
    if (isfps) on('fpsx');
    const sData = cpKey(), cp = JSON.parse(sData);
    if (sData && cp.at(-1) === difi) [run, dist, exp, gpGot, stat.plot, requirement,, stat.rtx] = cp;
}

function delCp() {
    if (ww) {
        const hasCp = [0,1,2,3].some(n => gett(`trainGameCheckpoint_${n}`) !== null);
        showPopup(hasCp ? '😎 Checkpoint removed succesfully...!' : '😤 No checkpoint exists...!');
        if (hasCp) {
            for (let i = 0; i < 4; i++) {
                localStorage.removeItem(`trainGameCheckpoint_${i}`);
            }
        }
    } else {
        ['bgData', 'trData', 'mrData', 'trEdit', 'mrEdit', 'isfpsc'].forEach(id => localStorage.removeItem(id));
        showPopup('😎 All settings default...');
        [bgImg, trainImg, monsterImg] = [];
        editz(1);
        editz(5);
        const allImgs = document.querySelectorAll('#skin img');
        allImgs.forEach(im => im.classList.remove('selected'));
    }
}

function stats() {
    const statxx = ele('statxx'), difNames = ['Easy...✌️','Medium...😎','Hard...😈','Extreme...☠️'], dcol = ['#4ba94f','#8ea94b','#a97d4b','#a94b4b'];
    let html = '';
    for (let i = 0; i < 4; i++) {
        const data = gett(`trainGameCheckpoint_${i}`), cp = data ? JSON.parse(data) : null,
        dt = cp ? `🚂 Score : ${cp[0]} | ${(cp[1]/(CW * 27)).toFixed(2)}km<br>🎯 Graphene : ${cp[3]}<br>⭐ XP : ${cp[2]}<br>📍 Platform : ${cp[4]}` : `<br><br>💾 No Checkpoint<br><br>`;
        html += `<div style="min-width:40vw;text-align:center;color:${dcol[i]};line-height:2;"><h3>Difficulty ${difNames[i]}</h3><h5>${dt}</h5></div>`;
    }
    statxx.innerHTML = html;
    on('stats');
}





// _______________________________________ SPECIAL EFFECT BLOCK _______________________________________

function doAdv() {
    if (loopA) return;
    const ad = ele('advance');
    let lastDD, lastOP;

    function ina() {
        if (!advancing || !gameRunning || crash) {
            ad.style.display = 'none';
            loopA = null;
            return;
        }
        const DD = gamePaused ? 'none' : 'block';
        if (DD !== lastDD) {
            ad.style.display = DD;
            lastDD = DD;
        }
        if (!gamePaused) {
            const OP = Math.floor(Date.now()/400) % 2 ? '0' : '1';
            if (OP !== lastOP) {
                ad.style.opacity = OP;
                lastOP = OP;
            }
        }
        loopA = requestAnimationFrame(ina);
    }
    ina();
}

function adv() {
    if (advancing && gpGot >= requirement) {
        [monsterSpeed, monsterCount, gpgp, advancing] = [monsterBase, 0, true];
        gpGot -= requirement;
        exp++;
        requirement += 2 + flor(2) + Math.round(difi/3);
        xgrBurst(1);
        setTimeout(() => {
            ['Used ADVANCE...🔥', 'XP Boost...🔥', '─ Monster Slowed Down ─'].forEach(p => showPopup(p));
        }, 1000);
    } else {
        showPopup(`🔥 Minimum ${requirement} Graphene for ADVANCE...!`);
    }
}

function xgrBurst(krg) {
    const [cx, cy] = [train.x + train.width * (krg ? 0.5 : 0.65), train.y + train.height/2], imge = krg ? esburstImg : hvburstImg, duration = 1200, waves = [{ start: 0, opacity: 1.5 }, { start: 600, opacity: 1.5 }];
    bursting = true;

    function animate(timestamp) {
        if (!lastE) lastE = timestamp;
        let alive = false;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(timestamp/600);

        for (const wave of waves) {
            const age = timestamp - lastE - wave.start;
            if (age < 0) {
                alive = true;
                continue;
            }
            const progress = age/duration;
            wave.opacity = 1.5 - progress;
            if (wave.opacity < 0) continue;
            alive = true;
            const s = CH * 1.4 * progress;
            ctx.globalAlpha = wave.opacity;
            ctx.drawImage(imge, -s/2, -s/2, s, s);
        }

        ctx.restore();
        if (alive) {
            requestAnimationFrame(animate);
        } else {
            [bursting, lastE] = [];
        }
    }
    animate();
}

function flash(f) {
    const [cww, chh, red] = [CW, CH, 0.009];
    function flas(timestamp) {
        let deltaT = Math.min((timestamp - lastF)/16.7 || 1, 5);
        lastF = timestamp || 20;
        if (fOP > 0) {
            flashing = true;
            ctx.fillStyle = f ? `rgba(0, 0, 0, ${fOP})` : `rgba(255, 255, 255, ${fOP})`;
            ctx.fillRect(0, 0, cww, chh);
            fOP -= red * deltaT;
            requestAnimationFrame(flas);
        } else {
            [fOP, lastF, flashing] = [0.75, 0];
        }
    }
    flas();
}

function doExp(chh, dt) {
    const exup = chh/110000 * dt, s = chh * mono, [cx, cy] = [train.x + train.width * 0.65 - s/2, train.y + train.height/2 - s/2];
    ctx.drawImage(expImg, cx, cy, s, s);
    mono += exup * (exuping ? 1 : -3.5);
}

function shake() {
    turn = 0;shaki = true;
    setTimeout(() => { shaki = false } , 1000);
}

function genSmoke(xgr, e) {
    smokers.push({
        x: xgr + train.width/2,
        y: train.y,
        scale: (0.5 + rand(0.5)) * e,
        opacity: 1,
        speedX: (rand() - 0.5) * e,
        speedY: (-rand(0.7) - 0.5) * e,
        grow: (0.004 + rand(0.004)) * e,
        rotation: rand(Math.PI * 2),
        spin: rand(0.02) - 0.01
    });
}

function doSmoke(xgr, dt) {
    for (let i = smokers.length - 1; i >= 0; i--) {
        const p = smokers[i], s = 64 * p.scale;
        p.opacity -= dt/100;
        if (p.x - xgr < -s || p.opacity <= 0) {
            smokers.splice(i, 1);
            continue;
        }

        p.x += p.speedX * dt;
        p.y += p.speedY * dt;
        p.scale += p.grow * dt;
        p.rotation += p.spin * dt;
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x - xgr, p.y);
        ctx.rotate(p.rotation);
        ctx.drawImage(smokeImg, -s/2, -s/2, s, s);
        ctx.restore();
    }
}

function genSpark(e) {
    eSpark = {
        x: train.x + train.width/2,
        y: train.y,
        scale: (0.5 + rand(0.5)) * e,
        rotate: rand() - 0.5,
        timi: 2 + flor(2)
    };
}

function doSparks() {
    if (!eSpark) return;
    const s = eSpark, size = 250 * s.scale;
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.translate(s.x, s.y);
    ctx.rotate(s.rotate);
    ctx.drawImage(sparkImg, -size, -size, size, size);
    ctx.restore();
    s.timi--;
    if (s.timi <= 0) eSpark = null;
}





// _______________________________________ FEATURES BLOCK _______________________________________

const setLife = a => a ? on('lifey') : off('lifey');

function doFPS(t) {
    frames++;
    const pass = t - lastfpx;
    if (pass >= 200) {
        ele('fpsx').innerText = `FPS : ${Math.round((frames * 1000)/pass)}`;
        frames = 0;
        lastfpx = t;
    }
}

function setFps() {
    const s = ele('fpsSlider');
    s.value = isfps;
    s.style.background = ['#990b0b','#007f04'][isfps];
}

ele('fpsSlider').addEventListener('input', function () {
    isfps = +this.value;
    localStorage.setItem('isfpsc', isfps);
    setFps();
});

function showPopup(msg) {
    const container = ele('popupContainer') || (() => {
        const d = document.createElement('div');
        d.id = 'popupContainer';
        d.style.position = 'fixed';
        d.style.top = '10vh';
        d.style.left = '50%';
        d.style.transform = 'translateX(-50%)';
        d.style.zIndex = '999';
        d.style.pointerEvents = 'none';
        document.body.appendChild(d);
        return d;
    })(),
    pp = document.createElement('div');
    pp.className = 'Popup';
    pp.innerText = msg;
    pp.style.opacity = '0';
    container.appendChild(pp);
    requestAnimationFrame(() => {
        pp.style.opacity = '1';
        setTimeout(() => {
            pp.style.opacity = '0';
            setTimeout(() => { pp.remove() } , 1000);
        }, 2500);
    });
}

function doLife(xgr, cww, chh) {
    if (xgr > cww * 7) return;
    const [Y, s] = [lifeY * chh, chh * 0.15];
    ctx.drawImage(lifeImg, lifeX - xgr, Y, s, s);
}





// _______________________________________ SCORE-PROGRESS & GENERATOR BLOCK _______________________________________

function progression(xgr, end, t, dt) {
    const smoothing = 1 - Math.exp(-0.1 * dt);
    spdx += (Math.abs(speedX)/dt * 7 - spdx) * smoothing;
    spdd.innerText = `${Math.round(spdx)} Km/H`;
    distt.innerText = `${((dist + reach)/(CW * 27)).toFixed(2)} Km`;

    if (!challenge) return;
    runup.innerText = `Score : ${run + Math.round(xgr/50)} || XP : ${exp}`;
    if (gpgp) {
        ele('gpBar').style.width = `${(gpGot/requirement) * 100}%`;
        ele('gpScore').textContent = `Graphene : ${gpGot}/${requirement}`;
        gpgp = false;
    }
    if (t - trackk > 300) {
        const trackWidth = ele('trackingContainer').clientWidth, percent = Math.min(1, Math.max(0, xgr/end));
        ele('tracking').style.left = `${percent * trackWidth}px`;
        trackk = t;
    }
}

function collects() {
    if (!gameRunning || gamePaused || crash) return;
    let collected;

    for (const gp of gpBlocks) {
        const gpx = gp.x - cameraX;
        if (!gp.got && gpx >= (-gp.size * CH) && gpx <= CW) {
            gp.got = gp.animating = collected = gpgp = true;
            gp.alpha = 1;
            gp.dy = 0;
            gpGot++;
        }
    }

    if (!extralife) {
        const lx = lifeX - cameraX;
        if (lx >= 0 && lx <= CW && lifeY >= 0 && lifeY <= CH) {
            extralife = collected = true;
            setLife(extralife);
        }
    }

    if (collected) audiox(1);
}

function genX() {
    ending = endx * editx; stat.x = ending;
    const [start, end] = [CW * 6 , ending - CW * 5];
    crystals = [];obstacles = [];gpBlocks = [];signData = [];
    [lifeX, lifeY] = [CW + flor(CW * 3.5) , 0.42 + rand(0.18)];

    [[CW * 1.3, CW * 3.7], [ending - CW * 4.2, CW * 4]].forEach(z => {
        for (let i = 0; i < z[1]; i += CH/3 + flor(CH/2)) {
            signData.push({ x: z[0] + i , skin: flor(3) });
        }
    })

    for (let i = 0; i < start/10; i++) {
        crystals.push({
            x: flor(start),
            y: 0.36 + rand(0.32),
            radius: 1,
            color: cryCol[flor(cryCol.length)]
        });
    }

    generate = lastOb = start; lastCleanup = cameraX;
    generateChunk(start);
    generate = Math.min(start + CW * 6, end);
}

function generateChunk(chunkStart) {
    const [d_ob, ups] = [train.width + CW/8 , CW * (0.45 - difi/10)], chunkEnd = Math.min(chunkStart + CW * 6, ending - CW * 5);
    if (chunkStart >= chunkEnd) return;
    const qq = (chunkEnd + CW * 5.5 < ending) ? 0 : CW * 7, crystalCount = Math.floor((chunkEnd + qq - chunkStart)/10);

    for (let i = 0; i < crystalCount; i++) {
        crystals.push({
            x: chunkStart + flor(chunkEnd + qq - chunkStart),
            y: 0.36 + rand(0.32),
            radius: 1,
            color: cryCol[flor(cryCol.length)]
        });
    }

    for (let i = chunkStart; i < chunkEnd; i += (flor(CW * 0.15) + ups)/tops) {
        gpBlocks.push({
            x: i,
            y: 0.42 + rand(0.18),
            size: 0.08 + rand(0.05),
            got: false,
            animating: false,
            alpha: 1,
            dy: 0
        });
    }

    for (let i = lastOb; i < chunkEnd; i += d_ob + flor(CW/5)) {
        const robs = obi[flor(obi.length)], oh = 0.12 + rand(0.05), scaler = robs.naturalWidth/robs.naturalHeight;
        lastOb = i;
        obstacles.push({
            x: i,
            height: oh,
            width: oh * scaler,
            img: robs,
            t: rand() < 0.5
        });
    }
    lastOb += d_ob + flor(CW/5);
}

function worldStream(xgr, cww, end) {
    if (xgr + cww * 4.5 > generate) {
        generateChunk(generate);
        generate = Math.min(generate + cww * 6, end - cww * 5);
    }
    if (xgr - lastCleanup >= cww * 3) {
        crystals = crystals.filter(c => c.x > lastCleanup);
        obstacles = obstacles.filter(o => o.x > lastCleanup);
        gpBlocks = gpBlocks.filter(g => g.x > lastCleanup);
        signData = signData.filter(s => s.x > lastCleanup);
        lastCleanup = xgr;
    }
}





// _______________________________________ BACKGROUND HANDLING BLOCK _______________________________________

function climate() {
    if (!bgChange) return;
    const ava = backx.filter(bg => bg !== bgImg), a = ava.length;
    if (a === 0) return;
    bgImg = ava[flor(a)];
    setTimeout(() => flash(3), 10);
}

function doBg(xgr, cww, chh) {
    const bgw = bgImg.width * (chh/bgImg.height), init = -xgr/4 % bgw;
    for (let x = init; x < cww; x += bgw) ctx.drawImage(bgImg, x, 0, bgw, chh);
    if (!bgChange || xgr < ski) return;
    climate();
    ski += (18000 + rand(7000)) * editx;
}

function doStat(xgr, cww, chh, w) {
    const [statY, statE, statR] = [chh * 0.35, chh * 0.3, chh * 0.7], x = [-5, stat.x][w] - xgr, cond = [x > -cww * 1.15, x < cww * 1.15][w];
    if (!cond) return;
    ctx.drawImage(statUp, x, 0, cww * 1.1, statY);
    ctx.drawImage(statDown, x, statR, cww * 1.1, statE);
}

function doPlot(x, chh, p) {
    const [boardW, boardH, boardY] = [chh/10, chh * 0.41, chh * 0.32], [cx, cy] = [x + boardW/2, boardY + boardH/2];
    ctx.fillStyle = '#111';
    ctx.fillRect(x, boardY, boardW, boardH);
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 4 * editx;
    ctx.strokeRect(x, boardY, boardW, boardH);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI/2);
    ctx.fillStyle = '#ffcc00';
    ctx.font = `bold ${boardW/2}px system-ui`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`Platform ─ ${stat.plot + p}`, 0, 0);
    ctx.restore();
}

function doArea(xgr, cww, end, chh) {
    const [gSize, trackU, trackD, baseY, shadowH, rpg, barGap, adjust, rGap] = [chh * 0.35, chh/20, chh/12.5, chh * 0.7, chh * 0.075, 10 * editx, 30 * editx, chh/100, cww/2],
    firstBar = Math.max(0, Math.floor((xgr - cww/32)/barGap) * barGap), lastBar = Math.min(end, xgr + cww * 1.04), firstR = Math.max(0, Math.floor((xgr - cww/20)/rGap) * rGap), lastR = Math.min(end, xgr + cww * 1.05);

    ctx.fillStyle = '#000';
    ctx.fillRect(0, gSize, cww, gSize);
    ctx.fillStyle = '#777';
    for (let i = firstBar; i <= lastBar; i += barGap) {
        const barX = i - xgr;
        ctx.fillRect(barX, gSize + trackU - adjust, rpg, trackU);
        ctx.fillRect(barX, gSize + gSize - trackD - adjust, rpg, trackU);
    }

    ctx.fillStyle = '#000';
    for (let i = firstR; i <= lastR; i += rGap) {
        const rX = i - xgr;
        for (let t = 0; t <= 3; t++) {
            ctx.fillRect(rX - rpg * t, baseY + shadowH * t, rpg * (4 + t * 2), shadowH);
        }
    }

    ctx.strokeStyle = '#341804';
    ctx.lineWidth = rpg/2;
    ctx.beginPath();
    [gSize + trackU, gSize + trackD, gSize + gSize - trackD, gSize + gSize - trackU].forEach(y => {
        ctx.moveTo(0, y);
        ctx.lineTo(cww, y);
    })
    ctx.stroke();
}

function doBoardz(x, chh, ww) {
    const [boardW, boardH, boardY, pilW, pilH, pilY] = [chh * [0.4,0.6][ww], chh/10, chh/5, chh/40, chh/20, chh * 0.3], label = ['Safe Area  >>>','Challenge Begins  >>>'][ww];
    ctx.fillStyle = '#201000';
    ctx.fillRect(x - pilW/2, pilY, pilW, pilH);
    ctx.fillStyle = '#222';
    ctx.fillRect(x - boardW/2, boardY, boardW, boardH);
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 4 * editx;
    ctx.strokeRect(x - boardW/2, boardY, boardW, boardH);
    ctx.save();
    ctx.translate(x, boardY + boardH/2);
    ctx.fillStyle = '#ffcc00';
    ctx.font = `bold ${boardH/2}px system-ui`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 8, 0);
    ctx.restore();
}

function doSign(xgr, cww, chh) {
    const [signY, size] = [chh/5, chh * 0.15];
    for (const s of signData) {
        const signX = s.x - xgr;
        if (signX > cww * 1.05) break;
        if (signX > -signY) {
            const img = offImgs[s.skin];
            ctx.drawImage(img, signX, signY, size, size);
        }
    }
}





// _______________________________________ GAME OBJECTS BLOCK _______________________________________

function doTrt(t, dt) {
    if (crash) return;
    const e = editx, baseX = train.x + Math.sin(t/50) * 3 * e;
    let baseY = train.y;
    if (swich) {
        shiftime += dt * 16.7;
        const tx = Math.min(shiftime/200, 1);
        baseY = startY + (train.y - startY) * tx;
        if (tx >= 1) {
            swich = false;
            shiftime = 0;
        }
        ctx.fillStyle = '#5dade2';
        const [barX, barS, barH] = [baseX - train.width/20, 12 * e, 100 * e];
        for (let i = 0; i < train.width * 1.1; i += barS) {
            ctx.fillRect(barX + i, baseY, 4 * e, barH);
        }
    }
    ctx.drawImage(trainImg, baseX, baseY, train.width, train.height);
}

function swicher() {
    if (swich || crash || gamePaused || !gameRunning) return;
    swich = true;
    [startY, train.y] = train.top ? [k,l] : [l,k];
    train.top = !train.top;
    audiox(0);
}

function doItems(xgr, cww, chh, dt) {
    for (const dot of crystals) {
        const dx = dot.x - xgr;
        if (dx >= -cww/20 && dx <= cww * 1.05) {
            ctx.beginPath();
            ctx.arc(dx, dot.y * chh, dot.radius, 0, Math.PI * 2);
            ctx.fillStyle = dot.color;
            ctx.fill();
        }
    }

    for (const ob of obstacles) {
        const obx = ob.x - xgr;
        if (obx > cww * 1.05) break;
        const [obh, obw] = [ob.height * chh, ob.width * chh], oby = chh * (ob.t ? 0.4 : 0.62) - obh/2;
        if (obx > -obw) ctx.drawImage(ob.img, obx, oby, obw, obh);
    }

    for (const gp of gpBlocks) {
        const gx = gp.x - xgr;
        if (gx > cww * 1.05) break;
        const gy = gp.y * chh, gs = gp.size * chh;
        if (gp.got && gp.animating) {
            gp.alpha -= 0.03 * dt;
            gp.dy -= editx * dt;
            if (gp.alpha <= 0) {
                gp.alpha = 0;
                gp.animating = false;
            }
            ctx.globalAlpha = gp.alpha;
            ctx.drawImage(gpImg, gx, gy + gp.dy, gs, gs);
            ctx.globalAlpha = 1;
        }
        if (!gp.got && gx > -gs) ctx.drawImage(gpImg, gx, gy, gs, gs);
    }
}

function spawnMonster() {
    if (monsta) return;
    monsterSpeed = monsterBase + monsterCount;
    if (monsterSpeed >= monsterMax) {
        advancing = true;
        doAdv();
        monsterSpeed = monsterMax;
    }
    monsterCount += monsterUp;
    const mons = rand() < 0.5;
    monsta = { x: cameraX + CW + 100 , y: mons ? k : l , speed: monsterSpeed , mt: mons };
    audiox(3);
}

function doMrs(xgr, t, dt) {
    if (!monsta) return;
    monsta.x -= monsta.speed * dt;
    const e = editx, [ffx, size, monsterX] = [Math.sin(t/150) * 2 * e, train.height, monsta.x - xgr], breath = crash ? ffx/2 : 0;
    ctx.save();
    ctx.globalAlpha = 0.6 + Math.sin(t/400 + rand(dt/10))/5;
    if (crash) {
        ctx.translate(monsterX + ffx, monsta.y - size/2);
        ctx.drawImage(flameImg, 0, 0, size, size * 1.2);
    } else {
        ctx.translate(monsterX + size * 1.8, monsta.y + e * 2 + ffx);
        ctx.rotate(Math.PI/2);
        ctx.drawImage(flameImg, 0, 0, size, size * 1.5);
    }
    ctx.restore();
    ctx.drawImage(monsterImg, monsterX + breath, monsta.y - breath * 5, size - breath * 2, size + breath * 5);
}

function crashup(xgr) {
    if (crash) return;
    async function collidez (r, i) {
        crash = true;
        const prevo = challenge, m = rand() < 0.5;
        challenge = false;
        off('envy');
        audiox(2);
        monsta = { x: xgr + CW * 0.9, y: m ? k : l, speed: 0, mt: m };
        shake();
        setTimeout(xgrBurst,10);
        if (!extralife) {
            if (musicOn) fadeOutMusic(1);
            gamePaused = true;
            gameRunning = false;
            off('fpsx');
            reas = r;
            reUpdate();
            await wait(3200);
            allowed = false;
        } else {
            if (i >= 0) obstacles.splice(i, 1);
            smokers.length = 0;
            showPopup('🔥 — EXTRA LIFE — 🔥');
            await wait(1500);
            exuping = false;
            await wait(1500);
            [exuping, mono, monsta, extralife, crash] = [true, 1];
            setLife(extralife);
            on('envy');
            flash();
            challenge = prevo;
            await wait(800);
            showPopup('🔥 — Resurrection — 🔥');
        }
    }

    if (monsta) {
        const mrSX = monsta.x - xgr;
        if (train.x < mrSX + train.height && train.x + train.width > mrSX && train.top === monsta.mt) {
            collidez(1);
            return;
        } else if (monsta.x < -100 || monsta.x < xgr - 500) monsta = null;
    }

    for (let i = 0; i < obstacles.length; i++) {
        const ob = obstacles[i], obSX = ob.x - xgr;
        if (obSX > CW) break;
        if (train.x < (obSX + ob.width * CH) && train.x + train.width > obSX && train.top === ob.t) {
            collidez(0, i);
            break;
        }
    }
}

async function crashStat(xgr) {
    if (stat.rtx || xgr < stat.x - train.width/2) return;
    stat.rtx = true;
    showPopup('😤 Saving the Checkpoint...! 🚉');
    saveCp();
    const Acc = acc;
    acc = 0;
    const slowDownTrain = () => {
        speedX -= Acc;
        if (speedX <= 0) {
            speedX = 0;
            return;
        }
        requestAnimationFrame(slowDownTrain);
    };
    slowDownTrain();
    await wait(2000);
    endx = 60000 + flor(15000);
    loadCp();
    acc = Acc;
    flash();
    await wait(1000);
    showPopup('😎 Checkpoint Saved...! 🚉');
}





// _______________________________________ SPEED + EVENT HANDLING BLOCK _______________________________________

function handleSpeed(xgr, dt) {
    if (crash) {
        if (shaki) {
            speedX = Math.sin(turn) * 6 * editx;
            turn += 0.3926 * dt;
        } else {
            speedX = 0;
        }
        return;
    }
    const [a, f, max] = [acc * dt, fri * dt, trainMax * dt];
    if (righto) {
        remind = 0;
        speedX = Math.min(speedX + a, max);
        if (xgr > reach) reach = xgr;
    } else if (lefto) {
        remind = 0;
        if (xgr > 0) speedX = Math.max(speedX - a, -max);
        if (xgr <= reach - 1000 || xgr <= border) {
            if (speedX !== 0) speedX = 0;
            if (braver) {
                braver = false;
                showPopup(['🔥 Brave People... Never Turn Back!',"🔥 What's the fear to move Back..."][flor(2)]);
                setTimeout(() => { braver = true } , 4000);
            }
        }
    } else {
        remind++;
        if (xgr <= 0) {
            speedX = 0;
        } else if (speedX > 0) {
            speedX = Math.max(0, speedX - f);
        } else if (speedX < 0) {
            speedX = Math.min(0, speedX + f);
        }
    }
    if (braverr && remind >= 2000/dt) {
        braverr = false;
        showPopup(["🔥 It's time to move ahead...","🔥 Let's move on Buddy..."][flor(2)]);
        setTimeout(() => { braverr = true } , 5000);
    }
}

function distanceHandler(end, cww) {
    const d1 = cww * 5.5, d2 = end - cww * 4.5;
    if (reach > d1/2 && popx) {
        showPopup('🔥 — Mortal Metal Torgue — 🔥');
        popx = false;
    } else if (!challenge && reach < d2 && reach > d1) {
        challenge = true;
        border = reach;
        on('progi');
    } else if (challenge && reach > d2) {
        challenge = false;
        border = reach;
        off('progi');
    }
}

function hyper(timez, xgr) {
    const [dt, dtt, e] = [timez - lasttime, timez - lastly, editx];
    if (dt > timer && !crash) {
        const pyro = Math.min(24, Math.abs(speedX)/e);
        timer = pyro < 4 ? 500 + rand(300) : 100 + (24 - pyro) * 20 + rand(20);
        diesel ? genSmoke(xgr, e) : genSpark(e);
        lasttime = timez;
    }
    if (dtt > 400) {
        for (let i = 0; i < crystals.length; i++) {
            crystals[i].radius = (2 + flor(5)) * e;
        }
        lastly = timez;
        if (challenge && !crash) {
            kb++;
            if (kb > spawner) {
                spawnMonster();
                kb = 0;
                spawner = 22 + flor(10);
            }
        }
    }
}





// _______________________________________ FINAL BLOCK + GAME LOOPS _______________________________________

function update(timestamp) {
    if (gamePaused || !gameRunning) return;
    let deltaT = Math.min((timestamp - tsmp)/16.7 || 1, 5);
    tsmp = timestamp || 20;
    cameraX += speedX;
    const [cww, chh, end, camx] = [CW, CH, ending, cameraX];
    ctx.clearRect(0, 0, cww, chh);
    hyper(tsmp, camx);
    handleSpeed(camx, deltaT);
    worldStream(cameraX, cww, end);
    doBg(camx, cww, chh);
    doArea(camx, cww, end + cww * 1.7, chh);
    doItems(camx, cww, chh, deltaT);
    if (camx < cww * 1.2) doStat(camx, cww, chh, 0);
    if (camx > end - cww * 1.1) doStat(camx, cww, chh, 1);
    if (!extralife) doLife(camx, cww, chh);
    distanceHandler(end, cww);
    if (camx < cww * 6) {
        if (camx > cww * 4) doBoardz(cww * 5.4 - camx, chh, 1);
        doSign(camx, cww, chh);
    } else if (camx > end - cww * 6) {
        if (camx < end - cww * 4.3) doBoardz(end - cww * 4.6 - camx, chh, 0);
        doSign(camx, cww, chh);
    }
    diesel ? doSmoke(camx, deltaT) : doSparks();
    doTrt(tsmp, deltaT);
    doMrs(camx, tsmp, deltaT);
    if (camx < cww * 1.6) doPlot(cww/2 - camx, chh, 0);
    if (camx > end - cww * 0.4) doPlot(stat.x + cww/2 - camx, chh, 1);
    progression(reach - cww * 5.5, end - cww * 10, tsmp, deltaT);
    crashup(camx);
    crashStat(camx);
    if (isfps) doFPS(tsmp);
    if (crash) doExp(chh/2.5, deltaT);
    uploop = requestAnimationFrame(update);
}

function reUpdate(timestamp) {
    if (allowed) {
        let deltaT = (timestamp - tsmp)/16.7 || 1;
        tsmp = timestamp;
        cameraX += speedX;
        const [cww, chh, end, camx] = [CW, CH, ending, cameraX];
        ctx.clearRect(0, 0, cww, chh);
        handleSpeed(camx, deltaT);
        doBg(camx, cww, chh);
        doArea(camx, cww, end + cww * 1.7, chh);
        doItems(camx, cww, chh, deltaT);
        doMrs(camx, tsmp, deltaT);
        doExp(chh/2.5, deltaT);
        doloop = requestAnimationFrame(reUpdate);
    } else {
        setTimeout(gOver, 250);
    }
}

async function startGame() {
    if (started) return;
    started = true;
    const help = [
        '😤 You can always set Train Speed from Settings',
        '😤 Boost your Reflexes by increasing difficulty & speed',
        '😤 You can always set Monster Difficulty from Settings',
        '🔥 Track & Enable game FPS via settings',
        '😤 You can reset your progress or default the settings',
        '🔥 Always learn from your tiny mistakes',
        '😎 Use Toggle-Music and Pause-Resume feature effectively',
        '😎 Collect Graphene or ExtraLife ❤️ using 💰 button',
        '😎 Increase your XP + Slow down Monster ─ by practicing ADVANCE',
    ];
    on('dark');
    await wait(500);
    showPopup(help[flor(help.length)]);
    await wait(3500);
    loadCp();
    off('dark', 'progi');
    on('gameCanvasX', 'envy');
    if (musicOn) fadeInMusic(1);
    update();
    flash();
}

ele('startBtn').addEventListener('click', () => {
    if (bgImg && trainImg && monsterImg) {
        off('menuxBtn');
        gameMusic.currentTime ='0';
        startGame();
        setTimeout(() => showPopup('🔥 Time for the Torgue 🔥'), 4500);
    } else {
        showPopup('Please Choose All the Skins for the GamePlay First...!');
    }
});





// _______________________________________ CONTROLS _______________________________________

const isKey = (e, keys) => keys.includes(e.key) || keys.includes(e.code);

window.addEventListener('keydown', (e) => {
    if (isKey(e, ['Space'])) e.preventDefault();
    if (isKey(e, ['m', 'M'])) musicToggle();
    if (isKey(e, ['c', 'C'])) collects();
    if (isKey(e, ['p', 'P'])) sideToggle();
    if (isKey(e, ['Space', 'Shift', 's', 'S']) && !pressT) {
        swicher();
        pressT = true;
        storyNext();
    }
    if (isKey(e, ['ArrowRight', 'd', 'D'])) {
        righto = true;
        pagerx(1);
    }
    if (isKey(e, ['ArrowLeft', 'a', 'A'])) {
        lefto = true;
        pagerx(-1);
    }
});

window.addEventListener('keyup', (e) => {
    if (isKey(e, ['Space', 'Shift', 's', 'S'])) pressT = false;
    if (isKey(e, ['ArrowRight', 'd', 'D'])) righto = false;
    if (isKey(e, ['ArrowLeft', 'a', 'A'])) lefto = false;
});

function setupHoldButton(el, onStart, onEnd) {
    el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        onStart();
    });

    el.addEventListener('pointerup', (e) => {
        el.releasePointerCapture(e.pointerId);
        onEnd();
    });

    el.addEventListener('pointercancel', (e) => {
        el.releasePointerCapture(e.pointerId);
        onEnd();
    });
    
    el.addEventListener('pointerleave', (e) => {
        if (el.hasPointerCapture(e.pointerId)) {
            el.releasePointerCapture(e.pointerId);
            onEnd();
        }
    });
}

setupHoldButton(ele('lefter'), () => {lefto = true}, () => {lefto = false});
setupHoldButton(ele('righter'), () => {righto = true}, () => {righto = false});

ele('switcher').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    swicher();
});

ele('coll').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    collects();
});

// _______________________________________ EXAGGERATION _______________________________________