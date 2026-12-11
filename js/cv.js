// Скрипты страницы — один обычный файл, не модуль: так страница одинаково работает
// на сервере и открытая с диска (модули браузер с диска не загружает). Каждая часть
// лежит в своей области видимости — как была отдельным модулем; код тот же,
// изменены только строки import и export, а import.meta — адресом этого файла.
// Разделы:
//   lattice — приёмы сайта kovalseo.com
//   лупа    — растровая «лупа» сайта kovalseo.com, без изменений
//   ink     — «чернильная» волна смены экранов
//   reveal  — проявление и скрытие элементов
//   ui      — шапка, маркеры, счётчик, «растр»-надписи
//   deck    — движок экранов: колесо, свайп, клавиши, ссылки
(() => {
'use strict';
// Адрес этого файла — вместо import.meta.url из библиотеки сайта.
const scriptUrl = document.currentScript?.src ?? location.href;

/* --- lattice — приёмы сайта kovalseo.com ------------------------------------*/
const lattice = (() => {
  var e=[[0,1],[.12,.97],[.24,.88],[.36,.72],[.48,.52],[.6,.32],[.72,.16],[.84,.06],[1,0]],t=[[0,32,8,40,2,34,10,42],[48,16,56,24,50,18,58,26],[12,44,4,36,14,46,6,38],[60,28,52,20,62,30,54,22],[3,35,11,43,1,33,9,41],[51,19,59,27,49,17,57,25],[15,47,7,39,13,45,5,37],[63,31,55,23,61,29,53,21]],n=t=>{if(t>=1)return 0;for(let n=1;n<e.length;n++){let[r,i]=e[n];if(t<=r){let[a,o]=e[n-1];return o+(t-a)/(r-a)*(i-o)}}return 0},r=e=>(Math.round(e)%8+8)%8;function i(e,i=0,a=0){let o=Math.ceil(e/8),s=``;for(let c=-o;c<o;c++){let l=null;for(let u=-o;u<=o;u++){let d=u*8+4,f=c*8+4,p=t[r(c+a)][r(u+i)],m=u<o&&n(Math.hypot(d,f)/e)>(p+.5)/64;m&&l===null&&(l=u),!m&&l!==null&&(s+=`M${l*8} ${c*8}h${(u-l)*8}v8h${-(u-l)*8}z`,l=null)}}return s}function a(e){let t=new Map;return(n,a)=>{let o=r(n/8),s=r(a/8),c=s*8+o,l=t.get(c);return l===void 0&&(l=i(e,o,s),t.set(c,l)),l}}function o(e,t){let n=e=>(-e%8+8)%8;return{x:n(e),y:n(t)}}var s=`conic-gradient(from 270deg at 50% 50%, #000 90deg, #0000 0)`,c=e=>navigator.vendor.startsWith(`Apple`)?s:`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${e}' shape-rendering='crispEdges'><rect width='${e/2}' height='${e/2}'/></svg>`)}")`,l=[`mask-image`,`mask-size`,`mask-repeat`,`mask-position`],u=e=>{let t=e.getBoundingClientRect();return o(Math.round(t.left),Math.round(t.top))},d={at:-1,y:NaN,h:NaN,on:!1},f=e=>{e===null?d.on=!1:e===d.at?d.on=!0:d={at:e,y:NaN,h:NaN,on:!0}},p=()=>d.on?(Number.isNaN(d.y)&&(d.y=scrollY),d.y):scrollY,m=()=>d.on?(Number.isNaN(d.h)&&(d.h=innerHeight),d.h):innerHeight,h=e=>{let t=e.getBoundingClientRect();return{left:Math.round(t.left),top:t.top+p()}},g=e=>o(e.left,Math.round(e.top-p())),_=(e,t,n)=>{if(!t){for(let t of l)e.style.removeProperty(t),e.style.removeProperty(`-webkit-${t}`);return}let r=n??u(e),i={"mask-image":c(t),"mask-size":`${t}px ${t}px`,"mask-repeat":`repeat`,"mask-position":`${r.x}px ${r.y}px`};for(let[t,n]of Object.entries(i))e.style.setProperty(t,n),e.style.setProperty(`-webkit-${t}`,n)},v=e=>{let t=.15*parseFloat(getComputedStyle(e).fontSize)/4>=3.9?4:2;return[t*2,t]},y=.045,b=`/=·:`,x=.05,S=e=>Math.min(1,Math.max(0,e)),C=e=>!e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey,w=e=>{let t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(;n.nextNode();){let e=n.currentNode.textContent?.trim();e&&t.push(e)}return t.join(` `).replace(/\s+/g,` `)},T=(e,t)=>{e.style.visibility=t?``:`hidden`},E=(e,t,n=y,r)=>{let i=NaN;return{at:a=>{let o=Math.floor(a/n),s=a<0?-1:o<t.length?t[o]:0;return s!==i&&(i=s,T(e,s>=0),_(e,Math.max(0,s),typeof r==`function`?s>0?r():void 0:r)),a>=t.length*n},end:()=>{T(e,!0),_(e,0)}}},D=e=>t=>{let n=e.childNodes.length===1&&e.firstChild.nodeType===Node.TEXT_NODE?e.firstChild:null;n?n.data!==t&&(n.data=t):e.textContent=t},O=(e,t,n,r=!1)=>{let i=``,a=-1,o=``;return{at:s=>{let c=S(s/n),l=r?s<0?e.length:Math.ceil((1-c)*e.length):Math.floor(c*e.length),u=Math.floor(s/x);u!==a&&(a=u,o=[...e].map(e=>e.trim()?b[Math.floor(Math.random()*4)]:e).join(``));let d=!r&&s<0?e:e.slice(0,l)+o.slice(l);return d!==i&&t(i=d),c>=1},end:()=>t(e)}},k=(e,t,n,r)=>{let i=e,a=-1,o=``,s=Math.max(e.length,t.length);return{at:c=>{if(c<0)return!1;let l=S(c/r),u=Math.round(e.length+(t.length-e.length)*l),d=Math.min(u,Math.floor(l*t.length)),f=Math.floor(c/x);f!==a&&(a=f,o=Array.from({length:s},()=>b[Math.floor(Math.random()*4)]).join(``));let p=l>=1?t:t.slice(0,d)+o.slice(d,u);return p!==i&&n(i=p),l>=1},end:()=>n(t)}},A=(e,t,n=e.textContent??``)=>O(n,t=>{e.textContent=t},t),j=(e,t,n=!1,r=!1)=>{let i=e.innerHTML,a=[];for(let t of[...e.childNodes]){if(t.nodeType!==Node.TEXT_NODE)continue;let e=(t.textContent??``).split(/( +)/);t.replaceWith(...e.map(e=>{if(!e.trim())return document.createTextNode(e);let t=document.createElement(`span`);return t.textContent=e,a.push(t),t}))}let o=null,s=e=>()=>g((o??=a.map(h))[e]),c=a.map((e,t)=>E(e,[...v(e)],y,n?u(e):r?s(t):void 0));for(let e of a)T(e,!1);return{count:a.length,at:e=>c.map((n,r)=>n.at(e-r*t)).every(Boolean),end:()=>{e.innerHTML=i}}},M=(...e)=>({at:t=>e.map(e=>e.at(t)).every(Boolean),end:()=>{for(let t of e)t.end()}}),N=(e,t)=>({at:n=>t.at(n-e),end:t.end}),P=(e,t=1/30)=>{let n=0,r=0,i=performance.now(),a=!1,o=()=>{},s=new Promise(e=>{o=e}),c=()=>{if(!a){a=!0,cancelAnimationFrame(n);for(let t of e)try{t.end()}catch{}o()}},l=t=>{try{return e.map(e=>e.at(t)).every(Boolean)}catch{return!0}},u=e=>{if(a)return;r+=Math.max(0,Math.min(e-i,t*1e3))/1e3,i=e,f(e);let o=l(r);if(f(null),o){c();return}n=requestAnimationFrame(u)};return l(0)?c():n=requestAnimationFrame(u),{over:s,stop:c}},F=(e,t,n,r)=>{let i=(e,t,n)=>((1-n)*3*e+n*3*t)*(1-n)*n+n*n*n;return a=>{let o=0,s=1,c=a;for(let t=0;t<20;t++){let t=i(e,n,c);if(Math.abs(t-a)<1e-4)break;t<a?o=c:s=c,c=(o+s)/2}return i(t,r,c)}},I=F(.2,0,0,1),L=.24,R=`http://www.w3.org/2000/svg`,z=6.26,B=[2,3,4].map(e=>(1-Math.sqrt((e>=3?2:1)/((e>=3?2:1)+e-1)))/2*100).concat(21.13),V=.7,H=.08,U=(e,t,n=H,r=L)=>{let i=[...e.querySelectorAll(`rect`)],a=Math.random().toString(36).slice(2,8),o=document.createElementNS(R,`g`);o.innerHTML=`<mask id="mark-cuts-${a}" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/><g fill="none" stroke="#000" stroke-width="${z}">${`<path/>`.repeat(8)}</g></mask><rect width="100" height="100" fill="currentColor" mask="url(#mark-cuts-${a})"/>`;let s=[...o.querySelectorAll(`path`)];for(let e of i)e.setAttribute(`visibility`,`hidden`);e.append(o);let c=3*n+r,l=e=>e.toFixed(2),u=``;return{at:e=>{let i=t?e:c-e,a=e=>I(S((i-(e-2)*n)/r)),o=e=>S(a(e)/V),d=B[0];for(let e=3;e<=5;e++)d+=(B[e-2]-B[e-3])*a(e);let f=100-d,p=z/2,m=[d,o(2),o(3),o(4),o(5)].map(l).join();return m!==u&&(u=m,[[2,[d-p,d],[f+p,d]],[2,[f,d-p],[f,f+p]],[2,[f+p,f],[d-p,f]],[2,[d,f+p],[d,d-p]],[3,[f,f],[100,f]],[3,[d,d],[0,d]],[4,[f,d],[f,0]],[5,[d,f],[d,100]]].forEach(([e,[t,n],[r,i]],a)=>{let c=o(e);s[a].setAttribute(`d`,c>0?`M${l(t)} ${l(n)}L${l(t+(r-t)*c)} ${l(n+(i-n)*c)}`:``)})),e>=c},end:()=>{o.remove();for(let e of i)e.removeAttribute(`visibility`)}}},W=e=>{let t=e.querySelector(`svg`),n=e.querySelector(`b`),r=[];t&&r.push(E(t,[16,8],y,u(t)),U(t,!0)),n&&r.push(N(y,E(n,[...v(n)],y,u(n))));let i=M(...r);return{at:t=>(e.style.visibility=t<0?`hidden`:``,i.at(t)),end:()=>{e.style.visibility=``,i.end()}}},G=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),K=function(e){return`/`+e},q={},J=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return undefined?undefined(e):new URL(e,scriptUrl).href}r=o(t.map(t=>{if(t=K(t,n),t=s(t),t in q)return;q[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:G,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})}
  return {
    C: v, D: a, E: t, O: o, S: _,
    T: m, _: T, a: S, b: u, c: A,
    d: C, f: E, g: M, h: w, i: W,
    l: j, m: P, n: y, o: F, p: k,
    r: N, s: O, t: J, u: U, v: D,
    w: p, x: h, y: g
  };
})();

