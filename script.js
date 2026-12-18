const $ = (id) => document.getElementById(id);
const appointments = [
  {patient:'Rahul Kumar',doctor:'Dr. Arjun Mehta',date:'2026-10-31',time:'09:30',status:'Confirmed'},
  {patient:'Priya Sharma',doctor:'Dr. Sneha Gupta',date:'2026-10-31',time:'10:15',status:'Waiting'},
  {patient:'Amit Mishra',doctor:'Dr. Imran Khan',date:'2026-10-31',time:'11:00',status:'Confirmed'},
  {patient:'Neha Singh',doctor:'Dr. Arjun Mehta',date:'2026-10-31',time:'11:45',status:'Cancelled'}
];
let patientId = 1004;
function prettyTime(t){const [h,m]=t.split(':').map(Number);return `${String(h%12||12).padStart(2,'0')}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`;}
function prettyDate(d){if(!d)return '';return new Date(d+'T00:00:00').toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});}
function statusClass(s){return s.toLowerCase()==='confirmed'||s.toLowerCase()==='paid'?'confirmed':s.toLowerCase()==='cancelled'?'cancelled':'waiting';}
function renderAppointments(){
  $('appointmentRows').innerHTML=appointments.map(a=>`<tr><td><b>${escapeHTML(a.patient)}</b></td><td>${escapeHTML(a.doctor)}</td><td>${prettyDate(a.date)}</td><td>${prettyTime(a.time)}</td><td><span class="status ${statusClass(a.status)}">${a.status}</span></td></tr>`).join('');
  $('appointmentCount').textContent=86+Math.max(0,appointments.length-4);
  $('dashboardAppointments').innerHTML=appointments.slice(-4).map(a=>`<tr><td><div class="person"><div class="mini-avatar a1">${initials(a.patient)}</div><b>${escapeHTML(a.patient)}</b></div></td><td>${escapeHTML(a.doctor.replace('Dr. ',''))}</td><td>${prettyTime(a.time)}</td><td><span class="status ${statusClass(a.status)}">${a.status}</span></td></tr>`).join('');
}
function initials(s){return s.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function navigate(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active-page',p.id===page));
  document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active',a.dataset.page===page));
  $('pageCrumb').textContent=({dashboard:'Dashboard',patients:'Patients',appointments:'Appointments',doctors:'Doctors',departments:'Departments',beds:'Bed Management',billing:'Billing'})[page]||'Dashboard';
  document.querySelector('.sidebar').classList.remove('open');window.location.hash=page;
}
document.querySelectorAll('.nav-link').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();navigate(a.dataset.page)}));
document.querySelectorAll('[data-goto]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();navigate(a.dataset.goto)}));
$('menuBtn').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
function openAppointment(){$('appointmentModal').classList.add('show');$('appointmentForm').date.min=new Date().toISOString().slice(0,10);}
function openPatient(){$('patientModal').classList.add('show');}
function closeModal(id){$(id).classList.remove('show');}
function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2600);}
$('appointmentForm').addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(e.target);
  appointments.push({patient:f.get('patient'),doctor:f.get('doctor'),date:f.get('date'),time:f.get('time'),status:'Confirmed'});
  renderAppointments();e.target.reset();closeModal('appointmentModal');navigate('appointments');toast('Appointment added successfully.');
});
$('patientForm').addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(e.target),name=f.get('name');
  const row=document.createElement('tr');
  row.innerHTML=`<td>#PT-${patientId++}</td><td><b>${escapeHTML(name)}</b></td><td>${escapeHTML(f.get('age'))}</td><td>${escapeHTML(f.get('gender'))}</td><td>${escapeHTML(f.get('phone'))}</td><td>${escapeHTML(f.get('department'))}</td>`;
  $('patientRows').appendChild(row);$('patientCount').textContent=(1284+$('patientRows').rows.length-3).toLocaleString('en-IN');
  e.target.reset();closeModal('patientModal');navigate('patients');toast('Patient registered successfully.');
});
function filterPatients(){const q=$('patientSearch').value.toLowerCase();[...$('patientRows').rows].forEach(r=>r.style.display=r.innerText.toLowerCase().includes(q)?'':'none');}
document.querySelectorAll('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('show')}));
$('today').textContent=new Date().toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
renderAppointments();
const initial=location.hash.replace('#','');if(initial&&$(initial))navigate(initial);
