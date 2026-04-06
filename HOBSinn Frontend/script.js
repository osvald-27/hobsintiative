// ── TRANSLATIONS ──────────────────────────────────
const i18n = {
  en: {
    nav_home:'Home', nav_admin:'Admin', nav_pickup:'Pickup Agent', nav_client:'Client',
    hero_badge:'Live Waste Management System',
    hero_h1a:'Smart Waste.', hero_h1b:'Cleaner Cities.', hero_h1c:'Healthier Lives.',
    hero_sub:'HOBS connects communities, pickup agents, and administrators for seamless, data-driven waste collection across Cameroon.',
    portal_title:'Select Your Portal', portal_sub:'Each role has a tailored experience built for your needs.',
    card_admin_title:'Administrator', card_admin_desc:'Manage zones, monitor pickups, oversee agents, view analytics, and publish campaigns.', card_admin_btn:'Login as Admin',
    card_pickup_title:'Pickup Agent', card_pickup_desc:'View your assigned routes, mark collections complete, and report zone issues in real time.', card_pickup_btn:'Login as Agent',
    card_client_title:'Client / Resident', card_client_desc:'Schedule waste pickups, choose waste types, track your collection history and join campaigns.', card_client_btn:'Login as Client',
    popup_title:'Welcome to HOBS Platform', popup_sub:'Your intelligent waste management & environmental health hub.',
    popup_body1:'We have launched our <strong>2025 Clean City Campaign</strong>! Join thousands of residents reducing waste and improving community health. Explore the Campaigns tab to get involved.',
    popup_body2:'⚠️ Scheduled pickups for <strong>Molyko & Bonduma</strong> zones are moved to Wednesday this week due to road maintenance.',
    popup_cta:'Get Started', popup_dismiss:'Dismiss',
    login_title:'Login', login_email:'Email Address', login_pass:'Password', login_zone:'Your Zone / Neighbourhood', login_btn:'Sign In →',
    sched_title:'📅 Request a Pickup', sched_sub:'Choose your waste type and preferred slot. Our team will confirm within 2 hours.',
    sched_address:'Your Address', sched_address_ph:'e.g. 12 Molyko Road, Buea',
    sched_waste:'Select Waste Type(s)', sched_bags:'Number of Waste Bags', sched_bags_hint:'Standard 30L bags',
    sched_slot:'Preferred Pickup Slot', sched_notes:'Additional Notes', sched_notes_ph:'e.g. Gate code, large volume, etc.',
    sched_confirm:'Confirm Request →', sched_clear:'Clear',
    waste_general:'General', waste_organic:'Organic', waste_recycle:'Recyclable', waste_hazard:'Hazardous', waste_bulky:'Bulky Items', waste_ewaste:'E-Waste',
    price_per_bag:'Price per bag', price_bags:'Bags', price_total:'Total',
    day_mon:'Mon', day_tue:'Tue', day_wed:'Wed', day_thu:'Thu', day_fri:'Fri', day_sat:'Sat',
    confirm_title:'✅ Pickup Requested!', confirm_body:'Your request has been submitted. You\'ll receive a confirmation once an agent is assigned. Estimated arrival: <strong>Tuesday, 07:00–10:00 AM</strong>.',
    hist_title:'My Collection History',
    th_date:'Date', th_zone:'Zone', th_collections:'Collections', th_weight:'Weight (kg)', th_status:'Status',
    th_agent:'Agent', th_time:'Time', th_name:'Name', th_vehicle:'Vehicle', th_pickups_month:'Pickups (Month)',
    th_waste_type:'Waste Type', th_last_pickup:'Last Pickup', th_campaign:'Campaign', th_type:'Type', th_reach:'Reach', th_progress:'Progress',
    route_zone:'Assigned Zone', route_sector:'Sector B — 3 streets', route_stops:'Stops Today', route_done:'8 completed',
    route_start:'Start Time', route_schedule:'On schedule', route_vehicle:'Vehicle', route_capacity:'Capacity: 60%',
    route_map_title:'Route Map', route_checklist:'Pickup Checklist',
    status_complete:'Complete', status_partial:'Partial', status_completed:'Completed', status_inprogress:'In Progress',
    status_delayed:'Delayed', status_notstarted:'Not Started', status_active:'Active', status_leave:'On Leave',
    status_pending:'Pending', status_flagged:'Flagged', status_ongoing:'Ongoing', status_starting:'Starting',
    admin_activity:'Recent Pickup Activity', live_badge:'Live',
    notif1_title:'Pickup Confirmed', notif1_body:'Your Tuesday 07:00–10:00 AM pickup has been confirmed. Agent: Marcel T.',
    notif2_title:'Schedule Change', notif2_body:'Your Wednesday pickup has been moved to Thursday due to public works in Molyko.',
    notif3_title:'Campaign Invitation', notif3_body:"You've been invited to join the Plastic Free April campaign. Tap Campaigns to sign up.",
    notif4_title:'Health Screening Event', notif4_body:'Free health screening at Molyko Community Centre on April 12 — sponsored by HOBS.',
    time_2h:'2h ago', time_yesterday:'Yesterday', time_2d:'2 days ago', time_3d:'3 days ago',
    footer_sub:'Buea, Cameroon · © 2025 HOBS · Built for cleaner, healthier communities',
  },
  fr: {
    nav_home:'Accueil', nav_admin:'Admin', nav_pickup:'Agent de collecte', nav_client:'Client',
    hero_badge:'Système de gestion des déchets en direct',
    hero_h1a:'Déchets intelligents.', hero_h1b:'Villes plus propres.', hero_h1c:'Vies plus saines.',
    hero_sub:'HOBS relie les communautés, les agents de collecte et les administrateurs pour une collecte des déchets fluide et basée sur les données à travers le Cameroun.',
    portal_title:'Sélectionnez votre portail', portal_sub:"Chaque rôle dispose d'une interface adaptée à vos besoins.",
    card_admin_title:'Administrateur', card_admin_desc:'Gérez les zones, surveillez les collectes, supervisez les agents, consultez les analyses et publiez des campagnes.', card_admin_btn:'Connexion Admin',
    card_pickup_title:'Agent de collecte', card_pickup_desc:'Consultez vos itinéraires, marquez les collectes comme terminées et signalez les problèmes de zone en temps réel.', card_pickup_btn:'Connexion Agent',
    card_client_title:'Client / Résident', card_client_desc:'Planifiez des collectes, choisissez les types de déchets, suivez votre historique et rejoignez des campagnes.', card_client_btn:'Connexion Client',
    popup_title:'Bienvenue sur HOBS Platform', popup_sub:'Votre hub intelligent de gestion des déchets et de santé environnementale.',
    popup_body1:'Nous avons lancé notre <strong>Campagne Ville Propre 2025</strong> ! Rejoignez des milliers de résidents qui réduisent les déchets et améliorent la santé communautaire.',
    popup_body2:'⚠️ Les collectes prévues pour les zones <strong>Molyko & Bonduma</strong> sont déplacées à mercredi cette semaine en raison de travaux routiers.',
    popup_cta:'Commencer', popup_dismiss:'Ignorer',
    login_title:'Connexion', login_email:'Adresse e-mail', login_pass:'Mot de passe', login_zone:'Votre quartier', login_btn:'Se connecter →',
    sched_title:'📅 Demander une collecte', sched_sub:'Choisissez le type de déchets et le créneau souhaité. Notre équipe confirmera dans les 2 heures.',
    sched_address:'Votre adresse', sched_address_ph:'ex. 12 Route de Molyko, Buea',
    sched_waste:'Sélectionnez le(s) type(s) de déchets', sched_bags:'Nombre de sacs poubelle', sched_bags_hint:'Sacs standard de 30L',
    sched_slot:'Créneau de collecte préféré', sched_notes:'Notes supplémentaires', sched_notes_ph:'ex. Code de portail, grand volume, etc.',
    sched_confirm:'Confirmer la demande →', sched_clear:'Effacer',
    waste_general:'Général', waste_organic:'Organique', waste_recycle:'Recyclable', waste_hazard:'Dangereux', waste_bulky:'Encombrants', waste_ewaste:'Déchets électroniques',
    price_per_bag:'Prix par sac', price_bags:'Sacs', price_total:'Total',
    day_mon:'Lun', day_tue:'Mar', day_wed:'Mer', day_thu:'Jeu', day_fri:'Ven', day_sat:'Sam',
    confirm_title:'✅ Collecte demandée !', confirm_body:'Votre demande a été soumise. Vous recevrez une confirmation une fois un agent assigné. Arrivée estimée : <strong>Mardi, 07h00–10h00</strong>.',
    hist_title:'Mon historique de collecte',
    th_date:'Date', th_zone:'Zone', th_collections:'Collectes', th_weight:'Poids (kg)', th_status:'Statut',
    th_agent:'Agent', th_time:'Heure', th_name:'Nom', th_vehicle:'Véhicule', th_pickups_month:'Collectes (Mois)',
    th_waste_type:'Type de déchets', th_last_pickup:'Dernière collecte', th_campaign:'Campagne', th_type:'Type', th_reach:'Portée', th_progress:'Progression',
    route_zone:'Zone assignée', route_sector:'Secteur B — 3 rues', route_stops:"Arrêts aujourd'hui", route_done:'8 terminés',
    route_start:'Heure de départ', route_schedule:'Dans les temps', route_vehicle:'Véhicule', route_capacity:'Capacité : 60%',
    route_map_title:"Carte de l'itinéraire", route_checklist:'Liste de collecte',
    status_complete:'Terminé', status_partial:'Partiel', status_completed:'Terminé', status_inprogress:'En cours',
    status_delayed:'Retardé', status_notstarted:'Pas commencé', status_active:'Actif', status_leave:'En congé',
    status_pending:'En attente', status_flagged:'Signalé', status_ongoing:'En cours', status_starting:'Démarrage',
    admin_activity:'Activité de collecte récente', live_badge:'En direct',
    notif1_title:'Collecte confirmée', notif1_body:'Votre collecte de mardi 07h00–10h00 a été confirmée. Agent : Marcel T.',
    notif2_title:'Changement de planning', notif2_body:'Votre collecte de mercredi a été déplacée à jeudi en raison de travaux à Molyko.',
    notif3_title:'Invitation à une campagne', notif3_body:'Vous avez été invité à rejoindre la campagne Avril Sans Plastique. Appuyez sur Campagnes pour vous inscrire.',
    notif4_title:'Événement de santé', notif4_body:'Dépistage de santé gratuit au Centre Communautaire de Molyko le 12 avril — sponsorisé par HOBS.',
    time_2h:'Il y a 2h', time_yesterday:'Hier', time_2d:'Il y a 2 jours', time_3d:'Il y a 3 jours',
    footer_sub:'Buea, Cameroun · © 2025 HOBS · Pour des communautés plus propres et plus saines',
  },
  pid: {
    nav_home:'Home', nav_admin:'Admin', nav_pickup:'Pickup Man', nav_client:'Client',
    hero_badge:'Waste System Dey Run Live',
    hero_h1a:'Waste wey dey smart.', hero_h1b:'City go clean.', hero_h1c:'People go healthy.',
    hero_sub:'HOBS dey connect community, pickup agents, and admin make waste collection dey smooth for every city for Cameroon.',
    portal_title:'Choose Your Portal', portal_sub:'Each person get im own place for dis platform.',
    card_admin_title:'Administrator', card_admin_desc:'Manage zones, check pickups, watch agents, see analytics and post campaigns.', card_admin_btn:'Enter as Admin',
    card_pickup_title:'Pickup Agent', card_pickup_desc:'See your route, mark wetin you don collect, and report problem for zone quick quick.', card_pickup_btn:'Enter as Agent',
    card_client_title:'Client / Resident', card_client_desc:'Book pickup, choose wetin you wan throw, check your history and join campaign.', card_client_btn:'Enter as Client',
    popup_title:'Welcome for HOBS Platform', popup_sub:'Your smart waste and community health system.',
    popup_body1:'We don launch <strong>2025 Clean City Campaign</strong>! Join thousands of people wey dey reduce waste and make community better. Check Campaigns tab to join.',
    popup_body2:'⚠️ Pickup for <strong>Molyko & Bonduma</strong> zones don shift to Wednesday dis week because road work dey.',
    popup_cta:'Make We Start', popup_dismiss:'No Bother',
    login_title:'Enter System', login_email:'Your Email', login_pass:'Password', login_zone:'Your Quarter', login_btn:'Enter →',
    sched_title:'📅 Book Pickup', sched_sub:'Choose wetin you wan throw and which time you want. Our team go confirm within 2 hours.',
    sched_address:'Your Address', sched_address_ph:'e.g. 12 Molyko Road, Buea',
    sched_waste:'Choose Waste Type(s)', sched_bags:'How Many Waste Bags?', sched_bags_hint:'Normal 30L bags',
    sched_slot:'Which Time You Want?', sched_notes:'Extra Note', sched_notes_ph:'e.g. Gate code, plenty bags, etc.',
    sched_confirm:'Confirm Booking →', sched_clear:'Clear',
    waste_general:'Normal Waste', waste_organic:'Food Waste', waste_recycle:'Recyclable', waste_hazard:'Dangerous', waste_bulky:'Big Tings', waste_ewaste:'Electronics',
    price_per_bag:'Price per bag', price_bags:'Bags', price_total:'Total',
    day_mon:'Mon', day_tue:'Tue', day_wed:'Wed', day_thu:'Thu', day_fri:'Fri', day_sat:'Sat',
    confirm_title:'✅ Pickup Don Book!', confirm_body:'Your request don go. We go send confirmation when agent don assign. Agent go reach: <strong>Tuesday, 07:00–10:00 AM</strong>.',
    hist_title:'My Collection History',
    th_date:'Date', th_zone:'Zone', th_collections:'Collections', th_weight:'Weight (kg)', th_status:'Status',
    th_agent:'Agent', th_time:'Time', th_name:'Name', th_vehicle:'Vehicle', th_pickups_month:'Pickups (Month)',
    th_waste_type:'Waste Type', th_last_pickup:'Last Pickup', th_campaign:'Campaign', th_type:'Type', th_reach:'Reach', th_progress:'Progress',
    route_zone:'Your Zone', route_sector:'Sector B — 3 streets', route_stops:'Stops Today', route_done:'8 finish',
    route_start:'Start Time', route_schedule:'On time', route_vehicle:'Vehicle', route_capacity:'Capacity: 60%',
    route_map_title:'Route Map', route_checklist:'Pickup List',
    status_complete:'Done', status_partial:'Half Done', status_completed:'Done', status_inprogress:'Dey Go',
    status_delayed:'Late', status_notstarted:'Never Start', status_active:'Active', status_leave:'On Leave',
    status_pending:'Waiting', status_flagged:'Problem', status_ongoing:'Dey Go', status_starting:'Starting',
    admin_activity:'Recent Pickup Activity', live_badge:'Live',
    notif1_title:'Pickup Confirmed', notif1_body:'Your Tuesday 07:00–10:00 pickup don confirm. Agent: Marcel T.',
    notif2_title:'Time Don Change', notif2_body:'Your Wednesday pickup don shift to Thursday because road work dey for Molyko.',
    notif3_title:'Campaign Invitation', notif3_body:'Dem don invite you for Plastic Free April campaign. Press Campaigns to join.',
    notif4_title:'Health Check Event', notif4_body:'Free health check for Molyko Community Centre, April 12 — HOBS dey sponsor am.',
    time_2h:'2 hours ago', time_yesterday:'Yesterday', time_2d:'2 days ago', time_3d:'3 days ago',
    footer_sub:'Buea, Cameroon · © 2025 HOBS · For cleaner, healthier community',
  }
};