/* --- лупа — растровая «лупа» сайта kovalseo.com, без изменений --------------*/
(() => {
  const{D: e,O: t} = lattice;var n=e=>{let t=e.getBoundingClientRect();return{left:Math.round(t.left),top:Math.round(t.top),seen:t.bottom>0&&t.top<window.innerHeight&&t.right>0&&t.left<window.innerWidth}},r=()=>{let e=new Map;return t=>{let r=e.get(t);return r||(r=n(t),e.set(t,r)),r}},i=(e,t,n)=>{e.getAttribute(t)!==n&&e.setAttribute(t,n)},a=[...document.querySelectorAll(`svg[data-lattice]`)],o=new Map(a.map(e=>[e,[...e.querySelectorAll(`pattern:not([data-carried])`)]])),s=e=>{for(let n of a){let r=e(n);if(!r.seen)continue;let a=t(r.left,r.top),s=`translate(${a.x} ${a.y})`;for(let e of o.get(n))i(e,`patternTransform`,s)}},c=window.matchMedia(`(hover: hover) and (pointer: fine)`),l=window.matchMedia(`(prefers-reduced-motion: reduce)`),u=()=>c.matches&&!l.matches,d=[...document.querySelectorAll(`.raster-loupe`)],f=[...document.querySelectorAll(`[data-lens]`)],p=[...document.querySelectorAll(`[data-loupe]`)],m=-9999,h=m,g=m,_=!1,v=0,y=e(0),b=0,x=()=>{v=Math.round(parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--loupe-reach`))/8)*8,y=e(v),b=Math.round(d[0].getBoundingClientRect().width/2/8)*8},S=``,C=``,w=(e=r())=>{let t=`${h} ${g} ${v}`;t!==S&&(C=y(h,g),S=t);for(let t of f)if(i(t,`d`,C),t.dataset.lens===`square`)i(t,`transform`,`translate(${b} ${b})`);else if(t.dataset.lens===`reach`){if(!_){i(t,`transform`,`translate(${m} ${m})`);continue}let n=e(t.ownerSVGElement);n.seen&&i(t,`transform`,`translate(${h-n.left} ${g-n.top})`)}for(let e of d){let t=`translate3d(${h-b}px, ${g-b}px, 0)`;e.style.transform!==t&&(e.style.transform=t),e.classList.toggle(`raster-loupe--looking`,_)}for(let t of p){if(!_){t.style.transform!==``&&(t.style.transform=``);continue}let n=e(t.ownerSVGElement),r=`translate3d(${h-n.left}px, ${g-n.top}px, 0)`;n.seen&&t.style.transform!==r&&(t.style.transform=r)}},T=d.length>0&&f.length>0,E=T&&u(),D=!1,O=f.filter(e=>e.dataset.lens===`reach`),k=()=>{D=!1;let e=r();for(let t of a)e(t);if(E&&_){for(let t of O)e(t.ownerSVGElement);for(let t of p)e(t.ownerSVGElement)}s(e),E&&w(e)},A=()=>{D||(D=!0,requestAnimationFrame(k))};E&&x(),k(),addEventListener(`scroll`,A,{passive:!0}),addEventListener(`surfaces-moved`,e=>e.detail===`now`?k():A()),addEventListener(`surfaces-added`,()=>{a=[...document.querySelectorAll(`svg[data-lattice]`)],o=new Map(a.map(e=>[e,[...e.querySelectorAll(`pattern:not([data-carried])`)]])),f=[...document.querySelectorAll(`[data-lens]`)],O=f.filter(e=>e.dataset.lens===`reach`),S=``,A()}),addEventListener(`resize`,()=>{E&&x(),A()},{passive:!0});var j=()=>{let e=T&&u();if(e!==E){if(e){E=!0,x(),A();return}h=m,g=m,_=!1,w(),E=!1}};if(c.addEventListener(`change`,j),l.addEventListener(`change`,j),T){addEventListener(`pointermove`,e=>{if(!E||e.pointerType!==`mouse`)return;let t=Math.round(e.clientX/8)*8,n=Math.round(e.clientY/8)*8;t===h&&n===g&&_||(h=t,g=n,_=!0,A())},{passive:!0});let e=()=>{E&&(_=!1,A())};addEventListener(`pointerleave`,e),document.addEventListener(`mouseleave`,e)}
})();

/* --- ink — «чернильная» волна смены экранов ---------------------------------*/
const ink = (() => {
  // «Чернильная» волна — смена экранов. Приём перенесён из page-going.js сайта
  // kovalseo.com (перелистывание страниц): экран делится на ячейки 16 px, каждая
  // заливается ступенями дизеринга 16 / 8 / 4 px и потом сплошным цветом.
  // Здесь волна идёт полосой снизу вверх (или сверху вниз) и в середине полностью
  // закрывает экран — в этот момент экраны меняются.

  const { E: BAYER, o: bezier } = lattice;

  const CELL = 16, TILES = [16, 8, 4], STAGE = 2, NOISE = 2;
  const EASE = bezier(.2, 0, 0, 1);
  const smooth = e => e * e * (3 - 2 * e) * .6 + e * e * .4;

  // Доли времени: до cover передняя кромка заливает экран, с open задняя его открывает.
  // Между ними экран закрыт целиком; covered — середина этого окна.
  const WAVE = { cover: .4, covered: .49, open: .58, duration: 1.05 };

  // Возвращает {at(t), end()}: at принимает время от 0 до 1 и отвечает «готово».
  function inkWave({ from = 'bottom' } = {}) {
    const width = innerWidth, height = innerHeight, ratio = devicePixelRatio || 1;
    const canvas = document.createElement('canvas');
    canvas.className = 'page-turn__ink';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.width = Math.ceil(width * ratio);
    canvas.height = Math.ceil(height * ratio);
    document.body.append(canvas);

    const context = canvas.getContext('2d');
    // Рисуем в пикселях устройства, а границы ячеек округляем: при дробном масштабе
    // (например, масштаб браузера 110 %) между ячейками не просвечивают швы.
    const edge = value => Math.round(value * ratio);

    const ink = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#111110';
    const patterns = new Map(TILES.map(tile => {
      const sheet = document.createElement('canvas');
      sheet.width = sheet.height = Math.max(1, Math.round(tile * ratio));
      const brush = sheet.getContext('2d');
      brush.fillStyle = ink;
      brush.fillRect(0, 0, Math.max(1, Math.round(tile / 2 * ratio)), Math.max(1, Math.round(tile / 2 * ratio)));
      return [tile, context.createPattern(sheet, 'repeat')];
    }));

    const cols = Math.ceil(width / CELL), rows = Math.ceil(height / CELL);
    // Дальше этой отметки (в ячейках) экран закрыт целиком.
    const reach = rows + TILES.length * STAGE + NOISE;
    const distance = new Float32Array(cols * rows), state = new Int8Array(cols * rows).fill(-2);
    const upward = from !== 'top';
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const y = upward ? rows - 1 - row : row;
        distance[row * cols + col] = y + BAYER[y % 8][col % 8] / 64 * NOISE;
      }
    }

    // Кромки волны в ячейках от края входа: передняя заливает, задняя открывает.
    const front = t => t < WAVE.cover ? reach * smooth(EASE(Math.min(1, t / WAVE.cover))) : reach;
    const back = t => t < WAVE.open ? -NOISE : -NOISE + (reach + NOISE) * smooth(EASE(Math.min(1, (t - WAVE.open) / (1 - WAVE.open))));

    return {
      at(t) {
        const lead = front(t), tail = back(t);
        for (let i = 0; i < distance.length; i++) {
          const d = distance[i], head = lead - d, foot = tail - d;
          const next = head < 0 ? -1
            : foot < 0 ? Math.min(TILES.length, Math.floor(head / STAGE))
            : Math.max(-1, TILES.length - 1 - Math.floor(foot / STAGE));
          if (next === state[i]) continue;
          state[i] = next;
          const x = i % cols * CELL, y = Math.floor(i / cols) * CELL;
          const left = edge(x), top = edge(y);
          context.clearRect(left, top, edge(x + CELL) - left, edge(y + CELL) - top);
          if (next >= 0) {
            context.fillStyle = next < TILES.length ? patterns.get(TILES[next]) : ink;
            context.fillRect(left, top, edge(x + CELL) - left, edge(y + CELL) - top);
          }
        }
        return t >= 1;
      },
      end() {
        canvas.remove();
      },
    };
  }
  return { WAVE, inkWave };
})();

/* --- reveal — проявление и скрытие элементов --------------------------------*/
const reveal = (() => {
  // Проявление и скрытие элементов — приёмы сайта kovalseo.com (page-turn, page-going,
  // RulebookScene), собранные под смену экранов. Рисует раздел lattice этого файла.

  const {
    a: clamp,
    b: viewOffset,
    c: typewriter,
    d: setVisible,
    f: dissolve,
    g: together,
    h: textOf,
    l: words,
    m: run,
    n: STEP,
    o: bezier,
    p: scrambleMorph,
    r: after,
    S: mask,
    v: textSetter,
    C: tileSizes,
  } = lattice;

  const HEAD_TYPE = .3, HEAD_LAG = .1;
  const WORD_MAX = .08, WORD_SPAN = .24, THING_SPAN = .27, STACK_STEP = .035;

  const wordStep = el =>
    Math.min(WORD_MAX, WORD_SPAN / Math.max(1, (el.textContent ?? '').trim().split(/\s+/).length - 1));

  /* --- Заголовок ------------------------------------------------------------ */

  const headingParts = el => {
    const opening = el.querySelector('.headline__opening');
    return {
      opening,
      mark: opening?.querySelector('mark') ?? null,
      claim: el.querySelector('.headline__claim, .section-head__claim'),
      tail: el.querySelector('.section-head__tail'),
    };
  };

  // Первый текстовый узел вступления уходит в span, чтобы проявиться отдельно от плашки.
  const splitOpening = opening => {
    const markup = opening.innerHTML;
    let trail = null;
    for (const node of [...opening.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
      trail = document.createElement('span');
      trail.textContent = node.textContent;
      node.replaceWith(trail);
      break;
    }
    return { markup, trail };
  };

  // Плашка и хвост набираются знаками «/=·:», утверждение проявляется по словам.
  const heading = (el, laid = true) => {
    const { opening, mark, claim, tail } = headingParts(el);
    const labelled = el.hasAttribute('aria-label');
    const muted = [opening, tail].filter(part => !!part && !part.hasAttribute('aria-hidden'));
    labelled || el.setAttribute('aria-label', textOf(el));
    for (const part of muted) part.setAttribute('aria-hidden', 'true');
    const parts = [{
      at: () => true,
      end: () => {
        labelled || el.removeAttribute('aria-label');
        for (const part of muted) part.removeAttribute('aria-hidden');
      },
    }];
    if (opening) {
      const { markup, trail } = splitOpening(opening), lead = [];
      mark && lead.push(
        dissolve(mark, [...tileSizes(mark)], STEP, laid ? viewOffset(mark) : undefined),
        typewriter(mark, HEAD_TYPE),
      );
      trail && lead.push(after(.1, together(dissolve(trail, [], STEP), typewriter(trail, .2))));
      parts.push({ ...together(...lead), end: () => { opening.innerHTML = markup; } });
    }
    claim && parts.push(after(opening ? HEAD_LAG : 0, words(claim, wordStep(claim), laid)));
    if (tail) {
      const markup = tail.innerHTML, show = together(dissolve(tail, [], STEP), typewriter(tail, HEAD_TYPE));
      parts.push(after(HEAD_LAG, { ...show, end: () => { show.end(); tail.innerHTML = markup; } }));
    }
    return together(...parts);
  };

  /* --- Отдельные элементы --------------------------------------------------- */

  // Крупные закрашенные блоки печатаются в три ступени, текст — в две.
  const thing = (el, laid = true) => {
    const box = el.getBoundingClientRect();
    const painted = getComputedStyle(el).backgroundColor !== 'rgba(0, 0, 0, 0)' && Math.min(box.width, box.height) >= 48;
    const steps = painted ? [16, 8, 4] : [...tileSizes(el)];
    return dissolve(el, steps, THING_SPAN / steps.length, laid ? viewOffset(el) : undefined);
  };

  // Обратная печать: элемент растворяется теми же ступенями.
  const hide = (el, laid = true) => {
    const steps = [...tileSizes(el)].reverse(), pos = laid ? viewOffset(el) : undefined;
    let last = NaN;
    return {
      at: t => {
        const i = Math.floor(t / STEP), s = t < 0 ? 0 : i < steps.length ? steps[i] : -1;
        if (s !== last) { last = s; setVisible(el, s >= 0); mask(el, Math.max(0, s), pos); }
        return t >= steps.length * STEP;
      },
      end: () => { setVisible(el, false); mask(el, 0); },
    };
  };

  // Штрих «пробегает»: линия, полоса, связка в схеме.
  const INSET = { right: cut => `inset(0 ${cut}% 0 0)`, up: cut => `inset(${cut}% 0 0 0)` };
  const EASE = bezier(.35, 0, .15, 1);

  const wipe = (el, duration = .45, from = 'right') => {
    let last = -1;
    return {
      at: t => {
        const a = t < 0 ? 0 : Math.min(1, t / duration), cut = Math.round((1 - EASE(a)) * 1e3) / 10;
        if (cut !== last) { last = cut; if (cut > 0) el.style.clipPath = INSET[from](cut); else el.style.removeProperty('clip-path'); }
        return a >= 1;
      },
      end: () => el.style.removeProperty('clip-path'),
    };
  };

  /* --- Шапка: чипы-ссылки и имя --------------------------------------------- */

  const linkParts = el => {
    const word = el.querySelector('.face:not(.fill) b'), fill = el.querySelector('.face.fill b');
    const said = word?.textContent ?? '', write = word ? textSetter(word) : null;
    return { word, said, write: text => { write?.(text); fill?.setAttribute('data-t', text); } };
  };

  // Пока слово набирается знаками, экранному диктору отдаётся готовый текст.
  const voiced = (el, anim) => {
    const face = el.querySelector('.face:not(.fill)');
    if (!face || face.hasAttribute('aria-hidden')) return anim;
    const own = el.hasAttribute('aria-label');
    let added = null;
    const mute = () => {
      face.setAttribute('aria-hidden', 'true');
      if (own) return;
      added = document.createElement('span');
      added.className = 'sr-only';
      added.textContent = textOf(face);
      face.after(added);
    };
    return {
      at: t => { if (t >= 0 && !added && !face.hasAttribute('aria-hidden')) mute(); anim.at(t); },
      end: () => { anim.end(); face.removeAttribute('aria-hidden'); added?.remove(); added = null; },
    };
  };

  const linkIn = el => {
    const { word, said, write } = linkParts(el);
    const print = dissolve(el, [...tileSizes(el)], STEP, viewOffset(el));
    return word ? voiced(el, together(print, scrambleMorph(said, said, write, HEAD_TYPE))) : print;
  };

  const brandIn = el => {
    const mark = el.querySelector('svg'), name = el.querySelector('b'), parts = [];
    mark && parts.push(dissolve(mark, [16, 8], STEP, viewOffset(mark)));
    name && parts.push(after(STEP, dissolve(name, [...tileSizes(name)], STEP, viewOffset(name))));
    return together(...parts);
  };

  /* --- Каскад --------------------------------------------------------------- */

  const listParent = el => el.parentElement?.matches('ul, ol, tbody, [data-list]') ? el.parentElement : null;

  // Соседи по списку идут плотной чередой; остальное — сверху вниз, с шагом STACK_STEP.
  const stagger = els => {
    const parents = els.map(listParent), counts = new Map();
    for (const parent of parents) if (parent) counts.set(parent, (counts.get(parent) ?? 0) + 1);
    const lists = new Map();
    let line = 0;
    return parents.map((parent, i) => {
      const el = els[i], previous = parent ? lists.get(parent) : void 0;
      let at = line;
      if (previous !== void 0) at = previous + Math.min(THING_SPAN / 4, 2 * THING_SPAN / (counts.get(parent) - 1));
      else {
        const box = el.getBoundingClientRect();
        for (const [list, done] of lists) {
          const other = list.getBoundingClientRect();
          if (box.top >= other.bottom - 1 && box.left < other.right && box.right > other.left) at = Math.max(at, done + STACK_STEP);
        }
        line = at + STACK_STEP;
      }
      parent && lists.set(parent, at);
      return at;
    });
  };

  /* --- Одна полоса ---------------------------------------------------------- */

  const printed = (el, kind) =>
    kind === 'heading' ? heading(el) :
    kind === 'words' ? words(el, wordStep(el), true) :
    kind === 'link' ? linkIn(el) :
    kind === 'bars' ? together(thing(el), after(THING_SPAN, ...[...el.querySelectorAll('[data-bar]')].map(bar => wipe(bar, .5, bar.dataset.bar)))) :
    thing(el);

  // Проявляет всё, что отмечено data-r внутри полосы. Возвращает {over, stop}.
  const printPanel = (panel, { delay = .06 } = {}) => {
    const els = [...panel.querySelectorAll('[data-r]')].filter(el => {
      const box = el.getBoundingClientRect();
      return box.width > 0 && box.height > 0;
    });
    const at = stagger(els);
    const anims = els.map((el, i) => after(delay + at[i], printed(el, el.dataset.r)));
    for (const anim of anims) anim.at(-1);
    return run(anims);
  };

  // Убирает элементы полосы, когда волна до них доходит. reach — секунды до края элемента.
  const clearPanel = (panel, reach) => {
    const els = [...panel.querySelectorAll('[data-r]')].filter(el => {
      const box = el.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && el.style.visibility !== 'hidden';
    });
    return els.map(el => after(Math.max(0, reach(el)), hide(el)));
  };

  // Снимает всё, что оставили анимации: показ без движения.
  const restPanel = panel => {
    for (const el of panel.querySelectorAll('[data-r], [data-bar]')) {
      el.style.visibility = '';
      for (const prop of ['mask-image', 'mask-size', 'mask-repeat', 'mask-position']) {
        el.style.removeProperty(prop);
        el.style.removeProperty(`-webkit-${prop}`);
      }
      el.style.removeProperty('clip-path');
    }
  };


  return {
    run, together, after, clamp, heading,
    thing, hide, wipe, linkIn, brandIn,
    stagger, printPanel, clearPanel, restPanel
  };
})();

/* --- ui — шапка, маркеры, счётчик, «растр»-надписи --------------------------*/
const ui = (() => {
  // Обвязка экранов: шапка при входе, маркеры справа, счётчик полос, «растр»-надписи.
  // Способы проявления — те же, что у шапки и скроллбара сайта kovalseo.com.

  const { m: run, r: after, S: mask } = lattice;
  const { brandIn, linkIn } = reveal;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  /* --- Шапка: чипы слева направо, по 0,05 с ---------------------------------- */

  const headerIn = () => {
    const items = [...document.querySelectorAll('.site-header .site-row .page-link, .site-header .site-row .site-brand')]
      .filter(el => getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0)
      .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    const anims = items.map((el, i) => after(i * .05, el.classList.contains('site-brand') ? brandIn(el) : linkIn(el)));
    for (const anim of anims) anim.at(-1);
    return run(anims);
  };

  /* --- «Растр»-надписи: крупный текст из точек ------------------------------- */

  // Размер подбирается так, чтобы строка заняла всю ширину контейнера, но не выше предела.
  // Подгоняются только надписи с пределом (--fit-cap); числа-«растру» в правой колонке
  // заданы размером из стилей.
  const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

  const fitText = svg => {
    const box = svg.parentElement, texts = [...svg.querySelectorAll('clipPath text')];
    if (!box || !texts.length) return;
    const capText = getComputedStyle(svg).getPropertyValue('--fit-cap').trim();
    if (!capText) { svg.style.fontSize = ''; return; }
    const cap = capText.endsWith('rem') ? parseFloat(capText) * rem() : parseFloat(capText) || Infinity;
    svg.style.fontSize = '100px';
    let widest = 0;
    for (const text of texts) {
      if (getComputedStyle(text).display === 'none') continue;
      const length = text.getComputedTextLength();
      if (length > 0) widest = Math.max(widest, length / 100);
    }
    svg.style.fontSize = widest ? `${Math.floor(Math.min(cap, box.clientWidth / widest) * 10) / 10}px` : '';
  };

  const fitTexts = () => {
    for (const svg of document.querySelectorAll('svg[data-lattice]')) fitText(svg);
  };

  const watchTexts = () => {
    const boxes = [...document.querySelectorAll('.hero-vow, .site-footer__vow')];
    if (!boxes.length || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => fitTexts());
    for (const box of boxes) observer.observe(box);
  };

  /* --- Маркеры экранов справа ------------------------------------------------ */

  const marks = (slides, pick) => {
    const nav = document.querySelector('nav.scrollbar');
    if (!nav) return { update() {}, layout() {} };
    const fine = matchMedia('(hover: hover) and (pointer: fine)'), forced = matchMedia('(forced-colors: active)');
    const rail = Object.assign(document.createElement('span'), { className: 'scrollbar__rail' });
    const reach = Object.assign(document.createElement('span'), { className: 'scrollbar__reach' });
    for (const line of [rail, reach]) line.setAttribute('aria-hidden', 'true');

    let pointed = -1, current = 0, timers = [];
    const plate = Object.assign(document.createElement('span'), { className: 'scrollbar__plate' });
    const name = Object.assign(document.createElement('span'), { className: 'scrollbar__name' });
    plate.setAttribute('aria-hidden', 'true');
    plate.hidden = true;
    plate.append(name);

    const stopTimers = () => { for (const timer of timers.splice(0)) clearTimeout(timer); };
    // Плашка с названием появляется и уходит ступенями шахматной маски, как на сайте.
    // Она нужна только возле маркера, на который наведены, — содержание экрана
    // не перекрывает: после ухода указателя держится ещё полторы секунды и гаснет.
    let vanish = 0;
    const linger = () => { clearTimeout(vanish); vanish = setTimeout(() => { if (pointed < 0) hide(); }, 1500); };
    const show = () => {
      stopTimers();
      plate.hidden = false;
      if (reduced.matches) { mask(plate, 0); return; }
      [4, 2].forEach((tile, i) => timers.push(setTimeout(() => mask(plate, tile), i * 45)));
      timers.push(setTimeout(() => mask(plate, 0), 90));
    };
    const hide = () => {
      clearTimeout(vanish);
      stopTimers();
      if (reduced.matches) { plate.hidden = true; return; }
      [2, 4].forEach((tile, i) => timers.push(setTimeout(() => mask(plate, tile), i * 45)));
      timers.push(setTimeout(() => { plate.hidden = true; mask(plate, 0); }, 90));
    };
    const say = index => {
      if (name.textContent !== slides[index].el.dataset.map) { name.textContent = slides[index].el.dataset.map; show(); }
      else if (plate.hidden) show();
      plate.style.top = `${buttons[index].offsetTop - 20}px`;
      linger();
    };

    const buttons = slides.map((slide, i) => {
      const button = Object.assign(document.createElement('button'), { type: 'button', className: 'scrollbar__mark' });
      button.dataset.part = '';
      button.setAttribute('aria-label', slide.el.dataset.map);
      button.addEventListener('click', () => pick(i));
      button.addEventListener('pointerenter', () => { pointed = i; paint(); say(i); });
      button.addEventListener('pointerleave', () => { pointed = -1; paint(); linger(); });
      button.addEventListener('focus', () => { pointed = i; paint(); say(i); });
      button.addEventListener('blur', () => { pointed = -1; paint(); linger(); });
      return button;
    });
    nav.append(rail, ...buttons, reach, plate);

    const paint = () => {
      buttons.forEach((button, i) => {
        button.toggleAttribute('data-current', i === current);
        button.toggleAttribute('data-pointed', i === pointed);
      });
      reach.style.top = `${buttons[0].offsetTop + 21}px`;
      reach.style.height = `${Math.max(0, buttons[current].offsetTop - buttons[0].offsetTop)}px`;
    };

    const layout = () => {
      const count = buttons.length;
      const step = Math.min(40, Math.max(16, (innerHeight - 220) / count));
      const first = Math.round((innerHeight - (count - 1) * step) / 2);
      buttons.forEach((button, i) => { button.style.top = `${first + i * step}px`; });
      rail.style.top = `${first + 21}px`;
      rail.style.height = `${(count - 1) * step}px`;
      paint();
      if (!plate.hidden && pointed >= 0) say(pointed);
    };

    // Смена экрана не показывает плашку: название текущего экрана — в счётчике слева внизу.
    const update = (index, dark) => {
      current = index;
      nav.hidden = !fine.matches || forced.matches;
      nav.toggleAttribute('data-light', !!dark);
      for (const button of buttons) button.toggleAttribute('data-light', !!dark);
      plate.toggleAttribute('data-light', !!dark);
      paint();
    };

    const sync = () => { nav.hidden = !fine.matches || forced.matches; layout(); };
    fine.addEventListener('change', sync);
    forced.addEventListener('change', sync);
    addEventListener('resize', layout, { passive: true });
    return { update, layout };
  };

  /* --- Счётчик: «03 / 10», название экрана и полосы текущего экрана ------------ */

  const status = slides => {
    const el = Object.assign(document.createElement('div'), { className: 'deck-status' });
    el.setAttribute('aria-hidden', 'true');
    const count = Object.assign(document.createElement('span'), { className: 'deck-status__count' });
    const name = Object.assign(document.createElement('span'), { className: 'deck-status__name' });
    const pips = Object.assign(document.createElement('span'), { className: 'deck-status__panels' });
    el.append(count, name, pips);
    document.body.append(el);
    return {
      update(index, panel, dark) {
        count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
        name.textContent = slides[index].el.dataset.map;
        const total = slides[index].panels.length;
        pips.hidden = total < 2;
        if (pips.childElementCount !== total) pips.replaceChildren(...Array.from({ length: total }, () => Object.assign(document.createElement('i'), { className: 'deck-status__pip' })));
        [...pips.children].forEach((pip, i) => pip.classList.toggle('is-on', i === panel));
        el.toggleAttribute('data-light', !!dark);
      },
    };
  };
  return { headerIn, fitTexts, watchTexts, marks, status };
})();

/* --- deck — движок экранов: колесо, свайп, клавиши, ссылки ------------------*/
(() => {
  // Движок экранов: колесо, свайп, клавиши, маркеры и ссылки в шапке.
  // Один жест — один шаг: сначала прокрутка внутри полосы, затем следующая полоса
  // экрана (вправо), затем следующий экран. Смена экрана — «чернильной» волной,
  // проявление элементов — приёмами сайта kovalseo.com.

  const { m: run } = lattice;
  const { clearPanel, printPanel, restPanel } = reveal;
  const { WAVE, inkWave } = ink;
  const { fitTexts, headerIn, marks, status, watchTexts } = ui;

  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const forced = matchMedia('(forced-colors: active)');
  // ?motion=off выключает анимации, как системная настройка «уменьшить движение».
  const motion = new URLSearchParams(location.search).get('motion');
  const still = () => reduced.matches || forced.matches || motion === 'off';

  const slides = [...document.querySelectorAll('.screen')].map(el => {
    el.tabIndex = -1;
    return { el, track: el.querySelector(':scope > .panels'), panels: [...el.querySelectorAll(':scope > .panels > .panel')] };
  });
  // Файл, открытый с диска, не показывает папку как страницу: там ведём на index.html.
  // На сервере адреса чище — без index.html.
  const served = location.protocol !== 'file:';
  const langLinks = [...document.querySelectorAll('[data-lang]')].map(link => {
    const base = link.getAttribute('href');
    link.dataset.base = served ? base.replace(/index\.html$/, '') : base;
    return link;
  });
  const said = document.getElementById('deck-said');
  // Строка для скринридущих программ — на языке страницы.
  const speech = root.lang === 'ru' ? ['Экран', 'из'] : ['Screen', 'of'];

  let at = { s: 0, p: 0 }, busy = false, playing = null, glideTimer = 0;
  let nav = { update() {}, layout() {} }, counter = { update() {} };

  const panel = () => slides[at.s].panels[at.p];
  /* Тёмные экраны помечены классом cv-dark; сейчас их нет — контакты стали светлыми. */
  const dark = index => slides[index].el.classList.contains('cv-dark');

  // «Лупа» сайта пересчитывает положение линз по этому событию.
  const moved = (detail = '') => dispatchEvent(new CustomEvent('surfaces-moved', { detail }));

  const on = () => root.hasAttribute('data-deck') && !document.hidden && root.dataset.menu !== 'open';

  const reflect = () => {
    const id = slides[at.s].el.id;
    nav.update(at.s, dark(at.s));
    counter.update(at.s, at.p, dark(at.s));
    if (said) said.textContent = `${slides[at.s].el.dataset.map}. ${speech[0]} ${at.s + 1} ${speech[1]} ${slides.length}`;
    history.replaceState(null, '', `#${id}`);
    for (const link of langLinks) link.href = `${link.dataset.base}#${id}`;
  };

  // Ставит экран и полосу без движения.
  const show = (s, p) => {
    const held = document.activeElement;
    const loose = held instanceof HTMLElement && held.closest('.screen') && held.closest('.screen') !== slides[s].el;
    loose && slides[s].el.focus({ preventScroll: true });
    slides.forEach((slide, i) => {
      slide.el.classList.toggle('is-active', i === s);
      slide.el.setAttribute('aria-hidden', String(i !== s));
    });
    at = { s, p };
    const { track, panels } = slides[s];
    track.style.transition = 'none';
    track.style.transform = `translateX(${-p * 100}%)`;
    getComputedStyle(track).transform;
    track.style.transition = '';
    for (const el of panels) el.scrollTop = 0;
    reflect();
    moved('now');
  };

  /* --- Переходы -------------------------------------------------------------- */

  // Следующая полоса того же экрана: лента уезжает влево или вправо.
  const glide = dir => {
    const slide = slides[at.s], target = slide.panels[at.p + dir];
    if (still()) {
      at.p += dir;
      slide.track.style.transform = `translateX(${-at.p * 100}%)`;
      restPanel(target);
      target.dataset.printed = '';
      reflect();
      moved('now');
      return;
    }
    busy = true;
    at.p += dir;
    slide.track.style.transform = `translateX(${-at.p * 100}%)`;
    if (!target.dataset.printed) {
      target.dataset.printed = '';
      playing?.stop();
      playing = printPanel(target, { delay: .24 });
    }
    reflect();
    const until = performance.now() + 700;
    const follow = () => { moved(); performance.now() < until ? requestAnimationFrame(follow) : moved('now'); };
    requestAnimationFrame(follow);
    const done = () => { clearTimeout(glideTimer); busy = false; };
    slide.track.addEventListener('transitionend', function listen(event) {
      if (event.target !== slide.track || event.propertyName !== 'transform') return;
      slide.track.removeEventListener('transitionend', listen);
      done();
    });
    clearTimeout(glideTimer);
    glideTimer = setTimeout(done, 800);
  };

  // Другой экран: волна заливает экран, под ней экраны меняются, волна уходит.
  const swap = (s, p, dir) => {
    const from = panel(), to = slides[s].panels[p];
    if (still()) { show(s, p); restPanel(to); to.dataset.printed = ''; return; }
    busy = true;
    playing?.stop();
    const edge = dir > 0 ? innerHeight : 0;
    // Секунды до края элемента: волна дойдёт — элемент «распечатается» обратно.
    const reach = el => {
      const box = el.getBoundingClientRect();
      return WAVE.cover * WAVE.duration * Math.min(1, Math.abs(edge - (dir > 0 ? box.bottom : box.top)) / innerHeight) * .85;
    };
    const wave = inkWave({ from: dir > 0 ? 'bottom' : 'top' });
    let swapped = false;
    const flow = {
      at: t => {
        if (!swapped && t >= WAVE.covered * WAVE.duration) {
          swapped = true;
          show(s, p);
          to.dataset.printed = '';
          playing = printPanel(to, { delay: (WAVE.open - WAVE.covered) * WAVE.duration });
        }
        return wave.at(t / WAVE.duration);
      },
      end: wave.end,
    };
    run([flow, ...clearPanel(from, reach)]).over.then(() => { busy = false; });
  };

  const turn = dir => {
    if (busy) return;
    const slide = slides[at.s];
    if (dir > 0 ? at.p < slide.panels.length - 1 : at.p > 0) return glide(dir);
    const s = at.s + dir;
    if (s < 0 || s >= slides.length) return;
    swap(s, dir > 0 ? 0 : slides[s].panels.length - 1, dir);
  };

  // Ссылки в шапке и маркеры: на нужный экран, всегда с первой полосы —
  // с заголовка. Назад по чтению (колесом, клавишами) экран открывается с последней.
  const go = (s, p = null) => {
    if (busy || s < 0 || s >= slides.length) return;
    const to = p ?? 0;
    if (s === at.s) { if (to !== at.p) glide(to - at.p); return; }
    swap(s, to, s > at.s ? 1 : -1);
  };

  // Свайп по горизонтали листает только полосы внутри экрана.
  const sidestep = dir => {
    if (busy) return;
    if (dir > 0 ? at.p < slides[at.s].panels.length - 1 : at.p > 0) glide(dir);
  };

  /* --- Колесо ---------------------------------------------------------------- */

  // Жест — серия событий без пауз длиннее GAP. Один жест листает не больше одного шага;
  // после прокрутки внутри полосы тот же жест не листает (защита от инерции тачпада).
  const GAP = 160, THRESHOLD = 24;
  let gesture = { at: 0, sum: 0, done: false, scrolled: false };

  addEventListener('wheel', event => {
    if (!on() || event.ctrlKey) return;
    event.preventDefault();
    const now = event.timeStamp || performance.now();
    if (now - gesture.at > GAP) gesture = { at: now, sum: 0, done: false, scrolled: false };
    gesture.at = now;
    if (busy || gesture.done) return;
    const dy = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * innerHeight : event.deltaY;
    if (!dy) return;
    const el = panel(), room = el.scrollHeight - el.clientHeight;
    if (room > 1) {
      const upward = dy < 0, edge = upward ? el.scrollTop <= 0 : el.scrollTop >= room - 1;
      if (!edge) { el.scrollTop += dy; gesture.scrolled = true; return; }
      if (gesture.scrolled) return;
    }
    if (Math.sign(dy) !== Math.sign(gesture.sum)) gesture.sum = 0;
    gesture.sum += dy;
    if (Math.abs(gesture.sum) < THRESHOLD) return;
    gesture.done = true;
    dy > 0 ? turn(1) : turn(-1);
  }, { passive: false });

  /* --- Свайп ----------------------------------------------------------------- */

  let touch = null;

  addEventListener('touchstart', event => {
    touch = null;
    if (!on() || event.touches.length !== 1) return;
    const start = event.touches[0], el = event.target.closest?.('.panel') ?? panel();
    const room = el.scrollHeight - el.clientHeight;
    touch = { x: start.clientX, y: start.clientY, el, room, top: el.scrollTop <= 0, bottom: el.scrollTop >= room - 1, axis: '' };
  }, { passive: true });

  addEventListener('touchmove', event => {
    if (!touch) return;
    const point = event.touches[0], dx = point.clientX - touch.x, dy = point.clientY - touch.y;
    if (!touch.axis) {
      if (Math.hypot(dx, dy) < 12) return;
      touch.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }
    // Вертикальный свайп по прокручиваемой полосе остаётся родной прокруткой.
    const native = touch.axis === 'y' && touch.room > 1 && !(dy < 0 ? touch.bottom : touch.top);
    if (!native && event.cancelable) event.preventDefault();
  }, { passive: false });

  addEventListener('touchend', event => {
    const start = touch;
    touch = null;
    if (!start) return;
    const point = event.changedTouches[0], dx = point.clientX - start.x, dy = point.clientY - start.y;
    if (Math.hypot(dx, dy) < 56) return;
    if (start.axis === 'x' || Math.abs(dx) > Math.abs(dy)) return sidestep(dx < 0 ? 1 : -1);
    if (start.room > 1 && !(dy < 0 ? start.bottom : start.top)) return;
    dy < 0 ? turn(1) : turn(-1);
  });
  addEventListener('touchcancel', () => { touch = null; });

  /* --- Клавиши --------------------------------------------------------------- */

  const KEYS = new Set(['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'PageDown', 'PageUp', 'Home', 'End', ' ']);

  addEventListener('keydown', event => {
    if (!on() || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    const typing = target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    // Пробел на кнопке или ссылке нажимает её, а не листает.
    const pressing = event.key === ' ' && target instanceof Element && !!target.closest('a, button, summary, [role="button"]');
    if (typing || pressing || !KEYS.has(event.key)) return;
    event.preventDefault();
    if (busy) return;
    const el = panel(), room = el.scrollHeight - el.clientHeight;
    const space = event.key === ' ' && !event.shiftKey;
    const down = event.key === 'ArrowDown' || event.key === 'PageDown' || space;
    const upward = event.key === 'ArrowUp' || event.key === 'PageUp' || event.key === ' ' && event.shiftKey;
    if (room > 1 && (down || upward)) {
      const size = event.key === 'ArrowDown' || event.key === 'ArrowUp' ? 56 : el.clientHeight * .9;
      if (down && el.scrollTop < room - 1) { el.scrollTop += size; return; }
      if (upward && el.scrollTop > 0) { el.scrollTop -= size; return; }
    }
    if (event.key === 'Home') return go(0);
    if (event.key === 'End') return go(slides.length - 1);
    down || event.key === 'ArrowRight' ? turn(1) : turn(-1);
  });

  /* --- Ссылки, адрес, печать ------------------------------------------------- */

  addEventListener('click', event => {
    const link = event.target.closest?.('[data-goto]');
    if (!link || !root.hasAttribute('data-deck')) return;
    const s = slides.findIndex(slide => slide.el.id === link.dataset.goto);
    if (s < 0) return;
    event.preventDefault();
    go(s);
  });

  addEventListener('hashchange', () => {
    if (!root.hasAttribute('data-deck')) return;
    const s = slides.findIndex(slide => slide.el.id === decodeURIComponent(location.hash.slice(1)));
    if (s >= 0 && s !== at.s) go(s);
  });

  document.querySelector('[data-print]')?.addEventListener('click', () => window.print());

  addEventListener('resize', () => { if (root.hasAttribute('data-deck')) { nav.layout(); moved('now'); } }, { passive: true });

  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    playing?.stop();
    for (const slide of slides) for (const el of slide.panels) restPanel(el);
  });

  /* --- Запуск ---------------------------------------------------------------- */

  // Ждать нужно начертания заголовка и подписей. Кириллицу набирает Wix Madefor Text,
  // латиницу — Instrument Sans, поэтому английской версии кириллицу не грузим.
  const latin = ['700 1rem "Instrument Sans"', '400 1rem "IBM Plex Mono"', '500 1rem "IBM Plex Mono"'];
  const faces = root.dataset.script === 'cyrillic' ? ['700 1rem "Wix Madefor Text"', '400 1rem "Wix Madefor Text"', ...latin] : latin;

  // Ждёт шрифты, но не дольше 2,5 с: проявлять текст надо уже тем шрифтом, что останется.
  const fonts = () => Promise.race([
    Promise.all(faces.map(face => document.fonts.load(face).catch(() => []))).then(() => document.fonts.ready),
    new Promise(resolve => setTimeout(resolve, 2500)),
  ]);

  const start = async () => {
    root.dataset.deck = 'deck';
    const id = decodeURIComponent(location.hash.slice(1));
    const first = Math.max(0, slides.findIndex(slide => slide.el.id === id));
    nav = marks(slides, index => go(index));
    counter = status(slides);
    show(first, 0);
    nav.layout();
    await fonts();
    fitTexts();
    watchTexts();
    // Медленная сеть: если шрифты доехали позже стартового таймаута,
    // пересаживаем растр по настоящим метрикам.
    document.fonts.ready.then(() => fitTexts());
    nav.layout();
    // Сайт прячет содержимое до входа (data-entering) и показывает анимацией.
    if (!still()) {
      if ('entering' in root.dataset) headerIn();
      playing = printPanel(panel());
      panel().dataset.printed = '';
    } else {
      restPanel(panel());
    }
    delete root.dataset.entering;
    moved('now');
  };

  // Если движок не смог запуститься (старый браузер, ошибка в сценарии), страница
  // остаётся обычным документом со скроллом, а не пустым местом.
  const plain = error => {
    delete root.dataset.entering;
    delete root.dataset.deck;
    for (const slide of slides) { slide.el.classList.remove('is-active'); slide.el.removeAttribute('aria-hidden'); }
    document.querySelector('.deck-status')?.remove();
    document.querySelector('nav.scrollbar')?.setAttribute('hidden', '');
    console.error(error);
  };

  if (slides.length && !root.dataset.deck) start().catch(plain);
})();
})();
