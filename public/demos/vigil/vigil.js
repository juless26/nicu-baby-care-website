var e=document.querySelector(`[data-wave]`);e&&`IntersectionObserver`in window&&(new IntersectionObserver(t=>{for(let n of t)e.classList.toggle(`is-still`,!n.isIntersecting)},{threshold:0}).observe(e),document.addEventListener(`visibilitychange`,()=>{document.hidden&&e.classList.add(`is-still`)}));var t=document.querySelector(`[data-draw]`);if(t&&`IntersectionObserver`in window&&!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){t.classList.add(`will-draw`);let e=!1;new IntersectionObserver(n=>{for(let r of n)r.isIntersecting&&(e=!0),t.classList.toggle(`is-in`,r.isIntersecting)},{threshold:.35}).observe(t),setTimeout(()=>{e||t.classList.add(`is-in`)},3e3)}var n=document.querySelector(`[data-reel]`);if(n&&`IntersectionObserver`in window&&!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){n.classList.add(`will-rise`);let e=new IntersectionObserver(t=>{for(let r of t)r.isIntersecting&&(n.classList.add(`is-in`),e.unobserve(r.target))},{rootMargin:`0px 0px -8% 0px`,threshold:.08});e.observe(n),setTimeout(()=>n.classList.add(`is-in`),2500)}var r=document.querySelector(`[data-lightbox]`);if(r){let e=r.querySelector(`img`),t=r.querySelector(`.vg-lightbox__cap`);for(let n of document.querySelectorAll(`.vg-panel`))n.addEventListener(`click`,()=>{e.src=n.getAttribute(`data-full`)||``,e.alt=n.getAttribute(`data-title`)||``,t.textContent=n.getAttribute(`data-title`)||``,r.showModal()});r.querySelector(`[data-close]`)?.addEventListener(`click`,()=>r.close()),r.addEventListener(`click`,e=>{e.target===r&&r.close()})}var i=document.querySelector(`[data-watch]`),a=document.querySelector(`[data-nurse-app]`);if(i&&a){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,t=i.querySelector(`[data-device]`),n=i.querySelectorAll(`[data-screen]`),r=i.querySelectorAll(`[data-controls] [data-act]`),o=a.querySelector(`[data-nview]`),s=a.parentElement,c={watch:`welcome`,nurse:`patient`,card:``,nursePaused:!1,held:0,taps:0,answered:0,nurseAlerts:0,started:``,alertAt:``,why:-1,found:{got:-1,did:[]}},l,u,d=(e=new Date)=>`${e.getHours()%12||12}:${String(e.getMinutes()).padStart(2,`0`)}`,f=()=>{let e=d();i.querySelectorAll(`[data-clock]`).forEach(t=>t.textContent=e),a.querySelectorAll(`[data-nclock]`).forEach(t=>t.textContent=e)};f(),setInterval(f,15e3);let p=()=>a.style.setProperty(`--s`,String(s.clientWidth/402));p(),`ResizeObserver`in window&&new ResizeObserver(p).observe(s);let m=()=>Math.min(c.held,120),h=e=>e>=60?`${Math.floor(e/60)} hr${e%60?` ${e%60} min`:``}`:`${e} min`,g=()=>{let e=Math.floor(m()/120*100);i.querySelectorAll(`[data-pct]`).forEach(t=>t.textContent=`GOAL ${e}%`),i.querySelectorAll(`[data-min]`).forEach(e=>e.textContent=`${m()}/120 MIN`),i.querySelectorAll(`[data-ring]`).forEach(e=>e.style.setProperty(`stroke-dasharray`,`${m()/120*100} 100`)),i.dataset.state=c.watch,n.forEach(e=>e.hidden=e.dataset.screen!==c.watch),r.forEach(e=>e.hidden=!(e.dataset.for||``).split(` `).includes(c.watch))},_=`<svg class="vg-n__chev" width="8" height="14" viewBox="0 0 8 14" aria-hidden="true"><path d="m1 1 6 6-6 6" fill="none" stroke="#5f66a3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,v=`<button type="button" class="vg-n__back" data-n="back" aria-label="Back"><svg width="11" height="18" viewBox="0 0 11 18" aria-hidden="true"><path d="M9 2 2 9l7 7" fill="none" stroke="#141a3d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`,y=`/demos/vigil/images/watch/malika.png`,b=()=>c.nurse===`alert`||c.watch===`wait`&&c.alertAt&&!c.card?[`now`,`Check now`]:c.card?[`soon`,`Check soon`]:c.watch===`welcome`?[`idle`,`Not holding`]:[`holding`,`Holding`],x=(e,t,n,r,i=``)=>`<${i?`button type="button" data-n="${i}"`:`div`} class="vg-n__row">
        <span class="vg-n__av">${e}</span>
        <div><p class="vg-n__name">${t}</p><p class="vg-n__detail">${n}</p></div>
        <span class="vg-n__badge vg-n__badge--${r[0]}">${r[1]}</span>${_}
      </${i?`button`:`div`}>`,S=()=>{let e=b(),t=x(`<img src="${y}" alt="" width="44" height="44" />`,`Malika Williams`,c.watch===`welcome`?`Last held yesterday`:`Holding ${m()} min`,e,`open`),n=e[0]===`now`||e[0]===`soon`;return`<div>
        <p class="vg-n__h1">Patients</p>
        <p class="vg-n__sub">NICU &middot; ${c.watch===`welcome`?2:3} holding now</p>
        ${n?`<p class="vg-n__sec">Needs a check</p><div class="vg-n__list">${t}${x(`TD`,`Tanesha Davis`,`Holding 65 min`,[`soon`,`Check soon`])}</div>`:`<p class="vg-n__sec">Needs a check</p><div class="vg-n__list">${x(`TD`,`Tanesha Davis`,`Holding 65 min`,[`soon`,`Check soon`])}</div>`}
        <p class="vg-n__sec">Holding now</p>
        <div class="vg-n__list">${!n&&c.watch!==`welcome`?t:``}${x(`AS`,`Aiko Sato`,`Holding 18 min`,[`holding`,`Holding`])}</div>
        <p class="vg-n__sec">Not holding</p>
        <div class="vg-n__list">${c.watch===`welcome`?t:``}${x(`GB`,`Georgia Brower`,`Held today, 9:40 AM`,[`idle`,`Not holding`])}${x(`MS`,`Maya Saleh`,`Last held yesterday`,[`idle`,`Not holding`])}</div>
      </div>`},C=()=>{let e=c.watch===`alert`||c.watch===`wait`&&!!c.alertAt&&!c.card,t=c.watch===`welcome`?`--`:e?`66`:`74`;return`<p class="vg-n__sec">Live from her watch</p>
        <div class="vg-n__list">
          <div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">Heart rate</p>
            <p class="vg-n__meta">${c.watch===`welcome`?`Watch ready`:e?`Below her resting 74 &middot; read 5 sec ago`:`At her resting 74 &middot; read 5 sec ago`}</p></div>
            <span class="vg-n__val">${t} <small>bpm</small></span></div>
          <div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">Movement</p>
            <p class="vg-n__meta">${e?`Arms still for 6 min`:`Small movements`}</p></div>
            <span class="vg-n__val" style="font-size:20px">${e?`Still`:c.watch===`welcome`?`--`:`Moving`}</span></div>
        </div>`},w=()=>{let e=``;c.card===`paused`&&(e=`<div class="vg-n__alert vg-n__alert--soon">
          <div class="vg-n__alert-top"><b>Check soon</b><span>Just now</span></div>
          <p class="vg-n__t">Pause pressed on Malika&rsquo;s watch</p>
          <p>Holding time is paused. Resume or stop holding after you talk with her.</p>
          <button type="button" class="vg-n__btn vg-n__btn--fill" data-n="resume">Resume holding</button>
          <button type="button" class="vg-n__btn vg-n__btn--tint" data-n="stop">Stop holding</button></div>`),c.card===`goal`&&(e=`<div class="vg-n__alert vg-n__alert--soon">
          <div class="vg-n__alert-top"><b>Check soon</b><span>Just now</span></div>
          <p class="vg-n__t">Malika reached her 2 hour goal</p>
          <p>Go relieve her when you can.</p>
          <button type="button" class="vg-n__btn vg-n__btn--fill" data-n="stop-goal">Stop holding</button>
          <button type="button" class="vg-n__btn vg-n__btn--tint" data-n="dismiss">Dismiss</button></div>`);let t=m(),n=c.watch===`welcome`?`<div class="vg-n__card"><p class="vg-n__sec" style="margin:0">Holding session</p>
            <p class="vg-n__big">Not holding</p>
            <p class="vg-n__meta" style="margin-block-end:14px">Watch on her wrist &middot; battery 75%</p>
            <button type="button" class="vg-n__btn vg-n__btn--fill" data-n="start">Start holding</button></div>`:`<div class="vg-n__card"><p class="vg-n__sec" style="margin:0">Holding session</p>
            <p class="vg-n__big">${t} min <small>of 120 min goal</small></p>
            <div class="vg-n__bar"><i style="inline-size:${t/120*100}%"></i></div>
            <p class="vg-n__meta">Started ${c.started} &middot; watch connected, battery 75%</p>
            <div class="vg-n__pair">
              <button type="button" class="vg-n__btn vg-n__btn--tint vg-n__btn--m" data-n="${c.watch===`wait`?`resume`:`pause`}">${c.watch===`wait`?`Resume session`:`Pause session`}</button>
              <button type="button" class="vg-n__btn vg-n__btn--tint vg-n__btn--m" data-n="stop">End session</button>
            </div></div>`;return`<div>${v}
        <div class="vg-n__head"><div><p class="vg-n__h1">Malika Williams</p>
          <p class="vg-n__sub">Mother of Jeffrey &middot; Bed 4</p></div>
          <img src="${y}" alt="" width="64" height="64" /></div>
        ${e}${n}${C()}
        <p class="vg-n__sec">Notes</p>
        <div class="vg-n__list"><div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">Add a note</p>
          <p class="vg-n__meta">Last note: Oct 23, 3:05 PM</p></div></div></div>
      </div>`},T=(e,t)=>`<div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">${e}</p></div><span class="vg-n__detail">${t}</span>${_}</div>`,E=()=>`<div>${v}
        <p class="vg-n__h1">Start holding</p>
        <p class="vg-n__sub">Malika Williams &middot; Bed 4</p>
        <p class="vg-n__sec">Session</p>
        <div class="vg-n__list">${T(`Goal`,`2 hours`)}</div>
        <p class="vg-n__sec">Her medication today</p>
        <div class="vg-n__list">${T(`Medication`,`Buprenorphine`)}${T(`Dose`,`16 mg`)}${T(`Last dose`,`8:30 AM &middot; 5 hr ago`)}${T(`Dose changed`,`No change this week`)}</div>
        <p class="vg-n__fine">From her medication record. Only nurses see this.</p>
        <p class="vg-n__sec">Her baseline on this medication</p>
        <div class="vg-n__list">
          <div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">Awake resting heart rate</p><p class="vg-n__meta">4 to 6 hr after dose &middot; from 6 sessions</p></div><span class="vg-n__val">74 <small>bpm</small></span></div>
          <div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">Watch</p><p class="vg-n__meta">Battery 75% &middot; reading heart rate</p></div><span class="vg-n__val" style="font-size:20px">Ready</span></div>
        </div>
        <p class="vg-n__fine">Vigil compares her live heart rate to her resting rate. The first 5 minutes of each session update it, while the watch confirms she is responding.</p>
        <div class="vg-n__savebar"><button type="button" class="vg-n__btn vg-n__btn--fill" data-n="confirm">Confirm and start</button></div>
      </div>`,D=()=>`<div class="vg-n__full">
        <div class="vg-n__alerttop"><b>Check now</b><span>Just now</span></div>
        <img class="vg-n__photo" src="${y}" alt="" width="96" height="96" />
        <p class="vg-n__h2">No response to two taps</p>
        <p class="vg-n__sub">Bed 4 &middot; holding Jeffrey</p>
        <div class="vg-n__list">
          <div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">Watch taps</p><p class="vg-n__meta">She did not respond to either</p></div><span class="vg-n__val">2</span></div>
          <div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">Heart rate</p><p class="vg-n__meta">Below her resting 74 &middot; read 5 sec ago</p></div><span class="vg-n__val">66 <small>bpm</small></span></div>
          <div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">Movement</p><p class="vg-n__meta">Arms still for 6 min</p></div><span class="vg-n__val" style="font-size:20px">Still</span></div>
        </div>
        <div class="vg-n__push">
          <button type="button" class="vg-n__btn vg-n__btn--fill" data-n="going">I&rsquo;m going now</button>
          <button type="button" class="vg-n__btn vg-n__btn--tint" data-n="going">Call charge nurse</button>
          <p class="vg-n__note">This alert stays until a nurse responds.</p>
        </div>
      </div>`,O=(e,t,n,r)=>`<button type="button" class="vg-n__row vg-n__check" data-n="pick" data-g="${e}" data-i="${t}" role="${e===`did`?`checkbox`:`radio`}" aria-checked="${r}"><span>${n}</span><span class="vg-n__mark vg-n__mark--${e===`did`?`box`:`radio`}" aria-hidden="true"></span></button>`,k=()=>`<div>
        <p class="vg-n__h1">What you found</p>
        <p class="vg-n__sub">Malika Williams &middot; alert at ${c.alertAt}</p>
        <p class="vg-n__sec">When you got there</p>
        <div class="vg-n__list">${[`She was awake`,`Drowsy, woke when I spoke`,`Asleep, woke when I touched her`,`Hard to wake`].map((e,t)=>O(`got`,t,e,c.found.got===t)).join(``)}</div>
        <p class="vg-n__sec">What you did &middot; pick all that apply</p>
        <div class="vg-n__list">${[`Talked with her, she kept holding`,`Moved the baby to the isolette`,`Called the charge nurse`].map((e,t)=>O(`did`,t,e,c.found.did.includes(t))).join(``)}</div>
        <p class="vg-n__fine">Saved to her chart. Malika does not see this.</p>
        <div class="vg-n__savebar"><button type="button" class="vg-n__btn vg-n__btn--fill" data-n="save-found"${c.found.got<0?` disabled`:``}>${c.found.did.includes(1)?`Save and end session`:`Save`}</button></div>
      </div>`,A=()=>{let e=[`She reached her goal`,`She chose to stop`,`The baby needed care`,`Safety concern`],t=m();return`<div>
        <p class="vg-n__h1">Session ended</p>
        <p class="vg-n__sub">Malika Williams &middot; ${c.started} to ${d()}</p>
        <div class="vg-n__card"><p class="vg-n__sec" style="margin:0">Holding time</p>
          <p class="vg-n__big">${h(t)} <small>of 2 hr goal</small></p>
          <div class="vg-n__bar"><i style="inline-size:${t/120*100}%"></i></div>
          <p class="vg-n__meta">Her watch is thanking her for her time.</p></div>
        <p class="vg-n__sec">During the session</p>
        <div class="vg-n__list">
          <div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">Watch taps</p><p class="vg-n__meta">She answered ${c.answered} of ${c.taps}</p></div><span class="vg-n__val">${c.taps}</span></div>
          <div class="vg-n__row"><div><p class="vg-n__name" style="font-weight:400">Nurse alerts</p><p class="vg-n__meta">${c.nurseAlerts?`Check now at ${c.alertAt}, resolved`:`None`}</p></div><span class="vg-n__val">${c.nurseAlerts}</span></div>
        </div>
        <p class="vg-n__sec">Why it ended</p>
        <div class="vg-n__list">${e.map((e,t)=>O(`why`,t,e,c.why===t)).join(``)}</div>
        <p class="vg-n__fine">Saved to her chart.</p>
        <div class="vg-n__savebar"><button type="button" class="vg-n__btn vg-n__btn--fill" data-n="save-ended"${c.why<0?` disabled`:``}>Save session</button></div>
      </div>`},j=``,M=(t=!1)=>{let n=o.scrollTop;j!==c.nurse&&!e&&o.animate([{opacity:0},{opacity:1}],{duration:250,easing:`ease-out`}),j=c.nurse;let r=[`start`,`alert`,`found`,`ended`].includes(c.nurse);a.classList.toggle(`is-full`,r),a.classList.toggle(`is-alert`,c.nurse===`alert`),o.innerHTML=c.nurse===`list`?S():c.nurse===`start`?E():c.nurse===`alert`?D():c.nurse===`found`?k():c.nurse===`ended`?A():w(),o.scrollTop=t?n:0},N=(e=!1)=>{g(),M(e)},P=()=>{clearInterval(l),c.watch===`holding`&&(l=window.setInterval(()=>{if(c.held+=1,c.held>=120){c.held=120,c.watch=`goal`,c.card=`goal`,clearInterval(l),N();return}N(!0)},400))},F=e=>{Object.assign(c,e),P(),N()},I=()=>{clearTimeout(u),F({watch:`welcome`,nurse:`list`,card:``,held:0,taps:0,answered:0,nurseAlerts:0,alertAt:``,started:``,why:-1,found:{got:-1,did:[]}})},L={doze:()=>{c.taps+=1,F({watch:`alert`}),clearTimeout(u),u=window.setTimeout(()=>{c.watch===`alert`&&(c.taps+=1,c.nurseAlerts+=1,c.found={got:-1,did:[]},F({nurse:`alert`,alertAt:d()}))},6e3)},turn:()=>{if(clearTimeout(u),c.answered+=1,e){F({watch:`holding`,nurse:c.nurse===`alert`?`patient`:c.nurse});return}t.classList.add(`is-turning`),i.dataset.state=`turning`,t.addEventListener(`animationend`,()=>{t.classList.remove(`is-turning`),F({watch:`holding`,nurse:c.nurse===`alert`?`patient`:c.nurse})},{once:!0})},skip:()=>{c.held=120,F({watch:`goal`,card:`goal`})},pause:()=>F({watch:`wait`,card:`paused`})};i.querySelectorAll(`[data-act]`).forEach(e=>e.addEventListener(`click`,()=>L[e.dataset.act||``]?.())),a.querySelector(`[data-tab="patients"]`)?.addEventListener(`click`,()=>F({nurse:`list`})),o.addEventListener(`click`,e=>{let t=e.target.closest(`[data-n]`);if(!t)return;let n=t.dataset.n;if(n===`open`)F({nurse:`patient`});else if(n===`back`)F({nurse:c.nurse===`patient`?`list`:`patient`});else if(n===`start`)F({nurse:`start`});else if(n===`confirm`)F({nurse:`patient`,watch:`holding`,held:0,started:d()});else if(n===`pause`)F({watch:`wait`});else if(n===`resume`)F({watch:`holding`,card:``});else if(n===`dismiss`)F({card:``});else if(n===`stop`)F({nurse:`ended`,why:-1,watch:`welcome`,card:``});else if(n===`stop-goal`)F({nurse:`ended`,why:-1,watch:`welcome`,card:``});else if(n===`going`)F({nurse:`found`,watch:`wait`});else if(n===`save-found`)F(c.found.did.includes(1)?{nurse:`ended`,why:-1,watch:`welcome`,card:``}:{nurse:`patient`,watch:`holding`,card:``});else if(n===`save-ended`)I();else if(n===`pick`){let e=t.dataset.g,n=Number(t.dataset.i);e===`got`?c.found.got=n:e===`did`?c.found.did=c.found.did.includes(n)?c.found.did.filter(e=>e!==n):[...c.found.did,n]:e===`why`&&(c.why=n),M(!0)}}),N()}