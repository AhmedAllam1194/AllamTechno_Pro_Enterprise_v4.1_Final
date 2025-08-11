
// Basic local storage model
const DBKEY = 'at_db_v1';
const DEFAULT = {
  orders:[
    {id:1001, company:'مطاعم السعادة', customer:'عميل 101', price:2.7, status:'delivered', driver:'سالم الداوود', created:'2025-08-10 10:10', delivered:'2025-08-10 10:45', lat:29.37, lng:47.98},
    {id:1002, company:'مخبوزات السعادة', customer:'عميل 102', price:1.8, status:'running', driver:'محمود المصري', created:'2025-08-10 11:10', delivered:'', lat:29.35, lng:47.92},
    {id:1003, company:'مطاعم السعادة', customer:'عميل 103', price:0.9, status:'pending', driver:'—', created:'2025-08-10 11:30', delivered:'', lat:29.34, lng:47.94},
    {id:1004, company:'مطاعم السعادة', customer:'عميل 104', price:1.2, status:'running', driver:'أحمد علام', created:'2025-08-10 12:05', delivered:'', lat:29.36, lng:47.96},
  ],
  drivers:[
    {id:1, name:'سالم الداوود', phone:'50000001', status:'available', orders:160, vehicle:'Toyota Yaris'},
    {id:2, name:'محمود المصري', phone:'50000002', status:'busy', orders:210, vehicle:'Nissan Sunny'},
    {id:3, name:'أحمد علام', phone:'50000003', status:'busy', orders:88, vehicle:'Kia Rio'},
    {id:4, name:'خالد يوسف', phone:'50000004', status:'off', orders:44, vehicle:'Hyundai Accent'}
  ],
  companies:[
    {id:1, name:'مطاعم السعادة', contact:'966000000', rate:1.0},
    {id:2, name:'مخبوزات السعادة', contact:'966111111', rate:1.2}
  ],
  vehicles:[
    {id:1, plate:'111-كويت', model:'Yaris 2021', km:45210, insurance:'2026-05-01', status:'ok'},
    {id:2, plate:'222-كويت', model:'Sunny 2020', km:71220, insurance:'2025-11-01', status:'maint'}
  ],
  settings:{
    brand:'#5b8cff', brand2:'#7a5bff', blur:16,
    rgbA:'#22d3ee', rgbB:'#60a5fa', rgbC:'#a78bfa'
  },
  notifications:[
    {id:1, type:'assign', text:'تم إسناد طلب #1002 إلى محمود المصري', ts:'قبل دقيقة'},
    {id:2, type:'maint', text:'صيانة دورية لسيارة Sunny 2020 خلال 3 أيام', ts:'قبل 10 دقائق'}
  ]
};

export function db(){
  let data = localStorage.getItem(DBKEY);
  if(!data){ localStorage.setItem(DBKEY, JSON.stringify(DEFAULT)); return DEFAULT; }
  try { return JSON.parse(data); } catch(e){ localStorage.setItem(DBKEY, JSON.stringify(DEFAULT)); return DEFAULT; }
}
export function save(newData){ localStorage.setItem(DBKEY, JSON.stringify(newData)); }
export function kpis(){
  const d = db();
  const total=d.orders.length;
  const delivered=d.orders.filter(o=>o.status==='delivered').length;
  const running=d.orders.filter(o=>o.status==='running').length;
  const pending=d.orders.filter(o=>o.status==='pending').length;
  const revenue=d.orders.reduce((s,o)=>s+o.price,0);
  // top driver
  const cnt={}; d.orders.filter(o=>o.driver && o.driver!=='—').forEach(o=>cnt[o.driver]=(cnt[o.driver]||0)+1);
  const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0]; const topName = top? top[0] : '—'; const activeCompanies = d.companies.length;
  return {total, delivered, running, pending, revenue, topName, activeCompanies};
}
export function applyThemeFromSettings(){
  const s = db().settings;
  const r = document.documentElement;
  r.style.setProperty('--brand', s.brand);
  r.style.setProperty('--brand2', s.brand2);
  r.style.setProperty('--rgbA', s.rgbA);
  r.style.setProperty('--rgbB', s.rgbB);
  r.style.setProperty('--rgbC', s.rgbC);
  r.style.setProperty('--blur', s.blur+'px');
}
