(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const scenes = window.scenes;
  const ids = Object.keys(scenes);
  const pictures = [...document.querySelectorAll('.picture')];
  const dialog = $('#dialog');
  const storeKey = 'travel-spots.v2';
  const pageSize = 10;
  const goal = index => index < 15 ? 5 : index < 35 ? 6 : 7;
  const totalSpots = ids.reduce((n, _, index) => n + goal(index), 0);
  const award = record => Math.max(1, record.stock);
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const icon = name => '<svg aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  function sceneUrl(id) { return `assets/${id}.webp`; }

  function shuffle(items) {
    const order = [...items];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  function newRound(last) {
    const order = shuffle(ids);
    if (order[0] === last) order.push(order.shift());
    return {order, current: 0, levels: {}, sound: true};
  }

  function pickDetails(key, index, previous) {
    const pool = shuffle(scenes[key].spots.map((_, n) => n));
    const size = goal(index);
    let picks = pool.slice(0, size);
    if (size < pool.length && previous && picks.every(n => previous.includes(n))) {
      picks[0] = pool[size];
    }
    return picks;
  }

  function makeLevel(key, index, previous) {
    return {
      found: [], stock: 3, hint: null, ms: 0,
      best: previous?.best ?? null, stars: previous?.stars ?? 0,
      picks: pickDetails(key, index, previous?.picks),
      flipped: Math.floor(Math.random() * (1 << goal(index)))
    };
  }

  function matchingSave(data) {
    return Array.isArray(data?.order) && data.order.length === ids.length &&
      ids.every(key => data.order.includes(key)) && data.order[data.current] &&
      data.levels && data.order.every((key, index) => {
        const record = data.levels[key];
        if (!record) return true;
        const valid = n => Number.isInteger(n) && n >= 0 && n < goal(index);
        return record.picks?.length === goal(index) &&
          record.picks.every(n => scenes[key].spots[n]) && record.found.every(valid) &&
          (record.hint === null || valid(record.hint));
      });
  }

  // V1 save indexes refer to the original first five details on each picture.
  // Keep visited levels in place and shuffle the new pictures into the free slots.
  function upgrade(old) {
    if (old?.order?.length !== 6 || !old.levels || !old.order.every(key => ids.includes(key))) return;
    const data = newRound();
    data.sound = old.sound;
    data.current = old.current;
    const available = data.order.filter(key => !old.levels[key]);
    data.order = data.order.map((_, index) => {
      const key = old.order[index];
      const record = old.levels[key];
      if (!record) return available.pop();
      data.levels[key] = {...record, picks:[0,1,2,3,4], flipped:0, stars:record.best == null ? 0 : award(record)};
      return key;
    });
    if (old.order.every(key => old.levels[key]?.best != null)) data.current = 6;
    return data;
  }

  function restore() {
    try {
      const data = JSON.parse(localStorage.getItem(storeKey));
      if (matchingSave(data)) return data;
      const upgraded = upgrade(JSON.parse(localStorage.getItem('travel-spots.v1')));
      if (matchingSave(upgraded)) return upgraded;
    } catch { /* Some private browser modes disable storage. */ }
    return newRound();
  }

  function save() {
    try { localStorage.setItem(storeKey, JSON.stringify(game)); } catch { /* Play in memory. */ }
  }

  let game = restore(), id, level, scene;
  let ready = false, loadingToken = 0, winningTimer, toastTimer;
  const finished = () => level.found.length === scene.spots.length;
  const active = () => ready && !dialog.open && !document.hidden && !finished();

  function toast(message) {
    clearTimeout(toastTimer);
    $('#toast').textContent = message;
    $('#toast').classList.add('visible');
    toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 1900);
  }

  const format = ms => {
    const total = Math.floor(ms / 1000);
    const pad = n => String(n).padStart(2, '0');
    return pad(Math.floor(total / 60)) + ':' + pad(total % 60);
  };
  let since = null;
  function updateTime() {
    const now = performance.now();
    if (since !== null) level.ms += now - since;
    since = active() ? now : null;
    const next = format(level.ms);
    if ($('#clock').textContent !== next) $('#clock').textContent = next;
  }
  setInterval(updateTime, 250);
  setInterval(() => { if (active()) save(); }, 5000);
  document.addEventListener('visibilitychange', () => {
    updateTime();
    if (document.hidden) { clearGesture(); save(); }
  });
  window.addEventListener('pagehide', () => { updateTime(); save(); });

  // Short synthesized chimes keep audio local and start only after a gesture.
  let audio;
  function chime(notes, duration = .14, gain = .08) {
    if (!game.sound) return;
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      notes.forEach((frequency, index) => {
        const osc = audio.createOscillator(), volume = audio.createGain();
        const at = audio.currentTime + index * .09;
        osc.type = 'sine';
        osc.frequency.value = frequency;
        volume.gain.setValueAtTime(.001, at);
        volume.gain.exponentialRampToValueAtTime(gain, at + .013);
        volume.gain.exponentialRampToValueAtTime(.001, at + duration);
        osc.connect(volume).connect(audio.destination);
        osc.start(at);
        osc.stop(at + duration + .01);
      });
    } catch { /* Audio may be unavailable in an embedded browser. */ }
  }

  function updateSound() {
    document.body.classList.toggle('muted', !game.sound);
    $('#sound').setAttribute('aria-label', game.sound ? '关闭音效' : '开启音效');
  }
  $('#sound').onclick = () => {
    game.sound = !game.sound;
    updateSound();
    save();
    if (game.sound) chime([587, 880]);
  };

  const view = {scale: 1, x: 0, y: 0};
  function setView(scale, x, y) {
    view.scale = clamp(scale, 1, 3.5);
    view.x = clamp(x, 1 - view.scale, 0);
    view.y = clamp(y, 1 - view.scale, 0);
    for (const pic of pictures) {
      pic.querySelector('.world').style.transform =
        `translate(${100 * view.x}%,${100 * view.y}%) scale(${view.scale})`;
    }
    const enlarged = view.scale > 1;
    document.body.classList.toggle('zoomed', enlarged);
    $('#zoom').setAttribute('aria-pressed', enlarged);
    $('#zoom span').textContent = enlarged ? '缩小' : '放大';
  }

  function focusSpot(spot, scale) {
    setView(scale, .5 - spot.x * scale / 1200, .5 - spot.y * scale / 800);
  }
  $('#zoom').onclick = () => {
    if (!ready) return;
    chime([523]);
    if (view.scale > 1) setView(1, 0, 0);
    else {
      focusSpot(scene.spots[level.hint] || {x:600, y:400}, 2);
      toast('拖动任意一张图，两张图会一起移动');
    }
  };

  function updateHud(animate = false) {
    const count = level.found.length;
    $('#progress').setAttribute('aria-valuenow', count);
    $('#progress').setAttribute('aria-valuemax', scene.spots.length);
    $('#board').setAttribute('aria-label', '找出' + scene.spots.length + '处不同');
    $('#goal').textContent = scene.spots.length;
    $('#found').textContent = count;
    $('#stars').innerHTML = scene.spots.map((_, i) =>
      `<svg class="${i < count ? 'lit' : ''}${animate && i === count-1 ? ' new' : ''}"><use href="#i-star"/></svg>`
    ).join('');
    const hint = $('#hint');
    hint.disabled = !ready || (!finished() && !level.stock && level.hint === null);
    $('#zoom').disabled = !ready;
    $('#pause').disabled = !ready || finished();
    if (finished()) {
      hint.innerHTML = (roundComplete() ? '再来一轮' : '下一关') + icon('right');
    } else {
      if (!$('#stock')) hint.innerHTML = icon('bulb') + '提示<span id="stock"></span>';
      $('#stock').textContent = level.stock;
    }
  }

  function putMark(world, point, className, width) {
    const mark = document.createElement('span');
    mark.className = className;
    mark.style.left = point.x / 12 + '%';
    mark.style.top = point.y / 8 + '%';
    if (width) mark.style.width = width / 12 + '%';
    world.append(mark);
    return mark;
  }
  function updateMarks(newIndex) {
    for (const picture of pictures) {
      const world = picture.querySelector('.world');
      world.querySelectorAll('.tip,.marker').forEach(node => node.remove());
      for (const index of level.found) {
        const point = scene.spots[index];
        putMark(world, point, 'marker' + (index === newIndex ? ' flash' : ''), 2 * point.r + 18);
      }
      if (level.hint !== null) {
        const target = scene.spots[level.hint];
        putMark(world, target, 'tip', Math.max(144, target.r * 3.1));
      }
    }
  }

  function loadScene(index, replay = false) {
    clearTimeout(winningTimer);
    const token = ++loadingToken;
    if (dialog.open) dialog.close();
    ready = false;
    if (level) updateTime();
    clearGesture();
    game.current = index;
    id = game.order[index];
    if (replay || !game.levels[id]) game.levels[id] = makeLevel(id, index, game.levels[id]);
    level = game.levels[id];
    scene = {name: scenes[id].name, spots:level.picks.map((n,i) => {
      const spot = scenes[id].spots[n];
      return level.flipped & (1 << i) ? {...spot, a:spot.b, b:spot.a} : spot;
    })};
    $('#title').textContent = scene.name;
    $('#number').textContent = index + 1;
    $('#levelTotal').textContent = ids.length;
    $('#toast').classList.remove('visible');
    $('.pair').classList.remove('concealed');
    const loading = $('#load');
    loading.hidden = false;
    loading.textContent = '正在准备插画…';
    const loaded = pictures.map((pic, i) => {
      const side = i === 0 ? 'a' : 'b';
      pic.innerHTML = `<div class="world" aria-hidden="true"><img draggable="false" alt="">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="none">${scene.spots.map(s => s[side]).join('')}</svg></div>`;
      const img = pic.querySelector('img');
      return new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = sceneUrl(id);
      });
    });
    setView(1, 0, 0);
    updateHud();
    updateMarks();
    updateTime();
    save();
    Promise.all(loaded).then(() => {
      if (loadingToken !== token) return;
      loading.hidden = true;
      ready = true;
      updateTime();
      updateHud();
    }).catch(() => {
      if (loadingToken !== token) return;
      loading.innerHTML = '<button>加载失败，点此重试</button>';
      loading.firstChild.onclick = () => loadScene(index);
    });
  }

  function attempt(pic, x, y) {
    if (!active()) return;
    const extra = 1200 / (pic.clientWidth * view.scale);
    // Enlarge the hit area on phones without requiring a pinpoint tap.
    const index = scene.spots.findIndex(spot =>
      Math.hypot(x - spot.x, y - spot.y) <= Math.max(spot.r + 9, Math.min(78, 21 * extra))
    );
    if (index < 0) {
      const mark = putMark(pic.querySelector('.world'), {x,y}, 'miss');
      mark.innerHTML = icon('close');
      mark.style.scale = 1 / view.scale;
      setTimeout(() => mark.remove(), 550);
      chime([214, 152], .1, .045);
      return;
    }
    if (level.found.includes(index)) {
      updateMarks(index);
      return;
    }
    level.found.push(index);
    if (level.hint === index) level.hint = null;
    updateTime();
    updateHud(true);
    updateMarks(index);
    $('#announce').textContent = '找到了' + scene.spots[index].label + '，已找到' + level.found.length + '处';
    const pitch = [523, 587, 659, 784, 880, 988, 1047][level.found.length - 1];
    chime([pitch, pitch * 1.5], .25);
    if (finished()) {
      level.best = Math.min(level.ms, level.best ?? Infinity);
      level.stars = Math.max(level.stars, award(level));
      if (view.scale > 1) setView(1, 0, 0);
      winningTimer = setTimeout(() => {
        if (!dialog.open) {
          chime([523, 659, 784, 1047], .38);
          show('win');
        }
      }, 680);
    }
    save();
  }

  $('#hint').onclick = () => {
    if (finished()) { advance(); return; }
    if (!active()) return;
    if (level.hint === null) {
      if (!level.stock) return;
      const missing = scene.spots.map((_, i) => i).filter(i => !level.found.includes(i));
      level.hint = missing[Math.floor(Math.random() * missing.length)];
      level.stock--;
    }
    chime([784, 1047], .2);
    focusSpot(scene.spots[level.hint], view.scale);
    updateHud();
    updateMarks();
    toast('看看金色圆圈里的细节');
    save();
  };

  // Store gesture offsets as fractions of the visible image so both views
  // continue to match after a resize, including a phone rotation.
  const pointers = new Map();
  let gesture = null;
  function clearGesture() { pointers.clear(); gesture = null; }
  function gestureCoords() {
    const [a, b = a] = pointers.values();
    const pic = gesture.pic;
    return {
      x: (a.x + b.x) / 2 / pic.clientWidth,
      y: (a.y + b.y) / 2 / pic.clientHeight,
      distance: Math.hypot(a.x - b.x, a.y - b.y)
    };
  }
  function beginGesture(pic, moved) {
    gesture = {pic, moved, ...view};
    gesture.origin = gestureCoords();
  }
  const cursor = {x:600, y:400};
  for (const pic of pictures) {
    function local(event) {
      const rect = pic.getBoundingClientRect();
      return { x: event.clientX - rect.left - pic.clientLeft, y: event.clientY - rect.top - pic.clientTop };
    }
    pic.oncontextmenu = event => event.preventDefault();
    // A drag inside the picture must not start a browser fling and swallow
    // the next tap on a control. Pointer events handle the movement.
    pic.addEventListener('touchmove', event => {
      if (event.cancelable) event.preventDefault();
    }, {passive: false});
    pic.onpointerdown = event => {
      if (event.button !== 0 || !ready || pointers.size >= 2 || gesture && gesture.pic !== pic) return;
      event.preventDefault();
      document.querySelector('.cursor')?.remove();
      pic.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, local(event));
      beginGesture(pic, pointers.size > 1);
    };
    pic.onpointermove = event => {
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, local(event));
      const now = gestureCoords(), start = gesture.origin;
      if (Math.hypot((now.x - start.x)*pic.clientWidth, (now.y - start.y)*pic.clientHeight) > 7) gesture.moved = true;
      if (!gesture.moved) return;
      const zoom = start.distance ? clamp(gesture.scale * now.distance / start.distance, 1, 3.5) : gesture.scale;
      const ratio = zoom / gesture.scale;
      setView(zoom, now.x - (start.x - gesture.x) * ratio, now.y - (start.y - gesture.y) * ratio);
    };
    pic.onpointerup = event => {
      if (!pointers.has(event.pointerId)) return;
      const point = local(event);
      const tap = !gesture.moved;
      pointers.delete(event.pointerId);
      if (pointers.size) beginGesture(pic, true);
      else clearGesture();
      if (tap) attempt(pic, (point.x / pic.clientWidth - view.x) * 1200 / view.scale,
        (point.y / pic.clientHeight - view.y) * 800 / view.scale);
    };
    pic.onlostpointercapture = pic.onpointercancel = event => {
      if (pointers.has(event.pointerId)) clearGesture();
    };
    pic.onkeydown = event => {
      if (!active()) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        attempt(pic, cursor.x, cursor.y);
        return;
      }
      const step = event.shiftKey ? 60 : 18;
      const dir = {ArrowUp: [0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0]}[event.key];
      if (!dir) return;
      event.preventDefault();
      cursor.x = clamp(cursor.x + step * dir[0], 0, 1200);
      cursor.y = clamp(cursor.y + step * dir[1], 0, 800);
      if (view.scale > 1) focusSpot(cursor, view.scale);
      drawCursor();
    };
    function drawCursor() {
      document.querySelector('.cursor')?.remove();
      putMark(pic.querySelector('.world'), cursor, 'cursor');
    }
    pic.onfocus = () => { if (pic.matches(':focus-visible')) drawCursor(); };
    pic.onblur = () => pic.querySelector('.cursor')?.remove();
  }

  const completedCount = () => game.order.filter(key => game.levels[key]?.best != null).length;
  const roundComplete = () => completedCount() === ids.length;
  function nextIndex() {
    for (let offset = 1; offset <= ids.length; offset++) {
      const index = (game.current + offset) % ids.length;
      if (game.levels[game.order[index]]?.best == null) return index;
    }
    return -1;
  }
  function advance() {
    const next = nextIndex();
    if (next < 0) {
      game = {...newRound(id), sound:game.sound};
      loadScene(0);
    } else loadScene(next);
  }

  function medals(stars, style) {
    const pieces = [1,2,3].map(n => `<svg class="${n <= stars ? 'earned' : 'empty'}" aria-hidden="true"><use href="#i-star"/></svg>`);
    return `<span class="${style}" aria-label="${stars} 颗星">${pieces.join('')}</span>`;
  }
  function gallery(page = Math.floor(game.current / pageSize)) {
    const first = page * pageSize;
    const done = completedCount();
    const tabs = Array.from({length:Math.ceil(ids.length / pageSize)}, (_, n) => {
      const range = (n * pageSize + 1) + '–' + Math.min((n+1) * pageSize, ids.length);
      return `<button data-page="${n}" aria-pressed="${n === page}" aria-label="第 ${range} 关">${range}</button>`;
    });
    const cards = game.order.slice(first, first + pageSize).map((key, i) => {
      const index = first + i;
      const record = game.levels[key];
      const complete = record?.best != null;
      const name = scenes[key].name;
      const status = complete ? '已通关，最佳用时 ' + format(record.best)
        : (record ? '已找到 ' + record.found.length + ' / ' + goal(index) : '找 ' + goal(index) + ' 处');
      const progress = complete ? medals(record.stars, 'medals') :
        `<span class="remaining">${record ? record.found.length + '/' + goal(index) : goal(index) + ' 处'}</span>`;
      return `<button data-level="${index}" title="${status}" aria-label="第 ${index + 1} 关 ${name}，${status}"
          class="${index === game.current ? 'playing' : ''}">
        <img alt="" decoding="async" src="${sceneUrl(key)}">
        <b class="serial">${index + 1}</b><span class="caption">${name}${progress}</span>
      </button>`;
    });
    return `<div class="album-title"><h3 id="dialogTitle">旅行图册</h3>
      <span>已通关 <strong>${done} / ${ids.length}</strong></span><button type="button" data-action="clear" class="reset-records">清除记录</button></div>
      <div class="meter"><div style="width:${100 * done / ids.length}%"></div></div>
      <div class="ranges" role="group" aria-label="选择关卡范围">${tabs.join('')}</div>
      <div class="gallery">${cards.join('')}</div>`;
  }


  const row = body => '<div class="row">' + body + '</div>';
  const action = (name, label, gold = false) => `<button data-action="${name}" class="${gold ? 'gold' : ''}">${label}</button>`;
  function show(type) {
    clearTimeout(winningTimer);
    clearGesture();
    $('#toast').classList.remove('visible');
    const heading = name => '<h3 id="dialogTitle">' + name + '</h3>';
    let html;
    switch (type) {
      case 'levels':
        html = gallery();
        break;
      case 'pause':
        html = heading('已暂停') + `<p>第 ${game.current + 1} 关 · ${scene.name}</p>
          <p>找到 ${level.found.length} / ${scene.spots.length} 处　用时 ${format(level.ms)}</p>`
          + row(action('close', '继续游戏', true));
        break;
      case 'help':
        html = heading('怎么玩') +
          `<div class="explain">
            <p>${icon('grid')}每轮随机排列 ${ids.length} 个场景。点任意一张图找不同，集齐上方的星星即可过关。</p>
            <p>${icon('zoom')}用双指缩放，或点「放大」。拖动一张图，两张图会同步移动。</p>
            <p>${icon('bulb')}每关有 3 次提示。不用提示得 3 星，用 1 次得 2 星，用 2 次或以上得 1 星。</p>
            <p>${icon('clock')}不限时，点错不扣分。第 16 关起找 6 处，第 36 关起找 7 处。进度在本机自动保存。</p>
          </div>` + row(action('close', '知道了', true));
        break;
      case 'restart':
        html = heading('重新挑战本关？') + '<p>重新出题，清空本关的计时和标记。<br>保留最佳成绩，恢复 3 次提示。</p>' +
          row(action('close', '取消') + action('replay', '重玩本关', true));
        break;
      case 'win': {
        const final = roundComplete();
        const total = Object.values(game.levels).reduce((sum, record) => sum + (record.best ?? 0), 0);
        const next = nextIndex();
        const preview = final ? '' :
          `<div class="next-card"><img alt="" src="${sceneUrl(game.order[next])}">
            <div><small>下一站 · 第 ${next + 1} 关</small><strong>${scenes[game.order[next]].name}　找 ${goal(next)} 处</strong></div></div>`;
        html = medals(award(level), 'victory') +
          heading(final ? '全部通关！' : '闯关成功！') +
          `<div class="result"><p>${final ? '完成 ' + ids.length + ' 个场景，找齐 ' + totalSpots + ' 处不同' : scene.name + ' · 找齐 ' + scene.spots.length + ' 处不同'}</p>
          <p>${final ? '各关最佳用时合计' : '本关用时'} <strong>${format(final ? total : level.ms)}</strong></p></div>` + preview +
          row(action('replay', '再玩一次') + action('advance', (final ? '再来一轮' : '下一关') + icon('right'), true));
        break;
      }
      default: return;
    }
    dialog.dataset.type = type;
    $('#content').innerHTML = html;
    $('.pair').classList.add('concealed');
    dialog.showModal();
    updateTime();
    save();
  }

  dialog.addEventListener('close', () => {
    $('.pair').classList.remove('concealed');
    $('#content').replaceChildren();
    updateTime();
  });
  dialog.onclick = event => {
    const button = event.target.closest('button');
    if (!button) {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientY < rect.top || event.clientX > rect.right || event.clientY > rect.bottom) dialog.close();
      }
      return;
    }
    if (button.dataset.page !== undefined) {
      const page = Number(button.dataset.page);
      $('#content').innerHTML = gallery(page);
      dialog.scrollTop = 0;
      dialog.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
      chime([659], .08);
    } else if (button.dataset.level !== undefined) {
      const index = Number(button.dataset.level);
      if (index === game.current && !finished()) dialog.close();
      else loadScene(index, game.levels[game.order[index]]?.found.length === goal(index));
    } else if (button.dataset.action === 'advance') advance();
    else if (button.dataset.action === 'replay') loadScene(game.current, true);
    else if (button.dataset.action === 'clear') { if (confirm('清除本机全部游戏进度和记录？')) { const sound = game.sound; game = newRound(id); game.sound = sound; try { localStorage.removeItem('travel-spots.v1'); } catch (_) {} save(); dialog.close(); loadScene(game.current); } }
    else dialog.close();
  };
  for (const type of ['help', 'levels', 'restart', 'pause']) {
    $('#' + type).onclick = () => { chime([587], .09); show(type); };
  }
  updateSound();
  loadScene(game.current);
})();
