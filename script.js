const PHONE="919440187515";
const $=id=>document.getElementById(id);

/* ======= EDIT HERE: spaces, services, occasions, gallery ======= */
const spaces={
  hall:{tab:"Grand Hall",tag:"Main Event Hall",title:"The Grand Convention Hall",img:"images/hall-seating.jpg",
    desc:"A bright air-conditioned hall with designer ceilings, crystal chandeliers, a decorated stage and comfortable seating for weddings and receptions.",
    features:["Crystal chandeliers & designer ceiling lighting","Decorated stage ready for mandapam setups","Red-carpet aisle with VIP sofa seating","Air-conditioned for guest comfort"]},
  dining:{tab:"Dining Hall",tag:"Indoor Dining",title:"Spacious Dining Hall",img:"images/dining-hall.jpg",
    desc:"A large, clean indoor dining hall with long dining tables and plenty of room for guests to be served comfortably.",
    features:["Long dining tables with chairs","Wide central aisle for easy movement","Well-lit, air-conditioned space","Catering service available"]},
  outdoor:{tab:"Open-Air Dining",tag:"Evening Lawn & Buffet",title:"Open-Air Dining & Buffet Lawn",img:"images/buffet-night.jpg",
    desc:"A festive open-air dining area with decorated buffet counters, fairy lights and green carpet lawn for evening functions.",
    features:["Decorated buffet counters","Fairy-light canopy for evenings","Spacious green lawn setup","Great for large gatherings"]},
  entrance:{tab:"Entrance",tag:"Welcome Experience",title:"Grand Entrance & Welcome Tunnel",img:"images/flower-tunnel.jpg",
    desc:"Guests are welcomed through floral gates and glowing light tunnels leading to the venue, decorated to match your event theme.",
    features:["Floral entrance gate with statues","Light & flower tunnel walkway","Lit-up facade for night events","Customisable decoration themes"]}
};
const services=[
  ["Catering","Delicious catering for weddings, parties and corporate events."],
  ["Decorations","Customisable stage, mandapam and entrance decorations."],
  ["Event Lighting","Chandeliers, facade lighting and festive light canopies."],
  ["MC & DJ","Professional MC and DJ to keep your celebration lively."],
  ["Dance Floors","Dance floor setups for sangeet and receptions."],
  ["Event Planning","Event management, planning and consulting from start to finish."],
  ["Business Conferences","Corporate events and conferences in a professional setting."],
  ["Online Booking","Book your function room online or by phone."],
  ["Flexible Packages","Packages designed around your needs and budget."]
];
const occasions=[
  ["Weddings","Traditional mandapams and full wedding functions.","images/mandapam-temple.jpg"],
  ["Birthdays & Parties","Festive lighting, dining and DJ for every party.","images/outdoor-dining.jpg"],
  ["Corporate Events","Conferences and business events in a polished hall.","images/hall-seating.jpg"],
  ["School Functions","Formal school events in a child-friendly setting.","images/hall-red-carpet.jpg"]
];
const gallery=[
  ["mandapam","Wedding Stage","stage-tirumala"],["mandapam","Blue Curtain Stage","stage-blue"],["mandapam","Temple-Style Mandapam","mandapam-temple"],
  ["hall","Chandelier Ceiling","chandelier"],["hall","Hall with Red Carpet","hall-red-carpet"],["hall","Stage & Seating","hall-seating"],["hall","Designer Ceiling","ceiling-stage"],
  ["dining","Indoor Dining Hall","dining-hall"],["dining","Buffet Counters at Night","buffet-night"],["dining","Open-Air Dining","outdoor-dining"],
  ["entrance","Entrance at Night","entrance-night"],["entrance","Lit-up Facade","facade-sign"],["entrance","Flower Tunnel","flower-tunnel"],["entrance","Floral Entrance Gate","entrance-gate"]
];
const filters=[["all","All"],["mandapam","Stages"],["hall","Halls"],["dining","Dining"],["entrance","Entrance & Lights"]];
/* ================================================================ */

// Nav
window.addEventListener('scroll',()=>$('nav-container').classList.toggle('glass-dark',scrollY>40));
$('mobile-menu-btn').onclick=()=>$('mobile-menu').classList.toggle('hidden');
document.querySelectorAll('.mobile-link').forEach(l=>l.onclick=()=>$('mobile-menu').classList.add('hidden'));

