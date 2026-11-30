import fs from 'node:fs';
import path from 'node:path';

const output = path.resolve(process.argv[2] || '.design-review-output');
const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root,p),'utf8');
const data = JSON.parse(read('data/site.json'));
const baths = JSON.parse(read('data/bathhouses.json'));
const dictionary = (locale) => {
  const source = read('lib/i18n/'+locale+'.ts');
  const start=source.indexOf('export const '+locale+': Dictionary =');
  if(start<0) throw Error('Canonical dictionary format changed');
  const object = source.slice(start).replace(/^export const \w+: Dictionary =\s*/, '').trim().replace(/;$/,'');
  return Function('"use strict";return ('+object+');')();
};
const esc = v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paragraphs = v=>(Array.isArray(v)?v:[v]).map(p=>'<p>'+esc(p)+'</p>').join('');
const pic=(file,alt,cls='',eager=false)=>'<img class="'+esc(cls)+'" src="../assets/images/photos/'+esc(file)+'.jpg" alt="'+esc(alt)+'" '+(eager?'fetchpriority="high"':'loading="lazy"')+' decoding="async">';
const logo=(en,white=false,cls='')=>'<span class="logo '+(en?'logo-full':'logo-mark')+' '+cls+'"><img src="../assets/images/logo/miuraya-logo-'+(white?'white':'dark')+'-'+(en?'full':'mark')+'.svg" alt="'+(en?esc(data.nameEnFull):esc(data.name))+'"></span>';
const arrow='<span aria-hidden="true" class="arrow">↗</span>';
const label=(en,ja,english)=>en?english:ja;
const btn=(href,t,extra='')=>'<a class="button '+extra+'" href="'+esc(href)+'">'+esc(t)+arrow+'</a>';
const frame=(id,body,cl='')=>'<section class="'+cl+'" id="'+id+'" aria-labelledby="'+id+'-heading">'+body+'</section>';
const head=(id,title,kicker)=>'<div class="heading"><span class="eyebrow" aria-hidden="true">'+kicker+'</span><h2 id="'+id+'-heading">'+esc(title)+'</h2></div>';
const photo=(file,alt,cls='',caption='')=>'<figure class="photo '+cls+'">'+pic(file,alt)+(caption?'<figcaption>'+esc(caption)+'</figcaption>':'')+'</figure>';
const gallery=(images,cls='')=>'<div class="gallery '+cls+'">'+images.join('')+'</div>';
function render(design, locale) {
  const en=locale==='en', d=dictionary(locale), A=design==='a';
  const page=locale==='ja'?'index.html':'en.html';
  const other=locale==='ja'?'en.html':'index.html';
  const nav=[['about',d.header.nav.about,'About'],['town',d.header.nav.town,'Town'],['rooms',d.header.nav.rooms,'Rooms'],['kansoshitsu',d.header.nav.kansoshitsu,'Bar'],['precautions',d.header.nav.precautions,'Before your stay'],['access',d.header.nav.access,'Access']];
  const links=nav.map(([id,text])=>'<a href="#'+id+'">'+esc(text)+'</a>').join('');
  const menu='<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-nav">'+esc(d.header.menuOpenLabel)+'</button><nav class="mobile-nav" id="mobile-nav" hidden>'+links+'<a href="#reservation">'+esc(d.header.nav.reservation)+'</a><a href="#contact">'+esc(d.header.contactLabel)+'</a><a href="'+other+'" data-lang>'+esc(d.header.langSwitchLabel)+'</a></nav>';
  const bar='<nav class="desktop-nav" aria-label="'+esc(d.header.navAriaLabel)+'">'+links+'</nav>';
  const langs='<a href="'+other+'" data-lang class="lang" hreflang="'+(en?'ja':'en')+'">'+esc(d.header.langSwitchLabel)+'</a>';
  const reserve='<a class="reserve" href="#reservation">'+esc(d.header.nav.reservation)+'<small aria-hidden="true">RESERVATION</small></a>';
  const topA='<header class="header"><a class="brand" href="'+page+'">'+logo(en)+'</a>'+bar+'<div class="nav-actions">'+langs+reserve+menu+'</div></header>';
  const topB='<header class="header"><a class="brand" href="'+page+'">'+logo(en,true)+'</a>'+bar+'<div class="nav-actions">'+langs+menu+'</div></header>';
  const mainPhoto=pic('exterior-street',d.hero.imageAlt,'exterior',true);
  // A: a visual essay based on the actual photos, not a fabricated map or copied illustration.
  const heroA='<section id="hero" class="hero" aria-labelledby="hero-heading">'+topA+
    '<div class="hero-title"><span class="hero-location">'+esc(d.facts.rows[0].value)+'</span><h1 id="hero-heading">'+esc(d.hero.tagline)+'</h1><div class="hero-english" aria-hidden="true">'+(en?'MIURAYA / ZAO ONSEN':'STAY. WALK. SOAK.')+'</div></div>'+
    '<div class="hero-art"><svg class="orbit" viewBox="0 0 1100 520" aria-hidden="true" preserveAspectRatio="none"><path d="M-50 440Q180 185 350 325T710 260T1160 130" stroke="#e55732" stroke-width="28" fill="none"/><path d="M-80 420Q175 160 355 295T710 230T1160 100" stroke="#214d82" stroke-width="10" fill="none"/><circle cx="125" cy="100" r="10" fill="#d5af42"/><circle cx="1020" cy="450" r="13" fill="#214d82"/><circle cx="810" cy="52" r="8" fill="#e55732"/></svg><div class="hero-main">'+mainPhoto+'</div><div class="hero-town">'+pic('town-window-view',d.townView.photoAlt,'',true)+'</div><div class="hero-detail">'+pic('staircase',d.architecture.photoAltStaircase,'',true)+'</div><span class="badge-mark" aria-hidden="true">ZAO<br>ONSEN</span><span class="hero-note">'+esc(d.hero.scrollLabel)+' ↓</span></div>'+
    '</section>';
  const heroB='<section id="hero" class="hero" aria-labelledby="hero-heading"><div class="hero-image">'+mainPhoto+'</div><div class="veil" aria-hidden="true"></div>'+topB+
    '<div class="hero-emblem">'+logo(en,true)+'</div><div class="hero-title"><h1 id="hero-heading">'+esc(d.hero.tagline)+'</h1><p>'+esc(d.facts.rows[0].value)+'</p></div><a class="scroll-note" href="#philosophy">'+esc(d.hero.scrollLabel)+'<span>⌄</span></a>'+reserve+'</section>';
  const facts=frame('facts',head('facts',d.facts.heading,'AT A GLANCE')+'<dl class="facts">'+d.facts.rows.map(r=>'<div><dt>'+esc(r.label)+'</dt><dd>'+esc(r.value)+'</dd></div>').join('')+'</dl>','facts-section');
  const philosophy=frame('philosophy','<div class="philosophy-composition"><div class="philosophy-heading"><span class="eyebrow">'+esc(d.philosophy.label)+'</span><h2 id="philosophy-heading">'+d.philosophy.headingLines.map(esc).join('<br>')+'</h2></div><div class="copy">'+paragraphs(d.philosophy.lead)+'</div></div>','philosophy-section');
  const about=frame('about','<div class="about-copy">'+head('about',d.about.heading,'ABOUT')+'<div class="copy">'+paragraphs(d.about.body)+'</div></div>','about-section');
  const archPics=[photo('staircase',d.architecture.photoAltStaircase,'first'),photo('corridor-painting',d.architecture.photoAltCorridor,'second')];
  const arch=frame('architecture',A?'<div class="editorial-copy">'+head('architecture',d.architecture.heading,'01 / BUILDING')+'<div class="copy">'+paragraphs(d.architecture.paragraphs)+'</div></div>'+gallery(archPics,'architecture-gallery'):gallery(archPics,'architecture-gallery')+'<div class="editorial-copy">'+head('architecture',d.architecture.heading,'Building & Time')+'<div class="copy">'+paragraphs(d.architecture.paragraphs)+'</div></div>','architecture-section feature');
  const town=frame('town',A?photo('town-window-view',d.townView.photoAlt,'town-image')+'<div class="editorial-copy">'+head('town',d.townView.heading,'02 / WALK')+'<div class="copy">'+paragraphs(d.townView.paragraphs)+'</div></div>':'<div class="editorial-copy">'+head('town',d.townView.heading,'Takayu Street')+'<div class="copy">'+paragraphs(d.townView.paragraphs)+'</div></div>'+photo('town-window-view',d.townView.photoAlt,'town-image'),'town-section feature');
  const bathCopy='<div class="editorial-copy">'+head('onsen',d.onsen.heading,A?'03 / SOAK':'Bathing')+'<div class="copy"><p class="warning">'+esc(d.onsen.emphasis)+'</p><p class="voucher">'+esc(d.onsen.voucher)+'</p>'+paragraphs(d.onsen.intro)+'<ul class="bath-list">'+baths.map(b=>'<li>'+esc(en?b.nameEn:b.name)+(b.adjacentToMiuraya?' <span>'+esc(d.onsen.adjacentNote)+'</span>':'')+'</li>').join('')+'</ul></div></div>';
  const bathGallery='<div class="bath-media">'+gallery([photo('bath-outdoor',d.onsen.photoAltOutdoor,'first'),photo('bath-indoor',d.onsen.photoAltIndoor,'second')],'bath-gallery')+'<p class="caption">'+esc(d.onsen.caption)+'</p></div>';
  const bath=frame('onsen',bathCopy+bathGallery+'<p class="caption caution">'+esc(d.onsen.caution)+'</p>','onsen-section feature');
  const roomHead='<div class="editorial-copy">'+head('rooms',d.rooms.heading,A?'04 / STAY':'Rooms')+'<div class="copy">'+paragraphs(d.rooms.lead)+'</div></div>';
  const specs='<div class="room-specs">'+d.rooms.roomTypes.map(r=>'<article class="room-spec" id="'+esc(r.id)+'"><h3>'+esc(r.title)+'</h3><dl><div><dt>'+esc(r.roomCountLabel)+'</dt><dd>'+esc(r.roomCountValue)+'</dd></div><div><dt>'+esc(r.capacityLabel)+'</dt><dd>'+esc(r.capacityValue)+'</dd></div></dl></article>').join('')+'</div>';
  const roomPhotos=gallery(['room-a','room-twin','room-c'].map((n,i)=>photo(n,d.rooms.photoAlt,'room-'+i)),'room-gallery')+'<p class="caption">'+esc(d.rooms.galleryCaption)+'</p>';
  const rooms=frame('rooms',A?roomHead+roomPhotos+specs:roomHead+specs+roomPhotos,'rooms-section');
  const commonHead='<div class="editorial-copy">'+head('common-space',d.commonSpace.heading,A?'05 / FACILITIES':'Shared spaces')+'<div class="copy">'+paragraphs(d.commonSpace.paragraphs)+'</div></div>';
  const commonMedia='<div class="common-media">'+photo('lounge-02',d.commonSpace.photoAlt,'common-main',d.commonSpace.caption)+gallery([photo('shared-shower',d.commonSpace.showerAlt,'',d.commonSpace.showerLabel),photo('shared-toilet',d.commonSpace.toiletAlt,'',d.commonSpace.toiletLabel)],'facility-gallery')+'</div>';
  const common=frame('common-space',A?commonHead+commonMedia:commonMedia+commonHead,'common-section feature');
  const barHead='<div class="editorial-copy">'+head('kansoshitsu',d.bar.heading,A?'06 / BAR':'Kansoshitsu')+'<div class="copy">'+paragraphs(d.bar.body)+'<p class="season">'+esc(d.bar.seasonNote)+'</p></div></div>';
  const barMedia=gallery([photo('bar-counter',d.bar.photoAltCounter,'first'),photo('bar-cocktail-making',d.bar.photoAltCocktail,'second')],'bar-gallery');
  const kansoshitsu=frame('kansoshitsu',A?barMedia+barHead:barHead+barMedia,'bar-section feature');
  const amenities=frame('amenities',head('amenities',d.amenities.heading,'Amenities')+'<div class="copy">'+paragraphs(d.amenities.lead)+'</div>','plain-section');
  const stay=frame('stay-style',head('stay-style',d.stayStyle.heading,'How to stay')+'<div class="copy">'+paragraphs(d.stayStyle.lead)+'</div><ol class="stay-steps">'+d.stayStyle.steps.map(s=>'<li id="'+esc(s.id)+'"><span class="step-number" aria-hidden="true">'+esc(s.number)+'</span><h3>'+esc(s.heading)+'</h3>'+paragraphs(s.body)+'</li>').join('')+'</ol>','stay-section');
  const precautions=frame('precautions',head('precautions',d.precautions.heading,'Before your stay')+'<ol class="precaution-list">'+d.precautions.items.map((x,i)=>'<li id="'+esc(x.id)+'"><span aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span><h3>'+esc(x.heading)+'</h3>'+paragraphs(x.body)+'</li>').join('')+'</ol>','precautions-section');
  const address='<address>'+esc(en?data.nameEn:data.name)+'<br>〒'+esc(data.postalCode)+'<br>'+esc(en?data.addressLineEn:data.prefecture+data.addressLine)+(en?'<br>'+esc(data.prefectureEn)+', Japan':'')+'</address>';
  const access=frame('access',head('access',d.access.heading,'Access')+'<div class="copy"><p>'+esc(d.access.areaLabel)+'</p>'+address+'<p>'+esc(d.access.adjacencyNote)+'</p></div>','access-section plain-section');
  const reservation=frame('reservation',head('reservation',d.reservation.heading,'Reservation')+'<div class="copy">'+paragraphs(d.reservation.lead)+'</div><div class="booking-links">'+btn('https://www.jalan.net/yad302145/',d.reservation.jalanLabel)+btn('https://www.booking.com/hotel/jp/japanese-hostel-miuraya.ja.html',d.reservation.bookingLabel)+'</div>','reservation-section');
  const mail='mailto:'+data.contactEmail+'?subject='+encodeURIComponent(d.contact.mailSubject)+'&body='+encodeURIComponent(d.contact.mailBodyLines.join('\n'));
  const contact=frame('contact',head('contact',d.contact.heading,'Contact')+'<div class="copy">'+paragraphs(d.contact.lead)+'</div><div class="contact-actions">'+btn(mail,d.contact.mailButtonLabel)+'<p>'+esc(data.contactEmail)+'</p><button class="copy-email" data-email="'+esc(data.contactEmail)+'" data-copied="'+esc(d.contact.copiedLabel)+'">'+esc(d.contact.copyButtonLabel)+'</button><p class="copy-status" role="status"></p></div>','contact-section');
  const footer='<footer><div class="footer-brand">'+logo(en,!A)+'<p>'+esc(d.hero.tagline)+'</p></div><div class="footer-address">'+address+'<p>'+esc(d.footer.operatorLabel)+esc(en?data.operatorEn:data.operator)+'</p><a href="mailto:'+esc(data.contactEmail)+'">'+esc(data.contactEmail)+'</a></div><div class="footer-links"><a href="#contact">'+esc(d.header.contactLabel)+'</a><a href="#reservation">'+esc(d.header.nav.reservation)+'</a><a href="#hero">'+esc(d.footer.topLinkLabel)+' ↑</a></div></footer>';
  const parts=A?[heroA,philosophy,about,town,arch,rooms,bath,common,kansoshitsu,amenities,facts,stay,precautions,access,reservation,contact]:[heroB,philosophy,about,arch,town,rooms,common,bath,kansoshitsu,amenities,facts,stay,precautions,access,reservation,contact];
  const body='<a class="skip" href="#content">'+esc(d.skipLinkLabel)+'</a><main id="content">'+parts.join('\n')+'</main>'+footer;
  return '<!doctype html><html lang="'+locale+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(d.meta.title)+'</title><meta name="description" content="'+esc(d.meta.description)+'"><link rel="stylesheet" href="../assets/common.css"><link rel="stylesheet" href="../assets/'+design+'.css"><script defer src="../assets/interactions.js"></script></head><body>'+body+'</body></html>';
}
fs.mkdirSync(output,{recursive:true});
const assets=path.join(output,'assets');fs.mkdirSync(assets,{recursive:true});
fs.cpSync(path.join(root,'public','images'),path.join(assets,'images'),{recursive:true});
for (const name of ['common.css','a.css','b.css','interactions.js']) fs.copyFileSync(path.join(root,'design-review',name),path.join(assets,name));
for (const name of fs.readdirSync(path.join(root,'app','fonts'))) if(name.endsWith('.woff2')||name.endsWith('.txt')) fs.copyFileSync(path.join(root,'app','fonts',name),path.join(assets,name));
for (const design of ['a','b']) {
  fs.mkdirSync(path.join(output,design),{recursive:true});
  for (const locale of ['ja','en']) fs.writeFileSync(path.join(output,design,locale==='ja'?'index.html':'en.html'),render(design,locale));
}
fs.writeFileSync(path.join(output,'index.html'),'<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex,nofollow"><title>MIURAYA design review</title><style>body{font:16px system-ui;margin:6vw;max-width:900px}h1{font-weight:500}a{display:block;border-top:1px solid #ccc;padding:20px;color:#111}small{color:#666}</style><h1>三浦屋 | Design review</h1><a href="a/index.html">A — 街と人 / 日本語</a><a href="a/en.html">A — English</a><a href="b/index.html">B — 建築と時間 / 日本語</a><a href="b/en.html">B — English</a><small>比較用。公開サイトではありません。</small></html>');
for (const design of ['a','b']) for (const locale of ['ja','en']) {
  const f=path.join(output,design,locale==='ja'?'index.html':'en.html'), html=fs.readFileSync(f,'utf8');
  if((html.match(/<section\b/g)||[]).length!==16) throw Error('16 section parity failed '+f);
  for(const m of html.matchAll(/src="(\.\.\/assets\/[^"]+)"/g)) if(!fs.existsSync(path.resolve(path.dirname(f),m[1]))) throw Error('Missing asset: '+m[1]);
  for(const id of ['hero','facts','philosophy','about','architecture','town','onsen','rooms','common-space','kansoshitsu','amenities','stay-style','precautions','access','reservation','contact']) if(!html.includes('id="'+id+'"')) throw Error('Missing section '+id);
  if(!html.includes('https://www.jalan.net/yad302145/')||!html.includes('https://www.booking.com/hotel/jp/japanese-hostel-miuraya.ja.html')) throw Error('Booking URL mismatch');
  console.log('PASS',design,locale,'16 sections and local image paths');
}
console.log('Offline previews:',output);