let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => {
    const txt = b.textContent.trim().toLowerCase();
    b.classList.toggle('active', txt === lang);
  });
  applyTranslations();
}

function t(key) {
  return (i18n[currentLang] && i18n[currentLang][key] !== undefined) ? i18n[currentLang][key] : (i18n['en'][key] || key);
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val !== undefined) el.innerHTML = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (val) el.placeholder = val;
  });
  if (currentRole) {
    const titles = {
      admin:  { en:'Admin Login',        fr:'Connexion Admin',  pid:'Enter Admin' },
      pickup: { en:'Pickup Agent Login', fr:'Connexion Agent',  pid:'Enter Agent' },
      client: { en:'Client Login',       fr:'Connexion Client', pid:'Enter Client' }
    };
    const titleEl = document.getElementById('modal-title');
    if (titleEl && titles[currentRole]) titleEl.textContent = titles[currentRole][currentLang] || titles[currentRole]['en'];
  }
  updatePriceSummary();
}

// ── BAG COUNTER & PRICING ─────────────────────────
const BAG_PRICE = 500; // FCFA per bag
let bagCount = 1;

function changeBags(delta) {
  bagCount = Math.max(1, bagCount + delta);
  document.getElementById('bag-count').textContent = bagCount;
  updatePriceSummary();
}