// Spaces
let currentSpace=spaces.hall.title;
const onCls="btn-gold font-semibold",offCls="glass-dark text-ivory/85 hover:text-gold font-medium";
function showSpace(k){
  const s=spaces[k];currentSpace=s.title;
  $('space-img').src=s.img;$('space-img').alt=s.title;$('space-tag').textContent=s.tag;$('space-title').textContent=s.title;$('space-desc').textContent=s.desc;
  $('space-features').innerHTML=s.features.map(f=>`<li class="flex items-center gap-3"><span class="w-5 h-5 rounded-full bg-gold/20 text-gold flex items-center justify-center text-xs">&#10003;</span><span>${f}</span></li>`).join('');
  document.querySelectorAll('.space-tab').forEach(b=>{b.className="space-tab text-xs sm:text-sm uppercase tracking-[0.14em] px-5 sm:px-7 py-3.5 rounded-xl "+(b.dataset.k===k?onCls:offCls)});
}
$('space-tabs').innerHTML=Object.entries(spaces).map(([k,s])=>`<button data-k="${k}" class="space-tab" onclick="showSpace('${k}')">${s.tab}</button>`).join('');
showSpace('hall');
function prefillSpace(){$('event-notes').value=`Interested in: ${currentSpace}. Please share availability and package details.`}

// Services & occasions
$('services-grid').innerHTML=services.map(([t,d])=>`<div class="glass-dark rounded-3xl p-7 border border-gold/20 hover:border-gold/55 transition-all reveal"><div class="w-10 h-10 rounded-xl bg-gold/15 border border-gold/35 flex items-center justify-center text-gold mb-5">&#10022;</div><h3 class="font-cinzel text-xl font-bold mb-2">${t}</h3><p class="text-sm text-ivory/70 leading-relaxed">${d}</p></div>`).join('');
$('occasions').innerHTML=occasions.map(([t,d,i])=>`<div class="group relative rounded-3xl overflow-hidden h-80 border border-gold/25 reveal"><img src="${i}" alt="${t}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/><div class="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent"></div><div class="absolute bottom-6 left-6 right-6"><h3 class="font-cinzel text-xl font-bold">${t}</h3><p class="text-xs text-ivory/75 mt-1.5">${d}</p></div></div>`).join('');

// Gallery
function setFilter(f){
  document.querySelectorAll('.g-filter').forEach(b=>b.className="g-filter text-xs uppercase tracking-[0.16em] px-5 py-2.5 rounded-full "+(b.dataset.f===f?"bg-obsidian text-gold font-semibold":"bg-ivory-warm text-obsidian/80 border border-gold/40"));
  document.querySelectorAll('.g-item').forEach(i=>i.classList.toggle('hidden',f!=='all'&&i.dataset.c!==f));
}
$('gallery-filters').innerHTML=filters.map(([k,l])=>`<button class="g-filter" data-f="${k}" onclick="setFilter('${k}')">${l}</button>`).join('');
$('gallery-grid').innerHTML=gallery.map(([c,t,f])=>`<div data-c="${c}" onclick="openLightbox('images/${f}.jpg','${t}')" class="g-item group relative rounded-2xl overflow-hidden h-80 cursor-pointer shadow-lg border border-gold/30"><img src="images/${f}.jpg" alt="${t}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/><div class="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-obsidian/90 to-transparent text-ivory"><h4 class="font-cinzel font-bold text-sm">${t}</h4></div></div>`).join('');
setFilter('all');
function openLightbox(src,t){$('lightbox-img').src=src;$('lightbox-img').alt=t;$('lightbox').classList.remove('hidden')}

// Enquiry -> WhatsApp
$('inquiry-form').addEventListener('submit',e=>{
  e.preventDefault();
  const m=`Namaste Venkatesh Convention (Addanki),\nI would like to check availability & packages:\n• Name: ${$('guest-name').value.trim()}\n• Phone: ${$('guest-phone').value.trim()}\n• Event: ${$('event-type').value}\n• Date: ${$('event-date').value}\n• Guests: ${$('guest-count').value}\n• Notes: ${$('event-notes').value.trim()||'-'}`;
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(m)}`,'_blank');
});

// Scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('active')),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Hero slideshow (change photos / timing here)
const heroImages=["hall-seating","stage-blue","entrance-night","chandelier","facade-sign"];
const HERO_DELAY=5000; // milliseconds
(function(){
  const box=$('hero-slides'),dots=document.createElement('div');
  dots.className='absolute bottom-6 left-0 right-0 z-10 flex justify-center gap-2';
  $('home').appendChild(dots);
  let cur=0,timer;
  heroImages.forEach((f,i)=>{
    const im=document.createElement('img');im.src=`images/${f}.jpg`;im.alt='Venkatesh Convention';im.className='hero-slide';box.appendChild(im);
    const d=document.createElement('button');d.className='hero-dot';d.setAttribute('aria-label','Photo '+(i+1));d.onclick=()=>{go(i);start()};dots.appendChild(d);
  });
  function go(n){
    cur=(n+heroImages.length)%heroImages.length;
    box.querySelectorAll('.hero-slide').forEach((el,i)=>{el.classList.remove('active');if(i===cur){void el.offsetWidth;el.classList.add('active')}});
    dots.querySelectorAll('.hero-dot').forEach((el,i)=>el.classList.toggle('active',i===cur));
  }
  function start(){clearInterval(timer);timer=setInterval(()=>go(cur+1),HERO_DELAY)}
  go(0);start();
})();
