/* ===== Team Viviana 2.0 — data + interactions ===== */

// --- Candidate data (from official nomination poster) ---
const CANDIDATES = {
  general: [
    { name: 'Nitesh Shinde',    flat: 'A-002', role: 'Emp, Central Government' },
    { name: 'Yatin Patil',      flat: 'B-606', role: 'Project Coordinator' },
    { name: 'Sunny Soni',       flat: 'C-201', role: 'Businessman' },
    { name: 'Shailesh Lad',     flat: 'D-102', role: 'BE (Automobile), Businessman' },
    { name: 'Geeta Jagtap',     flat: 'D-305', role: 'M.Com, Self Employed' },
    { name: 'Rupesh Singh',     flat: 'D-306', role: 'Pharmacist, Businessman' },
    { name: 'Sagar Rautray',    flat: 'E-304', role: 'V.P & Co-Founder, Tech Company' },
    { name: 'Bharat Chaudhary', flat: 'E-604', role: 'Regional Transport Lead, Pvt. Sector' },
    { name: 'Sushant Patil',    flat: 'F-004', role: 'Vice President, Tech Company' },
    { name: 'Mayuresh Kesalkar',flat: 'F-706', role: 'Web / Graphics Design Specialist' },
    { name: 'Gaurav Sood',      flat: 'H-504', role: 'V.P, Nomura Services' },
    { name: 'Ganga Sagar',      flat: 'I-403', role: 'Technical Project Manager' }
  ],
  women: [
    { name: 'Dr. Pallavi Kalbande', flat: 'E-002', role: 'Women Category' },
    { name: 'Sangita Bangar',       flat: 'E-005', role: 'Teacher · Women Category' }
  ],
  reserved: [
    { name: 'Shivdas Jadhav',  flat: 'B-104', role: 'Senior Scientist, Pharma Company', badge: 'VJNT Category' },
    { name: 'Sanjeev Kolekar', flat: 'D-203', role: 'BE (Electronics), MBA, Businessman', badge: 'OBC Category', unopposed: true },
    { name: 'Kiran Kamble',    flat: 'E-004', role: 'Engineering Manager', badge: 'SC/ST Category', unopposed: true }
  ]
};

// --- Achievements (Proactive Initiatives) ---
const ACHIEVEMENTS = [
  { icon: '🏢', title: 'Building Repair & Repainting', desc: 'Leakage repair work and terrace waterproofing — enhancing aesthetic appeal and significantly extending building life.' },
  { icon: '🧴', title: 'Regular Sanitization (COVID)', desc: 'Timely sanitization across 9 wings, lobbies, lifts, stairs & surroundings.' },
  { icon: '➕', title: 'COVID Preventive Action', desc: 'Proactive measures to ensure the health & safety of all residents.' },
  { icon: '💧', title: 'OHT Automation', desc: 'Installation of water sensors across all 9 wings for effective water management.' },
  { icon: '🌊', title: 'Water Level Indicators', desc: 'Water indicators installed near A to I Wing for accurate monitoring.' },
  { icon: '🚚', title: 'Essential Supply Delivery', desc: 'Ensured availability of daily-need items for residents during COVID.' },
  { icon: '🛒', title: 'Grocery Delivery Support', desc: 'Supported residents by arranging grocery & essential supplies at their doorstep.' },
  { icon: '🏬', title: 'D-Mart Stalls in Society', desc: 'Invited D-Mart stalls to ensure easy availability of essentials for residents.' },
  { icon: '🥦', title: 'Vegetable Stalls', desc: 'Organized vegetable stalls in society on a timely basis for residents’ convenience.' }
];

// --- Vision 2031 ---
const VISION = [
  { icon: '🔐', title: 'Safety & Security', desc: 'A modern automated entry system with RFID access, app-based management and a smart visitor system at every wing — ensuring seamless access and maximum security for all.' },
  { icon: '📹', title: 'CCTV Surveillance', desc: 'HD CCTV cameras on every floor landing and corridor across all nine wings with centralized recording — continuous monitoring without blind spots.' },
  { icon: '🚗', title: 'Vehicle Security', desc: 'Coordinating with the federation for weatherproof, night-vision CCTV covering the entire open parking area to prevent theft, vandalism and resolve disputes.' },
  { icon: '✨', title: 'Lobby Beautification', desc: 'Transforming the entrance lobbies of all nine wings with modern aesthetics, premium finishes, improved lighting and elegant interiors.' },
  { icon: '🅿️', title: 'Permanent Parking Demarcation', desc: 'Every allotted parking space permanently marked with durable numbered indicators — better organization and clearly defined parking rights.' },
  { icon: '🌧️', title: 'Rainwater Harvesting System', desc: 'An efficient rainwater harvesting system to recharge groundwater, reduce water dependency and strengthen water security for the future.' },
  { icon: '☀️', title: 'Solar Energy for Every Flat', desc: 'A professional feasibility study for rooftop solar with individual flat-level metering to reduce electricity costs and promote clean energy.' },
  { icon: '📜', title: 'Society Conveyance Deed', desc: 'Securing the Society Conveyance Deed — establishing Viviana CHS as the rightful owner of its land and buildings, opening the path for future redevelopment.' }
];

// --- Helpers ---
function initials(name) {
  return name.replace(/^Dr\.\s*/i, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

function candidateCard(c, type) {
  const badge = c.badge || (type === 'women' ? 'Women Category' : 'General');
  return `
    <div class="card ${type}">
      <div class="card-top">
        <div class="avatar">${initials(c.name)}</div>
        <div>
          <div class="card-flat">${c.flat}</div>
          <div class="card-badge">${badge}</div>
        </div>
      </div>
      <h4>${c.name}</h4>
      <p class="card-role">${c.role}</p>
      ${c.unopposed ? '<span class="tag-unopposed">Elected Unopposed</span>' : ''}
    </div>`;
}

function render() {
  document.getElementById('grid-general').innerHTML  = CANDIDATES.general.map(c => candidateCard(c, 'general')).join('');
  document.getElementById('grid-women').innerHTML    = CANDIDATES.women.map(c => candidateCard(c, 'women')).join('');
  document.getElementById('grid-reserved').innerHTML = CANDIDATES.reserved.map(c => candidateCard(c, 'reserved')).join('');

  document.getElementById('grid-achievements').innerHTML = ACHIEVEMENTS.map(a => `
    <div class="feature">
      <div class="feature-ico">${a.icon}</div>
      <h4>${a.title}</h4>
      <p>${a.desc}</p>
    </div>`).join('');

  document.getElementById('grid-vision').innerHTML = VISION.map((v, i) => `
    <div class="vcard">
      <span class="vcard-num">${i + 1}</span>
      <div class="vcard-ico">${v.icon}</div>
      <h4>${v.title}</h4>
      <p>${v.desc}</p>
    </div>`).join('');
}

// --- Mobile nav ---
function initNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
}

document.addEventListener('DOMContentLoaded', () => { render(); initNav(); });