function updatePriceSummary() {
  const total = bagCount * BAG_PRICE;
  const countEl = document.getElementById('price-bags-count');
  const totalEl = document.getElementById('price-total');
  if (countEl) countEl.textContent = bagCount + ' × ' + BAG_PRICE.toLocaleString() + ' FCFA';
  if (totalEl) totalEl.textContent = total.toLocaleString() + ' FCFA';
}

// ── DATA ─────────────────────────────────────────
const campaigns = [
  {
    id:1, emoji:'🌿', type:'env', title:'Clean Buea 2025',
    desc:'A citywide campaign to keep Buea\'s streets, parks, and waterways free of litter and illegal dumping.',
    reach:4820, goal:6000, progress:72,
    details:'Join local cleanup squads, report dumping hotspots, and earn community points. Monthly prizes for the most active zones.',
    stats:{ participants:'4,820', events:'32', impact:'18 tonnes removed' }
  },
  {
    id:2, emoji:'♻️', type:'recycle', title:'Plastic Free April',
    desc:'Eliminate single-use plastics this April. Drop recyclables at collection hubs and track your impact.',
    reach:2100, goal:5000, progress:41,
    details:'Every plastic bottle you drop earns HOBS points redeemable for service discounts. Collection hubs open every Saturday 8AM–1PM.',
    stats:{ participants:'2,100', events:'12', impact:'3.2 tonnes plastics' }
  },
  {
    id:3, emoji:'🏥', type:'health', title:'Community Health Drive',
    desc:'Free health screenings, hygiene kits, and awareness on waste-related disease prevention across neighbourhoods.',
    reach:1560, goal:2700, progress:58,
    details:'Partnered with regional health clinics. Events include blood pressure checks, malaria screening, and sanitation workshops. Next stop: Molyko, April 12.',
    stats:{ participants:'1,560', events:'8', impact:'680 screened' }
  },
  {
    id:4, emoji:'💨', type:'air', title:'Air Quality Awareness',
    desc:'Educating residents on open burning hazards and proper waste disposal to reduce air pollution in dense urban zones.',
    reach:890, goal:3500, progress:25,
    details:'Includes flyer campaigns, radio spots, and community sessions in Bonduma and Great Soppo. Residents can report open burning via the app.',
    stats:{ participants:'890', events:'5', impact:'14 reports filed' }
  }
];

