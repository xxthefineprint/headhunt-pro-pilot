'use strict';
const KEY='headhunt-workspace-v1';
const defaultVacancy={id:'pro-uae',title:'Group Public Relations Officer (PRO)',location:'United Arab Emirates',summary:'Corporate government relations and regulatory transactions for a diversified conglomerate, covering multiple legal entities, subsidiaries, branches and formally assigned family transactions. Reports to HR Manager.',titles:'Group PRO, Group Public Relations Officer, Government Relations Officer, Public Relations Officer, Corporate PRO, Senior PRO, Government Liaison Officer, Group Government Relations, مندوب علاقات عامة, مندوب معاملات حكومية',keywords:'MOHRE, ICP, GDRFA, visa, work permit, licensing, establishment card, free zone, Tasheel, Amer, immigration, family visa',scope:'group of companies, conglomerate, holding, subsidiaries, multiple companies, group PRO, group government relations',exclude:'media relations, PR agency, marketing, jobs, hiring',requirements:['Demonstrated UAE PRO experience handling government transactions across multiple legal entities within a group of companies or conglomerate (core requirement)','Management of multiple company trade licences, establishment files and employee transactions across subsidiaries / branches','Practical UAE PRO experience','Government e-systems: MOHRE, ICP, residency departments','Employment visas, work permits, Emirates IDs and renewals','Commercial, professional and industrial licensing / establishment files','Municipalities, free zones and utilities','Attestations, notarization, POA, vehicle / tenancy services','Family / dependent residency, domestic workers and household filings','Expiry register, early alerts, records and status reports','Fluent Arabic and good written / spoken English','Valid UAE driving licence; willingness to travel between emirates','Secondary school certificate minimum (degree preferred)','Accuracy, deadline discipline and strict confidentiality']};
const researchUpdated='2026-12-29';
const leads=[
  {
    "name": "Ahmad Yaman Lahmouni",
    "role": "Government relations & group compliance",
    "location": "UAE",
    "url": "https://ae.linkedin.com/in/ahmad-yaman",
    "note": "Public project descriptions report responsibility for government relations and compliance across several mainland and free-zone entities, including ADGM and DIFC. Describes licensing compliance, labour and immigration transactions with MOHRE, ICP and GDRFA. Confirm employer structure, hands-on corporate licence and establishment file ownership, and availability.",
    "evidenceType": "Reports multi-entity experience",
    "reviewed": "2026-12-29"
  },
  {
    "name": "Zen Alabidin",
    "role": "Government relations / corporate operations",
    "location": "Abu Dhabi, UAE",
    "url": "https://ae.linkedin.com/in/zen-alabidin-352b74228",
    "note": "Public post reports 5+ years handling government operations and transactions for multiple companies in Abu Dhabi, using MOHRE, ICP, TAMM and DED. Describes monitoring commercial licence and residency renewals. Confirm number of entities, whether they belonged to the same group, direct licensing responsibility and availability.",
    "evidenceType": "Reports multi-entity experience",
    "reviewed": "2026-12-29"
  },
  {
    "name": "Bassem Mohamed Elshahat",
    "role": "Group Government Relations Officer",
    "location": "UAE",
    "url": "https://ae.linkedin.com/in/bassem-mohamed-elshahat-b869402b5",
    "evidenceUrl": "https://ae.linkedin.com/in/glesha-pinto-577ab3231",
    "note": "Profile identifies a group GRO with 5+ years of UAE experience. A publicly indexed post attributed to him describes managing government relations across multiple UAE entities and working in corporate administration, immigration and labour compliance across several sectors. Mentions MOHRE, ICP, GDRFA, Tasheel and Amer. Confirm direct responsibility for trade licence renewals, establishment files and availability.",
    "evidenceType": "Reports multi-entity experience",
    "reviewed": "2026-12-29"
  },
  {
    "name": "Thahseer Pari",
    "role": "HR Generalist / PRO Specialist",
    "location": "Abu Dhabi, UAE",
    "url": "https://ae.linkedin.com/in/thahseer-pari-74095a92",
    "note": "Public post reports 6+ years managing HR and government relations for more than 450 employees across multiple entities, including MOHRE, ICP, TAMM and DED systems. Previously expressed interest in new opportunities. Corporate licensing and group establishment-file ownership are not explicitly demonstrated; confirm before shortlisting.",
    "evidenceType": "Reports multi-entity experience",
    "reviewed": "2026-12-29"
  },
  {
    "name": "Anas Almurad",
    "role": "Public Relations Officer",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/anas-almurad",
    "evidenceType": "Reports multi-entity experience",
    "reviewed": "2026-12-29",
    "note": "Public profile reports more than 10 years of UAE PRO experience and end-to-end transactions for multiple companies, including licence issuance, renewals, amendments and liquidation, government liaison and immigration. Confirm whether the companies were within one group and which establishment files he personally owned."
  },
  {
    "name": "Loay El-Tantawy",
    "role": "Government Relations Officer",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/loay-el-tantawy-34415093",
    "evidenceType": "Group background — scope to confirm",
    "reviewed": "2026-12-29",
    "note": "Public LinkedIn profile lists Easa Saleh Al Gurg Group and more than 11 years of operational experience. Public professional activity discusses commercial chamber membership renewals. Confirm direct responsibility for subsidiaries, corporate licensing and current availability."
  },
  {
    "name": "Mohamed Abdelazeim",
    "role": "Government Relations Manager",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/mohamed-abdelazeim-773132100",
    "evidenceType": "Group background — scope to confirm",
    "reviewed": "2026-12-29",
    "note": "Public profile lists IRTH Group and describes prior government-relations management, departmental coordination and trade licence issuance and renewal across six emirates. Confirm number of legal entities handled, hands-on responsibilities and suitability for an officer-level vacancy."
  },
  {
    "name": "Sami Ullah",
    "role": "Senior PRO / government relations",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/sami-ullah-3a7448249",
    "evidenceType": "Group background — scope to confirm",
    "reviewed": "2026-12-29",
    "note": "Public profile lists Fore Front Group of Companies and senior PRO/government relations experience. A public post describes experience with trade licensing, establishment cards, company formation and compliance. Confirm whether these were handled across subsidiaries and current availability."
  },
  {
    "name": "Adel Essam",
    "role": "Government relations / PRO",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/adel-essam-5a0114246",
    "evidenceType": "Group background — scope to confirm",
    "reviewed": "2026-12-29",
    "note": "Public profile lists Lootah Group of Companies and more than seven years of UAE government-relations and PRO experience. Specific group-wide corporate licensing and establishment-card responsibilities are not visible in the public excerpt; verify before shortlisting."
  },
  {
    "name": "Majd Alnahhas",
    "role": "Government relations / PRO specialist",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/majd-alnahhas",
    "evidenceType": "Group background — scope to confirm",
    "reviewed": "2026-12-29",
    "note": "Public profile lists Al Basel Group of Companies and more than five years of government-relations experience. Professional posts discuss resolving government-transaction issues. Confirm current employer, subsidiaries handled and personal corporate licensing responsibility."
  },
  {
    "name": "Jaouad Badis",
    "role": "Government Relations / PRO professional · Al Ghurair Group",
    "location": "UAE",
    "url": "https://ae.linkedin.com/in/jaouad-badis/ar",
    "evidenceType": "Reports multi-entity experience",
    "note": "Public profile activity reports over 15 years in UAE government relations, experience with Al Ghurair, Al-Futtaim and Al Rostamani, and supporting the establishment of 16 companies and branches. Confirm ongoing responsibility for entity licences and government transactions.",
    "reviewed": "2026-12-29"
  },
  {
    "name": "Hussain Ahmad",
    "role": "Senior Corporate Services & Government Relations professional · Al Naboodah Group",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/hussain-ahmad-3629a725",
    "evidenceType": "Reports multi-entity experience",
    "note": "Profile projects describe centralising licence renewals and government services for group entities, setting up new commercial premises and establishing group-wide regulatory documentation controls. Confirm hands-on remit and role-level alignment.",
    "reviewed": "2026-12-29"
  },
  {
    "name": "Ali Hasan",
    "role": "Corporate Services & Government Relations professional",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/ali-hasan-074064249/ar",
    "evidenceType": "Reports multi-entity experience",
    "note": "Profile describes responsibility for renewal, amendment and compliance of ten active Dubai commercial licences across several industries, along with regulatory licensing and multi-company renewal tracking. Confirm group structure and ongoing transaction ownership.",
    "reviewed": "2026-12-29"
  },
  {
    "name": "Farukh Nisar Khan",
    "role": "Government Relations professional · Kitopi",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/farukh-nisar-khan-53954747",
    "evidenceType": "Third-party reported multi-entity experience",
    "note": "Profile reports 10+ years in government relations. A separate public professional post attributes multi-jurisdiction trade licensing, free-zone operations and Dubai/Abu Dhabi entity compliance to him. Confirm this account directly.",
    "evidenceUrl": "https://ae.linkedin.com/in/shihabudeen-mecherykuzhiyil-b8291b204",
    "reviewed": "2026-12-29"
  },
  {
    "name": "Jaber Albour",
    "role": "PRO / Government Relations & Compliance professional",
    "location": "Abu Dhabi, UAE",
    "url": "https://ae.linkedin.com/in/jaber-aldhahouri-4b5877245/en",
    "evidenceType": "Multi-entity systems exposure — scope to confirm",
    "note": "Profile describes designing an internal PRO management system covering company licences, government approvals and compliance for multiple UAE entities. The project establishes reported systems exposure, not proof of personal transaction ownership.",
    "reviewed": "2026-12-29"
  },
  {
    "name": "Amro A.",
    "role": "Government Relations Officer / PRO background · DAMAC Group",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/amro-a-39400350",
    "evidenceType": "Group background — scope to confirm",
    "note": "Profile lists DAMAC Group and describes government applications, trade licence renewal, visa and vehicle registration processes. Number of entities and direct corporate licensing remit remain unverified.",
    "reviewed": "2026-12-29"
  },
  {
    "name": "Baseer Ahamed",
    "role": "Government liaison / administration professional",
    "location": "Dubai, UAE",
    "url": "https://ae.linkedin.com/in/baseer-ahamed-6982761b",
    "evidenceType": "Group background — scope to confirm",
    "note": "Profile reports government liaison experience at Sheik Mohammed Bin Maktoum Group of Companies, including supervisory duties, immigration and application compliance. Corporate licensing and responsibility across individual group entities need confirmation.",
    "reviewed": "2026-12-29"
  }
];
const fresh=()=>({candidates:[]});
let state;try{state=JSON.parse(localStorage.getItem(KEY))||fresh();state={candidates:Array.isArray(state.candidates)?state.candidates.filter(c=>c.vacancy===defaultVacancy.id):[]}}catch{state=fresh()}let page='Overview',editId=null,selected=null,filter='All',find='';
const statuses=['Captured','Reviewing','Shortlisted','Contacted','Interested','Not proceeding'];
const navItems=[['◫','Overview'],['▤','Vacancy Brief'],['⌕','Search Lab'],['◎','Research Leads'],['♧','Talent Pool']];
const app=document.querySelector('#app');const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const v=()=>defaultVacancy;const pool=()=>state.candidates.filter(c=>c.vacancy===v().id);const uid=()=>crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random());const safeURL=s=>{try{const u=new URL(s);return /^(https?):$/.test(u.protocol)?u.href:''}catch{return ''}};const norm=s=>{try{const u=new URL(s);return u.hostname.replace(/^www\.|^[a-z]{2}\.(?=linkedin\.com)/,'')+u.pathname.replace(/\/$/,'').toLowerCase()}catch{return s.trim().toLowerCase()}};
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true}catch{toast('Storage unavailable. Export your records before leaving.');return false}}

