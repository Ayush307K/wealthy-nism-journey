'use strict';
const config={academy:'https://academy.wealthy.in/course/nism-series-va',phone:'+917349254376',whatsapp:'+917349254376',email:'mohtasham.shaikh@wealthy.in'};
try{const saved=JSON.parse(localStorage.getItem('wealthy-destinations-v2')||'{}');Object.keys(config).forEach(k=>{if(typeof saved[k]==='string'&&saved[k].trim())config[k]=saved[k].trim()})}catch{}
const nism='https://cert.nism.ac.in/';
const icon={phone:'<path d="M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',whatsapp:'<path d="M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4-.8L3 21l1.3-4.8A9 9 0 1 1 21 11.5Z"/><path d="M8 8c0 4 4 8 8 8"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',check:'<path d="m5 12 4 4 10-10"/>',alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v1"/>'};
const svg=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icon[k]}</svg>`;
const esc=v=>String(v??'Unavailable').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let expanded=false,contact='phone',retryMessage='';
let variation=new URLSearchParams(location.search).get('variation')==='2'?'2':'1';
const select=document.querySelector('#scenario');
scenarioOrder.forEach(k=>select.add(new Option(data[k].label,k)));select.value=betaPreviewStates[new URLSearchParams(location.search).get('arn-journey')]||'scheduled';
const pct=v=>v===null?'—':v+'%';
function contactHref(type){if(type==='phone')return 'tel:'+config.phone.replace(/[^+\d]/g,'');if(type==='whatsapp')return 'https://wa.me/'+config.whatsapp.replace(/\D/g,'');return 'mailto:'+config.email}
function academyLink(label,extra=''){return /^https:\/\//.test(config.academy)?`<a class="text-link ${extra}" href="${esc(config.academy)}" target="_blank" rel="noopener">${label}</a>`:`<button class="text-link ${extra}" data-action="settings">Set up learning link</button>`}
function mainAction(d){if(d.action==='rm')return '<button class="primary" data-action="rm">'+esc(d.cta)+'</button>';if(d.action==='retry')return '<button class="primary" data-action="retry">Try again</button>';return `<a class="primary" href="${nism}" target="_blank" rel="noopener">${esc(d.cta)}</a>`}
function fieldsMarkup(fields){return '<dl class="fields">'+fields.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')+'</dl>'}
function render(){const key=select.value,d=getDisplayState(data[key]),learning=getLearning(d),fallback=d.step<0,notEnrolled=key==='notin',previous=examHistory(key);
 if(d.loading){document.querySelector('#app').innerHTML='<div class="layout" aria-busy="true" aria-label="Loading ARN journey"><header class="journey-header"><div class="journey-title"><span class="journey-icon" aria-hidden="true">◇</span><div><h2>Your ARN journey</h2><p>From enrolment to an attached ARN</p></div></div></header><p class="subtle" role="status">Loading your journey…</p></div>';return;}
 const stepper=fallback?'':`<ol class="steps" aria-label="ARN journey milestones">${milestones.map((name,i)=>`<li class="${i<d.step||d.step===6?'done':''} ${i===d.step?'current':''}" ${i===d.step?'aria-current="step"':''}><span class="step-dot">${i<d.step||d.step===6?'✓':i+1}</span><span class="step-label">${name}</span>${i===d.step&&d.step!==6?'<span class="you">You are here</span>':''}</li>`).join('')}</ol>`;
 const mockSummary=notEnrolled?'':`<div class="mock-summary" aria-label="Mock test overview"><div><span class="metric-label">Best mock score</span><strong class="score">${pct(learning.best)}</strong><div class="subtle">${!learning.available?'Currently unavailable':learning.mocks+(learning.mocks===1?' mock taken':' mocks taken')}</div></div><div class="score-context">${learning.best!==null?'<span class="subtle">Your best recorded mock score</span>':`<span class="subtle">${learning.available?'Your first mock is a good place to start.':'Your scores have not been reset.'}</span>`}${learning.available?academyLink('Open Wealth Academy'):'<button class="text-link" data-action="rm">Get learning help</button>'}</div></div>`;
 const detailTitle=fallback?'About this update':d.step===0?'Enrolment details':d.step===1?'Profile details':d.step===2?'Approval details':d.step===3?'Exam details':d.step===4?'Result details':d.step===5?'Application details':'Completion details';
 const feedback=d.feedback?`<div class="feedback"><strong>Feedback from NISM</strong>${esc(d.feedback)}<p>Your onboarding RM can help you review the corrected documents.</p></div>`:key==='disapproved'?'<div class="feedback"><strong>Feedback from NISM</strong>Feedback is unavailable here. Open your NISM profile to review the corrections required.</div>':'';
 const helpText=key==='disapproved'?'Your RM can help you review the revised documents before you resubmit.':key==='bookingMissing'?'Check your admission ticket on NISM for the confirmed booking details.':key==='retakeUnknown'?'A missing result is not a confirmed failure. Verify the official result before booking again.':key==='result'?'The exam date alone does not confirm attendance or a result.':key==='applied'?'ARN application updates are handled through your RM, not the NISM portal.':fallback?'An unavailable response does not mean you are not enrolled or that your progress is zero.':d.step===0?'Your onboarding RM can assist with NISM profile creation.':'';
 const learningDetails=notEnrolled?'':`<section><h3>Learning activity</h3><dl class="learning-list">${[['Latest mock score',pct(learning.latest)],['Latest mock date',learning.latestDate||'—'],['Practice sets',learning.practice??'—'],['Practice accuracy',pct(learning.accuracy)],['Questions attempted',learning.questions??'—']].map(([l,v])=>`<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl><p class="learning-note">${learning.available?'Mock scores are separate from your official NISM result. Unavailable metrics are shown as —.':'Learning information is currently unavailable. Missing activity is not counted as zero.'}</p></section>`;
 const history=previous.length?`<section class="history"><h3>Previous exam attempts</h3><p>Official exam history before the current sitting. Sample records.</p><div class="table-scroll"><table><thead><tr><th scope="col">Attempt</th><th scope="col">Date</th><th scope="col">Certification</th><th scope="col">Result</th></tr></thead><tbody>${previous.map(p=>`<tr><td>${p.attempt}</td><td>${p.date}</td><td>${p.certification}</td><td><span class="badge danger">${p.result}</span></td></tr>`).join('')}</tbody></table></div></section>`:'';
 document.querySelector('#app').innerHTML=stepper+`<div class="layout ${expanded?'expanded':''} ${fallback?'fallback-space':''}"><section class="standing" aria-labelledby="standing-title"><div class="overview"><div class="eyebrow">${fallback?'':`<span>Step ${d.step+1} of 7</span>`}<span class="badge ${d.tone}">${svg(d.tone==='success'?'check':d.tone==='danger'?'alert':'clock')}${esc(d.sub)}</span></div><h2 id="standing-title">${esc(d.headline)}</h2><p class="intro">${esc(d.description)}</p>${mockSummary}${d.accessWarning?'<p class="access-warning"><strong>NISM connection needs attention</strong> Your last confirmed stage and learning progress are preserved. <button class="text-link" data-action="rm">Connect with RM</button> to restore updates.</p>':''}<section class="next"><h3>What’s next</h3><p>${esc(d.next)}</p><div class="actions">${mainAction(d)}${notEnrolled?'':`<button class="text-link toggle ${expanded?'':'nudge'}" id="toggle" aria-expanded="${expanded}" aria-controls="journey-details"><span>${expanded?'Hide details':'View details'}</span><span class="chevron" aria-hidden="true">⌄</span></button>`}</div><p class="retry-feedback ${retryMessage?'':'hidden'}" role="status" id="retry-message">${esc(retryMessage)}</p></section></div>${notEnrolled?'':`<div class="details" id="journey-details" ${expanded?'':'inert'}><div class="detail-clip"><div class="detail-content"><section><h3>${detailTitle}</h3>${stageFields(key).length?fieldsMarkup(stageFields(key)):''}${feedback}${helpText?`<p class="stage-help">${helpText}</p>`:''}${d.step===4||d.step===5?`<a class="text-link extra-action" href="${nism}" target="_blank" rel="noopener">View NISM result</a>`:''}</section>${learningDetails}${history}</div><div class="sync">${fallback?'NISM status not verified.':'Sample journey details · Live sync not connected.'} ${learning.available?'Learning values are preview examples.':'Learning update unavailable.'}</div></div></div>`}</section><aside class="aside">${notEnrolled?'':`<section class="course-card"><h2>NISM Series V-A course</h2><div class="course-label"><span>Course progress</span><strong>${pct(learning.progress)}</strong></div>${learning.available?`<div class="course-track" role="progressbar" aria-label="Course completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${learning.progress}"><i style="width:${learning.progress}%"></i></div>`:''}<p>${learning.available?`${learning.progress===100?'Completed · Revisit your learning anytime.':learning.progress===0?'Not started · Begin with the investment landscape.':'In progress · Pick up where you left off.'}`:'Currently unavailable. Your RM can help with course access.'}</p>${learning.available?academyLink(learning.progress===100?'Review course':learning.progress===0?'Start course':'Continue course'):'<button class="text-link" data-action="rm">Get access help</button>'}</section>`}<section class="rm-card" id="rm-card" tabindex="-1" aria-label="Your relationship manager"><div class="rm-top"><div><div class="rm-kicker">Your Relationship Manager</div><div class="rm-name">Mohammad Mohtasham Shaikh</div></div><span class="rm-avatar" aria-hidden="true">MS</span></div><div class="rm-tools" role="group" aria-label="Choose contact method">${['email','phone','whatsapp'].map(t=>`<button aria-label="Show ${t==='phone'?'phone number':t==='email'?'email address':'WhatsApp contact'}" aria-pressed="${contact===t}" data-contact="${t}">${svg(t)}</button>`).join('')}</div><a id="rm-destination" class="rm-destination" href="${esc(contactHref(contact))}" ${contact==='whatsapp'?'target="_blank" rel="noopener"':''}>${contact==='whatsapp'?'Chat on WhatsApp':esc(config[contact])}</a><div class="rm-expand" ${expanded?'':'inert'}><div><p class="rm-help">${esc(d.rm)}</p><div class="rm-full" id="rm-full">${fullContacts()}</div></div></div></section></aside></div>`;
 applyVariation(key);
 bind();
}
// Reuse the same content nodes in both layouts so values and actions never diverge.
function applyVariation(key){
 if(document.body.classList.contains('dashboard')){applyDashboard(key);return;}
 const layout=document.querySelector('.layout');
 layout.classList.toggle('variation-two',variation==='2');
 document.querySelectorAll('[data-variation]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.variation===variation)));
 if(variation!=='2'||key==='notin')return;
 const overview=layout.querySelector('.overview');
 const content=layout.querySelector('.detail-content');
 const stage=content.querySelector('section');
 stage.classList.add('stage-summary');
 overview.insertBefore(stage,overview.querySelector('.next'));
 const course=layout.querySelector('.course-card');
 const mocks=layout.querySelector('.mock-summary');
 const aside=layout.querySelector('.aside');
 const mockHeading=document.createElement('h2');
 mockHeading.textContent='NISM mock tests';
 mocks.prepend(mockHeading);
 aside.insertBefore(mocks,course);
 course.classList.add('learning-horizontal');
 content.prepend(course);
 content.classList.add('learning-cards');
 const activity=content.querySelector('section:not(.course-card):not(.history)');
 activity.classList.add('activity-card');
 if(key==='scheduled')overview.querySelector('.intro').textContent='Your booking is confirmed. Keep your exam details handy as you prepare for your sitting.';
 if(key==='disapproved')overview.querySelector('.intro').textContent='Your profile needs corrections. Check the feedback on NISM before resubmitting.';
 if(key==='scheduled')overview.querySelector('.next p').textContent='Continue preparing and check your booking and centre on NISM.';
 if(key==='rebooked')overview.querySelector('.next p').textContent='Review your preparation and practise mocks before your next sitting.';
 const toggle=layout.querySelector('#toggle');
 toggle.querySelector('span').textContent=expanded?'Hide learning details':'View learning details';
}
function applyDashboard(key){
 const root=document.querySelector('#app'),layout=root.querySelector('.layout'),d=getDisplayState(data[key]);
 const header=document.createElement('header');header.className='journey-header';
 header.innerHTML='<div class="journey-title"><span class="journey-icon" aria-hidden="true">◇</span><div><h2>Your ARN journey</h2><p>From enrolment to an attached ARN</p></div></div>';
 const toggle=layout.querySelector('#toggle');
 if(toggle){header.append(toggle);toggle.querySelector('span').textContent=expanded?'Hide details':'View details';}
 const badge=layout.querySelector('.eyebrow');badge.classList.add('journey-status');header.querySelector('.journey-title>div').append(badge);
 if(key==='notin'){layout.querySelector('.next h3').textContent=d.headline;layout.querySelector('.next p').textContent=d.description+' '+d.next;}
 const stepper=root.querySelector('.steps'),mock=layout.querySelector('.mock-summary'),next=layout.querySelector('.next'),rm=layout.querySelector('.rm-card'),details=layout.querySelector('.details'),course=layout.querySelector('.course-card');
 if(d.noRM){rm.innerHTML='<h3>Onboarding support</h3><p>Reach out to Wealthy support for help with your ARN onboarding.</p>';}
 const bottom=document.createElement('div');bottom.className='journey-bottom';bottom.append(next,rm);
 if(mock){const label=document.createElement('h3');label.textContent='NISM mock tests';mock.prepend(label);}
 if(details){
  const content=details.querySelector('.detail-content'),stage=content.querySelector('section');
  stage.classList.add('current-stage');
  if(!stage.querySelector('.fields,.stage-help,.feedback,.extra-action'))stage.querySelector('h3')?.remove();
  const title=layout.querySelector('#standing-title'),intro=layout.querySelector('.intro');stage.prepend(title,intro);
  if(course)content.insertBefore(course,stage.nextSibling);
  const warning=layout.querySelector('.access-warning');if(warning)next.prepend(warning);
 }
 if(expanded && details){
  const content=details.querySelector('.detail-content'),stage=content.querySelector('.current-stage');
  stage.prepend(badge);
  header.querySelector('.journey-icon').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5-10-5Z"/><path d="M6 11v6c4 3 8 3 12 0v-6M22 9v7"/></svg>';
  if(stepper){stepper.querySelectorAll('.step-dot').forEach(dot=>{if(!dot.closest('.done'))dot.textContent='•';});stepper.querySelectorAll('.you').forEach(el=>el.remove());}
  toggle.querySelector('span').textContent='Hide Details';
  if(key==='added')stage.querySelector('.fields')?.remove();
  if(!d.noRM){rm.classList.add('reference-rm');
  rm.innerHTML=`<div class="reference-rm-person"><span class="reference-avatar">MS</span><div><strong>Mohammad Mohtasham Shaikh</strong><span>Your Relationship Manager</span></div></div><div class="reference-rm-contacts"><a href="${esc(contactHref('phone'))}">${svg('phone')}${esc(config.phone)}</a><a href="${esc(contactHref('email'))}">${svg('email')}${esc(config.email)}</a></div>`;}

  const panel=document.createElement('div');panel.className='expanded-overview';
  panel.append(stage);if(mock)panel.append(mock);
  const learning=document.createElement('div');learning.className='expanded-learning';learning.id='journey-learning';
  if(course)learning.append(course);
  const activity=[...content.children].find(el=>el.tagName==='SECTION'&&!el.classList.contains('history'));
  if(activity){activity.classList.add('activity-strip');learning.append(activity);}
  layout.replaceChildren(header);if(stepper)layout.append(stepper);layout.append(panel,bottom,learning);
  const sync=details.querySelector('.sync');if(sync)layout.append(sync);
  // The expanded view itself is the disclosure panel; no exam-history section.
  panel.id='journey-details';
 }else{
 layout.replaceChildren(header);if(stepper)layout.append(stepper);if(mock)layout.append(mock);layout.append(bottom);if(details)layout.append(details);
 }

}
function setVariation(value){
 variation=value;
 const url=new URL(location.href);
 url.searchParams.set('variation',value);
 history.replaceState(null,'',url);
 render();
}
function fullContacts(){return ['phone','whatsapp','email'].filter(t=>t!==contact).map(t=>`<a href="${esc(contactHref(t))}" ${t==='whatsapp'?'target="_blank" rel="noopener"':''}>${t==='phone'?'Call: '+esc(config.phone):t==='email'?esc(config.email):'WhatsApp: '+esc(config.whatsapp)}</a>`).join('')}
function setExpanded(value){expanded=value;if(document.body.classList.contains('dashboard')){render();document.querySelector('#toggle')?.focus({preventScroll:true});return;}const layout=document.querySelector('.layout');layout?.classList.toggle('expanded',value);const rmDetails=document.querySelector('.rm-expand');if(rmDetails)rmDetails.inert=!value;const details=document.querySelector('#journey-details');if(details)details.inert=!value;const toggle=document.querySelector('#toggle');if(toggle){toggle.setAttribute('aria-expanded',String(value));toggle.classList.remove('nudge');toggle.querySelector('span').textContent=document.body.classList.contains('dashboard')?(value?'Hide details':'View details'):variation==='2'?(value?'Hide learning details':'View learning details'):(value?'Hide details':'View details')}}
function bind(){document.querySelector('#toggle')?.addEventListener('click',()=>setExpanded(!expanded));document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.action;if(a==='rm'){setExpanded(true);document.querySelector('#rm-card').focus({preventScroll:true});document.querySelector('#rm-card').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}else if(a==='settings')openSettings();else if(a==='retry'){const retryKey=select.value;b.disabled=true;b.textContent='Checking…';setTimeout(()=>{if(select.value!==retryKey||!b.isConnected)return;b.disabled=false;b.textContent='Try again';retryMessage='This is a preview; no live API is connected. Choose another preview state to explore recovery.';const el=document.querySelector('#retry-message');el.textContent=retryMessage;el.classList.remove('hidden')},500)}}));document.querySelectorAll('[data-contact]').forEach(b=>b.addEventListener('click',()=>{contact=b.dataset.contact;document.querySelectorAll('[data-contact]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.contact===contact)));const a=document.querySelector('#rm-destination');a.href=contactHref(contact);a.textContent=contact==='whatsapp'?'Chat on WhatsApp':config[contact];if(contact==='whatsapp'){a.target='_blank';a.rel='noopener'}else{a.removeAttribute('target');a.removeAttribute('rel')}document.querySelector('#rm-full').innerHTML=fullContacts()}))}
function openSettings(){Object.keys(config).forEach(k=>document.querySelector('#'+k).value=config[k]);document.querySelector('#link-error').textContent='';document.querySelector('#links').showModal()}
document.querySelectorAll('[data-variation]').forEach(b=>b.onclick=()=>setVariation(b.dataset.variation));
select.onchange=()=>{expanded=false;retryMessage='';const url=new URL(location.href);const slug=Object.keys(betaPreviewStates).find(slug=>betaPreviewStates[slug]===select.value);if(slug)url.searchParams.set('arn-journey',slug);else url.searchParams.delete('arn-journey');history.replaceState(null,'',url);render()};document.querySelector('#settings').onclick=openSettings;document.querySelector('#cancel').onclick=()=>document.querySelector('#links').close();document.querySelector('#link-form').onsubmit=e=>{e.preventDefault();const next=Object.fromEntries(Object.keys(config).map(k=>[k,document.querySelector('#'+k).value.trim()]));if(!/^https:\/\//.test(next.academy)){document.querySelector('#link-error').textContent='Enter an HTTPS Wealth Academy URL.';return}Object.assign(config,next);try{localStorage.setItem('wealthy-destinations-v2',JSON.stringify(config))}catch{}document.querySelector('#links').close();render()};render();