// ── POPUP ─────────────────────────────────────────
function closePopup(){
  document.getElementById('popup-overlay').style.display='none';
}

// ── AUTH STATE ───────────────────────────────────
let currentRole = null;

function openLogin(role){
  currentRole = role;
  const titles = {
    admin:  { en:'Admin Login',        fr:'Connexion Admin',  pid:'Enter Admin' },
    pickup: { en:'Pickup Agent Login', fr:'Connexion Agent',  pid:'Enter Agent' },
    client: { en:'Client Login',       fr:'Connexion Client', pid:'Enter Client' }
  };
  document.getElementById('modal-title').textContent = titles[role][currentLang] || titles[role]['en'];
  document.getElementById('zone-group').style.display = role==='client' ? 'block' : 'none';
  document.getElementById('login-modal').classList.add('open');
}
function closeLogin(){ document.getElementById('login-modal').classList.remove('open'); }

function doLogin(){
  closeLogin();
  document.getElementById('home-page').style.display='none';
  document.getElementById('admin-dashboard').classList.remove('active');
  document.getElementById('pickup-dashboard').classList.remove('active');
  document.getElementById('client-dashboard').classList.remove('active');
  document.getElementById(currentRole+'-dashboard').classList.add('active');
  if(currentRole==='pickup') renderCampaigns('pickup');
  if(currentRole==='client') renderCampaigns('client');
  applyTranslations();
}