const PDF_DB='headhunt-profile-pdfs-v1', PDF_STORE='attachments', PDF_MAX=15*1024*1024;
let pdfDBPromise=null, pdfURLs=[];
function openPDFDB(){
 if(!pdfDBPromise)pdfDBPromise=new Promise((resolve,reject)=>{
  if(!globalThis.indexedDB){reject(new Error('PDF storage is unavailable in this browser.'));return}
  const req=indexedDB.open(PDF_DB,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(PDF_STORE))req.result.createObjectStore(PDF_STORE,{keyPath:'id'})};
  req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();pdfDBPromise=null};resolve(db)};
  req.onerror=()=>reject(req.error||new Error('PDF storage could not be opened.'));
  req.onblocked=()=>reject(new Error('Close other headhunt. tabs and try again.'));
 }).catch(e=>{pdfDBPromise=null;throw e});
 return pdfDBPromise;
}
async function pdfTransaction(mode,operation){
 const db=await openPDFDB();
 return new Promise((resolve,reject)=>{
  let tx,req;
  try{tx=db.transaction(PDF_STORE,mode);req=operation(tx.objectStore(PDF_STORE))}catch(e){reject(e);return}
  tx.oncomplete=()=>resolve(req.result);
  tx.onabort=()=>reject(tx.error||req.error||new Error('PDF storage transaction failed.'));
  tx.onerror=()=>reject(tx.error||req.error||new Error('PDF storage transaction failed.'));
 });
}
const readPDF=id=>pdfTransaction('readonly',store=>store.get(id));
const deletePDF=id=>pdfTransaction('readwrite',store=>store.delete(id));
async function attachPDF(id,file){
 if(!file||!file.size)throw new Error('Choose a non-empty PDF file.');
 if(file.size>PDF_MAX)throw new Error('PDFs must be 15 MB or smaller.');
 if(file.type&&file.type!=='application/pdf'&&!/\.pdf$/i.test(file.name))throw new Error('Choose a PDF file.');
 const header=new TextDecoder().decode(await file.slice(0,1024).arrayBuffer());
 if(!/%PDF-\d\.\d/.test(header))throw new Error('This file does not appear to be a valid PDF.');
 if(!pool().some(c=>c.id===id))throw new Error('This profile has been removed.');
 const record={id,name:file.name||'profile.pdf',size:file.size,blob:new Blob([file],{type:'application/pdf'}),attachedAt:new Date().toISOString()};
 await pdfTransaction('readwrite',store=>store.put(record));
 if(!pool().some(c=>c.id===id)){await deletePDF(id);throw new Error('This profile has been removed.')}
 return record;
}
function clearPDFURLs(){const old=pdfURLs;pdfURLs=[];if(old.length)setTimeout(()=>old.forEach(u=>URL.revokeObjectURL(u)),60000)}
function pdfSize(n){return n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.ceil(n/1024))+' KB'}
async function mountPDF(cell){
 const id=cell.dataset.pdfId;
 try{
  const record=await readPDF(id);
  if(!cell.isConnected)return;
  cell.innerHTML=record?'<div class="pdf-name" title="'+E(record.name)+'">'+E(record.name)+'</div><div class="small muted">'+pdfSize(record.size)+'</div><div class="pdf-controls"><a class="pdf-link" data-view target="_blank" rel="noopener noreferrer">View PDF</a><a class="pdf-link" data-download>Download</a><button type="button" data-pick>Replace PDF</button><button type="button" class="danger" data-delete>Remove PDF</button></div>':'<span class="small muted">No PDF attached</span><div class="pdf-controls"><button type="button" data-pick>Attach PDF</button></div>';
  const input=document.createElement('input');input.type='file';input.accept='application/pdf,.pdf';input.hidden=true;input.setAttribute('aria-label','Select profile PDF');cell.append(input);
  cell.querySelector('[data-pick]').onclick=()=>{input.value='';input.click()};
  input.onchange=async()=>{const file=input.files?.[0];if(!file)return;cell.querySelectorAll('button').forEach(b=>b.disabled=true);try{await attachPDF(id,file);toast('Profile PDF saved locally');if(page==='Talent Pool')render()}catch(e){toast(e.message||'Could not attach PDF.');if(cell.isConnected)cell.querySelectorAll('button').forEach(b=>b.disabled=false)}};
  if(record){const url=URL.createObjectURL(record.blob);pdfURLs.push(url);cell.querySelector('[data-view]').href=url;const dl=cell.querySelector('[data-download]');dl.href=url;dl.download=record.name;cell.querySelector('[data-delete]').onclick=async()=>{if(!confirm('Remove the attached PDF from this profile?'))return;cell.querySelectorAll('button').forEach(b=>b.disabled=true);try{await deletePDF(id);toast('Profile PDF removed');if(page==='Talent Pool')render()}catch{toast('Could not remove PDF. Try again.');if(cell.isConnected)cell.querySelectorAll('button').forEach(b=>b.disabled=false)}}}
 }catch(e){if(cell.isConnected)cell.innerHTML='<span class="small muted">PDF storage unavailable</span><div class="small muted">Refresh to retry.</div>'}
}