function logout(){
  currentRole=null;
  document.getElementById('admin-dashboard').classList.remove('active');
  document.getElementById('pickup-dashboard').classList.remove('active');
  document.getElementById('client-dashboard').classList.remove('active');
  document.getElementById('home-page').style.display='';
}

function showSection(id){ document.getElementById(id).style.display=''; }

// ── TABS ─────────────────────────────────────────
function switchTab(role, tab){
  const prefix = role+'-';
  document.querySelectorAll('#'+role+'-dashboard .tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('#'+role+'-dashboard .tab-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById(prefix+tab).classList.add('active');
  event.target.classList.add('active');
  if(tab==='campaigns') renderCampaigns(role);
}

// ── PICKUP CHECKLIST ──────────────────────────────
function toggleCheck(el){
  const done = el.classList.toggle('checked');
  el.textContent = done ? '✓' : '';
}

// ── CLIENT FEATURES ───────────────────────────────
function toggleWaste(btn){ btn.classList.toggle('active'); }
function selectSlot(el){
  document.querySelectorAll('.slot-btn').forEach(s=>s.classList.remove('selected'));
  el.classList.add('selected');
}
function confirmPickup(){
  document.getElementById('pickup-confirm-msg').style.display='block';
  document.getElementById('pickup-confirm-msg').scrollIntoView({behavior:'smooth',block:'nearest'});
  applyTranslations();
}

// ── CAMPAIGNS ─────────────────────────────────────
function renderCampaigns(role){
  const id = role==='pickup' ? 'campaigns-grid-pickup' : (role==='client' ? 'campaigns-grid-client' : null);
  if(!id) return;
  const container = document.getElementById(id);
  container.innerHTML = `<div class="campaigns-grid">${campaigns.map(c=>`
    <div class="campaign-card" onclick="openCampaign(${c.id})">
      <div class="campaign-img ${c.type}"><span>${c.emoji}</span></div>
      <div class="campaign-body">
        <h4>${c.title}</h4>
        <p>${c.desc}</p>
        <div class="campaign-meta">
          <div class="campaign-progress">
            <div class="progress-text">${c.reach.toLocaleString()} / ${c.goal.toLocaleString()} participants</div>
            <div class="progress-bar"><div class="progress-fill" style="width:${c.progress}%"></div></div>
          </div>
          <button class="btn-join" onclick="event.stopPropagation();joinCampaign(this,'${c.title}')">Join</button>
        </div>
      </div>
    </div>`).join('')}</div>`;
}

function openCampaign(id){
  const c = campaigns.find(x=>x.id===id);
  document.getElementById('camp-modal-title').textContent = c.title;
  document.getElementById('camp-modal-body').innerHTML = `
    <div class="campaign-detail-img">${c.emoji}</div>
    <p style="color:var(--mid);font-size:0.9rem;line-height:1.7;margin-bottom:16px;">${c.details}</p>
    <div class="campaign-stats-row">
      <div class="c-stat"><strong>${c.stats.participants}</strong><span>Participants</span></div>
      <div class="c-stat"><strong>${c.stats.events}</strong><span>Events</span></div>
      <div class="c-stat"><strong>${c.stats.impact}</strong><span>Impact</span></div>
    </div>
    <div class="progress-bar" style="margin:16px 0 6px;"><div class="progress-fill" style="width:${c.progress}%"></div></div>
    <div style="font-size:0.8rem;color:var(--muted);margin-bottom:20px;">${c.progress}% of goal reached</div>
    <button class="btn-primary" style="width:100%;" onclick="joinCampaign(this,'${c.title}');closeCampaignModal();">✅ Join This Campaign</button>`;
  document.getElementById('campaign-modal').classList.add('open');
}
function closeCampaignModal(){ document.getElementById('campaign-modal').classList.remove('open'); }

function joinCampaign(btn, name){
  btn.textContent='✓ Joined!';
  btn.style.background='var(--green-dark)';
  btn.disabled=true;
}

function openCreateCampaign(){
  alert('Campaign creator form — coming in next release!');
}

// ── INIT ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  updatePriceSummary();
});