function toast(s){const t=document.querySelector('#toast');t.textContent=s;t.classList.remove('hide');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.add('hide'),3200)}
const split=s=>s.split(',').map(x=>x.trim()).filter(Boolean);const quote=s=>'"'+s.replaceAll('"','')+'"';const group=xs=>xs.length?'('+xs.map(quote).join(' OR ')+')':'';
function xrayQuery(job,opts={}){const ts=split(opts.titles??'PRO, Public Relations Officer, Government Relations Officer'),ks=split(opts.keywords??job.keywords),scope=split(opts.scope??job.scope),ex=split(opts.exclude??job.exclude),loc=opts.location??job.location;const locs=loc==='United Arab Emirates'?['United Arab Emirates','UAE','Dubai','Abu Dhabi','Sharjah']:split(loc);return ['site:linkedin.com/in/',group(ts),group(locs),group(scope),group(ks),...ex.map(s=>'-'+quote(s))].filter(Boolean).join(' ')}
const head=(t,d)=>'<h1>'+E(t)+'</h1><p class="lead">'+E(d)+'</p>';
function go(p){page=p;editId=null;render();window.scrollTo(0,0)}
function render(){clearPDFURLs();document.querySelector('#nav').innerHTML=navItems.map(([i,t])=>'<button data-nav="'+t+'" class="'+(page===t?'active':'')+'"><span class="ico">'+i+'</span>'+t+'</button>').join('');document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav));({Overview:overview,'Vacancy Brief':vacancies,'Search Lab':lab,'Research Leads':research,'Talent Pool':talent}[page])()}
function overview(){let j=v(),p=pool();app.innerHTML=head('Group PRO sourcing workspace.','Discover UAE government-transactions professionals with multi-entity experience, capture profiles and manage the shortlist for this group-level assignment.')+'<div class="hero"><div><div class="eyebrow">Assigned vacancy</div><h2>'+E(j.title)+'</h2><p>'+E(j.location)+' · Government transactions'+'</p><p class="muted">'+E(j.summary)+'</p></div><button class="primary" id="launch">Open Search Lab</button></div><div class="stats"><div class="stat"><span>Captured profiles</span><strong>'+p.length+'</strong></div><div class="stat"><span>Shortlisted</span><strong>'+p.filter(c=>c.status==='Shortlisted').length+'</strong></div><div class="stat"><span>Research leads</span><strong>'+(j.id==='pro-uae'?leads.length:0)+'</strong></div></div><h2>Recruitment workflow</h2><div class="grid three">'+[['Search Lab','Open curated Google X-Ray searches.','Search Lab'],['Review research','Inspect source-linked public leads.','Research Leads'],['Capture & shortlist','Save relevant profiles and shortlist manually.','Talent Pool']].map(([t,d,g])=>'<div class="panel"><h3>'+t+'</h3><p class="muted">'+d+'</p><button class="ghost" data-go="'+g+'">Open workspace</button></div>').join('')+'</div><div class="notice">Sourcing and shortlist management only. Profiles are reviewed by a recruiter; no inferred language, nationality or eligibility.</div>';document.querySelector('#launch').onclick=()=>go('Search Lab');app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go))}
function vacancies(){let j=v();app.innerHTML=head('Vacancy intelligence','Fixed requirements for the UAE group-level Public Relations Officer — Government Transactions assignment.')+'<div class="hero"><div><div class="eyebrow">Vacancy brief · read-only</div><h2>'+E(j.title)+'</h2><p>'+E(j.location)+'</p><p class="muted">'+E(j.summary)+'</p></div><span class="tag">Locked role</span></div><section class="panel"><h2>Role requirements</h2><div class="list">'+j.requirements.map(r=>'<div class="leaditem">'+E(r)+'</div>').join('')+'</div></section><div class="grid"><div class="panel"><h2>Target titles</h2><div class="chips">'+split(j.titles).map(t=>'<span class="pill">'+E(t)+'</span>').join('')+'</div></div><div class="panel"><h2>Target expertise</h2><div class="chips">'+split(j.scope+', '+j.keywords).map(t=>'<span class="pill">'+E(t)+'</span>').join('')+'</div></div></div><div class="notice good">The role and qualifications are fixed for this assignment and cannot be replaced or edited.</div><button class="primary" id="launch">Open Search Lab</button>';document.querySelector('#launch').onclick=()=>go('Search Lab')}
function lab(){const j=v();const strategies=[
['Corporate government relations — recommended','Find group-level government relations professionals handling corporate licences, registrations and compliance.',{titles:'Government Relations Officer, Government Relations, Group PRO, Corporate PRO',keywords:'licensing, trade licence, trade license, establishment card, regulatory compliance',scope:'group of companies, conglomerate, holding, subsidiaries, multiple entities'}],
['Multi-entity discovery','Find group and corporate PRO titles across subsidiaries and multiple companies.',{titles:'Group PRO, Corporate PRO, Senior PRO, Government Relations Officer, PRO',keywords:'',scope:'group of companies, subsidiaries, multiple companies, holding, group government relations'}],
['Visa & labour processing','Focus on employment visas, permits and labour documentation across multiple entities.',{keywords:'employment visa, work permit, labour contract, Emirates ID, medical fitness'}],
['Government e-systems','Find candidates using UAE authority portals across group companies.',{keywords:'MOHRE, ICP, GDRFA, Tasheel, Amer, ICA, MOL'}],
['Corporate & licensing','Focus on multiple trade licences, establishment cards and company licensing.',{keywords:'trade licence, trade license, establishment card, free zone, DED, company formation'}],
['Family transactions','Focus on group PROs with experience in residency and assigned family transactions.',{keywords:'dependent visa, family visa, domestic worker, residency'}],
['Arabic profile discovery','Discover Arabic-language professional profiles with group-level experience.',{titles:'مندوب علاقات عامة, مندوب معاملات حكومية, مسؤول العلاقات الحكومية',keywords:'الإقامة, التأشيرات, المعاملات الحكومية',scope:'مجموعة شركات, مجموعة, شركات تابعة, شركة قابضة, group of companies, holding'}]
];const socialStrategies=[
['Reddit','Public UAE career discussions involving group-level PRO and multi-company government transactions.','site:reddit.com']
];const card=([name,description],i,kind)=>'<article class="panel strategy"><div class="row between"><h3>'+E(name)+'</h3>'+(i===0&&kind==='profile'?'<span class="tag">Recommended</span>':'')+'</div><p class="muted">'+E(description)+'</p><div><button class="primary" data-search="'+i+'" data-kind="'+kind+'">Open Google search</button></div></article>';
app.innerHTML=head('Google X-Ray Search','Discover corporate government-relations professionals with multi-entity UAE experience. Prioritize company licensing, regulatory compliance and establishment documentation over visa-only work.')+'<div class="section"><h2>LinkedIn profile discovery</h2>'+card(strategies[0],0,'profile')+'<div class="grid">'+strategies.slice(1).map((item,i)=>card(item,i+1,'profile')).join('')+'</div></div><div class="section"><h2>Social &amp; community discovery</h2><p class="muted">Explore publicly indexed professional posts and recruitment communities on Reddit.</p><div class="grid">'+socialStrategies.map((item,i)=>card(item,i,'social')).join('')+'</div></div><div class="notice">Review public professional results manually. A public post is not a confirmed candidate. Respect platform rules and privacy; do not identify anonymous users or collect private information.</div>';
app.querySelectorAll('[data-search]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.search),social=b.dataset.kind==='social';let q;if(social){q=xrayQuery(j,{titles:'PRO, government relations, government transactions, document clearing, مندوب معاملات حكومية',keywords:'MOHRE, ICP, GDRFA, visa, work permit, licensing, government transactions, الإقامة, التأشيرات',exclude:'PR agency, media relations'}).replace('site:linkedin.com/in/',socialStrategies[i][2])}else q=xrayQuery(j,strategies[i][2]);window.open('https://www.google.com/search?q='+encodeURIComponent(q),'_blank','noopener,noreferrer')})}
function research(){const j=v();app.innerHTML=head('Preliminary research leads','Public professional profiles sourced for group-level corporate government relations. These are research prospects, not confirmed applicants.')+(j.id!=='pro-uae'?'<div class="panel empty">No research leads seeded for this vacancy. Use Search Lab to discover profiles.</div>':'<div class="notice">Last updated: '+E(researchUpdated)+' · '+leads.length+' public research leads. Evidence labels distinguish reported multi-entity experience from group-company backgrounds where scope is still unverified. Confirm corporate licensing, establishment-file ownership, entity count and availability directly. No outreach has been sent.</div><div class="panel">'+leads.map((l,i)=>'<article class="leaditem"><div class="row between"><div class="person"><div class="avatar">'+E(l.name.split(' ').slice(0,2).map(x=>x[0]).join(''))+'</div><div><h3>'+E(l.name)+'</h3><span class="muted small">'+E(l.role)+' · '+E(l.location)+'</span></div></div><span class="pill">'+E(l.evidenceType||"Scope to confirm")+'</span></div><p>'+E(l.note)+'</p><div class="small muted">Evidence reviewed: '+E(l.reviewed||researchUpdated)+'</div><div class="row"><a class="source" href="'+E(l.url)+'" target="_blank" rel="noopener noreferrer">View source profile</a>'+(l.evidenceUrl?'<a class="source" href="'+E(l.evidenceUrl)+'" target="_blank" rel="noopener noreferrer">Supporting public post (profile activity)</a>':'')+'<button data-lead="'+i+'" '+(pool().some(p=>norm(p.url)===norm(l.url))?'disabled':'')+'>'+(pool().some(p=>norm(p.url)===norm(l.url))?'Captured':'Capture lead')+'</button></div></article>').join('')+'</div>');app.querySelectorAll('[data-lead]').forEach(b=>b.onclick=()=>{let l=leads[+b.dataset.lead];state.candidates.push({...l,id:uid(),vacancy:j.id,status:'Captured',origin:'Public research lead',added:new Date().toISOString()});save();toast('Lead captured for review');render()})}

const contactProviders=[
 {name:'Hunter.io',url:'https://hunter.io/email-finder',plan:'50 credits / month',description:'Find work emails by full name and company domain.'},
 {name:'Apollo.io',url:'https://www.apollo.io/',plan:'75 credits / month',description:'Search by professional name and company. Phone lookups use more credits.'},
 {name:'ContactOut',url:'https://contactout.com/people-search',plan:'5 daily credits (limited free access)',description:'Search for professional contact records using your own account.'}
];
const contactSources=['Hunter.io','Apollo.io','ContactOut','Candidate-provided document','Public professional source','Other authorized source'];
const contactStates=['Not verified','Provider-reported verified','Confirmed by professional'];
function contactProviderLinks(){
 return '<div class="grid">'+contactProviders.map(p=>'<div class="panel" style="margin:0"><strong>'+E(p.name)+'</strong><p class="small muted">'+E(p.plan)+'</p><p>'+E(p.description)+'</p><a class="source" href="'+E(p.url)+'" target="_blank" rel="noopener noreferrer">Open '+E(p.name)+' ↗</a></div>').join('')+'</div>';
}
function contactSummary(c){
 const t=c.contact||{};
 return (t.email||t.phone)?'<span class="small">'+E(t.email||'')+(t.email&&t.phone?'<br>':'')+E(t.phone||'')+'</span><br><span class="small muted">'+E(t.status||'Not verified')+'</span>':'<span class="small muted">Not recorded</span>';
}
function contactPanel(c){
 const t=c.contact||{};const el=document.querySelector('#capture');
 el.innerHTML='<form id="contact-form" class="panel" style="margin-bottom:16px"><div class="row between"><h2>Contact intelligence · '+E(c.name)+'</h2><button type="button" id="contact-cancel">Close</button></div><p class="muted">'+E(c.role)+' · '+E(c.location)+'</p><p class="small">Search using the professional name and confirmed company. Each provider requires its own account. Only record professional contact information you are authorized to use. Provider results and credits are not synced to headhunt.</p>'+contactProviderLinks()+'<div class="grid" style="margin-top:18px"><div><label for="contact-email">Professional email</label><input id="contact-email" type="email" value="'+E(t.email)+'" placeholder="Work email, if authorized"></div><div><label for="contact-phone">Business phone</label><input id="contact-phone" type="tel" value="'+E(t.phone)+'" placeholder="Business phone only"></div><div><label for="contact-source">Contact source</label><select id="contact-source"><option value="">Choose source</option>'+contactSources.map(z=>'<option '+(z===t.source?'selected':'')+'>'+E(z)+'</option>').join('')+'</select></div><div><label for="contact-state">Verification status</label><select id="contact-state">'+contactStates.map(z=>'<option '+(z===t.status?'selected':'')+'>'+E(z)+'</option>').join('')+'</select></div></div><div class="field"><label for="contact-evidence">Source or verification note</label><textarea id="contact-evidence" placeholder="Record the permitted source and whether the identity and contact are confirmed.">'+E(t.note)+'</textarea></div><p class="small muted">Saved locally in this browser only. No API keys, personal contact harvesting, automated outreach or provider calls. Existing CSV exports do not include these fields.'+(t.updated?' Last recorded: '+E(t.updated.slice(0,10))+'.':'')+'</p><div class="row"><button class="primary">Save contact</button><button type="button" class="danger" id="contact-clear">Clear contact</button></div></form>';
 document.querySelector('#contact-cancel').onclick=()=>{el.innerHTML=''};
 document.querySelector('#contact-clear').onclick=()=>{if(!confirm('Remove saved contact details from this profile?'))return;const old=c.contact;delete c.contact;if(!save()){c.contact=old;return}render();toast('Contact details removed')};
 document.querySelector('#contact-form').onsubmit=e=>{
  e.preventDefault();const get=id=>document.querySelector('#contact-'+id).value.trim();const email=get('email'),phone=get('phone'),source=get('source'),status=get('state'),note=get('evidence');
  if(!(email||phone)){toast('Enter an authorized professional contact or choose Clear contact.');return}
  if(!contactSources.includes(source)){toast('Choose the contact source.');return}
  if(!contactStates.includes(status)){toast('Choose a verification status.');return}
  const old=c.contact;c.contact={email,phone,source,status,note,updated:new Date().toISOString()};if(!save()){if(old)c.contact=old;else delete c.contact;return}render();toast('Professional contact saved locally');
 };
 el.scrollIntoView({behavior:'smooth',block:'start'});
}

function talent(){let p=pool().filter(c=>(filter==='All'||c.status===filter)&&[c.name,c.role,c.location,c.note].join(' ').toLowerCase().includes(find.toLowerCase()));app.innerHTML=head('Talent pool','Capture professional profiles, attach permitted PDF copies, and manage your shortlist.')+'<div class="notice">Profile PDFs are stored only in this browser (up to 15 MB each). Attach only documents you are authorized to retain. Downloads are manual; CSV exports do not contain PDF files or private contact fields.</div><div class="toolbar row"><button class="primary" id="add">Capture profile</button><button id="export">Export shortlist CSV</button><button id="all">Export all CSV</button></div><div class="row toolbar"><input id="find" placeholder="Search captured profiles" value="'+E(find)+'" style="max-width:330px" aria-label="Search profiles"><select id="filter" style="max-width:220px" aria-label="Filter status">'+['All',...statuses].map(s=>'<option '+(s===filter?'selected':'')+'>'+s+'</option>').join('')+'</select></div><div id="capture"></div><div class="panel scroll">'+(p.length?'<table><thead><tr><th>Professional</th><th>Status</th><th>Source</th><th>Profile PDF</th><th>Contact intelligence</th><th>Actions</th></tr></thead><tbody>'+p.map(c=>'<tr><td><strong>'+E(c.name)+'</strong><br><span class="muted">'+E(c.role)+' · '+E(c.location)+'</span></td><td><select data-status="'+E(c.id)+'" aria-label="Status for '+E(c.name)+'">'+statuses.map(s=>'<option '+(s===c.status?'selected':'')+'>'+s+'</option>').join('')+'</select></td><td><a target="_blank" rel="noopener noreferrer" href="'+E(safeURL(c.url))+'">Profile</a><br><span class="small muted">'+E(c.origin)+'</span></td><td><div class="pdf-cell" data-pdf-id="'+E(c.id)+'"><span class="small muted">Loading PDF…</span></div></td><td>'+contactSummary(c)+'<div class="row"><button type="button" data-contact="'+E(c.id)+'">Contacts</button></div></td><td><div class="row"><button data-edit="'+c.id+'">Edit</button><button class="danger" data-remove="'+c.id+'">Remove</button></div></td></tr>').join('')+'</tbody></table>':'<div class="empty">No profiles match this view. Capture a public research lead or add a profile manually.</div>')+'</div>';document.querySelector('#add').onclick=()=>capture();document.querySelector('#export').onclick=()=>exportCSV(pool().filter(c=>c.status==='Shortlisted'),'shortlist');document.querySelector('#all').onclick=()=>exportCSV(pool(),'talent-pool');document.querySelector('#find').onchange=e=>{find=e.target.value;render()};document.querySelector('#filter').onchange=e=>{filter=e.target.value;render()};app.querySelectorAll('[data-status]').forEach(x=>x.onchange=()=>{state.candidates.find(c=>c.id===x.dataset.status).status=x.value;save();render()});app.querySelectorAll('[data-edit]').forEach(x=>x.onclick=()=>capture(state.candidates.find(c=>c.id===x.dataset.edit)));app.querySelectorAll('[data-contact]').forEach(x=>x.onclick=()=>{const c=state.candidates.find(q=>q.id===x.dataset.contact);if(c)contactPanel(c)});app.querySelectorAll('[data-pdf-id]').forEach(mountPDF);app.querySelectorAll('[data-remove]').forEach(x=>x.onclick=async()=>{if(!confirm('Remove this professional and any attached PDF from the workspace?'))return;x.disabled=true;const id=x.dataset.remove;try{if(globalThis.indexedDB)await deletePDF(id);state.candidates=state.candidates.filter(c=>c.id!==id);save();render();toast('Profile removed')}catch{toast('Could not remove the attached PDF. Try again.');x.disabled=false}})}
function capture(c={}){document.querySelector('#capture').innerHTML='<form id="cf" class="panel" style="margin-bottom:16px"><h2>'+(c.id?'Edit profile':'Capture professional profile')+'</h2><div class="grid"><div><label for="cn">Name</label><input required id="cn" value="'+E(c.name)+'"></div><div><label for="cr">Professional title</label><input id="cr" value="'+E(c.role)+'"></div><div><label for="cl">Location</label><input id="cl" value="'+E(c.location)+'"></div><div><label for="cu">Public profile / authorized source URL</label><input required id="cu" type="url" value="'+E(c.url)+'"></div></div><div class="field"><label for="ce">Evidence / professional notes</label><textarea id="ce" placeholder="Record permitted professional evidence, including group companies / subsidiaries handled, if confirmed.">'+E(c.note)+'</textarea></div><div class="row"><button class="primary">Save profile</button><button type="button" id="cancel">Cancel</button></div></form>';document.querySelector('#cancel').onclick=()=>document.querySelector('#capture').innerHTML='';document.querySelector('#cn').focus();document.querySelector('#cf').onsubmit=e=>{e.preventDefault();let get=id=>document.querySelector('#'+id).value.trim(),url=safeURL(get('cu'));if(!url){toast('Enter a valid HTTP(S) source link');return}if(pool().some(x=>x.id!==c.id&&norm(x.url)===norm(url))){toast('This profile already exists in this vacancy');return}let info={name:get('cn'),role:get('cr'),location:get('cl'),url,note:get('ce')};if(c.id)Object.assign(c,info);else state.candidates.push({...info,id:uid(),vacancy:v().id,status:'Captured',origin:'Manual capture',added:new Date().toISOString()});save();toast('Profile saved');render()}}
function csv(s){let t=String(s??'');if(/^[\s]*[=+\-@]/.test(t))t="'"+t;return '"'+t.replaceAll('"','""')+'"'}
function exportCSV(p,name){if(!p.length){toast('No profiles to export');return}let cols=['Vacancy','Name','Professional title','Location','Source URL','Status','Origin','Notes'];let rows=p.map(c=>[v().title,c.name,c.role,c.location,c.url,c.status,c.origin,c.note]);download('headhunt-'+name+'.csv','\ufeff'+[cols,...rows].map(r=>r.map(csv).join(',')).join('\r\n'),'text/csv;charset=utf-8');toast('CSV exported')}
function download(name,data,type){const u=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
render();
