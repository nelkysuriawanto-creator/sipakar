(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  /* Kop surat untuk cetak DPNA (gambar PNG tertanam). Ganti isi data:image/png;base64,... jika kop berubah. */
  const KOP_SRC='data:image/png;base64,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';
  function installUnifiedModuleStyles(){
    if(document.getElementById('obeUnifiedModuleStyles')) return;
    const style=document.createElement('style');style.id='obeUnifiedModuleStyles';
    style.textContent=`
      .module-page-card{border:1px solid #e2e8f0!important;border-radius:16px!important;background:#fff!important;padding:22px!important;box-shadow:0 5px 18px rgba(15,23,42,.045)!important}
      .module-page-title{font-size:21px!important;font-weight:750!important;letter-spacing:-.35px!important;color:#172b4d!important;margin:0 0 7px!important}
      .module-page-description{color:#64748b!important;line-height:1.65!important;margin:0 0 20px!important;max-width:1000px}
      .module-page-card>.form-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:18px 0 14px!important;padding:0!important}
      .module-page-card .primary-btn,.module-page-card .secondary-btn{border-radius:9px!important;min-height:39px;padding:9px 15px!important;font-weight:650!important;box-shadow:none!important}
      .module-page-card .import-box,.module-page-card .module-editor-card{border:1px solid #dbe4ef!important;border-radius:13px!important;background:#f8fafc!important;padding:18px!important;margin:16px 0!important}
      .module-page-card .section-heading{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:13px}
      .module-page-card .section-heading h4,.module-page-card>h4{font-size:15px!important;font-weight:700!important;color:#243b53!important;margin:0 0 12px!important}
      .module-page-card .form-grid{gap:14px 16px!important;margin-top:10px}
      .module-page-card label{display:block;font-size:13px!important;font-weight:650!important;color:#475569!important;margin:0 0 6px!important}
      .module-page-card input,.module-page-card select,.module-page-card textarea{width:100%;min-height:40px;border:1px solid #cbd5e1!important;border-radius:8px!important;padding:9px 11px!important;background:#fff!important;color:#1e293b!important;box-sizing:border-box}
      .module-page-card input:focus,.module-page-card select:focus,.module-page-card textarea:focus{outline:0;border-color:#4776b8!important;box-shadow:0 0 0 3px rgba(71,118,184,.13)!important}
      .module-page-card .table-wrap{border:1px solid #e2e8f0;border-radius:12px;overflow:auto;margin-top:12px;background:#fff}
      .module-page-card table.accounts-table{width:100%;border-collapse:separate!important;border-spacing:0!important;min-width:620px}
      .module-page-card table.accounts-table th{background:#f1f5f9!important;color:#334155!important;font-size:12px!important;font-weight:750!important;text-transform:uppercase;letter-spacing:.035em;padding:13px 14px!important;white-space:nowrap;border-bottom:1px solid #dbe4ef!important}
      .module-page-card table.accounts-table td{padding:12px 14px!important;border-bottom:1px solid #edf2f7!important;color:#334155!important;vertical-align:middle!important;font-size:13px!important}
      .module-page-card table.accounts-table tbody tr:hover{background:#f8fafc!important}
      .module-page-card .info-note,.module-page-card .status-box{border-radius:10px!important;padding:12px 14px!important;line-height:1.55}
      #accountManagement{border:1px solid #e2e8f0;border-radius:16px;background:#fff;padding:22px;box-shadow:0 5px 18px rgba(15,23,42,.045)}
      #accountManagement .import-box,#accountManagement .panel{border:1px solid #dbe4ef;border-radius:13px;background:#f8fafc;padding:18px;margin:15px 0}
      #accountManagement .table-wrap{border:1px solid #e2e8f0;border-radius:12px;overflow:auto;background:#fff}
      #accountManagement table.accounts-table{width:100%;border-collapse:separate;border-spacing:0;min-width:620px}
      #accountManagement table.accounts-table th{background:#f1f5f9;color:#334155;font-size:12px;font-weight:750;text-transform:uppercase;letter-spacing:.035em;padding:13px 14px;white-space:nowrap}
      #accountManagement table.accounts-table td{padding:12px 14px;border-bottom:1px solid #edf2f7;color:#334155;font-size:13px}
      #accountManagement label{font-size:13px;font-weight:650;color:#475569;margin-bottom:6px;display:block}
      #accountManagement input,#accountManagement select{width:100%;min-height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:9px 11px;box-sizing:border-box;background:#fff}
      #moduleWorkspace .module-page-card[data-module-title="CPMK & Sub-CPMK"] .cpmk-editor-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;align-items:start}
      #moduleWorkspace .module-page-card[data-module-title="CPMK & Sub-CPMK"] .cpmk-editor-grid>section.panel{margin:0!important;padding:13px!important;min-width:0}
      #moduleWorkspace .module-page-card[data-module-title="CPMK & Sub-CPMK"] .cpmk-editor-grid .import-box{padding:12px!important;margin:8px 0!important}
      #moduleWorkspace .module-page-card[data-module-title="CPMK & Sub-CPMK"] .cpmk-editor-grid .panel{padding:10px!important}
      #moduleWorkspace .module-page-card[data-module-title="CPMK & Sub-CPMK"] .form-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .obe-signatures{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin:34px 8px 0;text-align:center}
      .obe-signatures .kaprodi{grid-column:1/-1;margin-top:14px}
      .obe-signatures .sign-space{height:68px}

      /* Penyegaran warna dashboard dan keterbacaan tabel OBE */
      #appView .stats-grid .stat-card:nth-child(4n+1){background:linear-gradient(135deg,#2563eb,#1e40af);border:0;box-shadow:0 10px 22px -10px #1e40af}
      #appView .stats-grid .stat-card:nth-child(4n+2){background:linear-gradient(135deg,#16a34a,#166534);border:0;box-shadow:0 10px 22px -10px #166534}
      #appView .stats-grid .stat-card:nth-child(4n+3){background:linear-gradient(135deg,#ea580c,#c2410c);border:0;box-shadow:0 10px 22px -10px #c2410c}
      #appView .stats-grid .stat-card:nth-child(4n){background:linear-gradient(135deg,#7c3aed,#5b21b6);border:0;box-shadow:0 10px 22px -10px #5b21b6}
      #appView .stats-grid .stat-card .stat-top,#appView .stats-grid .stat-card .stat-top span{color:rgba(255,255,255,.95)}
      #appView .stats-grid .stat-card .stat-value{color:#fff}
      #appView .stats-grid .stat-card .stat-note{color:rgba(255,255,255,.88)}
      #appView .stats-grid .stat-card .stat-icon{background:rgba(255,255,255,.22);color:#fff}
      #appView .stats-grid .stat-card::after{background:radial-gradient(circle,rgba(255,255,255,.22),transparent 70%)}
      #moduleWorkspace table.accounts-table{width:100%;table-layout:auto}
      #moduleWorkspace table.accounts-table th,#moduleWorkspace table.accounts-table td{white-space:normal;overflow-wrap:break-word;word-break:normal;hyphens:none;font-size:12px}
      #moduleWorkspace table.accounts-table th{text-align:center;vertical-align:middle;overflow-wrap:normal}
      #moduleWorkspace table.tbl-center td{text-align:center}
      #moduleWorkspace table.tbl-center td:nth-child(2){text-align:left;min-width:190px}
      #moduleWorkspace table.tbl-center td:nth-child(1),#moduleWorkspace table.tbl-center td:nth-child(4),#moduleWorkspace table.tbl-center td:nth-child(5){white-space:nowrap}
      #moduleWorkspace .cp-tbl{font-size:12px}
      #moduleWorkspace .cp-tbl td:nth-child(n+3){text-align:center}
      #moduleWorkspace .nilai-wrap{overflow-x:hidden}
      #moduleWorkspace .nilai-table{width:100%;table-layout:fixed;font-size:10px}
      #moduleWorkspace .nilai-table th,#moduleWorkspace .nilai-table td{padding:3px 2px;overflow-wrap:anywhere}
      #moduleWorkspace .nilai-table input{width:100%;min-width:0;padding:3px 1px;font-size:10px;box-sizing:border-box}
      @media(max-width:700px){#moduleWorkspace .nilai-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #e2e8f0;border-radius:10px}#moduleWorkspace .nilai-wrap::before{content:"Geser tabel ke samping untuk melihat semua kolom \\2192";display:block;position:sticky;left:0;padding:6px 8px;font-size:11px;color:#64748b;background:#f8fafc}#moduleWorkspace .nilai-table{width:900px;max-width:none;font-size:12px}#moduleWorkspace .nilai-table th,#moduleWorkspace .nilai-table td{padding:5px 4px}#moduleWorkspace .nilai-table input{font-size:14px;padding:6px 3px;min-height:34px}}
      #moduleWorkspace .stat-card{min-width:0}
      #moduleWorkspace .score-low{background:#fee2e2!important;color:#991b1b!important;font-weight:700}
      .nav-item{display:flex;align-items:center;gap:9px}

      @media(max-width:700px){.module-page-card{padding:15px!important}.module-page-card>.form-actions{align-items:stretch}.module-page-card>.form-actions button{flex:1 1 100%}#accountManagement{padding:15px}#moduleWorkspace .module-page-card[data-module-title="CPMK & Sub-CPMK"] .cpmk-editor-grid{grid-template-columns:1fr}.obe-signatures{gap:10px;margin-left:0;margin-right:0}}
    `;
    document.head.appendChild(style);
  }
  let sessionToken = sessionStorage.getItem('obeSessionToken') || '';
  let currentUser = null;
  let standardsChart = null;
  let cachedRoles = [];
  let appData = null;
  let dosenOverviewCache = null;
  let dosenOverviewCacheAt = 0;
  let inputNilaiContextCache = null;
  let inputNilaiContextCacheAt = 0;

  function showToast(message){
    const el=$('toast'); el.textContent=message; el.classList.add('show');
    setTimeout(()=>el.classList.remove('show'),2600);
  }
  function setBusy(button,busy,label){
    button.disabled=busy; button.textContent=busy?'Memproses...':label;
  }
  function serverError(error){
    return error && error.message ? error.message : 'Terjadi kesalahan. Silakan coba kembali.';
  }
  /* ===== MODE API =====
     Dibiarkan kosong ('') saat aplikasi dibuka dari web app Apps Script (google.script.run).
     Saat halaman ini di-hosting di domain sendiri, isi dengan alamat web app Apps Script yang berakhiran /exec,
     misalnya const API_URL='https://script.google.com/macros/s/XXXX/exec'; */
  const API_URL='https://script.google.com/macros/s/https://script.google.com/macros/s/AKfycbzroj6sIg8WXva7ZB7bVMZJDDhxTPDrCqisrkF5zbtQUSlCqku-ynujeq-8Q_vTpJ5E/exec/exec';
  function apiPost(method,args,onSuccess,onFail){
    fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({method:method,args:args||[]}),redirect:'follow'})
      .then(r=>{if(!r.ok)throw new Error('Server tidak merespons (HTTP '+r.status+').');return r.json();})
      .then(j=>{if(j&&j.ok)onSuccess(j.data);else onFail({message:(j&&j.error)||'Terjadi kesalahan. Silakan coba kembali.'});})
      .catch(e=>onFail({message:e&&e.message?e.message:'Tidak dapat terhubung ke server. Periksa koneksi internet.'}));
  }
  function callServer(method,args,onSuccess,onFailure){
    const fail=err=>{ if(onFailure) onFailure(err); else showToast(serverError(err)); };
    if(API_URL){ apiPost(method,args,onSuccess,fail); return; }
    const runner=google.script.run.withSuccessHandler(onSuccess).withFailureHandler(fail);
    if(typeof runner[method]!=='function'){
      fail({message:'Fungsi server "'+method+'" belum tersedia di web app yang sedang berjalan. Pastikan file Auth (auth21) versi terbaru sudah ditempel, lalu Deploy > Manage deployments > Edit > Versi baru, dan muat ulang halaman.'});
      return;
    }
    try{ runner[method].apply(runner,args||[]); }catch(e){ fail(e); }
  }

  // Cache respons di browser: permintaan identik dalam masa berlaku dipakai ulang, dan permintaan yang sedang berjalan digabung.
  const apiMemo={};
  function callCached(method,args,ttl,onSuccess,onFailure){
    const key=method+'|'+JSON.stringify(args||[]);const e=apiMemo[key];
    if(e&&e.data!==undefined&&Date.now()-e.at<ttl){onSuccess(e.data);return;}
    if(e&&e.wait){e.wait.push([onSuccess,onFailure]);return;}
    const rec=apiMemo[key]={wait:[[onSuccess,onFailure]],at:0};
    callServer(method,args,d=>{const w=rec.wait;rec.wait=null;rec.data=d;rec.at=Date.now();w.forEach(x=>x[0](d));},
      err=>{const w=rec.wait;delete apiMemo[key];w.forEach(x=>{if(x[1])x[1](err);else showToast(serverError(err));});});
  }
  function dropApiMemo(){Object.keys(apiMemo).forEach(k=>delete apiMemo[k]);dosenOverviewCache=null;inputNilaiContextCache=null;}
  // Cache sisi browser agar perpindahan antar-menu dosen tidak meminta daftar tugas berulang kali.
  function getDosenOverviewCached(onSuccess,onFailure){
    if(dosenOverviewCache && Date.now()-dosenOverviewCacheAt<30000){onSuccess(dosenOverviewCache);return;}
    callServer('apiGetDosenOverview',[sessionToken],list=>{
      dosenOverviewCache=list||[];dosenOverviewCacheAt=Date.now();onSuccess(dosenOverviewCache);
    },onFailure);
  }
  function getInputNilaiContextCached(onSuccess,onFailure){
    callCached('apiGetInputNilaiContext',[sessionToken],120000,list=>onSuccess(list||[]),onFailure);
  }

  /* ===== Tombol lihat/sembunyikan password di halaman login: pakai ikon mata ===== */
  (function(){
    const EYE='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    const EYE_OFF='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 1 12 1 12a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
    function initPasswordEye(){
      const input=document.getElementById('password');
      if(!input) return;
      const box=input.parentElement;
      let old=Array.from(box.querySelectorAll('button,span,a,div')).find(function(x){
        return /^(lihat|sembunyikan|sembunyi)$/i.test((x.textContent||'').trim());
      });
      if(!old) return;
      const btn=old.cloneNode(false);
      btn.removeAttribute('onclick');
      btn.setAttribute('type','button');
      btn.setAttribute('role','button');
      btn.setAttribute('tabindex','0');
      btn.setAttribute('aria-label','Lihat password');
      btn.title='Lihat password';
      btn.style.cssText+=';display:inline-flex;align-items:center;justify-content:center;cursor:pointer;background:none;border:0;padding:4px;';
      btn.innerHTML=EYE;
      old.parentNode.replaceChild(btn,old);
      function toggle(){
        const show=input.type==='password';
        input.type=show?'text':'password';
        btn.innerHTML=show?EYE_OFF:EYE;
        const t=show?'Sembunyikan password':'Lihat password';
        btn.title=t; btn.setAttribute('aria-label',t);
      }
      btn.addEventListener('click',toggle);
      btn.addEventListener('keydown',function(e){
        if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}
      });
    }
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initPasswordEye);
    else initPasswordEye();
  })();

  on('loginForm','submit',function(e){
    e.preventDefault();
    const button=$('loginButton'); setBusy(button,true,'Masuk ke Aplikasi');
    $('loginMessage').textContent='';
    callServer('apiLogin',[$('username').value,$('password').value],result=>{
      sessionToken=result.token;
      sessionStorage.setItem('obeSessionToken',sessionToken);
      currentUser=result.user;
      loadApp();
    },err=>{
      $('loginMessage').textContent=serverError(err);
      setBusy(button,false,'Masuk ke Aplikasi');
    });
  });

  let forcePasswordChange=false;
  function requirePasswordChange(){
    return; // dinonaktifkan: tidak ada ganti password paksa
    forcePasswordChange=true;
    $('closePassword').classList.add('hidden');
    $('passwordMessage').textContent='Demi keamanan, ganti password awal Anda terlebih dahulu. Gunakan password awal sebagai password lama.';
    $('passwordModal').classList.remove('hidden');
    setTimeout(()=>{const o=$('oldPassword');if(o)o.focus();},50);
  }
  /* Pembaca parameter URL: memakai query string biasa (hosting GitHub Pages), dengan cadangan google.script.url bila dibuka dari Apps Script */
  function readUrlParams(cb){
    try{
      if(window.google&&google.script&&google.script.url&&google.script.url.getLocation){
        google.script.url.getLocation(function(loc){cb((loc&&loc.parameter)||{});});return;
      }
    }catch(e){}
    const p={};try{new URLSearchParams(window.location.search).forEach(function(v,k){p[k]=v;});}catch(e){}
    cb(p);
  }
  /* ===== SSO SIMAS: menu "Aplikasi SIMAS" dan tombol "Masuk dengan SIPAKAR" dari SIMAS ===== */
  var ssoTarget='';
  function openSimasApp(){
    const win=window.open('','_blank');
    callServer('apiSsoIssueTicket',[sessionToken,'SIMAS'],r=>{
      if(win&&!win.closed){win.location.href=r.url;}else{window.open(r.url,'_blank');}
    },e=>{if(win&&!win.closed)win.close();showToast(serverError(e));});
  }
  function openSibakadApp(){
    const win=window.open('','_blank');
    callServer('apiGetExternalAppUrl',[sessionToken,'SIBAKAD'],r=>{
      if(win&&!win.closed){win.location.href=r.url;}else{window.open(r.url,'_blank');}
    },e=>{if(win&&!win.closed)win.close();showToast(serverError(e));});
  }
  /* Pengaturan menu aplikasi di sidebar. Ubah ke false bila aplikasi itu sudah dibuka dari tab Portal agar tidak ganda. */
  const APP_MENU_SHOW={SIMAS:true,SIBAKAD:true};
  const SIBAKAD_ROLES=['ADMIN','KAPRODI','DOSEN'];/* peran yang melihat menu Aplikasi SIBAKAD */
  function ssoMaybeRedirect(){
    if(ssoTarget!=='SIMAS'||!sessionToken||!currentUser)return;
    ssoTarget='';
    callServer('apiSsoIssueTicket',[sessionToken,'SIMAS'],r=>{
      const box=document.createElement('div');
      box.style.cssText='position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:9999;background:#fff;border:1px solid #cbd5e1;border-radius:12px;padding:14px 18px;box-shadow:0 10px 30px rgba(0,0,0,.18);font-size:14px;text-align:center';
      const t=document.createElement('div');t.textContent='Akun SIPAKAR Anda terverifikasi.';t.style.marginBottom='8px';
      const a=document.createElement('a');a.href=r.url;a.target='_top';a.rel='noopener';a.textContent='Lanjutkan ke SIMAS';a.style.cssText='display:inline-block;background:#0f766e;color:#fff;padding:8px 16px;border-radius:8px;text-decoration:none;font-weight:700';
      box.append(t,a);document.body.appendChild(box);
      try{window.top.location.href=r.url;}catch(e){}
    },e=>showToast(serverError(e)));
  }
  setTimeout(function(){
    try{
      readUrlParams(function(par){
        if(String(par.sso||'').toUpperCase()==='SIMAS'){ssoTarget='SIMAS';ssoMaybeRedirect();}
      });
    }catch(e){}
  },0);
  /* ===== MASUK DARI PORTAL BLOGGER (tiket sekali pakai) ===== */
  setTimeout(function(){
    try{
      readUrlParams(function(par){
        const t=par.ptk;
        if(!t)return;
        try{history.replaceState(null,'',window.location.pathname+window.location.hash);}catch(e){}
        callServer('apiPortalRedeem',[String(t)],r=>{
          sessionToken=r.token;
          sessionStorage.setItem('obeSessionToken',sessionToken);
          currentUser=r.user;
          loadApp();
        },err=>{ $('loginMessage').textContent=serverError(err); });
      });
    }catch(e){}
  },0);
  function loadApp(){
    installUnifiedModuleStyles();
    callServer('apiGetInitialData',[sessionToken],data=>{
      currentUser=data.user;
      appData=data;
      $('loginView').classList.add('hidden');
      $('appView').classList.remove('hidden');
      applyBranding();applyTheme();
      $('userName').textContent=data.user.name;
      $('userRole').textContent=data.user.role;
      $('userInitial').textContent=(data.user.name||'U').trim().charAt(0).toUpperCase();
      $('welcomeText').textContent='Selamat datang, '+data.user.name+'. Berikut ringkasan aktivitas akademik Anda.';
      $('todayLabel').textContent=new Intl.DateTimeFormat('id-ID',{dateStyle:'full'}).format(new Date());
      $('year').textContent=new Date().getFullYear();
      
      if(!currentUser)currentUser=data.user;
      renderMenu(data.menu);
      renderDashboard(data);
      startNotifications();
      ssoMaybeRedirect();
      // Pemanasan data: menu pertama yang dibuka langsung terisi dari cache.
      if(data.user.role==='MAHASISWA') callCached('apiGetStudentPortal',[sessionToken],60000,()=>{},()=>{});
      else if(data.user.role==='DOSEN'){getDosenOverviewCached(()=>{},()=>{});getInputNilaiContextCached(()=>{},()=>{});}
      setBusy($('loginButton'),false,'Masuk ke Aplikasi');
    },err=>{
      sessionStorage.removeItem('obeSessionToken'); sessionToken='';
      $('appView').classList.add('hidden'); $('loginView').classList.remove('hidden');
      $('loginMessage').textContent=serverError(err);
      setBusy($('loginButton'),false,'Masuk ke Aplikasi');
    });
  }

  /* Pengelompokan menu untuk akun Admin (tampilan sidebar tetap seperti semula; hanya urutan menu yang dikelompokkan).
     Nama menu harus sama persis dengan yang dikirim server. Menu yang tidak tercantum di sini tetap tampil di akhir daftar. */
  const ADMIN_MENU_GROUPS=[
    {title:'Dashboard',items:['Dashboard']},
    {title:'Manajemen Data',items:['Data Dosen','Data Mahasiswa']},
    {title:'Manajemen Kurikulum',items:['Kurikulum','Profil Lulusan','CPL','Tahun Akademik','Semester','Pemetaan CPL–Mata Kuliah','Arsip Semester']},
    {title:'Penugasan',items:['Penugasan Tim Dosen','Peserta Kuliah','Data RPS']},
    {title:'Hasil dan Riwayat Penilaian',items:['Kunci & Riwayat Nilai','Hasil Penilaian Mahasiswa']},
    {title:'Ketercapaian Pembelajaran',items:['Ketercapaian CPL','Ketercapaian CPMK','Ketercapaian Sub-CPMK','Mahasiswa Perlu Bantuan']},
    {title:'Pengaturan',items:['Pengaturan Akun','Pengaturan Aplikasi']}
  ];
  /* ---------- Ikon SVG (gaya Lucide) untuk sidebar dan kartu statistik ---------- */
  const ICONS={
    dashboard:'<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>',
    user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    grad:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    chart:'<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    check:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
    settings:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    external:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/>',
    file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    alert:'<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
    lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    archive:'<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
    swap:'<path d="m17 1 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 23-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    sigma:'<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
    mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/>',
    activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    folder:'<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    chevron:'<path d="m9 18 6-6-6-6"/>',
    dot:'<circle cx="12" cy="12" r="2"/>'
  };
  const ICON_ALIAS={'♙':'user','♧':'users','▤':'book','◎':'target','◉':'chart','▦':'layers','✓':'check','!':'alert','\u25a4':'book','\u25a6':'layers','\u2667':'users','\u25ce':'target'};
  const MENU_ICON_KEY={'Aplikasi SIMAS':'external','Aplikasi SIBAKAD':'external','Banding Nilai':'swap','Mahasiswa Perlu Bantuan':'flag','Ketercapaian CPL':'target','Ketercapaian CPMK':'chart','Ketercapaian Sub-CPMK':'chart','Dashboard':'dashboard','Data Dosen':'user','Data Mahasiswa':'users','Tahun Akademik':'calendar','Semester':'calendar','Kurikulum':'layers','Profil Lulusan':'grad','CPL':'target','Pemetaan CPL–Mata Kuliah':'layers','Penugasan Tim Dosen':'users','Persetujuan Kurikulum & Pemetaan':'check','Standar OBE':'settings','Laporan Ketercapaian CPL':'file','Laporan Evaluasi Mutu':'file','Laporan Monitoring dan Evaluasi':'activity','Laporan Hasil RTL':'check','Temuan Evaluasi Mutu':'flag','Hasil Penilaian Mahasiswa':'file','Kunci & Riwayat Nilai':'lock','Monitoring dan Evaluasi':'activity','Hasil Tindak Lanjut':'activity','Mata Kuliah Diampu':'book','CPMK & Sub-CPMK':'layers','Input Nilai':'edit','Nilai Akhir':'sigma','Analisis CPMK':'chart','Analisis CPL Mata Kuliah':'chart','Laporan Penilaian':'file','Mata Kuliah Diikuti':'book','Informasi CPL/CPMK/Sub-CPMK':'info','Komponen Penilaian':'file','Capaian Sub-CPMK':'check','Capaian CPMK':'check','Capaian CPL Individu':'check','KHS':'file','Umpan Balik Dosen':'mail','Pengaturan Akun':'settings','Pengaturan Aplikasi':'settings','Peserta Kuliah':'users','Data RPS':'book','Arsip Semester':'archive','Progres Input Nilai':'activity'};
  function groupIconKey(t){t=String(t||'').toLowerCase();if(/kurikulum/.test(t))return 'layers';if(/penugasan/.test(t))return 'users';if(/hasil|riwayat/.test(t))return 'file';if(/ketercapaian|capaian/.test(t))return 'chart';if(/pengaturan/.test(t))return 'settings';return 'folder';}
  function installIconStyles(){
    if($('iconStyle'))return;
    const st=document.createElement('style');st.id='iconStyle';
    st.textContent='.nav-ic,.stat-icon .ic{display:inline-flex;align-items:center;justify-content:center;flex:none}.nav-ic{width:18px;height:18px}.nav-ic svg,.stat-icon svg,.nav-caret svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}#sideMenu .nav-caret{display:inline-flex}#sideMenu .nav-caret svg{width:15px;height:15px;stroke-width:2.2}#sideMenu .nav-lbl{display:inline-flex;align-items:center;gap:9px}.stat-card[role=button]:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(23,54,93,.12)}.stat-card[role=button]{transition:transform .15s,box-shadow .15s}.kpi-total{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;padding:12px 16px;margin:10px 0;border:1px solid #d9e2ec;border-radius:14px;background:#f8fafc}.kpi-total .kpi-label{font-size:13px;color:#475569}.kpi-total .kpi-val{font-size:28px;font-weight:800;color:#17365D;line-height:1.1}.kpi-total .kpi-badge{display:inline-block;padding:4px 12px;border-radius:999px;font-size:12px;font-weight:700}.kpi-total .kpi-ok{background:#dcfce7;color:#166534}.kpi-total .kpi-bad{background:#fee2e2;color:#991b1b}.kpi-total .kpi-grade{font-size:13px;font-weight:700;color:#17365D}.kpi-total .kpi-thr{margin-left:auto;font-size:13px;color:#64748b}';
    document.head.appendChild(st);
  }
  function svgIcon(key){
    const k=ICONS[key]?key:(ICON_ALIAS[key]||null);
    if(!k||!ICONS[k])return null;
    const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
    s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML=ICONS[k];return s;
  }
  function navIcon(key){installIconStyles();const sp=document.createElement('span');sp.className='nav-ic';const s=svgIcon(key||'dot');if(s)sp.appendChild(s);return sp;}

  function renderMenu(items){
    items=(items||[]).filter(function(n){return n!=='Aplikasi SIBAKAD'&&(APP_MENU_SHOW.SIMAS||n!=='Aplikasi SIMAS');});
    if(APP_MENU_SHOW.SIBAKAD&&currentUser&&SIBAKAD_ROLES.indexOf(String(currentUser.role||'').toUpperCase())>=0)items.push('Aplikasi SIBAKAD');
    const menu=$('sideMenu'); menu.textContent='';
    if(!$('navGroupStyle')){const st=document.createElement('style');st.id='navGroupStyle';
      st.textContent='#sideMenu .nav-group{width:100%;font-weight:700;justify-content:space-between}#sideMenu .nav-group .nav-caret{margin-left:auto;font-size:11px;transition:transform .15s}#sideMenu .nav-group.open .nav-caret{transform:rotate(90deg)}#sideMenu .nav-sub-wrap{display:none}#sideMenu .nav-sub-wrap.open{display:block}#sideMenu .nav-sub-wrap .nav-item{padding-left:34px;font-size:.95em}';
      document.head.appendChild(st);}
    const menuIcons={'Aplikasi SIMAS':'↗','Aplikasi SIBAKAD':'↗','Banding Nilai':'⇄','Mahasiswa Perlu Bantuan':'⚑','Ketercapaian CPL':'◎','Ketercapaian CPMK':'◉','Ketercapaian Sub-CPMK':'◌','Dashboard':'▦','Data Dosen':'♙','Data Mahasiswa':'♧','Tahun Akademik':'◷','Semester':'◫','Kurikulum':'▤','Profil Lulusan':'♧','CPL':'◎','Pemetaan CPL–Mata Kuliah':'▦','Penugasan Tim Dosen':'♟','Persetujuan Kurikulum & Pemetaan':'✓','Standar OBE':'⚙','Laporan Ketercapaian CPL':'▥','Laporan Evaluasi Mutu':'▣','Laporan Monitoring dan Evaluasi':'▤','Laporan Hasil RTL':'✓','Temuan Evaluasi Mutu':'⚑','Hasil Penilaian Mahasiswa':'▧','Kunci & Riwayat Nilai':'◈','Monitoring dan Evaluasi':'↗','Hasil Tindak Lanjut':'◷','Mata Kuliah Diampu':'▤','CPMK & Sub-CPMK':'⌘','Input Nilai':'✎','Nilai Akhir':'∑','Analisis CPMK':'◉','Analisis CPL Mata Kuliah':'◎','Laporan Penilaian':'▥','Mata Kuliah Diikuti':'▤','Informasi CPL/CPMK/Sub-CPMK':'ⓘ','Komponen Penilaian':'☷','Capaian Sub-CPMK':'✓','Capaian CPMK':'✓','Capaian CPL Individu':'◎','KHS':'▧','Umpan Balik Dosen':'✉','Pengaturan Akun':'⚙','Pengaturan Aplikasi':'⚙','Peserta Kuliah':'♧','Data RPS':'▤','Arsip Semester':'▨','Progres Input Nilai':'◔'};

    function makeItem(name,isFirst){
      const button=document.createElement('button');
      button.className='nav-item'+(isFirst?' active':'');
      const displayName=name==='KHS'?'Hasil Penilaian':name;
      button.dataset.menuName=displayName;button.dataset.menuKey=name;const tx=document.createElement('span');tx.textContent=displayName;button.append(navIcon(MENU_ICON_KEY[name]||'dot'),tx);
      button.addEventListener('click',()=>{
        if(name==='Aplikasi SIMAS'){openSimasApp();return;}
        if(name==='Aplikasi SIBAKAD'){openSibakadApp();return;}
        menu.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));
        button.classList.add('active');
        const wrap=button.closest('.nav-sub-wrap');
        if(wrap){wrap.classList.add('open');const gh=wrap.previousElementSibling;if(gh)gh.classList.add('open');}
        $('pageTitle').textContent=displayName;
        const isDashboard=name==='Dashboard';
        const isAccounts=name==='Pengaturan Akun';
        $('dashboardContent').classList.toggle('hidden',!isDashboard);
        $('modulePlaceholder').classList.add('hidden');
        $('accountManagement').classList.toggle('hidden',!isAccounts);
        $('moduleWorkspace').classList.toggle('hidden',isDashboard||isAccounts);
        $('moduleTitle').textContent=displayName;
        $('sidebar').classList.remove('open');
        if(isAccounts) loadAccounts();
        else if(isDashboard && currentUser && currentUser.role==='DOSEN'){dosenOverviewCache=null;renderDashboard(appData);}
        else if(!isDashboard) renderModule(name);
      });
      return button;
    }
    const grouped=!!(currentUser&&currentUser.role==='ADMIN');
    if(!grouped){
      const NAV_GROUPS=[{title:'Ketercapaian Pembelajaran',icon:'chart',items:['Ketercapaian CPL','Ketercapaian CPMK','Ketercapaian Sub-CPMK']},{title:'Laporan Evaluasi Mutu',icon:'file',items:['Laporan Monitoring dan Evaluasi','Laporan Hasil RTL']}];const navDone={};
      items.forEach((name,index)=>{
        const ng=NAV_GROUPS.find(g=>g.items.indexOf(name)>=0);
        if(!ng){menu.appendChild(makeItem(name,index===0));return;}
        if(navDone[ng.title])return;navDone[ng.title]=true;
        const its=items.filter(n=>ng.items.indexOf(n)>=0);
        const head=document.createElement('button');head.type='button';head.className='nav-item nav-group';
        const lb=document.createElement('span');lb.className='nav-lbl';lb.append(navIcon(ng.icon),document.createTextNode(ng.title));
        const cr=document.createElement('span');cr.className='nav-caret';cr.appendChild(svgIcon('chevron'));
        head.append(lb,cr);
        const wrap=document.createElement('div');wrap.className='nav-sub-wrap';
        its.forEach(n=>wrap.appendChild(makeItem(n,false)));
        head.addEventListener('click',()=>{const o=!wrap.classList.contains('open');wrap.classList.toggle('open',o);head.classList.toggle('open',o);});
        menu.append(head,wrap);
      });
      return;
    }
    const used={};
    ADMIN_MENU_GROUPS.forEach(g=>{
      const its=g.items.filter(n=>items.indexOf(n)>=0);if(!its.length)return;
      its.forEach(n=>{used[n]=1;});
      if(its.length===1&&g.items.length===1){menu.appendChild(makeItem(its[0],its[0]===items[0]));return;}
      const head=document.createElement('button');head.type='button';head.className='nav-item nav-group';
      const lb=document.createElement('span');lb.className='nav-lbl';lb.append(navIcon(groupIconKey(g.title)),document.createTextNode(g.title));
      const cr=document.createElement('span');cr.className='nav-caret';cr.appendChild(svgIcon('chevron'));
      head.append(lb,cr);
      const wrap=document.createElement('div');wrap.className='nav-sub-wrap';
      its.forEach(n=>wrap.appendChild(makeItem(n,false)));
      head.addEventListener('click',()=>{const o=!wrap.classList.contains('open');wrap.classList.toggle('open',o);head.classList.toggle('open',o);});
      menu.append(head,wrap);
    });
    items.filter(n=>!used[n]).forEach(n=>menu.appendChild(makeItem(n,false)));
  }

  function statCard(label,value,icon,note){
    const card=document.createElement('div'); card.className='stat-card';
    const top=document.createElement('div'); top.className='stat-top';
    const title=document.createElement('span'); title.textContent=label;
    installIconStyles(); const symbol=document.createElement('span'); symbol.className='stat-icon'; const _svg=svgIcon(icon); if(_svg)symbol.appendChild(_svg); else symbol.textContent=icon;
    top.append(title,symbol);
    const val=document.createElement('div'); val.className='stat-value'; val.textContent=value;
    const n=document.createElement('div'); n.className='stat-note'; n.textContent=note||'Data terdaftar dalam sistem';
    card.append(top,val,n); return card;
  }

  function renderDashboard(data){
    const root=$('dashboardContent'); root.textContent='';
    const role=data.user.role;
    if(APP_LOGO.bannerDiDashboard&&APP_LOGO.banner){
      const bi=document.createElement('img');bi.src=APP_LOGO.banner;bi.alt='SIPAKAR - Sistem Informasi Penilaian dan Capaian Pembelajaran';
      bi.style.cssText='display:block;width:100%;max-width:640px;height:auto;margin:0 0 16px;border-radius:14px';root.appendChild(bi);
    }
    if(['ADMIN','KAPRODI','UPM','PIMPINAN'].includes(role)){
      const grid=document.createElement('div'); grid.className='stats-grid';
      [['Dosen','Dosen Homebase','user','Data Dosen','Lihat daftar dosen \u2192'],['Mahasiswa','Mahasiswa','users','Data Mahasiswa','Lihat daftar mahasiswa \u2192'],['MataKuliah','Mata Kuliah','book','Kurikulum','Lihat kurikulum \u2192'],['CPL','CPL','target','CPL','Lihat daftar CPL \u2192']].forEach(item=>{const c=statCard(item[1],data.counts[item[0]]||0,item[2],item[4]);if(role==='ADMIN')makeClickable(c,'Buka '+item[3],()=>openMenuByName(item[3]));grid.appendChild(c);});
      root.appendChild(grid);
    }
    const panel=document.createElement('div'); panel.className='panel';
    const h=document.createElement('h3');
    const p=document.createElement('p'); p.className='muted';
    const messages={
      ADMIN:['Dashboard Admin Program Studi','Kelola data akademik, akun pengguna, kurikulum, CPL, pemetaan CPL–mata kuliah, dan penugasan Tim Dosen.'],
      KAPRODI:['Dashboard Ketua Program Studi','Tetapkan standar CPL, verifikasi kurikulum/pemetaan, dan pantau ketercapaian seluruh CPL yang dibebankan pada mata kuliah.'],
      UPM:['Dashboard Unit Penjaminan Mutu','Pantau hasil OBE, catat temuan evaluasi, susun rencana tindak lanjut, dan verifikasi efektivitas perbaikan.'],
      PIMPINAN:['Dashboard Pimpinan','Pantau ketercapaian CPL, CPMK, dan Sub-CPMK, mahasiswa yang perlu bantuan, progres input nilai, serta hasil monitoring dan tindak lanjut. Akses khusus lihat (tidak dapat mengubah data).'],
      DOSEN:['Dashboard Dosen','Kelola mata kuliah yang ditugaskan. Dosen PJMK menetapkan target CPMK/Sub-CPMK; anggota Tim Dosen melaksanakan penilaian sesuai pembagian tugas.'],
      MAHASISWA:['Dashboard Mahasiswa','Lihat mata kuliah yang diikuti, komponen penilaian, dan capaian pembelajaran Anda.']
    };
    h.textContent=messages[role][0]; p.textContent=messages[role][1]; panel.append(h,p);
    const note=document.createElement('div'); note.className='info-note';
    note.textContent='Standar program studi: target CPL '+data.standards.targetCpl+'%, target mahasiswa '+data.standards.targetMahasiswa+'%, nilai ambang '+data.standards.threshold+'. Target CPMK/Sub-CPMK ditetapkan oleh Dosen PJMK pada masing-masing mata kuliah.';
    panel.appendChild(note);
    if(role!=='ADMIN')root.appendChild(panel);   // dashboard Admin: panel teks dihapus
    if(role==='DOSEN'){renderDosenDashboard(root);renderDashboardDosenExtra(root);}
    if(['ADMIN','KAPRODI','UPM','PIMPINAN'].includes(role))renderDashboardCplRadar(root);
    if(role==='MAHASISWA')renderDashboardMahasiswa(root);
  }

  /* ---------- DASHBOARD MAHASISWA: ringkasan nilai, IP, CPL, dan mata kuliah yang perlu perhatian ---------- */
  function renderDashboardMahasiswa(root){
    const wrap=el('div');wrap.style.marginTop='16px';root.appendChild(wrap);wrap.textContent='Memuat ringkasan akademik Anda...';
    callCached('apiGetStudentPortal',[sessionToken],60000,d=>{
      wrap.textContent='';
      const courses=d.courses||[],thr=Number(d.threshold);
      if(!courses.length){wrap.appendChild(el('div','info-note','Anda belum terdaftar pada kelas mana pun. Hubungi Admin Prodi.'));return;}
      const num=v=>typeof v==='number'&&isFinite(v);
      let sks=0,mutu=0,sksNilai=0,dinilai=0;
      const attention=[];
      courses.forEach(c=>{
        const s=Number(c.sks)||0;sks+=s;
        const has=Object.prototype.hasOwnProperty.call(KHS_MUTU,c.huruf||'');
        if(has){mutu+=KHS_MUTU[c.huruf]*s;sksNilai+=s;}
        if(num(c.total))dinilai++;
        const cp=(c.cpmk||[]).filter(x=>num(x.nilai)&&x.nilai<thr);
        const sb=[];(c.cpmk||[]).forEach(x=>(x.subs||[]).forEach(y=>{if(num(y.nilai)&&y.nilai<thr)sb.push(y);}));
        const gradeBuruk=['C-','D','E'].indexOf(c.huruf||'')>=0;
        if(cp.length||sb.length||gradeBuruk)attention.push({c:c,cp:cp,sb:sb,gradeBuruk:gradeBuruk});
      });
      const ip=sksNilai>0?mutu/sksNilai:null;
      const unread=courses.reduce((n,c)=>n+(c.umpanBalik||[]).filter(f=>!f.dibaca).length,0);
      const grid=el('div','stats-grid');
      grid.appendChild(statCard('Mata kuliah diikuti',courses.length,'book',fmtSks(sks)+' SKS diprogram'));
      grid.appendChild(statCard('Sudah dinilai',dinilai+' / '+courses.length,'target','mata kuliah dengan nilai masuk'));
      grid.appendChild(statCard('IP sementara',ip===null?'—':fmt2(ip),'chart','dari mata kuliah yang sudah bernilai'));
      grid.appendChild(statCard('Perlu perhatian',attention.length,'!','nilai C-/D/E atau CPMK/Sub-CPMK di bawah '+thr));
      wrap.appendChild(grid);
      if(unread){const n=el('div','info-note','✉ Anda memiliki '+unread+' pesan umpan balik dari dosen yang belum dibaca. Buka menu Umpan Balik Dosen.');n.style.marginTop='12px';wrap.appendChild(n);}
      /* CPL individu */
      const avg=[];for(let i=0;i<9;i++){const v=courses.map(c=>(c.cpl||[])[i]).filter(num);avg.push(v.length?v.reduce((a,b)=>a+b,0)/v.length:null);}
      wrap.appendChild(el('h4',null,'Capaian CPL Anda'));
      if(!avg.some(v=>v!==null))wrap.appendChild(el('p','muted','Belum ada nilai yang masuk, sehingga capaian CPL belum dapat dihitung.'));
      else{
        const box=el('div');box.style.cssText='height:340px;max-width:560px';const cv=el('canvas');box.appendChild(cv);wrap.appendChild(box);drawObeSpider(cv,avg,'Capaian CPL Anda');
        const low=avg.map((v,i)=>({n:i+1,v:v})).filter(x=>x.v!==null&&x.v<thr);
        wrap.appendChild(el('p','muted',low.length?'CPL di bawah nilai ambang '+thr+': '+low.map(x=>'CPL'+x.n+' ('+fmt2(x.v)+')').join(', ')+'.':'Seluruh CPL yang sudah terukur berada pada atau di atas nilai ambang '+thr+'.'));
      }
      /* Mata kuliah perlu perhatian */
      wrap.appendChild(el('h4',null,'Mata kuliah yang perlu perhatian'));
      if(!attention.length)wrap.appendChild(el('p','muted','Tidak ada. Nilai dan capaian CPMK/Sub-CPMK Anda saat ini sudah memenuhi nilai ambang.'));
      else{
        const lst=l=>l.length?l.map(x=>x.kode+' ('+fmt2(x.nilai)+')').join(', '):'—';
        const tw=el('div','table-wrap');
        tw.appendChild(obeTable(['Mata Kuliah','Semester','Total','Huruf','CPMK di bawah ambang','Sub-CPMK di bawah ambang'],attention.map(a=>[a.c.kode+' - '+a.c.nama,a.c.semester,a.c.total,a.c.huruf||'—',lst(a.cp),lst(a.sb)])));
        wrap.appendChild(tw);
        wrap.appendChild(el('p','muted','Disarankan berkonsultasi dengan dosen pengampu atau pembimbing akademik untuk remedial atau pengayaan.'));
      }
      const act=el('div','form-actions');
      [['Mata Kuliah Diikuti','Lihat mata kuliah'],['Capaian CPMK','Capaian CPMK'],['Hasil Penilaian','Hasil penilaian / KHS']].forEach(x=>{const b=mkBtn(x[1],'secondary-btn');b.onclick=()=>tmnGoMenu(x[0]==='Hasil Penilaian'?'KHS':x[0]);act.appendChild(b);});
      wrap.appendChild(act);
    },e=>{wrap.textContent=serverError(e);});
  }


  /* ---------- MENU "Progres Input Nilai" (UPM/Kaprodi): progres seluruh mata kuliah x kelas, dengan filter periode ---------- */
  function renderProgresInputNilai(){
    const ui=moduleRoot('Progres Input Nilai','Pantau progres input nilai seluruh mata kuliah dan kelas, per tahun akademik dan semester (aktif maupun nonaktif).');
    renderDashboardUpm(ui.root);
  }
  function renderDashboardUpm(root){
    const grid=document.createElement('div');grid.className='stats-grid';
    const panel=document.createElement('div');panel.className='panel';
    const scopeBar=document.createElement('div');scopeBar.className='muted';scopeBar.style.cssText='margin:0 0 8px;font-weight:600';
    root.append(scopeBar,grid,panel);
    grid.textContent='Memuat progres input nilai...';
    callServer('apiGetUpmProgress',[sessionToken],d=>{
      grid.textContent='';
      const items=d.items||[],taList=d.tahunAkademik||[],semList=d.semesters||[];
      if(!items.length){panel.textContent='Belum ada kelas yang memiliki peserta.';return;}

      const h=document.createElement('h3');h.textContent='Progres Input Nilai per Mata Kuliah dan Kelas';h.style.margin='0';
      const head=document.createElement('div');head.className='section-heading';
      const eyeBtn=document.createElement('button');eyeBtn.type='button';eyeBtn.className='secondary-btn';
      eyeBtn.style.cssText='display:inline-flex;align-items:center;gap:6px;padding:6px 12px';
      const EYE_ON='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
      const EYE_OFF='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 1 12 1 12a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
      head.append(h,eyeBtn);
      const body=document.createElement('div');
      const p=document.createElement('p');p.className='muted';
      p.textContent='Progres = nilai yang sudah diinput dibanding yang seharusnya (mahasiswa × instrumen). Mata kuliah tanpa instrumen dihitung 0%. Kartu di atas mengikuti filter periode. Untuk semester nonaktif, angka diambil dari snapshot yang dibuat saat nilai dikunci atau semester diarsipkan; bila belum ada snapshot, dihitung dari instrumen saat ini.';

      /* filter */
      const bar=document.createElement('div');bar.style.cssText='display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;margin:8px 0';
      function mkField(label,opts){
        const w=document.createElement('div');w.style.cssText='display:flex;flex-direction:column;gap:4px;min-width:170px';
        const l=document.createElement('label');l.textContent=label;l.className='muted';l.style.fontSize='12px';
        const sel=document.createElement('select');
        (opts||[]).forEach(o=>{const op=document.createElement('option');op.value=o[0];op.textContent=o[1];sel.appendChild(op);});
        w.append(l,sel);bar.appendChild(w);return sel;
      }
      const fStatus=mkField('Status periode',[['aktif','Aktif'],['nonaktif','Nonaktif'],['semua','Aktif & nonaktif']]);
      const fTa=mkField('Tahun akademik',[]);
      const fSem=mkField('Semester',[]);
      const fProg=mkField('Progres',[['all','Semua'],['belum','Belum dimulai'],['jalan','Berjalan'],['selesai','Selesai (100%)']]);
      const sumTitle=document.createElement('h4');sumTitle.textContent='Ringkasan per Periode (Tahun Akademik dan Semester)';sumTitle.style.margin='12px 0 6px';
      const sumHolder=document.createElement('div');
      const detTitle=document.createElement('h4');detTitle.textContent='Rincian per Mata Kuliah dan Kelas';detTitle.style.margin='14px 0 6px';
      const holder=document.createElement('div');holder.className='table-wrap';
      body.append(p,bar,sumTitle,sumHolder,detTitle,holder);
      panel.append(head,body);
      let tableShown=true;
      function syncEye(){
        body.style.display=tableShown?'':'none';
        eyeBtn.innerHTML=(tableShown?EYE_ON:EYE_OFF)+'<span>'+(tableShown?'Sembunyikan tabel':'Tampilkan tabel')+'</span>';
        eyeBtn.title=tableShown?'Klik untuk menyembunyikan tabel':'Klik untuk menampilkan tabel';
        eyeBtn.setAttribute('aria-label',eyeBtn.title);eyeBtn.setAttribute('aria-pressed',String(tableShown));
      }
      eyeBtn.onclick=()=>{tableShown=!tableShown;syncEye();};
      syncEye();

      const inStatus=a=>fStatus.value==='semua'||(fStatus.value==='aktif'?a:!a);
      function setOptions(sel,opts,keep){
        const old=sel.value;sel.textContent='';
        opts.forEach(o=>{const op=document.createElement('option');op.value=o[0];op.textContent=o[1];sel.appendChild(op);});
        sel.value=opts.some(o=>o[0]===old)?old:'';
      }
      function fillTa(){
        const used={};items.forEach(x=>{if(inStatus(x.aktif))used[x.taId]=true;});
        setOptions(fTa,[['','Semua tahun akademik']].concat(taList.filter(t=>used[t.id]).map(t=>[t.id,t.nama])));
      }
      function fillSem(){
        const used={};items.forEach(x=>{if(inStatus(x.aktif))used[x.semId]=true;});
        const taName={};taList.forEach(t=>{taName[t.id]=t.nama;});
        setOptions(fSem,[['','Semua semester']].concat(semList.filter(sm=>used[sm.id]&&(!fTa.value||sm.taId===fTa.value))
          .map(sm=>[sm.id,sm.nama+(fTa.value?'':' ('+(taName[sm.taId]||'-')+')')+(sm.aktif?'':' - nonaktif')])));
      }
      const scope=()=>items.filter(x=>inStatus(x.aktif)&&(!fTa.value||x.taId===fTa.value)&&(!fSem.value||x.semId===fSem.value));

      function drawCards(rows){
        grid.textContent='';
        const n=rows.length,mkSeen={};rows.forEach(x=>{mkSeen[x.mkId+'|'+x.semId]=true;});
        const avg=n?Math.round(rows.reduce((t,x)=>t+x.progress,0)/n):0;
        const lengkap=rows.filter(x=>x.progress>=100).length,berjalan=rows.filter(x=>x.progress>0&&x.progress<100).length,belum=rows.filter(x=>x.progress===0).length;
        [['Rata-rata Progres Nilai',(n?avg:0)+'%','∑','Dari '+Object.keys(mkSeen).length+' mata kuliah / '+n+' kelas'],
         ['Kelas Selesai',lengkap,'✓','Progres 100%'],
         ['Kelas Berjalan',berjalan,'◔','Sebagian nilai sudah diinput'],
         ['Belum Dimulai',belum,'○','Belum ada nilai atau instrumen']
        ].forEach(i=>grid.appendChild(statCard(i[0],i[1],i[2],i[3])));
      }
      function drawTable(rowsScope){
        const f=fProg.value;
        const rows=rowsScope.filter(x=>f==='all'||(f==='belum'&&x.progress===0)||(f==='jalan'&&x.progress>0&&x.progress<100)||(f==='selesai'&&x.progress>=100));
        holder.textContent='';
        if(!rows.length){holder.textContent='Tidak ada data untuk filter ini.';return;}
        const t=obeTable(['No','Kode','Mata Kuliah','Tahun Akademik / Semester','Kelas','PJMK','Mhs','Instrumen','Progres nilai','Detail'],
          rows.map((x,i)=>[i+1,x.kode,x.nama,(x.ta||'-')+' / '+x.semester+(x.aktif?'':' (nonaktif)')+(x.snap?' · snapshot '+x.snap:''),x.kelas,x.pjmk||'—',x.mahasiswa,x.instrumen,x.progress+'%','']));
        Array.from(t.tBodies[0].rows).forEach((tr,i)=>{
          const x=rows[i],td=tr.cells[tr.cells.length-2],dc=tr.cells[tr.cells.length-1];td.textContent='';dc.textContent='';
          const wrap=document.createElement('div');wrap.style.cssText='display:flex;align-items:center;gap:8px;min-width:140px';
          const track=document.createElement('div');track.style.cssText='flex:1;height:8px;border-radius:4px;background:#e2e8f0;overflow:hidden';
          const fill=document.createElement('div');
          fill.style.cssText='height:100%;width:'+x.progress+'%;background:'+(x.progress>=100?'#0F9D8A':x.progress>0?'#E0A526':'#D64545');
          track.appendChild(fill);
          const tx=document.createElement('span');tx.textContent=x.progress+'%';
          wrap.append(track,tx);td.appendChild(wrap);
          const db=mkBtn(x.progress>=100?'Lihat':'Detail','secondary-btn');db.style.padding='4px 10px';db.onclick=()=>showDetail(x);dc.appendChild(db);
        });
        holder.appendChild(t);
      }
      function showDetail(x){
        const old=document.getElementById('progDetailModal');if(old)old.remove();
        const ov=document.createElement('div');ov.id='progDetailModal';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
        ov.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
        const card=document.createElement('div');card.style.cssText='background:#fff;color:#1e293b;border-radius:16px;max-width:820px;width:100%;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.3);display:grid;gap:12px;max-height:90vh;overflow:auto';
        const h4=document.createElement('h4');h4.style.margin='0';h4.textContent=x.kode+' - '+x.nama+' | Kelas '+x.kelas+' | '+(x.ta||'-')+' / '+x.semester;
        const content=document.createElement('div');content.textContent='Memuat rincian...';
        const close=mkBtn('Tutup','secondary-btn');
        const onKey=e=>{if(e.key==='Escape')shut();};
        function shut(){ov.remove();document.removeEventListener('keydown',onKey);}
        document.addEventListener('keydown',onKey);close.onclick=shut;ov.addEventListener('click',e=>{if(e.target===ov)shut();});
        card.append(h4,content,close);ov.appendChild(card);document.body.appendChild(ov);
        callServer('apiGetProgressDetail',[sessionToken,{mkId:x.mkId,semId:x.semId,kelasId:x.kelasId}],d=>{
          content.textContent='';
          const p1=document.createElement('p');p1.style.margin='0 0 8px';
          let t1='Dihitung dari data nilai saat ini: '+d.terisi+' dari '+d.seharusnya+' nilai terisi ('+d.progressLive+'%), '+d.mahasiswa+' mahasiswa, '+d.instrumen+' instrumen.';
          if(x.snap&&d.progressLive!==x.progress)t1+=' Angka di tabel ('+x.progress+'%) berasal dari snapshot '+x.snap+'. Kunci ulang mata kuliah ini (atau simpan nilai lagi) untuk memperbarui snapshot.';
          p1.textContent=t1;content.appendChild(p1);
          if(d.tidakBerbobot&&d.tidakBerbobot.length){
            const nb=document.createElement('div');nb.className='info-note';
            nb.textContent='Tidak dihitung dalam progres: instrumen berikut tercantum pada Sub-CPMK tetapi komponennya tidak berbobot pada Sub-CPMK itu sehingga tidak dapat diisi: '+d.tidakBerbobot.map(q=>q.instrumen+(q.komponen?' ('+q.komponen+')':'')+' pada '+q.sub).join('; ')+'. PJMK dapat merapikannya di menu CPMK & Sub-CPMK (hapus Sub-CPMK itu dari instrumen, atau beri bobot pada komponennya).';
            content.appendChild(nb);
          }
          if(!d.pasangan.length){const ok=document.createElement('div');ok.className='info-note';ok.style.marginTop='8px';ok.textContent='Semua komponen penilaian berbobot sudah terisi untuk seluruh mahasiswa.';content.appendChild(ok);return;}
          const h5=document.createElement('h5');h5.textContent='Komponen penilaian dan Sub-CPMK yang belum lengkap';h5.style.margin='8px 0 4px';
          const w1=document.createElement('div');w1.className='table-wrap';
          w1.appendChild(obeTable(['Komponen','Sub-CPMK','Terisi','Belum dinilai','Contoh NIM yang kosong'],
            d.pasangan.map(q=>[q.instrumen,q.sub,q.terisi+' / '+q.seharusnya,q.jumlahKurang,q.contoh.join(', ')+(q.jumlahKurang>q.contoh.length?', ...':'')])));
          content.append(h5,w1);
          if(d.mahasiswaKurang.length){
            const h6=document.createElement('h5');h6.textContent='Mahasiswa dengan nilai paling belum lengkap ('+d.jumlahMahasiswaKurang+' mahasiswa)';h6.style.margin='12px 0 4px';
            const w2=document.createElement('div');w2.className='table-wrap';
            w2.appendChild(obeTable(['NIM','Nama','Nilai kosong'],d.mahasiswaKurang.map(m=>[m.nim,m.nama,m.kosong])));
            content.append(h6,w2);
          }
        },e=>{content.textContent=serverError(e);});
      }
      function drawScope(rows){
        const st={semua:'Aktif & nonaktif',aktif:'Hanya periode aktif',nonaktif:'Hanya periode nonaktif'}[fStatus.value]||'';
        const ta=fTa.value?fTa.options[fTa.selectedIndex].text:'Semua tahun akademik';
        const sm=fSem.value?fSem.options[fSem.selectedIndex].text:'Semua semester';
        scopeBar.textContent='Cakupan kartu: '+st+' · '+ta+' · '+sm;
      }
      function drawSummary(rows){
        sumHolder.textContent='';
        const g={};
        rows.forEach(x=>{const o=g[x.semId]||(g[x.semId]={ta:x.ta,semester:x.semester,aktif:x.aktif,n:0,sum:0,mk:{}});o.n++;o.sum+=x.progress;o.mk[x.mkId]=1;});
        const arr=Object.keys(g).map(k=>g[k]).sort((a,b)=>a.ta<b.ta?1:a.ta>b.ta?-1:(a.semester<b.semester?-1:1));
        if(!arr.length){sumHolder.textContent='Tidak ada data untuk filter ini.';return;}
        const w=document.createElement('div');w.className='table-wrap';
        w.appendChild(obeTable(['Tahun Akademik','Semester','Status periode','Mata Kuliah','Kelas','Rata-rata progres'],
          arr.map(o=>[o.ta||'-',o.semester,o.aktif?'Aktif':'Nonaktif',Object.keys(o.mk).length,o.n,Math.round(o.sum/o.n)+'%'])));
        sumHolder.appendChild(w);
      }
      function refresh(){const rows=scope();drawScope(rows);drawCards(rows);drawSummary(rows);drawTable(rows);}
      fStatus.onchange=()=>{fillTa();fillSem();refresh();};
      fTa.onchange=()=>{fillSem();refresh();};
      fSem.onchange=refresh;
      fProg.onchange=()=>drawTable(scope());
      fillTa();fillSem();refresh();
    },e=>{grid.textContent='';panel.textContent=serverError(e);});
  }

  /* ---------- DASHBOARD DOSEN (tambahan): grafik progres nilai + daftar bobot penilaian belum 100% ---------- */
  let dashDosenChart=null;
  function renderDashboardDosenExtra(root){
    const isNum=v=>v!==null&&v!==undefined&&v!==''&&isFinite(Number(v));
    const chartPanel=document.createElement('div');chartPanel.className='panel';
    const warnPanel=document.createElement('div');warnPanel.className='panel';
    root.append(chartPanel,warnPanel);
    getDosenOverviewCached(list=>{
      list=list||[];
      if(!list.length){chartPanel.remove();warnPanel.remove();return;}
      const h1=document.createElement('h3');h1.textContent='Progres Input Nilai per Mata Kuliah';
      const p1=document.createElement('p');p1.className='muted';
      p1.textContent='Persentase nilai yang sudah diinput dibanding yang seharusnya (mahasiswa × instrumen). Hijau = lengkap, kuning = sedang berjalan, merah/kosong = belum dimulai atau belum ada instrumen penilaian.';
      const box=document.createElement('div');
      box.style.cssText='position:relative;height:'+Math.max(220,list.length*44+80)+'px;max-width:900px;margin:8px auto 0';
      const cv=document.createElement('canvas');box.appendChild(cv);
      chartPanel.append(h1,p1,box);
      if(typeof Chart==='undefined'){box.textContent='Library grafik belum dimuat. Muat ulang halaman.';}
      else{
        if(dashDosenChart){dashDosenChart.destroy();dashDosenChart=null;}
        const labels=list.map(o=>o.kode+' ('+o.peran+')');
        const vals=list.map(o=>isNum(o.progress)?Number(o.progress):0);
        const colors=list.map(o=>!isNum(o.progress)||Number(o.progress)===0?'#D64545':Number(o.progress)>=100?'#0F9D8A':'#E0A526');
        dashDosenChart=new Chart(cv,{type:'bar',
          data:{labels:labels,datasets:[{label:'Progres nilai (%)',data:vals,backgroundColor:colors,borderRadius:4}]},
          options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,
            scales:{x:{min:0,max:100,ticks:{callback:v=>v+'%'},grid:{color:'#e2e8f0'}},y:{grid:{display:false}}},
            plugins:{legend:{display:false},
              tooltip:{callbacks:{
                title:items=>items.length?list[items[0].dataIndex].nama:'',
                label:ctx=>{const o=list[ctx.dataIndex];return !isNum(o.progress)?'Belum ada instrumen / peserta':'Progres: '+o.progress+'% | Mhs: '+o.mahasiswa+' | Kelas: '+(o.kelas||'—');}
              }}}}});
      }
      const h2=document.createElement('h3');h2.textContent='Perlu Perhatian: Bobot Penilaian Belum 100%';
      warnPanel.appendChild(h2);
      const dataLama=list.some(o=>o.komponenTotal===undefined);
      const belum100=list.filter(o=>o.komponenTotal!==undefined&&Number(o.komponenTotal)!==100);
      if(dataLama){
        const w=document.createElement('div');w.className='info-note';
        w.textContent='Server belum mengirim data bobot penilaian (versi server di web app kemungkinan masih lama). Tempel kode GS terbaru lalu Deploy > Manage deployments > Edit > Versi baru.';
        warnPanel.appendChild(w);
      }else if(!belum100.length){
        const ok=document.createElement('div');ok.className='info-note';
        ok.textContent='✓ Semua mata kuliah Anda sudah memiliki total bobot penilaian 100%.';
        warnPanel.appendChild(ok);
      }else{
        const p2=document.createElement('p');p2.className='muted';
        p2.textContent='Mata kuliah berikut belum memiliki total bobot komponen penilaian tepat 100%. Perbaiki melalui menu CPMK & Sub-CPMK (khusus PJMK).';
        const tw=document.createElement('div');tw.className='table-wrap';
        tw.appendChild(obeTable(['Kode','Mata Kuliah','Peran','Total Bobot','Kekurangan / Kelebihan','Tindakan'],
          belum100.map(o=>{
            const t=Number(o.komponenTotal)||0,d=Math.round((100-t)*100)/100;
            return [o.kode,o.nama,o.peran,t+'%',d>0?'Kurang '+d+'%':'Lebih '+Math.abs(d)+'%',
              o.peran==='PJMK'?'Atur komponen penilaian':'Hubungi PJMK'];
          })));
        warnPanel.append(p2,tw);
      }
    },e=>{chartPanel.remove();warnPanel.remove();});
  }

  /* Dashboard Dosen: ringkasan mata kuliah yang diampu pada semester aktif, progres input nilai, dan status penilaian. */
  function renderDosenDashboard(root){
    const wrap=document.createElement('div');root.appendChild(wrap);
    wrap.appendChild(el('div','muted','Memuat mata kuliah yang Anda ampu...'));
    getDosenOverviewCached(list=>{
      wrap.textContent='';
      list=list||[];
      const kelasIds={};let peserta=0,pjmk=0,totW=0,sumW=0;
      list.forEach(o=>{(o.kelasList||[]).forEach(k=>{kelasIds[k.id]=true;});peserta+=Number(o.mahasiswa)||0;if(o.peran==='PJMK')pjmk++;const w=(o.kelasList&&o.kelasList.length)||1;totW+=w;sumW+=((o.progress===null||o.progress===undefined)?0:(Number(o.progress)||0))*w;});
      const avg=totW?Math.round(sumW/totW):null;
      const grid=document.createElement('div');grid.className='stats-grid';
      grid.appendChild(statCard('Mata Kuliah Diampu',list.length,'\u25a4','Semester aktif ('+pjmk+' sebagai PJMK)'));
      grid.appendChild(statCard('Kelas',Object.keys(kelasIds).length,'\u25a6','Kelas yang Anda ampu'));
      grid.appendChild(statCard('Peserta Kuliah',peserta,'\u2667','Total mahasiswa pada seluruh kelas'));
      grid.appendChild(statCard('Progres Input Nilai',avg===null?'-':avg+'%','\u25ce',avg===null?'Belum ada komponen penilaian':'Dari '+list.length+' MK / '+totW+' kelas (MK tanpa instrumen = 0%)'));
      wrap.appendChild(grid);

      const panel=document.createElement('div');panel.className='panel';
      const head=document.createElement('div');head.className='section-heading';
      const hw=document.createElement('div');hw.append(el('h3',null,'Mata Kuliah Semester Aktif'),el('p','muted','Mata kuliah yang Anda ampu beserta progres input nilai dan status penilaiannya.'));
      const acts=document.createElement('div');acts.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
      const b1=mkBtn('Input Nilai','primary-btn');b1.onclick=()=>openMenuByName('Input Nilai');acts.appendChild(b1);
      if(pjmk){const b2=mkBtn('CPMK & Sub-CPMK','secondary-btn');b2.onclick=()=>openMenuByName('CPMK & Sub-CPMK');acts.appendChild(b2);}
      head.append(hw,acts);panel.appendChild(head);
      if(!list.length){
        panel.appendChild(el('div','info-note','Belum ada penugasan mata kuliah pada semester aktif. Hubungi Admin Program Studi jika seharusnya sudah ada.'));
        wrap.appendChild(panel);return;
      }
      const t=document.createElement('table');t.className='accounts-table tbl-clean';
      const hr=document.createElement('tr');['No','Kode MK','Mata Kuliah','Semester','Kelas','Peran','Mahasiswa','Progres Input Nilai','Status Penilaian'].forEach(x=>hr.appendChild(el('th',null,x)));
      const th=document.createElement('thead');th.appendChild(hr);t.appendChild(th);
      const tb=document.createElement('tbody');
      list.slice().sort((a,b)=>String(a.kode||'').localeCompare(String(b.kode||''),'id',{numeric:true})).forEach((o,i)=>{
        const tr=document.createElement('tr');
        const add=txt=>{const td=document.createElement('td');td.textContent=txt;tr.appendChild(td);return td;};
        add(String(i+1));add(o.kode||'');add(o.nama||'');add(o.semester||'');add(o.kelas||'-');
        const pe=document.createElement('td');pe.appendChild(pill(o.peran==='PJMK'?'Aktif':'Disetujui'));pe.firstChild.textContent=o.peran||'-';tr.appendChild(pe);
        add(String(o.mahasiswa||0)).style.textAlign='center';
        const pg=document.createElement('td');
        if(o.progress===null||o.progress===undefined){pg.textContent='-';pg.style.textAlign='center';}
        else{
          const bar=document.createElement('div');bar.style.cssText='height:8px;border-radius:99px;background:#e2e8f0;overflow:hidden;min-width:90px';
          const fill=document.createElement('div');fill.style.cssText='height:100%;width:'+Math.max(0,Math.min(100,o.progress))+'%;background:'+(o.progress>=100?'#0F9D8A':o.progress>=50?'#14B8A4':'#D19A06');bar.appendChild(fill);
          const lb=document.createElement('div');lb.style.cssText='font-size:12px;margin-top:3px;text-align:center';lb.textContent=o.progress+'%';
          pg.append(bar,lb);
        }
        tr.appendChild(pg);
        const st=document.createElement('td');const gate=o.gate||{};
        const b=pill(gate.open===false?'Ditolak':'Aktif');b.textContent=gate.status||(gate.open===false?'Ditutup':'Terbuka');if(gate.note)b.title=gate.note;st.appendChild(b);tr.appendChild(st);
        tb.appendChild(tr);
      });
      t.appendChild(tb);const tw=document.createElement('div');tw.className='table-wrap';tw.appendChild(t);panel.appendChild(tw);
      wrap.appendChild(panel);
    },e=>{wrap.textContent='';wrap.appendChild(el('div','message',serverError(e)));});
  }

  // Gaya bantu: header tabel rata tengah, kolom "No" tidak patah ke bawah.
  (function installTblStyles(){
    if(document.getElementById('tblCleanStyle'))return;
    const st=document.createElement('style');st.id='tblCleanStyle';
    st.textContent='.accounts-table.tbl-clean th{text-align:center;vertical-align:middle}'+
      '.accounts-table.tbl-clean th:first-child{white-space:nowrap;word-break:normal;overflow-wrap:normal;width:56px;min-width:56px}'+
      '.accounts-table.tbl-clean td:first-child{text-align:center}';
    document.head.appendChild(st);
  })();
  let dashRadar=null;
  function renderDashboardCplRadar(root,opts){
    opts=opts||{};
    const panel=document.createElement('div');panel.className=opts.embedded?'':'panel';
    const head=document.createElement('div');head.className='section-heading';
    const hw=document.createElement('div');
    const h=document.createElement('h3');h.textContent='Capaian CPL Program Studi';
    const sub=document.createElement('p');sub.className='muted';sub.textContent='Garis hijau menunjukkan capaian rata-rata tiap CPL; garis merah putus-putus adalah ambang batas. Arahkan kursor atau klik titik untuk melihat detail; klik legenda untuk menyembunyikan garis.';
    hw.append(h,sub);head.appendChild(hw);panel.appendChild(head);
    const form=document.createElement('div');form.className='form-grid';
    const taW=field('Tahun Akademik','dashRadarTa','select'),angW=field('Angkatan','dashRadarAng','select');
    const semW=field('Semester','dashRadarSem','select'),stW=field('Status periode','dashRadarSt','select');
    const resetWrap=document.createElement('div');const resetLabel=document.createElement('label');resetLabel.innerHTML='&nbsp;';const resetBtn=mkBtn('Reset Filter','secondary-btn ghost-btn');resetWrap.append(resetLabel,resetBtn);
    form.append(taW,semW,stW,angW,resetWrap);panel.appendChild(form);
    const ipTile=makeTile('Rata-rata IP'),ipkTile=makeTile('Rata-rata IPK');
    const tiles=document.createElement('div');tiles.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin:12px 0 4px';
    tiles.append(ipTile.el,ipkTile.el);panel.appendChild(tiles);
    const tileNote=document.createElement('details');tileNote.className='muted';tileNote.style.cssText='font-size:12px;margin-bottom:8px';const tnS=document.createElement('summary');tnS.textContent='Cara perhitungan IP dan IPK';tnS.style.cursor='pointer';const tnP=document.createElement('div');tnP.style.marginTop='4px';tnP.textContent='IP = jumlah mutu \u00f7 jumlah SKS yang diprogram pada satu semester. IPK = akumulasi seluruh semester (sampai tahun akademik yang dipilih). Rata-rata dihitung dari seluruh mahasiswa yang sudah memiliki nilai sesuai filter. Filter Semester dan Status periode berlaku untuk IP dan grafik radar CPL; IPK tetap akumulasi seluruh semester sampai tahun akademik yang dipilih.';tileNote.append(tnS,tnP);
    panel.appendChild(tileNote);
    const taSel=taW.querySelector('select'),angSel=angW.querySelector('select'),semSel=semW.querySelector('select'),stSel=stW.querySelector('select');
    taSel.add(new Option('Semua Tahun Akademik',''));angSel.add(new Option('Semua Angkatan',''));
    semSel.add(new Option('Semua Semester',''));
    stSel.add(new Option('Semua (aktif & nonaktif)','semua'));stSel.add(new Option('Aktif','aktif'));stSel.add(new Option('Nonaktif','nonaktif'));
    const summary=document.createElement('div');summary.className='muted';summary.style.margin='8px 0';panel.appendChild(summary);
    const box=document.createElement('div');box.style.cssText='position:relative;height:420px;max-width:760px;margin:0 auto';
    const cv=document.createElement('canvas');box.appendChild(cv);panel.appendChild(box);
    const detail=document.createElement('div');detail.className='info-note';detail.style.marginTop='10px';detail.textContent='Klik titik pada grafik untuk melihat deskripsi CPL.';panel.appendChild(detail);
    root.appendChild(panel);
    let optionsReady=false,seq=0,idx=null,semOpts=[],taNames={};
    const statusOk=a=>stSel.value==='semua'||(stSel.value==='aktif'?a:!a);
    function rebuildSem(){
      const old=semSel.value;semSel.textContent='';semSel.add(new Option('Semua Semester',''));
      semOpts.filter(x=>statusOk(x.aktif)&&(!taSel.value||x.tahunAkademikId===taSel.value)).forEach(x=>{
        semSel.add(new Option(x.name+(taSel.value?'':' ('+(taNames[x.tahunAkademikId]||'-')+')')+(x.aktif?'':' - nonaktif'),x.id));
      });
      semSel.value=Array.from(semSel.options).some(o=>o.value===old)?old:'';
    }
    function scopeSemIds(){
      if(semSel.value){const o={};o[semSel.value]=true;return o;}
      if(stSel.value==='semua'||!semOpts.length)return null;
      const o={};semOpts.forEach(x=>{if(statusOk(x.aktif)&&(!taSel.value||x.tahunAkademikId===taSel.value))o[x.id]=true;});return o;
    }
    function wrapText(s,n){const w=String(s||'').split(/\s+/),out=[];let line='';w.forEach(x=>{if((line+' '+x).trim().length>n){if(line)out.push(line);line=x;}else line=(line+' '+x).trim();});if(line)out.push(line);return out;}
    function draw(d){
      const rek=d.rekap||[];const labels=rek.map(r=>r.kode),values=rek.map(r=>r.capaian===null||r.capaian===undefined?null:Math.max(0,Math.min(100,Number(r.capaian))));
      const thr=Number(d.threshold)||0;
      summary.textContent='';installIconStyles();if(d.total===null||d.total===undefined){summary.textContent='Belum ada nilai pada filter ini.';summary.className='muted';}else{summary.className='kpi-total';summary.style.margin='10px 0';const kl=document.createElement('span');kl.className='kpi-label';kl.textContent='Capaian total berbobot';const kv=document.createElement('span');kv.className='kpi-val';kv.textContent=fmt2(Number(d.total));const ok=/tercapai/i.test(String(d.totalStatus||''))&&!/belum|tidak/i.test(String(d.totalStatus||''));const kb=document.createElement('span');kb.className='kpi-badge '+(ok?'kpi-ok':'kpi-bad');kb.textContent=String(d.totalStatus||'-');summary.append(kl,kv,kb);if(d.totalGrade){const kg=document.createElement('span');kg.className='kpi-grade';kg.textContent='Nilai huruf: '+d.totalGrade;summary.appendChild(kg);}const kt=document.createElement('span');kt.className='kpi-thr';kt.textContent='Ambang batas: '+thr;summary.appendChild(kt);}
      if(typeof opts.onData==='function'){try{opts.onData(d);}catch(err){console.error(err);}}
      if(typeof Chart==='undefined'){box.textContent='Library grafik belum dimuat. Muat ulang halaman.';return;}
      if(dashRadar){dashRadar.destroy();dashRadar=null;}
      dashRadar=new Chart(cv,{type:'radar',
        data:{labels:labels,datasets:[
          {label:'Capaian CPL',data:values,spanGaps:true,fill:true,backgroundColor:'rgba(15,157,138,0.18)',borderColor:'#0F9D8A',borderWidth:2.5,pointBackgroundColor:'#0F9D8A',pointBorderColor:'#fff',pointRadius:5,pointHoverRadius:8},
          {label:'Ambang batas ('+thr+')',data:labels.map(()=>thr),fill:false,borderColor:'#D64545',borderDash:[6,5],borderWidth:2,pointRadius:0,pointHoverRadius:0}
        ]},
        options:{responsive:true,maintainAspectRatio:false,
          interaction:{mode:'index',intersect:false},
          scales:{r:{min:0,max:100,ticks:{stepSize:20,backdropColor:'transparent',font:{size:10}},pointLabels:{font:{size:12,weight:'600'},color:'#334155'},grid:{color:'#e2e8f0'},angleLines:{color:'#e2e8f0'}}},
          plugins:{legend:{position:'bottom',labels:{usePointStyle:true,boxWidth:10}},
            tooltip:{callbacks:{
              title:items=>items.length?labels[items[0].dataIndex]:'',
              label:ctx=>ctx.dataset.label+': '+(ctx.raw===null||ctx.raw===undefined?'Belum ada nilai':Math.round(ctx.raw*100)/100),
              footer:items=>items.length&&rek[items[0].dataIndex]?wrapText(rek[items[0].dataIndex].deskripsi,48):[]
            }}},
          onClick:(evt,els,chart)=>{
            const pts=chart.getElementsAtEventForMode(evt,'nearest',{intersect:false},true);
            if(!pts.length)return;const r=rek[pts[0].index];if(!r)return;
            detail.textContent=r.kode+' | Capaian: '+(r.capaian===null||r.capaian===undefined?'belum ada nilai':r.capaian)+' | Bobot: '+(r.bobot===null||r.bobot===undefined?'-':r.bobot+'%')+' | Status: '+r.status+' | '+(r.deskripsi||'');
          }}});
    }
    function load(){
      const my=++seq;summary.textContent='Memuat capaian CPL...';updateIp();
      const f={};if(taSel.value)f.tahunAkademikId=taSel.value;if(angSel.value)f.angkatan=angSel.value;
      const sc=scopeSemIds();if(sc)f.semIds=Object.keys(sc);
      callServer('apiGetCplAchievementReport',[sessionToken,f],d=>{
        if(my!==seq)return;
        if(!optionsReady){
          const fo=d.filterOptions||{};
          (fo.tahunAkademik||[]).slice().sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'id',{numeric:true})).forEach(t=>taSel.add(new Option(t.name,t.id)));
          (fo.angkatan||[]).slice().sort().forEach(a=>angSel.add(new Option(a,a)));
          (fo.tahunAkademik||[]).forEach(t=>{taNames[t.id]=t.name;});semOpts=fo.semester||[];rebuildSem();
          optionsReady=true;
          taSel.addEventListener('change',()=>{rebuildSem();load();});
          stSel.addEventListener('change',()=>{rebuildSem();load();});
          semSel.addEventListener('change',load);
          angSel.addEventListener('change',load);
        }
        draw(d);
      },e=>{if(my===seq){summary.textContent=serverError(e);if(typeof opts.onError==='function')opts.onError(e);}});
    }
    function makeTile(label){
      const t=document.createElement('div');t.style.cssText='border:1px solid #d9e2ec;border-radius:14px;padding:12px 16px;background:#f8fafc';
      const l=document.createElement('div');l.className='muted';l.textContent=label;l.style.fontSize='13px';
      const v=document.createElement('div');v.style.cssText='font-size:28px;font-weight:800;color:#17365D;line-height:1.25';v.textContent='...';
      const s=document.createElement('div');s.className='muted';s.style.fontSize='12px';
      t.append(l,v,s);
      return {el:t,set:(val,sub)=>{v.textContent=val;s.textContent=sub||'';}};
    }
    function ipStats(d,taName,angk,semScope){
      const sks={};(d.courses||[]).forEach(c=>{sks[c.id]=Number(c.sks)||0;});
      const stud={};
      (d.records||[]).forEach(r=>{
        if(!Object.prototype.hasOwnProperty.call(KHS_MUTU,r.huruf))return;
        if(angk&&String(r.angkatan)!==String(angk))return;
        const c=sks[r.mk]||0,m=KHS_MUTU[r.huruf]*c;
        const s=stud[r.nim]||(stud[r.nim]={terms:{},mutu:0,sks:0});
        if(!taName||String(r.ta||'')<=taName){s.mutu+=m;s.sks+=c;}
        if((!taName||r.ta===taName)&&(!semScope||semScope[r.semId])){const k=(r.ta||'')+'|'+(r.semester||'');const t=s.terms[k]||(s.terms[k]={mutu:0,sks:0});t.mutu+=m;t.sks+=c;}
      });
      let ipSum=0,ipN=0,ipkSum=0,ipkN=0;
      Object.keys(stud).forEach(n=>{const s=stud[n];let has=false;
        Object.keys(s.terms).forEach(k=>{const t=s.terms[k];if(t.sks>0){ipSum+=t.mutu/t.sks;ipN++;has=true;}});
        if(s.sks>0&&has){ipkSum+=s.mutu/s.sks;ipkN++;}
      });
      return {ip:ipN?ipSum/ipN:null,ipN:ipN,ipk:ipkN?ipkSum/ipkN:null,mhs:ipkN};
    }
    function updateIp(){
      if(!idx){ipTile.set('...','Memuat data nilai');ipkTile.set('...','');return;}
      const taName=taSel.value?taSel.options[taSel.selectedIndex].text:'';
      const s=ipStats(idx,taName,angSel.value,scopeSemIds());
      ipTile.set(s.ip===null?'-':fmt2(s.ip),s.ip===null?'Belum ada nilai':'dari '+s.ipN+' IP mahasiswa per semester');
      ipkTile.set(s.ipk===null?'-':fmt2(s.ipk),s.ipk===null?'Belum ada nilai':'dari '+s.mhs+' mahasiswa');
    }
    callCached('apiGetKaprodiResultsIndex',[sessionToken],60000,d=>{idx=d;updateIp();},e=>{ipTile.set('-','Gagal memuat data nilai');ipkTile.set('-','');});
    resetBtn.onclick=()=>{taSel.value='';angSel.value='';stSel.value='semua';rebuildSem();detail.textContent='Klik titik pada grafik untuk melihat deskripsi CPL.';load();};
    load();
  }

  function pill(label){const l=String(label||'');const b=document.createElement('span');b.className='status-badge '+(l==='Aktif'||l==='Disetujui'?'st-ok':l==='Perlu Revisi'?'st-rev':l==='Ditolak'?'st-no':l==='Nonaktif'?'st-none':'st-wait');b.textContent=l;return b;}
  function makeClickable(el,title,fn){el.style.cursor='pointer';el.title=title;el.setAttribute('role','button');el.tabIndex=0;el.onclick=fn;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}};return el;}
  function mkBtn(text,cls){const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=text;return b;}
  function iconActionBtn(kind,title){
    const th={edit:['#0F9D8A','#D9F3EF','#B9E6DF'],trash:['#D64545','#FDE8E8','#F5C2C2'],lock:['#B7791F','#FDF3D7','#F3DDA0'],unlock:['#0F9D8A','#D9F3EF','#B9E6DF']}[kind]||['#334155','#F1F5F9','#E2E8F0'];
    const paths={
      edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>',
      trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
      lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      unlock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>'
    };
    const b=document.createElement('button');b.type='button';b.title=title;b.setAttribute('aria-label',title);
    b.style.cssText='width:36px;height:36px;padding:0;margin:0;border-radius:10px;border:1px solid '+th[2]+';background:'+th[1]+';display:inline-grid;place-items:center;cursor:pointer;box-shadow:none;flex:none';
    b.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="'+th[0]+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[kind]||'')+'</svg>';
    return b;
  }
  function moduleRoot(title,description){
    const root=$('moduleWorkspace'); root.textContent='';
    const panel=document.createElement('div'); panel.className='panel module-page-card'; panel.dataset.moduleTitle=title;
    const h=document.createElement('h3');h.className='module-page-title';h.textContent=title;panel.appendChild(h);
    if(description){const p=document.createElement('p');p.className='muted module-page-description';p.textContent=description;panel.appendChild(p);}
    root.appendChild(panel);return {root,panel};
  }
  function field(label,id,type,value){
    const wrap=document.createElement('div');const l=document.createElement('label');l.textContent=label;
    const input=document.createElement(type==='select'?'select':'input');input.id=id;
    if(type!=='select')input.type=type||'text'; if(value!==undefined)input.value=value;
    wrap.append(l,input);return wrap;
  }
  function addAction(panel,label,handler){const b=document.createElement('button');b.className='primary-btn';b.type='button';b.textContent=label;b.addEventListener('click',handler);panel.appendChild(b);return b;}
  function renderModule(name){
    if(name==='Kurikulum') return renderCurriculum();
    if(['Data Dosen','Data Mahasiswa','Tahun Akademik','Semester','Kurikulum','Profil Lulusan','CPL','Mata Kuliah'].includes(name)) return renderMasterData(name);
    if(name==='Standar OBE') return renderProgramStandards();
    if(name==='Ketercapaian CPL') return renderCplReport();
    if(name==='Banding Nilai') return renderGradeAppeals();
    if(name==='Mahasiswa Perlu Bantuan') return renderSupportList();
    if(name==='Ketercapaian CPMK') return renderLearningReport('cpmk');
    if(name==='Ketercapaian Sub-CPMK') return renderLearningReport('sub');
    if(name==='Mata Kuliah Diampu') return renderDosenCourses();
    if(name==='Input Nilai'){inputNilaiContextCache=null;Object.keys(apiMemo).forEach(k=>{if(k.indexOf('apiGetInputNilaiContext')===0)delete apiMemo[k];});return renderInputNilai();}
    if(name==='Nilai Akhir') return renderNilaiAkhir();
    if(name==='Analisis CPMK') return renderAnalisisCpmk();
    if(name==='Analisis CPL Mata Kuliah') return renderAnalisisCplMk();
    if(name==='Laporan Penilaian') return renderLaporanPenilaian();
    if(name==='Temuan Evaluasi Mutu') return renderMyFindings();
    if(name==='Mata Kuliah Diikuti') return renderMhsCourses();
    if(name==='Informasi CPL/CPMK/Sub-CPMK') return renderMhsInfo();
    if(name==='Komponen Penilaian') return renderMhsKomponen();
    if(name==='Capaian Sub-CPMK') return renderMhsSub();
    if(name==='Capaian CPMK') return renderMhsCpmk();
    if(name==='Capaian CPL Individu') return renderMhsCpl();
    if(name==='KHS') return renderMhsKhs();
    if(name==='Umpan Balik Dosen') return renderMhsFeedback();
    if(name==='Hasil Penilaian Mahasiswa') return renderKaprodiResults();
    if(name==='Kunci & Riwayat Nilai') return renderScoreControl();
    if(name==='Arsip Semester') return renderArsipSemester();
    if(name==='Progres Input Nilai') return renderProgresInputNilai();
    if(name==='Laporan Monitoring dan Evaluasi'||name==='Laporan Evaluasi Mutu') return renderMutuReport('monev');
    if(name==='Laporan Hasil RTL') return renderMutuReport('rtl');
    if(name==='Peserta Kuliah') return renderEnrollment();
    if(name==='CPMK & Sub-CPMK') return renderCpmkManager();
    if(name==='Data RPS') return renderRpsRekap();
    if(name==='Persetujuan Kurikulum & Pemetaan') return renderMappingApprovals();
    if(name==='Monitoring dan Evaluasi') return renderUpmEvaluation();
    if(name==='Hasil Tindak Lanjut') return renderRtlMonitoring();
    if(name==='Pemetaan CPL–Mata Kuliah') return renderMappingSubmission();
    if(name==='Penugasan Tim Dosen') return renderDosenAssignments();
    if(name==='Pengaturan Aplikasi') return renderAppSettings();
    const ui=moduleRoot(name,'Modul ini telah disiapkan pada struktur menu dan hak akses. Form pengelolaan data rinci akan diaktifkan pada tahap implementasi modul berikutnya.');
    const note=document.createElement('div');note.className='info-note';note.textContent='Akses dibatasi sesuai peran '+currentUser.role+'. Data tidak dapat diubah melalui halaman placeholder ini.';ui.panel.appendChild(note);
  }
  function renderCpmkManager(){
    const ui=moduleRoot('CPMK & Sub-CPMK','Susun CPMK dan Sub-CPMK per CPL. Semua bobot terhadap 100% nilai mata kuliah. Batas 1–5 CPMK dan 1–7 Sub-CPMK.');
    const msg=el('div','message');ui.panel.appendChild(msg);
    const selW=field('Mata Kuliah dan Semester','cpmkCourseSelect','select');const select=selW.querySelector('select');
    const addBtn=mkBtn('+ Tambah CPMK','secondary-btn'),saveBtn=mkBtn('Simpan Struktur','primary-btn');
    const bar=el('div','cp-toolbar');bar.append(selW,saveBtn);ui.panel.appendChild(bar);
    /* RPS (tautan Google Drive) per mata kuliah dan semester; terkumpul otomatis di menu Data RPS (Admin, Kaprodi, UPM). */
    const rpsBox=el('div','import-box');rpsBox.style.margin='10px 0';
    rpsBox.appendChild(el('h4',null,'RPS Mata Kuliah (Google Drive)'));
    const rpsW=field('Link RPS (Google Drive / Docs)','cpmkRpsLink','text');const rpsInput=rpsW.querySelector('input');
    rpsInput.placeholder='https://drive.google.com/file/d/.../view';rpsInput.autocomplete='off';
    const rpsSave=mkBtn('Simpan Link RPS','secondary-btn'),rpsOpen=mkBtn('Buka RPS','secondary-btn');rpsOpen.disabled=true;
    const rpsActs=el('div','form-actions');rpsActs.append(rpsSave,rpsOpen);
    const rpsInfo=el('p','muted');
    rpsBox.append(rpsW,rpsActs,rpsInfo);ui.panel.appendChild(rpsBox);
    const rpsCourse=()=>data&&data.courses?data.courses[Number(select.value)]:null;
    function refreshRps(){
      const c=rpsCourse();data&&(data.rps=data.rps||{});
      const r=c&&data.rps?data.rps[c.mataKuliahId+'|'+c.semesterId]:null;
      rpsInput.value=r?r.link:'';rpsOpen.disabled=!r;rpsSave.disabled=!c;
      rpsInfo.textContent=!c?'':(r?'Tersimpan'+(r.waktu?' • diperbarui '+r.waktu:'')+(r.oleh?' oleh '+r.oleh:'')+'. Admin, Kaprodi, dan UPM dapat melihat link ini di menu Data RPS.':'Belum ada link RPS untuk mata kuliah dan semester ini. Tempel tautan Google Drive RPS lalu klik Simpan Link RPS (kosongkan kolom lalu simpan untuk menghapus).');
    }
    rpsOpen.onclick=()=>{const c=rpsCourse();const r=c&&data.rps?data.rps[c.mataKuliahId+'|'+c.semesterId]:null;if(r)window.open(r.link,'_blank','noopener');};
    rpsSave.onclick=()=>{
      const c=rpsCourse();if(!c)return;const link=String(rpsInput.value||'').trim();
      if(link&&!/^https:\/\/(drive|docs)\.google\.com\/\S+$/i.test(link)){msg.textContent='Link RPS harus berupa tautan Google Drive (diawali https://drive.google.com/ atau https://docs.google.com/).';return;}
      rpsSave.disabled=true;msg.textContent='Menyimpan link RPS...';
      callServer('apiSaveRpsLink',[sessionToken,{mataKuliahId:c.mataKuliahId,semesterId:c.semesterId,link:link}],r=>{
        data.rps=data.rps||{};const k=c.mataKuliahId+'|'+c.semesterId;if(r.rps)data.rps[k]=r.rps;else delete data.rps[k];
        msg.textContent=r.message;showToast(r.message);refreshRps();},
        e=>{rpsSave.disabled=false;msg.textContent=serverError(e);});
    };
    const editor=el('div','cpmk-editor-grid');ui.panel.appendChild(editor);
    const MAX_CPMK=5,MAX_SUB=7;
    let data=null,structures=[],cplList=[],derived=[],summaryBox=null;
    const r2=v=>Math.round((Number(v)||0)*100)/100;
    const sumKom=s=>OBE_KOMP.reduce((a,n)=>a+(Number(s.kom[n])||0),0);
    const sumCpmk=c=>c.subCpmk.reduce((a,s)=>a+sumKom(s),0);
    const subCount=()=>structures.reduce((a,c)=>a+c.subCpmk.length,0);
    const newSub=()=>({id:'',kode:'',deskripsi:'',indikator:'',target:75,kom:{}});
    const newCpmk=(cplId)=>({id:'',kode:'',deskripsi:'',cplId:cplId||'',target:75,subCpmk:[newSub()]});
    function lf(parent,label,value,type,onChange,w){const d=el('div');const l=el('label',null,label);const i=el('input');i.type=type||'text';i.value=value===undefined||value===null?'':value;
      if(type==='number'){i.min='0';i.max='100';i.step='0.01';if(w)i.style.width=w;}i.addEventListener('input',()=>onChange(i.value));d.append(l,i);parent.appendChild(d);return i;}
    function updateDerived(){derived.forEach(f=>f());buildSummary();}
    const KSHORT={'Aktivitas Partisipatif':'Aktivitas','Projek':'Proyek','Kuis':'Kuis','Tugas':'Tugas','ETS':'ETS','EAS':'EAS'};
    function ti(value,type,onChange,ph,cls){const i=el('input');i.type=type||'text';i.value=value===undefined||value===null?'':value;if(ph)i.placeholder=ph;if(cls)i.className=cls;if(type==='number'){i.min='0';i.max='100';i.step='0.01';i.inputMode='decimal';}i.addEventListener('input',()=>onChange(i.value));return i;}
    function buildSummary(){
      if(!summaryBox)return;summaryBox.textContent='';
      let all=0;const tot={};OBE_KOMP.forEach(n=>tot[n]=0);
      structures.forEach(c=>c.subCpmk.forEach(s=>{all+=sumKom(s);OBE_KOMP.forEach(n=>tot[n]+=Number(s.kom[n])||0);}));
      const ok=Math.abs(all-100)<0.01;
      const bar=el('div','cp-total '+(ok?'ok':'bad'),'Total bentuk penilaian '+r2(all)+'% (wajib 100%)'+(ok?' ✓':'')+' • '+OBE_KOMP.map(n=>KSHORT[n]+' '+r2(tot[n])+'%').join(' • ')+' • CPMK '+structures.length+'/'+MAX_CPMK+' • Sub-CPMK '+subCount()+'/'+MAX_SUB);
      summaryBox.appendChild(bar);
      const mapTotal=cplList.reduce((a,x)=>a+x.bobot,0);
      if(cplList.length&&Math.abs(mapTotal-100)>=0.01)summaryBox.appendChild(el('div','info-note','Total bobot CPL pada pemetaan belum 100%, kecocokan bobot CPL tidak diwajibkan.'));
    }
    function cpmkCard(c,showSelect){
      const card=el('div','cp-card');
      const head=el('div','cp-head');
      head.appendChild(ti(c.kode,'text',v=>{c.kode=v;buildSummary();},'Kode CPMK','cp-kode'));
      head.appendChild(ti(c.deskripsi,'text',v=>c.deskripsi=v,'Deskripsi CPMK','cp-desc'));
      if(showSelect){const cs=el('select');cs.className='cp-sel';cs.add(new Option('Pilih CPL...',''));cplList.forEach(x=>cs.add(new Option(x.kode+' ('+x.bobot+'%)',x.cplId)));cs.value=c.cplId||'';cs.onchange=()=>{c.cplId=cs.value;render();};head.appendChild(cs);}
      const dl=el('span','cp-weight');derived.push(()=>{dl.textContent='Bobot '+r2(sumCpmk(c))+'%';});head.appendChild(dl);
      const del=mkBtn('Hapus CPMK','danger-btn');del.onclick=()=>{structures.splice(structures.indexOf(c),1);render();};head.appendChild(del);
      card.appendChild(head);
      const wrap=el('div','cp-wrap');const t=el('table','cp-tbl');
      const cg=el('colgroup');['9%',null,'16%'].concat(OBE_KOMP.map(()=>'6.2%'),['6%','4.5%']).forEach(w=>{const col=el('col');if(w)col.style.width=w;cg.appendChild(col);});t.appendChild(cg);
      const th=el('thead'),hr=el('tr');
      ['Sub-CPMK','Deskripsi'].forEach(x=>hr.appendChild(el('th',null,x)));
      OBE_KOMP.forEach((n,k)=>{const h=el('th',null,KSHORT[n]);h.title=(k+1)+'. '+n+' (% dari nilai mata kuliah)';hr.appendChild(h);});
      hr.appendChild(el('th',null,'Σ %'));hr.appendChild(el('th',null,''));th.appendChild(hr);t.appendChild(th);
      const tb=el('tbody');
      c.subCpmk.forEach((s,si)=>{
        const tr=el('tr');
        const add=n=>{const td=el('td');td.appendChild(n);tr.appendChild(td);return td;};
        add(ti(s.kode,'text',v=>{s.kode=v;buildSummary();},'Sub-CPMK'));
        add(ti(s.deskripsi,'text',v=>s.deskripsi=v,'Deskripsi Sub-CPMK'));
        OBE_KOMP.forEach(n=>add(ti(s.kom[n]||'','number',v=>{s.kom[n]=v;updateDerived();},'0','cp-num')));
        const sl=el('td','cp-sum');derived.push(()=>{sl.textContent=r2(sumKom(s))+'%';});tr.appendChild(sl);
        const rm=mkBtn('✕','danger-btn');rm.title='Hapus Sub-CPMK';rm.onclick=()=>{c.subCpmk.splice(si,1);render();};add(rm);
        tb.appendChild(tr);
      });
      t.appendChild(tb);wrap.appendChild(t);card.appendChild(wrap);
      const foot=el('div','cp-foot');
      const addSub=mkBtn('+ Sub-CPMK','secondary-btn');addSub.disabled=subCount()>=MAX_SUB;addSub.onclick=()=>{if(subCount()>=MAX_SUB)return;const s=newSub();s.kode='Sub-CPMK'+(subCount()+1);c.subCpmk.push(s);render();};
      foot.appendChild(addSub);card.appendChild(foot);
      return card;
    }
    function render(){
      editor.textContent='';derived=[];
      summaryBox=el('div');editor.appendChild(summaryBox);
      if(!cplList.length){editor.appendChild(el('div','info-note','Belum ada CPL yang dipetakan Admin dan disetujui Ketua Prodi untuk mata kuliah ini, sehingga CPMK belum dapat dibuat.'));}
      cplList.forEach(l=>{
        const sec=el('section','panel');sec.style.borderLeft='4px solid #3774b4';
        const h=el('div','cp-sechead');const t=el('strong',null,l.kode+' — bobot '+l.bobot+'%');const st=el('span','cp-weight');
        const add=mkBtn('+ CPMK pada '+l.kode,'secondary-btn');add.disabled=structures.length>=MAX_CPMK;
        add.onclick=()=>{if(structures.length>=MAX_CPMK)return;const c=newCpmk(l.cplId);c.kode='CPMK'+(structures.length+1);c.subCpmk[0].kode='Sub-CPMK'+(subCount()+1);structures.push(c);render();};
        h.append(t,st,add);sec.appendChild(h);
        if(l.deskripsi)sec.appendChild(el('p','cp-cpldesc',l.deskripsi));
        derived.push(()=>{const got=structures.filter(c=>c.cplId===l.cplId).reduce((a,c)=>a+sumCpmk(c),0);const ok=Math.abs(got-l.bobot)<0.01;st.textContent='CPMK terisi '+r2(got)+'% dari '+l.bobot+'% '+(ok?'✓':'(sisa '+r2(l.bobot-got)+'%)');st.style.color=ok?'#0a7a3d':'#b42318';});
        const mine=structures.filter(c=>c.cplId===l.cplId);
        if(!mine.length)sec.appendChild(el('p','muted','Belum ada CPMK untuk '+l.kode+'.'));
        mine.forEach(c=>sec.appendChild(cpmkCard(c,false)));
        editor.appendChild(sec);
      });
      const orphan=structures.filter(c=>!cplList.some(l=>l.cplId===c.cplId));
      if(orphan.length){
        const sec=el('section','panel');sec.style.borderLeft='4px solid #b42318';
        sec.appendChild(el('strong',null,'CPMK yang belum dikaitkan ke CPL — pilih CPL sebelum menyimpan'));
        orphan.forEach(c=>sec.appendChild(cpmkCard(c,true)));editor.appendChild(sec);
      }
      updateDerived();
    }
    function loadSelected(){
      const chosen=data.courses[Number(select.value)];msg.textContent='';refreshRps();
      if(!chosen){structures=[];cplList=[];render();return;}
      cplList=data.cpl[chosen.mataKuliahId]||[];
      const cpmks=data.cpmk.filter(x=>String(x.MataKuliahID)===chosen.mataKuliahId&&String(x.Status||'Aktif')!=='Nonaktif');
      let legacy=false;
      structures=cpmks.map(c=>({id:c.CPMKID,kode:c.KodeCPMK||'',deskripsi:c.DeskripsiCPMK||'',cplId:String(c.CPLID||''),target:c.TargetNilai||75,
        subCpmk:data.subCpmk.filter(x=>String(x.CPMKID)===String(c.CPMKID)&&String(x.Status||'Aktif')!=='Nonaktif').map(x=>{
          const kom={};data.bobotSub.filter(b=>String(b.SubCPMKID)===String(x.SubCPMKID)).forEach(b=>kom[b.NamaKomponen]=b.Bobot);
          if(!Object.keys(kom).length)legacy=true;
          return {id:x.SubCPMKID,kode:x.KodeSubCPMK||'',deskripsi:x.DeskripsiSubCPMK||'',indikator:x.IndikatorCapaian||'',target:x.TargetNilai||75,kom:kom};})}));
      render();
      if(legacy)msg.textContent='Sub-CPMK lama belum memiliki bobot per bentuk penilaian. Isi bobotnya (dan pilih CPL tiap CPMK), lalu simpan.';
    }
    callServer('apiGetCpmkModuleData',[sessionToken],r=>{data=r;select.textContent='';
      if(!r.courses.length){select.add(new Option('Tidak ada mata kuliah dengan penugasan PJMK pada semester aktif.',''));addBtn.disabled=true;saveBtn.disabled=true;return;}
      r.courses.forEach((c,i)=>select.add(new Option(c.label,String(i))));select.addEventListener('change',loadSelected);loadSelected();},e=>{msg.textContent=serverError(e);});
    addBtn.onclick=()=>{if(structures.length>=MAX_CPMK)return;structures.push(newCpmk());render();};
    saveBtn.onclick=()=>{
      if(!data||!data.courses.length)return;const course=data.courses[Number(select.value)];if(!course)return;
      if(structures.length<1||structures.length>MAX_CPMK){msg.textContent='Jumlah CPMK wajib 1–'+MAX_CPMK+'. Saat ini '+structures.length+'.';return;}
      if(structures.some(c=>!c.cplId)){msg.textContent='Pilih CPL untuk setiap CPMK.';return;}
      if(structures.some(c=>c.subCpmk.length<1)){msg.textContent='Setiap CPMK minimal memiliki satu Sub-CPMK.';return;}
      if(subCount()<1||subCount()>MAX_SUB){msg.textContent='Jumlah Sub-CPMK wajib 1–'+MAX_SUB+'. Saat ini '+subCount()+'.';return;}
      const tot=structures.reduce((a,c)=>a+sumCpmk(c),0);
      if(Math.abs(tot-100)>0.01){msg.textContent='Total bobot bentuk penilaian saat ini '+r2(tot)+'%. Wajib tepat 100%.';return;}
      saveBtn.disabled=true;msg.textContent='Memvalidasi dan menyimpan struktur...';
      callServer('apiSaveCpmkStructure',[sessionToken,{mataKuliahId:course.mataKuliahId,semesterId:course.semesterId,cpmk:structures.map(c=>({id:c.id,kode:c.kode,deskripsi:c.deskripsi,cplId:c.cplId,target:c.target,subCpmk:c.subCpmk.map(s=>({id:s.id,kode:s.kode,deskripsi:s.deskripsi,indikator:s.indikator,target:s.target,komponen:s.kom}))}))}],
        r=>{msg.textContent=r.message;showToast(r.message);saveBtn.disabled=false;const keep=select.value;callServer('apiGetCpmkModuleData',[sessionToken],fresh=>{data=fresh;select.value=keep;loadSelected();msg.textContent=r.message;},e=>msg.textContent=serverError(e));},
        e=>{msg.textContent=serverError(e);saveBtn.disabled=false;});
    };
  }

  /* ---------- DATA RPS (Admin, Kaprodi, UPM): rekap tautan RPS dari seluruh Dosen PJMK ---------- */
  function renderRpsRekap(){
    const ui=moduleRoot('Data RPS','Rekap RPS (Google Drive) yang dilampirkan Dosen PJMK pada menu CPMK & Sub-CPMK. Satu baris = satu mata kuliah pada satu semester.');
    const msg=el('div','message');ui.panel.appendChild(msg);
    const bar=el('div','form-grid');
    const yW=field('Tahun Akademik','rpsYear','select'),sW=field('Semester','rpsTerm','select'),stW=field('Status RPS','rpsStatus','select'),qW=field('Cari kode / mata kuliah / dosen','rpsQuery','text');
    const yearSel=yW.querySelector('select'),termSel=sW.querySelector('select'),statSel=stW.querySelector('select'),qIn=qW.querySelector('input');
    qIn.autocomplete='off';
    bar.append(yW,sW,stW,qW);ui.panel.appendChild(bar);
    const actBar=el('div','form-actions');const refreshBtn=mkBtn('↻ Muat ulang','secondary-btn'),csvBtn=mkBtn('Unduh CSV','secondary-btn');actBar.append(refreshBtn,csvBtn);ui.panel.appendChild(actBar);
    const summary=el('div','muted');summary.style.cssText='margin:8px 0;font-weight:600';ui.panel.appendChild(summary);
    const wrap=el('div','table-wrap');ui.panel.appendChild(wrap);
    let data=null,shown=[];
    const termOf=n=>{n=String(n||'').toLowerCase();if(n.indexOf('genap')>=0)return 'Genap';if(n.indexOf('ganjil')>=0)return 'Ganjil';const m=n.match(/(\d+)/);return m?(Number(m[1])%2===1?'Ganjil':'Genap'):'';};
    function rpsIcon(link){
      const ok=/^https:\/\/(drive|docs)\.google\.com\//i.test(String(link||''));
      const b=document.createElement('button');b.type='button';const t=ok?'Buka RPS':'RPS belum dilampirkan dosen';b.title=t;b.setAttribute('aria-label',t);
      const c=ok?'#2563eb':'#94a3b8';
      b.style.cssText='width:36px;height:36px;padding:0;margin:0;border-radius:10px;border:1px solid '+(ok?'#BFD3F8':'#E2E8F0')+';background:'+(ok?'#EAF2FE':'#F1F5F9')+';display:inline-grid;place-items:center;box-shadow:none;flex:none;cursor:'+(ok?'pointer':'default');
      b.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="'+c+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>';
      if(ok)b.onclick=()=>window.open(String(link),'_blank','noopener');return b;
    }
    function apply(){
      wrap.textContent='';if(!data)return;
      const q=String(qIn.value||'').trim().toLowerCase();
      shown=data.items.filter(r=>(!yearSel.value||r.tahunAkademikId===yearSel.value)&&(!termSel.value||termOf(r.semester)===termSel.value)&&(!statSel.value||r.status===statSel.value)&&(!q||(r.kode+' '+r.nama+' '+r.pjmk).toLowerCase().indexOf(q)>=0));
      const ada=shown.filter(r=>r.status==='Sudah').length;
      summary.textContent='Menampilkan '+shown.length+' mata kuliah • RPS sudah dilampirkan '+ada+' • belum '+(shown.length-ada)+(shown.length?' ('+Math.round(ada*100/shown.length)+'% terkumpul)':'');
      if(!shown.length){wrap.textContent='Belum ada data untuk filter ini. Data muncul setelah Admin membuat Penugasan Tim Dosen.';return;}
      const table=document.createElement('table');table.className='accounts-table tbl-clean';
      const hr=document.createElement('tr');['No','Kode','Mata Kuliah','SKS','Tahun Akademik','Semester','Dosen PJMK','RPS','Diunggah oleh','Diperbarui','Status'].forEach(x=>hr.appendChild(el('th',null,x)));
      const th=document.createElement('thead');th.appendChild(hr);table.appendChild(th);const body=document.createElement('tbody');
      shown.forEach((r,i)=>{
        const tr=document.createElement('tr');
        [String(i+1),r.kode,r.nama,r.sks===undefined||r.sks===null?'':String(r.sks),r.tahunAkademik||'—',r.semester,r.pjmk||'—'].forEach(v=>tr.appendChild(el('td',null,v)));
        const tdL=document.createElement('td');tdL.appendChild(rpsIcon(r.link));tr.appendChild(tdL);
        [r.oleh||'—',r.waktu||'—'].forEach(v=>tr.appendChild(el('td',null,v)));
        const tdS=document.createElement('td');tdS.appendChild(el('span','status-badge '+(r.status==='Sudah'?'st-ok':'st-wait'),r.status==='Sudah'?'Sudah':'Belum'));tr.appendChild(tdS);
        body.appendChild(tr);
      });
      table.appendChild(body);wrap.appendChild(table);
    }
    function load(done){
      callServer('apiGetRpsRekap',[sessionToken],d=>{
        data=d||{items:[],tahunAkademik:[]};
        const keepY=yearSel.value;yearSel.textContent='';yearSel.add(new Option('Semua Tahun Akademik',''));
        (data.tahunAkademik||[]).slice().sort((a,b)=>String(b.nama).localeCompare(String(a.nama),'id',{numeric:true})).forEach(t=>yearSel.add(new Option(t.nama+(t.id===data.tahunAkademikAktifId?' (aktif)':''),t.id)));
        yearSel.value=keepY||data.tahunAkademikAktifId||'';
        apply();if(done)done();
      },e=>{msg.textContent=serverError(e);});
    }
    termSel.add(new Option('Semua Semester',''));termSel.add(new Option('Ganjil','Ganjil'));termSel.add(new Option('Genap','Genap'));
    statSel.add(new Option('Semua status',''));statSel.add(new Option('Sudah ada RPS','Sudah'));statSel.add(new Option('Belum ada RPS','Belum'));
    [yearSel,termSel,statSel].forEach(s=>s.addEventListener('change',apply));qIn.addEventListener('input',apply);
    refreshBtn.onclick=()=>{msg.textContent='Memuat data terbaru...';load(()=>{msg.textContent='Data terbaru dimuat.';});};
    csvBtn.onclick=()=>{
      if(!shown.length){msg.textContent='Tidak ada data untuk diunduh.';return;}
      const esc=v=>'"'+String(v===undefined||v===null?'':v).replace(/"/g,'""')+'"';
      const rows=[['Kode','Mata Kuliah','SKS','Tahun Akademik','Semester','Dosen PJMK','Link RPS','Diunggah oleh','Diperbarui','Status']].concat(shown.map(r=>[r.kode,r.nama,r.sks,r.tahunAkademik,r.semester,r.pjmk,r.link,r.oleh,r.waktu,r.status]));
      try{
        const blob=new Blob(['\ufeff'+rows.map(r=>r.map(esc).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'});
        const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='rekap-rps.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);
      }catch(e){msg.textContent='Unduhan tidak didukung di peramban ini.';}
    };
    load();
  }

  function renderCurriculum(){
    const ui=moduleRoot('Kurikulum','Klik tombol Tambah Kurikulum untuk membuat kurikulum baru, atau klik status pada tabel untuk membuka kotak perubahan. Mata kuliah per semester diisi lewat tombol Kelola Mata Kuliah dan dapat diekspor ke Excel.');
    const newBtn=mkBtn('+ Tambah Kurikulum','primary-btn'),refreshBtn=mkBtn('↻ Muat ulang','secondary-btn');
    const topBar=document.createElement('div');topBar.className='form-actions';topBar.append(newBtn,refreshBtn);ui.panel.appendChild(topBar);
    const msg=document.createElement('div');msg.className='message';ui.panel.appendChild(msg);
    const formBox=document.createElement('div');formBox.className='import-box module-editor-card hidden';formBox.style.marginTop='14px';ui.panel.appendChild(formBox);
    const fh=document.createElement('div');fh.className='section-heading';const formTitle=document.createElement('h4');formTitle.textContent='Data Kurikulum';const closeBtn=mkBtn('Tutup','secondary-btn');fh.append(formTitle,closeBtn);formBox.appendChild(fh);
    const form=document.createElement('div');form.className='form-grid';
    [['Kode kurikulum','curKode','text'],['Nama kurikulum','curNama','text'],['Tahun mulai','curMulai','number'],['Tahun akhir (opsional)','curAkhir','number']].forEach(x=>form.appendChild(field(x[0],x[1],x[2])));
    formBox.appendChild(form);
    const editHidden=document.createElement('input');editHidden.type='hidden';formBox.appendChild(editHidden);
    const note=document.createElement('div');note.className='info-note';note.textContent='Setelah disimpan, kurikulum diajukan kepada Ketua Prodi untuk disetujui.';formBox.appendChild(note);
    const saveBtn=mkBtn('Simpan Kurikulum','primary-btn');const actionRow=document.createElement('div');actionRow.className='form-actions';actionRow.appendChild(saveBtn);formBox.appendChild(actionRow);
    const listHead=document.createElement('h4');listHead.className='module-list-title';listHead.textContent='Daftar Kurikulum';listHead.style.marginTop='24px';ui.panel.appendChild(listHead);
    const hint=document.createElement('p');hint.className='muted';hint.textContent='Klik status pada tabel untuk membuka kotak perubahan data kurikulum.';ui.panel.appendChild(hint);
    const listWrap=document.createElement('div');listWrap.className='table-wrap';ui.panel.appendChild(listWrap);
    const mkBox=document.createElement('div');mkBox.className='import-box hidden';mkBox.style.marginTop='18px';ui.panel.appendChild(mkBox);
    const detailBox=document.createElement('div');detailBox.className='import-box hidden';detailBox.style.marginTop='18px';ui.panel.insertBefore(detailBox,mkBox);
    let curricula=[],allMk=[],selected=null,draft=[],removed=[];
    let detailId='';
    function autoDetail(){
      if(!mkBox.classList.contains('hidden')||!formBox.classList.contains('hidden')||!curricula.length)return;
      const cur=curricula.find(c=>String(c.KurikulumID)===String(detailId))||curricula.find(c=>String(c.Status)==='Aktif')||curricula[0];showDetail(cur,true);
    }
    function showDetail(cur,quiet){
      detailId=cur.KurikulumID;mkBox.classList.add('hidden');formBox.classList.add('hidden');detailBox.textContent='';detailBox.classList.remove('hidden');
      const head=el('div','section-heading');head.appendChild(el('h4',null,'Mata Kuliah — '+(cur.KodeKurikulum||'')+' / '+(cur.NamaKurikulum||'')));
      const bar=el('div','form-actions');bar.style.marginTop='0';
      const kel=mkBtn('Kelola Mata Kuliah','secondary-btn');kel.onclick=()=>openMk(cur);
      const cl=mkBtn('Tutup','secondary-btn');cl.onclick=()=>{detailBox.classList.add('hidden');detailId='';};
      bar.append(kel,cl);head.appendChild(bar);detailBox.appendChild(head);
      const all=allMk.filter(m=>String(m.KurikulumID)===String(cur.KurikulumID)).slice().sort((a,b)=>(parseInt(a.SemesterRekomendasi,10)||0)-(parseInt(b.SemesterRekomendasi,10)||0)||String(a.KodeMK||'').localeCompare(String(b.KodeMK||'')));
      const info=el('p','muted','Nama kurikulum: '+(cur.NamaKurikulum||'—')+' | Periode: '+(cur.TahunMulai||'')+'–'+(cur.TahunAkhir||'')+' | Status: '+stLabel(cur));detailBox.appendChild(info);
      if(!all.length){detailBox.appendChild(el('p','muted','Belum ada mata kuliah pada kurikulum ini. Klik Kelola Mata Kuliah untuk menambahkan.'));return;}
      let total=0;
      const rows=all.map((m,i)=>{const aktif=String(m.Status||'Aktif')!=='Nonaktif';if(aktif)total+=Number(m.SKS)||0;return [i+1,m.KodeMK||'',m.NamaMataKuliah||'',Number(m.SKS)||0,m.Status||'Aktif'];});
      rows.push(['','','Total SKS (mata kuliah aktif)',total,'']);
      const wrap=el('div','table-wrap');wrap.appendChild(obeTable(['No','Kode MK','Nama MK','SKS','Status'],rows,{boldLast:true,blankEmpty:true}));detailBox.appendChild(wrap);
      if(!quiet)detailBox.scrollIntoView({behavior:'smooth',block:'start'});
    }
    function activeMk(kid){return allMk.filter(m=>String(m.KurikulumID)===String(kid)&&String(m.Status||'Aktif')!=='Nonaktif');}
    function stLabel(r){const s=String(r.StatusPersetujuan||r.Status||'Menunggu Persetujuan');return s==='Aktif'?'Disetujui':s;}
    function openForm(r){
      mkBox.classList.add('hidden');detailBox.classList.add('hidden');
      editHidden.value=r?r.KurikulumID:'';$('curKode').value=r?(r.KodeKurikulum||''):'';$('curNama').value=r?(r.NamaKurikulum||''):'';$('curMulai').value=r?(r.TahunMulai||''):'';$('curAkhir').value=r?(r.TahunAkhir||''):'';
      formTitle.textContent=r?'Ubah Kurikulum':'Tambah Kurikulum';msg.textContent=r?'Mengubah kurikulum '+(r.KodeKurikulum||'')+'. Setelah disimpan, kurikulum diajukan ulang ke Ketua Prodi.':'';
      formBox.classList.remove('hidden');formBox.scrollIntoView({behavior:'smooth',block:'start'});
    }
    newBtn.onclick=()=>openForm(null);
    closeBtn.onclick=()=>formBox.classList.add('hidden');
    refreshBtn.onclick=()=>{msg.textContent='Memuat data terbaru...';loadAll(()=>{msg.textContent='Data terbaru dimuat.';});};
    saveBtn.onclick=()=>{
      const payload={id:editHidden.value,KodeKurikulum:$('curKode').value,NamaKurikulum:$('curNama').value,TahunMulai:$('curMulai').value,TahunAkhir:$('curAkhir').value,Status:''};
      if(!payload.KodeKurikulum.trim()||!payload.NamaKurikulum.trim()||!String(payload.TahunMulai).trim()){msg.textContent='Kode, nama, dan tahun mulai kurikulum wajib diisi.';return;}
      saveBtn.disabled=true;msg.textContent='Menyimpan...';
      callServer('apiSaveAdminMasterData',[sessionToken,'Kurikulum',payload],r=>{saveBtn.disabled=false;showToast(r.message);loadAll(()=>{msg.textContent=r.message+' Klik "Kelola Mata Kuliah" pada tabel untuk mengisi mata kuliah per semester.';formBox.classList.add('hidden');});},e=>{saveBtn.disabled=false;msg.textContent=serverError(e);});
    };
    function loadAll(done){
      callServer('apiGetAdminMasterData',[sessionToken,'Kurikulum'],k=>{
        curricula=k.rows||[];
        callServer('apiGetAdminMasterData',[sessionToken,'Mata Kuliah'],m=>{allMk=m.rows||[];renderList();autoDetail();if(done)done();},e=>listWrap.textContent=serverError(e));
      },e=>listWrap.textContent=serverError(e));
    }
    function renderList(){
      listWrap.textContent='';
      if(!curricula.length){listWrap.textContent='Belum ada kurikulum.';return;}
      const table=document.createElement('table');table.className='accounts-table';
      const hr=document.createElement('tr');['No','Kode','Nama Kurikulum','Periode','Mata Kuliah','Status','Catatan Ketua Prodi'].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.appendChild(th);});
      const thead=document.createElement('thead');thead.appendChild(hr);table.appendChild(thead);const body=document.createElement('tbody');
      curricula.forEach((r,i)=>{
        const tr=document.createElement('tr');const mks=activeMk(r.KurikulumID);const sks=mks.reduce((a,x)=>a+(Number(x.SKS)||0),0);
        [String(i+1),r.KodeKurikulum,r.NamaKurikulum,(r.TahunMulai||'')+'–'+(r.TahunAkhir||'')].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td);});
        const tdMk=document.createElement('td');const info=document.createElement('div');info.textContent=mks.length+' MK / '+sks+' SKS';const lihat=mkBtn('Lihat Mata Kuliah','table-save');lihat.onclick=()=>showDetail(r);const kelola=mkBtn('Kelola Mata Kuliah','table-save');kelola.style.marginLeft='6px';kelola.onclick=()=>openMk(r);tdMk.append(info,lihat,kelola);tr.appendChild(tdMk);
        const tdSt=document.createElement('td');tdSt.appendChild(makeClickable(pill(stLabel(r)),'Klik untuk membuka kotak perubahan',()=>openForm(r)));tr.appendChild(tdSt);
        const tdNote=document.createElement('td');tdNote.textContent=String(r.CatatanPersetujuan||'').trim()||'—';tr.appendChild(tdNote);
        body.appendChild(tr);
      });
      table.appendChild(body);listWrap.appendChild(table);
    }
    function openMk(cur){
      selected=cur;removed=[];
      draft=activeMk(cur.KurikulumID).map(m=>({id:m.MataKuliahID,semester:String(m.SemesterRekomendasi||'1'),kode:String(m.KodeMK||''),nama:String(m.NamaMataKuliah||''),sks:String(m.SKS||'')}));
      formBox.classList.add('hidden');detailBox.classList.add('hidden');mkBox.classList.remove('hidden');renderMk();mkBox.scrollIntoView({behavior:'smooth',block:'start'});
    }
    function renderMk(){
      mkBox.textContent='';
      const head=document.createElement('div');head.className='section-heading';
      const t=document.createElement('h4');t.textContent='Mata Kuliah per Semester — '+selected.KodeKurikulum+' / '+selected.NamaKurikulum;head.appendChild(t);
      const bar=document.createElement('div');bar.className='form-actions';bar.style.marginTop='0';
      const exp=document.createElement('button');exp.type='button';exp.className='secondary-btn';exp.textContent='⬇ Ekspor Daftar Mata Kuliah (Excel)';exp.onclick=exportMk;
      const close=document.createElement('button');close.type='button';close.className='secondary-btn';close.textContent='Tutup';close.onclick=()=>mkBox.classList.add('hidden');
      bar.append(exp,close);head.appendChild(bar);mkBox.appendChild(head);
      const mkMsg=document.createElement('div');mkMsg.className='message';
      let maxSem=8;draft.forEach(d=>{const s=parseInt(d.semester,10);if(s>maxSem)maxSem=s;});
      for(let s=1;s<=maxSem;s++){
        const rows=draft.filter(d=>parseInt(d.semester,10)===s);
        const blk=document.createElement('div');blk.style.marginTop='14px';
        const bh=document.createElement('div');bh.className='section-heading';
        const bt=document.createElement('strong');const sksOf=()=>rows.reduce((a,x)=>a+(Number(x.sks)||0),0);bt.textContent='Semester '+s+' ('+rows.length+' MK, '+sksOf()+' SKS)';
        const add=document.createElement('button');add.type='button';add.className='secondary-btn';add.textContent='+ Tambah MK Semester '+s;add.onclick=()=>{draft.push({id:'',semester:String(s),kode:'',nama:'',sks:''});renderMk();};
        bh.append(bt,add);blk.appendChild(bh);
        rows.forEach(d=>{
          const g=document.createElement('div');g.className='form-grid';g.style.alignItems='end';g.style.marginBottom='6px';
          const mk=(label,key,type,ph)=>{const w=document.createElement('div');const l=document.createElement('label');l.textContent=label;const i=document.createElement('input');i.type=type;i.value=d[key];if(ph)i.placeholder=ph;if(type==='number'){i.min='1';i.max='20';i.step='1';}i.addEventListener('input',()=>{d[key]=i.value;if(key==='sks')bt.textContent='Semester '+s+' ('+rows.length+' MK, '+sksOf()+' SKS)';});w.append(l,i);return w;};
          const del=document.createElement('div');const db=document.createElement('button');db.type='button';db.className='danger-btn';db.textContent='Hapus';db.onclick=()=>{if(d.id)removed.push(d.id);draft.splice(draft.indexOf(d),1);renderMk();};del.appendChild(db);
          g.append(mk('Kode MK','kode','text','contoh: TIF101'),mk('Nama mata kuliah','nama','text'),mk('SKS','sks','number'),del);blk.appendChild(g);
        });
        if(!rows.length){const p=document.createElement('p');p.className='muted';p.textContent='Belum ada mata kuliah pada semester ini.';blk.appendChild(p);}
        mkBox.appendChild(blk);
      }
      const more=document.createElement('button');more.type='button';more.className='secondary-btn';more.style.marginTop='12px';more.textContent='+ Tambah Semester '+(maxSem+1);more.onclick=()=>{draft.push({id:'',semester:String(maxSem+1),kode:'',nama:'',sks:''});renderMk();};mkBox.appendChild(more);
      mkBox.appendChild(mkMsg);
      const save=document.createElement('button');save.type='button';save.className='primary-btn';save.textContent='Simpan Mata Kuliah';
      save.onclick=()=>{
        const items=[],codes={};
        for(const d of draft){
          const empty=!d.kode.trim()&&!d.nama.trim()&&!String(d.sks).trim();if(empty&&!d.id)continue;
          if(!d.kode.trim()||!d.nama.trim()||!(Number(d.sks)>0)){mkMsg.textContent='Semester '+d.semester+': kode, nama, dan SKS (lebih dari 0) wajib diisi pada setiap mata kuliah.';return;}
          const k=d.kode.trim().toLowerCase();if(codes[k]){mkMsg.textContent='Kode mata kuliah '+d.kode.trim()+' dipakai lebih dari satu kali.';return;}codes[k]=1;
          items.push({id:d.id,semester:Number(d.semester),kode:d.kode.trim(),nama:d.nama.trim(),sks:Number(d.sks)});
        }
        removed.forEach(id=>items.push({id:id,remove:true}));
        if(!items.length){mkMsg.textContent='Belum ada perubahan untuk disimpan.';return;}
        save.disabled=true;mkMsg.textContent='Menyimpan mata kuliah...';
        callServer('apiSaveCurriculumCourses',[sessionToken,{kurikulumId:selected.KurikulumID,courses:items}],r=>{
          showToast(r.message);loadAll(()=>{const fresh=curricula.find(c=>String(c.KurikulumID)===String(selected.KurikulumID));if(fresh){openMk(fresh);}});
        },e=>{mkMsg.textContent=serverError(e);save.disabled=false;});
      };
      mkBox.appendChild(save);
    }
    function exportMk(){
      if(typeof XLSX==='undefined'){showToast('Library Excel belum dimuat. Muat ulang aplikasi.');return;}
      const rows=draft.filter(d=>d.kode.trim()&&d.nama.trim()).slice().sort((a,b)=>(parseInt(a.semester,10)-parseInt(b.semester,10))||a.kode.localeCompare(b.kode));
      if(!rows.length){showToast('Belum ada mata kuliah untuk diekspor.');return;}
      const aoa=[['Daftar Mata Kuliah — '+selected.KodeKurikulum+' / '+selected.NamaKurikulum],[],['No','Semester','Kode MK','Nama Mata Kuliah','SKS']];
      let total=0;rows.forEach((d,i)=>{total+=Number(d.sks)||0;aoa.push([i+1,Number(d.semester),d.kode.trim(),d.nama.trim(),Number(d.sks)||0]);});
      aoa.push(['','','','Total SKS',total]);
      const ws=XLSX.utils.aoa_to_sheet(aoa);ws['!cols']=[{wch:6},{wch:10},{wch:14},{wch:46},{wch:8}];
      const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'MATA KULIAH');
      XLSX.writeFile(wb,'DAFTAR_MATA_KULIAH_'+String(selected.KodeKurikulum).replace(/[^A-Za-z0-9_-]+/g,'_')+'.xlsx');
    }
    loadAll();
  }
  function renderMasterData(name){
    const isDosen=name==='Data Dosen',isMahasiswa=name==='Data Mahasiswa',isSemester=name==='Semester',hasImport=isDosen||isMahasiswa;
    const singular=isDosen?'Dosen':isMahasiswa?'Mahasiswa':name;
    const REF={
      KurikulumID:{module:'Kurikulum',value:'KurikulumID',label:r=>(r.KodeKurikulum||'')+' - '+(r.NamaKurikulum||''),active:true},
      TahunAkademikID:{module:'Tahun Akademik',value:'TahunAkademikID',label:r=>r.NamaTahunAkademik||''}
    };
    const ui=moduleRoot(name,'Klik tombol Tambah '+singular+' untuk menambah data, atau klik status pada tabel untuk membuka kotak perubahan.'+(name==='CPL'||name==='Profil Lulusan'?' Data harus dikaitkan ke kurikulum yang sudah disetujui Ketua Prodi.':''));
    const newBtn=mkBtn('+ Tambah '+singular,'primary-btn');
    const importBtn=hasImport?mkBtn('⬆ Impor Excel/CSV','secondary-btn'):null;
    const fixBtn=hasImport?mkBtn('🔧 Perbaiki Angka 0 di Depan','secondary-btn'):null;
    const refreshBtn=mkBtn('↻ Muat ulang','secondary-btn');
    const topBar=document.createElement('div');topBar.className='form-actions';topBar.append(newBtn);if(importBtn)topBar.append(importBtn);if(fixBtn)topBar.append(fixBtn);topBar.append(refreshBtn);ui.panel.appendChild(topBar);
    const msg=document.createElement('div');msg.className='message';ui.panel.appendChild(msg);

    // kotak impor (hanya Dosen/Mahasiswa)
    let importRows=[];const importBox=document.createElement('div');importBox.className='import-box module-editor-card hidden';importBox.style.marginTop='14px';
    if(hasImport){
      const ih=document.createElement('div');ih.className='section-heading';const it=document.createElement('h4');it.textContent='Impor File '+name;const ic=mkBtn('Tutup','secondary-btn');ic.onclick=()=>importBox.classList.add('hidden');ih.append(it,ic);
      const help=document.createElement('p');help.className='muted';help.textContent=isDosen?'Template wajib: NUPTK, NAMA; kolom KELOMPOK opsional (Homebase atau UPPS, kosong = Homebase). NUPTK menjadi kunci pencocokan. Kolom NUPTK pada template sudah berformat Teks agar angka 0 di depan tidak hilang; bila membuat file sendiri, format kolom NUPTK sebagai Teks sebelum mengetik.':'Template wajib: NIM, NAMA, ANGKATAN. NIM menjadi kunci; ANGKATAN wajib untuk mahasiswa.';
      const actions=document.createElement('div');actions.className='import-actions';
      const dl=mkBtn('⬇ Download Template','secondary-btn'),pick=mkBtn('📁 Pilih File Excel/CSV','secondary-btn'),imp=mkBtn('Impor Data','primary-btn');imp.style.marginTop='0';imp.disabled=true;
      const file=document.createElement('input');file.type='file';file.accept='.xlsx,.xls,.csv';file.style.display='none';
      const imsg=document.createElement('div');imsg.className='message';const prev=document.createElement('div');prev.className='import-preview';
      actions.append(dl,pick,imp,file);importBox.append(ih,help,actions,imsg,prev);ui.panel.appendChild(importBox);
      const key=isDosen?'NUPTK':'NIM';
      dl.onclick=()=>downloadImportTemplate(key,isDosen?'TEMPLATE_DATA_DOSEN_NUPTK_NAMA.xlsx':'TEMPLATE_DATA_MAHASISWA_NIM_NAMA_ANGKATAN.xlsx',isDosen?['KELOMPOK']:null);
      pick.onclick=()=>file.click();
      file.onchange=()=>{const selected=file.files&&file.files[0];if(!selected)return;imsg.textContent='Membaca '+selected.name+'...';importRows=[];imp.disabled=true;const reader=new FileReader();reader.onload=ev=>{try{if(typeof XLSX==='undefined')throw new Error('Library Excel belum dimuat. Muat ulang aplikasi.');const wb=XLSX.read(new Uint8Array(ev.target.result),{type:'array',cellDates:false});const ws=wb.Sheets[wb.SheetNames[0]];const raw=XLSX.utils.sheet_to_json(ws,{defval:'',raw:false});if(!raw.length)throw new Error('File tidak memiliki data.');const rows=raw.map(r=>{const o={};Object.keys(r).forEach(k=>o[String(k).trim().toUpperCase()]=String(r[k]??'').trim());return o;});if(!Object.keys(rows[0]).includes(key)||!Object.keys(rows[0]).includes('NAMA'))throw new Error('Header harus persis '+key+' dan NAMA.');if(isMahasiswa&&!Object.keys(rows[0]).includes('ANGKATAN')&&!Object.keys(rows[0]).includes('TAHUN_ANGKATAN'))throw new Error('Untuk mahasiswa, file wajib memiliki kolom ANGKATAN.');importRows=rows.map(r=>({[key]:r[key],NAMA:r.NAMA,...(isMahasiswa?{ANGKATAN:r.ANGKATAN||r.TAHUN_ANGKATAN||''}:{}),...(isDosen?{KELOMPOK:r.KELOMPOK||''}:{})}));imsg.textContent='Siap diimpor: '+importRows.length+' baris.';prev.innerHTML='<b>Pratinjau</b><br>'+importRows.slice(0,5).map((r,i)=>(i+1)+'. '+r[key]+' — '+r.NAMA).join('<br>')+(importRows.length>5?'<br>…':'');imp.disabled=false;}catch(e){imsg.textContent=e.message||String(e);}};reader.readAsArrayBuffer(selected);};
      imp.onclick=()=>{if(!importRows.length)return;imp.disabled=true;imp.textContent='Mengimpor...';callServer('apiImportMasterData',[sessionToken,name,importRows],r=>{imsg.textContent=r.message+(r.errors&&r.errors.length?' '+r.errors.slice(0,5).join(' | '):'');showToast(r.message);file.value='';importRows=[];imp.disabled=true;imp.textContent='Impor Data';loadAll();},e=>{imsg.textContent=serverError(e);imp.disabled=false;imp.textContent='Impor Data';});};
      importBtn.onclick=()=>{formBox.classList.add('hidden');importBox.classList.remove('hidden');importBox.scrollIntoView({behavior:'smooth',block:'start'});};
      fixBtn.onclick=()=>{
        if(!confirm('Perbaiki format NUPTK, NIDN, dan NIM?\n\nKolom diformat Teks dan angka 0 di depan dipulihkan (NUPTK 16 digit, NIDN 10 digit). Username akun dosen yang memakai nilai lama ikut diperbaiki.'))return;
        fixBtn.disabled=true;msg.textContent='Memperbaiki format...';
        callServer('apiRepairIdentifierFormats',[sessionToken],r=>{fixBtn.disabled=false;dropApiMemo();showToast(r.message);msg.textContent=r.message+(r.detail&&r.detail.length?' Contoh: '+r.detail.slice(0,6).join(' | '):'');loadAll();},e=>{fixBtn.disabled=false;msg.textContent=serverError(e);});
      };
    }

    // kotak form
    const formBox=document.createElement('div');formBox.className='import-box module-editor-card hidden';formBox.style.marginTop='14px';ui.panel.appendChild(formBox);
    const fh=document.createElement('div');fh.className='section-heading';const formTitle=document.createElement('h4');formTitle.textContent='Data '+singular;const closeBtn=mkBtn('Tutup','secondary-btn');fh.append(formTitle,closeBtn);formBox.appendChild(fh);
    const hidden=document.createElement('input');hidden.type='hidden';formBox.appendChild(hidden);
    const form=document.createElement('div');form.className='form-grid';formBox.appendChild(form);
    const saveBtn=mkBtn('Simpan Data','primary-btn');const actionRow=document.createElement('div');actionRow.className='form-actions';actionRow.appendChild(saveBtn);formBox.appendChild(actionRow);

    // tabel
    const listHead=document.createElement('h4');listHead.className='module-list-title';listHead.textContent='Daftar '+singular;listHead.style.marginTop='24px';ui.panel.appendChild(listHead);
    const hint=document.createElement('p');hint.className='muted';hint.textContent='Klik status pada tabel untuk membuka kotak perubahan data.';ui.panel.appendChild(hint);
    const filterBar=document.createElement('div');filterBar.className='form-grid';let angkatanFilter=null,searchInput=null,taFilter=null,semStatusFilter=null,kelFilter=null;
    if(isMahasiswa){
      const fw=field('Filter Tahun Angkatan','filterAngkatan','select');angkatanFilter=fw.querySelector('select');angkatanFilter.add(new Option('Semua Angkatan',''));filterBar.appendChild(fw);
      const sw=field('Cari NIM / Nama','filterCariMhs','text');searchInput=sw.querySelector('input');searchInput.placeholder='Ketik NIM atau nama…';filterBar.appendChild(sw);
    }
    if(isDosen){
      const kw=field('Kelompok Dosen','filterKelompokDosen','select');kelFilter=kw.querySelector('select');
      [['','Semua Dosen'],['Homebase','Dosen Homebase'],['UPPS','Dosen UPPS']].forEach(x=>kelFilter.add(new Option(x[1],x[0])));filterBar.appendChild(kw);
    }
    if(isSemester){
      const tw=field('Filter Tahun Akademik','filterTahunAkademik','select');taFilter=tw.querySelector('select');taFilter.add(new Option('Semua Tahun Akademik',''));filterBar.appendChild(tw);
      const sw2=field('Status Semester','filterStatusSemester','select');semStatusFilter=sw2.querySelector('select');[['','Semua status'],['Aktif','Aktif'],['Nonaktif','Nonaktif']].forEach(x=>semStatusFilter.add(new Option(x[1],x[0])));filterBar.appendChild(sw2);
    }
    if(isMahasiswa||isSemester||isDosen)ui.panel.appendChild(filterBar);
    const tableWrap=document.createElement('div');tableWrap.className='table-wrap module-table-wrap';ui.panel.appendChild(tableWrap);
    const pager=document.createElement('div');pager.className='form-actions';pager.style.cssText='display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0 0';ui.panel.appendChild(pager);

    let config=null,rowsData=[],refs={},inputs={},built=false;
    function isDateField(k){return String(k).toLowerCase().includes('tanggal');}
    function optionTo(sel,v,t){const o=document.createElement('option');o.value=v;o.textContent=t;sel.appendChild(o);}
    function buildForm(){
      if(built)return;built=true;
      config.fields.forEach(f=>{
        const k=f[0];const wrap=document.createElement('div');const label=document.createElement('label');label.textContent=f[1];let input;
        if(k==='Status'){input=document.createElement('select');optionTo(input,'Aktif','Aktif');optionTo(input,'Nonaktif','Nonaktif');}
        else if(k==='KelompokDosen'){input=document.createElement('select');optionTo(input,'Homebase','Dosen Homebase');optionTo(input,'UPPS','Dosen UPPS');}
        else if(REF[k]){input=document.createElement('select');}
        else{input=document.createElement('input');if(isDateField(k))input.type='date';else if(['SKS','TargetNilai','TargetPersentase','TahunMulai','TahunAkhir','Angkatan','SemesterRekomendasi'].includes(k))input.type='number';else input.type='text';}
        input.id='master_'+k;wrap.append(label,input);form.appendChild(wrap);inputs[k]=input;
      });
    }
    function fillTaFilter(){
      if(!taFilter)return;const keep=taFilter.value;taFilter.textContent='';taFilter.add(new Option('Semua Tahun Akademik',''));
      (refs['Tahun Akademik']||[]).slice().sort((a,b)=>String(b.NamaTahunAkademik||'').localeCompare(String(a.NamaTahunAkademik||''))).forEach(r=>taFilter.add(new Option(r.NamaTahunAkademik||r.TahunAkademikID,r.TahunAkademikID)));
      taFilter.value=keep;
      if(!keep){const aktif=appData&&appData.appSettings&&appData.appSettings.tahunAkademikAktif;if(aktif&&(refs['Tahun Akademik']||[]).some(r=>String(r.TahunAkademikID)===String(aktif)))taFilter.value=String(aktif);}
    }
    function fillRefOptions(){
      Object.keys(REF).forEach(k=>{
        const sel=inputs[k];if(!sel)return;const rf=REF[k];const keep=sel.value;sel.textContent='';optionTo(sel,'','— Pilih —');
        (refs[rf.module]||[]).filter(r=>!rf.active||String(r.Status)==='Aktif').forEach(r=>optionTo(sel,r[rf.value],rf.label(r)));
        if(keep)sel.value=keep;
      });
    }
    function cellText(f,row){
      let v=row[f[0]];if(v===undefined||v===null)v='';
      const rf=REF[f[0]];if(rf){const r=(refs[rf.module]||[]).find(x=>String(x[rf.value])===String(v));return r?rf.label(r):String(v);}
      if(isDateField(f[0]))return String(v).slice(0,10);
      return String(v);
    }
    const PAGE_SIZE=50;let page=1,filtered=[],byAng=null,searchTimer=null;
    function matchRows(){
      let base=rowsData;
      if(isDosen&&kelFilter&&kelFilter.value)base=base.filter(r=>String(r.KelompokDosen||'Homebase')===kelFilter.value);
      if(isMahasiswa&&angkatanFilter&&angkatanFilter.value&&byAng)base=byAng[angkatanFilter.value]||[];
      const q=searchInput?searchInput.value.trim().toLowerCase():'';
      const ta=taFilter?taFilter.value:'',st=semStatusFilter?semStatusFilter.value:'';
      if(!q&&!ta&&!st)return base;
      return base.filter(r=>{
        if(q&&String(r.NIM||'').toLowerCase().indexOf(q)<0&&String(r.NamaMahasiswa||'').toLowerCase().indexOf(q)<0)return false;
        if(ta&&String(r.TahunAkademikID)!==ta)return false;
        if(st&&String(r.Status||'Aktif')!==st)return false;
        return true;
      });
    }
    function renderRows(resetPage){
      if(resetPage!==false)page=1;
      filtered=matchRows();const total=filtered.length;pager.textContent='';
      if(!total){tableWrap.textContent='Belum ada data untuk filter ini.';return;}
      const pages=Math.max(1,Math.ceil(total/PAGE_SIZE));if(page>pages)page=pages;
      const start=(page-1)*PAGE_SIZE,slice=filtered.slice(start,start+PAGE_SIZE);
      const cols=config.fields.filter(f=>f[0]!=='Status'&&!(isMahasiswa&&f[0]==='Angkatan'));
      const parts=['<table class="accounts-table tbl-clean"><thead><tr><th>No</th>'];
      cols.forEach(f=>parts.push('<th>'+escH(f[1])+'</th>'));parts.push('<th>Status</th></tr></thead><tbody>');
      slice.forEach((row,i)=>{
        parts.push('<tr><td>'+(start+i+1)+'</td>');
        cols.forEach(f=>parts.push('<td>'+escH(cellText(f,row))+'</td>'));
        const b=pill(row.Status||'Aktif');b.dataset.i=String(start+i);b.style.cursor='pointer';b.title='Klik untuk membuka kotak perubahan';b.setAttribute('role','button');b.tabIndex=0;
        parts.push('<td>'+b.outerHTML+'</td></tr>');
      });
      parts.push('</tbody></table>');tableWrap.innerHTML=parts.join('');
      if(pages>1||total>PAGE_SIZE){
        const prev=mkBtn('‹ Sebelumnya','secondary-btn'),next=mkBtn('Berikutnya ›','secondary-btn');
        prev.disabled=page<=1;next.disabled=page>=pages;
        prev.onclick=()=>{page--;renderRows(false);tableWrap.scrollIntoView({block:'nearest'});};
        next.onclick=()=>{page++;renderRows(false);tableWrap.scrollIntoView({block:'nearest'});};
        pager.append(prev,el('span','muted','Menampilkan '+(start+1)+'–'+Math.min(start+PAGE_SIZE,total)+' dari '+total+' data (halaman '+page+'/'+pages+')'),next);
      }else pager.appendChild(el('span','muted','Total '+total+' data'));
    }
    tableWrap.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-i]');if(t&&filtered[Number(t.dataset.i)])openForm(filtered[Number(t.dataset.i)]);});
    tableWrap.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const t=e.target.closest&&e.target.closest('[data-i]');if(t&&filtered[Number(t.dataset.i)]){e.preventDefault();openForm(filtered[Number(t.dataset.i)]);}});
    if(angkatanFilter)angkatanFilter.addEventListener('change',()=>renderRows());
    if(kelFilter)kelFilter.addEventListener('change',()=>renderRows());
    if(taFilter)taFilter.addEventListener('change',()=>renderRows());
    if(semStatusFilter)semStatusFilter.addEventListener('change',()=>renderRows());
    if(searchInput)searchInput.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>renderRows(),200);});
    function openForm(row){
      if(!config)return;importBox.classList.add('hidden');
      hidden.value=row?row[config.id]:'';formTitle.textContent=(row?'Ubah ':'Tambah ')+singular;
      config.fields.forEach(f=>{
        const k=f[0],inp=inputs[k];let v=row?row[k]:'';if(v===undefined||v===null)v='';
        if(isDateField(k))v=String(v).slice(0,10);
        if(inp.tagName==='SELECT'){
          if(!row&&k==='Status')v='Aktif';
          if(!row&&k==='KelompokDosen')v='Homebase';
          if(v&&!Array.from(inp.options).some(o=>o.value===String(v))){const rf=REF[k];const r=rf?(refs[rf.module]||[]).find(x=>String(x[rf.value])===String(v)):null;optionTo(inp,v,r?rf.label(r):String(v));}
          inp.value=String(v);
        } else inp.value=v;
      });
      msg.textContent=row?'Mengubah data '+singular+'.':'';
      formBox.classList.remove('hidden');formBox.scrollIntoView({behavior:'smooth',block:'start'});
    }
    function loadAll(done){
      callServer('apiGetAdminMasterData',[sessionToken,name],data=>{
        config=data.config;rowsData=data.rows||[];
        if(name==='Tahun Akademik')rowsData=rowsData.slice().sort((a,b)=>String(a.NamaTahunAkademik||'').localeCompare(String(b.NamaTahunAkademik||''),'id',{numeric:true}));
        config.fields=config.fields.map(f=>f[0]==='TahunAkademikID'?[f[0],'Tahun Akademik']:f[0]==='KurikulumID'?[f[0],'Kurikulum']:f);
        byAng=null;
        if(isMahasiswa){byAng={};rowsData.forEach(r=>{const k=String(r.Angkatan||'').trim();(byAng[k]||(byAng[k]=[])).push(r);});}
        if(angkatanFilter){const keep=angkatanFilter.value;const years=Object.keys(byAng||{}).filter(Boolean).sort();angkatanFilter.textContent='';angkatanFilter.add(new Option('Semua Angkatan',''));years.forEach(y=>angkatanFilter.add(new Option(y,y)));angkatanFilter.value=keep;}
        const needs=Array.from(new Set(config.fields.map(f=>REF[f[0]]).filter(Boolean).map(r=>r.module)));
        let pending=needs.length;
        const finish=()=>{buildForm();fillRefOptions();fillTaFilter();renderRows(false);if(done)done();};
        if(!pending){finish();return;}
        needs.forEach(m=>callServer('apiGetAdminMasterData',[sessionToken,m],d=>{refs[m]=d.rows||[];pending--;if(pending===0)finish();},e=>{msg.textContent=serverError(e);}));
      },e=>{msg.textContent=serverError(e);});
    }
    newBtn.onclick=()=>openForm(null);
    closeBtn.onclick=()=>formBox.classList.add('hidden');
    refreshBtn.onclick=()=>{msg.textContent='Memuat data terbaru...';loadAll(()=>{msg.textContent='Data terbaru dimuat.';});};
    saveBtn.onclick=()=>{
      if(!config)return;const payload={id:hidden.value};config.fields.forEach(f=>payload[f[0]]=inputs[f[0]].value);
      saveBtn.disabled=true;msg.textContent='Menyimpan...';
      callServer('apiSaveAdminMasterData',[sessionToken,name,payload],r=>{saveBtn.disabled=false;showToast(r.message);loadAll(()=>{msg.textContent=r.message;formBox.classList.add('hidden');});},e=>{saveBtn.disabled=false;msg.textContent=serverError(e);});
    };
    loadAll();
  }
  function downloadImportTemplate(keyHeader,fileName,extra){if(typeof XLSX==='undefined'){showToast('Library Excel belum dimuat.');return;}const ws=XLSX.utils.aoa_to_sheet([[keyHeader,'NAMA'].concat(extra||[])]);for(let r=2;r<=1001;r++){ws['A'+r]={t:'s',v:'',z:'@'};}ws['!ref']='A1:'+((extra&&extra.length)?'C':'B')+'1001';ws['!cols']=[{wch:22},{wch:35},{wch:16}];const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'DATA');XLSX.writeFile(wb,fileName);}

  function renderProgramStandards(){
    const ui=moduleRoot('Standar OBE Program Studi','Hanya Ketua Program Studi yang dapat mengubah target CPL, target ketercapaian mahasiswa, dan nilai ambang. Nilai ambang awal ditetapkan 66.');
    const form=document.createElement('div');form.className='form-grid';
    ['Target ketercapaian CPL (%)','Target ketercapaian mahasiswa (%)','Nilai ambang (0–100)'].forEach((label,i)=>form.appendChild(field(label,['stdCpl','stdMhs','stdThreshold'][i],'number')));
    ui.panel.appendChild(form);const msg=document.createElement('div');msg.className='message';ui.panel.appendChild(msg);
    callServer('apiGetProgramStandards',[sessionToken],d=>{$('stdCpl').value=d.targetCpl;$('stdMhs').value=d.targetMahasiswa;$('stdThreshold').value=d.threshold;},e=>msg.textContent=serverError(e));
    addAction(ui.panel,'Simpan Standar OBE',()=>{
      const payload={targetCpl:$('stdCpl').value,targetMahasiswa:$('stdMhs').value,threshold:$('stdThreshold').value};
      callServer('apiSaveProgramStandards',[sessionToken,payload],r=>{msg.textContent=r.message;showToast(r.message);},e=>msg.textContent=serverError(e));
    });
  }
  let obeSpiderChart=null;
  /* Ikon SK penugasan: dokumen biru = link sudah terisi (klik membuka); dokumen abu-abu = belum ada. onMissing (opsional) dipakai Admin untuk menambahkan link. */
  function skDriveIcon(link,onMissing){
    const ok=/^https:\/\/(drive|docs)\.google\.com\//i.test(String(link||''));
    const b=document.createElement('button');b.type='button';
    const t=ok?'Buka SK penugasan':(onMissing?'Belum ada SK — klik untuk menambahkan link':'SK penugasan belum diunggah Admin');
    b.title=t;b.setAttribute('aria-label',t);
    const c=ok?'#2563eb':'#94a3b8';
    b.style.cssText='width:36px;height:36px;padding:0;margin:0;border-radius:10px;border:1px solid '+(ok?'#BFD3F8':'#E2E8F0')+';background:'+(ok?'#EAF2FE':'#F1F5F9')+';display:inline-grid;place-items:center;box-shadow:none;flex:none;cursor:'+((ok||onMissing)?'pointer':'default');
    b.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="'+c+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/><line x1="8" y1="9" x2="10" y2="9"/></svg>';
    if(ok)b.onclick=()=>window.open(String(link),'_blank','noopener');
    else if(onMissing)b.onclick=onMissing;
    return b;
  }
  function obeTable(headers,rows,opts){
    opts=opts||{};
    const table=document.createElement('table');table.className='accounts-table';
    const thead=document.createElement('thead'),hr=document.createElement('tr');
    headers.forEach(h=>{const th=document.createElement('th');th.textContent=h;hr.appendChild(th);});thead.appendChild(hr);table.appendChild(thead);
    const body=document.createElement('tbody');
    rows.forEach(r=>{const tr=document.createElement('tr');
      r.forEach((v,i)=>{const td=document.createElement('td');
        const isNum=typeof v==='number';
        td.textContent=(v===null||v===undefined||v==='')?((v===''&&opts.blankEmpty)?'':'—'):(isNum?String(Math.round(v*100)/100):v);
        if(opts.statusCol!==undefined&&i===opts.statusCol){if(v==='Tercapai')td.className='sc-pass';else if(v==='Perlu Perbaikan'||v==='Tidak Tercapai')td.className='sc-fail';}
        if(isNum&&opts.scoreFrom!==undefined&&i>=opts.scoreFrom&&i<opts.scoreFrom+(opts.scoreCount||9)&&opts.threshold!==undefined&&v<opts.threshold)td.style.color='#b42318';
        tr.appendChild(td);});
      body.appendChild(tr);});
    if(opts.boldLast&&body.lastChild)body.lastChild.style.fontWeight='700';
    table.appendChild(body);return table;
  }
  function obeCplLabels(){return [1,2,3,4,5,6,7,8,9].map(n=>'CPL'+n);}
  function drawObeSpider(canvas,values,label){
    if(!canvas||typeof Chart==='undefined')return;
    if(obeSpiderChart)obeSpiderChart.destroy();
    obeSpiderChart=new Chart(canvas,{type:'radar',
      data:{labels:obeCplLabels(),datasets:[{label:label,data:values.map(v=>v===null||v===undefined?null:Math.max(0,Math.min(100,Number(v)))),spanGaps:true,fill:true,
        backgroundColor:'rgba(55,116,180,0.18)',borderColor:'#3774b4',pointBackgroundColor:'#17365d',pointBorderColor:'#fff',borderWidth:2,pointRadius:4}]},
      options:{responsive:true,maintainAspectRatio:false,
        scales:{r:{min:0,max:100,ticks:{stepSize:20,backdropColor:'transparent',font:{size:9}},pointLabels:{font:{size:11,weight:'600'},color:'#52657c'},grid:{color:'#e6edf5'},angleLines:{color:'#e6edf5'}}},
        plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>ctx.raw===null?'Belum ada nilai':(Math.round(ctx.raw*100)/100)}}}}});
  }
  /* Filter bersama untuk halaman laporan: Tahun Akademik, Status tahun akademik, Semester (Ganjil/Genap), Angkatan.
     params() menghasilkan filter untuk server; init(filterOptions) mengisi pilihan dari respons server pertama. */
  function learnFilterBar(panel,prefix,onChange,defaultTa){
    const form=el('div','form-grid');
    const taW=field('Tahun Akademik',prefix+'Ta','select'),stW=field('Status tahun akademik',prefix+'St','select'),semW=field('Semester',prefix+'Sem','select'),angW=field('Angkatan',prefix+'Ang','select');
    form.append(taW,stW,semW,angW);panel.appendChild(form);
    const taSel=taW.querySelector('select'),stSel=stW.querySelector('select'),semSel=semW.querySelector('select'),angSel=angW.querySelector('select');
    taSel.add(new Option('Semua Tahun Akademik',''));
    stSel.add(new Option('Semua (aktif & nonaktif)','semua'));stSel.add(new Option('Aktif','aktif'));stSel.add(new Option('Nonaktif','nonaktif'));
    semSel.add(new Option('Semua (Ganjil & Genap)',''));semSel.add(new Option('Ganjil','G'));semSel.add(new Option('Genap','E'));
    angSel.add(new Option('Semua Angkatan',''));
    let semOpts=[],ready=false,defTa=String(defaultTa||'');
    const statusOk=a=>stSel.value==='semua'||(stSel.value==='aktif'?a:!a);
    function scope(){
      if(!taSel.value&&stSel.value==='semua'&&!semSel.value)return null;
      return semOpts.filter(x=>(!taSel.value||x.tahunAkademikId===taSel.value)&&statusOk(x.aktif)&&(!semSel.value||learnSemKind(x.name)===semSel.value)).map(x=>x.id);
    }
    return {
      params:function(){const f={};if(taSel.value)f.tahunAkademikId=taSel.value;else if(!ready&&defTa)f.tahunAkademikId=defTa;if(angSel.value)f.angkatan=angSel.value;const sc=scope();if(sc)f.semIds=sc;return f;},
      init:function(fo){
        if(ready)return;ready=true;fo=fo||{};
        (fo.tahunAkademik||[]).slice().sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'id',{numeric:true})).forEach(t=>taSel.add(new Option(t.name,t.id)));
        (fo.angkatan||[]).slice().sort().forEach(a=>angSel.add(new Option(a,a)));
        semOpts=fo.semester||[];
        if(defTa&&(fo.tahunAkademik||[]).some(t=>String(t.id)===defTa))taSel.value=defTa;else defTa='';
        [taSel,stSel,semSel,angSel].forEach(s=>s.addEventListener('change',()=>{if(typeof onChange==='function')onChange();}));
      }
    };
  }
  /* ---------- MAHASISWA PERLU BANTUAN (Kriteria 3.2.2) ---------- */
  function renderSupportList(){
    const ui=moduleRoot('Mahasiswa Perlu Bantuan','Daftar mahasiswa yang memiliki minimal satu mata kuliah bermasalah (total nilai di bawah ambang, huruf D/E, atau ada CPMK di bawah ambang), sebagai dasar pembimbingan akademik, remedial, atau konseling. Gunakan filter angkatan, tahun akademik (aktif/nonaktif), dan semester (Ganjil/Genap).');
    let last=null,seq=0;
    const fb=learnFilterBar(ui.panel,'sup',()=>load(),appData&&appData.appSettings&&appData.appSettings.tahunAkademikAktif);
    const out=el('div');out.style.marginTop='12px';ui.panel.appendChild(out);
    function render(){
      out.textContent='';const d=last;if(!d)return;
      const rs=d.ringkasan;
      const grid=el('div','stats-grid');
      grid.appendChild(statCard('Mahasiswa dinilai',rs.dinilai,'♧','Sesuai filter'));
      grid.appendChild(statCard('Perlu bantuan',rs.perluBantuan!==undefined?rs.perluBantuan:(rs.tinggi+rs.sedang),'♧','Prioritas tinggi + sedang (angka yang sama di Monitoring dan Evaluasi)'));
      grid.appendChild(statCard('Prioritas tinggi',rs.tinggi,'!','Perlu pendampingan segera'));
      grid.appendChild(statCard('Prioritas sedang',rs.sedang,'◎','1–2 mata kuliah bermasalah'));
      grid.appendChild(statCard('Perlu perhatian',rs.perhatian,'◉','Informasi: CPL rata-rata di bawah ambang (tidak dihitung perlu bantuan)'));
      out.appendChild(grid);
      if(!d.rows.length){out.appendChild(el('p','muted','Tidak ada mahasiswa yang memenuhi kriteria pada filter ini.'));return;}
      const heads=['No','NIM','Nama','Angkatan','MK dinilai','MK di bawah ambang','Rata-rata nilai','CPL di bawah ambang','Level'];
      const rows=d.rows.map((r,i)=>[i+1,r.nim,r.nama,r.angkatan,r.mkDinilai,r.mkBawah?r.mkBawah+' ('+r.mkBawahKode+')':0,r.rata,r.cplBawah||'—',r.level]);
      const ex=mkBtn('Unduh Excel','secondary-btn');ex.style.margin='12px 0';out.appendChild(ex);
      const t=obeTable(heads,rows,{scoreFrom:6,scoreCount:1,threshold:d.threshold});
      tidyQualityTable(t,{nowrap:[0,1,3,4,6,8],center:[0,3,4,6,8],minWidth:{2:'160px',5:'160px',7:'140px'}});
      Array.from(t.querySelectorAll('tbody tr')).forEach(tr=>{const c=tr.children[8],v=c.textContent.trim();c.textContent='';const sp=document.createElement('span');sp.textContent=v;
        sp.style.cssText='display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:650;white-space:nowrap;'+(v==='Tinggi'?'background:#FDECEC;color:#b42318':v==='Sedang'?'background:#FFF4D6;color:#8a5a00':'background:#E8F0FE;color:#1d4ed8');c.appendChild(sp);});
      const w=el('div','table-wrap');w.appendChild(t);out.appendChild(w);
      ex.onclick=()=>exportXlsx('mahasiswa_perlu_bantuan.xlsx',[{name:'Perlu Bantuan',rows:[heads].concat(d.rows.map((r,i)=>[i+1,r.nim,r.nama,r.angkatan,r.mkDinilai,r.mkBawah,r.mkBawahKode,r.rata,r.cplBawah,r.level]))}]);
      out.appendChild(el('p','muted','Ambang nilai: '+d.threshold+'. Mata kuliah bermasalah = total nilai di bawah ambang, atau huruf D/E, atau minimal satu CPMK di bawah ambang. Tinggi: 3 mata kuliah bermasalah atau lebih, atau rata-rata nilai di bawah ambang. Sedang: 1–2 mata kuliah bermasalah. Definisi ini sama dengan temuan Mahasiswa perlu bantuan pada Monitoring dan Evaluasi dan pada Laporan. Perlu perhatian (hanya CPL rata-rata di bawah ambang) adalah informasi tambahan. Mahasiswa tanpa nilai tidak dihitung.'));
    }
    function load(){
      const my=++seq;out.textContent='Memuat daftar mahasiswa...';
      callServer('apiGetStudentsNeedingSupport',[sessionToken,fb.params()],d=>{if(my!==seq)return;fb.init(d.filterOptions);last=d;render();},e=>{if(my===seq)out.textContent=serverError(e);});
    }
    load();
  }

  /* ---------- BANDING NILAI (Kriteria 3.3.3) ---------- */
  function renderGradeAppeals(){
    const role=currentUser&&currentUser.role;
    if(role==='MAHASISWA')return renderStudentAppeals();
    const ui=moduleRoot('Banding Nilai','Banding nilai yang diajukan mahasiswa. Dosen PJMK mata kuliah terkait dan Ketua Prodi dapat menerima atau menolak banding beserta tanggapan tertulis; UPM dan Admin hanya melihat.');
    const wrap=el('div');ui.panel.appendChild(wrap);wrap.textContent='Memuat data banding...';
    function load(){
      callServer('apiGetGradeAppealsForReview',[sessionToken],d=>{
        wrap.textContent='';
        if(!d.pjmk){wrap.appendChild(el('p','muted','Menu ini untuk Dosen PJMK. Anda belum berstatus PJMK pada mata kuliah mana pun.'));return;}
        if(!d.rows.length){wrap.appendChild(el('p','muted','Belum ada banding nilai.'));return;}
        const heads=['NIM','Nama','Mata Kuliah','Nilai','Alasan banding','Status','Tanggapan','Diajukan','Aksi'];
        const t=obeTable(heads,d.rows.map(r=>[r.nim,r.nama,r.mk,r.nilai===null?null:r.nilai+(r.huruf?' ('+r.huruf+')':''),r.alasan,r.status,r.tanggapan||'—',r.diajukan,'']));
        tidyQualityTable(t,{nowrap:[0,3,5,7,8],center:[3,5,8],minWidth:{2:'170px',4:'240px',6:'200px'},preLine:[4,6]});
        Array.from(t.querySelectorAll('tbody tr')).forEach((tr,i)=>{
          const r=d.rows[i];const c=tr.children[5],v=c.textContent.trim();c.textContent='';const sp=document.createElement('span');sp.textContent=v;
          sp.style.cssText='display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:650;white-space:nowrap;'+(v==='Diterima'?'background:#D9F3EF;color:#0b6b5e':v==='Ditolak'?'background:#FDECEC;color:#b42318':'background:#FFF4D6;color:#8a5a00');c.appendChild(sp);
          const act=tr.lastElementChild;act.textContent='';
          if(d.canRespond&&r.status==='Diajukan'){
            const ok=mkBtn('Terima','table-save'),no=mkBtn('Tolak','danger-btn');no.style.marginLeft='6px';
            const send=(decision)=>{const note=prompt('Tanggapan untuk mahasiswa (wajib, minimal 5 karakter):');if(!note)return;ok.disabled=no.disabled=true;
              callServer('apiRespondGradeAppeal',[sessionToken,{id:r.id,decision:decision,note:note}],res=>{showToast(res.message);load();},e=>{ok.disabled=no.disabled=false;alert(serverError(e));});};
            ok.onclick=()=>send('Diterima');no.onclick=()=>send('Ditolak');act.append(ok,no);
          }else act.textContent='—';
        });
        const tw=el('div','table-wrap');tw.appendChild(t);wrap.appendChild(tw);
        wrap.appendChild(el('p','muted','Banding diterima tidak mengubah nilai secara otomatis. Perbaikan nilai dilakukan dosen melalui Input Nilai sesuai prosedur; perubahan tercatat dalam riwayat nilai.'));
      },e=>{wrap.textContent=serverError(e);});
    }
    load();
  }
  function renderStudentAppeals(){
    const ui=moduleRoot('Banding Nilai','Ajukan banding bila Anda merasa ada kekeliruan pada nilai mata kuliah. Banding ditanggapi oleh Dosen PJMK atau Ketua Prodi, dan hasilnya muncul di sini serta pada notifikasi.');
    const selW=field('Mata kuliah yang dibanding','bndPid','select');ui.panel.appendChild(selW);
    const sel=selW.querySelector('select');sel.add(new Option('Memuat mata kuliah...',''));
    const ta=document.createElement('textarea');ta.id='bndReason';ta.rows=4;ta.style.cssText='width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;font:inherit;box-sizing:border-box';
    ta.placeholder='Jelaskan bagian nilai yang dipertanyakan dan alasannya (minimal 15 karakter).';
    const lw=el('div');lw.style.marginTop='10px';lw.appendChild(el('label',null,'Alasan banding'));lw.appendChild(ta);ui.panel.appendChild(lw);
    const msg=el('div','message');
    addAction(ui.panel,'Ajukan Banding',()=>{
      if(!sel.value){msg.textContent='Pilih mata kuliah terlebih dahulu.';return;}
      callServer('apiSubmitGradeAppeal',[sessionToken,{pid:sel.value,reason:ta.value}],r=>{msg.textContent=r.message;showToast(r.message);ta.value='';load();},e=>{msg.textContent=serverError(e);});
    });
    ui.panel.appendChild(msg);
    const list=el('div','table-wrap');list.style.marginTop='18px';ui.panel.appendChild(list);
    function load(){
      callServer('apiGetMyGradeAppeals',[sessionToken],d=>{
        sel.textContent='';sel.add(new Option(d.courses.length?'Pilih mata kuliah':'Belum ada nilai yang dapat dibanding',''));
        d.courses.forEach(c=>{const o=new Option(c.label+' — nilai '+(c.total===null?'-':c.total)+(c.huruf?' ('+c.huruf+')':'')+(c.open?' — banding sedang diproses':''),c.pid);if(c.open)o.disabled=true;sel.add(o);});
        list.textContent='';list.appendChild(el('h4',null,'Riwayat banding saya'));
        if(!d.appeals.length){list.appendChild(el('p','muted','Belum ada banding yang diajukan.'));return;}
        const t=obeTable(['Mata Kuliah','Nilai saat banding','Alasan','Status','Tanggapan','Diajukan'],d.appeals.map(r=>[r.mk,r.nilai===null?null:r.nilai+(r.huruf?' ('+r.huruf+')':''),r.alasan,r.status,r.tanggapan||'—',r.diajukan]));
        tidyQualityTable(t,{nowrap:[1,3,5],center:[1,3],minWidth:{0:'170px',2:'240px',4:'200px'},preLine:[2,4],badgeCol:3});
        const w=el('div','table-wrap');w.appendChild(t);list.appendChild(w);
      },e=>{list.textContent=serverError(e);});
    }
    load();
  }

  function learnStatus(vals,thr){
    const v=(vals||[]).filter(x=>x!==null&&x!==undefined);
    if(!v.length)return 'Belum Ada Nilai';
    return v.every(x=>Number(x)>=thr)?'Tercapai':'Tidak Tercapai';
  }
  // Tabel per semester kurikulum: No, Kode MK, Mata Kuliah, capaian 1..n, Status.
  function learnSemesterTables(host,courses,cfg){
    const thr=Number(cfg.threshold)||0;
    courses=courses.filter(c=>Number(c.semesterNo)>0);   // mata kuliah tanpa pemetaan semester belum ditampilkan
    if(!courses.length){host.appendChild(el('p','muted','Belum ada mata kuliah yang dipetakan ke semester. Mata kuliah akan tampil setelah Semester Rekomendasi diisi pada data mata kuliah.'));return;}
    const groups={};
    courses.forEach(c=>{const k=String(Number(c.semesterNo));(groups[k]||(groups[k]=[])).push(c);});
    let n=cfg.min;courses.forEach(c=>{n=Math.max(n,(cfg.vals(c)||[]).length);});
    const heads=['No','Kode MK','Mata Kuliah'];for(let i=1;i<=n;i++)heads.push(cfg.head(i));heads.push('Status');
    Object.keys(groups).sort((a,b)=>(Number(a)||999)-(Number(b)||999)).forEach(k=>{
      const h=el('h4',null,'Semester '+k);h.style.margin='16px 0 6px';host.appendChild(h);
      const rows=groups[k].map((c,i)=>{
        const v=(cfg.vals(c)||[]).slice();while(v.length<n)v.push(null);
        return [i+1,c.kode,c.nama].concat(v,[learnStatus(v,thr)]);
      });
      const wrapT=el('div','table-wrap');
      wrapT.appendChild(obeTable(heads,rows,{scoreFrom:3,scoreCount:n,threshold:thr,statusCol:3+n}));
      host.appendChild(wrapT);
    });
  }
  function learnSemKind(name){
    const n=String(name||'').toLowerCase();
    if(n.indexOf('ganjil')>=0)return 'G';if(n.indexOf('genap')>=0)return 'E';
    const m=n.match(/(\d+)/);return m?(Number(m[1])%2===1?'G':'E'):'';
  }
  /* ---------- INFOGRAFIS KETERCAPAIAN CPMK (cetak / simpan PDF) ---------- */
  /* Logo Universitas Widya Nusantara (khusus untuk laporan infografis) */
  const UWN_LOGO='data:image/png;base64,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';
  function loadQrLib(cb){
    if(typeof window.qrcode==='function'){cb();return;}
    let done=false;const fin=()=>{if(!done){done=true;cb();}};
    const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';s.onload=fin;s.onerror=fin;document.head.appendChild(s);setTimeout(fin,4000);
  }
  function openCpmkInfographic(d,meta,win){
    const esc=v=>String(v===undefined||v===null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const f2=v=>(Math.round(v*100)/100).toFixed(2).replace('.',',');
    const COL=['#17365D','#3F9B4B','#E0A91B','#D64545'],NAM=['Excellent','Good','Satisfy','Failed'];
    const add=(a,b)=>a.map((x,i)=>x+b[i]),tot=a=>a.reduce((s,x)=>s+x,0),pc=(a,i)=>{const t=tot(a);return t?a[i]*100/t:0;};
    let T=[0,0,0,0],nCpmk=0,failedCpmk=0;
    const mk=(d.courses||[]).map(c=>{let C=[0,0,0,0];(c.cpmk||[]).forEach(x=>{C=add(C,x.c);nCpmk++;if(x.c[3]>0)failedCpmk++;});return {kode:c.kode,nama:c.nama,sem:Number(c.semester)||0,nc:(c.cpmk||[]).length,c:C};}).filter(c=>tot(c.c)>0);
    mk.forEach(c=>{T=add(T,c.c);});
    const N=tot(T);
    if(!N){if(win)try{win.close();}catch(e){}showToast('Belum ada nilai CPMK pada filter ini.');return;}
    const thr=Number(d.threshold)||0,bd=d.batas||{excellent:82,good:70};
    const bySem={};mk.forEach(c=>{bySem[c.sem]=add(bySem[c.sem]||[0,0,0,0],c.c);});
    const bySemMk={};mk.forEach(c=>{bySemMk[c.sem]=(bySemMk[c.sem]||0)+1;});
    const sk=Object.keys(bySem).map(Number).sort((a,b)=>(a||99)-(b||99));
    const semLab=k=>k?'Smt '+k:'Lainnya';
    const ehg=pc(T,0)+pc(T,1);
    /* donut */
    const mkDonut=(arr)=>{const R=70,CI=2*Math.PI*R,n=tot(arr);let off=0;
      const svg='<svg viewBox="0 0 200 200" width="185" height="185"><g transform="rotate(-90 100 100)">'+arr.map((v,i)=>{const len=v/n*CI;const s='<circle cx="100" cy="100" r="'+R+'" fill="none" stroke="'+COL[i]+'" stroke-width="38" stroke-dasharray="'+len+' '+(CI-len)+'" stroke-dashoffset="'+(-off)+'"/>';off+=len;return s;}).join('')+'</g><text x="100" y="99" text-anchor="middle" font-size="25" font-weight="800" fill="#17365D">'+f2(pc(arr,0)+pc(arr,1))+'%</text><text x="100" y="117" text-anchor="middle" font-size="10" fill="#64748b">Excellent + Good</text></svg>';
      const lg=arr.map((v,i)=>'<div class="lg"><i style="background:'+COL[i]+'"></i><div><b>'+NAM[i]+'</b><br>'+f2(v*100/n)+'%</div></div>').join('');
      return '<div class="dn">'+svg+'<div>'+lg+'</div></div>';};
    const donutBox=mkDonut(T);
    /* grafik batang per semester */
    const W=340,gw=(W-30)/sk.length,bw=Math.min(26,gw*.34);
    let bars='<line x1="26" y1="170" x2="'+W+'" y2="170" stroke="#94a3b8"/>';
    [0,50,100].forEach(g=>{const y=170-g*1.5;bars+='<text x="22" y="'+(y+3)+'" font-size="8" text-anchor="end" fill="#64748b">'+g+'</text>'+(g?'<line x1="26" y1="'+y+'" x2="'+W+'" y2="'+y+'" stroke="#e2e8f0"/>':'');});
    sk.forEach((k,ix)=>{const x0=30+ix*gw+(gw-2*bw-2)/2;[0,1].forEach(j=>{const v=pc(bySem[k],j),h=v*1.5,x=x0+j*(bw+2);bars+='<rect x="'+x+'" y="'+(170-h)+'" width="'+bw+'" height="'+h+'" fill="'+COL[j]+'"/><text x="'+(x+bw/2)+'" y="'+(167-h)+'" font-size="7.5" text-anchor="middle" fill="#334155">'+Math.round(v)+'</text>';});bars+='<text x="'+(x0+bw+1)+'" y="184" font-size="8.5" text-anchor="middle" fill="#334155">'+esc(semLab(k))+'</text>';});
    const barSvg='<svg viewBox="0 0 '+W+' 192" width="100%">'+bars+'</svg>';
    /* peringkat */
    const rank=(arr,i,asc)=>arr.map(c=>({c:c,v:pc(c.c,i)})).filter(x=>asc?x.v>0:true).sort((a,b)=>b.v-a.v).slice(0,5);
    const topE=rank(mk,0),topF=rank(mk,3,true);
    const hb=(list,col)=>list.length?list.map(x=>'<div class="hb"><span class="hl">'+esc(x.c.kode)+'</span><span class="ht"><span style="width:'+Math.min(100,x.v)+'%;background:'+col+'"></span></span><span class="hv">'+f2(x.v)+'%</span></div><div class="hn">'+esc(x.c.nama)+'</div>').join(''):'<p class="mut">Tidak ada mata kuliah dengan capaian Failed.</p>';
    /* tabel semester */
    const semRows=sk.map(k=>'<tr><td>'+esc(k?'Semester '+k:'Tanpa semester')+'</td><td>'+bySemMk[k]+'</td>'+[0,1,2,3].map(i=>'<td style="color:'+COL[i]+';font-weight:700">'+f2(pc(bySem[k],i))+'</td>').join('')+'</tr>').join('');
    const bestSem=sk.slice().sort((a,b)=>pc(bySem[b],0)-pc(bySem[a],0))[0];
    const findings=[
      'Capaian Excellent dan Good mencapai <b>'+f2(ehg)+'%</b> dari seluruh hasil CPMK yang terukur.',
      pc(T,3)>0?'Capaian Failed sebesar <b>'+f2(pc(T,3))+'%</b>; terdapat <b>'+failedCpmk+'</b> CPMK dengan mahasiswa di bawah ambang ('+thr+').':'<b>Tidak ada</b> capaian Failed pada seluruh CPMK yang terukur.',
      'Capaian Excellent tertinggi ada pada <b>'+esc(semLab(bestSem))+'</b> ('+f2(pc(bySem[bestSem],0))+'%).'
    ];
    const kpi=(c,big,lab,txt)=>'<div class="kpi" style="border-color:'+c+'"><div class="kb" style="color:'+c+'">'+big+'</div><div class="kl" style="color:'+c+'">'+lab+'</div><p>'+txt+'</p></div>';
    const mkSorted=mk.slice().sort((a,b)=>(a.sem||99)-(b.sem||99)||String(a.kode).localeCompare(String(b.kode),'id',{numeric:true}));
    const lamp=mkSorted.map((c,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(c.kode)+'</td><td class="l">'+esc(c.nama)+'</td><td>'+(c.sem||'—')+'</td><td>'+c.nc+'</td>'+[0,1,2,3].map(j=>'<td>'+f2(pc(c.c,j))+'</td>').join('')+'</tr>').join('');
    const logo='<img src="'+UWN_LOGO+'" class="logo">';
    const css='*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{margin:0;background:#e5e7eb;font-family:Arial,Helvetica,sans-serif;color:#1e293b;font-size:11px}:root{--pw:210mm;--ph:297mm}.page{width:var(--pw);height:calc(var(--ph) - 1mm);margin:0 auto 10px;background:#fff;position:relative;overflow:hidden;break-inside:avoid}.page.flow{height:auto;min-height:calc(var(--ph) - 1mm);overflow:visible}thead{display:table-header-group}tr{break-inside:avoid}.bar{position:fixed;right:16px;top:12px;display:flex;gap:8px;z-index:9}.bar select{border:1px solid #cbd5e1;border-radius:8px;padding:8px;font-weight:700;color:#17365D;background:#fff}.in{padding:11mm 11mm 30mm}.top{display:flex;gap:14px;align-items:center}.logo{width:78px;height:78px;object-fit:contain}.top h1{margin:0;font-size:25px;color:#17365D;letter-spacing:-.3px}.top h2{margin:2px 0 0;font-size:14px;color:#17365D;line-height:1.3}.pill{display:inline-block;margin-top:8px;background:#E0A91B;color:#fff;font-weight:800;font-size:12px;padding:5px 14px;border-radius:6px}.intro{margin:12px 0;line-height:1.5;font-size:11px}.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.kpi{border:1.5px solid;border-radius:12px;padding:10px;background:#f8fafc}.kb{font-size:24px;font-weight:800}.kl{font-size:9.5px;font-weight:800;letter-spacing:.3px;margin-bottom:5px}.kpi p{margin:0;font-size:10px;line-height:1.4;color:#475569}.row{display:grid;gap:12px;margin-top:14px}.r2{grid-template-columns:1fr 1.25fr}.r3{grid-template-columns:1fr 1fr}.box{border:1px solid #dbe4ef;border-radius:12px;padding:10px;background:#fff}.ttl{display:inline-block;background:#17365D;color:#fff;font-weight:800;font-size:10.5px;padding:5px 11px;border-radius:5px;margin:-2px 0 8px;text-transform:uppercase}.dn{display:flex;align-items:center;gap:8px}.lg{display:flex;gap:7px;margin:7px 0;font-size:10.5px;line-height:1.3}.lg i{width:12px;height:12px;border-radius:2px;margin-top:2px;flex:none}table{width:100%;border-collapse:collapse}th{background:#17365D;color:#fff;padding:5px 4px;font-size:9.5px}td{border-bottom:1px solid #e2e8f0;padding:4px;text-align:center;font-size:10px}td.l{text-align:left}.hb{display:flex;align-items:center;gap:6px;margin-top:6px;font-weight:700;font-size:10px}.hl{width:48px}.ht{flex:1;height:11px;background:#e2e8f0;border-radius:3px;overflow:hidden}.ht span{display:block;height:100%}.hv{width:46px;text-align:right}.hn{font-size:9px;color:#64748b;margin:0 0 0 54px}.mut{color:#64748b}.fd{margin-top:14px;border:1px solid #dbe4ef;border-radius:12px;padding:10px 12px;background:#f8fafc}.fd{display:flex;gap:14px;align-items:center}.qr{width:88px;text-align:center;font-size:7.5px;color:#64748b;flex:none}.qr svg{width:88px;height:88px;display:block;margin-bottom:3px}.fd ul{margin:6px 0 0;padding-left:18px;line-height:1.55}.ft{position:absolute;left:0;right:0;bottom:0;background:#17365D;color:#fff;padding:10px 11mm;font-size:9.5px;line-height:1.5}.ft b{color:#F5C84B}.pb{break-before:page;page-break-before:always}.btn{background:#17365D;color:#fff;border:0;border-radius:8px;padding:9px 16px;font-weight:700;cursor:pointer;z-index:9}.flow{page:appx}@media print{body{background:#fff}.page{margin:0}.bar{display:none}.page.flow{width:auto;min-height:0}.page.flow .in{padding:0}}';

    /* QR ke aplikasi */
    let qr='';
    try{if(d.appUrl&&typeof window.qrcode==='function'){const q=window.qrcode(0,'M');q.addData(d.appUrl);q.make();qr='<div class="qr">'+q.createSvgTag({cellSize:4,margin:0,scalable:true})+'<div>Pindai untuk membuka SIPAKAR</div></div>';}}catch(e){qr='';}
    const foot='<div class="ft"><b>SIPAKAR</b> — Sistem Informasi Penilaian dan Analisis Ketercapaian Pembelajaran. Dicetak: '+esc(new Date().toLocaleString('id-ID'))+'.</div>';
    /* halaman CPL */
    let cplPage='';
    const cp=(d.cpl||[]).filter(x=>tot(x.c)>0);
    if(cp.length){
      let CT=[0,0,0,0];cp.forEach(x=>{CT=add(CT,x.c);});
      const okN=cp.filter(x=>x.status==='Tercapai').length;
      const cpObj=cp.map(x=>({kode:x.kode,nama:String(x.deskripsi||'').slice(0,80),c:x.c}));
      const topC=rank(cpObj,0);
      /* spider chart: capaian rata-rata tiap CPL dan garis ambang */
      const CX=170,CY=142,RR=92,nA=cp.length;
      const ang=i=>-Math.PI/2+2*Math.PI*i/nA;
      const pt=(i,v)=>{const r=RR*Math.max(0,Math.min(100,v))/100;return [CX+r*Math.cos(ang(i)),CY+r*Math.sin(ang(i))];};
      const poly=vals=>vals.map((v,i)=>pt(i,v).map(n=>n.toFixed(1)).join(',')).join(' ');
      let cb='';
      [25,50,75,100].forEach(g=>{cb+='<polygon points="'+poly(cp.map(()=>g))+'" fill="none" stroke="#cbd5e1" stroke-width="'+(g===100?1:.7)+'"/>'+(g<100?'<text x="'+(CX+3)+'" y="'+(CY-RR*g/100-1.5)+'" font-size="7" fill="#94a3b8">'+g+'</text>':'');});
      cp.forEach((x,i)=>{const e=pt(i,100),l=pt(i,100+17);const ca=Math.cos(ang(i));
        cb+='<line x1="'+CX+'" y1="'+CY+'" x2="'+e[0].toFixed(1)+'" y2="'+e[1].toFixed(1)+'" stroke="#cbd5e1" stroke-width=".7"/>'
          +'<text x="'+l[0].toFixed(1)+'" y="'+(l[1]-1).toFixed(1)+'" font-size="9" font-weight="700" fill="#334155" text-anchor="'+(Math.abs(ca)<.2?'middle':(ca>0?'start':'end'))+'">'+esc(x.kode)+'</text>'
          +'<text x="'+l[0].toFixed(1)+'" y="'+(l[1]+9).toFixed(1)+'" font-size="8" fill="'+(x.status==='Tercapai'?COL[1]:COL[3])+'" font-weight="700" text-anchor="'+(Math.abs(ca)<.2?'middle':(ca>0?'start':'end'))+'">'+(x.capaian===null?'—':f2(x.capaian))+'</text>';});
      cb+='<polygon points="'+poly(cp.map(()=>thr))+'" fill="none" stroke="#D64545" stroke-width="1.4" stroke-dasharray="4 3"/>';
      cb+='<polygon points="'+poly(cp.map(x=>Number(x.capaian)||0))+'" fill="rgba(63,155,75,.28)" stroke="'+COL[1]+'" stroke-width="2"/>';
      cp.forEach((x,i)=>{const q=pt(i,Number(x.capaian)||0);cb+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="3" fill="'+(x.status==='Tercapai'?COL[1]:COL[3])+'" stroke="#fff" stroke-width="1"/>';});
      cb+='<line x1="96" y1="283" x2="116" y2="283" stroke="'+COL[1]+'" stroke-width="2"/><text x="120" y="286" font-size="8" fill="#334155">Capaian rata-rata</text><line x1="196" y1="283" x2="216" y2="283" stroke="#D64545" stroke-width="1.4" stroke-dasharray="4 3"/><text x="220" y="286" font-size="8" fill="#334155">Ambang '+thr+'</text>';
      const cplBar='<svg viewBox="0 0 340 292" width="100%">'+cb+'</svg>';
      const cplRows=cp.map(x=>'<tr><td><b>'+esc(x.kode)+'</b></td>'+[0,1,2,3].map(i=>'<td style="color:'+COL[i]+';font-weight:700">'+f2(pc(x.c,i))+'</td>').join('')+'<td><b>'+(x.capaian===null?'—':f2(x.capaian))+'</b></td><td style="color:'+(x.status==='Tercapai'?COL[1]:COL[3])+';font-weight:700">'+esc(x.status)+'</td></tr>').join('');
      const low=cp.filter(x=>x.capaian!==null).sort((a,b)=>a.capaian-b.capaian)[0];
      const cf=[
        'Capaian total CPL berbobot <b>'+(d.cplTotal===null||d.cplTotal===undefined?'—':f2(d.cplTotal))+'</b>; <b>'+okN+'</b> dari '+cp.length+' CPL mencapai ambang '+thr+'.',
        'Capaian Excellent dan Good pada seluruh CPL sebesar <b>'+f2(pc(CT,0)+pc(CT,1))+'%</b>; Failed <b>'+f2(pc(CT,3))+'%</b>.',
        topC.length?'CPL dengan Excellent tertinggi: <b>'+esc(topC[0].c.kode)+'</b> ('+f2(topC[0].v)+'%).':'',
        low?'CPL dengan capaian terendah: <b>'+esc(low.kode)+'</b> ('+f2(low.capaian)+').':''
      ].filter(Boolean);
      cplPage='<div class="page pb"><div class="in"><div class="top">'+logo+'<div><h1>LAPORAN KETERCAPAIAN CPL</h1><h2>'+esc((d.prodi||'Program Studi').toUpperCase())+'</h2><span class="pill">'+esc(meta.ta)+(meta.sem?' · '+esc(meta.sem):'')+(meta.ang?' · Angkatan '+esc(meta.ang):'')+'</span></div></div>'
       +'<p class="intro">Capaian Pembelajaran Lulusan (CPL) dihitung dari capaian CPMK pada mata kuliah yang dipetakan ke tiap CPL, dengan bobot sesuai pemetaan yang telah disetujui.</p>'
       +'<div class="kpis">'+kpi('#17365D',cp.length,'CPL DIEVALUASI','Dengan '+tot(CT)+' hasil CPL mahasiswa.')+kpi('#3F9B4B',(d.cplTotal===null||d.cplTotal===undefined?'—':f2(d.cplTotal)),'CAPAIAN TOTAL BERBOBOT','Rata-rata capaian CPL tertimbang bobot pemetaan.')+kpi('#E0A91B',okN+' / '+cp.length,'CPL TERCAPAI','CPL dengan capaian ≥ ambang '+thr+'.')+kpi('#7C3AED',f2(pc(CT,0)+pc(CT,1))+'%','EXCELLENT + GOOD','Persentase hasil CPL mahasiswa pada kategori baik dan sangat baik.')+'</div>'
       +'<div class="row r2"><div class="box"><span class="ttl">Distribusi ketercapaian CPL</span>'+mkDonut(CT)+'</div>'
       +'<div class="box"><span class="ttl">Rekapitulasi tiap CPL (%)</span><table><thead><tr><th>CPL</th><th>Excellent</th><th>Good</th><th>Satisfy</th><th>Failed</th><th>Capaian</th><th>Status</th></tr></thead><tbody>'+cplRows+'</tbody></table></div></div>'
       +'<div class="row r3"><div class="box"><span class="ttl">Capaian CPL terhadap ambang</span>'+cplBar+'</div><div class="box"><span class="ttl">CPL dengan Excellent tertinggi</span>'+hb(topC,COL[0])+'</div></div>'
       +'<div class="fd"><div style="flex:1"><span class="ttl">Temuan utama</span><ul>'+cf.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'+qr+'</div></div>'+foot+'</div>';
    }
    const html='<!doctype html><html><head><meta charset="utf-8"><title>Laporan Ketercapaian CPMK</title><style>'+css+'</style></head><body><style id="pgsz">@page{size:210mm 297mm;margin:0}@page appx{size:210mm 297mm;margin:12mm 11mm}</style><div class="bar"><select id="psz" onchange="setSz(this.value)" title="Ukuran kertas"><option value="A4">Kertas A4</option><option value="F4">Kertas F4 (Folio)</option></select><button class="btn" onclick="window.print()">Cetak / Simpan PDF</button></div><scr'+'ipt>function setSz(v){var w=v==="F4"?"215mm":"210mm",h=v==="F4"?"330mm":"297mm";var r=document.documentElement.style;r.setProperty("--pw",w);r.setProperty("--ph",h);document.getElementById("pgsz").textContent="@page{size:"+w+" "+h+";margin:0}@page appx{size:"+w+" "+h+";margin:12mm 11mm}";}</scr'+'ipt>'
     +'<div class="page"><div class="in"><div class="top">'+logo+'<div><h1>LAPORAN KETERCAPAIAN CPMK</h1><h2>'+esc((d.prodi||'Program Studi').toUpperCase())+'<br>'+esc((d.institusi||'').toUpperCase())+'</h2><span class="pill">'+esc(meta.ta)+(meta.sem?' · '+esc(meta.sem):'')+(meta.ang?' · Angkatan '+esc(meta.ang):'')+'</span></div></div>'
     +'<p class="intro">Evaluasi ketercapaian Capaian Pembelajaran Mata Kuliah (CPMK) dilakukan untuk memastikan bahwa proses pembelajaran pada setiap mata kuliah telah mendukung pencapaian kompetensi lulusan. Nilai CPMK setiap mahasiswa dikelompokkan menjadi empat kategori: Excellent (≥ '+bd.excellent+'), Good ('+bd.good+'–'+(bd.excellent-0.01).toFixed(2).replace('.',',')+'), Satisfy (ambang '+thr+'–'+(bd.good-0.01).toFixed(2).replace('.',',')+'), dan Failed (&lt; '+thr+').</p>'
     +'<div class="kpis">'+kpi('#17365D',nCpmk,'CPMK DIEVALUASI','Terdiri dari '+mk.length+' mata kuliah dengan '+N+' hasil CPMK mahasiswa.')+kpi('#3F9B4B',f2(ehg)+'%','RATA-RATA EXCELLENT + GOOD','Persentase hasil CPMK mahasiswa pada kategori baik dan sangat baik.')+kpi('#D64545',f2(pc(T,3))+'%','RATA-RATA FAILED','Persentase hasil CPMK di bawah ambang '+thr+'.')+kpi('#7C3AED',esc(meta.ta),'PERIODE EVALUASI','Data dihimpun dari mata kuliah sesuai filter yang dipilih.')+'</div>'
     +'<div class="row r2"><div class="box"><span class="ttl">Distribusi ketercapaian (agregat)</span>'+donutBox+'</div>'
     +'<div class="box"><span class="ttl">Rekapitulasi per semester (%)</span><table><thead><tr><th>Semester</th><th>Jml MK</th><th>Excellent</th><th>Good</th><th>Satisfy</th><th>Failed</th></tr></thead><tbody>'+semRows+'</tbody></table></div></div>'
     +'<div class="row r3"><div class="box"><span class="ttl">Excellent &amp; Good per semester (%)</span>'+barSvg+'<div style="font-size:9px;text-align:center"><span style="color:'+COL[0]+'">■</span> Excellent &nbsp; <span style="color:'+COL[1]+'">■</span> Good</div></div>'
     +'<div><div class="box"><span class="ttl">MK dengan Excellent tertinggi</span>'+hb(topE,COL[0])+'</div><div class="box" style="margin-top:10px"><span class="ttl">MK perlu perhatian (Failed)</span>'+hb(topF,COL[3])+'</div></div></div>'
     +'<div class="fd"><div style="flex:1"><span class="ttl">Temuan utama</span><ul>'+findings.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'+qr+'</div></div>'
     +foot+'</div>'+cplPage
     +'<div class="page pb flow"><div class="in"><span class="ttl">Lampiran — Rekapitulasi ketercapaian CPMK per mata kuliah (%)</span><table><thead><tr><th>No</th><th>Kode</th><th>Mata Kuliah</th><th>Smt</th><th>CPMK</th><th>Excellent</th><th>Good</th><th>Satisfy</th><th>Failed</th></tr></thead><tbody>'+lamp+'</tbody></table></div></div>'
     +'</body></html>';
    if(!win||win.closed)win=window.open('','_blank');
    if(!win){showToast('Pop-up diblokir browser. Izinkan pop-up lalu coba lagi.');return;}
    win.document.open();win.document.write(html);win.document.close();win.focus();
  }
  function renderLearningReport(kind){
    const isSub=kind==='sub',label=isSub?'Sub-CPMK':'CPMK';
    const ui=moduleRoot('Ketercapaian '+label,'Capaian '+label+' setiap mata kuliah aktif, dikelompokkan per semester. Gunakan filter angkatan, tahun akademik (aktif/nonaktif), semester (Ganjil/Genap)'+(isSub?' dan mata kuliah.':'.'));
    const form=el('div','form-grid');
    const taW=field('Tahun Akademik','lrTa','select'),stW=field('Status tahun akademik','lrSt','select'),semW=field('Semester','lrSem','select'),angW=field('Angkatan','lrAng','select');
    const mkW=isSub?field('Mata Kuliah','lrMk','select'):null;
    form.append(taW,stW,semW,angW);if(mkW)form.append(mkW);ui.panel.appendChild(form);
    const taSel=taW.querySelector('select'),stSel=stW.querySelector('select'),semSel=semW.querySelector('select'),angSel=angW.querySelector('select'),mkSel=mkW?mkW.querySelector('select'):null;
    taSel.add(new Option('Semua Tahun Akademik',''));
    stSel.add(new Option('Semua (aktif & nonaktif)','semua'));stSel.add(new Option('Aktif','aktif'));stSel.add(new Option('Nonaktif','nonaktif'));
    semSel.add(new Option('Semua (Ganjil & Genap)',''));semSel.add(new Option('Ganjil','G'));semSel.add(new Option('Genap','E'));
    angSel.add(new Option('Semua Angkatan',''));
    if(mkSel)mkSel.add(new Option('Semua Mata Kuliah',''));
    const summary=el('div','muted');summary.style.margin='8px 0';ui.panel.appendChild(summary);
    const out=el('div');ui.panel.appendChild(out);
    let ready=false,seq=0,semOpts=[],last=null;
    if(!isSub){const bar=el('div','form-actions');const ib=mkBtn('Buat Infografis Laporan (PDF)','primary-btn');bar.appendChild(ib);ui.panel.insertBefore(bar,summary);
      ib.onclick=()=>{const f={};if(taSel.value)f.tahunAkademikId=taSel.value;if(angSel.value)f.angkatan=angSel.value;const sc=scopeSemIds();if(sc)f.semIds=sc;
        const txt=(sel,def)=>sel.value?sel.options[sel.selectedIndex].text:def;
        const meta={ta:txt(taSel,'Semua Tahun Akademik'),sem:semSel.value?txt(semSel,''):'',ang:angSel.value||''};
        const win=window.open('','_blank');if(!win){showToast('Pop-up diblokir browser. Izinkan pop-up lalu coba lagi.');return;}
        try{win.document.write('<p style="font-family:Arial;padding:24px">Menyusun infografis...</p>');}catch(e){}
        setBusy(ib,true,'Menyusun infografis...');
        callServer('apiGetCpmkInfographic',[sessionToken,f],r=>{setBusy(ib,false,'Buat Infografis Laporan (PDF)');loadQrLib(()=>openCpmkInfographic(r,meta,win));},e=>{setBusy(ib,false,'Buat Infografis Laporan (PDF)');try{win.close();}catch(x){}showToast(serverError(e));});};}
    const statusOk=a=>stSel.value==='semua'||(stSel.value==='aktif'?a:!a);
    function scopeSemIds(){
      if(!taSel.value&&stSel.value==='semua'&&!semSel.value)return null;
      return semOpts.filter(x=>(!taSel.value||x.tahunAkademikId===taSel.value)&&statusOk(x.aktif)&&(!semSel.value||learnSemKind(x.name)===semSel.value)).map(x=>x.id);
    }
    function render(){
      if(!last)return;out.textContent='';
      let courses=last.courses||[];
      if(mkSel&&mkSel.value)courses=courses.filter(c=>String(c.id)===mkSel.value);
      summary.textContent='Ambang ketercapaian: '+last.threshold+' | Status Tercapai bila semua '+label+' yang sudah terukur pada mata kuliah tersebut ≥ ambang.';
      learnSemesterTables(out,courses,{min:isSub?7:5,head:i=>label+' '+i,vals:c=>(isSub?c.sub:c.cpmk).map(x=>x.capaian),threshold:last.threshold});
      if(isSub&&courses.length===1){
        const box=el('div','info-note');box.style.marginTop='12px';
        const list=courses[0].sub;
        if(!list.length)box.textContent='Mata kuliah ini belum memiliki Sub-CPMK.';
        else list.forEach((x,i)=>{const p=el('div',null,'Sub-CPMK '+(i+1)+' = '+x.kode+(x.deskripsi?' — '+x.deskripsi:''));box.appendChild(p);});
        out.appendChild(box);
      }else{
        out.appendChild(el('p','muted',"Kolom "+label+" n = "+label+" urutan ke-n pada tiap mata kuliah (menurut kode). Nilai merah = di bawah ambang. Tanda — = belum ada nilai atau "+label+" tidak tersedia."));
      }
    }
    function load(){
      const my=++seq;summary.textContent='Memuat capaian '+label+'...';
      const f={};if(taSel.value)f.tahunAkademikId=taSel.value;if(angSel.value)f.angkatan=angSel.value;
      const sc=scopeSemIds();if(sc)f.semIds=sc;
      callServer('apiGetLearningAchievementReport',[sessionToken,f],d=>{
        if(my!==seq)return;
        if(!ready){
          const fo=d.filterOptions||{};
          (fo.tahunAkademik||[]).slice().sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'id',{numeric:true})).forEach(t=>taSel.add(new Option(t.name,t.id)));
          (fo.angkatan||[]).slice().sort().forEach(a=>angSel.add(new Option(a,a)));
          semOpts=fo.semester||[];
          if(mkSel)(d.courses||[]).forEach(c=>mkSel.add(new Option(c.kode+' - '+c.nama,c.id)));
          ready=true;
          [taSel,stSel,semSel,angSel].forEach(s=>s.addEventListener('change',load));
          if(mkSel)mkSel.addEventListener('change',render);
        }
        last=d;render();
      },e=>{if(my===seq)summary.textContent=serverError(e);});
    }
    load();
  }
  function renderCplReport(){
    const ui=moduleRoot('Ketercapaian CPL','Menampilkan IP/IPK, spider chart capaian CPL, dan tabel ketercapaian CPL per semester. Gunakan filter angkatan, tahun akademik (aktif/nonaktif), dan semester (Ganjil/Genap).');
    const chartHost=el('div');ui.panel.appendChild(chartHost);
    const wrap=el('div','table-wrap');wrap.style.marginTop='18px';ui.panel.appendChild(wrap);
    wrap.textContent='Memuat laporan...';
    function drawTables(d){
      wrap.textContent='';
      wrap.appendChild(el('h3',null,'Ketercapaian CPL per mata kuliah'));
      wrap.appendChild(el('p','muted','Mata kuliah aktif yang sudah dipetakan ke semester dikelompokkan menurut semester pada kurikulum. Kolom CPL1–CPL9 berisi rata-rata capaian aktual (skala 0–100). Status Tercapai bila semua CPL yang sudah terukur pada mata kuliah tersebut ≥ ambang ('+d.threshold+'); mahasiswa tanpa nilai tidak dihitung nol.'));
      learnSemesterTables(wrap,d.courses||[],{min:9,head:i=>'CPL'+i,vals:c=>c.cpl,threshold:d.threshold});
    }
    // Spider chart sama dengan dashboard; filternya (angkatan, tahun akademik, semester) juga mengatur tabel di bawahnya.
    renderDashboardCplRadar(chartHost,{embedded:true,onData:drawTables,onError:e=>{wrap.textContent=serverError(e);}});
  }
  function renderCourseTargets(){
    const ui=moduleRoot('Pengaturan Target CPMK dan Sub-CPMK','Hanya dosen yang berstatus PJMK pada mata kuliah dan semester terkait yang dapat menyimpan target.');
    const select=field('Mata kuliah dan semester','courseTargetSelect','select');select.querySelector('select').innerHTML='<option value="">Memuat penugasan...</option>';ui.panel.appendChild(select);
    const form=document.createElement('div');form.className='form-grid';form.append(field('Target CPMK (%)','courseTargetCpmk','number'));form.append(field('Target Sub-CPMK (%)','courseTargetSub','number'));ui.panel.appendChild(form);
    const msg=document.createElement('div');msg.className='message';ui.panel.appendChild(msg);
    let courses=[];callServer('apiGetDosenCourses',[sessionToken],list=>{courses=list;const el=$('courseTargetSelect');el.innerHTML='';courses.forEach((c,i)=>{const o=document.createElement('option');o.value=i;o.textContent=c.kode+' - '+c.nama+' ('+c.semester+') — '+c.peran;el.appendChild(o);});if(!courses.length){el.innerHTML='<option value="">Belum ada penugasan</option>';msg.textContent='Akun dosen belum memiliki penugasan aktif. Pastikan RefID akun terhubung ke DosenID.';}else loadSelected();},e=>msg.textContent=serverError(e));
    function loadSelected(){const c=courses[Number($('courseTargetSelect').value)];if(c){$('courseTargetCpmk').value=c.targetCpmk;$('courseTargetSub').value=c.targetSubCpmk;}}
    $('courseTargetSelect').addEventListener('change',loadSelected);
    addAction(ui.panel,'Simpan Target Mata Kuliah',()=>{const c=courses[Number($('courseTargetSelect').value)];if(!c)return;callServer('apiSaveCourseTargets',[sessionToken,{mataKuliahId:c.mataKuliahId,semesterId:c.semesterId,targetCpmk:$('courseTargetCpmk').value,targetSubCpmk:$('courseTargetSub').value}],r=>{msg.textContent=r.message;showToast(r.message);},e=>msg.textContent=serverError(e));});
  }
  function renderMappingApprovals(){
    const ui=moduleRoot('Persetujuan Kurikulum dan Pemetaan CPL','Ketua Prodi memeriksa pemetaan CPL–mata kuliah yang diajukan Admin Prodi. Pemetaan yang disetujui menjadi dasar analisis CPL.');
    const curriculumHeading=document.createElement('h4');curriculumHeading.textContent='Kurikulum menunggu persetujuan';ui.panel.appendChild(curriculumHeading);
    const curriculumWrap=document.createElement('div');curriculumWrap.className='table-wrap';ui.panel.appendChild(curriculumWrap);
    callServer('apiGetPendingCurricula',[sessionToken],rows=>{
      if(!rows.length){curriculumWrap.textContent='Tidak ada kurikulum yang menunggu persetujuan.';return;}
      const table=document.createElement('table');table.className='accounts-table';const head=document.createElement('tr');['Kode','Nama Kurikulum','Periode','Mata Kuliah','Keputusan'].forEach(x=>{const th=document.createElement('th');th.textContent=x;head.appendChild(th);});const thead=document.createElement('thead');thead.appendChild(head);table.appendChild(thead);const body=document.createElement('tbody');
      rows.forEach(r=>{const tr=document.createElement('tr');[r.kode,r.nama,(r.tahunMulai||'')+'–'+(r.tahunAkhir||''),(r.jumlahMK||0)+' MK / '+(r.totalSks||0)+' SKS'].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td);});const td=document.createElement('td');['Disetujui','Perlu Revisi','Ditolak'].forEach(d=>{const b=document.createElement('button');b.className='table-save';b.textContent=d;b.style.margin='2px';b.onclick=()=>{const note=prompt('Catatan keputusan (opsional):')||'';callServer('apiDecideCurriculum',[sessionToken,r.id,d,note],x=>{showToast(x.message);renderMappingApprovals();},e=>showToast(serverError(e)));};td.appendChild(b);});tr.appendChild(td);body.appendChild(tr);});table.appendChild(body);curriculumWrap.appendChild(table);
    },e=>curriculumWrap.textContent=serverError(e));
    const mappingHeading=document.createElement('h4');mappingHeading.textContent='Pemetaan CPL–Mata Kuliah menunggu persetujuan (satu keputusan per mata kuliah)';ui.panel.appendChild(mappingHeading);
    const wrap=document.createElement('div');wrap.className='table-wrap';ui.panel.appendChild(wrap);
    callServer('apiGetPendingCplMappings',[sessionToken],rows=>{
      if(!rows.length){wrap.textContent='Tidak ada pemetaan yang menunggu persetujuan.';return;}
      const table=document.createElement('table');table.className='accounts-table';const head=document.createElement('tr');['Tahun Akademik','Semester','Mata Kuliah','CPL dan Bobot','Total','Keputusan'].forEach(x=>{const th=document.createElement('th');th.textContent=x;head.appendChild(th);});const thead=document.createElement('thead');thead.appendChild(head);table.appendChild(thead);const body=document.createElement('tbody');
      rows.forEach(r=>{
        const tr=document.createElement('tr');
        const tdYear=document.createElement('td');tdYear.textContent=r.tahunAkademikId||'—';tr.appendChild(tdYear);
        const tdSem=document.createElement('td');tdSem.textContent=r.semesterId||'—';tr.appendChild(tdSem);
        const tdMk=document.createElement('td');tdMk.textContent=r.mataKuliah;tr.appendChild(tdMk);
        const tdCpl=document.createElement('td');r.items.forEach(it=>{const line=document.createElement('div');line.textContent=it.cpl+' — '+it.bobot+'%';tdCpl.appendChild(line);});tr.appendChild(tdCpl);
        const okTotal=Math.abs(r.total-100)<0.000001&&r.items.length>=1&&r.items.length<=5;
        const tdTotal=document.createElement('td');tdTotal.textContent=r.total+'% ('+r.items.length+' CPL)'+(okTotal?' ✓':' ✗');tr.appendChild(tdTotal);
        const td=document.createElement('td');
        ['Disetujui','Perlu Revisi','Ditolak'].forEach(d=>{
          const b=document.createElement('button');b.className='table-save';b.textContent=d;b.style.margin='2px';
          if(d==='Disetujui'&&!okTotal){b.disabled=true;b.title='Total bobot harus 100% dengan 1–5 CPL.';}
          b.onclick=()=>{const note=prompt('Catatan keputusan (opsional):')||'';callServer('apiDecideCplMappingByCourse',[sessionToken,r.mataKuliahId,d,note,r.semesterId],x=>{showToast(x.message);renderMappingApprovals();},e=>showToast(serverError(e)));};
          td.appendChild(b);
        });
        tr.appendChild(td);body.appendChild(tr);
      });table.appendChild(body);wrap.appendChild(table);
    },e=>wrap.textContent=serverError(e));
    const matrixTitle=document.createElement('h4');matrixTitle.textContent='Matriks Pemetaan CPL ke Mata Kuliah (pemetaan disetujui)';matrixTitle.style.marginTop='24px';ui.panel.appendChild(matrixTitle);
    const matrixWrap=document.createElement('div');matrixWrap.className='table-wrap';ui.panel.appendChild(matrixWrap);matrixWrap.textContent='Memuat matriks pemetaan...';
    callServer('apiGetApprovedCplMatrix',[sessionToken],d=>{
      matrixWrap.textContent='';
      if(!d.courses.length){matrixWrap.textContent='Belum ada mata kuliah.';return;}
      // Urutkan berdasarkan kode mata kuliah, lalu sediakan filter semester (Semester Rekomendasi kurikulum).
      d.courses.sort((x,y)=>String(x.kode||'').localeCompare(String(y.kode||''),'id',{numeric:true,sensitivity:'base'}));
      const pageSize=8;let page=0;let view=d.courses;
      const noSem=m=>m.semester===null||m.semester===undefined||m.semester==='';
      const semVals=Array.from(new Set(d.courses.filter(m=>!noSem(m)).map(m=>Number(m.semester)))).sort((x,y)=>x-y);
      const filterBar=document.createElement('div');filterBar.style.cssText='display:flex;align-items:center;gap:10px;margin:10px 0;flex-wrap:wrap';
      const semLabel=el('label',null,'Filter Semester');semLabel.style.margin='0';
      const semSel=document.createElement('select');semSel.style.cssText='width:auto;min-width:190px';
      semSel.appendChild(new Option('Semua Semester',''));
      semVals.forEach(v=>semSel.appendChild(new Option('Semester '+v,String(v))));
      if(d.courses.some(noSem))semSel.appendChild(new Option('Tanpa semester','-'));
      filterBar.append(semLabel,semSel);
      if(semVals.length)matrixWrap.appendChild(filterBar);
      const pager=document.createElement('div');pager.className='form-actions';pager.style.cssText='display:flex;align-items:center;gap:10px;margin:10px 0';
      const prev=mkBtn('Sebelumnya','secondary-btn'),next=mkBtn('Selanjutnya','secondary-btn'),pageInfo=document.createElement('span');pageInfo.className='muted';
      pager.append(prev,pageInfo,next);matrixWrap.appendChild(pager);
      function drawMatrixPage(){
        const start=page*pageSize,shown=view.slice(start,start+pageSize);
        const t=document.createElement('table');t.className='accounts-table';const hr=document.createElement('tr');
        ['No','Mata Kuliah'].forEach(x=>hr.appendChild(el('th',null,x)));d.cpls.forEach(c=>hr.appendChild(el('th',null,c.kode)));const th=el('thead');th.appendChild(hr);t.appendChild(th);
        const tb=el('tbody');shown.forEach((m,i)=>{const tr=el('tr');tr.appendChild(el('td',null,String(start+i+1)));tr.appendChild(el('td',null,m.kode+' - '+m.nama));d.cpls.forEach(c=>{const td=el('td',null,m.checked.includes(c.id)?'✓':'');td.style.textAlign='center';td.style.fontWeight='700';td.style.color='#15803d';tr.appendChild(td);});tb.appendChild(tr);});
        const totalRow=el('tr');totalRow.style.fontWeight='700';totalRow.appendChild(el('td',null,''));totalRow.appendChild(el('td',null,'TOTAL'));
        d.cpls.forEach(c=>{const count=view.filter(m=>m.checked.includes(c.id)).length;totalRow.appendChild(el('td',null,String(count)));});tb.appendChild(totalRow);t.appendChild(tb);
        const old=matrixWrap.querySelector('table');if(old)old.remove();matrixWrap.insertBefore(t,pager);
        pageInfo.textContent='Halaman '+(page+1)+' dari '+Math.max(1,Math.ceil(view.length/pageSize))+' ('+view.length+' mata kuliah'+(semSel.value?', '+semSel.options[semSel.selectedIndex].text:'')+')';
        prev.disabled=page===0;next.disabled=(page+1)*pageSize>=view.length;
      }
      prev.onclick=()=>{if(page>0){page--;drawMatrixPage();}};next.onclick=()=>{if((page+1)*pageSize<view.length){page++;drawMatrixPage();}};
      semSel.onchange=()=>{const f=semSel.value;view=d.courses.filter(m=>f===''||(f==='-'?noSem(m):String(Number(m.semester))===f));page=0;drawMatrixPage();};
      drawMatrixPage();
    },e=>matrixWrap.textContent=serverError(e));
  }
  function renderMappingSubmission(){
    const MAX=5;
    const ui=moduleRoot('Pemetaan CPL ke Mata Kuliah','Setiap mata kuliah dibebani minimal 1 dan maksimal 5 CPL dengan total bobot tepat 100%. Pemetaan diajukan per mata kuliah dan harus disetujui Ketua Prodi. Klik tombol Tambah Mata Kuliah untuk membuat ajuan baru, atau klik status pada tabel untuk membuka ajuan perubahan.');
    const newMkBtn=document.createElement('button');newMkBtn.type='button';newMkBtn.className='primary-btn';newMkBtn.textContent='+ Tambah Mata Kuliah';
    const refreshBtn=document.createElement('button');refreshBtn.type='button';refreshBtn.className='secondary-btn';refreshBtn.textContent='↻ Muat ulang';
    const topBar=document.createElement('div');topBar.className='form-actions';topBar.append(newMkBtn,refreshBtn);ui.panel.appendChild(topBar);
    const msg=document.createElement('div');msg.className='message';ui.panel.appendChild(msg);
    // Fitur salin pemetaan antarperiode: data sumber tetap utuh, salinan perlu persetujuan ulang.
    const copyBox=document.createElement('div');copyBox.className='import-box';copyBox.style.margin='14px 0';
    const copyTitle=document.createElement('h4');copyTitle.textContent='Salin Pemetaan CPL dari Periode Sebelumnya';copyBox.appendChild(copyTitle);
    const copyHint=document.createElement('p');copyHint.className='muted';copyHint.textContent='Pilih semester sumber dan semester tujuan. Pemetaan yang sudah ada di tujuan tidak akan digandakan. Semua hasil salinan berstatus Menunggu Persetujuan Ketua Prodi.';copyBox.appendChild(copyHint);
    const copyGrid=document.createElement('div');copyGrid.className='form-grid';
    const copySource=field('Semester Sumber','copyCplSource','select'),copyTarget=field('Semester Tujuan','copyCplTarget','select');
    copyGrid.append(copySource,copyTarget);copyBox.appendChild(copyGrid);
    const copyBtn=document.createElement('button');copyBtn.type='button';copyBtn.className='secondary-btn';copyBtn.textContent='Salin Pemetaan';copyBox.appendChild(copyBtn);ui.panel.appendChild(copyBox);
    const formBox=document.createElement('div');formBox.className='import-box hidden';formBox.style.marginTop='14px';ui.panel.appendChild(formBox);
    const formHead=document.createElement('div');formHead.className='section-heading';const formTitle=document.createElement('h4');formTitle.textContent='Ajuan Pemetaan CPL';
    const closeBtn=document.createElement('button');closeBtn.type='button';closeBtn.className='secondary-btn';closeBtn.textContent='Tutup';formHead.append(formTitle,closeBtn);formBox.appendChild(formHead);
    const top=document.createElement('div');top.className='form-grid';top.appendChild(field('Tahun Akademik','mapPeriodYear','select'));top.appendChild(field('Semester','mapPeriodSemester','select'));top.appendChild(field('Mata kuliah','mapMk','select'));formBox.appendChild(top);
    const statusBox=document.createElement('div');statusBox.className='status-box';formBox.appendChild(statusBox);
    const editor=document.createElement('div');formBox.appendChild(editor);
    const totals=document.createElement('div');totals.className='info-note';formBox.appendChild(totals);
    const addBtn=document.createElement('button');addBtn.type='button';addBtn.className='secondary-btn';addBtn.textContent='+ Tambah CPL';
    const evenBtn=document.createElement('button');evenBtn.type='button';evenBtn.className='secondary-btn';evenBtn.textContent='Bagi Rata Bobot';
    const submitBtn=document.createElement('button');submitBtn.type='button';submitBtn.className='primary-btn';submitBtn.textContent='Ajukan Pemetaan untuk Persetujuan';
    const unlockBtn=document.createElement('button');unlockBtn.type='button';unlockBtn.className='secondary-btn';unlockBtn.textContent='Ubah Pemetaan (perlu persetujuan ulang)';
    const assignPeriodBtn=document.createElement('button');assignPeriodBtn.type='button';assignPeriodBtn.className='secondary-btn hidden';assignPeriodBtn.textContent='Tetapkan Periode (tanpa persetujuan ulang)';
    const actionRow=document.createElement('div');actionRow.className='form-actions';actionRow.append(addBtn,evenBtn,submitBtn,unlockBtn,assignPeriodBtn);formBox.appendChild(actionRow);
    const recapHead=document.createElement('h4');recapHead.textContent='Daftar Pemetaan CPL per Mata Kuliah';ui.panel.appendChild(recapHead);const recapHint=document.createElement('p');recapHint.className='muted';recapHint.textContent='Klik status pada tabel untuk membuka kotak ajuan perubahan.';ui.panel.appendChild(recapHint);
    const filterWrap=document.createElement('div');filterWrap.style.maxWidth='280px';const filterLabel=document.createElement('label');filterLabel.textContent='Tampilkan status';const recapFilter=document.createElement('select');
    [['Disetujui','Disetujui'],['','Semua status'],['Menunggu Persetujuan','Menunggu Persetujuan'],['Perlu Revisi','Perlu Revisi'],['Ditolak','Ditolak']].forEach(x=>{const o=document.createElement('option');o.value=x[0];o.textContent=x[1];recapFilter.appendChild(o);});
    filterWrap.append(filterLabel,recapFilter);
    const filterRow=document.createElement('div');filterRow.style.cssText='display:flex;gap:14px;flex-wrap:wrap;align-items:flex-end';
    const taW=field('Tahun Akademik','mapFilterTa','select'),jnW=field('Semester','mapFilterJenis','select');
    [taW,jnW].forEach(w=>w.style.minWidth='220px');
    const taSel=taW.querySelector('select'),jnSel=jnW.querySelector('select');
    taSel.add(new Option('Semua Tahun Akademik',''));[['','Semua Semester'],['Ganjil','Ganjil'],['Genap','Genap']].forEach(x=>jnSel.add(new Option(x[1],x[0])));
    filterWrap.style.minWidth='220px';filterWrap.style.maxWidth='none';
    filterRow.append(taW,jnW,filterWrap);ui.panel.appendChild(filterRow);
    const filterHint=document.createElement('p');filterHint.className='muted';filterHint.style.margin='6px 0 0';ui.panel.appendChild(filterHint);
    const recapWrap=document.createElement('div');recapWrap.className='table-wrap';ui.panel.appendChild(recapWrap);
    let ref=null, rows=[], locked=false, allowed=null, fdata=null, fdataLoading=false, legacyMode=false, legacyList=[];
    function jenisOf(sem){const n=String(sem.NamaSemester||'').toLowerCase();if(n.indexOf('ganjil')>=0)return 'Ganjil';if(n.indexOf('genap')>=0)return 'Genap';const m=n.match(/(\d+)/);return m?(Number(m[1])%2===1?'Ganjil':'Genap'):'';}
    function computeAllowed(){
      // Katalog mata kuliah untuk pemetaan CPL bersumber dari master MataKuliah
      // yang dikelola pada menu Kurikulum. Jangan membatasi katalog dengan
      // DosenMK/KelasKuliah karena penugasan kelas bukan sumber kurikulum.
      // Tahun akademik dan semester dipakai sebagai identitas periode pemetaan.
      filterHint.textContent='Katalog mata kuliah berasal dari Kurikulum. Tabel di bawah mengikuti filter Tahun Akademik dan Semester. Pemetaan lama yang belum punya periode ("Belum ditentukan") tampil jika filter Tahun Akademik dan Semester diatur ke Semua, agar bisa dilengkapi: klik statusnya.';
      allowed=null;
    }
    function visibleMk(){return ref?ref.mataKuliah.filter(m=>!allowed||allowed.has(String(m.MataKuliahID))):[];}
    function fillMkSelect(keepId){
      const sel=$('mapMk');const keep=keepId||sel.value;sel.textContent='';
      visibleMk().forEach(x=>{const o=document.createElement('option');o.value=String(x.MataKuliahID);o.textContent=x.KodeMK+' - '+x.NamaMataKuliah;sel.appendChild(o);});
      if(keep&&Array.from(sel.options).some(o=>o.value===String(keep)))sel.value=String(keep);
    }
    function applyFilters(){
      if(!ref)return;computeAllowed();fillMkSelect();
      if($('mapMk').value)loadSelected();else{statusBox.textContent='Tidak ada mata kuliah untuk filter ini.';editor.textContent='';rows=[];totals.textContent='';}
      renderRecap();
    }
    function loadFilterData(){
      if(fdata||fdataLoading)return;fdataLoading=true;
      callServer('apiGetMappingFilterData',[sessionToken],d=>{
        fdata=d||{};fdataLoading=false;
        const keep=taSel.value;taSel.textContent='';taSel.add(new Option('Semua Tahun Akademik',''));
        (fdata.tahunAkademik||[]).slice().sort((a,b)=>String(b.NamaTahunAkademik||'').localeCompare(String(a.NamaTahunAkademik||''))).forEach(t=>taSel.add(new Option(t.NamaTahunAkademik||t.TahunAkademikID,t.TahunAkademikID)));
        taSel.value=keep;
        const aktif=appData&&appData.appSettings&&appData.appSettings.tahunAkademikAktif;
        if(!keep&&aktif&&(fdata.tahunAkademik||[]).some(t=>String(t.TahunAkademikID)===String(aktif)))taSel.value=String(aktif);
        if(taSel.value||jnSel.value)applyFilters();
      },e=>{fdataLoading=false;filterHint.textContent='Filter Tahun Akademik belum tersedia: '+serverError(e);});
    }
    function sum(){return rows.reduce((a,r)=>a+(Number(r.bobot)||0),0);}
    function isValidTotal(){return Math.abs(sum()-100)<0.000001;}
    function normStatus(x){const s=String(x.StatusPersetujuan||x.Status||'Menunggu Persetujuan');return s==='Aktif'?'Disetujui':s;}
    function statusClass(l){return l==='Disetujui'?'st-ok':l==='Perlu Revisi'?'st-rev':l==='Ditolak'?'st-no':l==='Belum Dipetakan'?'st-none':'st-wait';}
    function courseStatus(list){
      if(!list.length)return {label:'Belum Dipetakan',note:'',date:''};
      const set=Array.from(new Set(list.map(normStatus)));
      const label=set.length===1?set[0]:'Sebagian Disetujui';
      const withNote=list.find(x=>String(x.CatatanPersetujuan||'').trim());
      const withDate=list.find(x=>x.TanggalPersetujuan);
      let date='';if(withDate){const d=new Date(withDate.TanggalPersetujuan);if(!isNaN(d))date=d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});}
      return {label:label,note:withNote?String(withNote.CatatanPersetujuan):'',date:date};
    }
    function badge(label){const b=document.createElement('span');b.className='status-badge '+statusClass(label);b.textContent=label;return b;}
    function updateTotals(){
      const t=Math.round(sum()*100)/100, ok=rows.length>=1&&rows.length<=MAX&&isValidTotal();
      totals.textContent='Jumlah CPL: '+rows.length+' (minimal 1, maksimal '+MAX+') | Total bobot: '+t+'% (wajib 100%)'+(ok?' ✓':'');
      addBtn.disabled=locked||rows.length>=MAX;
    }
    function courseCpls(){const mk=ref.mataKuliah.find(x=>String(x.MataKuliahID)===$('mapMk').value);return mk?ref.cpl.filter(c=>String(c.KurikulumID)===String(mk.KurikulumID)):[];}
    function applyLock(){
      evenBtn.disabled=locked;submitBtn.disabled=locked;addBtn.disabled=locked||rows.length>=MAX;
      unlockBtn.classList.toggle('hidden',!locked);totals.classList.toggle('hidden',locked);
      [addBtn,evenBtn,submitBtn].forEach(b=>b.classList.toggle('hidden',locked));
      assignPeriodBtn.classList.toggle('hidden',locked||!legacyMode);
    }
    function renderStatus(){
      const id=$('mapMk').value, periodId=$('mapPeriodSemester').value, list=legacyMode?legacyList:ref.pemetaan.filter(x=>String(x.MataKuliahID)===id&&String(x.SemesterID||'')===String(periodId||'')), st=courseStatus(list);
      statusBox.textContent='';
      if(legacyMode){
        const line0=document.createElement('div');line0.className='status-line';const l0=document.createElement('strong');l0.textContent='Status persetujuan: ';line0.append(l0,badge(st.label));statusBox.appendChild(line0);
        ['Pemetaan lama ini belum memiliki Tahun Akademik dan Semester.','Pilih Tahun Akademik dan Semester di atas, lalu tekan \"Tetapkan Periode\" (isi dan status persetujuan tidak berubah), atau ubah CPL/bobot lalu tekan \"Ajukan Pemetaan\" (perlu persetujuan Ketua Prodi kembali dan menggantikan pemetaan lama).'].forEach(x=>{const p=document.createElement('div');p.className='muted';p.textContent=x;statusBox.appendChild(p);});
        locked=false;return;
      }
      const line=document.createElement('div');line.className='status-line';
      const l=document.createElement('strong');l.textContent='Status persetujuan: ';line.append(l,badge(st.label));statusBox.appendChild(line);
      const extra=[];
      if(st.date)extra.push('Diputuskan Ketua Prodi pada '+st.date+'.');
      if(st.note)extra.push('Catatan Ketua Prodi: '+st.note);
      if(st.label==='Disetujui')extra.push('Pemetaan ini sudah disetujui dan berlaku (lihat tabel di bawah). Tekan "Ubah Pemetaan" bila perlu perubahan; perubahan harus disetujui kembali.');
      else if(st.label==='Menunggu Persetujuan')extra.push('Menunggu keputusan Ketua Prodi.');
      else if(st.label==='Perlu Revisi')extra.push('Silakan perbaiki pemetaan sesuai catatan, lalu ajukan kembali.');
      else if(st.label==='Ditolak')extra.push('Pemetaan ditolak. Ajukan ulang setelah disesuaikan.');
      else if(st.label==='Sebagian Disetujui')extra.push('Sebagian CPL pernah diputuskan satu per satu. Ajukan ulang agar seluruh pemetaan mata kuliah ini diputuskan sekaligus.');
      else if(st.label==='Belum Dipetakan')extra.push('Mata kuliah ini belum memiliki pemetaan CPL.');
      extra.forEach(x=>{const p=document.createElement('div');p.className='muted';p.textContent=x;statusBox.appendChild(p);});
      locked=st.label==='Disetujui';
    }
    function renderRecap(){
      recapWrap.textContent='';
      const want=recapFilter.value, mkById={}, semById={}, taById={};
      ref.mataKuliah.forEach(m=>{mkById[String(m.MataKuliahID)]=m;});
      (ref.semester||[]).forEach(x=>{semById[String(x.SemesterID)]=x;});
      (ref.tahunAkademik||[]).forEach(t=>{taById[String(t.TahunAkademikID)]=t;});
      const groups={},order=[];
      ref.pemetaan.forEach(p=>{
        const mk=mkById[String(p.MataKuliahID)];if(!mk)return;
        const key=String(p.MataKuliahID)+'|'+String(p.SemesterID||'');
        if(!groups[key]){groups[key]={mk:mk,semId:String(p.SemesterID||''),list:[]};order.push(key);}
        groups[key].list.push(p);
      });
      const items=[];
      order.forEach(k=>{
        const g=groups[k], sm=g.semId?semById[g.semId]:null;
        const taId=sm?String(sm.TahunAkademikID):'';
        const st=courseStatus(g.list);
        if(want&&st.label!==want)return;
        if(g.semId){
          if(taSel.value&&taId!==taSel.value)return;
          if(jnSel.value&&(!sm||jenisOf(sm)!==jnSel.value))return;
        }else if(taSel.value||jnSel.value)return;
        items.push({mk:g.mk,semId:g.semId,list:g.list,st:st,taName:taId&&taById[taId]?String(taById[taId].NamaTahunAkademik||''):'',semName:sm?String(sm.NamaSemester||''):''});
      });
      items.sort((a,b)=>String(a.mk.KodeMK||'').localeCompare(String(b.mk.KodeMK||''),'id')||a.semName.localeCompare(b.semName,'id'));
      if(!items.length){recapWrap.textContent='Belum ada pemetaan'+(want?' dengan status "'+want+'"':'')+' untuk filter ini.';recapWrap.classList.remove('hidden');return;}
      const semGroups={},semOrder=[];
      items.forEach(it=>{const k=it.semId||'-';if(!semGroups[k]){semGroups[k]={semName:it.semName,taName:it.taName,list:[]};semOrder.push(k);}semGroups[k].list.push(it);});
      semOrder.sort((x,y)=>{const A=semGroups[x],B=semGroups[y];if(!A.semName&&B.semName)return 1;if(A.semName&&!B.semName)return -1;return A.semName.localeCompare(B.semName,'id',{numeric:true})||A.taName.localeCompare(B.taName,'id',{numeric:true});});
      semOrder.forEach(k=>{
        const g=semGroups[k];
        const h=document.createElement('h4');h.textContent=g.semName?(g.semName+(!taSel.value&&g.taName?' \u2014 '+g.taName:'')):'Belum ditentukan';h.style.margin='18px 0 8px';recapWrap.appendChild(h);
        if(!g.semName){const hp=document.createElement('p');hp.className='muted';hp.style.margin='0 0 8px';hp.textContent='Pemetaan lama tanpa periode. Klik status untuk melengkapi.';recapWrap.appendChild(hp);}
        const table=document.createElement('table');table.className='accounts-table tbl-clean';
        const hr=document.createElement('tr');['No','Mata Kuliah','CPL','Bobot','Bobot Total','Status','Catatan Ketua Prodi'].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.appendChild(th);});
        const thead=document.createElement('thead');thead.appendChild(hr);table.appendChild(thead);const body=document.createElement('tbody');
        g.list.forEach((it,i)=>{
          const tr=document.createElement('tr');
          const add=(txt)=>{const td=document.createElement('td');td.textContent=txt;tr.appendChild(td);return td;};
          add(String(i+1));
          add(it.mk.KodeMK+' - '+it.mk.NamaMataKuliah);
          const tdCpl=document.createElement('td'),tdW=document.createElement('td');
          it.list.forEach(x=>{
            const cpl=ref.cpl.find(c=>String(c.CPLID)===String(x.CPLID));
            const a=document.createElement('div');a.textContent=cpl?cpl.KodeCPL:String(x.CPLID);tdCpl.appendChild(a);
            const b=document.createElement('div');b.textContent=(Number(x.Bobot)||0)+'%';tdW.appendChild(b);
          });
          tr.append(tdCpl,tdW);
          const total=Math.round(it.list.reduce((a,x)=>a+(Number(x.Bobot)||0),0)*100)/100;
          add(total+'%');
          const tdSt=document.createElement('td');const bd=badge(it.st.label);bd.style.cursor='pointer';bd.title='Klik untuk membuka ajuan perubahan';bd.setAttribute('role','button');bd.tabIndex=0;bd.onclick=()=>openForm(it.mk.MataKuliahID,it.semId);tdSt.appendChild(bd);tr.appendChild(tdSt);
          add(it.st.note||'-');
          body.appendChild(tr);
        });
        table.appendChild(body);recapWrap.appendChild(table);
      });
    }
    function render(){
      editor.textContent='';
      if(locked){updateTotals();applyLock();return;}
      const list=courseCpls();
      if(!list.length){const p=document.createElement('p');p.className='muted';p.textContent='Belum ada CPL pada kurikulum mata kuliah ini.';editor.appendChild(p);}
      rows.forEach((r,i)=>{
        const box=document.createElement('div');box.className='import-box';box.style.marginTop='10px';
        const head=document.createElement('div');head.className='section-heading';const st=document.createElement('strong');st.textContent='CPL ke-'+(i+1);head.appendChild(st);
        if(!locked){const del=document.createElement('button');del.type='button';del.className='danger-btn';del.textContent='Hapus';del.disabled=rows.length<=1;del.onclick=()=>{rows.splice(i,1);render();};head.appendChild(del);}
        box.appendChild(head);
        const grid=document.createElement('div');grid.className='form-grid';
        const w1=document.createElement('div');const l1=document.createElement('label');l1.textContent='CPL';const sel=document.createElement('select');sel.disabled=locked;
        const ph=document.createElement('option');ph.value='';ph.textContent='— Pilih CPL —';sel.appendChild(ph);
        list.forEach(c=>{const o=document.createElement('option');o.value=String(c.CPLID);o.textContent=c.KodeCPL+' - '+c.DeskripsiCPL;o.disabled=rows.some((x,xi)=>xi!==i&&x.cplId===String(c.CPLID));sel.appendChild(o);});
        sel.value=r.cplId;sel.onchange=()=>{r.cplId=sel.value;render();};w1.append(l1,sel);
        const w2=document.createElement('div');const l2=document.createElement('label');l2.textContent='Bobot kontribusi (%)';const inp=document.createElement('input');inp.type='number';inp.min='0.01';inp.max='100';inp.step='0.01';inp.value=r.bobot;inp.disabled=locked;inp.addEventListener('input',()=>{r.bobot=inp.value;updateTotals();});w2.append(l2,inp);
        grid.append(w1,w2);box.appendChild(grid);editor.appendChild(box);
      });
      updateTotals();applyLock();
    }
    function loadSelected(){
      const id=$('mapMk').value;msg.textContent='';
      if(!id){return;}
      const periodId=$('mapPeriodSemester').value;
      const existing=periodId?ref.pemetaan.filter(x=>String(x.MataKuliahID)===id&&String(x.SemesterID||'')===String(periodId)):[];
      legacyList=ref.pemetaan.filter(x=>String(x.MataKuliahID)===id&&!String(x.SemesterID||''));
      legacyMode=!existing.length&&legacyList.length>0;
      const srcRows=existing.length?existing:legacyList;
      rows=srcRows.length?srcRows.map(x=>({cplId:String(x.CPLID),bobot:x.Bobot})):[{cplId:'',bobot:100}];
      renderStatus();render();
    }
    function loadRef(keepId,done){
      callServer('apiGetAdminReferenceData',[sessionToken],d=>{
        d.mataKuliah=(d.mataKuliah||[]).filter(x=>String(x.Status||'Aktif').trim().toLowerCase()!=='nonaktif').sort((a,b)=>String(a.KodeMK||'').localeCompare(String(b.KodeMK||''),'id'));ref=d;
        [copySource.querySelector('select'),copyTarget.querySelector('select')].forEach(sel=>{sel.textContent='';sel.add(new Option('— Pilih Semester —',''));(d.semester||[]).slice().sort((a,b)=>String(a.NamaSemester||'').localeCompare(String(b.NamaSemester||''))).forEach(x=>{const ta=(d.tahunAkademik||[]).find(t=>String(t.TahunAkademikID)===String(x.TahunAkademikID));const label=(ta?(ta.NamaTahunAkademik+' — '):'')+String(x.NamaSemester||x.SemesterID);sel.add(new Option(label,x.SemesterID));});});
        const ysel=$('mapPeriodYear'),ssel=$('mapPeriodSemester');ysel.textContent='';ysel.add(new Option('— Pilih Tahun Akademik —',''));(d.tahunAkademik||[]).forEach(y=>ysel.add(new Option(y.NamaTahunAkademik||y.TahunAkademikID,y.TahunAkademikID)));
        const activeYear=appData&&appData.appSettings&&appData.appSettings.tahunAkademikAktif;if(activeYear)ysel.value=String(activeYear);
        function fillMapPeriodSem(keep){ssel.textContent='';ssel.add(new Option('— Pilih Semester —',''));(d.semester||[]).filter(x=>String(x.TahunAkademikID)===String(ysel.value)).forEach(x=>ssel.add(new Option(x.NamaSemester||x.SemesterID,x.SemesterID)));if(keep&&Array.from(ssel.options).some(o=>o.value===String(keep)))ssel.value=String(keep);}
        fillMapPeriodSem('');ysel.onchange=()=>fillMapPeriodSem('');
        if(!d.mataKuliah.length){$('mapMk').textContent='';statusBox.textContent='Belum ada data mata kuliah.';[newMkBtn,addBtn,evenBtn,submitBtn,unlockBtn].forEach(b=>b.disabled=true);return;}
        computeAllowed();fillMkSelect(keepId);
        if($('mapMk').value){loadSelected();}else{statusBox.textContent='Tidak ada mata kuliah untuk filter ini.';editor.textContent='';rows=[];}
        renderRecap();loadFilterData();if(done)done();
      },e=>msg.textContent=serverError(e));
    }
    function openForm(mkId,semId){
      if(!ref||!ref.mataKuliah.length)return;
      if(mkId!==undefined&&mkId!==null&&String(mkId)!=='')$('mapMk').value=String(mkId);
      if(semId){const sm=(ref.semester||[]).find(x=>String(x.SemesterID)===String(semId));if(sm){$('mapPeriodYear').value=String(sm.TahunAkademikID);$('mapPeriodYear').dispatchEvent(new Event('change'));$('mapPeriodSemester').value=String(semId);}}
      const activeTa=appData&&appData.appSettings&&appData.appSettings.tahunAkademikAktif;if(activeTa&&!$('mapPeriodYear').value){$('mapPeriodYear').value=String(activeTa);$('mapPeriodYear').dispatchEvent(new Event('change'));}
      const activeSem=appData&&appData.appSettings&&appData.appSettings.semesterAktif;if(activeSem&&!$('mapPeriodSemester').value)$('mapPeriodSemester').value=String(activeSem);
      formBox.classList.remove('hidden');loadSelected();formBox.scrollIntoView({behavior:'smooth',block:'start'});
    }
    newMkBtn.onclick=()=>{
      if(!ref)return;
      const free=visibleMk().find(m=>!ref.pemetaan.some(p=>String(p.MataKuliahID)===String(m.MataKuliahID)));
      openForm(free?free.MataKuliahID:'');
    };
    closeBtn.onclick=()=>{formBox.classList.add('hidden');};
    $('mapMk').addEventListener('change',()=>{if(ref)loadSelected();});$('mapPeriodSemester').addEventListener('change',()=>{if(ref&&$('mapMk').value)loadSelected();});
    recapFilter.addEventListener('change',()=>{if(ref)renderRecap();});
    taSel.addEventListener('change',applyFilters);jnSel.addEventListener('change',applyFilters);
    addBtn.onclick=()=>{if(locked||rows.length>=MAX)return;rows.push({cplId:'',bobot:0});render();};
    evenBtn.onclick=()=>{
      if(locked)return;const n=rows.length;if(!n)return;
      const each=Math.floor(10000/n)/100;
      rows.forEach((r,i)=>{r.bobot=i<n-1?each:Math.round((100-each*(n-1))*100)/100;});
      render();
    };
    unlockBtn.onclick=()=>{locked=false;msg.textContent='Mode ubah aktif. Setelah diajukan, pemetaan ini perlu disetujui Ketua Prodi kembali.';render();};
    refreshBtn.onclick=()=>{msg.textContent='Memuat status terbaru...';loadRef($('mapMk').value,()=>{msg.textContent='Status terbaru dimuat.';});};
    submitBtn.onclick=()=>{
      if(!ref||locked)return;
      if(rows.length<1||rows.length>MAX){msg.textContent='Jumlah CPL wajib minimal 1 dan maksimal '+MAX+'.';return;}
      if(rows.some(r=>!r.cplId)){msg.textContent='Semua baris CPL harus dipilih.';return;}
      if(rows.some(r=>!(Number(r.bobot)>0))){msg.textContent='Bobot setiap CPL harus lebih dari 0.';return;}
      if(!isValidTotal()){msg.textContent='Total bobot CPL saat ini '+(Math.round(sum()*100)/100)+'%. Total wajib tepat 100%.';return;}
      const mkId=$('mapMk').value;if(!$('mapPeriodYear').value||!$('mapPeriodSemester').value){msg.textContent='Tahun akademik dan semester wajib dipilih sebelum mengajukan pemetaan.';return;}
      submitBtn.disabled=true;msg.textContent='Memvalidasi dan menyimpan pemetaan...';
      callServer('apiSubmitCplMappingSet',[sessionToken,{mataKuliahId:mkId,tahunAkademikId:$('mapPeriodYear').value,semesterId:$('mapPeriodSemester').value,items:rows.map(r=>({cplId:r.cplId,bobot:Number(r.bobot)}))}],r=>{
        showToast(r.message);loadRef(mkId,()=>{msg.textContent=r.message;});
      },e=>{msg.textContent=serverError(e);submitBtn.disabled=false;});
    };
    assignPeriodBtn.onclick=()=>{
      const mkId=$('mapMk').value,ta=$('mapPeriodYear').value,sem=$('mapPeriodSemester').value;
      if(!mkId||!ta||!sem){msg.textContent='Pilih Tahun Akademik dan Semester terlebih dahulu.';return;}
      if(!confirm('Tetapkan pemetaan lama mata kuliah ini ke periode yang dipilih? Isi CPL, bobot, dan status persetujuan tidak berubah.'))return;
      assignPeriodBtn.disabled=true;msg.textContent='Menetapkan periode pemetaan...';
      callServer('apiAssignPeriodToLegacyMappings',[sessionToken,{mataKuliahId:mkId,tahunAkademikId:ta,semesterId:sem}],r=>{assignPeriodBtn.disabled=false;showToast(r.message);loadRef(mkId,()=>{msg.textContent=r.message;});},e=>{assignPeriodBtn.disabled=false;msg.textContent=serverError(e);});
    };
    copyBtn.onclick=()=>{
      const sourceId=copySource.querySelector('select').value,targetId=copyTarget.querySelector('select').value;
      if(!sourceId||!targetId){msg.textContent='Pilih semester sumber dan semester tujuan terlebih dahulu.';return;}
      if(sourceId===targetId){msg.textContent='Semester sumber dan tujuan tidak boleh sama.';return;}
      const sourceLabel=copySource.querySelector('select').selectedOptions[0].textContent;
      const targetLabel=copyTarget.querySelector('select').selectedOptions[0].textContent;
      if(!confirm('Salin seluruh pemetaan CPL dari '+sourceLabel+' ke '+targetLabel+'? Data sumber tidak berubah. Salinan akan menunggu persetujuan Ketua Prodi.'))return;
      copyBtn.disabled=true;msg.textContent='Menyalin pemetaan CPL...';
      callServer('apiCopyCplMappingsBetweenSemesters',[sessionToken,sourceId,targetId],r=>{copyBtn.disabled=false;showToast(r.message);msg.textContent=r.message;loadRef($('mapMk').value);},e=>{copyBtn.disabled=false;msg.textContent=serverError(e);});
    };
    loadRef('');
  }
  function renderDosenAssignments(){
    const ui=moduleRoot('Penugasan Tim Dosen','Pilih Tahun Akademik, Semester, dan Mata Kuliah (diambil dari Pemetaan CPL–Mata Kuliah yang dibuat Admin), lalu pilih dosen dan ketik kelas. Untuk beberapa kelas pisahkan dengan koma.');
    const newBtn=document.createElement('button');newBtn.type='button';newBtn.className='primary-btn';newBtn.textContent='+ Tambah Penugasan';
    const refreshBtn=document.createElement('button');refreshBtn.type='button';refreshBtn.className='secondary-btn';refreshBtn.textContent='↻ Muat ulang';
    const topBar=document.createElement('div');topBar.className='form-actions';topBar.append(newBtn,refreshBtn);ui.panel.appendChild(topBar);
    const msg=document.createElement('div');msg.className='message';ui.panel.appendChild(msg);
    const formBox=document.createElement('div');formBox.className='import-box hidden';formBox.style.marginTop='14px';ui.panel.appendChild(formBox);
    const formHead=document.createElement('div');formHead.className='section-heading';const formTitle=document.createElement('h4');formTitle.textContent='Ajuan Penugasan Tim Dosen';
    const closeBtn=document.createElement('button');closeBtn.type='button';closeBtn.className='secondary-btn';closeBtn.textContent='Tutup';formHead.append(formTitle,closeBtn);formBox.appendChild(formHead);
    const form=document.createElement('div');form.className='form-grid';
    [field('Tahun Akademik','assignYear','select'),field('Semester','assignSemester','select'),field('Mata kuliah (dari pemetaan CPL)','assignMk','select'),field('Dosen 1 — PJMK','assignDosen1','select'),field('Dosen 2 — Anggota','assignDosen2','select'),field('Dosen 3 — Anggota','assignDosen3','select'),field('Kelas (ketik teks, pisahkan dengan koma)','assignKelas','text'),field('Link Drive SK Penugasan (opsional)','assignLinkSK','text')].forEach(x=>form.appendChild(x));
    formBox.appendChild(form);
    $('assignKelas').placeholder='Contoh: A  atau  A, B, C';$('assignKelas').autocomplete='off';$('assignLinkSK').placeholder='https://drive.google.com/file/d/.../view';$('assignLinkSK').autocomplete='off';
    const sourceNote=document.createElement('div');sourceNote.className='info-note';formBox.appendChild(sourceNote);
    const note=document.createElement('div');note.className='info-note';note.textContent='Alur: Tahun Akademik → Semester → Mata Kuliah → Dosen → Kelas. Hanya mata kuliah yang sudah dipetakan CPL pada semester tersebut yang muncul. Kelas yang belum ada dibuat otomatis. Dosen 2 dan Dosen 3 boleh dikosongkan. Saat mengubah penugasan dari tabel, dosen yang tidak dipilih lagi pada kelas tersebut dinonaktifkan.';formBox.appendChild(note);
    const saveBtn=document.createElement('button');saveBtn.type='button';saveBtn.className='primary-btn';saveBtn.textContent='Simpan Penugasan Dosen 1–3';
    const actionRow=document.createElement('div');actionRow.className='form-actions';actionRow.appendChild(saveBtn);formBox.appendChild(actionRow);
    const listHead=document.createElement('h4');listHead.textContent='Daftar Penugasan Tim Dosen';ui.panel.appendChild(listHead);
    const filterBar=el('div','form-grid');
    const yearWrap=field('Tahun Akademik','assignYearFilter','select'),termWrap=field('Semester','assignTermFilter','select');
    const yearFilter=yearWrap.querySelector('select'),termFilter=termWrap.querySelector('select');
    filterBar.append(yearWrap,termWrap);ui.panel.appendChild(filterBar);
    const hint=document.createElement('p');hint.className='muted';hint.textContent='Ikon Drive membuka SK penugasan (abu-abu = belum ada link; klik untuk menambahkan). Ikon pensil mengubah penugasan dan ikon tempat sampah menghapusnya.';ui.panel.appendChild(hint);
    const listWrap=document.createElement('div');listWrap.className='table-wrap';ui.panel.appendChild(listWrap);
    let src=null,rows=[],editing=false,editNames=[];
    function opt(sel,v,t){const o=document.createElement('option');o.value=v;o.textContent=t;sel.appendChild(o);}
    function ensureOpt(id,v,t){const s=$(id);if(v&&!Array.prototype.some.call(s.options,o=>o.value===String(v)))opt(s,v,t);}
    function fillYear(){
      const s=$('assignYear');s.textContent='';opt(s,'','Pilih Tahun Akademik');
      const used={};src.mataKuliah.forEach(m=>{used[m.tahunAkademikId]=1;});
      src.tahunAkademik.filter(t=>used[t.id]).sort((a,b)=>String(b.nama).localeCompare(String(a.nama),'id')).forEach(t=>opt(s,t.id,t.nama));
    }
    function fillSemester(){
      const y=$('assignYear').value,s=$('assignSemester');s.textContent='';opt(s,'',y?'Pilih Semester':'Pilih Tahun Akademik dulu');
      if(!y)return;
      const used={};src.mataKuliah.forEach(m=>{if(m.tahunAkademikId===y)used[m.semesterId]=1;});
      src.semester.filter(x=>x.tahunAkademikId===y&&used[x.id]).forEach(x=>opt(s,x.id,x.nama));
    }
    function fillMk(){
      const sm=$('assignSemester').value,s=$('assignMk');s.textContent='';opt(s,'',sm?'Pilih Mata Kuliah':'Pilih Semester dulu');
      if(!sm)return;
      src.mataKuliah.filter(m=>m.semesterId===sm).forEach(m=>opt(s,m.mataKuliahId,m.kode+' - '+m.nama+(m.status==='Disetujui'?'':' (pemetaan menunggu persetujuan)')));
    }
    function fillDosen(){
      [['assignDosen1','Pilih Dosen 1'],['assignDosen2','Tidak ada / kosong'],['assignDosen3','Tidak ada / kosong']].forEach(p=>{const s=$(p[0]);const keep=s.value;s.textContent='';opt(s,'',p[1]);src.dosen.forEach(x=>opt(s,x.DosenID,x.NamaDosen+' ('+(x.NUPTK||'-')+')'));if(keep)s.value=keep;});
    }
    function updateSourceNote(){
      sourceNote.textContent=src&&src.mataKuliah.length?'Sumber pilihan: pemetaan CPL–Mata Kuliah dari Admin ('+src.mataKuliah.length+' mata kuliah terpetakan).':'Belum ada pemetaan CPL ke mata kuliah. Admin perlu memetakan CPL pada menu Pemetaan CPL–Mata Kuliah (lengkap dengan Tahun Akademik dan Semester) sebelum penugasan dapat dibuat.';
    }
    function termOf(name){const n=String(name||'').toLowerCase();if(n.indexOf('genap')>=0)return 'Genap';if(n.indexOf('ganjil')>=0)return 'Ganjil';const m=n.match(/(\d+)/);return m?(Number(m[1])%2===1?'Ganjil':'Genap'):'';}
    function iconBtn(kind,title){
      const b=document.createElement('button');b.type='button';b.title=title;b.setAttribute('aria-label',title);
      const edit=kind==='edit',c=edit?'#0F9D8A':'#D64545';
      b.style.cssText='width:36px;height:36px;padding:0;margin:0;border-radius:10px;border:1px solid '+(edit?'#B9E6DF':'#F5C2C2')+';background:'+(edit?'#D9F3EF':'#FDE8E8')+';display:inline-grid;place-items:center;cursor:pointer;box-shadow:none;flex:none';
      b.innerHTML=edit
        ?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="'+c+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>'
        :'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="'+c+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';
      return b;
    }
    function driveBtn(r){return skDriveIcon(r.linkSK,()=>{openForm(r);setTimeout(()=>{const f=$('assignLinkSK');if(f)f.focus();},350);});}
    function renderList(){
      listWrap.textContent='';
      const filtered=rows.filter(r=>(!yearFilter.value||String(r.tahunAkademikId)===yearFilter.value)&&(!termFilter.value||termOf(r.semester)===termFilter.value));
      if(!filtered.length){listWrap.textContent='Belum ada penugasan tim dosen untuk filter ini.';return;}
      const groups={};filtered.forEach(r=>{const k=r.semester||'Semester belum ditentukan';(groups[k]||(groups[k]=[])).push(r);});
      Object.keys(groups).sort((a,b)=>String(a).localeCompare(String(b),'id',{numeric:true})).forEach(semesterName=>{
      listWrap.appendChild(el('h4',null,semesterName));
      const table=document.createElement('table');table.className='accounts-table tbl-clean';
      const hr=document.createElement('tr');['No','Mata Kuliah','Kelas','Dosen 1 (PJMK)','Dosen 2','Dosen 3','Status','Aksi'].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.appendChild(th);});
      const thead=document.createElement('thead');thead.appendChild(hr);table.appendChild(thead);const body=document.createElement('tbody');
      groups[semesterName].forEach((r,i)=>{
        const tr=document.createElement('tr');
        [String(i+1),r.mataKuliah,r.kelas,r.dosen1||'—',r.dosen2||'—',r.dosen3||'—'].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td);});
        const td=document.createElement('td');const b=document.createElement('span');b.className='status-badge st-ok';b.textContent=r.status||'Aktif';td.appendChild(b);tr.appendChild(td);
        const tdA=document.createElement('td');const act=document.createElement('div');act.style.cssText='display:flex;gap:8px;align-items:center';const edit=iconBtn('edit','Ubah penugasan ini');edit.onclick=()=>openForm(r);const del=iconBtn('trash','Hapus (nonaktifkan) penugasan ini');
        del.onclick=()=>{
          if(!confirm('Hapus penugasan '+r.mataKuliah+' ('+(r.tahunAkademik||'-')+', '+r.semester+', kelas '+(r.kelasList||r.kelas)+')?\n\nSemua dosen pada penugasan ini dinonaktifkan. Data nilai yang sudah ada tidak ikut terhapus.'))return;
          del.disabled=true;msg.textContent='Menghapus penugasan...';
          callServer('apiDeactivateDosenAssignment',[sessionToken,{mataKuliahId:r.mataKuliahId,semesterId:r.semesterId,kelasIds:r.kelasIds||[]}],res=>{showToast(res.message);loadAll(()=>{msg.textContent=res.message;});},e=>{del.disabled=false;msg.textContent=serverError(e);});
        };
        act.append(driveBtn(r),edit,del);tdA.appendChild(act);tr.appendChild(tdA);
        body.appendChild(tr);
      });
      table.appendChild(body);listWrap.appendChild(table);});
    }
    function openForm(r){
      if(!src)return;
      editing=!!r;editNames=r?String(r.kelasList||'').split(/[,;]+/).map(x=>x.trim().toLowerCase()).filter(Boolean):[];formTitle.textContent=r?'Ubah Penugasan Tim Dosen':'Penugasan Tim Dosen Baru';
      fillYear();
      if(r){
        ensureOpt('assignYear',r.tahunAkademikId,r.tahunAkademik||r.tahunAkademikId);$('assignYear').value=r.tahunAkademikId||'';
        fillSemester();ensureOpt('assignSemester',r.semesterId,r.semester||r.semesterId);$('assignSemester').value=r.semesterId||'';
        fillMk();ensureOpt('assignMk',r.mataKuliahId,r.mataKuliah||r.mataKuliahId);$('assignMk').value=r.mataKuliahId||'';
        $('assignKelas').value=r.kelasList||'';$('assignLinkSK').value=r.linkSK||'';$('assignDosen1').value=r.dosen1Id||'';$('assignDosen2').value=r.dosen2Id||'';$('assignDosen3').value=r.dosen3Id||'';
      }else{
        fillSemester();fillMk();
        ['assignDosen1','assignDosen2','assignDosen3','assignKelas','assignLinkSK'].forEach(id=>$(id).value='');
      }
      updateSourceNote();
      formBox.classList.remove('hidden');formBox.scrollIntoView({behavior:'smooth',block:'start'});
    }
    function loadAll(done){
      callServer('apiGetAssignmentSource',[sessionToken],d=>{
        src=d||{tahunAkademik:[],semester:[],mataKuliah:[],dosen:[]};
        fillDosen();updateSourceNote();
        yearFilter.textContent='';yearFilter.add(new Option('Semua Tahun Akademik',''));
        (src.tahunAkademik||[]).forEach(y=>yearFilter.add(new Option(y.nama,y.id)));
        termFilter.textContent='';termFilter.add(new Option('Semua Semester',''));termFilter.add(new Option('Ganjil','Ganjil'));termFilter.add(new Option('Genap','Genap'));
        callServer('apiGetDosenAssignments',[sessionToken],list=>{rows=list||[];renderList();if(done)done();},e=>{listWrap.textContent=serverError(e);});
      },e=>{msg.textContent=serverError(e);});
    }
    $('assignYear').addEventListener('change',()=>{fillSemester();fillMk();});
    $('assignSemester').addEventListener('change',fillMk);
    yearFilter.addEventListener('change',renderList);termFilter.addEventListener('change',renderList);
    newBtn.onclick=()=>openForm(null);
    closeBtn.onclick=()=>formBox.classList.add('hidden');
    refreshBtn.onclick=()=>{msg.textContent='Memuat data terbaru...';loadAll(()=>{msg.textContent='Data terbaru dimuat.';});};
    saveBtn.onclick=()=>{
      const seenK={},kelasNames=[];String($('assignKelas').value||'').split(/[,;\n]+/).map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean).forEach(x=>{const k=x.toLowerCase();if(!seenK[k]){seenK[k]=1;kelasNames.push(x);}});
      const p={tahunAkademikId:$('assignYear').value,semesterId:$('assignSemester').value,mataKuliahId:$('assignMk').value,kelasNames:kelasNames,dosen1Id:$('assignDosen1').value,dosen2Id:$('assignDosen2').value,dosen3Id:$('assignDosen3').value,linkSK:String($('assignLinkSK').value||'').trim(),replace:editing};
      if(!p.tahunAkademikId||!p.semesterId||!p.mataKuliahId||!p.dosen1Id||!p.kelasNames.length){msg.textContent='Tahun akademik, semester, mata kuliah, Dosen 1 (PJMK), dan minimal satu kelas wajib diisi.';return;}
      const ds=[p.dosen1Id,p.dosen2Id,p.dosen3Id].filter(Boolean);if(new Set(ds).size!==ds.length){msg.textContent='Dosen 1, 2, dan 3 tidak boleh sama dalam satu kelas.';return;}
      if(p.linkSK&&!/^https:\/\/(drive|docs)\.google\.com\/\S+$/i.test(p.linkSK)){msg.textContent='Link SK harus berupa tautan Google Drive (diawali https://drive.google.com/).';return;}
      if(editing){const baru=p.kelasNames.filter(n=>editNames.indexOf(n.toLowerCase())<0);
        if(baru.length&&!confirm('Nama kelas "'+baru.join(', ')+'" belum ada, sehingga akan DIBUAT sebagai kelas baru (kosong, tanpa peserta). Kelas lama tidak berubah nama.\n\nUntuk mengganti nama kelas yang sudah berisi peserta, batalkan lalu gunakan menu Peserta Kuliah > Ganti nama kelas.\n\nLanjutkan membuat kelas baru?'))return;}
      saveBtn.disabled=true;msg.textContent='Menyimpan penugasan...';
      callServer('apiSaveDosenAssignmentByText',[sessionToken,p],r=>{saveBtn.disabled=false;showToast(r.message);loadAll(()=>{msg.textContent=r.message;formBox.classList.add('hidden');});},e=>{saveBtn.disabled=false;msg.textContent=serverError(e);});
    };
    loadAll();
  }

  function loadEvaluationList(wrap){callServer('apiGetObeEvaluations',[sessionToken],rows=>{wrap.textContent='';if(!rows.length){wrap.textContent='Belum ada temuan evaluasi.';return;}const table=document.createElement('table');table.className='accounts-table';const h=document.createElement('tr');['Jenis','Analisis','Aktual','Target','Status'].forEach(x=>{const th=document.createElement('th');th.textContent=x;h.appendChild(th);});const thead=document.createElement('thead');thead.appendChild(h);table.appendChild(thead);const body=document.createElement('tbody');rows.forEach(x=>{const tr=document.createElement('tr');[x.kind,x.analysis,x.actual,x.target,x.status].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td);});body.appendChild(tr);});table.appendChild(body);wrap.appendChild(table);},e=>wrap.textContent=serverError(e));}
  function loadRtlList(wrap){callServer('apiGetObeRtl',[sessionToken],rows=>{
    wrap.textContent='';if(!rows.length){wrap.textContent='Belum ada rencana tindak lanjut.';return;}
    const table=document.createElement('table');table.className='accounts-table';
    const thead=document.createElement('thead'),head=document.createElement('tr');
    ['Masalah','Rencana','PIC','Target','Status','Hasil realisasi','Tautan bukti',''].forEach(x=>{const th=document.createElement('th');th.textContent=x;head.appendChild(th);});
    thead.appendChild(head);table.appendChild(thead);const body=document.createElement('tbody');
    rows.forEach(x=>{
      const tr=document.createElement('tr');
      [x.Masalah,x.RencanaPerbaikan,x.PIC,String(x.TargetWaktu||'').substring(0,10)].forEach(v=>{const td=document.createElement('td');td.textContent=v||'—';tr.appendChild(td);});
      const tdSt=document.createElement('td'),sel=document.createElement('select');
      ['Belum Dilaksanakan','Dalam Proses','Selesai','Terverifikasi'].forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;sel.appendChild(o);});
      sel.value=x.Status||'Belum Dilaksanakan';tdSt.appendChild(sel);tr.appendChild(tdSt);
      const tdH=document.createElement('td'),hasil=document.createElement('textarea');hasil.rows=3;hasil.style.minWidth='200px';hasil.style.width='100%';hasil.maxLength=2000;hasil.placeholder='Uraikan hasil pelaksanaan';hasil.value=x.HasilRealisasi||'';tdH.appendChild(hasil);tr.appendChild(tdH);
      const tdB=document.createElement('td'),bukti=document.createElement('input');bukti.type='text';bukti.style.minWidth='200px';bukti.style.width='100%';bukti.maxLength=500;bukti.placeholder='https://drive.google.com/...';bukti.value=x.BuktiURL||'';tdB.appendChild(bukti);tr.appendChild(tdB);
      const lockIf=()=>{const kunci=(x.Status==='Terverifikasi'&&sel.value==='Terverifikasi');hasil.readOnly=kunci;bukti.readOnly=kunci;hasil.title=bukti.title=kunci?'Sudah terverifikasi. Turunkan status untuk mengubah.':'';};
      lockIf();sel.addEventListener('change',lockIf);
      const tdA=document.createElement('td'),save=document.createElement('button');save.className='table-save';save.type='button';save.textContent='Simpan';
      save.onclick=()=>{
        const st=sel.value,h=hasil.value.trim(),u=bukti.value.trim();
        if((st==='Selesai'||st==='Terverifikasi')&&!h){showToast('Hasil realisasi wajib diisi untuk status '+st+'.');hasil.focus();return;}
        if(st==='Terverifikasi'&&!u){showToast('Tautan bukti wajib diisi sebelum RTL diverifikasi.');bukti.focus();return;}
        if(u&&!/^https?:\/\/\S+$/i.test(u)){showToast('Tautan bukti harus diawali http:// atau https://.');bukti.focus();return;}
        save.disabled=true;
        callServer('apiUpdateObeRtl',[sessionToken,x.RTLID,st,h,u],r=>{showToast(r.message);loadRtlList(wrap);},e=>{save.disabled=false;showToast(serverError(e));});
      };
      tdA.appendChild(save);tr.appendChild(tdA);body.appendChild(tr);
    });
    table.appendChild(body);wrap.appendChild(table);
    wrap.appendChild(el('p','muted','Status "Selesai" memerlukan hasil realisasi. Status "Terverifikasi" hanya dari "Selesai" dan memerlukan tautan bukti. RTL terverifikasi dikunci; turunkan status untuk mengubahnya.'));
  },e=>wrap.textContent=serverError(e));}

  /* ===================== MODUL DOSEN / MAHASISWA / UPM / ADMIN (PESERTA) ===================== */
  const OBE_KOMP=['Aktivitas Partisipatif','Projek','Kuis','Tugas','ETS','EAS'];
  let obeBarChart=null;
  function on(id,evt,fn){const e=$(id);if(e)e.addEventListener(evt,fn);}
  function escH(v){return String(v===undefined||v===null?'':v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
  function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined&&text!==null)e.textContent=text;return e;}
  function fmt(v){return v===null||v===undefined||v===''?'—':String(Math.round(Number(v)*100)/100);}
  function statusOf(v,th){return v===null||v===undefined?'Belum dinilai':(v>=th?'Tercapai':'Perlu Perbaikan');}
  function exportXlsx(fileName,sheets){
    if(typeof XLSX==='undefined'){showToast('Library Excel belum dimuat.');return;}
    const wb=XLSX.utils.book_new();sheets.forEach(s=>XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(s.rows),s.name.substring(0,31)));XLSX.writeFile(wb,fileName);
  }
  function scopePicker(ui,cb){
    const w=field('Mata kuliah dan semester','scopePick','select');ui.panel.appendChild(w);
    const sel=w.querySelector('select');const body=el('div');body.style.marginTop='14px';ui.panel.appendChild(body);
    getDosenOverviewCached(list=>{
      if(!list.length){sel.innerHTML='<option value="">Belum ada penugasan</option>';body.textContent='Belum ada penugasan aktif. Hubungi Admin untuk penugasan Tim Dosen dan pastikan RefID akun terhubung ke DosenID.';return;}
      sel.innerHTML='';list.forEach((o,i)=>sel.add(new Option(o.kode+' - '+o.nama+' | '+o.semester+' ('+o.peran+')',i)));
      const go=()=>{body.textContent='Memuat...';cb(list[Number(sel.value)],body);};
      sel.addEventListener('change',go);go();
    },e=>body.textContent=serverError(e));
  }

  /* ---------- DOSEN ---------- */
  function renderDosenCourses(){
    const ui=moduleRoot('Mata Kuliah Diampu','Mata kuliah dan kelas yang ditugaskan Admin. PJMK mengatur CPMK, instrumen, dan target; anggota Tim Dosen menginput nilai pada kelas tanggung jawabnya.');
    const wrap=el('div','table-wrap');ui.panel.appendChild(wrap);wrap.textContent='Memuat...';
    getDosenOverviewCached(list=>{
      wrap.textContent='';
      if(!list.length){wrap.textContent='Belum ada penugasan aktif. Hubungi Admin untuk penugasan Tim Dosen dan pastikan RefID akun terhubung ke DosenID.';return;}
      const tbl=obeTable(['Kode','Mata Kuliah','SKS','Semester','Peran','Kelas','Mhs','Jumlah CPL','CPMK','Sub-CPMK','Bobot Penilaian','Instrumen','Progres nilai','SK Penugasan'],
        list.map(o=>[o.kode,o.nama,o.sks,o.semester,o.peran,o.kelas||'—',o.mahasiswa,o.cplCount||0,o.cpmk,o.sub,o.komponenTotal===100?'100% ✓':(o.komponenTotal||0)+'% (belum 100%)',o.instrumen,o.progress==null?'—':o.progress+'%','']),{blankEmpty:true});
      tbl.classList.add('tbl-center');
      Array.prototype.forEach.call(tbl.tBodies[0].rows,(tr,i)=>{const td=tr.lastChild;td.textContent='';td.appendChild(skDriveIcon(list[i].linkSK));});
      wrap.appendChild(tbl);
    },e=>wrap.textContent=serverError(e));
  }
  function renderDosenCpl(){
    const ui=moduleRoot('CPL yang Dibebankan','CPL yang dibebankan pada mata kuliah Anda (sudah disetujui Ketua Prodi). Pemetaan CPMK ke CPL dibentuk otomatis dari menu CPMK & Sub-CPMK (setiap CPMK dikaitkan ke satu CPL). Tabel di bawah hanya untuk dilihat.');
    const wrap=el('div');ui.panel.appendChild(wrap);wrap.textContent='Memuat...';
    callServer('apiGetDosenCplInfo',[sessionToken],list=>{
      wrap.textContent='';
      if(!list.length){wrap.textContent='Belum ada penugasan aktif.';return;}
      list.forEach(c=>{
        wrap.appendChild(el('h4',null,c.kode+' - '+c.nama));
        if(!c.cpl.length){wrap.appendChild(el('p','muted','Belum ada CPL yang disetujui untuk mata kuliah ini. Pemetaan diajukan Admin dan disetujui Ketua Prodi.'));return;}
        const tw=el('div','table-wrap');tw.appendChild(obeTable(['CPL','Deskripsi','Bobot pada mata kuliah'],c.cpl.map(x=>[x.kode,x.deskripsi,x.bobot+'%'])));wrap.appendChild(tw);
        if(!c.cpmk.length){wrap.appendChild(el('p','muted','CPMK belum disusun. Dosen PJMK menyusunnya pada menu CPMK & Sub-CPMK.'));return;}
        wrap.appendChild(el('p','muted','Bobot CPMK terhadap CPL (%):'));
        const mt=el('table','accounts-table');const hr=el('tr');['CPMK'].concat(c.cpl.map(x=>x.kode)).forEach(h=>hr.appendChild(el('th',null,h)));const th=el('thead');th.appendChild(hr);mt.appendChild(th);
        const tb=el('tbody');const cells=[];
        c.cpmk.forEach(k=>{const tr=el('tr');tr.appendChild(el('td',null,k.kode+(k.deskripsi?' — '+k.deskripsi.substring(0,60):'')));
          c.cpl.forEach(l=>{const td=el('td');const inp=el('input');inp.type='number';inp.min='0';inp.max='100';inp.step='0.01';inp.style.width='84px';
            const ex=c.mapping.find(m=>m.cpmkId===k.id&&m.cplId===l.cplId);inp.value=ex?ex.bobot:'';inp.disabled=!c.canEdit;td.appendChild(inp);tr.appendChild(td);cells.push({cpmkId:k.id,cplId:l.cplId,inp:inp});});
          tb.appendChild(tr);});
        const tot=el('tr');tot.appendChild(el('td',null,'Total'));const totCells={};
        c.cpl.forEach(l=>{const td=el('td');td.style.fontWeight='700';tot.appendChild(td);totCells[l.cplId]=td;});tb.appendChild(tot);mt.appendChild(tb);
        const recalc=()=>c.cpl.forEach(l=>{const s=cells.filter(x=>x.cplId===l.cplId).reduce((a,x)=>a+(Number(x.inp.value)||0),0);const td=totCells[l.cplId];td.textContent=s?Math.round(s*100)/100+'%':'—';td.style.color=!s?'':(Math.abs(s-100)<0.01?'#0a7a3d':'#b42318');});
        cells.forEach(x=>x.inp.addEventListener('input',recalc));recalc();
        const mw=el('div','table-wrap');mw.appendChild(mt);wrap.appendChild(mw);
        if(c.canEdit){const msg=el('div','message');const b=mkBtn('Simpan Pemetaan CPMK–CPL','primary-btn');
          b.onclick=()=>{b.disabled=true;callServer('apiSaveCpmkCplMapping',[sessionToken,{mkId:c.mkId,items:cells.map(x=>({cpmkId:x.cpmkId,cplId:x.cplId,bobot:x.inp.value}))}],r=>{b.disabled=false;msg.textContent=r.message;showToast(r.message);},e=>{b.disabled=false;msg.textContent=serverError(e);});};
          wrap.append(b,msg);}
      });
    },e=>wrap.textContent=serverError(e));
  }
  function renderInstrumen(){
    const ui=moduleRoot('Instrumen Penilaian','Bobot bentuk penilaian ditetapkan pada menu CPMK & Sub-CPMK. Di sini Dosen PJMK membuat instrumen (mis. Kuis 1, Tugas 2) untuk tiap bentuk penilaian dan menentukan Sub-CPMK yang diukurnya.');
    scopePicker(ui,(scope,body)=>{
      callServer('apiGetAssessmentSetup',[sessionToken,{mkId:scope.mkId,semId:scope.semId}],d=>{
        body.textContent='';
        if(!d.subs.length||d.komponen.every(k=>!k.bobot)){body.textContent='Struktur CPMK/Sub-CPMK dan bobot bentuk penilaian belum diatur. Dosen PJMK mengaturnya pada menu CPMK & Sub-CPMK.';return;}
        if(!d.canEdit)body.appendChild(el('div','info-note','Anda anggota Tim Dosen: halaman ini hanya untuk dilihat. Perubahan dilakukan Dosen PJMK.'));
        body.appendChild(el('h4',null,'Bobot bentuk penilaian (dari struktur CPMK & Sub-CPMK)'));
        const kw=el('div','table-wrap');kw.appendChild(obeTable(['Bentuk penilaian','Bobot terhadap nilai mata kuliah'],d.komponen.map(k=>[k.nama,k.bobot?k.bobot+'%':'—'])));body.appendChild(kw);
        const active=d.komponen.filter(k=>k.bobot>0).map(k=>k.nama);
        const items=d.instrumen.map(x=>Object.assign({},x,{subIds:x.subIds.slice()}));
        const list=el('div');
        function draw(){
          list.textContent='';
          items.forEach((it,idx)=>{
            const card=el('div','panel');card.style.margin='10px 0';card.style.padding='14px';
            const g=el('div','form-grid');
            const nW=field('Nama instrumen','','text',it.nama);const ni=nW.querySelector('input');ni.removeAttribute('id');ni.disabled=!d.canEdit;ni.oninput=()=>it.nama=ni.value;
            const cW=field('Bentuk penilaian','','select');const cs=cW.querySelector('select');cs.removeAttribute('id');cs.disabled=!d.canEdit||!!it.locked;
            cs.add(new Option('Pilih...',''));active.forEach(n=>cs.add(new Option(n,n)));cs.value=it.komponen||'';
            cs.onchange=()=>{it.komponen=cs.value;it.subIds=it.subIds.filter(id=>{const s=d.subs.find(x=>x.id===id);return s&&(s.komponen[it.komponen]||0)>0;});draw();};
            const dW=field('Tanggal','','date',it.tanggal);const di=dW.querySelector('input');di.removeAttribute('id');di.disabled=!d.canEdit;di.onchange=()=>it.tanggal=di.value;
            g.append(nW,cW,dW);card.appendChild(g);
            card.appendChild(el('label',null,'Sub-CPMK yang diukur (hanya yang berbobot untuk bentuk penilaian ini)'));
            const sw=el('div');sw.style.cssText='display:flex;flex-wrap:wrap;gap:10px 18px;margin:6px 0 10px';
            const avail=it.komponen?d.subs.filter(s=>(s.komponen[it.komponen]||0)>0):[];
            if(!it.komponen)sw.appendChild(el('span','muted','Pilih bentuk penilaian terlebih dahulu.'));
            else if(!avail.length)sw.appendChild(el('span','muted','Tidak ada Sub-CPMK dengan bobot untuk '+it.komponen+'.'));
            avail.forEach(s=>{const l=el('label');l.style.cssText='display:flex;align-items:center;gap:6px;font-weight:500';const cb=el('input');cb.type='checkbox';cb.checked=it.subIds.indexOf(s.id)>=0;cb.disabled=!d.canEdit;
              cb.onchange=()=>{it.subIds=it.subIds.filter(x=>x!==s.id);if(cb.checked)it.subIds.push(s.id);};l.title=s.deskripsi;l.append(cb,document.createTextNode(s.kode+' ('+s.komponen[it.komponen]+'%)'));sw.appendChild(l);});
            card.appendChild(sw);
            if(d.canEdit){const rm=mkBtn(it.locked?'Sudah ada nilai':'Hapus instrumen','table-save');rm.disabled=!!it.locked;rm.onclick=()=>{items.splice(idx,1);draw();};card.appendChild(rm);}
            list.appendChild(card);
          });
          if(!items.length)list.appendChild(el('p','muted','Belum ada instrumen.'));
        }
        body.appendChild(el('h4',null,'Instrumen penilaian'));body.appendChild(list);draw();
        if(d.canEdit){
          const add=mkBtn('+ Tambah instrumen','secondary-btn');add.onclick=()=>{items.push({id:'',nama:'',komponen:'',tanggal:'',subIds:[],locked:false});draw();};
          const msg=el('div','message');const save=mkBtn('Simpan Instrumen','primary-btn');save.style.marginLeft='10px';
          save.onclick=()=>{save.disabled=true;callServer('apiSaveAssessmentSetup',[sessionToken,{mkId:scope.mkId,semId:scope.semId,instrumen:items.map(i=>({id:i.id,nama:i.nama,komponen:i.komponen,tanggal:i.tanggal,subIds:i.subIds}))}],r=>{save.disabled=false;msg.textContent=r.message;showToast(r.message);const s=$('scopePick');if(s)s.dispatchEvent(new Event('change'));},e=>{save.disabled=false;msg.textContent=serverError(e);});};
          body.append(add,save,msg);
        }
      },e=>body.textContent=serverError(e));
    });
  }
  function fmtId(v){return v===null||v===undefined||!isFinite(v)?'':String(Math.round(Number(v)*100)/100).replace('.',',');}
  function parseNilai(s){const t=String(s===undefined||s===null?'':s).trim().replace(',','.');if(t==='')return null;const n=Number(t);return isFinite(n)?n:NaN;}
  function renderInputNilai(){
    const ui=moduleRoot('Input Nilai','Pilih mata kuliah, kelas, dan Sub-CPMK, lalu isi nilai aktual mahasiswa (0–100) pada komponen penilaian yang berbobot.');
    const msg=el('div','message');ui.panel.appendChild(msg);msg.textContent='Memuat...';
    getInputNilaiContextCached(ctx=>{
      msg.textContent='';
      if(!ctx.length){msg.textContent='Belum ada penugasan aktif atau struktur bobot Sub-CPMK belum tersedia.';return;}
      const form=el('div','form-grid');
      const sW=field('Pilih Mata Kuliah','inScope','select');
      const kW=field('Pilih Kelas','inKelas','select');
      const subW=field('Pilihan Sub-CPMK','inSub','select');
      form.append(sW,kW,subW);ui.panel.appendChild(form);
      const refreshBtn=mkBtn('Muat Ulang Data Kelas','secondary-btn');
      refreshBtn.title='Ambil ulang daftar mahasiswa dan nilai dari server (gunakan setelah peserta kuliah ditambah atau diubah)';
      const refreshRow=el('div');refreshRow.style.cssText='margin-top:10px';refreshRow.appendChild(refreshBtn);ui.panel.appendChild(refreshRow);
      const sS=sW.querySelector('select'),kS=kW.querySelector('select'),subS=subW.querySelector('select');
      const grid=el('div');grid.style.marginTop='14px';ui.panel.appendChild(grid);
      ctx.forEach((c,i)=>sS.add(new Option(c.label,i)));
      let seq=0,data=null,loadInfo=null;
      function deps(){
        const c=ctx[Number(sS.value)];if(!c)return;
        kS.textContent='';c.kelas.forEach(k=>kS.add(new Option('Kelas '+k.nama+' ('+k.jumlah+' mahasiswa)',k.id)));
        subS.textContent='';(c.subs||[]).forEach(sb=>subS.add(new Option(sb.kode,sb.id)));
        if(!subS.options.length)subS.add(new Option('Belum ada Sub-CPMK berbobot',''));
        loadClass();
      }
      /* Satu panggilan server membawa semua Sub-CPMK untuk kelas terpilih; ganti Sub-CPMK tidak memanggil server lagi. */
      function loadClass(force){
        const forced=force===true;
        grid.textContent='';data=null;
        const c=ctx[Number(sS.value)];
        if(!c||!kS.value){grid.textContent='Belum ada kelas yang menjadi tanggung jawab Anda.';return;}
        if(!subS.value){grid.textContent='Belum ada Sub-CPMK berbobot. Dosen PJMK perlu menyimpan struktur CPMK & Sub-CPMK terlebih dahulu.';return;}
        const my=++seq;grid.textContent='Memuat daftar mahasiswa...';
        const tStart=Date.now();
        const scopeArg={mkId:c.mkId,semId:c.semId,kelasId:kS.value};
        const done=d=>{
          if(my!==seq)return;
          data=d;loadInfo={took:Date.now()-tStart,serverMs:d.serverMs||0,cached:!!d.cached};
          /* Samakan label dropdown kelas dengan jumlah mahasiswa yang benar-benar termuat (label awal berasal dari cache konteks). */
          try{
            const nMhs=(d.students||[]).length,kk=(c.kelas||[]).find(x=>String(x.id)===String(kS.value)),op=kS.options[kS.selectedIndex];
            if(kk&&nMhs){kk.jumlah=nMhs;if(op)op.textContent='Kelas '+kk.nama+' ('+nMhs+' mahasiswa)';}
          }catch(e){}
          renderSub(true);
          if(forced)showToast('Data kelas dimuat ulang dari server: '+(d.students||[]).length+' mahasiswa.');
        };
        const fail=e=>{if(my===seq)grid.textContent=serverError(e);};
        if(forced){
          dropApiMemo();
          callServer('apiGetScoreMatrixAll',[sessionToken,Object.assign({fresh:true},scopeArg)],d=>{
            apiMemo['apiGetScoreMatrixAll|'+JSON.stringify([sessionToken,scopeArg])]={data:d,at:Date.now()};done(d);
          },fail);
        }else callCached('apiGetScoreMatrixAll',[sessionToken,scopeArg],45000,done,fail);
      }
      function renderSub(fresh){
        grid.textContent='';
        if(!data)return;
        const c=ctx[Number(sS.value)];
        const sb=(data.subs||[]).find(x=>x.id===subS.value);
        if(!data.students.length){grid.textContent='Belum ada mahasiswa terdaftar pada kelas ini. Admin perlu menambahkan peserta melalui menu Peserta Kuliah.';return;}
        if(!sb){grid.textContent='Sub-CPMK ini belum memiliki komponen penilaian berbobot.';return;}
        const kom=sb.komponen,enabled=kom.filter(k=>k.enabled),threshold=Number(data.threshold)||66,sub=sb;
        if(!enabled.length){grid.textContent='Sub-CPMK ini belum memiliki komponen penilaian berbobot.';return;}
        const arr=data.vals[sb.id]||[];
        const scope={mkId:c.mkId,semId:c.semId,kelasId:kS.value,subId:sb.id};
        const KL={'Aktivitas Partisipatif':'Aktivitas Partisipatif','Projek':'Hasil Proyek','Kuis':'Kuis','Tugas':'Tugas','ETS':'ETS','EAS':'EAS'};
        const th=(txt,cls,rs,cs)=>{const h=el('th',cls,txt);if(rs)h.rowSpan=rs;if(cs)h.colSpan=cs;return h;};
        const info=el('div','info-note',sub.kode+(sub.deskripsi?' — '+sub.deskripsi:'')+'. Ambang kelulusan: '+fmtId(threshold)+'%. Persentase dihitung hanya dari kolom yang sudah terisi.');
        info.style.marginTop='0';grid.appendChild(info);
        const wrap=el('div','nilai-wrap');const t=el('table','nilai-table');
        const cg=el('colgroup');['38px','104px',null].concat(kom.map(()=>'7.2%'),['6.6%','8.4%','11%']).forEach(w=>{const col=el('col');if(w)col.style.width=w;cg.appendChild(col);});t.appendChild(cg);
        const thead=el('thead'),r1=el('tr'),r2=el('tr'),r3=el('tr');
        r1.append(th('No','nt-c',3),th('NIM','nt-c',3),th('Nama','nt-c nt-name',3),th('KOMPONEN PENILAIAN','nt-c',1,6),th('Total Capaian Sub-CPMK','nt-c',3),th('Persentase Ketercapaian Sub-CPMK','nt-c',2),th('Keterangan','nt-c',3));
        kom.forEach((k,i)=>{const h=th(null,'nt-c nt-k',2);h.style.textAlign='center';h.appendChild(el('span',null,(i+1)+'. '+(KL[k.nama]||k.nama)));if(k.enabled)h.appendChild(el('small',null,'bobot '+fmtId(k.bobot)+'%'));r2.appendChild(h);});
        r3.appendChild(th(fmtId(sub.bobot)+'%','nt-c nt-sub'));
        thead.append(r1,r2,r3);t.appendChild(thead);
        const tb=el('tbody'),rows=[];
        function paint(row){
          let sum=0,wf=0;
          enabled.forEach(k=>{
            const o=row.inputs[k.nama],v=parseNilai(o.inp.value),bad=v!==null&&(isNaN(v)||v<0||v>100);
            o.td.classList.toggle('nt-pink',v===null||bad||v<threshold);
            o.td.classList.toggle('nt-bad',bad);
            o.inp.classList.toggle('nt-low',v!==null&&!bad&&v<threshold);
            if(v!==null&&!bad){sum+=v*k.bobot;wf+=k.bobot;}
          });
          const total=wf>0?sum/100:null,pct=wf>0?Math.round(sum/wf*100)/100:null;
          row.res={total:total,pct:pct,ket:pct===null?'Belum dinilai':(pct>=threshold?'LULUS':'PERLU PERBAIKAN')};
          row.totTd.textContent=fmtId(total);
          row.pctTd.textContent=fmtId(pct);
          row.pctTd.className='nt-calc'+(pct!==null&&pct<threshold?' nt-pink nt-low':'');
          row.stTd.textContent=row.res.ket;
          row.stTd.className='nt-status '+(pct===null?'nt-none':(pct>=threshold?'nt-pass':'nt-fail'));
        }
        data.students.forEach((s,ix)=>{
          const tr=el('tr'),row={s:s,inputs:{}};
          tr.append(el('td','nt-id nt-no',String(ix+1)),el('td','nt-id',s.nim),el('td','nt-id nt-name',s.nama));
          kom.forEach(k=>{
            const td=el('td','nt-score');
            if(!k.enabled){td.classList.add('nt-pink','nt-off');td.title='Tidak berbobot pada Sub-CPMK ini';tr.appendChild(td);return;}
            const inp=el('input');inp.type='text';inp.inputMode='decimal';inp.autocomplete='off';inp.setAttribute('aria-label',(KL[k.nama]||k.nama)+' - '+s.nama);
            const old=arr[ix]&&arr[ix][k.nama];inp.value=old===undefined||old===null?'':fmtId(old);
            inp.addEventListener('input',()=>paint(row));
            inp.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=rows[ix+(e.key==='ArrowUp'?-1:1)];if(n&&n.inputs[k.nama]){n.inputs[k.nama].inp.focus();n.inputs[k.nama].inp.select();}}});
            td.appendChild(inp);row.inputs[k.nama]={inp:inp,td:td};tr.appendChild(td);
          });
          row.totTd=el('td','nt-calc');row.pctTd=el('td','nt-calc');row.stTd=el('td','nt-status');
          tr.append(row.totTd,row.pctTd,row.stTd);tb.appendChild(tr);rows.push(row);paint(row);
        });
        t.appendChild(tb);wrap.appendChild(t);grid.appendChild(wrap);
        const m2=el('div','message');const actions=el('div','form-actions');
        const b=mkBtn('Simpan Nilai Sub-CPMK','primary-btn');
        const ex=mkBtn('Ekspor / Template Excel','secondary-btn');
        const imp=mkBtn('Impor Excel','secondary-btn');
        const file=el('input');file.type='file';file.accept='.xlsx,.xls,.csv';file.style.display='none';
        const esc=v=>String(v===undefined||v===null?'':v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
        const komKey=h=>{const s=String(h||'').toLowerCase().replace(/\(.*?\)/g,' ').replace(/^\s*\d+\s*[.)]\s*/,'').replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();
          if(/aktivitas|partisipatif/.test(s))return 'Aktivitas Partisipatif';if(/proyek|projek|project/.test(s))return 'Projek';if(/\bkuis\b/.test(s))return 'Kuis';if(/\btugas\b/.test(s))return 'Tugas';
          if(s==='ets'||/tengah semester/.test(s))return 'ETS';if(s==='eas'||/akhir semester/.test(s))return 'EAS';return null;};
        const nimKey=v=>String(v===undefined||v===null?'':v).trim().replace(/\.0+$/,'').replace(/\s+/g,'').toUpperCase();
        const editDist=(a,b)=>{const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;const d=[];for(let i=0;i<=m;i++){d[i]=[i];}for(let j=1;j<=n;j++)d[0][j]=j;
          for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];};
        function doImport(buf){
          const wb=XLSX.read(buf,{type:'array'});const ws=wb.Sheets[wb.SheetNames[0]];
          const aoa=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:''});
          const hi=aoa.findIndex(r=>r.some(c=>String(c).trim().toLowerCase()==='nim'));
          if(hi<0)throw new Error('baris judul dengan kolom "NIM" tidak ditemukan.');
          const head=aoa[hi],iNim=head.findIndex(c=>String(c).trim().toLowerCase()==='nim');
          const colOf={};head.forEach((h,ci)=>{const k=komKey(h);if(k&&colOf[k]===undefined)colOf[k]=ci;});
          if(!Object.keys(colOf).length)throw new Error('kolom komponen penilaian (Aktivitas Partisipatif, Hasil Proyek, Kuis, Tugas, ETS, EAS) tidak ditemukan.');
          const byNim={};rows.forEach(r=>{byNim[nimKey(r.s.nim)]=r;});
          let filled=0,skipped=0;const notFound=[],invalid=[],touched=new Set();
          for(let i=hi+1;i<aoa.length;i++){
            const line=aoa[i],key=nimKey(line[iNim]);if(!key)continue;
            const row=byNim[key];
            if(!row){
              let near=null,best=3;rows.forEach(r=>{const dd=editDist(key,nimKey(r.s.nim));if(dd<best){best=dd;near=r;}});
              notFound.push(String(line[iNim]).trim()+' [baris Excel '+(i+1)+(near?'; mungkin '+near.s.nim+' - '+near.s.nama:'')+']');
              continue;
            }
            Object.keys(colOf).forEach(k=>{
              const raw=line[colOf[k]];if(raw===''||raw===null||raw===undefined)return;
              const kk=enabled.find(x=>x.nama===k);if(!kk){skipped++;return;}
              const v=typeof raw==='number'?raw:parseNilai(raw);if(v===null)return;
              if(isNaN(v)||v<0||v>100){invalid.push(row.s.nim+' ('+(KL[k]||k)+')');return;}
              row.inputs[k].inp.value=fmtId(v);filled++;touched.add(row);
            });
          }
          touched.forEach(paint);
          const parts=[filled+' nilai diisi ke tabel pada '+touched.size+' mahasiswa. Periksa lalu klik "Simpan Nilai Sub-CPMK".'];
          if(notFound.length)parts.push(notFound.length+' NIM tidak ada di kelas ini: '+notFound.slice(0,5).join('; ')+(notFound.length>5?'; …':'')+'. Impor mencocokkan berdasarkan NIM, bukan urutan baris. Jika mahasiswa tersebut baru ditambahkan sebagai peserta, klik "Muat Ulang Data Kelas" lalu impor lagi.');
          if(invalid.length)parts.push(invalid.length+' nilai di luar 0–100 dilewati: '+invalid.slice(0,5).join(', ')+(invalid.length>5?', …':'')+'.');
          if(skipped)parts.push(skipped+' nilai pada kolom yang tidak berbobot di Sub-CPMK ini diabaikan.');
          m2.textContent=parts.join(' ');
        }
        imp.onclick=()=>file.click();
        file.onchange=()=>{const f=file.files[0];file.value='';if(!f)return;
          const rdr=new FileReader();rdr.onload=e=>{try{doImport(new Uint8Array(e.target.result));}catch(err){m2.textContent='Impor gagal: '+err.message;}};
          rdr.onerror=()=>{m2.textContent='Impor gagal: file tidak dapat dibaca.';};rdr.readAsArrayBuffer(f);};
        ex.onclick=()=>{
          const head=['No','NIM','Nama'].concat(kom.map(k=>(KL[k.nama]||k.nama)+(k.enabled?' (bobot '+fmtId(k.bobot)+'%)':' (tidak berbobot)')),['Total Capaian Sub-CPMK','Persentase Ketercapaian Sub-CPMK ('+fmtId(sub.bobot)+'%)','Keterangan']);
          const dt=[head];
          rows.forEach((r,i)=>dt.push([i+1,r.s.nim,r.s.nama].concat(kom.map(k=>{if(!k.enabled)return '';const v=parseNilai(r.inputs[k.nama].inp.value);return v===null||isNaN(v)?'':v;}),[r.res.total===null?'':r.res.total,r.res.pct===null?'':r.res.pct,r.res.ket])));
          exportXlsx('penilaian_'+c.kode+'_'+String(sub.kode).replace(/[^A-Za-z0-9_-]/g,'_')+'.xlsx',[{name:'Penilaian',rows:dt}]);
        };
        b.onclick=()=>{
          const out=[];let bad=0;
          rows.forEach(r=>{enabled.forEach(k=>{
            const o=r.inputs[k.nama],v=parseNilai(o.inp.value);
            if(v!==null&&(isNaN(v)||v<0||v>100)){bad++;return;}
            out.push({pesertaId:r.s.pesertaId,komponen:k.nama,nilai:v===null?'':v});
          });});
          if(bad){m2.textContent='Ada '+bad+' nilai tidak valid (harus angka 0–100). Perbaiki sel yang bertanda merah tua, lalu simpan kembali.';showToast('Ada nilai tidak valid.');return;}
          if(!out.length){m2.textContent='Tidak ada kolom penilaian untuk disimpan.';return;}
          b.disabled=true;m2.textContent='Menyimpan '+out.length+' sel nilai...';
          const reqPayload={mkId:c.mkId,semId:c.semId,kelasId:kS.value,subId:sb.id,rows:out};
          const isBusy=e=>/lock|sibuk|Proses lain/i.test(serverError(e));
          const trySave=n=>callServer('apiSaveSubScores',[sessionToken,reqPayload],res=>{
            b.disabled=false;dropApiMemo();
            data.vals[sb.id]=rows.map(row=>{const o={};let any=false;enabled.forEach(k=>{const v=parseNilai(row.inputs[k.nama].inp.value);if(v!==null&&!isNaN(v)){o[k.nama]=v;any=true;}});return any?o:null;});
            m2.textContent=res.message;showToast(res.message);
          },e=>{
            if(n<2&&isBusy(e)){m2.textContent='Server sedang sibuk, mencoba menyimpan ulang ('+(n+1)+'/2)...';setTimeout(()=>trySave(n+1),4000+Math.floor(Math.random()*3000));return;}
            b.disabled=false;
            m2.textContent=isBusy(e)?'Server sedang sibuk karena banyak pengguna menyimpan nilai. Nilai BELUM tersimpan, silakan klik Simpan lagi.':serverError(e);
            showToast('Nilai gagal disimpan.');
          });
          trySave(0);
        };
        /* ---- Cetak PDF per Sub-CPMK (jendela cetak: pilih "Simpan sebagai PDF") ---- */
        const pdfBtn=mkBtn('🖨 Simpan PDF / Cetak Sub-CPMK Ini','secondary-btn');
        const pdfAllBtn=mkBtn('🖨 Simpan PDF / Cetak Semua Sub-CPMK','secondary-btn');
        const hasVal=v=>v!==undefined&&v!==null&&v!==''&&isFinite(v);
        const calcRes=(vals,en)=>{let sum=0,wf=0;en.forEach(k=>{const v=vals&&vals[k.nama];if(hasVal(v)){sum+=Number(v)*k.bobot;wf+=k.bobot;}});
          const total=wf>0?sum/100:null,pct=wf>0?Math.round(sum/wf*100)/100:null;
          return {total:total,pct:pct,ket:pct===null?'Belum dinilai':(pct>=threshold?'LULUS':'PERLU PERBAIKAN')};};
        const liveVals=()=>rows.map(r=>{const o={};enabled.forEach(k=>{const v=parseNilai(r.inputs[k.nama].inp.value);if(v!==null&&!isNaN(v))o[k.nama]=v;});return o;});
        /* ---- Salinan tabel persis seperti di layar: gaya komputasi tiap elemen dibekukan menjadi kelas cetak, kolom input diganti teks ---- */
        const snap={cache:{},n:0};
        const SNAP_PROPS=['display','box-sizing','background-color','background-image','color','font-family','font-size','font-weight','font-style','line-height','letter-spacing','text-align','text-transform','vertical-align','white-space','overflow-wrap','padding-top','padding-right','padding-bottom','padding-left','border-top-width','border-top-style','border-top-color','border-right-width','border-right-style','border-right-color','border-bottom-width','border-bottom-style','border-bottom-color','border-left-width','border-left-style','border-left-color','border-collapse','border-spacing','table-layout'];
        const snapCls=css=>{if(!snap.cache[css])snap.cache[css]='ps'+(++snap.n);return snap.cache[css];};
        const snapCss=()=>Object.keys(snap.cache).map(k=>'.'+snap.cache[k]+'{'+k+'}').join('');
        function snapshotTable(src){
          const clone=src.cloneNode(true);
          const a=[src].concat(Array.from(src.querySelectorAll('*'))),b=[clone].concat(Array.from(clone.querySelectorAll('*')));
          a.forEach((node,i)=>{
            const tgt=b[i],cs=getComputedStyle(node);
            if(node.tagName==='COL'||node.tagName==='COLGROUP'){tgt.removeAttribute('class');return;}
            if(node.tagName==='INPUT'){
              const sp=document.createElement('span');sp.textContent=node.value;
              sp.className=snapCls(['color','font-family','font-size','font-weight','line-height'].map(p=>p+':'+cs.getPropertyValue(p)).join(';')+';display:block;text-align:center;min-height:'+cs.height);
              tgt.replaceWith(sp);return;
            }
            tgt.className=snapCls(SNAP_PROPS.map(p=>p+':'+cs.getPropertyValue(p)).join(';'));
            tgt.removeAttribute('title');
          });
          clone.style.width='100%';
          return clone.outerHTML;
        }
        /* Tabel Sub-CPMK lain: dibangun dengan struktur dan kelas yang sama dengan tabel layar di wadah tersembunyi, lalu disalin. */
        function snapshotStatic(sx,valsArr){
          const kmS=sx.komponen||[],enS=kmS.filter(k=>k.enabled);
          const t2=el('table','nilai-table');
          const cg2=el('colgroup');['38px','104px',null].concat(kmS.map(()=>'7.2%'),['6.6%','8.4%','11%']).forEach(w=>{const col=el('col');if(w)col.style.width=w;cg2.appendChild(col);});t2.appendChild(cg2);
          const hd=el('thead'),q1=el('tr'),q2=el('tr'),q3=el('tr');
          q1.append(th('No','nt-c',3),th('NIM','nt-c',3),th('Nama','nt-c nt-name',3),th('KOMPONEN PENILAIAN','nt-c',1,6),th('Total Capaian Sub-CPMK','nt-c',3),th('Persentase Ketercapaian Sub-CPMK','nt-c',2),th('Keterangan','nt-c',3));
          kmS.forEach((k,i)=>{const h=th(null,'nt-c nt-k',2);h.style.textAlign='center';h.appendChild(el('span',null,(i+1)+'. '+(KL[k.nama]||k.nama)));if(k.enabled)h.appendChild(el('small',null,'bobot '+fmtId(k.bobot)+'%'));q2.appendChild(h);});
          q3.appendChild(th(fmtId(sx.bobot)+'%','nt-c nt-sub'));
          hd.append(q1,q2,q3);t2.appendChild(hd);
          const tb2=el('tbody');
          data.students.forEach((st,ix)=>{
            const vv=valsArr[ix]||{},r=calcRes(vv,enS),tr=el('tr');
            tr.append(el('td','nt-id nt-no',String(ix+1)),el('td','nt-id',st.nim),el('td','nt-id nt-name',st.nama));
            kmS.forEach(k=>{
              const td=el('td','nt-score');
              if(!k.enabled){td.classList.add('nt-pink','nt-off');tr.appendChild(td);return;}
              const v=vv[k.nama],has=hasVal(v),low=has&&Number(v)<threshold;
              td.classList.toggle('nt-pink',!has||low);
              const inp=el('input');inp.type='text';inp.readOnly=true;inp.value=has?fmtId(v):'';if(low)inp.classList.add('nt-low');
              td.appendChild(inp);tr.appendChild(td);
            });
            const tot=el('td','nt-calc',fmtId(r.total)),pc=el('td','nt-calc'+(r.pct!==null&&r.pct<threshold?' nt-pink nt-low':''),fmtId(r.pct));
            const stc=el('td','nt-status '+(r.pct===null?'nt-none':(r.pct>=threshold?'nt-pass':'nt-fail')),r.ket);
            tr.append(tot,pc,stc);tb2.appendChild(tr);
          });
          t2.appendChild(tb2);
          const holder=el('div','nilai-wrap');holder.style.cssText='position:absolute;left:-99999px;top:0;width:'+Math.max(wrap.offsetWidth,900)+'px';
          holder.appendChild(t2);grid.appendChild(holder);
          try{return snapshotTable(t2);}finally{holder.remove();}
        }
        function subSection(sx,valsArr,last,tblHtml){
          const en=(sx.komponen||[]).filter(k=>k.enabled);if(!en.length)return '';
          const kelasNama=((c.kelas||[]).find(k=>String(k.id)===String(kS.value))||{}).nama||'';
          let nDinilai=0,nLulus=0,nPerbaikan=0,sumPct=0;
          data.students.forEach((st,ix)=>{const r=calcRes(valsArr[ix]||{},en);if(r.pct!==null){nDinilai++;sumPct+=r.pct;if(r.pct>=threshold)nLulus++;else nPerbaikan++;}});
          const info=[['Mata Kuliah',(c.kode?c.kode+' - ':'')+(c.nama||c.label)],['Kelas',kelasNama],['Semester / Tahun Akademik',(c.semester||'')+(c.tahunAkademik?' / '+c.tahunAkademik:'')],['Program Studi',c.prodi||''],['Sub-CPMK',sx.kode+(sx.deskripsi?' — '+sx.deskripsi:'')],['Bobot Sub-CPMK',fmtId(sx.bobot)+'%'],['Ambang kelulusan',fmtId(threshold)+'%']]
            .filter(x=>x[1]!=='').map(x=>'<tr><td>'+x[0]+'</td><td>: '+esc(x[1])+'</td></tr>').join('');
          const dsn=c.dosen||{nama:(currentUser&&currentUser.name)||'',nuptk:''};
          const tgl=new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
          const ringkas='Jumlah mahasiswa: '+data.students.length+' &nbsp;|&nbsp; Sudah dinilai: '+nDinilai+' &nbsp;|&nbsp; Lulus: '+nLulus+' &nbsp;|&nbsp; Perlu perbaikan: '+nPerbaikan+' &nbsp;|&nbsp; Rata-rata ketercapaian: '+(nDinilai?fmtId(sumPct/nDinilai)+'%':'-');
          return '<section class="pg'+(last?' last':'')+'"><img class="kop" src="'+KOP_SRC+'"><h2>DAFTAR NILAI SUB-CPMK</h2><table class="info">'+info+'</table>'
            +'<div class="tblwrap">'+tblHtml+'</div>'
            +'<p class="sum">'+ringkas+'</p><p class="sum small">Sel berlatar merah muda = di bawah ambang kelulusan. Persentase dihitung hanya dari komponen yang sudah terisi. Tanggal cetak: '+tgl+'.</p>'
            +'<div class="sig"><div>Dosen Pengampu,</div><div class="space"></div><b>'+esc(dsn.nama||'........................................')+'</b><div>NUPTK: '+esc(dsn.nuptk||'................................')+'</div></div></section>';
        }
        function openPrint(sections,title){
          const html=sections.join('');
          if(!html){showToast('Tidak ada Sub-CPMK berbobot untuk dicetak.');return;}
          const win=window.open('','_blank');if(!win){showToast('Izinkan pop-up untuk mencetak PDF.');return;}
          win.document.write('<!doctype html><html><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{font-family:Arial,sans-serif;color:#111;margin:0;font-size:10pt}.pg{page-break-after:always}.pg.last{page-break-after:auto}.kop{width:100%;display:block}h2{text-align:center;font-size:13pt;margin:8px 0 6px}.info{margin:6px 0;border-collapse:collapse}.info td{padding:1px 6px 1px 0;border:0}.info td:first-child{width:170px}table.d{width:100%;border-collapse:collapse;margin-top:8px}table.d th,table.d td{border:1px solid #333;padding:4px 5px;text-align:left}table.d th{text-align:center;background:#eee;font-size:9pt}table.d th small{font-weight:400}table.d td.c{text-align:center}td.low{background:#fde2e2}thead{display:table-header-group}tr{page-break-inside:avoid}.sum{margin:8px 0 2px;font-size:9.5pt}.sum.small{font-size:8.5pt;color:#444}.sig{width:260px;margin:18px 0 0 auto;text-align:center;page-break-inside:avoid}.sig .space{height:54px}@page{size:A4 landscape;margin:10mm 12mm}.tblwrap{margin-top:8px}.tblwrap table{page-break-inside:auto}</style><style>'+snapCss()+'</style></head><body>'+html+'<script>window.onload=function(){window.print();};<\/script></body></html>');
          win.document.close();
        }
        pdfBtn.onclick=()=>{let h;try{h=snapshotTable(t);}catch(err){showToast('Tabel tidak dapat disalin untuk dicetak: '+err.message);return;}openPrint([subSection(sb,liveVals(),true,h)],'Nilai '+(c.kode||'')+' '+sb.kode);};
        pdfAllBtn.onclick=()=>{
          const subsAll=(data.subs||[]).filter(x=>(x.komponen||[]).some(k=>k.enabled));
          let secs;try{secs=subsAll.map((x,i)=>subSection(x,x.id===sb.id?liveVals():(data.vals[x.id]||[]),i===subsAll.length-1,x.id===sb.id?snapshotTable(t):snapshotStatic(x,data.vals[x.id]||[])));}catch(err){showToast('Tabel tidak dapat disalin untuk dicetak: '+err.message);return;}
          openPrint(secs,'Nilai Seluruh Sub-CPMK '+(c.kode||''));
        };
        actions.append(b,imp,ex,pdfBtn,pdfAllBtn,file);grid.append(actions,m2);
        const gate=c.gate||{open:true};
        if(gate.open===false){
          b.disabled=true;imp.disabled=true;file.disabled=true;
          rows.forEach(rw=>enabled.forEach(k=>{const o=rw.inputs[k.nama];if(o&&o.inp)o.inp.disabled=true;}));
          const ln=el('div','info-note','🔒 Input nilai ditutup ('+gate.status+'). '+(gate.note||''));
          ln.style.cssText='margin:0 0 10px;background:#FDECEC;border:1px solid #F5C2C2;color:#8A1F1F';
          grid.insertBefore(ln,grid.firstChild);
        }else if(gate.note){
          const ln=el('div','info-note','⏱ '+gate.status+'. '+gate.note);ln.style.margin='0 0 10px';
          grid.insertBefore(ln,grid.firstChild);
        }
        if(fresh&&loadInfo)grid.appendChild(el('p','muted',loadInfo.took<60?'Dimuat dari cache browser.':'Waktu muat kelas '+fmtId(loadInfo.took/1000)+' detik (proses server '+fmtId(loadInfo.serverMs/1000)+' detik'+(loadInfo.cached?', dari cache server':'')+'). Berpindah Sub-CPMK tidak memanggil server lagi.'));
        else grid.appendChild(el('p','muted','Data kelas sudah termuat; berpindah Sub-CPMK berlangsung instan.'));
      }
      refreshBtn.onclick=()=>loadClass(true);
      sS.addEventListener('change',deps);
      kS.addEventListener('change',()=>loadClass());
      subS.addEventListener('change',()=>renderSub(false));
      deps();
    },e=>msg.textContent=serverError(e));
  }
  function renderNilaiAkhir(){
    const ui=moduleRoot('Nilai Akhir','Rekapitulasi nilai akhir berdasarkan total ketercapaian Sub-CPMK untuk setiap mata kuliah dan kelas. Hanya dapat dilihat oleh Dosen PJMK.');
    const msg=el('div','message');ui.panel.appendChild(msg);msg.textContent='Memuat daftar mata kuliah...';
    const form=el('div','form-grid');
    const courseW=field('Pilih Mata Kuliah','finalCourse','select');
    const classW=field('Pilih Kelas','finalClass','select');
    form.append(courseW,classW);ui.panel.appendChild(form);
    const courseSel=courseW.querySelector('select'),classSel=classW.querySelector('select');
    const refreshRow=el('div');refreshRow.style.cssText='margin-top:10px';
    const refreshBtn=mkBtn('Muat Ulang Nilai Akhir','secondary-btn');refreshBtn.onclick=()=>loadReport(true);refreshRow.appendChild(refreshBtn);ui.panel.appendChild(refreshRow);
    const report=el('div');ui.panel.appendChild(report);
    let scopes=[];
    function loadReport(force){
      const sc=scopes[Number(courseSel.value)];if(!sc||!classSel.value){report.textContent='Pilih mata kuliah dan kelas.';return;}
      report.textContent='Menghitung nilai akhir... (pertama kali dapat memakan beberapa detik)';
      const reportArgs=[sessionToken,{mkId:sc.mkId,semId:sc.semId,kelasId:classSel.value,view:'nilaiakhir'}];
      if(force===true)delete apiMemo['apiGetAssessmentReport|'+JSON.stringify(reportArgs)];
      callCached('apiGetAssessmentReport',reportArgs,60000,d=>{
        report.textContent='';
        if(!d.rows.length){report.textContent='Belum ada mahasiswa terdaftar pada kelas ini.';return;}
        const title=el('h4',null,sc.kode+' — '+sc.nama+' | '+sc.semester+' | Kelas '+classSel.options[classSel.selectedIndex].text);
        report.appendChild(title);
        const lockBox=el('div');lockBox.style.cssText='margin:0 0 12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap';report.appendChild(lockBox);
        const drawLock=()=>{
          lockBox.textContent='';const g=sc.gate||{open:true,status:'Terbuka',note:''};
          const st=el('span','status-badge',g.status);st.style.cssText='background:'+(g.status==='Terkunci'?'#FDECEC;color:#8A1F1F':(g.open?'#E3F6F1;color:#0B7A6B':'#FEF3C7;color:#92400E'))+';padding:4px 10px;border-radius:999px;font-weight:700;font-size:12px';
          lockBox.appendChild(st);
          if(g.note)lockBox.appendChild(el('span','muted',g.note));
          if(g.open){
            const kb=mkBtn('🔒 Kunci Nilai Mata Kuliah Ini','secondary-btn');
            kb.onclick=()=>{
              if(!confirm('Kunci nilai '+sc.kode+' - '+sc.nama+'?\n\nSetelah dikunci, tidak ada dosen yang dapat mengubah nilai. Hanya Ketua Prodi atau Admin yang dapat membuka kunci.'))return;
              kb.disabled=true;
              callServer('apiLockScores',[sessionToken,{mkId:sc.mkId,semId:sc.semId}],r=>{
                dropApiMemo();sc.gate={open:false,status:'Terkunci',note:'Nilai dikunci oleh Anda. Hubungi Ketua Prodi atau Admin untuk membuka kunci.'};
                showToast(r.message);drawLock();
              },e=>{kb.disabled=false;showToast(serverError(e));});
            };
            lockBox.appendChild(kb);
          }
        };
        drawLock();
        const tableWrap=el('div','table-wrap');
        const table=obeTable(['No','NIM','Nama','Nilai Akhir','Nilai Huruf'],d.rows.map((r,i)=>[i+1,r.nim,r.nama,r.total===null?'':Math.round(Number(r.total)),r.grade||'']));
        tableWrap.appendChild(table);report.appendChild(tableWrap);
        const sig=d.signatories||{};
        const signatures=el('div','obe-signatures');
        function signature(parent,role,name,nuptk){
          const box=el('div');box.appendChild(el('div',null,role));box.appendChild(el('div','sign-space'));
          box.appendChild(el('strong',null,name||'........................................'));
          box.appendChild(el('div',null,'NUPTK: '+(nuptk||'................................')));
          parent.appendChild(box);
        }
        signature(signatures,'Dosen PJMK',sig.pjmk&&sig.pjmk.nama,sig.pjmk&&sig.pjmk.nuptk);
        signature(signatures,'Dosen Anggota',sig.anggota&&sig.anggota.nama,sig.anggota&&sig.anggota.nuptk);
        const kp=el('div','kaprodi');signature(kp,'Mengetahui, Ketua Program Studi',sig.kaprodi&&sig.kaprodi.nama,sig.kaprodi&&sig.kaprodi.nuptk);signatures.appendChild(kp);
        report.appendChild(signatures);
        const actions=el('div','form-actions');
        const pdf=mkBtn('Cetak DPNA / Unduh PDF','primary-btn');pdf.onclick=()=>{
          const esc=v=>String(v===undefined||v===null?'':v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
          const mt=d.meta||{};
          const kpS=(sig.kaprodi&&sig.kaprodi.nama)?sig.kaprodi:(mt.kaprodi||{});
          const kelasNama=mt.kelas||classSel.options[classSel.selectedIndex].text;
          const bodyRows=d.rows.map((r,i)=>'<tr><td class="c">'+(i+1)+'</td><td>'+esc(r.nim)+'</td><td>'+esc(r.nama)+'</td><td class="c">'+(r.total===null?'':Math.round(Number(r.total)))+'</td><td class="c">'+esc(r.grade||'')+'</td></tr>').join('');
          const sigHtml=(role,x)=>'<div class="sig"><div>'+esc(role)+'</div><div class="space"></div><b>'+esc(x&&x.nama||'........................................')+'</b><div>NUPTK: '+esc(x&&x.nuptk||'................................')+'</div></div>';
          const info=[['Nama Mata Kuliah',mt.mataKuliah||sc.nama],['Kelas',kelasNama],['Semester',mt.semester||sc.semester],['Tahun Akademik',mt.tahunAjaran||''],['Program Studi',mt.prodi||'']].map(x=>'<tr><td>'+x[0]+'</td><td>: '+esc(x[1])+'</td></tr>').join('');
          const win=window.open('','_blank');if(!win){showToast('Izinkan pop-up untuk mengunduh PDF.');return;}
          win.document.write('<!doctype html><html><head><meta charset="utf-8"><title>DPNA '+esc(mt.mataKuliah||sc.nama)+'</title><style>*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{font-family:Arial,sans-serif;color:#111;margin:0;font-size:11pt}.kop{width:100%;display:block}h2,h3{text-align:center;margin:4px}h2{font-size:14pt;margin-top:10px}h3{font-size:11.5pt;font-weight:600}.info{margin:12px 0 4px;border-collapse:collapse}.info td{padding:1px 6px 1px 0;border:0}.info td:first-child{width:150px}table.d{width:100%;border-collapse:collapse;margin-top:12px}table.d th,table.d td{border:1px solid #333;padding:6px;text-align:left}table.d th{text-align:center;background:#eee}table.d td.c{text-align:center}thead{display:table-header-group}tr{page-break-inside:avoid}.signs{display:grid;grid-template-columns:1fr 1fr;gap:25px;margin-top:34px;text-align:center;page-break-inside:avoid}.sig .space{height:62px}.kaprodi{grid-column:1/-1;margin-top:18px}@page{size:A4 portrait;margin:12mm 15mm}</style></head><body><img class="kop" src="'+KOP_SRC+'"><h2>DAFTAR PESERTA DAN NILAI AKHIR (DPNA)</h2><table class="info">'+info+'</table><table class="d"><thead><tr><th>No</th><th>NIM</th><th>Nama</th><th>Nilai Akhir</th><th>Nilai Huruf</th></tr></thead><tbody>'+bodyRows+'</tbody></table><div class="signs">'+sigHtml('Dosen PJMK',sig.pjmk)+sigHtml('Dosen Anggota',sig.anggota)+'<div class="kaprodi">'+sigHtml('Mengetahui, Ketua Program Studi',kpS)+'</div></div><script>window.onload=function(){window.print();};<\/script></body></html>');
          win.document.close();
        };
        actions.appendChild(pdf);report.appendChild(actions);
        if(!sig.pjmk||!sig.pjmk.nama||!sig.kaprodi||!sig.kaprodi.nama)report.appendChild(el('p','muted','Catatan: nama/NUPTK penandatangan yang belum terhubung ke akun atau penugasan akan ditampilkan sebagai garis kosong.'));
      },e=>report.textContent=serverError(e));
    }
    getDosenOverviewCached(list=>{
      msg.textContent='';
      scopes=(list||[]).filter(x=>x.peran==='PJMK');
      if(!scopes.length){msg.textContent=(list||[]).length?'Nilai akhir hanya dapat dilihat oleh Dosen PJMK mata kuliah. Anda bertugas sebagai anggota tim pada mata kuliah yang diampu.':'Belum ada penugasan dosen aktif.';return;}
      scopes.forEach((x,i)=>courseSel.add(new Option(x.kode+' - '+x.nama+' | '+x.semester,i)));
      function fillClasses(){
        const sc=scopes[Number(courseSel.value)];classSel.textContent='';
        (sc.kelasList||[]).forEach(k=>classSel.add(new Option(k.nama,k.id)));
        if(!classSel.options.length)classSel.add(new Option('Tidak ada kelas',''));
        loadReport();
      }
      courseSel.addEventListener('change',fillClasses);classSel.addEventListener('change',()=>loadReport());fillClasses();
    },e=>msg.textContent=serverError(e));
  }

  function analysisTable(rows,th){
    return obeTable(['Kode','Deskripsi','Mhs bernilai','Rata-rata','% mhs ≥ ambang','Target %','Status'],rows.map(r=>[r.kode,r.deskripsi,r.n,r.avg,r.pct===null?null:r.pct+'%',r.target+'%',r.status]));
  }
  function renderAnalisisCpmk(){
    const ui=moduleRoot('Analisis CPMK','Ketercapaian CPMK dan Sub-CPMK berdasarkan nilai aktual: persentase mahasiswa yang mencapai nilai ambang dibandingkan target yang ditetapkan PJMK.');
    scopePicker(ui,(scope,body)=>{
      callServer('apiGetCourseAnalysis',[sessionToken,{mkId:scope.mkId,semId:scope.semId}],d=>{
        body.textContent='';
        body.appendChild(el('p','muted',d.terukur+' dari '+d.mahasiswa+' mahasiswa sudah memiliki nilai. Nilai ambang '+d.threshold+'; target CPMK '+d.standar.targetCpmk+'%, target Sub-CPMK '+d.standar.targetSub+'%.'));
        if(!d.cpmk.length&&!d.sub.length){body.appendChild(el('p',null,'CPMK dan Sub-CPMK belum disusun.'));return;}
        const box=el('div');box.style.height='300px';const cv=el('canvas');box.appendChild(cv);body.appendChild(box);
        const all=d.cpmk.concat(d.sub);
        if(typeof Chart!=='undefined'){if(obeBarChart)obeBarChart.destroy();
          obeBarChart=new Chart(cv,{type:'bar',data:{labels:all.map(x=>x.kode),datasets:[{label:'% mahasiswa mencapai ambang',data:all.map(x=>x.pct),backgroundColor:'rgba(55,116,180,0.7)'},{label:'Rata-rata nilai',data:all.map(x=>x.avg),backgroundColor:'rgba(15,157,138,0.6)'}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{min:0,max:100}}}});}
        body.appendChild(el('h4',null,'CPMK'));const w1=el('div','table-wrap');w1.appendChild(analysisTable(d.cpmk));body.appendChild(w1);
        body.appendChild(el('h4',null,'Sub-CPMK'));const w2=el('div','table-wrap');w2.appendChild(analysisTable(d.sub));body.appendChild(w2);
      },e=>body.textContent=serverError(e));
    });
  }
  function renderAnalisisCplMk(){
    const ui=moduleRoot('Analisis CPL Mata Kuliah','Capaian CPL yang dibebankan pada mata kuliah ini (spider chart, skala 0–100) berdasarkan nilai aktual mahasiswa yang sudah dinilai.');
    scopePicker(ui,(scope,body)=>{
      callServer('apiGetCourseAnalysis',[sessionToken,{mkId:scope.mkId,semId:scope.semId}],d=>{
        body.textContent='';
        body.appendChild(el('p','muted',d.terukur+' dari '+d.mahasiswa+' mahasiswa sudah memiliki nilai. Nilai ambang '+d.threshold+'; target CPL '+d.standar.targetCpl+'%.'));
        const box=el('div');box.style.height='380px';const cv=el('canvas');box.appendChild(cv);body.appendChild(box);
        drawObeSpider(cv,d.cpl.map(x=>x.avg),'CPL');
        const rows=d.cpl.filter(x=>x.n>0||d.pemetaanCpl.indexOf(x.kode)>=0);
        body.appendChild(el('h4',null,'Capaian CPL'));const w=el('div','table-wrap');w.appendChild(analysisTable(rows));body.appendChild(w);
        const order=['A','A-','B+','B','B-','C+','C','C-','D','E'];
        body.appendChild(el('h4',null,'Sebaran nilai huruf (total mata kuliah)'));const w3=el('div','table-wrap');w3.appendChild(obeTable(order,[order.map(h=>d.huruf[h]||0)]));body.appendChild(w3);
      },e=>body.textContent=serverError(e));
    });
  }
  function renderLaporanPenilaian(){
    const ui=moduleRoot('Laporan Penilaian','Nilai Sub-CPMK, CPMK, total, dan nilai huruf seluruh mahasiswa pada kelas Anda. Anda juga dapat mengirim umpan balik kepada mahasiswa.');
    scopePicker(ui,(scope,body)=>{
      callServer('apiGetAssessmentReport',[sessionToken,{mkId:scope.mkId,semId:scope.semId}],d=>{
        body.textContent='';
        if(!d.rows.length){body.textContent='Belum ada mahasiswa terdaftar.';return;}
        const kelasList=Array.from(new Set(d.rows.map(r=>r.kelas)));
        const bar=el('div');bar.style.cssText='display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap';
        const ks=el('select');ks.add(new Option('Semua kelas',''));kelasList.forEach(k=>ks.add(new Option('Kelas '+k,k)));
        const ex=mkBtn('Unduh Excel','secondary-btn');bar.append(ks,ex);body.appendChild(bar);
        const wrap=el('div','table-wrap');body.appendChild(wrap);
        const showFinal=d.pjmk!==false;
        const heads=['NIM','Nama','Kelas'].concat(d.subs.map(s=>s.kode),showFinal?['Total','Huruf','Status','Umpan balik']:['Umpan balik']);
        const rowsOf=()=>d.rows.filter(r=>!ks.value||r.kelas===ks.value);
        const cells=r=>[r.nim,r.nama,r.kelas].concat(d.subs.map(s=>r.sub[s.id]),showFinal?[r.total,r.grade,r.total===null?'Belum bernilai':(r.total>=d.threshold?'Lulus':'Belum lulus')]:[]);
        function draw(){
          wrap.textContent='';const list=rowsOf();
          const t=obeTable(heads,list.map(r=>cells(r).concat(['']))
            ,{scoreFrom:3,scoreCount:d.subs.length+(showFinal?d.cpmk.length+1:0),threshold:d.threshold});wrap.appendChild(t);
          t.querySelectorAll('tbody tr').forEach((tr,i)=>{const r=list[i];d.subs.forEach((s,j)=>{const cell=tr.children[3+j];const v=r.sub[s.id];if(v!==null&&v!==undefined&&Number(v)<Number(d.threshold))cell.classList.add('score-low');});const td=tr.lastChild;td.textContent='';const b=mkBtn('Kirim'+(r.umpanBalik?' ('+r.umpanBalik+')':''),'table-save');
            b.onclick=()=>{const p=prompt('Umpan balik untuk '+r.nama+':');if(p===null)return;callServer('apiSaveFeedback',[sessionToken,{mkId:scope.mkId,semId:scope.semId,pesertaId:r.pid,pesan:p}],x=>{showToast(x.message);r.umpanBalik++;draw();},e=>showToast(serverError(e)));};
            td.appendChild(b);});
        }
        ks.addEventListener('change',draw);draw();
        ex.onclick=()=>exportXlsx('laporan_penilaian_'+scope.kode+'.xlsx',[{name:'Penilaian',rows:[heads.slice(0,-1)].concat(rowsOf().map(cells))}]);
        body.appendChild(el('p','muted','Nilai merah = di bawah nilai ambang ('+d.threshold+'). Mahasiswa tanpa nilai ditampilkan kosong dan tidak dihitung nol.'+(showFinal?'':' Nilai total dan huruf hanya ditampilkan untuk Dosen PJMK.')));
      },e=>body.textContent=serverError(e));
    });
  }

  /* ---------- MAHASISWA ---------- */
  function studentModule(title,desc,render){
    const ui=moduleRoot(title,desc);const wrap=el('div');ui.panel.appendChild(wrap);wrap.textContent='Memuat data...';
    const load=()=>{
      delete apiMemo['apiGetStudentPortal|'+JSON.stringify([sessionToken])];
      callCached('apiGetStudentPortal',[sessionToken],60000,d=>{
        wrap.textContent='';if(!d.courses.length){wrap.textContent='Anda belum terdaftar pada kelas mana pun. Hubungi Admin Prodi.';return;}
        const unread=(d.courses||[]).reduce((n,c)=>n+(c.umpanBalik||[]).filter(f=>!f.dibaca).length,0);
        if(unread){const notice=el('div','info-note','✉ Anda memiliki '+unread+' pesan umpan balik dari dosen yang belum dibaca. Buka menu Umpan Balik Dosen untuk membacanya.');wrap.appendChild(notice);}
        render(d,wrap);
      },e=>wrap.textContent=serverError(e));
    };
    if(title==='Umpan Balik Dosen'){
      callServer('apiMarkStudentFeedbackRead',[sessionToken],()=>{markNotifsByKind('Umpan Balik');load();},e=>wrap.textContent=serverError(e));
    } else load();
  }
  function courseHead(c){return c.kode+' - '+c.nama+' ('+c.semester+(c.kelas?', Kelas '+c.kelas:'')+')';}
  function mhsRpsEl(c){
    const ok=c&&/^https:\/\/(drive|docs)\.google\.com\/\S+$/i.test(String(c.rps||''));
    if(!ok)return el('span','muted','Belum tersedia');
    const a=document.createElement('a');a.href=String(c.rps);a.target='_blank';a.rel='noopener noreferrer';a.textContent='Buka RPS';a.style.fontWeight='600';return a;
  }
  function renderMhsCourses(){
    studentModule('Mata Kuliah Diikuti','Mata kuliah yang Anda ikuti beserta nilai akhir sementara berdasarkan penilaian yang sudah diinput dosen.',(d,w)=>{
      const tw=el('div','table-wrap');const tb=obeTable(['Kode','Mata Kuliah','SKS','Semester','Kelas','Dosen PJMK','RPS','Total','Huruf','Status'],d.courses.map(c=>[c.kode,c.nama,c.sks,c.semester,c.kelas,c.pjmk||'—','',c.total,c.huruf,statusOf(c.total,d.threshold)]));tw.appendChild(tb);w.appendChild(tw);
      tb.querySelectorAll('tbody tr').forEach((tr,i)=>{const td=tr.children[6];if(td&&d.courses[i]){td.textContent='';td.appendChild(mhsRpsEl(d.courses[i]));}});
      w.appendChild(el('p','muted','Nilai ambang kelulusan: '+d.threshold+'. Total dihitung dari Sub-CPMK yang sudah dinilai.'));
    });
  }
  function renderMhsInfo(){
    studentModule('Informasi CPL, CPMK, dan Sub-CPMK','Capaian pembelajaran yang dibebankan pada setiap mata kuliah yang Anda ikuti.',(d,w)=>{
      d.courses.forEach(c=>{
        w.appendChild(el('h4',null,courseHead(c)));
        const rp=el('p','muted','RPS: ');rp.appendChild(mhsRpsEl(c));w.appendChild(rp);
        const a=el('div','table-wrap');a.appendChild(c.cplDibebankan.length?obeTable(['CPL','Deskripsi','Bobot pada MK'],c.cplDibebankan.map(x=>[x.kode,x.deskripsi,x.bobot+'%'])):el('p','muted','Belum ada CPL yang disetujui untuk mata kuliah ini.'));w.appendChild(a);
        const rows=[];c.cpmk.forEach(k=>{rows.push([k.kode,k.deskripsi,k.bobot+'%']);k.subs.forEach(s=>rows.push(['   ↳ '+s.kode,s.deskripsi,s.bobot+'%']));});
        const b=el('div','table-wrap');b.appendChild(rows.length?obeTable(['CPMK / Sub-CPMK','Deskripsi','Bobot'],rows):el('p','muted','CPMK belum disusun dosen.'));w.appendChild(b);
      });
    });
  }
  function renderMhsKomponen(){
    studentModule('Komponen Penilaian','Bentuk penilaian, bobot, dan instrumen yang digunakan pada setiap mata kuliah.',(d,w)=>{
      d.courses.forEach(c=>{
        w.appendChild(el('h4',null,courseHead(c)));const t=el('div','table-wrap');
        t.appendChild(c.komponen.length?obeTable(['Bentuk penilaian','Bobot','Instrumen (Sub-CPMK yang diukur)'],c.komponen.map(k=>[k.nama,k.bobot+'%',k.instrumen.map(i=>i.nama+(i.tanggal?' ['+i.tanggal+']':'')+' → '+i.subs.join(', ')).join('; ')||'—'])):el('p','muted','Dosen belum menetapkan komponen penilaian.'));w.appendChild(t);
      });
    });
  }
  function courseFilter(d,w,draw){
    const f=el('div','form-grid');const fw=field('Filter Mata Kuliah','mhsCourseFilter','select');f.appendChild(fw);w.appendChild(f);
    const sel=fw.querySelector('select');sel.add(new Option('Semua Mata Kuliah',''));d.courses.forEach((c,i)=>sel.add(new Option(courseHead(c),String(i))));
    const body=el('div');w.appendChild(body);
    const go=()=>{body.textContent='';draw(sel.value===''?d.courses:[d.courses[Number(sel.value)]],body);};
    sel.addEventListener('change',go);go();
  }
  function renderMhsSub(){
    studentModule('Capaian Sub-CPMK','Nilai aktual Anda pada setiap Sub-CPMK. Nilai huruf ditampilkan pada baris total mata kuliah (ambang kelulusan sesuai standar prodi).',(d,w)=>courseFilter(d,w,(list,body)=>{
      list.forEach(c=>{
        body.appendChild(el('h4',null,courseHead(c)));const rows=[];
        c.cpmk.forEach(k=>k.subs.forEach(s=>rows.push([s.kode,s.deskripsi,s.bobot+'%',s.nilai,'',statusOf(s.nilai,d.threshold)])));
        rows.push(['TOTAL','Σ nilai Sub-CPMK × bobot (Sub-CPMK yang sudah dinilai)','',c.total,c.huruf,statusOf(c.total,d.threshold)]);
        const t=el('div','table-wrap');t.appendChild(obeTable(['Sub-CPMK','Deskripsi','Bobot','Nilai','Huruf','Status'],rows,{statusCol:5,blankEmpty:true,boldLast:true}));body.appendChild(t);
      });
    }));
  }
  function renderMhsCpmk(){
    studentModule('Capaian CPMK','Nilai aktual Anda pada setiap CPMK, dihitung dari Sub-CPMK di bawahnya. Nilai huruf ditampilkan pada baris total mata kuliah.',(d,w)=>courseFilter(d,w,(list,body)=>{
      list.forEach(c=>{
        body.appendChild(el('h4',null,courseHead(c)));const t=el('div','table-wrap');
        const rows=c.cpmk.map(k=>[k.kode,k.deskripsi,k.bobot+'%',k.nilai,'',statusOf(k.nilai,d.threshold)]);
        rows.push(['TOTAL','Nilai akhir mata kuliah','',c.total,c.huruf,statusOf(c.total,d.threshold)]);
        t.appendChild(obeTable(['CPMK','Deskripsi','Bobot','Nilai','Huruf','Status'],rows,{statusCol:5,blankEmpty:true,boldLast:true}));body.appendChild(t);
      });
    }));
  }
  function renderMhsCpl(){
    studentModule('Capaian CPL Individu','Spider chart CPL1–CPL9 Anda (rata-rata dari mata kuliah yang sudah dinilai, skala 0–100).',(d,w)=>{
      const avg=[];for(let i=0;i<9;i++){const v=d.courses.map(c=>c.cpl[i]).filter(x=>x!==null&&x!==undefined);avg.push(v.length?v.reduce((a,b)=>a+b,0)/v.length:null);}
      const box=el('div');box.style.height='380px';const cv=el('canvas');box.appendChild(cv);w.appendChild(box);drawObeSpider(cv,avg,'Capaian CPL Anda');
      w.appendChild(el('h4',null,'Rata-rata CPL Anda'));
      const a=el('div','table-wrap');a.appendChild(obeTable(['CPL','Deskripsi','Nilai','Status'],avg.map((v,i)=>['CPL'+(i+1),d.cplMeta[i+1]||'',v,statusOf(v,d.threshold)]).filter((r,i)=>avg[i]!==null),{statusCol:3}));w.appendChild(a);
      w.appendChild(el('h4',null,'Per mata kuliah'));
      const b=el('div','table-wrap');b.appendChild(obeTable(['Mata Kuliah','Huruf'].concat(obeCplLabels()),d.courses.map(c=>[c.kode+' - '+c.nama,c.huruf].concat(c.cpl)),{scoreFrom:2,threshold:d.threshold}));w.appendChild(b);
    });
  }
  /* KHS: bobot mutu per nilai huruf. D bernilai 1 dan tidak lulus. Lulus = A sampai C (termasuk C-); hapus 'C-' dari KHS_LULUS jika C- dianggap tidak lulus. */
  const KHS_MUTU={'A':4,'A-':3.75,'B+':3.5,'B':3,'B-':2.75,'C+':2.5,'C':2,'C-':1.5,'D':1,'E':0};
  const KHS_LULUS={'A':1,'A-':1,'B+':1,'B':1,'B-':1,'C+':1,'C':1,'C-':1};
  function fmt2(v){return v===null||v===undefined||!isFinite(v)?'—':(Math.round(v*100)/100).toFixed(2).replace('.',',');}
  function fmtSks(v){return String(Math.round(Number(v||0)*100)/100).replace('.',',');}
  function renderMhsKhs(){
    studentModule('Hasil Penilaian','Nilai akhir seluruh mata kuliah yang Anda program. Mutu = bobot nilai huruf × SKS. IP = jumlah mutu ÷ jumlah SKS yang diprogram.',(d,w)=>{
      const sems=[];d.courses.forEach(c=>{if(sems.indexOf(c.semester)<0)sems.push(c.semester);});
      const f=el('div','form-grid');const fw=field('Semester','khsSem','select');f.appendChild(fw);w.appendChild(f);
      const sel=fw.querySelector('select');sel.add(new Option('Semua Semester',''));sems.forEach(s=>sel.add(new Option(s,s)));
      const body=el('div');w.appendChild(body);
      const draw=()=>{
        body.textContent='';
        const list=d.courses.filter(c=>sel.value===''||c.semester===sel.value).slice().sort((a,b)=>String(a.semester).localeCompare(String(b.semester))||String(a.kode).localeCompare(String(b.kode)));
        let sksAll=0,sksLulus=0,mutuSum=0;
        const rows=list.map((c,i)=>{
          const sks=Number(c.sks)||0,h=c.huruf||'',has=Object.prototype.hasOwnProperty.call(KHS_MUTU,h);
          const mutu=has?KHS_MUTU[h]*sks:null;
          sksAll+=sks;if(has)mutuSum+=mutu;if(KHS_LULUS[h])sksLulus+=sks;
          return [i+1,c.kode,c.nama,has?h:'—',fmtSks(sks),has?fmt2(mutu):'—'];
        });
        const ip=sksAll>0?mutuSum/sksAll:null;
        const t=el('table','accounts-table'),th=el('thead'),hr=el('tr');
        ['No','Kode MK','Nama MK','Nilai Mutu (Huruf)','SKS','Nilai Mutu X SKS'].forEach(h=>hr.appendChild(el('th',null,h)));th.appendChild(hr);t.appendChild(th);
        const tb=el('tbody');
        rows.forEach(r=>{const tr=el('tr');r.forEach((v,i)=>{const td=el('td',null,String(v));if(i===0||i>=3)td.style.textAlign='center';tr.appendChild(td);});tb.appendChild(tr);});
        const sum=(label,sks,mutu)=>{const tr=el('tr','khs-sum');const l=el('td',null,label);l.colSpan=4;l.style.textAlign='right';const a=el('td',null,sks),b=el('td',null,mutu);a.style.textAlign=b.style.textAlign='center';tr.append(l,a,b);tb.appendChild(tr);};
        sum('Jumlah SKS yang Diprogram',fmtSks(sksAll),fmt2(mutuSum));
        sum('Jumlah SKS Lulus (nilai A sampai C)',fmtSks(sksLulus),'');
        sum('IP = Jumlah Mutu ÷ Jumlah SKS yang Diprogram','',fmt2(ip));
        t.appendChild(tb);const wrap=el('div','table-wrap');wrap.appendChild(t);body.appendChild(wrap);
        body.appendChild(el('p','muted','Bobot mutu: A=4,00; A-=3,75; B+=3,50; B=3,00; B-=2,75; C+=2,50; C=2,00; C-=1,50; D=1,00; E=0,00. Mata kuliah yang belum bernilai tidak dihitung pada mutu.'));
      };
      sel.addEventListener('change',draw);draw();
    });
  }
  /* ---------- KUNCI & RIWAYAT NILAI (Ketua Prodi / Admin) ---------- */
  /* ---------- ARSIP SEMESTER (Admin) ---------- */
  function renderArsipSemester(){
    const ui=moduleRoot('Arsip Semester','Arsipkan nilai mentah semester yang sudah selesai agar aplikasi tetap cepat. Capaian CPL, IP, dan progres input nilai semester itu tetap dapat dilihat UPM dan Kaprodi dari snapshot.');
    const warn=el('div','info-note');
    warn.textContent='Sebelum mengarsipkan: (1) pastikan semua mata kuliah pada semester itu sudah DIKUNCI, (2) buat salinan Spreadsheet database. Periode yang sedang aktif tidak dapat diarsipkan. Proses dapat memakan waktu beberapa menit; jangan menutup halaman saat berjalan.';
    const msg=el('div','message');const holder=el('div');
    ui.panel.append(warn,msg,holder);

    function askTyped(title,text,word,okText,onOk){
      const old=document.getElementById('arsipModal');if(old)old.remove();
      const ov=el('div');ov.id='arsipModal';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
      ov.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
      const card=el('div');card.style.cssText='background:#fff;color:#1e293b;border-radius:16px;max-width:540px;width:100%;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.3);display:grid;gap:12px;max-height:90vh;overflow:auto';
      const h4=el('h4',null,title);h4.style.margin='0';
      const p=el('p',null,text);p.style.cssText='margin:0;white-space:pre-line';
      const lab=el('label',null,'Ketik '+word+' untuk melanjutkan:');
      const inp=document.createElement('input');inp.type='text';inp.autocomplete='off';
      const m=el('div','message'),row=el('div','form-actions'),ok=mkBtn(okText,'primary-btn'),cancel=mkBtn('Batal','secondary-btn');
      ok.disabled=true;row.append(ok,cancel);
      card.append(h4,p,lab,inp,m,row);ov.appendChild(card);document.body.appendChild(ov);
      const onKey=e=>{if(e.key==='Escape'&&!cancel.disabled)close();};
      function close(){ov.remove();document.removeEventListener('keydown',onKey);}
      document.addEventListener('keydown',onKey);cancel.onclick=close;
      const okState=()=>inp.value.trim().toUpperCase()===word;
      inp.oninput=()=>{ok.disabled=!okState();};
      ok.onclick=()=>{ok.disabled=true;cancel.disabled=true;inp.disabled=true;m.textContent='Memproses... jangan menutup halaman ini.';
        onOk(close,err=>{cancel.disabled=false;inp.disabled=false;ok.disabled=!okState();m.textContent=err;});};
      setTimeout(()=>inp.focus(),50);
    }
    function simText(r){
      let t=r.periode+' ('+(r.semester||[]).join(', ')+'):\n- '+r.nilai+' baris nilai dan '+r.riwayat+' baris riwayat akan dipindah ke sheet arsip.\n- '+r.record+' record capaian disimpan sebagai snapshot.';
      if(r.jumlahBelumDikunci>0)t+='\n- PERINGATAN: '+r.jumlahBelumDikunci+' dari '+r.totalMataKuliah+' mata kuliah belum dikunci ('+(r.belumDikunci||[]).slice(0,8).map(x=>x.kode).join(', ')+(r.jumlahBelumDikunci>8?', ...':'')+').';
      else if(r.totalMataKuliah)t+='\n- Semua '+r.totalMataKuliah+' mata kuliah sudah dikunci.';
      if(r.peringatan)t+='\n- '+r.peringatan;
      return t;
    }
    function doSim(p){
      msg.style.whiteSpace='pre-line';msg.textContent='Menghitung simulasi '+p.jenis+' '+p.namaTahun+'...';
      callServer('apiArsipSemesterSimulasi',[sessionToken,{ta:p.ta,jenis:p.jenis}],r=>{msg.textContent='SIMULASI (tidak ada data yang diubah)\n'+simText(r);},e=>{msg.textContent=serverError(e);});
    }
    function doArchive(p){
      msg.style.whiteSpace='pre-line';msg.textContent='Memeriksa '+p.jenis+' '+p.namaTahun+'...';
      callServer('apiArsipSemesterSimulasi',[sessionToken,{ta:p.ta,jenis:p.jenis}],r=>{
        msg.textContent='';
        askTyped('Arsipkan '+p.jenis+' '+p.namaTahun+'?',simText(r)+'\n\nPastikan salinan Spreadsheet database sudah dibuat. Nilai mentah akan dipindahkan; aplikasi tetap menampilkan capaian dari snapshot. Proses dapat memakan beberapa menit.','ARSIPKAN','Arsipkan',(close,fail)=>{
          callServer('apiArsipSemesterJalankan',[sessionToken,{ta:p.ta,jenis:p.jenis,konfirmasi:'ARSIPKAN'}],res=>{
            close();dropApiMemo();msg.style.whiteSpace='pre-line';
            msg.textContent='Selesai: '+res.periode+'. '+res.nilaiDipindah+' baris nilai dan '+res.riwayatDipindah+' baris riwayat dipindah; '+res.record+' record capaian disimpan sebagai snapshot.';
            load();
          },e=>fail(serverError(e)));
        });
      },e=>{msg.textContent=serverError(e);});
    }
    function doRestore(p){
      askTyped('Kembalikan arsip '+p.jenis+' '+p.namaTahun+'?','Nilai dan riwayat periode ini dikembalikan ke sheet utama, lalu snapshot capaian periode ini dihapus. Buat salinan Spreadsheet dahulu.','KEMBALIKAN','Kembalikan',(close,fail)=>{
        callServer('apiArsipSemesterKembalikan',[sessionToken,{ta:p.ta,jenis:p.jenis,konfirmasi:'KEMBALIKAN'}],res=>{
          close();dropApiMemo();
          msg.textContent='Selesai: '+res.periode+'. '+res.nilaiDikembalikan+' baris nilai dan '+res.riwayatDikembalikan+' baris riwayat dikembalikan.';
          load();
        },e=>fail(serverError(e)));
      });
    }
    function arsipLabel(p){return p.status==='Arsip'?'Terarsip':p.status==='Proses'?'Proses (belum selesai)':p.status==='Dikembalikan'?'Dikembalikan':'Belum diarsipkan';}
    function draw(list){
      holder.textContent='';
      if(!list.length){holder.textContent='Belum ada tahun akademik dan semester.';return;}
      const wrap=el('div','table-wrap'),t=el('table','accounts-table'),th=el('thead'),hr=el('tr');
      ['No','Tahun Akademik','Jenis','Semester','Status periode','Status arsip','Diarsipkan pada','Nilai / Riwayat','Aksi'].forEach(x=>hr.appendChild(el('th',null,x)));
      th.appendChild(hr);t.appendChild(th);
      const tb=el('tbody');
      list.forEach((p,i)=>{
        const tr=el('tr'),archived=p.status==='Arsip'||p.status==='Proses';
        [i+1,p.namaTahun,p.jenis,p.semester,p.aktif?'Aktif':'Nonaktif',arsipLabel(p),p.diarsipPada||'-',archived?p.jumlahNilai+' / '+p.jumlahRiwayat:'-'].forEach(v=>tr.appendChild(el('td',null,String(v))));
        const td=el('td');td.style.whiteSpace='nowrap';
        if(archived){const b=mkBtn('Kembalikan','secondary-btn');b.onclick=()=>doRestore(p);td.appendChild(b);}
        else if(p.aktif){td.textContent='Periode aktif tidak dapat diarsipkan';}
        else{const b1=mkBtn('Simulasi','secondary-btn'),b2=mkBtn('Arsipkan','primary-btn');b1.onclick=()=>doSim(p);b2.onclick=()=>doArchive(p);td.append(b1,b2);}
        tr.appendChild(td);tb.appendChild(tr);
      });
      t.appendChild(tb);wrap.appendChild(t);holder.appendChild(wrap);
    }
    function load(){
      holder.textContent='Memuat daftar periode...';
      callServer('apiGetArsipSemesterInfo',[sessionToken],d=>draw(d.periode||[]),e=>{holder.textContent=serverError(e);});
    }
    load();
  }

  function renderScoreControl(){
    const ui=moduleRoot('Kunci & Riwayat Nilai','Atur batas waktu input nilai, kunci nilai per mata kuliah, dan lihat riwayat setiap perubahan nilai oleh dosen.');
    const tabs=el('div','form-actions');const t1=mkBtn('Kunci Nilai','primary-btn'),t2=mkBtn('Riwayat Perubahan','secondary-btn');tabs.append(t1,t2);ui.panel.appendChild(tabs);
    const msg=el('div','message');ui.panel.appendChild(msg);const body=el('div');ui.panel.appendChild(body);
    let ctl=null;
    function plainTable(heads,rows){
      const wrap=el('div','table-wrap'),t=el('table','accounts-table'),th=el('thead'),hr=el('tr');
      heads.forEach(x=>hr.appendChild(el('th',null,x)));th.appendChild(hr);t.appendChild(th);
      const tb=el('tbody');rows.forEach(r=>{const tr=el('tr');r.forEach(v=>{if(v&&v.nodeType){const td=el('td');td.appendChild(v);tr.appendChild(td);}else tr.appendChild(el('td',null,v===null||v===undefined?'':String(v)));});tb.appendChild(tr);});
      t.appendChild(tb);wrap.appendChild(t);return wrap;
    }
    function statusPill(g){const st=el('span','status-badge',g.status);st.style.cssText='background:'+(g.status==='Terkunci'?'#FDECEC;color:#8A1F1F':(g.open?'#E3F6F1;color:#0B7A6B':'#FEF3C7;color:#92400E'))+';padding:4px 10px;border-radius:999px;font-weight:700;font-size:12px;white-space:nowrap';return st;}
    function dialog(title,nodes,okText,onOk){
      const old=document.getElementById('scoreModal');if(old)old.remove();
      const ov=el('div');ov.id='scoreModal';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
      ov.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
      const card=el('div');card.style.cssText='background:#fff;color:#1e293b;border-radius:16px;max-width:480px;width:100%;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.3);display:grid;gap:12px';
      const m=el('div','message'),row=el('div','form-actions'),ok=mkBtn(okText,'primary-btn'),cancel=mkBtn('Batal','secondary-btn');row.append(ok,cancel);
      const h4=el('h4',null,title);h4.style.margin='0';card.append(h4);nodes.forEach(n=>card.appendChild(n));card.append(m,row);ov.appendChild(card);document.body.appendChild(ov);
      const close=()=>{ov.remove();document.removeEventListener('keydown',onKey);};const onKey=e=>{if(e.key==='Escape')close();};
      document.addEventListener('keydown',onKey);ov.addEventListener('mousedown',e=>{if(e.target===ov)close();});cancel.onclick=close;
      ok.onclick=()=>{ok.disabled=true;cancel.disabled=true;m.textContent='Menyimpan...';onOk(close,err=>{ok.disabled=false;cancel.disabled=false;m.textContent=err;});};
    }
    let showAll=false;
    function loadControl(done){
      msg.textContent='Memuat...';
      callServer('apiGetScoreControl',[sessionToken,{semua:showAll}],d=>{ctl=d;msg.textContent='';done();},e=>{msg.textContent=serverError(e);});
    }
    function viewLock(){
      body.textContent='';const k=ctl.kebijakan;
      const box=el('div','import-box');box.style.marginBottom='14px';
      box.appendChild(el('h4',null,'Kebijakan Input Nilai'));
      box.appendChild(el('p','muted','Semester aktif: '+(k.semesterAktifNama||'belum diatur')+'. Semester selain semester aktif otomatis ditutup untuk input nilai, kecuali dibuka kembali per mata kuliah.'));
      const form=el('div','form-grid');
      const dW=field('Batas akhir input nilai (semester aktif)','scDeadline','date'),pW=field('Yang boleh mengubah nilai','scOnly','select');
      form.append(dW,pW);box.appendChild(form);
      const dInp=dW.querySelector('input'),pSel=pW.querySelector('select');
      dInp.value=k.batasInput||'';pSel.add(new Option('Dosen PJMK dan anggota tim','Tidak'));pSel.add(new Option('Hanya Dosen PJMK','Ya'));pSel.value=k.hanyaPjmk;
      box.appendChild(el('p','muted','Kosongkan tanggal bila tidak ada batas. Setelah tanggal lewat, dosen tidak dapat menyimpan nilai (sampai Anda membuka kembali).'));
      const save=mkBtn('Simpan Kebijakan','primary-btn');
      save.onclick=()=>{save.disabled=true;callServer('apiSaveScorePolicy',[sessionToken,{batasInput:dInp.value,hanyaPjmk:pSel.value}],r=>{save.disabled=false;dropApiMemo();showToast(r.message);loadControl(viewLock);},e=>{save.disabled=false;msg.textContent=serverError(e);});};
      const ar=el('div','form-actions');ar.appendChild(save);box.appendChild(ar);body.appendChild(box);
      body.appendChild(el('h4',null,'Status Kunci per Mata Kuliah'));
      const fb=el('div');fb.style.cssText='display:flex;align-items:center;gap:10px;margin:6px 0 10px;flex-wrap:wrap';
      const sw=el('select');sw.style.cssText='width:auto;min-width:220px';sw.add(new Option('Semester aktif','0'));sw.add(new Option('Semua semester','1'));sw.value=showAll?'1':'0';
      sw.onchange=()=>{showAll=sw.value==='1';loadControl(viewLock);};
      fb.append(el('span','muted','Tampilkan:'),sw,el('span','muted',ctl.courses.length+' mata kuliah'));body.appendChild(fb);
      if(!ctl.courses.length){body.appendChild(el('p','muted',showAll?'Belum ada mata kuliah pada semester mana pun.':'Belum ada mata kuliah pada semester aktif.'));return;}
      const rows=ctl.courses.map(c=>{
        const act=el('div');act.style.cssText='display:flex;gap:6px;flex-wrap:wrap';
        if(c.status==='Terkunci'||!c.open){
          const b=iconActionBtn('unlock',c.status==='Terkunci'?'Buka kunci nilai':'Buka kembali input nilai');
          b.onclick=()=>{
            const cW=field('Alasan membuka (wajib)','scReason','text'),uW=field('Dibuka sampai tanggal'+(c.status==='Terkunci'?' (opsional)':' (wajib)'),'scUntil','date');
            dialog((c.status==='Terkunci'?'Buka Kunci Nilai':'Buka Kembali Input Nilai')+' - '+c.kode,[el('div','muted',c.nama+' | '+c.semester),cW,uW],'Simpan',(close,fail)=>{
              const cat=cW.querySelector('input').value.trim(),until=uW.querySelector('input').value;
              if(cat.length<5){fail('Alasan minimal 5 karakter.');return;}
              if(c.status!=='Terkunci'&&!until){fail('Tanggal "dibuka sampai" wajib diisi.');return;}
              callServer('apiUnlockScores',[sessionToken,{mkId:c.mkId,semId:c.semId,catatan:cat,bukaSampai:until}],r=>{close();dropApiMemo();showToast(r.message);loadControl(viewLock);},e=>fail(serverError(e)));
            });
          };
          act.appendChild(b);
        }
        if(c.status!=='Terkunci'&&c.open){
          const b=iconActionBtn('lock','Kunci nilai mata kuliah ini');
          b.onclick=()=>{
            const cW=field('Catatan (opsional)','scNote','text');
            dialog('Kunci Nilai - '+c.kode,[el('div','muted',c.nama+' | '+c.semester),el('div','muted','Setelah dikunci, tidak ada dosen yang dapat mengubah nilai sampai kunci dibuka kembali.'),cW],'Kunci Nilai',(close,fail)=>{
              callServer('apiLockScores',[sessionToken,{mkId:c.mkId,semId:c.semId,catatan:cW.querySelector('input').value.trim()}],r=>{close();dropApiMemo();showToast(r.message);loadControl(viewLock);},e=>fail(serverError(e)));
            });
          };
          act.appendChild(b);
        }
        return [c.kode+' - '+c.nama,c.semester,c.pjmk||'—',statusPill(c),c.note||'',act];
      });
      body.appendChild(plainTable(['Mata Kuliah','Semester','Dosen PJMK','Status','Keterangan','Aksi'],rows));
    }
    function viewHistory(){
      body.textContent='';
      const bar=el('div','form-grid');
      const sW=field('Semester','scHSem','select'),aW=field('Jenis perubahan','scHAksi','select'),qW=field('Cari (NIM, nama, mata kuliah, pengguna)','scHQ','text');
      bar.append(sW,aW,qW);body.appendChild(bar);
      const sSel=sW.querySelector('select'),aSel=aW.querySelector('select'),qInp=qW.querySelector('input');qInp.autocomplete='off';
      sSel.add(new Option('Semua semester',''));ctl.semester.forEach(x=>sSel.add(new Option(x.nama,x.id)));sSel.value=ctl.kebijakan.semesterAktif||'';
      [['','Semua'],['Baru','Nilai baru'],['Ubah','Nilai diubah'],['Hapus','Nilai dihapus'],['Kunci','Kunci'],['Buka','Buka kunci']].forEach(x=>aSel.add(new Option(x[1],x[0])));
      const bar2=el('div','form-actions');const go=mkBtn('Tampilkan','primary-btn'),ex=mkBtn('Unduh Excel','secondary-btn');bar2.append(go,ex);body.appendChild(bar2);
      const info=el('p','muted');body.appendChild(info);const out=el('div');body.appendChild(out);
      const heads=['Waktu','Oleh','Peran','Mata Kuliah','Semester','Kelas','NIM','Nama','Sub-CPMK','Komponen / Catatan','Nilai Lama','Nilai Baru','Jenis'];
      let last=[];
      const cells=r=>[r.waktu,r.oleh,r.peran,r.mk,r.semester,r.kelas,r.nim,r.nama,r.sub,r.komponen,r.lama,r.baru,r.aksi];
      function load(){
        out.textContent='Memuat riwayat...';
        callServer('apiGetScoreHistory',[sessionToken,{semId:sSel.value,aksi:aSel.value,q:qInp.value}],d=>{
          last=d.rows;out.textContent='';
          info.textContent=d.rows.length?('Menampilkan '+d.rows.length+' catatan terbaru'+(d.penuh?' (dibatasi 1000; persempit filter untuk melihat yang lain)':'')+'.'):'';
          if(!d.rows.length){out.textContent='Belum ada catatan perubahan untuk filter ini.';return;}
          out.appendChild(plainTable(heads,d.rows.map(cells)));
        },e=>{out.textContent=serverError(e);});
      }
      go.onclick=load;qInp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();load();}});
      ex.onclick=()=>exportXlsx('riwayat_perubahan_nilai.xlsx',[{name:'Riwayat',rows:[heads].concat(last.map(cells))}]);
      load();
    }
    function setTab(n){t1.className=n===1?'primary-btn':'secondary-btn';t2.className=n===2?'primary-btn':'secondary-btn';if(n===1)viewLock();else viewHistory();}
    t1.onclick=()=>loadControl(()=>setTab(1));t2.onclick=()=>{if(ctl)setTab(2);else loadControl(()=>setTab(2));};
    loadControl(()=>setTab(1));
  }

  /* ---------- KETUA PRODI: HASIL PENILAIAN MAHASISWA (hanya baca) ---------- */
  function renderKaprodiResults(){
    const ui=moduleRoot('Hasil Penilaian Mahasiswa','Nilai mahasiswa yang sudah dinilai dosen pada semua mata kuliah. Lihat Kartu Hasil Studi (KHS) per mahasiswa atau nilai per kelas dan mata kuliah. Hanya untuk dilihat.');
    const tabs=el('div','form-actions');const t1=mkBtn('KHS','primary-btn'),t2=mkBtn('Per Kelas / Mata Kuliah','secondary-btn');tabs.append(t1,t2);ui.panel.appendChild(tabs);
    const msg=el('div','message');ui.panel.appendChild(msg);const body=el('div');ui.panel.appendChild(body);
    msg.textContent='Memuat data penilaian...';
    callCached('apiGetKaprodiResultsIndex',[sessionToken],60000,d=>{
      msg.textContent=d.records.length?'':'Belum ada mahasiswa yang dinilai.';
      const courseById={};d.courses.forEach(c=>{courseById[c.id]=c;});
      function setTab(n){t1.className=n===1?'primary-btn':'secondary-btn';t2.className=n===2?'primary-btn':'secondary-btn';body.textContent='';if(n===1)viewKhs();else viewClass();}
      t1.onclick=()=>setTab(1);t2.onclick=()=>setTab(2);

      /* ----- KHS: filter Tahun Akademik, Semester (1, 2, 3 ...) dan NIM; cetak / unduh PDF ----- */
      function viewKhs(){
        const esc=v=>String(v===undefined||v===null?'':v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
        const semNo=s=>{const m=String(s||'').match(/(\d+)/);return m?Number(m[1]):null;};
        const semSort=(a,b)=>{const x=semNo(a),y=semNo(b);return (x===null||y===null)?String(a).localeCompare(String(b),'id'):x-y;};
        const settings=(appData&&appData.appSettings)||{};
        const tas=[];d.records.forEach(r=>{if(r.ta&&tas.indexOf(r.ta)<0)tas.push(r.ta);});tas.sort((a,b)=>String(b).localeCompare(String(a),'id'));
        const bar=el('div','form-grid');
        const taW=field('Tahun Akademik','khsTa','select'),smW=field('Semester','khsSem','select'),nimW=field('NIM Mahasiswa','khsNim','text');
        bar.append(taW,smW,nimW);body.appendChild(bar);
        const taS=taW.querySelector('select'),smS=smW.querySelector('select'),nimI=nimW.querySelector('input');
        nimI.placeholder='Ketik NIM...';nimI.autocomplete='off';nimI.setAttribute('list','khsNimList');
        const dl=document.createElement('datalist');dl.id='khsNimList';const seen={};
        d.records.forEach(r=>{if(seen[r.nim]||Object.keys(seen).length>=1000)return;seen[r.nim]=1;const o=document.createElement('option');o.value=r.nim;o.label=r.nama||'';dl.appendChild(o);});
        body.appendChild(dl);
        /* Penandatangan: diisi manual atau dari pengaturan aplikasi bila tersedia, lalu diingat di browser. */
        let saved={};try{saved=JSON.parse(localStorage.getItem('khsKaprodi')||'{}')||{};}catch(e){}
        const kpNamaW=field('Nama Ketua Program Studi (untuk tanda tangan)','khsKpNama','text',saved.nama||settings.kaprodiNama||'');
        const kpNuptkW=field('NUPTK / NIDN Ketua Program Studi','khsKpNuptk','text',saved.nuptk||settings.kaprodiNuptk||'');
        const bar2=el('div','form-grid');bar2.append(kpNamaW,kpNuptkW);body.appendChild(bar2);
        const kpNama=kpNamaW.querySelector('input'),kpNuptk=kpNuptkW.querySelector('input');
        const act1=el('div','form-actions'),show=mkBtn('Tampilkan KHS','primary-btn');act1.appendChild(show);body.appendChild(act1);
        const act2=el('div','form-actions'),prn=mkBtn('Cetak KHS','primary-btn'),pdf=mkBtn('Unduh PDF','secondary-btn');prn.disabled=pdf.disabled=true;act2.append(prn,pdf);body.appendChild(act2);
        const note=el('div','message');body.appendChild(note);
        const out=el('div');body.appendChild(out);
        taS.add(new Option('Semua Tahun Akademik',''));tas.forEach(x=>taS.add(new Option(x,x)));if(tas.length)taS.value=tas[0];
        function fillSem(){
          const keep=smS.value;smS.textContent='';smS.add(new Option('Semua Semester',''));
          const names=[];d.records.forEach(r=>{if(r.semester&&(!taS.value||r.ta===taS.value)&&names.indexOf(r.semester)<0)names.push(r.semester);});
          names.sort(semSort).forEach(n=>smS.add(new Option(n,n)));
          if(keep&&names.indexOf(keep)>=0)smS.value=keep;
        }
        taS.addEventListener('change',fillSem);fillSem();

        const KHS_CSS='.khs-doc{font-family:Arial,sans-serif;color:#111;font-size:10.5pt;background:#fff}.khs-doc *{box-sizing:border-box}.khs-doc .khs-kop{width:100%;display:block}.khs-doc .khs-title{text-align:center;font-size:13pt;margin:12px 0 10px;font-weight:700}.khs-doc .khs-info{display:flex;justify-content:space-between;gap:24px;margin-bottom:10px}.khs-doc .khs-info table{border-collapse:collapse}.khs-doc .khs-info td{padding:2px 6px 2px 0;border:0;vertical-align:top}.khs-doc .khs-info td:first-child{white-space:nowrap}.khs-doc .khs-l td:first-child{width:120px}.khs-doc .khs-r td:first-child{width:110px}.khs-doc table.khs-t{width:100%;border-collapse:collapse;margin-top:6px}.khs-doc table.khs-t th,.khs-doc table.khs-t td{border:1px solid #333;padding:5px 6px;text-align:left}.khs-doc table.khs-t th{text-align:center;background:#eee}.khs-doc table.khs-t td.c{text-align:center}.khs-doc table.khs-t tr.tot td{font-weight:700;background:#f5f5f5}.khs-doc table.khs-t tr.tot td.lbl{text-align:right}.khs-doc .khs-sig{width:260px;margin:22px 0 0 auto;text-align:center;page-break-inside:avoid}.khs-doc .khs-sig .space{height:64px}.khs-doc thead{display:table-header-group}.khs-doc tr{page-break-inside:avoid}';
        function build(){
          const nim=nimI.value.trim();
          if(!nim)return {error:'Isi NIM mahasiswa terlebih dahulu.'};
          const recs=d.records.filter(r=>String(r.nim).toLowerCase()===nim.toLowerCase());
          if(!recs.length)return {error:'NIM '+nim+' tidak ditemukan atau belum memiliki nilai.'};
          const list=recs.filter(r=>(!taS.value||r.ta===taS.value)&&(!smS.value||r.semester===smS.value)).slice().sort((a,b)=>semSort(a.semester,b.semester)||String((courseById[a.mk]||{}).kode).localeCompare(String((courseById[b.mk]||{}).kode)));
          if(!list.length)return {error:'Mahasiswa '+recs[0].nama+' tidak memiliki nilai pada Tahun Akademik / Semester yang dipilih.'};
          let sksAll=0,sksLulus=0,mutuSum=0;
          const rows=list.map((r,i)=>{const c=courseById[r.mk]||{},sks=Number(c.sks)||0,hh=r.huruf||'',has=Object.prototype.hasOwnProperty.call(KHS_MUTU,hh),mutu=has?KHS_MUTU[hh]*sks:null;
            sksAll+=sks;if(has)mutuSum+=mutu;if(KHS_LULUS[hh])sksLulus+=sks;
            return {no:i+1,kode:c.kode||'',nama:c.nama||'',huruf:has?hh:'—',bobot:has?KHS_MUTU[hh]:null,sks:sks,mutu:mutu};});
          const semList=[];list.forEach(r=>{const n=semNo(r.semester);const t=n===null?String(r.semester||''):String(n);if(t&&semList.indexOf(t)<0)semList.push(t);});
          const taList=[];list.forEach(r=>{if(r.ta&&taList.indexOf(r.ta)<0)taList.push(r.ta);});
          return {nama:recs[0].nama,nim:recs[0].nim,angkatan:recs[0].angkatan,prodi:settings.programStudi||'',ta:taList.join(' / '),semester:semList.join(', '),rows:rows,sksAll:sksAll,sksLulus:sksLulus,mutuSum:mutuSum,ip:sksAll>0?mutuSum/sksAll:null};
        }
        function tglIndo(){return new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});}
        function khsHtml(m){
          const info=(rows)=>'<table>'+rows.map(x=>'<tr><td>'+x[0]+'</td><td>: '+esc(x[1])+'</td></tr>').join('')+'</table>';
          const body=m.rows.map(r=>'<tr><td class="c">'+r.no+'</td><td>'+esc(r.kode)+'</td><td>'+esc(r.nama)+'</td><td class="c">'+fmtSks(r.sks)+'</td><td class="c">'+esc(r.huruf)+'</td><td class="c">'+(r.bobot===null?'—':fmt2(r.bobot))+'</td><td class="c">'+(r.mutu===null?'—':fmt2(r.mutu))+'</td></tr>').join('');
          const tot=(label,sks,mutu)=>'<tr class="tot"><td class="lbl" colspan="3">'+label+'</td><td class="c">'+sks+'</td><td colspan="2"></td><td class="c">'+mutu+'</td></tr>';
          return '<div class="khs-doc"><img class="khs-kop" src="'+KOP_SRC+'"><div class="khs-title">KARTU HASIL STUDI (KHS)</div>'
            +'<div class="khs-info"><div class="khs-l">'+info([['Nama',m.nama],['NIM',m.nim],['Program Studi',m.prodi]])+'</div><div class="khs-r">'+info([['Tahun Akademik',m.ta],['Semester',m.semester],['IP',fmt2(m.ip)]])+'</div></div>'
            +'<table class="khs-t"><thead><tr><th>No</th><th>Kode MK</th><th>Nama Mata Kuliah</th><th>SKS</th><th>Nilai Huruf</th><th>Bobot Mutu</th><th>Mutu x SKS</th></tr></thead><tbody>'+body
            +tot('Jumlah SKS yang Diprogram',fmtSks(m.sksAll),fmt2(m.mutuSum))+tot('Jumlah SKS Lulus (nilai A sampai C)',fmtSks(m.sksLulus),'')+tot('IP = Jumlah Mutu ÷ Jumlah SKS yang Diprogram','',fmt2(m.ip))
            +'</tbody></table>'
            +'<div class="khs-sig"><div>Palu, '+esc(tglIndo())+'</div><div>Ketua Program Studi</div><div class="space"></div><b>'+esc(kpNama.value.trim()||'........................................')+'</b><div>NUPTK: '+esc(kpNuptk.value.trim()||'................................')+'</div></div></div>';
        }
        function saveSig(){try{localStorage.setItem('khsKaprodi',JSON.stringify({nama:kpNama.value.trim(),nuptk:kpNuptk.value.trim()}));}catch(e){}}
        let current=null;
        function render(){
          out.textContent='';note.textContent='';prn.disabled=pdf.disabled=true;current=null;
          const m=build();if(m.error){note.textContent=m.error;return;}
          current=m;saveSig();
          const card=el('div');card.style.cssText='border:1px solid #d9e2ec;border-radius:14px;padding:20px;background:#fff;overflow-x:auto;margin-top:12px';
          card.innerHTML='<style>'+KHS_CSS+'</style>'+khsHtml(m);out.appendChild(card);
          if(!m.prodi)note.textContent='Catatan: Nama Program Studi belum diisi. Isi di menu Pengaturan Aplikasi agar tampil pada KHS.';
          prn.disabled=pdf.disabled=false;
        }
        function printKhs(asPdf){
          if(!current)return;const m=build();if(m.error){showToast(m.error);return;}saveSig();
          const win=window.open('','_blank');if(!win){showToast('Izinkan pop-up untuk mencetak / mengunduh PDF.');return;}
          const title='KHS_'+m.nim+'_'+String(m.nama).replace(/[^A-Za-z0-9]+/g,'_');
          win.document.write('<!doctype html><html><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0}@page{size:A4 portrait;margin:12mm 15mm}'+KHS_CSS+'</style></head><body>'+khsHtml(m)+'<script>window.onload=function(){window.print();};<\/script></body></html>');
          win.document.close();
          if(asPdf)showToast('Pada jendela cetak, pilih "Simpan sebagai PDF" sebagai printer.');
        }
        show.onclick=render;nimI.addEventListener('keydown',e=>{if(e.key==='Enter')render();});
        prn.onclick=()=>printKhs(false);pdf.onclick=()=>printKhs(true);
      }

      /* ----- per kelas / mata kuliah ----- */
      function viewClass(){
        const semMap={};d.records.forEach(r=>{if(!semMap[r.semId])semMap[r.semId]={id:r.semId,label:(r.ta?r.ta+' - ':'')+r.semester};});
        const sems=Object.keys(semMap).map(k=>semMap[k]).sort((a,b)=>b.label.localeCompare(a.label,'id'));
        const bar=el('div','form-grid');const sw=field('Tahun Akademik - Semester','kpSem','select'),mw=field('Mata Kuliah','kpMk','select');bar.append(sw,mw);body.appendChild(bar);
        const sSel=sw.querySelector('select'),mSel=mw.querySelector('select');
        sSel.add(new Option('Pilih semester',''));sems.forEach(x=>sSel.add(new Option(x.label,x.id)));
        const out=el('div');body.appendChild(out);
        function fillMk(){mSel.textContent='';mSel.add(new Option(sSel.value?'Pilih mata kuliah':'Pilih semester dulu',''));out.textContent='';if(!sSel.value)return;
          const cnt={};d.records.forEach(r=>{if(r.semId===sSel.value)cnt[r.mk]=(cnt[r.mk]||0)+1;});
          Object.keys(cnt).map(id=>courseById[id]||{id:id,kode:id,nama:''}).sort((a,b)=>String(a.kode).localeCompare(String(b.kode),'id')).forEach(c=>mSel.add(new Option(c.kode+' - '+c.nama+' ('+cnt[c.id]+' dinilai)',c.id)));}
        sSel.addEventListener('change',fillMk);fillMk();
        mSel.addEventListener('change',()=>{out.textContent='';if(!mSel.value)return;out.textContent='Memuat laporan kelas...';
          callServer('apiGetKaprodiClassReport',[sessionToken,{mkId:mSel.value,semId:sSel.value}],r=>showClass(r),e=>{out.textContent=serverError(e);});});
        function showClass(r){
          out.textContent='';
          out.appendChild(el('h4',null,r.mk.kode+' - '+r.mk.nama+' ('+fmtSks(r.mk.sks)+' SKS) - '+(r.tahunAkademik?r.tahunAkademik+' - ':'')+r.semester));
          out.appendChild(el('h4',null,'Ringkasan per kelas'));
          const order=Object.keys(KHS_MUTU);
          const sumRows=r.ringkasan.map(k=>[k.kelas,k.peserta,k.dinilai,k.rata,k.tertinggi,k.terendah,k.lulus,k.persenLulus===null?null:k.persenLulus+'%',order.filter(g=>k.dist[g]).map(g=>g+': '+k.dist[g]).join(', ')||'—']);
          const w1=el('div','table-wrap');w1.appendChild(obeTable(['Kelas','Peserta','Sudah dinilai','Rata-rata','Tertinggi','Terendah','Lulus','% Lulus','Sebaran nilai huruf'],sumRows));out.appendChild(w1);
          out.appendChild(el('h4',null,'Rata-rata CPMK dan Sub-CPMK per kelas'));
          const avgHeads=['Kelas'].concat(r.cpmk.map(c=>c.kode),r.subs.map(s=>s.kode));
          const avgRows=r.ringkasan.map(k=>[k.kelas].concat(k.cpmk,k.sub));
          const w2=el('div','table-wrap');w2.appendChild(obeTable(avgHeads,avgRows,{scoreFrom:1,scoreCount:r.cpmk.length+r.subs.length,threshold:r.threshold}));out.appendChild(w2);
          out.appendChild(el('h4',null,'Nilai setiap mahasiswa'));
          const fb=el('div');fb.style.cssText='display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap';
          const kelasList=r.ringkasan.slice(1).map(k=>k.kelas);
          const ks=el('select');ks.add(new Option('Semua kelas',''));kelasList.forEach(k=>ks.add(new Option('Kelas '+k,k)));
          const q=el('input');q.type='text';q.placeholder='Cari NIM atau nama...';q.autocomplete='off';
          const ex=mkBtn('Unduh Excel','secondary-btn');fb.append(ks,q,ex);out.appendChild(fb);
          const wrap=el('div','table-wrap');out.appendChild(wrap);
          const heads=['NIM','Nama','Kelas'].concat(r.subs.map(s=>s.kode),r.cpmk.map(c=>c.kode),['Total','Huruf','Status']);
          const cells=x=>[x.nim,x.nama,x.kelas].concat(r.subs.map(s=>x.sub?x.sub[s.id]:null),r.cpmk.map(c=>x.cpmk?x.cpmk[c.id]:null),[x.total,x.grade,x.total===null?'Belum bernilai':(x.total>=r.threshold?'Lulus':'Belum lulus')]);
          const rowsOf=()=>{const s=q.value.trim().toLowerCase();return r.rows.filter(x=>(!ks.value||x.kelas===ks.value)&&(!s||String(x.nim).toLowerCase().indexOf(s)>=0||String(x.nama).toLowerCase().indexOf(s)>=0));};
          const draw=()=>{wrap.textContent='';const list=rowsOf();
            if(!list.length){wrap.textContent='Tidak ada mahasiswa untuk filter ini.';return;}
            wrap.appendChild(obeTable(heads,list.map(cells),{scoreFrom:3,scoreCount:r.subs.length+r.cpmk.length+1,threshold:r.threshold}));};
          ks.addEventListener('change',draw);q.addEventListener('input',draw);draw();
          ex.onclick=()=>exportXlsx('hasil_penilaian_'+r.mk.kode+'.xlsx',[{name:'Ringkasan Kelas',rows:[['Kelas','Peserta','Sudah dinilai','Rata-rata','Tertinggi','Terendah','Lulus','% Lulus']].concat(r.ringkasan.map(k=>[k.kelas,k.peserta,k.dinilai,k.rata,k.tertinggi,k.terendah,k.lulus,k.persenLulus]))},{name:'Nilai Mahasiswa',rows:[heads].concat(rowsOf().map(cells))}]);
          out.appendChild(el('p','muted','Nilai merah = di bawah nilai ambang ('+r.threshold+'). Mahasiswa tanpa nilai tidak dihitung nol dan tidak masuk rata-rata. Lulus dihitung dari nilai total terhadap nilai ambang.'));
        }
      }
      setTab(1);
    },e=>{msg.textContent=serverError(e);});
  }
  function renderMhsFeedback(){
    studentModule('Umpan Balik Dosen','Catatan dari dosen pengampu untuk Anda.',(d,w)=>{
      let any=false;
      d.courses.forEach(c=>{if(!c.umpanBalik.length)return;any=true;w.appendChild(el('h4',null,courseHead(c)));
        c.umpanBalik.forEach(f=>{const n=el('div','info-note');const when=f.waktu?new Date(f.waktu).toLocaleString('id-ID'):'';n.textContent=(f.dosen||'Dosen')+(when?' • '+when:'')+' — '+f.pesan;w.appendChild(n);});});
      if(!any)w.appendChild(el('p','muted','Belum ada umpan balik dari dosen.'));
    });
  }

  /* ---------- UPM / KAPRODI ---------- */
  function renderUpmEvaluation(){
    const ui=moduleRoot('Monitoring dan Evaluasi OBE','UPM memantau temuan otomatis (RPS, input nilai, CPL, CPMK, Sub-CPMK, dan mahasiswa), memilih temuan yang akan dievaluasi, memberi rekomendasi tindak lanjut, lalu memantau hasilnya di menu Hasil Tindak Lanjut.');
    const autoBox=el('div');ui.panel.appendChild(autoBox);renderTemuanTerpadu(autoBox);
  }
  /* ===================== EVALUASI & TINDAK LANJUT TERPADU + MONITORING TERHUBUNG =====================
   * Alur: UPM memilih periode -> memilih jenis temuan yang dievaluasi -> mencentang temuan -> memeriksa/menyunting rekomendasi
   * -> "Catat temuan & buat RTL". Temuan dan RTL yang tersimpan langsung dipantau di menu Hasil Tindak Lanjut.
   */
  const TMN_KAT=[
    {k:'RPS',label:'Kelengkapan RPS',desc:'Mata kuliah yang belum melampirkan RPS'},
    {k:'NILAI',label:'Belum input nilai',desc:'Mata kuliah yang belum menginput nilai atau belum lengkap'},
    {k:'CPL',label:'CPL di bawah ambang',desc:'CPL program studi dengan capaian di bawah nilai ambang'},
    {k:'CPMK',label:'CPMK di bawah ambang',desc:'Mata kuliah dengan capaian CPMK di bawah nilai ambang'},
    {k:'SUB',label:'Sub-CPMK di bawah ambang',desc:'Mata kuliah dengan capaian Sub-CPMK di bawah nilai ambang'},
    {k:'MHS',label:'Mahasiswa perlu bantuan',desc:'Mahasiswa dengan CPMK di bawah ambang atau nilai D/E (dihitung sekali per mahasiswa)'}
  ];
  const TMN_LABEL={};TMN_KAT.forEach(x=>{TMN_LABEL[x.k]=x.label;});
  const TMN_REKOM={
    RPS:'1) Dosen PJMK melampirkan tautan RPS (Google Drive) melalui menu Data RPS.\n2) Ketua Prodi memeriksa kesesuaian RPS dengan CPL, CPMK, dan Sub-CPMK.\n3) UPM memverifikasi kelengkapan RPS setelah terlampir.',
    NILAI:'1) UPM mengirim pengingat kepada Dosen PJMK dan dosen pengampu.\n2) Dosen menginput seluruh komponen penilaian dan nilai mahasiswa sesuai instrumen.\n3) Bila ada kendala (instrumen belum ada, daftar peserta belum sesuai), koordinasikan dengan Ketua Prodi/Admin.\n4) UPM memeriksa ulang progres input nilai.',
    CPL:'1) Ketua Prodi bersama UPM menelaah mata kuliah pendukung CPL dengan capaian terendah.\n2) Dosen PJMK mata kuliah terkait memperbaiki CPMK, Sub-CPMK, dan asesmen yang berkontribusi pada CPL tersebut.\n3) Meninjau kembali pemetaan CPL–mata kuliah dan bobotnya bila diperlukan.\n4) UPM memantau capaian CPL pada periode berikutnya.',
    CPMK:'1) Dosen PJMK menganalisis penyebab capaian CPMK rendah (kesesuaian instrumen, metode pembelajaran, kesiapan mahasiswa).\n2) Menyusun perbaikan pembelajaran dan asesmen untuk CPMK terkait pada RPS semester berikutnya.\n3) Melaksanakan remedial atau pengayaan bagi mahasiswa yang belum tercapai.\n4) UPM memantau capaian CPMK pada periode berikutnya.',
    SUB:'1) Dosen PJMK menelaah materi, instrumen, dan bobot Sub-CPMK yang capaiannya rendah.\n2) Memperbaiki strategi pembelajaran dan butir asesmen Sub-CPMK terkait.\n3) Memberi pengayaan atau pembelajaran ulang pada Sub-CPMK yang belum tercapai.\n4) UPM memantau capaian Sub-CPMK pada periode berikutnya.',
    MHS:'1) Dosen PJMK/Pembimbing Akademik memanggil mahasiswa untuk konseling dan mengidentifikasi kendala belajar.\n2) Memberikan remedial atau tugas pengayaan pada CPMK/Sub-CPMK yang belum tercapai.\n3) Untuk nilai D atau E, merencanakan perbaikan nilai sesuai peraturan akademik.\n4) Mencatat hasil pendampingan dan memantau capaian pada penilaian berikutnya.'
  };
  Object.keys(TMN_REKOM).forEach(k=>{if(k==='RPS')return;TMN_REKOM[k]+=(k==='CPL'?'\nPelaksana mengisi hasil realisasi dan tautan bukti di menu Hasil Tindak Lanjut; UPM memverifikasi.':'\nSetelah Selesai: Ketua Prodi memeriksa hasil realisasi dan bukti, lalu UPM memverifikasi (menu Hasil Tindak Lanjut).');});
  const TMN_HARI={RPS:14,NILAI:14,CPL:30,CPMK:30,SUB:30,MHS:30};
  function tmnDatePlus(n){const d=new Date();d.setDate(d.getDate()+n);const z=v=>(v<10?'0':'')+v;return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());}
  function tmnCanWrite(){return !!(appData&&appData.user&&appData.user.role==='UPM');}
  function tmnGoMenu(name){const b=document.querySelector('#sideMenu .nav-item[data-menu-key="'+name+'"]');if(b)b.click();else showToast('Buka menu "'+name+'" dari menu samping.');}
  function tmnMk(it){return (it.kode||'')+' - '+(it.nama||it.mk||'');}
  function tmnPer(it){return (it.ta?it.ta+' - ':'')+(it.semester||'');}
  function tmnList(l){return l&&l.length?l.map(a=>a.kode+' ('+fmt2(a.capaian)+')').join(', '):'—';}
  function tmnBadge(text,tone){
    const sp=document.createElement('span');sp.textContent=text;
    const c={ok:'background:#D9F3EF;color:#0b6b5e',bad:'background:#FDECEC;color:#b42318',warn:'background:#FDF3D7;color:#8a5a00',info:'background:#E8F0FE;color:#1d4ed8'}[tone]||'background:#f1f5f9;color:#334155';
    sp.style.cssText='display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:650;white-space:nowrap;margin-right:6px;'+c;return sp;
  }
  /* Kondisi nyata tiap temuan: RPS -> Belum tersedia; Nilai -> belum ada/belum lengkap; CPMK/Sub-CPMK/Mahasiswa -> tingkat risiko. */
  function tmnCond(k,it,thr){
    if(k==='RPS')return ['Belum tersedia','bad'];
    if(k==='NILAI')return [it.status,it.status==='Belum lengkap'?'warn':'bad'];
    if(k==='CPL')return it.capaian<thr-10?['Risiko tinggi','bad']:['Risiko sedang','warn'];
    if(k==='CPMK'||k==='SUB'){const tinggi=it.terendah<thr-10||it.bawah.length*2>=it.total;return tinggi?['Risiko tinggi','bad']:['Risiko sedang','warn'];}
    const n=it.cpmkBawah.length+it.subBawah.length;const tinggi=['D','E'].indexOf(it.grade)>=0||n>=3;
    return tinggi?['Risiko tinggi','bad']:['Risiko sedang','warn'];
  }
  function tmnFillSem(taSel,smSel,semAll,keep){
    smSel.textContent='';smSel.add(new Option('Semua semester',''));
    semAll.filter(s=>!taSel.value||s.tahunAkademikId===taSel.value).forEach(s=>smSel.add(new Option(s.name,s.id)));
    smSel.value=keep||'';
  }
  function tmnFillTa(taSel,list,aktifId){
    taSel.textContent='';taSel.add(new Option('Semua Tahun Akademik',''));
    (list||[]).slice().sort((a,b)=>String(b.name||'').localeCompare(String(a.name||''),'id',{numeric:true})).forEach(t=>taSel.add(new Option(t.name+(t.id===aktifId?' (aktif)':''),t.id)));
  }

  function renderTemuanTerpadu(box){
    box.appendChild(el('h4',null,'Temuan otomatis untuk dievaluasi'));
    box.appendChild(el('p','muted','Temuan dihitung otomatis dari data RPS, progres nilai, capaian CPMK/Sub-CPMK, dan nilai mahasiswa. Pilih periode, centang jenis temuan yang ingin dievaluasi, pilih baris temuan, lalu periksa rekomendasi tindak lanjut. Temuan dan rencana tindak lanjut yang disimpan langsung dipantau di menu Hasil Tindak Lanjut.'));
    const bar=el('div','form-grid');const taW=field('Tahun Akademik','tmnTa','select'),stW=field('Status tahun akademik','tmnSt','select'),smW=field('Semester','tmnSem','select'),angW=field('Angkatan','tmnAng','select');bar.append(taW,stW,smW,angW);box.appendChild(bar);
    const taSel=taW.querySelector('select'),smSel=smW.querySelector('select'),stSel=stW.querySelector('select'),angSel=angW.querySelector('select');
    stSel.add(new Option('Semua (aktif & nonaktif)','semua'));stSel.add(new Option('Aktif','aktif'));stSel.add(new Option('Nonaktif','nonaktif'));angSel.add(new Option('Semua Angkatan',''));
    box.appendChild(el('p','muted','Status tahun akademik dan Angkatan hanya memengaruhi jenis temuan Mahasiswa perlu bantuan (sama dengan filter di menu Mahasiswa Perlu Bantuan). Jenis temuan lain memakai Tahun Akademik dan Semester.'));
    const act=el('div','form-actions');const refresh=mkBtn('↻ Muat ulang','secondary-btn'),ex=mkBtn('Unduh Excel','secondary-btn');act.append(refresh,ex);box.appendChild(act);
    const sumBox=el('div');box.appendChild(sumBox);
    const chipBox=el('div');chipBox.style.margin='6px 0 10px';box.appendChild(chipBox);
    const body=el('div');box.appendChild(body);
    const recBox=el('div');recBox.style.marginTop='16px';box.appendChild(recBox);
    const msgBox=el('div','message');box.appendChild(msgBox);
    const canWrite=tmnCanWrite();
    let data=null,seq=0,ready=false,semAll=[];
    const active={RPS:true,NILAI:true,CPL:true,CPMK:true,SUB:true,MHS:true};
    const picked={};            /* key -> {k,it} */
    const mhsView={q:'',n:200,mode:'ringkas',group:true};
    const cfg={};TMN_KAT.forEach(x=>{cfg[x.k]={rencana:TMN_REKOM[x.k],pic:'',due:tmnDatePlus(TMN_HARI[x.k])};});
    const listOf=k=>!data?[]:({RPS:data.rps,NILAI:data.nilai,CPL:data.cpl,CPMK:data.cpmk,SUB:data.sub,MHS:data.mhs}[k]||[]);
    const pickedBy=k=>Object.keys(picked).filter(x=>picked[x].k===k).map(x=>picked[x].it);

    function renderSummary(){
      sumBox.textContent='';if(!data)return;const r=data.ringkasan;
      const grid=el('div','stats-grid');
      grid.appendChild(statCard('Mata kuliah tanpa RPS',r.RPS,'!','dari '+r.mkTotal+' mata kuliah pada periode ini'));
      grid.appendChild(statCard('Belum input nilai',r.NILAI,'…','mata kuliah belum lengkap'));
      grid.appendChild(statCard('CPL di bawah ambang',r.CPL,'◉','dari 9 CPL, ambang '+data.threshold));
      grid.appendChild(statCard('CPMK / Sub-CPMK rendah',r.CPMK+' / '+r.SUB,'◎','mata kuliah terdampak, ambang '+data.threshold));
      grid.appendChild(statCard('Mahasiswa perlu bantuan',r.mhsUnik,'♧',r.MHS+' kasus (mahasiswa x mata kuliah); dihitung sekali per orang'));
      sumBox.appendChild(grid);
    }
    function renderChips(){
      chipBox.textContent='';chipBox.appendChild(el('strong',null,'Jenis temuan yang dievaluasi:'));
      const wrap=el('div');wrap.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-top:8px';chipBox.appendChild(wrap);
      TMN_KAT.forEach(x=>{
        const lb=document.createElement('label');lb.title=x.desc;
        lb.style.cssText='display:inline-flex;gap:8px;align-items:center;padding:8px 12px;border:1px solid #cbd5e1;border-radius:10px;cursor:pointer;font-weight:600';
        const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!active[x.k];cb.style.cssText='width:18px;height:18px;margin:0;flex:none';
        const n=data?listOf(x.k).length:0,tot=data?(x.k==='MHS'?data.ringkasan.mhsUnik:n):0;
        lb.append(cb,document.createTextNode(x.label+' ('+(data?tot:'…')+')'));
        cb.onchange=()=>{active[x.k]=cb.checked;if(!cb.checked)Object.keys(picked).forEach(key=>{if(picked[key].k===x.k)delete picked[key];});renderBody();renderRec();};
        wrap.appendChild(lb);
      });
    }
    function selTable(k,heads,rows,items){
      const t=obeTable([''].concat(['No'],heads,['Status','Tindak lanjut']),rows.map((r,i)=>[''].concat([i+1],r,['',''])));
      const cbs=[];
      t.querySelectorAll('tbody tr').forEach((tr,i)=>{
        const it=items[i],done=!!data.dicatat[it.key],cb=document.createElement('input');cb.type='checkbox';cb.style.cssText='width:18px;height:18px;margin:0';cb.disabled=done||!canWrite;cb.checked=!done&&!!picked[it.key];
        cb.onchange=()=>{if(cb.checked)picked[it.key]={k:k,it:it};else delete picked[it.key];renderRec();};
        tr.firstChild.textContent='';tr.firstChild.appendChild(cb);cbs.push(cb);tr.children[1].style.cssText='text-align:center;white-space:nowrap';
        const n=tr.children.length,stc=tr.children[n-2],fu=tr.children[n-1],cd=tmnCond(k,it,data.threshold);stc.textContent='';stc.appendChild(tmnBadge(cd[0],cd[1]));fu.textContent='';fu.appendChild(tmnBadge(done?'Sudah dicatat':'Belum dicatat',done?'info':'neutral'));
      });
      const hc=document.createElement('input');hc.type='checkbox';hc.style.cssText='width:18px;height:18px;margin:0';hc.title='Pilih semua yang tampil';
      hc.disabled=!canWrite;hc.onchange=()=>{cbs.forEach((cb,i)=>{if(cb.disabled)return;cb.checked=hc.checked;if(hc.checked)picked[items[i].key]={k:k,it:items[i]};else delete picked[items[i].key];});renderRec();};
      t.querySelector('thead th').appendChild(hc);t.querySelectorAll('thead th')[1].style.textAlign='center';
      const wr=el('div','table-wrap');wr.appendChild(t);return wr;
    }
    /* Tabel Mahasiswa perlu bantuan per orang: satu baris per mahasiswa; mencentang satu baris memilih semua kasus (mata kuliah) mahasiswa itu. */
    function selGroupTable(groups){
      const thr=data.threshold;
      const heads=['NIM','Nama','Angkatan','MK bermasalah','Mata kuliah','Jenis risiko','Rata-rata total'];
      const rows=groups.map(g=>{
        const c=g.cases,nT=c.filter(x=>x.total<thr).length,nG=c.filter(x=>x.gradeBuruk).length,nC=c.filter(x=>x.cpmkBawah.length).length,nS=c.filter(x=>x.subBawah.length).length;
        const avg=c.reduce((a,x)=>a+x.total,0)/c.length;
        return [g.nim,g.nama,g.angkatan||'—',c.length,c.map(x=>x.kode).join(', '),'Total < ambang: '+nT+' MK\nNilai D/E: '+nG+' MK\nCPMK < ambang: '+nC+' MK\nSub-CPMK < ambang: '+nS+' MK',fmt2(avg)];
      });
      const t=obeTable([''].concat(['No'],heads,['Status','Tindak lanjut']),rows.map((r,i)=>[''].concat([i+1],r,['',''])));
      const cbs=[];
      const pending=g=>g.cases.filter(x=>!data.dicatat[x.key]);
      t.querySelectorAll('tbody tr').forEach((tr,i)=>{
        const g=groups[i],pend=pending(g),n=tr.children.length;
        const cb=document.createElement('input');cb.type='checkbox';cb.style.cssText='width:18px;height:18px;margin:0';cb.disabled=!pend.length||!canWrite;cb.checked=pend.length>0&&pend.every(x=>!!picked[x.key]);
        cb.onchange=()=>{pend.forEach(x=>{if(cb.checked)picked[x.key]={k:'MHS',it:x};else delete picked[x.key];});renderRec();};
        tr.firstChild.textContent='';tr.firstChild.appendChild(cb);cbs.push(cb);tr.children[1].style.cssText='text-align:center;white-space:nowrap';
        tr.children[7].style.whiteSpace='pre-line';
        const tinggi=g.cases.some(x=>tmnCond('MHS',x,thr)[0]==='Risiko tinggi'),stc=tr.children[n-2],fu=tr.children[n-1],done=g.cases.length-pend.length;
        stc.textContent='';stc.appendChild(tmnBadge(tinggi?'Risiko tinggi':'Risiko sedang',tinggi?'bad':'warn'));
        fu.textContent='';fu.appendChild(tmnBadge(done===g.cases.length?'Sudah dicatat':done?'Sebagian ('+done+'/'+g.cases.length+')':'Belum dicatat',done===g.cases.length?'info':'neutral'));
      });
      const hc=document.createElement('input');hc.type='checkbox';hc.style.cssText='width:18px;height:18px;margin:0';hc.title='Pilih semua yang tampil';hc.disabled=!canWrite;
      hc.onchange=()=>{groups.forEach((g,i)=>{if(cbs[i].disabled)return;cbs[i].checked=hc.checked;pending(g).forEach(x=>{if(hc.checked)picked[x.key]={k:'MHS',it:x};else delete picked[x.key];});});renderRec();};
      t.querySelector('thead th').appendChild(hc);t.querySelectorAll('thead th')[1].style.textAlign='center';
      const wr=el('div','table-wrap');wr.appendChild(t);return wr;
    }
    function section(k){
      const sec=el('div');sec.style.marginTop='18px';const list=listOf(k);
      sec.appendChild(el('h4',null,TMN_LABEL[k]+' ('+(k==='MHS'?data.ringkasan.mhsUnik+' mahasiswa, '+data.mhsTotal+' kasus':list.length)+')'));
      if(k==='MHS'&&data.ringkasan.mhsRisiko){const rk=data.ringkasan.mhsRisiko,ln=(lb,o)=>lb+': '+o.mahasiswa+' mahasiswa ('+o.kasus+' kasus)';
        const p=el('p','muted','Jumlah mahasiswa dihitung sekali per orang; kasus = mahasiswa x mata kuliah. Jenis risiko (satu kasus bisa memiliki beberapa jenis): '+[ln('Total nilai di bawah ambang',rk.total),ln('Nilai D/E',rk.grade),ln('CPMK di bawah ambang',rk.cpmk),ln('Sub-CPMK di bawah ambang (informasi)',rk.sub)].join('; ')+'.');p.style.margin='4px 0 8px';sec.appendChild(p);}
      if(!list.length){sec.appendChild(el('p','muted',k==='RPS'?'Semua mata kuliah pada periode ini sudah melampirkan RPS.':k==='NILAI'?'Semua kelas pada periode ini sudah lengkap input nilainya.':k==='CPL'?'Seluruh CPL yang sudah terukur berada pada atau di atas nilai ambang (atau belum ada nilai).':k==='MHS'?'Tidak ada mahasiswa yang perlu bantuan pada periode ini (atau belum ada nilai).':'Tidak ada yang di bawah nilai ambang pada periode ini (atau belum ada nilai).'));return sec;}
      if(k==='RPS')sec.appendChild(selTable(k,['Kode','Mata kuliah','SKS','Tahun akademik','Semester','Dosen PJMK'],list.map(x=>[x.kode,x.nama,x.sks,x.ta,x.semester,x.pjmk||'(belum ada PJMK)']),list));
      else if(k==='NILAI')sec.appendChild(selTable(k,['Kode','Mata kuliah','Semester','Dosen PJMK','Progres','Kelas belum lengkap','Mhs'],list.map(x=>[x.kode,x.nama,x.semester,x.pjmk||'—',x.progress+'%',x.kelasBelum+' dari '+x.kelas,x.mahasiswa]),list));
      else if(k==='CPL'){
        sec.appendChild(selTable(k,['CPL','Deskripsi','Bobot','Capaian','Ambang','Mata kuliah pendukung dengan capaian terendah'],list.map(x=>[x.kode,x.deskripsi,x.bobot===null?'—':fmt2(x.bobot)+'%',fmt2(x.capaian),data.threshold,x.mk.length?x.mk.map(m=>m.kode+' ('+fmt2(m.capaian)+')').join(', '):'—']),list));
        sec.appendChild(el('p','muted','Capaian CPL adalah rata-rata tertimbang bobot dari seluruh mata kuliah pendukung pada periode terpilih, sama dengan menu Ketercapaian CPL.'));
      }
      else if(k==='CPMK'||k==='SUB'){
        const lbl=k==='CPMK'?'CPMK':'Sub-CPMK';
        sec.appendChild(selTable(k,['Kode','Mata kuliah','Dosen PJMK','Mhs',lbl+' di bawah ambang','Terendah'],list.map(x=>[x.kode,x.nama,x.pjmk||'—',x.mahasiswa,tmnList(x.bawah)+' — '+x.bawah.length+' dari '+x.total,fmt2(x.terendah)]),list));
        sec.appendChild(el('p','muted','Capaian adalah rata-rata seluruh mahasiswa yang sudah dinilai pada mata kuliah tersebut. Urutan dari capaian terendah.'));
      }else{
        const bar2=el('div','form-grid');const qW=field('Cari mahasiswa / mata kuliah','tmnQ','text',mhsView.q),vW=field('Tampilan daftar','tmnVw','select');bar2.append(qW,vW);sec.appendChild(bar2);
        const vs=vW.querySelector('select');vs.add(new Option('Per mahasiswa (satu baris per orang)','mhs'));vs.add(new Option('Per kasus (mahasiswa x mata kuliah)','kasus'));vs.value=mhsView.group?'mhs':'kasus';
        const holder=el('div');sec.appendChild(holder);
        const draw=()=>{
          holder.textContent='';const q=mhsView.q.trim().toLowerCase();
          const hit=x=>!q||(x.nim+' '+x.nama+' '+x.kode+' '+x.mk).toLowerCase().indexOf(q)>=0;
          if(mhsView.group){
            const nimOk={};list.forEach(x=>{if(hit(x))nimOk[x.nim]=true;});
            const gm={},gl=[];list.forEach(x=>{if(!nimOk[x.nim])return;let g=gm[x.nim];if(!g){g=gm[x.nim]={nim:x.nim,nama:x.nama,angkatan:x.angkatan,cases:[]};gl.push(g);}g.cases.push(x);});
            const vis=gl.slice(0,mhsView.n);
            holder.appendChild(selGroupTable(vis));
            holder.appendChild(el('p','muted','Menampilkan '+vis.length+' dari '+gl.length+' mahasiswa ('+gl.reduce((a,g)=>a+g.cases.length,0)+' kasus)'+(data.mhsTerpotong?' (daftar dibatasi '+list.length+' kasus teratas dari '+data.mhsTotal+'; persempit periode untuk melihat sisanya)':'')+'. Satu baris = satu mahasiswa; mencentang baris memilih semua mata kuliah bermasalahnya. Status = tertinggi dari kasus mahasiswa tersebut. Mahasiswa tanpa nilai tidak dihitung.'));
            if(gl.length>vis.length){const more=mkBtn('Tampilkan '+Math.min(200,gl.length-vis.length)+' berikutnya','secondary-btn');more.onclick=()=>{mhsView.n+=200;draw();};holder.appendChild(more);}
            return;
          }
          const f=list.filter(hit);
          const vis=f.slice(0,mhsView.n);
          holder.appendChild(selTable('MHS',['NIM','Nama','Mata kuliah','Semester','Kelas','CPMK di bawah ambang','Sub-CPMK di bawah ambang','Total','Huruf'],vis.map(x=>[x.nim,x.nama,x.kode+' - '+x.mk,x.semester,x.kelas,tmnList(x.cpmkBawah),tmnList(x.subBawah),fmt2(x.total),x.grade+(x.gradeBuruk?' ⚠':'')]),vis));
          const info=el('p','muted','Menampilkan '+vis.length+' dari '+f.length+' kasus'+(data.mhsTerpotong?' (daftar dibatasi '+list.length+' kasus teratas dari '+data.mhsTotal+'; persempit periode untuk melihat sisanya)':'')+'. Mahasiswa tanpa nilai tidak dihitung. Huruf ⚠ = D atau E.');holder.appendChild(info);
          if(f.length>vis.length){const more=mkBtn('Tampilkan '+Math.min(200,f.length-vis.length)+' berikutnya','secondary-btn');more.onclick=()=>{mhsView.n+=200;draw();};holder.appendChild(more);}
        };
        vs.onchange=()=>{mhsView.group=vs.value==='mhs';mhsView.n=200;draw();};
        qW.querySelector('input').addEventListener('input',e=>{mhsView.q=e.target.value;mhsView.n=200;draw();});
        draw();
      }
      return sec;
    }
    function renderBody(){
      body.textContent='';if(!data)return;
      const on=TMN_KAT.filter(x=>active[x.k]);
      if(!on.length){body.appendChild(el('p','muted','Centang minimal satu jenis temuan untuk ditampilkan.'));return;}
      on.forEach(x=>body.appendChild(section(x.k)));
      if(on.some(x=>x.k==='CPMK'||x.k==='SUB'||x.k==='MHS'))body.appendChild(el('p','muted','Keterangan risiko. CPMK/Sub-CPMK: tinggi bila capaian terendah lebih dari 10 poin di bawah ambang '+data.threshold+' atau separuh item atau lebih di bawah ambang; sedang bila selisihnya lebih kecil. Mahasiswa: tinggi bila nilai D/E atau 3 CPMK/Sub-CPMK atau lebih di bawah ambang; sedang bila nilai C- atau 1–2 CPMK/Sub-CPMK di bawah ambang.'));
    }
    /* ---- Rekomendasi & penyimpanan ---- */
    function buildItems(){
      const out=[],thr=data.threshold;
      const pic=(k,it,dflt)=>cfg[k].pic.trim()||it.pjmk||dflt;
      const rt=(k,it,masalah,dflt)=>({masalah:masalah,rencana:cfg[k].rencana.trim(),pic:pic(k,it,dflt),dueDate:cfg[k].due});
      pickedBy('RPS').forEach(it=>{const m='RPS mata kuliah '+tmnMk(it)+' ('+tmnPer(it)+') belum dilampirkan.';
        out.push({kategori:'RPS',mkId:it.mkId,semId:it.semId,title:'RPS belum dilampirkan: '+it.kode,analysis:m+(it.pjmk?' Dosen PJMK: '+it.pjmk+'.':' Mata kuliah belum memiliki Dosen PJMK aktif.'),actual:0,target:100,period:tmnPer(it),rtl:rt('RPS',it,m,'Ketua Program Studi')});});
      pickedBy('NILAI').forEach(it=>{const m='Input nilai '+tmnMk(it)+' ('+tmnPer(it)+'): '+it.status+', progres '+it.progress+'%.';
        out.push({kategori:'NILAI',mkId:it.mkId,semId:it.semId,title:'Nilai belum lengkap: '+it.kode+' ('+it.status+')',analysis:m+' '+it.kelasBelum+' dari '+it.kelas+' kelas belum lengkap ('+it.mahasiswa+' mahasiswa).',actual:it.progress,target:100,period:tmnPer(it),rtl:rt('NILAI',it,m,'Ketua Program Studi')});});
      const txt=sl=>{try{return sl.options[sl.selectedIndex].text;}catch(e){return '';}};
      const perLbl=txt(smSel)&&smSel.value?txt(smSel):(taSel.value?txt(taSel):'Semua periode');
      pickedBy('CPL').forEach(it=>{const m='Capaian '+it.kode+' sebesar '+fmt2(it.capaian)+' berada di bawah nilai ambang '+thr+'.'+(it.mk.length?' Mata kuliah pendukung dengan capaian terendah: '+it.mk.map(x=>x.kode+' ('+fmt2(x.capaian)+')').join(', ')+'.':'');
        out.push({kategori:'CPL',kode:it.kode,scope:it.scope,semId:it.semId||'',title:'Capaian '+it.kode+' di bawah nilai ambang',analysis:m+(it.deskripsi?' '+it.kode+': '+it.deskripsi+'.':''),actual:it.capaian,target:thr,period:perLbl,rtl:rt('CPL',it,m,'Ketua Program Studi')});});
      ['CPMK','SUB'].forEach(k=>pickedBy(k).forEach(it=>{const lbl=k==='CPMK'?'CPMK':'Sub-CPMK';
        const m=lbl+' di bawah nilai ambang '+thr+' pada '+tmnMk(it)+' ('+tmnPer(it)+'): '+tmnList(it.bawah)+'.';
        out.push({kategori:k,mkId:it.mkId,semId:it.semId,title:lbl+' di bawah ambang: '+it.kode,analysis:m+' '+it.bawah.length+' dari '+it.total+' '+lbl+' belum tercapai; capaian adalah rata-rata '+it.mahasiswa+' mahasiswa yang dinilai.',actual:it.terendah,target:thr,period:tmnPer(it),rtl:rt(k,it,m,'Ketua Program Studi')});}));
      const mh=pickedBy('MHS');
      if(mhsView.mode==='satu'){
        mh.forEach(it=>{const m=tmnMk({kode:it.kode,nama:it.mk})+' ('+tmnPer(it)+'), kelas '+it.kelas+': '+it.nama+' ('+it.nim+') total '+fmt2(it.total)+' (huruf '+it.grade+'). CPMK di bawah ambang: '+tmnList(it.cpmkBawah)+'. Sub-CPMK di bawah ambang: '+tmnList(it.subBawah)+'.'+(it.gradeBuruk?' Nilai huruf '+it.grade+' (D/E).':'');
          out.push({kategori:'MHS',mkId:it.mkId,semId:it.semId,nim:it.nim,title:'Mahasiswa '+it.nama+' ('+it.nim+') perlu bantuan pada '+it.kode,analysis:m+' Nilai ambang '+thr+'.',actual:Math.round(it.total*100)/100,target:thr,period:tmnPer(it),rtl:rt('MHS',it,m,'Dosen pengampu / Pembimbing Akademik')});});
      }else{
        const g={};mh.forEach(it=>{const k=it.mkId+'|'+it.semId;(g[k]||(g[k]=[])).push(it);});
        Object.keys(g).forEach(k=>{const a=g[k],f=a[0],cnt={};let mutu=0,sum=0;
          a.forEach(it=>{it.cpmkBawah.concat(it.subBawah).forEach(c=>{cnt[c.kode]=(cnt[c.kode]||0)+1;});if(it.gradeBuruk)mutu++;sum+=it.total;});
          const cntText=Object.keys(cnt).sort().map(c=>c+': '+cnt[c]+' mhs').join('; ');
          let names=a.slice(0,15).map(it=>it.nama+' ('+it.nim+', '+it.grade+')').join('; ');if(a.length>15)names+='; dan '+(a.length-15)+' lainnya';
          const m=a.length+' mahasiswa pada '+tmnMk({kode:f.kode,nama:f.mk})+' ('+tmnPer(f)+') perlu bantuan.';
          out.push({kategori:'MHS',mkId:f.mkId,semId:f.semId,nim:'',title:a.length+' mahasiswa perlu bantuan pada '+f.kode,
            analysis:m+' Nilai D/E: '+mutu+' mahasiswa.'+(cntText?' CPMK/Sub-CPMK di bawah ambang '+thr+': '+cntText+'.':'')+' Daftar: '+names+'. Capaian aktual = rata-rata total mahasiswa tersebut.',
            actual:Math.round(sum/a.length*100)/100,target:thr,period:tmnPer(f),rtl:rt('MHS',f,m,'Dosen pengampu / Pembimbing Akademik')});});
      }
      return out;
    }
    function renderRec(){
      recBox.textContent='';
      if(!canWrite){if(data)recBox.appendChild(el('p','muted','Mode lihat saja. Pemilihan temuan dan penyusunan rekomendasi tindak lanjut dilakukan oleh UPM. Hasilnya dapat Anda pantau di menu Hasil Tindak Lanjut.'));return;}
      const total=Object.keys(picked).length;
      if(!data||!total){if(data)recBox.appendChild(el('p','muted','Centang temuan di atas untuk menyusun rekomendasi tindak lanjut.'));return;}
      recBox.appendChild(el('h4',null,'Rekomendasi tindak lanjut'));
      recBox.appendChild(el('p','muted','Rekomendasi disusun otomatis per jenis temuan dan dapat disunting. PIC dikosongkan = otomatis Dosen PJMK mata kuliah (atau Ketua Program Studi bila belum ada PJMK). Masalah pada tiap RTL diisi otomatis dari data temuan.'));
      TMN_KAT.forEach(x=>{
        const n=pickedBy(x.k).length;if(!n)return;
        const card=el('div');card.style.cssText='border:1px solid #cbd5e1;border-radius:12px;padding:12px 14px;margin:10px 0';
        card.appendChild(el('strong',null,x.label+' — '+n+' dipilih'));
        const g=el('div','form-grid');g.style.marginTop='8px';
        const pW=field('PIC (opsional)','tmnPic'+x.k,'text',cfg[x.k].pic);pW.querySelector('input').placeholder='Kosong = Dosen PJMK mata kuliah';
        const dW=field('Target waktu','tmnDue'+x.k,'date',cfg[x.k].due);
        pW.querySelector('input').addEventListener('input',e=>{cfg[x.k].pic=e.target.value;});dW.querySelector('input').addEventListener('input',e=>{cfg[x.k].due=e.target.value;});
        g.append(pW,dW);card.appendChild(g);
        const lb=el('label',null,'Rencana perbaikan (berlaku untuk semua temuan jenis ini)');lb.style.cssText='display:block;margin-top:8px';card.appendChild(lb);
        const ta=document.createElement('textarea');ta.rows=5;ta.maxLength=1500;ta.style.cssText='width:100%';ta.value=cfg[x.k].rencana;ta.addEventListener('input',()=>{cfg[x.k].rencana=ta.value;});card.appendChild(ta);
        if(x.k==='MHS'){
          const mW=field('Bentuk pencatatan','tmnMode','select');const ms=mW.querySelector('select');mW.style.marginTop='8px';
          ms.add(new Option('Satu temuan ringkasan per mata kuliah (disarankan bila banyak mahasiswa)','ringkas'));ms.add(new Option('Satu temuan per mahasiswa','satu'));ms.value=mhsView.mode;
          ms.onchange=()=>{mhsView.mode=ms.value;renderRec();};card.appendChild(mW);
        }
        recBox.appendChild(card);
      });
      const items=buildItems();
      const act2=el('div','form-actions');
      const save=mkBtn('Catat '+items.length+' temuan & buat rencana tindak lanjut','primary-btn');
      const clr=mkBtn('Kosongkan pilihan','secondary-btn');act2.append(save,clr);recBox.appendChild(act2);
      if(items.length>100)recBox.appendChild(el('p','muted','Maksimal 100 temuan per sekali simpan. Kurangi pilihan atau gunakan bentuk ringkasan per mata kuliah.'));
      clr.onclick=()=>{Object.keys(picked).forEach(k=>delete picked[k]);renderBody();renderRec();};
      save.onclick=()=>{
        const bad=items.find(i=>!i.rtl.rencana||!i.rtl.pic);if(bad){showToast('Rencana perbaikan dan PIC wajib terisi.');return;}
        if(items.length>100){showToast('Maksimal 100 temuan per sekali simpan.');return;}
        save.disabled=true;save.textContent='Menyimpan...';msgBox.textContent='';
        callServer('apiCreateTemuanBatch',[sessionToken,{items:items}],r=>{
          msgBox.textContent='';msgBox.appendChild(document.createTextNode(r.message+' '));
          const go=mkBtn('Buka Hasil Tindak Lanjut','secondary-btn');go.onclick=()=>tmnGoMenu('Hasil Tindak Lanjut');msgBox.appendChild(go);
          showToast(r.message);Object.keys(picked).forEach(k=>delete picked[k]);load(true);
        },e=>{save.disabled=false;save.textContent='Catat '+items.length+' temuan & buat rencana tindak lanjut';msgBox.textContent=serverError(e);});
      };
    }
    function load(keepMsg){
      const my=++seq;if(!keepMsg)msgBox.textContent='';body.textContent='Memuat temuan...';recBox.textContent='';
      const f=ready?{tahunAkademikId:taSel.value,semId:smSel.value,mhsStatus:stSel.value,mhsAngkatan:angSel.value}:{init:true};
      callServer('apiGetTemuanEvaluasi',[sessionToken,f],d=>{
        if(my!==seq)return;
        if(!ready){tmnFillTa(taSel,d.tahunAkademik,d.tahunAkademikAktifId);taSel.value=d.filter.tahunAkademikId||'';semAll=d.semester||[];tmnFillSem(taSel,smSel,semAll,d.filter.semId);(d.angkatan||[]).forEach(a=>angSel.add(new Option(a,a)));ready=true;}
        data=d;renderSummary();renderChips();renderBody();renderRec();
      },e=>{if(my===seq)body.textContent=serverError(e);});
    }
    taSel.addEventListener('change',()=>{tmnFillSem(taSel,smSel,semAll,'');Object.keys(picked).forEach(k=>delete picked[k]);load();});
    smSel.addEventListener('change',()=>{Object.keys(picked).forEach(k=>delete picked[k]);load();});
    [stSel,angSel].forEach(s=>s.addEventListener('change',()=>{Object.keys(picked).forEach(k=>delete picked[k]);load();}));
    refresh.onclick=()=>load();
    ex.onclick=()=>{
      if(!data){showToast('Data belum dimuat.');return;}
      const sheets=[];
      if(active.RPS)sheets.push({name:'RPS Belum Ada',rows:[['Kode','Mata Kuliah','SKS','Tahun Akademik','Semester','Dosen PJMK']].concat(data.rps.map(x=>[x.kode,x.nama,x.sks,x.ta,x.semester,x.pjmk]))});
      if(active.NILAI)sheets.push({name:'Belum Input Nilai',rows:[['Kode','Mata Kuliah','Semester','Dosen PJMK','Kondisi','Progres (%)','Kelas belum lengkap','Total kelas','Mahasiswa']].concat(data.nilai.map(x=>[x.kode,x.nama,x.semester,x.pjmk,x.status,x.progress,x.kelasBelum,x.kelas,x.mahasiswa]))});
      if(active.CPL)sheets.push({name:'CPL Rendah',rows:[['CPL','Deskripsi','Bobot (%)','Capaian','Nilai ambang','Mata kuliah pendukung terendah']].concat(data.cpl.map(x=>[x.kode,x.deskripsi,x.bobot,x.capaian,data.threshold,x.mk.map(m=>m.kode+' ('+m.capaian+')').join(', ')]))});
      if(active.CPMK)sheets.push({name:'CPMK Rendah',rows:[['Kode','Mata Kuliah','Semester','Dosen PJMK','Mahasiswa','CPMK di bawah ambang','Terendah','Nilai ambang']].concat(data.cpmk.map(x=>[x.kode,x.nama,x.semester,x.pjmk,x.mahasiswa,tmnList(x.bawah),x.terendah,data.threshold]))});
      if(active.SUB)sheets.push({name:'Sub-CPMK Rendah',rows:[['Kode','Mata Kuliah','Semester','Dosen PJMK','Mahasiswa','Sub-CPMK di bawah ambang','Terendah','Nilai ambang']].concat(data.sub.map(x=>[x.kode,x.nama,x.semester,x.pjmk,x.mahasiswa,tmnList(x.bawah),x.terendah,data.threshold]))});
      if(active.MHS)sheets.push({name:'Mahasiswa Perlu Bantuan',rows:[['NIM','Nama','Angkatan','Kode MK','Mata Kuliah','Semester','Kelas','CPMK di bawah ambang','Sub-CPMK di bawah ambang','Total','Huruf']].concat(data.mhs.map(x=>[x.nim,x.nama,x.angkatan,x.kode,x.mk,x.semester,x.kelas,tmnList(x.cpmkBawah),tmnList(x.subBawah),x.total,x.grade]))});
      if(!sheets.length){showToast('Pilih minimal satu jenis temuan.');return;}
      exportXlsx('temuan_evaluasi.xlsx',sheets);
    };
    load();
  }

  /* ---------- BLOK RTL BERSAMA: pelaksana mengisi sampai Selesai, UPM hanya memverifikasi ---------- */
  function tmnStTone(s){const t=String(s).toLowerCase();return t==='terverifikasi'?'ok':(t==='belum ada rtl'||t==='belum dilaksanakan')?'bad':(t==='menunggu verifikasi'||t==='selesai'||t==='diperiksa kaprodi'||t==='menunggu pemeriksaan kaprodi')?'info':'warn';}
  function tmnRtlBlock(x,onDone){
    const row=el('div');row.style.cssText='border-top:1px dashed #cbd5e1;padding:10px 0';
    const head=el('div');head.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center';
    head.appendChild(tmnBadge(x.status,tmnStTone(x.status)));
    if(x.status==='Dalam Proses'&&x.catatanKaprodi)head.appendChild(tmnBadge('Dikembalikan Ketua Prodi','warn'));
    if(x.status==='Dalam Proses'&&x.catatanUpm)head.appendChild(tmnBadge('Dikembalikan UPM','warn'));
    if(x.terlambat)head.appendChild(tmnBadge('Terlambat '+x.hari+' hari','bad'));
    head.appendChild(el('span','muted','PIC: '+x.pic+(x.target?' • Target: '+x.target:'')));row.appendChild(head);
    const t=el('p',null,'Masalah: '+(x.masalah||'—'));t.style.margin='6px 0 2px';row.appendChild(t);
    const t2=el('p',null,'Rencana: '+(x.rencana||'—'));t2.style.cssText='margin:2px 0;white-space:pre-line';row.appendChild(t2);
    [['Catatan Ketua Prodi',x.catatanKaprodi],['Catatan UPM',x.catatanUpm]].forEach(a=>{if(a[1]){const c=el('p',null,a[0]+': '+a[1]);c.style.cssText='margin:6px 0;white-space:pre-line;color:#b42318;font-weight:600';row.appendChild(c);}});
    const peran=x.peran||'LIHAT';
    const call=(st,h,u,c,btn)=>{btn.disabled=true;callServer('apiUpdateObeRtlV2',[sessionToken,x.id,st,h,u,c||''],r=>{showToast(r.message);if(onDone)onDone();},e=>{btn.disabled=false;showToast(serverError(e));});};
    if(peran==='ISI'&&x.status!=='Terverifikasi'&&x.status!=='Diperiksa Kaprodi'){
      const g=el('div','form-grid');g.style.marginTop='6px';
      const sel=document.createElement('select');['Belum Dilaksanakan','Dalam Proses','Selesai'].forEach(v=>sel.add(new Option(v,v)));
      sel.value=(x.status==='Dalam Proses'||x.status==='Selesai')?x.status:'Belum Dilaksanakan';
      const hasil=document.createElement('textarea');hasil.rows=3;hasil.maxLength=2000;hasil.placeholder='Uraikan hasil pelaksanaan';hasil.value=x.hasil||'';hasil.style.width='100%';
      const bukti=document.createElement('input');bukti.type='text';bukti.maxLength=500;bukti.placeholder='https://drive.google.com/...';bukti.value=x.bukti||'';bukti.style.width='100%';
      const wS=el('div');wS.append(el('label',null,'Status'),sel);const wH=el('div');wH.append(el('label',null,'Hasil realisasi'),hasil);const wB=el('div');wB.append(el('label',null,'Tautan bukti'),bukti);
      g.append(wS,wH,wB);row.appendChild(g);
      row.appendChild(el('p','muted','Status "Selesai" memerlukan hasil realisasi dan tautan bukti, '+(x.perluPeriksa?'lalu Ketua Prodi memeriksa dan UPM memverifikasi.':'lalu UPM memverifikasi.')));
      const save=mkBtn('Simpan','table-save');save.style.marginTop='6px';
      save.onclick=()=>{
        const st=sel.value,h=hasil.value.trim(),u=bukti.value.trim();
        if(st==='Selesai'&&!h){showToast('Hasil realisasi wajib diisi untuk status Selesai.');hasil.focus();return;}
        if(st==='Selesai'&&!u){showToast('Tautan bukti wajib diisi untuk status Selesai.');bukti.focus();return;}
        if(u&&!/^https?:\/\/\S+$/i.test(u)){showToast('Tautan bukti harus diawali http:// atau https://.');bukti.focus();return;}
        call(st,h,u,'',save);
      };
      row.appendChild(save);return row;
    }
    if(x.hasil){const h1=el('p',null,'Hasil realisasi: '+x.hasil);h1.style.cssText='margin:2px 0;white-space:pre-line';row.appendChild(h1);}
    if(x.bukti){const p2=el('p',null,'Bukti: ');const a2=el('a',null,x.bukti);a2.href=x.bukti;a2.target='_blank';a2.rel='noopener';p2.appendChild(a2);p2.style.margin='2px 0';row.appendChild(p2);}
    if(peran==='ISI'&&x.status==='Terverifikasi')row.appendChild(el('p','muted','Sudah terverifikasi UPM dan dikunci. Bila perlu diubah, minta UPM mengembalikannya ke Dalam Proses.'));
    if(peran==='ISI'&&x.status==='Diperiksa Kaprodi')row.appendChild(el('p','muted','Sudah diperiksa Ketua Prodi dan menunggu verifikasi UPM. Bila perlu diubah, minta dikembalikan ke Dalam Proses.'));
    const canVer=peran==='VERIFIKASI'&&(x.status==='Selesai'||x.status==='Diperiksa Kaprodi'||x.status==='Terverifikasi');
    const canChk=peran==='PERIKSA'&&(x.status==='Selesai'||x.status==='Diperiksa Kaprodi');
    if(canVer||canChk){
      const box=el('div');box.style.marginTop='8px';
      if(canVer&&x.perluPeriksa&&x.status==='Selesai')box.appendChild(el('p','muted','Menunggu pemeriksaan Ketua Prodi. UPM dapat memverifikasi setelah RTL berstatus Diperiksa Kaprodi.'));
      const cat=document.createElement('textarea');cat.rows=2;cat.maxLength=1000;cat.style.width='100%';cat.placeholder='Catatan untuk pelaksana (wajib bila dikembalikan ke Dalam Proses)';
      box.appendChild(cat);
      const acts=el('div','form-actions');acts.style.marginTop='6px';
      if(canChk&&x.status==='Selesai'){const ok=mkBtn('✓ Sesuai — teruskan ke UPM','table-save');ok.onclick=()=>call('Diperiksa Kaprodi','','','',ok);acts.appendChild(ok);}
      if(canVer&&x.status===(x.perluPeriksa?'Diperiksa Kaprodi':'Selesai')){const ok=mkBtn('✓ Terima — Terverifikasi','table-save');ok.onclick=()=>call('Terverifikasi','','','',ok);acts.appendChild(ok);}
      const back=mkBtn(x.status==='Terverifikasi'?'Buka kembali ke Dalam Proses':'Kembalikan ke Dalam Proses','secondary-btn');
      back.onclick=()=>{const c=cat.value.trim();if(!c){showToast('Catatan wajib diisi saat dikembalikan ke Dalam Proses.');cat.focus();return;}call('Dalam Proses','','',c,back);};
      acts.appendChild(back);box.appendChild(acts);row.appendChild(box);
    }
    return row;
  }
  /* ---------- TAMPILAN TEMUAN MUTU YANG MUDAH DIPAHAMI (kartu ringkas, alur status, tenggat, tindakan) ---------- */
  const TMN_BULAN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  const TMN_SELESAI_RTL=['Selesai','Diperiksa Kaprodi','Terverifikasi'];
  const TMN_LANGKAH=['RTL dibuat','Pelaksanaan','Pemeriksaan Kaprodi','Verifikasi UPM','Tuntas'];
  const TMN_POSISI={'Belum ada RTL':0,'Belum dilaksanakan':1,'Dalam proses':1,'Menunggu pemeriksaan Kaprodi':2,'Menunggu verifikasi':3,'Terverifikasi':4};
  function tmnTgl(s){const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(s||''));return m?(+m[3])+' '+TMN_BULAN[+m[2]-1]+' '+m[1]:(s?String(s):'—');}
  function tmnHariKe(s){const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(s||''));if(!m)return null;const d=new Date(+m[1],+m[2]-1,+m[3]),t=new Date();t.setHours(0,0,0,0);return Math.round((d.getTime()-t.getTime())/86400000);}
  function tmnDeriveStatus(rl,pel){
    rl=rl||[];if(!rl.length)return 'Belum ada RTL';
    if(rl.every(x=>x.status==='Terverifikasi'))return 'Terverifikasi';
    if(rl.every(x=>TMN_SELESAI_RTL.indexOf(x.status)>=0))return (pel==='Dosen PJMK'&&rl.some(x=>x.status==='Selesai'))?'Menunggu pemeriksaan Kaprodi':'Menunggu verifikasi';
    if(rl.some(x=>x.status!=='Belum Dilaksanakan'))return 'Dalam proses';
    return 'Belum dilaksanakan';
  }
  function tmnMyRole(){return (appData&&appData.user&&appData.user.role)||'';}
  /* Apakah temuan ini menunggu tindakan pengguna yang sedang login? */
  function tmnNeedsMe(r){
    const role=tmnMyRole(),s=r.status,sendiri=r.pelaksana==='Ketua Prodi',jalan=(s==='Belum dilaksanakan'||s==='Dalam proses');
    if(role==='UPM')return s==='Belum ada RTL'||s==='Menunggu verifikasi';
    if(role==='KAPRODI')return s==='Menunggu pemeriksaan Kaprodi'||(sendiri&&jalan);
    if(role==='DOSEN')return jalan;
    return false;
  }
  function tmnMenunggu(r){
    const s=r.status,pel=r.pelaksana==='Ketua Prodi'?'Ketua Prodi':'Dosen PJMK';
    if(s==='Belum ada RTL')return 'Menunggu rencana tindak lanjut (RTL) dibuat oleh UPM';
    if(s==='Belum dilaksanakan')return 'Menunggu '+pel+' mulai melaksanakan RTL';
    if(s==='Dalam proses')return 'RTL sedang dilaksanakan oleh '+pel;
    if(s==='Menunggu pemeriksaan Kaprodi')return 'Menunggu pemeriksaan Ketua Prodi';
    if(s==='Menunggu verifikasi')return 'Menunggu verifikasi UPM';
    if(s==='Terverifikasi')return 'Tuntas dan sudah diverifikasi UPM';
    return s||'';
  }
  function tmnNextDue(r){let best='';(r.rtl||[]).forEach(x=>{if(x.target&&TMN_SELESAI_RTL.indexOf(x.status)<0&&(!best||x.target<best))best=x.target;});return best;}
  function tmnEdgeColor(r){return r.status==='Terverifikasi'?'#14a38a':(r.terlambat?'#dc2626':(tmnNeedsMe(r)?'#f59e0b':'#3b82f6'));}
  function tmnCapaian(r){
    const k=r.kategori||'';if(k==='RPS'||k==='MHS'||/rps/i.test(r.kind||''))return '';
    const a=parseFloat(r.aktual),t=parseFloat(r.target);if(!isFinite(a))return '';
    return 'Capaian saat ini '+fmt2(a)+'%'+(isFinite(t)?' dari target '+fmt2(t)+'%':'')+'.';
  }
  function tmnStepper(r){
    const cur=TMN_POSISI[r.status];
    const wrap=el('div');wrap.style.cssText='display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center;margin:8px 0 6px';
    const list=[];TMN_LANGKAH.forEach((n,i)=>{if(i===2&&r.pelaksana==='Ketua Prodi')return;list.push([i,n]);});
    list.forEach((it,k)=>{
      const i=it[0],done=cur!==undefined&&(i<cur||cur===4),now=(cur!==undefined&&i===cur&&cur!==4);
      const chip=el('span',null,(done?'✓ ':'')+it[1]);
      chip.style.cssText='font-size:11.5px;padding:3px 9px;border-radius:999px;white-space:nowrap;'+(done?'background:#D9F3EF;color:#0b6b5e':now?'background:#17365D;color:#fff;font-weight:700':'background:#f1f5f9;color:#94a3b8');
      wrap.appendChild(chip);
      if(k<list.length-1){const ar=el('span',null,'›');ar.style.color='#cbd5e1';wrap.appendChild(ar);}
    });
    return wrap;
  }
  function tmnFindingHead(r){
    const box=el('div'),need=tmnNeedsMe(r);
    const t=el('div');t.style.cssText='display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;justify-content:space-between';
    const ttl=el('strong',null,(r.kategori&&TMN_LABEL[r.kategori]?TMN_LABEL[r.kategori]:(r.kind||'Temuan'))+' — '+(r.mk||'Capaian program studi'));
    ttl.style.cssText='font-size:15px;color:#17365D;line-height:1.35;flex:1 1 260px';
    t.append(ttl,tmnBadge(r.status,tmnStTone(r.status)));box.appendChild(t);
    box.appendChild(tmnStepper(r));
    const mn=el('p',null,(need?'Perlu tindakan Anda — ':'')+tmnMenunggu(r));
    mn.style.cssText='margin:6px 0 4px;font-weight:650;color:'+(need?'#b45309':'#334155');box.appendChild(mn);
    const meta=el('div');meta.style.cssText='display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;font-size:13px;color:#64748b';
    const due=tmnNextDue(r);
    if(due){
      const d=tmnHariKe(due);let tone='info';
      if(d!==null&&d<0)tone='bad';else if(d!==null&&d<=7)tone='warn';
      meta.appendChild(tmnBadge('Tenggat '+tmnTgl(due)+(d===null?'':' · '+(d>0?d+' hari lagi':d===0?'hari ini':'terlambat '+(-d)+' hari')),tone));
    }
    const pic=(r.rtl&&r.rtl[0]&&r.rtl[0].pic)||'';
    const pj=el('span',null,'Pelaksana: '+(r.pelaksana==='Ketua Prodi'?'Ketua Prodi':'Dosen PJMK')+(pic?' — '+pic:''));
    pj.title='PJMK = Penanggung Jawab Mata Kuliah'+(pic?'. '+pic:'');
    pj.style.cssText='display:block;min-width:0;max-width:100%;flex:1 1 220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
    meta.appendChild(pj);box.appendChild(meta);return box;
  }
  /* Kartu temuan: ringkasan di atas, rincian dilipat (terbuka otomatis bila menunggu tindakan Anda). Pemanggil menambahkan RTL ke .body */
  function tmnCardShell(r){
    const card=el('div');card.style.cssText='border:1px solid #cbd5e1;border-left:5px solid '+tmnEdgeColor(r)+';border-radius:12px;padding:12px 14px;margin:10px 0';
    card.appendChild(tmnFindingHead(r));
    const dt=document.createElement('details');dt.style.marginTop='8px';dt.open=tmnNeedsMe(r);
    const sm=document.createElement('summary');sm.textContent='Rincian temuan dan rencana tindak lanjut';
    sm.style.cssText='cursor:pointer;color:#0b6b5e;font-weight:650;padding:4px 0';dt.appendChild(sm);
    const a=el('p',null,r.analisis||'—');a.style.cssText='margin:6px 0;white-space:pre-line';dt.appendChild(a);
    const cp=tmnCapaian(r);if(cp)dt.appendChild(el('p','muted',cp));
    if(r.dibuat)dt.appendChild(el('p','muted','Temuan dicatat pada '+tmnTgl(r.dibuat)+'.'));
    if(r.kondisi){const k=el('div');k.style.margin='4px 0';k.appendChild(tmnBadge(r.kondisi==='Masih ada'?'Temuan masih muncul pada data terkini':'Temuan sudah tidak muncul pada data terkini',r.kondisi==='Masih ada'?'warn':'ok'));dt.appendChild(k);}
    if(r.kondisi==='Sudah tidak muncul'&&r.status!=='Terverifikasi')dt.appendChild(el('p','muted','Periksa hasil RTL dan verifikasi bila bukti sudah lengkap.'));
    if(r.kondisi==='Masih ada'&&r.status==='Terverifikasi')dt.appendChild(el('p','muted','RTL sudah terverifikasi tetapi temuan masih muncul. Pertimbangkan mencatat temuan baru di menu Monitoring dan Evaluasi.'));
    card.appendChild(dt);return {card:card,body:dt};
  }
/* ---------- MONITORING TINDAK LANJUT: temuan + RTL + kondisi terkini ---------- */
  function renderRtlMonitoring(){
    const ui=moduleRoot('Hasil Tindak Lanjut','Memantau seluruh temuan evaluasi beserta rencana tindak lanjutnya: status pelaksanaan, keterlambatan, bukti, verifikasi, dan apakah temuan masih muncul pada data terkini. Temuan baru dibuat di menu Monitoring dan Evaluasi.');
    const bar=el('div','form-grid');
    const taW=field('Tahun Akademik','monTa','select'),smW=field('Semester','monSem','select'),kW=field('Jenis temuan','monKat','select'),sW=field('Status','monSt','select');
    bar.append(taW,smW,kW,sW);ui.panel.appendChild(bar);
    const taSel=taW.querySelector('select'),smSel=smW.querySelector('select'),kSel=kW.querySelector('select'),sSel=sW.querySelector('select');
    kSel.add(new Option('Semua jenis',''));TMN_KAT.forEach(x=>kSel.add(new Option(x.label,x.k)));kSel.add(new Option('Catatan manual (data lama)','MANUAL'));
    ['','Perlu tindakan saya','Terlambat','Belum ada RTL','Sedang berjalan','Belum dilaksanakan','Dalam proses','Menunggu pemeriksaan Kaprodi','Menunggu verifikasi','Terverifikasi'].forEach(v=>sSel.add(new Option(v||'Semua status',v)));
    const act=el('div','form-actions');const refresh=mkBtn('↻ Muat ulang','secondary-btn'),live=mkBtn('Cek kondisi terkini','secondary-btn'),ex=mkBtn('Unduh Excel','secondary-btn'),toEv=mkBtn('Ke Monitoring dan Evaluasi','secondary-btn');
    act.append(refresh,live,ex,toEv);ui.panel.appendChild(act);
    ui.panel.appendChild(el('p','muted','"Cek kondisi terkini" menghitung ulang apakah temuan otomatis (RPS, nilai, CPMK, Sub-CPMK, mahasiswa) masih muncul pada data saat ini. Temuan yang sudah tidak muncul dapat diverifikasi dan ditutup.'));
    ui.panel.appendChild(el('p','muted','Istilah: RTL = Rencana Tindak Lanjut • PJMK = Penanggung Jawab Mata Kuliah. Klik kartu angka di bawah untuk menyaring daftar temuan.'));
    const sumBox=el('div');ui.panel.appendChild(sumBox);
    const out=el('div');ui.panel.appendChild(out);
    const canWrite=tmnCanWrite();
    let data=null,seq=0,ready=false,semAll=[],cekLive=false;
    const stTone=tmnStTone;
    function visible(){
      if(!data)return[];
      return data.rows.filter(r=>{
        if(kSel.value==='MANUAL'&&r.otomatis)return false;
        if(kSel.value&&kSel.value!=='MANUAL'&&r.kategori!==kSel.value)return false;
        if(sSel.value==='Terlambat')return r.terlambat;
        if(sSel.value==='Perlu tindakan saya')return tmnNeedsMe(r);
        if(sSel.value==='Sedang berjalan')return r.status==='Belum dilaksanakan'||r.status==='Dalam proses';
        if(sSel.value&&r.status!==sSel.value)return false;
        return true;
      });
    }
    function summary(){
      sumBox.textContent='';if(!data)return;const r=data.ringkasan,p=r.perStatus||{};
      const g=el('div','stats-grid');
      const add=(label,val,icon,note,filter,grad)=>{
        const c=statCard(label,val,icon,note);if(grad)c.style.background=grad;
        c.style.cursor='pointer';c.title='Klik untuk menampilkan: '+label;if(sSel.value===filter)c.style.outline='3px solid #17365D';
        c.onclick=()=>{sSel.value=filter;show();out.scrollIntoView({behavior:'smooth',block:'start'});};g.appendChild(c);
      };
      const role=tmnMyRole(),perlu=data.rows.filter(tmnNeedsMe).length,telat=data.rows.filter(x=>x.terlambat).length;
      add('Total temuan',r.temuan,'▤',r.rtl+' rencana tindak lanjut (RTL)','','linear-gradient(135deg,#1e3a8a,#2563eb)');
      if(role==='UPM'||role==='KAPRODI')add('Perlu tindakan Anda',perlu,'!','menunggu aksi Anda','Perlu tindakan saya','linear-gradient(135deg,#b45309,#f59e0b)');
      add('Terlambat',telat,'⚑','temuan dengan RTL melewati tenggat','Terlambat','linear-gradient(135deg,#991b1b,#dc2626)');
      add('Belum ada RTL',r.tanpaRtl,'!','perlu dibuatkan RTL oleh UPM','Belum ada RTL','linear-gradient(135deg,#334155,#64748b)');
      add('Sedang berjalan',(p['Dalam proses']||0)+(p['Belum dilaksanakan']||0),'…','belum dimulai / sedang dilaksanakan','Sedang berjalan','linear-gradient(135deg,#1d4ed8,#3b82f6)');
      add('Menunggu pemeriksaan Ketua Prodi',p['Menunggu pemeriksaan Kaprodi']||0,'◔','RTL selesai, menunggu diperiksa','Menunggu pemeriksaan Kaprodi','linear-gradient(135deg,#5b21b6,#7c3aed)');
      add('Menunggu verifikasi UPM',p['Menunggu verifikasi']||0,'◔','sudah diperiksa, menunggu diverifikasi','Menunggu verifikasi','linear-gradient(135deg,#6d28d9,#8b5cf6)');
      add('Terverifikasi',r.tuntas,'✓','tuntas dan diverifikasi','Terverifikasi','linear-gradient(135deg,#047857,#14a38a)');
      if(data.cekLive)g.appendChild(statCard('Masih ada / sudah tidak muncul',r.masihAda+' / '+r.tidakMuncul,'◎','kondisi data terkini'));
      sumBox.appendChild(g);
    }
    function rtlRow(x){return tmnRtlBlock(x,()=>load(cekLive));}
    function addRtlForm(r){
      const wrap=el('div');wrap.style.marginTop='8px';
      const btn=mkBtn(r.rtl.length?'+ Tambah RTL':'+ Buat RTL untuk temuan ini','secondary-btn');wrap.appendChild(btn);
      const form=el('div');form.style.display='none';wrap.appendChild(form);
      btn.onclick=()=>{
        if(form.style.display==='none'){form.style.display='block';btn.textContent='Tutup form';}else{form.style.display='none';btn.textContent=r.rtl.length?'+ Tambah RTL':'+ Buat RTL untuk temuan ini';}
      };
      const g=el('div','form-grid');
      const iM=document.createElement('input'),iP=document.createElement('input'),iC=document.createElement('input'),iD=document.createElement('input');iD.type='date';
      [[iM,'Masalah'],[iP,'Rencana perbaikan'],[iC,'PIC/penanggung jawab'],[iD,'Target waktu']].forEach(a=>{const w=el('div');w.append(el('label',null,a[1]),a[0]);g.appendChild(w);});
      iM.value=(r.analisis||'').slice(0,300);form.appendChild(g);
      const sv=mkBtn('Simpan RTL','table-save');sv.style.marginTop='6px';form.appendChild(sv);
      sv.onclick=()=>{sv.disabled=true;callServer('apiCreateObeRtl',[sessionToken,{evaluationId:r.id,issue:iM.value,plan:iP.value,pic:iC.value,dueDate:iD.value}],x=>{showToast(x.message);load(cekLive);},e=>{sv.disabled=false;showToast(serverError(e));});};
      return wrap;
    }
    function findingCard(r){
      const sh=tmnCardShell(r);
      r.rtl.forEach(x=>sh.body.appendChild(rtlRow(x)));
      if(canWrite)sh.body.appendChild(addRtlForm(r));
      return sh.card;
    }
    function show(){
      out.textContent='';summary();const rows=visible();
      if(!data.rows.length){out.appendChild(el('p','muted','Belum ada temuan evaluasi pada periode ini. Buat temuan di menu Monitoring dan Evaluasi.'));return;}
      if(!rows.length){out.appendChild(el('p','muted','Tidak ada temuan yang sesuai filter.'));return;}
      const groups=[['Perlu tindakan Anda',[]],['Terlambat',[]],['Sedang berjalan',[]],['Terverifikasi',[]]];
      rows.forEach(r=>{(tmnNeedsMe(r)&&r.status!=='Terverifikasi'?groups[0]:(r.terlambat&&r.status!=='Terverifikasi'?groups[1]:(r.status==='Terverifikasi'?groups[3]:groups[2])))[1].push(r);});
      const dueKey=r=>tmnNextDue(r)||'9999-99-99';
      groups.forEach(g=>g[1].sort((a,b)=>dueKey(a)<dueKey(b)?-1:(dueKey(a)>dueKey(b)?1:0)));
      const top=el('div');top.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between';
      top.appendChild(el('p','muted','Menampilkan '+rows.length+' dari '+data.rows.length+' temuan, diurutkan menurut prioritas dan tenggat.'));
      const tg=mkBtn('Buka semua rincian','secondary-btn');let openAll=false;
      tg.onclick=()=>{openAll=!openAll;out.querySelectorAll('details').forEach(d=>{d.open=openAll;});tg.textContent=openAll?'Tutup semua rincian':'Buka semua rincian';};
      top.appendChild(tg);out.appendChild(top);
      groups.forEach(g=>{
        if(!g[1].length)return;
        const hd=el('h4',null,g[0]+' ('+g[1].length+')');hd.style.cssText='margin:18px 0 4px;color:#17365D;font-size:15px';out.appendChild(hd);
        g[1].forEach(r=>out.appendChild(findingCard(r)));
      });
    }
    function load(withLive){
      const my=++seq;cekLive=!!withLive;out.textContent=withLive?'Menghitung ulang kondisi terkini...':'Memuat monitoring...';
      const f={tahunAkademikId:ready?taSel.value:'',semId:ready?smSel.value:'',cekLive:!!withLive};
      callServer('apiGetMonitoringTemuan',[sessionToken,f],d=>{
        if(my!==seq)return;
        if(!ready){tmnFillTa(taSel,d.tahunAkademik,'');taSel.value='';semAll=d.semester||[];tmnFillSem(taSel,smSel,semAll,'');ready=true;}
        data=d;show();
      },e=>{if(my===seq)out.textContent=serverError(e);});
    }
    taSel.addEventListener('change',()=>{tmnFillSem(taSel,smSel,semAll,'');load(false);});smSel.addEventListener('change',()=>load(false));
    kSel.addEventListener('change',()=>{if(data)show();});sSel.addEventListener('change',()=>{if(data)show();});
    refresh.onclick=()=>load(cekLive);live.onclick=()=>load(true);toEv.onclick=()=>tmnGoMenu('Monitoring dan Evaluasi');
    ex.onclick=()=>{
      if(!data){showToast('Data belum dimuat.');return;}
      const rows=visible();
      exportXlsx('monitoring_tindak_lanjut.xlsx',[
        {name:'Temuan',rows:[['Jenis','Mata kuliah','Temuan','Aktual','Target','Status','Kondisi terkini','Tanggal']].concat(rows.map(r=>[r.kategori?TMN_LABEL[r.kategori]:(r.kind||'Manual'),r.mk,r.analisis,r.aktual,r.target,r.status,r.kondisi,r.dibuat]))},
        {name:'RTL',rows:[['Jenis','Mata kuliah','Masalah','Rencana','PIC','Target waktu','Status','Terlambat (hari)','Hasil realisasi','Bukti']].concat([].concat.apply([],rows.map(r=>r.rtl.map(x=>[r.kategori?TMN_LABEL[r.kategori]:(r.kind||'Manual'),r.mk,x.masalah,x.rencana,x.pic,x.target,x.status,x.hari,x.hasil,x.bukti]))))}
      ]);
    };
    load(false);
  }
  /* ---------- DOSEN PJMK: TEMUAN EVALUASI MUTU DARI UPM ---------- */
  function renderMyFindings(){
    const ui=moduleRoot('Temuan Evaluasi Mutu','Temuan evaluasi UPM untuk mata kuliah yang Anda ampu sebagai Dosen PJMK. Anda mengisi status pelaksanaan sampai "Selesai", hasil realisasi, dan tautan bukti; Ketua Prodi memeriksa, lalu UPM memverifikasi.');
    const wrap=el('div');ui.panel.appendChild(wrap);
    function load(){
      wrap.textContent='Memuat temuan evaluasi...';
      callServer('apiGetMyQualityFindings',[sessionToken],d=>{
        wrap.textContent='';
        if(!d.pjmk){wrap.appendChild(el('p','muted','Menu ini hanya untuk Dosen PJMK.'));return;}
        if(!d.rows.length){wrap.appendChild(el('p','muted','Belum ada temuan evaluasi dari UPM untuk mata kuliah Anda.'));return;}
        const items=d.rows.map(e=>{const rl=e.rtl||[];return {kategori:'',kind:e.kind||'Temuan',mk:e.mk,dibuat:e.created,analisis:e.analysis,aktual:e.actual,target:e.target,rtl:rl,pelaksana:'Dosen PJMK',status:tmnDeriveStatus(rl,'Dosen PJMK'),terlambat:rl.some(x=>x.terlambat)};});
        const dueKey=r=>tmnNextDue(r)||'9999-99-99',rank=r=>tmnNeedsMe(r)?0:(r.status==='Terverifikasi'?2:1);
        items.sort((a,b)=>rank(a)-rank(b)||(dueKey(a)<dueKey(b)?-1:(dueKey(a)>dueKey(b)?1:0)));
        wrap.appendChild(el('p','muted','Istilah: RTL = Rencana Tindak Lanjut. Temuan yang menunggu tindakan Anda ditampilkan paling atas dan rinciannya sudah terbuka.'));
        items.forEach(r=>{
          const sh=tmnCardShell(r);
          if(!r.rtl.length)sh.body.appendChild(el('p','muted','Belum ada rencana tindak lanjut dari UPM.'));
          r.rtl.forEach(x=>sh.body.appendChild(tmnRtlBlock(x,load)));
          wrap.appendChild(sh.card);
        });
      },e=>{wrap.textContent=serverError(e);});
    }
    load();
  }
  /* Merapikan tabel laporan mutu: kolom angka/status tidak terpotong, deskripsi lebar, status berlabel warna. */
  function tidyQualityTable(table,o){
    o=o||{};table.style.width='100%';table.style.borderCollapse='collapse';
    const has=(arr,i)=>arr&&arr.indexOf(i)>=0;
    const rows=Array.from(table.querySelectorAll('tr'));
    rows.forEach(tr=>Array.from(tr.children).forEach((c,i)=>{
      c.style.verticalAlign='middle';c.style.padding='10px 12px';
      if(has(o.nowrap,i))c.style.whiteSpace='nowrap';
      if(has(o.preLine,i)&&c.tagName==='TD')c.style.whiteSpace='pre-line';
      if(has(o.center,i))c.style.textAlign='center';
      if(o.minWidth&&o.minWidth[i])c.style.minWidth=o.minWidth[i];
      if(c.tagName==='TH'){c.style.whiteSpace='nowrap';c.style.fontSize='12px';c.style.letterSpacing='.4px';}
      else if(i===o.badgeCol){
        const t=c.textContent.trim();
        if(t&&t!=='—'){
          const ok=/^(Tercapai|Selesai|Terverifikasi)$/i.test(t),bad=/(Belum Tercapai|Perlu|Tidak)/i.test(t);
          c.textContent='';const sp=document.createElement('span');sp.textContent=t;
          sp.style.cssText='display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:650;white-space:nowrap;'+(ok?'background:#D9F3EF;color:#0b6b5e':bad?'background:#FDECEC;color:#b42318':'background:#f1f5f9;color:#334155');
          c.appendChild(sp);
        }
      }
    }));
  }
  /* Tabel laporan mutu: otomatis menambah kolom No (bila belum ada) dan memusatkan seluruh isi sel. */
  function mutuCenterTable(heads,rows,opts){
    opts=opts||{};
    const hasNo=heads[0]==='No';
    const H=hasNo?heads:['No'].concat(heads);
    const R=hasNo?rows:rows.map((r,i)=>[opts.placeholder?null:i+1].concat(r));
    const t=obeTable(H,R);
    tidyQualityTable(t,{center:H.map((h,i)=>i),nowrap:[0].concat(opts.nowrap||[]),preLine:opts.preLine||[],minWidth:opts.minWidth||{}});
    return t;
  }
  /* ---------- LAPORAN EVALUASI MUTU (INFOGRAFIS): Laporan Monitoring dan Evaluasi + Laporan Hasil RTL ---------- */
  const MUTU_KAT=['RPS','NILAI','CPL','CPMK','SUB','MHS','LAIN'];
  const MUTU_KAT_NAME={RPS:'Kelengkapan RPS',NILAI:'Input nilai',CPL:'Capaian CPL',CPMK:'Capaian CPMK',SUB:'Capaian Sub-CPMK',MHS:'Mahasiswa perlu bantuan',LAIN:'Temuan lainnya'};
  const MUTU_KAT_COL={RPS:'#17365D',NILAI:'#3F9B4B',CPL:'#E0A91B',CPMK:'#7C3AED',SUB:'#0EA5E9',MHS:'#D64545',LAIN:'#64748b'};
  const MUTU_ST=['Belum ada RTL','Belum dilaksanakan','Dalam proses','Menunggu pemeriksaan Kaprodi','Menunggu verifikasi','Terverifikasi'];
  const MUTU_ST_COL={'Belum ada RTL':'#D64545','Belum dilaksanakan':'#F08A4B','Dalam proses':'#E0A91B','Menunggu pemeriksaan Kaprodi':'#0EA5E9','Menunggu verifikasi':'#7C3AED','Terverifikasi':'#3F9B4B'};
  const MUTU_RTL=['Belum Dilaksanakan','Dalam Proses','Selesai','Diperiksa Kaprodi','Terverifikasi'];
  const MUTU_RTL_COL=['#D64545','#E0A91B','#0EA5E9','#7C3AED','#3F9B4B'];
  const MUTU_DONE=['Selesai','Diperiksa Kaprodi','Terverifikasi'];
  const MUTU_CSS='*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{margin:0;background:#e5e7eb;font-family:Arial,Helvetica,sans-serif;color:#1e293b;font-size:11px}:root{--pw:210mm;--ph:297mm}.page{width:var(--pw);height:calc(var(--ph) - 1mm);margin:0 auto 10px;background:#fff;position:relative;overflow:hidden;break-inside:avoid}.page.flow{height:auto;min-height:calc(var(--ph) - 1mm);overflow:visible}thead{display:table-header-group}tr{break-inside:avoid}.bar{position:fixed;right:16px;top:12px;display:flex;gap:8px;z-index:9}.bar select{border:1px solid #cbd5e1;border-radius:8px;padding:8px;font-weight:700;color:#17365D;background:#fff}.in{padding:11mm 11mm 30mm}.top{display:flex;gap:14px;align-items:center}.logo{width:78px;height:78px;object-fit:contain}.top h1{margin:0;font-size:25px;color:#17365D;letter-spacing:-.3px}.top h2{margin:2px 0 0;font-size:14px;color:#17365D;line-height:1.3}.pill{display:inline-block;margin-top:8px;background:#E0A91B;color:#fff;font-weight:800;font-size:12px;padding:5px 14px;border-radius:6px}.intro{margin:12px 0;line-height:1.5;font-size:11px}.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.kpi{border:1.5px solid;border-radius:12px;padding:10px;background:#f8fafc}.kb{font-size:24px;font-weight:800}.kl{font-size:9.5px;font-weight:800;letter-spacing:.3px;margin-bottom:5px}.kpi p{margin:0;font-size:10px;line-height:1.4;color:#475569}.row{display:grid;gap:12px;margin-top:14px}.r2{grid-template-columns:1fr 1.25fr}.r3{grid-template-columns:1fr 1fr}.box{border:1px solid #dbe4ef;border-radius:12px;padding:10px;background:#fff}.ttl{display:inline-block;background:#17365D;color:#fff;font-weight:800;font-size:10.5px;padding:5px 11px;border-radius:5px;margin:-2px 0 8px;text-transform:uppercase}.dn{display:flex;align-items:center;gap:8px}.lg{display:flex;gap:7px;margin:7px 0;font-size:10.5px;line-height:1.3}.lg i{width:12px;height:12px;border-radius:2px;margin-top:2px;flex:none}table{width:100%;border-collapse:collapse}th{background:#17365D;color:#fff;padding:5px 4px;font-size:9.5px}td{border-bottom:1px solid #e2e8f0;padding:4px;text-align:center;font-size:10px}td.l{text-align:left}.hb{display:flex;align-items:center;gap:6px;margin-top:6px;font-weight:700;font-size:10px}.hl{width:48px}.ht{flex:1;height:11px;background:#e2e8f0;border-radius:3px;overflow:hidden}.ht span{display:block;height:100%}.hv{width:46px;text-align:right}.hn{font-size:9px;color:#64748b;margin:0 0 0 54px}.mut{color:#64748b}.fd{margin-top:14px;border:1px solid #dbe4ef;border-radius:12px;padding:10px 12px;background:#f8fafc}.fd{display:flex;gap:14px;align-items:center}.qr{width:88px;text-align:center;font-size:7.5px;color:#64748b;flex:none}.qr svg{width:88px;height:88px;display:block;margin-bottom:3px}.fd ul{margin:6px 0 0;padding-left:18px;line-height:1.55}.ft{position:absolute;left:0;right:0;bottom:0;background:#17365D;color:#fff;padding:10px 11mm;font-size:9.5px;line-height:1.5}.ft b{color:#F5C84B}.pb{break-before:page;page-break-before:always}.btn{background:#17365D;color:#fff;border:0;border-radius:8px;padding:9px 16px;font-weight:700;cursor:pointer;z-index:9}.flow{page:appx}@media print{body{background:#fff}.page{margin:0}.bar{display:none}.page.flow{width:auto;min-height:0}.page.flow .in{padding:0}}'+'.hl.w{width:96px;font-size:9.5px}.hn.w{margin-left:102px}.hb .hv{width:58px}a{color:#17365D}.dn{display:block;text-align:center}.dn svg{display:block;margin:0 auto}.dn .lgw{display:flex;flex-wrap:wrap;gap:2px 12px;justify-content:center;margin-top:6px}.dn .lg{margin:2px 0;font-size:9.5px;text-align:left}';
  const mutuEsc=v=>String(v===undefined||v===null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const mutuAttr=v=>mutuEsc(v).replace(/"/g,'&quot;');
  const mutuF2=v=>(Math.round(v*100)/100).toFixed(2).replace('.',',');
  const mutuPct=(a,b)=>b?a*100/b:0;
  const mutuKat=r=>r.kategori||'LAIN';
  const mutuJenis=r=>mutuKat(r)==='LAIN'?(r.kind||MUTU_KAT_NAME.LAIN):MUTU_KAT_NAME[mutuKat(r)];
  const mutuCut=(s,n)=>{s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1)+'…':s;};
  const mutuSemName=(d,id)=>{const s=(d.semester||[]).find(x=>x.id===String(id||''));return s?s.name:(id?'Semester lain':'Lintas semester / umum');};
  function mutuRtlList(d){const out=[];(d.rows||[]).forEach(r=>(r.rtl||[]).forEach(x=>out.push({r:r,x:x})));return out;}
  function mutuMonevStats(d){
    const rows=d.rows||[],S={total:rows.length,withRtl:0,belum:0,tuntas:0,late:0,mk:{},kat:{},st:{},sem:{},mkCount:{},pjD:0,pjK:0};
    MUTU_KAT.forEach(k=>{S.kat[k]={n:0,rtl:0,belum:0,ver:0};});MUTU_ST.forEach(s=>{S.st[s]=0;});
    rows.forEach(r=>{
      const K=S.kat[mutuKat(r)];K.n++;
      if(r.rtl.length){S.withRtl++;K.rtl++;}
      if(r.status==='Belum ada RTL'||r.status==='Belum dilaksanakan'){S.belum++;K.belum++;}
      if(r.status==='Terverifikasi'){S.tuntas++;K.ver++;}
      if(r.terlambat)S.late++;
      S.st[r.status]=(S.st[r.status]||0)+1;
      if(r.mkId)S.mk[r.mkId]=true;
      if(r.mk)S.mkCount[r.mk]=(S.mkCount[r.mk]||0)+1;
      const sn=mutuSemName(d,r.semId);S.sem[sn]=(S.sem[sn]||0)+1;
      if(r.pelaksana==='Ketua Prodi')S.pjK++;else S.pjD++;
    });
    return S;
  }
  function mutuRtlStats(d){
    const L=mutuRtlList(d),S={total:L.length,done:0,ver:0,late:0,st:{},kat:{},pic:{},live:{ada:0,tidak:0,n:0}};
    MUTU_RTL.forEach(s=>{S.st[s]=0;});MUTU_KAT.forEach(k=>{S.kat[k]={n:0,belum:0,proses:0,selesai:0,ver:0};});
    L.forEach(o=>{
      const x=o.x,K=S.kat[mutuKat(o.r)];S.st[x.status]=(S.st[x.status]||0)+1;K.n++;
      if(x.status==='Belum Dilaksanakan')K.belum++;else if(x.status==='Dalam Proses')K.proses++;else if(x.status==='Terverifikasi')K.ver++;else K.selesai++;
      const dn=MUTU_DONE.indexOf(x.status)>=0;if(dn)S.done++;if(x.status==='Terverifikasi')S.ver++;if(x.terlambat)S.late++;
      const p=String(x.pic||'').trim()||'(tanpa PIC)';const P=S.pic[p]||(S.pic[p]={n:0,done:0});P.n++;if(dn)P.done++;
    });
    (d.rows||[]).forEach(r=>{if(r.kondisi==='Masih ada')S.live.ada++;else if(r.kondisi==='Sudah tidak muncul')S.live.tidak++;});
    S.live.n=S.live.ada+S.live.tidak;
    return S;
  }
  function mutuDonut(items,big,small){
    const R=70,CI=2*Math.PI*R,n=items.reduce((s,x)=>s+x.n,0);
    if(!n)return '<p class="mut">Belum ada data.</p>';
    let off=0;
    const svg='<svg viewBox="0 0 200 200" width="150" height="150"><g transform="rotate(-90 100 100)">'+items.filter(x=>x.n>0).map(x=>{const len=x.n/n*CI;const s='<circle cx="100" cy="100" r="'+R+'" fill="none" stroke="'+x.col+'" stroke-width="38" stroke-dasharray="'+len+' '+(CI-len)+'" stroke-dashoffset="'+(-off)+'"/>';off+=len;return s;}).join('')+'</g><text x="100" y="99" text-anchor="middle" font-size="25" font-weight="800" fill="#17365D">'+mutuEsc(big)+'</text><text x="100" y="117" text-anchor="middle" font-size="10" fill="#64748b">'+mutuEsc(small)+'</text></svg>';
    const lg=items.map(x=>'<div class="lg"><i style="background:'+x.col+'"></i><div><b>'+mutuEsc(x.label)+'</b> '+x.n+' ('+mutuF2(x.n*100/n)+'%)</div></div>').join('');
    return '<div class="dn">'+svg+'<div class="lgw">'+lg+'</div></div>';
  }
  function mutuHb(list){
    return list.length?list.map(x=>'<div class="hb"><span class="hl w">'+mutuEsc(x.label)+'</span><span class="ht"><span style="width:'+Math.max(0,Math.min(100,x.v))+'%;background:'+x.col+'"></span></span><span class="hv">'+mutuEsc(x.txt)+'</span></div>'+(x.sub?'<div class="hn w">'+mutuEsc(x.sub)+'</div>':'')).join(''):'<p class="mut">Belum ada data.</p>';
  }
  function mutuStack(list){
    return list.map(x=>{const t=x.segs.reduce((s,y)=>s+y.n,0)||1;
      return '<div class="hb"><span class="hl w">'+mutuEsc(x.label)+'</span><span class="ht">'+x.segs.filter(y=>y.n>0).map(y=>'<span style="float:left;width:'+(y.n*100/t)+'%;background:'+y.col+'"></span>').join('')+'</span><span class="hv">'+x.n+'</span></div>';}).join('');
  }
  const mutuKpi=(c,big,lab,txt)=>'<div class="kpi" style="border-color:'+c+'"><div class="kb" style="color:'+c+'">'+big+'</div><div class="kl" style="color:'+c+'">'+lab+'</div><p>'+txt+'</p></div>';
  function mutuTop(d,meta,title,jenis){
    return '<div class="top"><img src="'+UWN_LOGO+'" class="logo"><div><h1>'+title+'</h1><h2>'+mutuEsc((d.prodi||'Program Studi').toUpperCase())+'<br>'+mutuEsc((d.institusi||'').toUpperCase())+'</h2><span class="pill">'+mutuEsc(meta.ta)+(meta.sem?' · '+mutuEsc(meta.sem):'')+'</span>'+(jenis?'<span class="pill" style="margin-left:6px">'+mutuEsc(jenis)+'</span>':'')+'</div></div>';
  }
  function mutuQr(d){
    try{if(d.appUrl&&typeof window.qrcode==='function'){const q=window.qrcode(0,'M');q.addData(d.appUrl);q.make();return '<div class="qr">'+q.createSvgTag({cellSize:4,margin:0,scalable:true})+'<div>Pindai untuk membuka SIPAKAR</div></div>';}}catch(e){}
    return '';
  }
  const mutuFoot=()=>'<div class="ft"><b>SIPAKAR</b> — Sistem Informasi Penilaian dan Analisis Ketercapaian Pembelajaran. Dicetak: '+mutuEsc(new Date().toLocaleString('id-ID'))+'.</div>';
  function mutuOpen(title,pages,win){
    const html='<!doctype html><html><head><meta charset="utf-8"><title>'+mutuEsc(title)+'</title><style>'+MUTU_CSS+'</style></head><body><style id="pgsz">@page{size:210mm 297mm;margin:0}@page appx{size:210mm 297mm;margin:12mm 11mm}</style><div class="bar"><select id="psz" onchange="setSz(this.value)" title="Ukuran kertas"><option value="A4">Kertas A4</option><option value="F4">Kertas F4 (Folio)</option></select><button class="btn" onclick="window.print()">Cetak / Simpan PDF</button></div><scr'+'ipt>function setSz(v){var w=v==="F4"?"215mm":"210mm",h=v==="F4"?"330mm":"297mm";var r=document.documentElement.style;r.setProperty("--pw",w);r.setProperty("--ph",h);document.getElementById("pgsz").textContent="@page{size:"+w+" "+h+";margin:0}@page appx{size:"+w+" "+h+";margin:12mm 11mm}";fit();}function fit(){document.querySelectorAll(".page:not(.flow)").forEach(function(p){var n=p.querySelector(".in"),f=p.querySelector(".ft");if(!n)return;n.style.zoom="";var l=n.lastElementChild;if(!l)return;var need=l.offsetTop+l.offsetHeight,avail=p.clientHeight-(f?f.offsetHeight:0)-6;if(need>avail&&need>0)n.style.zoom=Math.max(.6,avail/need);});}window.addEventListener("load",fit);</scr'+'ipt>'+pages+'</body></html>';
    if(!win||win.closed)win=window.open('','_blank');
    if(!win){showToast('Pop-up diblokir browser. Izinkan pop-up lalu coba lagi.');return;}
    win.document.open();win.document.write(html);win.document.close();win.focus();
  }
  /* ===== Laporan per jenis temuan =====
   * mutuView(d,kat)  : salinan data yang hanya memuat satu jenis temuan (kat kosong = semua jenis).
   * Infografis: kat kosong = ringkasan semua jenis; kat terisi = isi disesuaikan jenis itu (rincian per mata kuliah);
   *             mode 'SPLIT' = satu PDF berisi ringkasan semua jenis + satu bagian untuk setiap jenis. */
  function mutuView(d,kat){
    if(!kat)return d;
    const o=Object.assign({},d);o.rows=(d.rows||[]).filter(r=>mutuKat(r)===kat);return o;
  }
  const MUTU_MK_MAX=8;
  const MUTU_NO_MK='Lintas mata kuliah / umum';
  const mutuMoreRow=(n,cols)=>n>0?'<tr><td class="l mut" colspan="'+cols+'">…dan '+n+' mata kuliah lainnya (lihat lampiran)</td></tr>':'';
  const mutuSortGroup=(a,b)=>b.n-a.n||String(a.name).localeCompare(String(b.name),'id',{numeric:true});
  function mutuByMk(rows){
    const g={};
    rows.forEach(r=>{
      const n=r.mk||MUTU_NO_MK,o=g[n]||(g[n]={name:n,n:0,rtl:0,belum:0,ver:0,st:{}});
      o.n++;if(r.rtl.length)o.rtl++;
      if(r.status==='Belum ada RTL'||r.status==='Belum dilaksanakan')o.belum++;
      if(r.status==='Terverifikasi')o.ver++;
      o.st[r.status]=(o.st[r.status]||0)+1;
    });
    return Object.keys(g).map(k=>g[k]).sort(mutuSortGroup);
  }
  function mutuRtlByMk(d){
    const g={};
    (d.rows||[]).forEach(r=>(r.rtl||[]).forEach(x=>{
      const n=r.mk||MUTU_NO_MK,o=g[n]||(g[n]={name:n,n:0,belum:0,proses:0,selesai:0,ver:0,done:0});
      o.n++;
      if(x.status==='Belum Dilaksanakan')o.belum++;else if(x.status==='Dalam Proses')o.proses++;else if(x.status==='Terverifikasi')o.ver++;else o.selesai++;
      if(MUTU_DONE.indexOf(x.status)>=0)o.done++;
    }));
    return Object.keys(g).map(k=>g[k]).sort(mutuSortGroup);
  }

  /* ---------- Data yang sudah sesuai (kondisi data saat laporan dibuat) ---------- */
  const MUTU_OBJ={RPS:'mata kuliah',NILAI:'mata kuliah',CPL:'CPL',CPMK:'mata kuliah',SUB:'mata kuliah',MHS:'mahasiswa'};
  const MUTU_SESUAI_DEF={
    RPS:'<b>RPS</b>: mata kuliah yang RPS-nya sudah dilampirkan.',
    NILAI:'<b>Input nilai</b>: mata kuliah yang nilainya sudah lengkap pada seluruh kelas.',
    CPL:'<b>CPL</b>: CPL dengan capaian tertimbang mencapai ambang.',
    CPMK:'<b>CPMK</b>: mata kuliah yang seluruh CPMK-nya mencapai ambang.',
    SUB:'<b>Sub-CPMK</b>: mata kuliah yang seluruh Sub-CPMK-nya mencapai ambang.',
    MHS:'<b>Mahasiswa</b>: mahasiswa (dihitung sekali per orang) yang sudah dinilai, dan di seluruh mata kuliahnya seluruh CPMK mencapai ambang serta tidak ada nilai D atau E. Satu mahasiswa dihitung satu kali berapa pun jumlah mata kuliah atau CPMK yang bermasalah.'
  };
  function monevSesuaiRows(d,kat){
    const SS=d&&d.sesuai;if(!SS||!SS.jenis)return [];
    return MUTU_KAT.filter(k=>SS.jenis[k]&&SS.jenis[k].total>0&&(!kat||k===kat)).map(k=>{
      const J=SS.jenis[k];return {k:k,name:MUTU_KAT_NAME[k],unit:MUTU_OBJ[k]||'',total:J.total,sesuai:J.sesuai,temuan:J.temuan,pct:mutuPct(J.sesuai,J.total),rekam:J.rekam,rekamTemuan:J.rekamTemuan};
    });
  }
  function monevSesuaiPage(d,meta,kat){
    const R=monevSesuaiRows(d,kat);if(!R.length)return '';
    const E=mutuEsc,F=mutuF2,single=!!kat,thr=d.sesuai.threshold;
    const col=p=>p>=80?'#3F9B4B':(p>=50?'#F59E0B':'#D64545');
    let kpis,left,ttlLeft;
    if(single){
      const r=R[0];
      kpis=mutuKpi('#17365D',r.total,'DIEVALUASI',E(r.unit.charAt(0).toUpperCase()+r.unit.slice(1))+' yang diperiksa pada kondisi data saat ini.')
        +mutuKpi('#3F9B4B',r.sesuai,'SUDAH SESUAI','Memenuhi ketentuan mutu untuk jenis '+E(r.name)+'.')
        +mutuKpi('#D64545',r.temuan,'MASIH TEMUAN','Belum memenuhi ketentuan dan menjadi temuan.')
        +mutuKpi('#7C3AED',F(r.pct)+'%','PERSENTASE SESUAI',r.sesuai+' dari '+r.total+' '+E(r.unit)+'.');
      ttlLeft='Sesuai dan temuan';
      left=mutuDonut([{n:r.sesuai,label:'Sudah sesuai',col:'#3F9B4B'},{n:r.temuan,label:'Masih temuan',col:'#D64545'}].filter(x=>x.n>0),F(r.pct)+'%','sesuai');
    }else{
      const full=R.filter(r=>r.temuan===0).length;
      kpis=mutuKpi('#17365D',R.length,'JENIS DIEVALUASI','Jenis evaluasi mutu yang diperiksa pada kondisi data saat ini.')
        +mutuKpi('#3F9B4B',full,'JENIS SEPENUHNYA SESUAI','Jenis tanpa temuan pada kondisi data saat ini.')
        +mutuKpi('#D64545',R.length-full,'JENIS MASIH ADA TEMUAN','Jenis yang masih memiliki objek belum sesuai.')
        +mutuKpi('#7C3AED',(thr!==undefined&&thr!==null?F(thr)+'%':'—'),'AMBANG KESESUAIAN','Capaian minimal agar CPL, CPMK, dan Sub-CPMK dinyatakan sesuai.');
      ttlLeft='Persentase sudah sesuai per jenis';
      left=mutuHb(R.map(r=>({label:r.name,v:r.pct,txt:F(r.pct)+'%',col:col(r.pct)})));
    }
    const table='<table><thead><tr><th>Jenis</th><th>Dievaluasi</th><th>Sesuai</th><th>Temuan</th><th>% Sesuai</th></tr></thead><tbody>'
      +R.map(r=>'<tr><td class="l"><b>'+E(r.name)+'</b></td><td>'+r.total+' '+E(r.unit)+'</td><td style="color:#3F9B4B;font-weight:700">'+r.sesuai+'</td><td style="color:#D64545;font-weight:700">'+r.temuan+'</td><td><b>'+F(r.pct)+'%</b></td></tr>').join('')+'</tbody></table>';
    const finds=[];
    if(single){const r=R[0];finds.push('Pada kondisi data saat ini, <b>'+r.sesuai+'</b> dari <b>'+r.total+'</b> '+E(r.unit)+' ('+F(r.pct)+'%) sudah sesuai untuk jenis <b>'+E(r.name)+'</b>.');}
    else{
      const hi=R.slice().sort((a,b)=>b.pct-a.pct)[0],lo=R.slice().sort((a,b)=>a.pct-b.pct)[0];
      finds.push('Kesesuaian tertinggi pada jenis <b>'+E(hi.name)+'</b> ('+F(hi.pct)+'%).');
      if(lo.k!==hi.k)finds.push('Kesesuaian terendah pada jenis <b>'+E(lo.name)+'</b> ('+F(lo.pct)+'%) dan perlu mendapat perhatian.');
    }
    const rm=R.filter(r=>r.k==='MHS'&&r.rekam)[0];
    if(rm)finds.push('Mahasiswa dihitung sekali per orang, berapa pun jumlah mata kuliah atau CPMK yang bermasalah. Dari <b>'+rm.rekam+'</b> catatan nilai (mahasiswa pada mata kuliah), <b>'+rm.rekamTemuan+'</b> catatan memiliki CPMK di bawah ambang atau nilai D/E.');
    finds.push('Angka pada halaman ini dihitung dari data terkini saat laporan dibuat, sehingga dapat berbeda dari jumlah temuan yang dicatat dan dikirim UPM pada halaman sebelumnya.');
    const defs=R.map(r=>'<li>'+MUTU_SESUAI_DEF[r.k]+'</li>').join('');
    const qr=mutuQr(d),foot=mutuFoot();
    return '<div class="page pb"><div class="in">'+mutuTop(d,meta,'LAPORAN MONITORING DAN EVALUASI','Data yang sudah sesuai'+(single?': '+MUTU_KAT_NAME[kat]:''))
      +'<p class="intro">Halaman ini menunjukkan data yang <b>sudah sesuai</b> dengan ketentuan mutu, sebagai pelengkap temuan UPM. Objek dinyatakan sesuai bila tidak lagi memenuhi kriteria temuan pada kondisi data saat ini.</p>'
      +'<div class="kpis">'+kpis+'</div>'
      +'<div class="row r2"><div class="box"><span class="ttl">'+ttlLeft+'</span>'+left+'</div><div class="box"><span class="ttl">Rincian per jenis</span>'+table+'</div></div>'
      +'<div class="box" style="margin-top:10px"><span class="ttl">Yang dimaksud sudah sesuai</span><ul style="margin:6px 0 0 16px;font-size:10px;line-height:1.6">'+defs+'</ul></div>'
      +'<div class="fd"><div style="flex:1"><span class="ttl">Catatan</span><ul>'+finds.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'+qr+'</div></div>'+foot+'</div>';
  }

  /* Lampiran A: daftar data yang MASIH menjadi temuan pada kondisi data saat ini (selalu tampil bila ada objek yang belum sesuai) */
  function monevTemuanLamp(d,kat,lanjutan){
    const L=d&&d.sesuai&&d.sesuai.temuan;if(!L)return '';
    const E=mutuEsc,single=!!kat;
    const ks=MUTU_KAT.filter(k=>L[k]&&L[k].length&&(!kat||k===kat));
    if(!ks.length)return '';
    const secs=ks.map(k=>{
      const rs=L[k],isM=k==='MHS';
      const head=E(MUTU_KAT_NAME[k])+' — '+(isM?rs.length+' mahasiswa perlu bantuan (satu baris per orang)':rs.length+' '+E(MUTU_OBJ[k])+' masih menjadi temuan');
      return '<div style="margin-top:12px"><span class="ttl">'+head+'</span></div><table><thead><tr><th>No</th><th>'+(isM?'NIM':'Kode')+'</th><th>'+(k==='CPL'?'Capaian pembelajaran lulusan':(isM?'Nama mahasiswa':'Mata kuliah'))+'</th><th>'+(isM?'Angkatan':'Semester')+'</th><th>Keterangan</th></tr></thead><tbody>'
        +rs.map((x,i)=>'<tr><td>'+(i+1)+'</td><td>'+E(x.kode||'—')+'</td><td class="l">'+E(mutuCut(x.nama,120))+'</td><td>'+E(x.semester||'—')+'</td><td class="l">'+E(x.ket||'').replace(/\n/g,'<br>')+'</td></tr>').join('')+'</tbody></table>';
    }).join('');
    return '<div class="page pb flow"><div class="in"><span class="ttl">Lampiran A'+(lanjutan?' (lanjutan)':'')+' — Daftar data yang masih menjadi temuan'+(single?' jenis '+E(MUTU_KAT_NAME[kat]):'')+' pada kondisi data saat ini</span>'+secs+'</div></div>';
  }
  
  function monevSesuaiLamp(d,kat){
    const L=d&&d.sesuai&&d.sesuai.daftar;if(!L)return '';
    const E=mutuEsc,single=!!kat;
    const ks=MUTU_KAT.filter(k=>L[k]&&L[k].length&&(!kat||k===kat));
    if(!ks.length)return '';
    const secs=ks.map(k=>{
      const rs=L[k],isM=k==='MHS';
      const head=E(MUTU_KAT_NAME[k])+' — '+(isM?rs.length+' mahasiswa sudah sesuai (satu baris per orang)':rs.length+' '+E(MUTU_OBJ[k])+' sudah sesuai');
      return '<div style="margin-top:12px"><span class="ttl">'+head+'</span></div><table><thead><tr><th>No</th><th>'+(isM?'NIM':'Kode')+'</th><th>'+(k==='CPL'?'Capaian pembelajaran lulusan':(isM?'Nama mahasiswa':'Mata kuliah'))+'</th><th>'+(isM?'Angkatan':'Semester')+'</th><th>Keterangan</th></tr></thead><tbody>'
        +rs.map((x,i)=>'<tr><td>'+(i+1)+'</td><td>'+E(x.kode||'—')+'</td><td class="l">'+E(mutuCut(x.nama,120))+'</td><td>'+E(x.semester||'—')+'</td><td class="l">'+E(x.ket||'')+'</td></tr>').join('')+'</tbody></table>';
    }).join('');
    return '<div class="page pb flow"><div class="in"><span class="ttl">Lampiran B — Daftar data yang sudah sesuai'+(single?' jenis '+E(MUTU_KAT_NAME[kat]):'')+'</span>'+secs+'</div></div>';
  }

  /* ---------- Laporan Monitoring dan Evaluasi: halaman infografis + lampiran ---------- */
  function monevPages(d,meta,kat,opt){
    opt=opt||{};
    const S=mutuMonevStats(d),rows=d.rows||[],E=mutuEsc,F=mutuF2,single=!!kat;
    if(!S.total)return monevSesuaiPage(d,meta,kat)+(opt.noLamp?'':monevTemuanLamp(d,kat,false)+monevSesuaiLamp(d,kat));
    const katUsed=MUTU_KAT.filter(k=>S.kat[k].n>0);
    const byMk=mutuByMk(rows);
    let donut,ttlDonut,ttlRecap,recapHead,recap,stack,ttlStack;
    if(single){
      donut=mutuDonut(MUTU_ST.map(s=>({n:S.st[s]||0,label:s,col:MUTU_ST_COL[s]})).filter(x=>x.n>0),String(S.total),'temuan');
      ttlDonut='Status penanganan temuan';ttlRecap='Rekapitulasi per mata kuliah';
      recapHead='<th>Mata kuliah</th><th>Temuan</th><th>Sudah RTL</th><th>Belum ditangani</th><th>Terverifikasi</th>';
      recap=byMk.slice(0,MUTU_MK_MAX).map(o=>'<tr><td class="l"><b>'+E(mutuCut(o.name,48))+'</b></td><td>'+o.n+'</td><td>'+o.rtl+'</td><td style="color:#D64545;font-weight:700">'+o.belum+'</td><td style="color:#3F9B4B;font-weight:700">'+o.ver+'</td></tr>').join('')+mutuMoreRow(byMk.length-MUTU_MK_MAX,5);
      stack=byMk.slice(0,MUTU_MK_MAX).map(o=>({label:mutuCut(o.name,40),n:o.n,segs:MUTU_ST.map(s=>({n:o.st[s]||0,col:MUTU_ST_COL[s]}))}));
      ttlStack='Status penanganan per mata kuliah';
    }else{
      donut=mutuDonut(katUsed.map(k=>({n:S.kat[k].n,label:MUTU_KAT_NAME[k],col:MUTU_KAT_COL[k]})),String(S.total),'temuan');
      ttlDonut='Komposisi temuan per jenis';ttlRecap='Rekapitulasi per jenis temuan';
      recapHead='<th>Jenis temuan</th><th>Temuan</th><th>Sudah RTL</th><th>Belum ditangani</th><th>Terverifikasi</th>';
      recap=katUsed.map(k=>{const K=S.kat[k];return '<tr><td class="l"><b>'+E(MUTU_KAT_NAME[k])+'</b></td><td>'+K.n+'</td><td>'+K.rtl+'</td><td style="color:#D64545;font-weight:700">'+K.belum+'</td><td style="color:#3F9B4B;font-weight:700">'+K.ver+'</td></tr>';}).join('');
      stack=katUsed.map(k=>({label:MUTU_KAT_NAME[k],n:S.kat[k].n,segs:MUTU_ST.map(s=>({n:rows.filter(r=>mutuKat(r)===k&&r.status===s).length,col:MUTU_ST_COL[s]}))}));
      ttlStack='Status penanganan per jenis';
    }
    const legend='<div style="font-size:9px;margin-top:8px;line-height:1.7">'+MUTU_ST.map(s=>'<span style="white-space:nowrap;margin-right:8px"><span style="color:'+MUTU_ST_COL[s]+'">■</span> '+E(s)+'</span>').join('')+'</div>';
    const topMk=Object.keys(S.mkCount).map(n=>({n:n,v:S.mkCount[n]})).sort((a,b)=>b.v-a.v).slice(0,4);
    const hbMk=mutuHb(topMk.map(x=>({label:x.v+' temuan',v:x.v*100/topMk[0].v,txt:F(mutuPct(x.v,S.total))+'%',col:'#17365D',sub:mutuCut(x.n,70)})));
    const topSem=Object.keys(S.sem).map(n=>({n:n,v:S.sem[n]})).sort((a,b)=>b.v-a.v).slice(0,3);
    const hbSem=mutuHb(topSem.map(x=>({label:mutuCut(x.n,16),v:x.v*100/topSem[0].v,txt:x.v+' temuan',col:'#3F9B4B'})));
    const topKat=katUsed.slice().sort((a,b)=>S.kat[b].n-S.kat[a].n)[0];
    const finds=[];
    if(single){
      finds.push('UPM telah mengirimkan <b>'+S.total+'</b> temuan jenis <b>'+E(MUTU_KAT_NAME[kat])+'</b> yang mencakup <b>'+Object.keys(S.mk).length+'</b> mata kuliah.');
      finds.push('Mata kuliah dengan temuan terbanyak: <b>'+E(mutuCut(byMk[0].name,70))+'</b> ('+byMk[0].n+' temuan).');
    }else{
      finds.push('UPM telah mengirimkan <b>'+S.total+'</b> temuan evaluasi yang mencakup <b>'+Object.keys(S.mk).length+'</b> mata kuliah dan <b>'+katUsed.length+'</b> jenis temuan.');
      finds.push('Jenis temuan terbanyak: <b>'+E(MUTU_KAT_NAME[topKat])+'</b> ('+S.kat[topKat].n+' temuan, '+F(mutuPct(S.kat[topKat].n,S.total))+'%).');
    }
    finds.push('<b>'+S.withRtl+'</b> temuan ('+F(mutuPct(S.withRtl,S.total))+'%) sudah memiliki rencana tindak lanjut; <b>'+(S.st['Belum ada RTL']||0)+'</b> temuan belum memiliki RTL.');
    finds.push('Pelaksana tindak lanjut: <b>'+S.pjD+'</b> temuan oleh Dosen PJMK dan <b>'+S.pjK+'</b> temuan oleh Ketua Prodi.');
    finds.push(S.late>0?'<b>'+S.late+'</b> temuan memiliki RTL yang melewati target waktu.':'Tidak ada RTL yang melewati target waktu.');
    const qr=mutuQr(d),foot=mutuFoot();
    const intro=single?'Laporan ini memuat temuan evaluasi jenis <b>'+E(MUTU_KAT_NAME[kat])+'</b> yang dikirim UPM kepada Ketua Prodi dan Dosen PJMK untuk disusun rencana tindak lanjutnya (RTL), kemudian dipantau hingga terverifikasi.'
      :'Monitoring dan evaluasi dilakukan UPM untuk memantau mutu pembelajaran dan penilaian, mencakup kelengkapan RPS, input nilai, ketercapaian CPL, CPMK, dan Sub-CPMK, serta mahasiswa yang memerlukan bantuan. Temuan yang dicatat UPM dikirimkan kepada Ketua Prodi dan Dosen PJMK untuk disusun rencana tindak lanjutnya (RTL), kemudian dipantau hingga terverifikasi. Laporan ini juga memuat kondisi data yang sudah sesuai dengan ketentuan mutu.';
    const kpiSub=single?'Jenis '+E(MUTU_KAT_NAME[kat])+' pada '+Object.keys(S.mk).length+' mata kuliah.':'Mencakup '+Object.keys(S.mk).length+' mata kuliah dan '+katUsed.length+' jenis temuan.';
    const page1='<div class="page"><div class="in">'+mutuTop(d,meta,'LAPORAN MONITORING DAN EVALUASI',single?'Jenis temuan: '+MUTU_KAT_NAME[kat]:'')
      +'<p class="intro">'+intro+'</p>'
      +'<div class="kpis">'+mutuKpi('#17365D',S.total,'TEMUAN DIKIRIM UPM',kpiSub)
      +mutuKpi('#3F9B4B',F(mutuPct(S.withRtl,S.total))+'%','TEMUAN BERRTL',S.withRtl+' dari '+S.total+' temuan sudah memiliki rencana tindak lanjut.')
      +mutuKpi('#D64545',S.belum,'BELUM DITANGANI','Temuan tanpa RTL atau RTL yang belum dilaksanakan.')
      +mutuKpi('#7C3AED',S.tuntas,'TERVERIFIKASI','Temuan yang seluruh RTL-nya sudah diverifikasi UPM.')+'</div>'
      +'<div class="row r2"><div class="box"><span class="ttl">'+ttlDonut+'</span>'+donut+'</div>'
      +'<div class="box"><span class="ttl">'+ttlRecap+'</span><table><thead><tr>'+recapHead+'</tr></thead><tbody>'+recap+'</tbody></table></div></div>'
      +'<div class="row r3"><div class="box"><span class="ttl">'+ttlStack+'</span>'+mutuStack(stack)+legend+'</div>'
      +'<div><div class="box"><span class="ttl">Mata kuliah dengan temuan terbanyak</span>'+hbMk+'</div><div class="box" style="margin-top:10px"><span class="ttl">Temuan per semester</span>'+hbSem+'</div></div></div>'
      +'<div class="fd"><div style="flex:1"><span class="ttl">Temuan utama</span><ul>'+finds.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'+qr+'</div></div>'+foot+'</div>';
    const pgS=monevSesuaiPage(d,meta,kat);
    if(opt.noLamp)return page1+pgS;
    const sorted=rows.slice().sort((a,b)=>MUTU_KAT.indexOf(mutuKat(a))-MUTU_KAT.indexOf(mutuKat(b))||String(a.mk).localeCompare(String(b.mk),'id',{numeric:true}));
    const lamp=sorted.map((r,i)=>'<tr><td>'+(i+1)+'</td>'+(single?'':'<td class="l">'+E(mutuJenis(r))+'</td>')+'<td class="l">'+E(r.mk||'—')+'</td><td class="l">'+E(mutuCut(r.analisis,200))+'</td><td>'+E(r.pelaksana)+'</td><td style="color:'+(MUTU_ST_COL[r.status]||'#334155')+';font-weight:700">'+E(r.status)+'</td><td>'+E(r.dibuat||'—')+'</td></tr>').join('');
    const page2='<div class="page pb flow"><div class="in"><span class="ttl">Lampiran A — Daftar temuan evaluasi'+(single?' jenis '+E(MUTU_KAT_NAME[kat]):'')+' yang dikirim UPM</span><table><thead><tr><th>No</th>'+(single?'':'<th>Jenis</th>')+'<th>Mata kuliah</th><th>Temuan</th><th>Pelaksana</th><th>Status</th><th>Dicatat</th></tr></thead><tbody>'+lamp+'</tbody></table></div></div>';
    return page1+pgS+page2+monevTemuanLamp(d,kat,true)+monevSesuaiLamp(d,kat);
  }
  /* mode: '' = semua jenis (ringkasan), kode jenis (RPS, NILAI, CPL, CPMK, SUB, MHS, LAIN) = satu jenis, 'SPLIT' = semua jenis sekaligus per bagian */
  function openMonevInfographic(d,meta,win,mode){
    mode=mode||'';
    let html='';
    if(mode==='SPLIT'){
      html=monevPages(d,meta,'',{noLamp:true});
      MUTU_KAT.filter(k=>(d.rows||[]).some(r=>mutuKat(r)===k)||(d.sesuai&&d.sesuai.jenis&&d.sesuai.jenis[k]&&d.sesuai.jenis[k].total>0)).forEach(k=>{html+=monevPages(mutuView(d,k),meta,k,{});});
    }else html=monevPages(mutuView(d,mode),meta,mode,{});
    if(!html){if(win)try{win.close();}catch(e){}showToast(mode&&mode!=='SPLIT'?'Belum ada temuan jenis ini pada filter yang dipilih.':'Belum ada temuan evaluasi pada filter ini.');return;}
    mutuOpen('Laporan Monitoring dan Evaluasi'+(mode&&mode!=='SPLIT'?' - '+MUTU_KAT_NAME[mode]:''),html,win);
  }

  /* ---------- Laporan Hasil RTL: halaman infografis + lampiran ---------- */
  function rtlPages(d,meta,kat,opt){
    opt=opt||{};
    const S=mutuRtlStats(d),E=mutuEsc,F=mutuF2,single=!!kat;
    if(!S.total)return '';
    const katUsed=MUTU_KAT.filter(k=>S.kat[k].n>0);
    const byMk=mutuRtlByMk(d);
    const donut=mutuDonut(MUTU_RTL.map((s,i)=>({n:S.st[s]||0,label:s,col:MUTU_RTL_COL[i]})),F(mutuPct(S.ver,S.total))+'%','Terverifikasi');
    let ttlRecap,recapHead,recap,ttlHb,hbMain;
    if(single){
      ttlRecap='Alur tindak lanjut per mata kuliah';
      recapHead='<th>Mata kuliah</th><th>RTL</th><th>Belum</th><th>Proses</th><th>Selesai</th><th>Verifikasi</th>';
      recap=byMk.slice(0,MUTU_MK_MAX).map(o=>'<tr><td class="l"><b>'+E(mutuCut(o.name,44))+'</b></td><td>'+o.n+'</td><td>'+o.belum+'</td><td>'+o.proses+'</td><td>'+o.selesai+'</td><td style="color:#3F9B4B;font-weight:700">'+o.ver+'</td></tr>').join('')+mutuMoreRow(byMk.length-MUTU_MK_MAX,6);
      ttlHb='RTL terverifikasi per mata kuliah';
      hbMain=mutuHb(byMk.slice(0,6).map(o=>{const p=mutuPct(o.ver,o.n);return {label:o.n+' RTL',v:p,txt:F(p)+'%',col:MUTU_KAT_COL[kat]||'#17365D',sub:mutuCut(o.name,60)+' — '+o.ver+' terverifikasi'};}));
    }else{
      ttlRecap='Alur tindak lanjut per jenis temuan';
      recapHead='<th>Jenis temuan</th><th>RTL</th><th>Belum</th><th>Proses</th><th>Selesai</th><th>Verifikasi</th>';
      recap=katUsed.map(k=>{const K=S.kat[k];return '<tr><td class="l"><b>'+E(MUTU_KAT_NAME[k])+'</b></td><td>'+K.n+'</td><td>'+K.belum+'</td><td>'+K.proses+'</td><td>'+K.selesai+'</td><td style="color:#3F9B4B;font-weight:700">'+K.ver+'</td></tr>';}).join('');
      ttlHb='RTL terverifikasi per jenis temuan';
      hbMain=mutuHb(katUsed.map(k=>{const K=S.kat[k],p=mutuPct(K.ver,K.n);return {label:MUTU_KAT_NAME[k],v:p,txt:F(p)+'%',col:MUTU_KAT_COL[k],sub:K.ver+' dari '+K.n+' RTL terverifikasi'};}));
    }
    const pics=Object.keys(S.pic).map(n=>({n:n,P:S.pic[n]})).sort((a,b)=>b.P.n-a.P.n).slice(0,4);
    const hbPic=mutuHb(pics.map(o=>{const p=mutuPct(o.P.done,o.P.n);return {label:o.P.n+' RTL',v:p,txt:F(p)+'%',col:'#17365D',sub:mutuCut(o.n,60)+' — '+o.P.done+' ditindaklanjuti'};}));
    const live=S.live.n?mutuHb([{label:'Tidak muncul lagi',v:mutuPct(S.live.tidak,S.live.n),txt:S.live.tidak+' temuan',col:'#3F9B4B'},{label:'Masih muncul',v:mutuPct(S.live.ada,S.live.n),txt:S.live.ada+' temuan',col:'#D64545'}])+'<div class="mut" style="font-size:9px;margin-top:6px">Dari '+S.live.n+' temuan otomatis, dibandingkan dengan data terkini.</div>':'<p class="mut">Cek kondisi terkini tidak disertakan pada laporan ini.</p>';
    const finds=[];
    finds.push('Dari <b>'+S.total+'</b> RTL'+(single?' jenis <b>'+E(MUTU_KAT_NAME[kat])+'</b>':'')+', <b>'+S.done+'</b> ('+F(mutuPct(S.done,S.total))+'%) sudah ditindaklanjuti dan <b>'+S.ver+'</b> ('+F(mutuPct(S.ver,S.total))+'%) sudah diverifikasi UPM.');
    if(single){
      finds.push('RTL terbanyak ada pada mata kuliah <b>'+E(mutuCut(byMk[0].name,70))+'</b> ('+byMk[0].n+' RTL, '+byMk[0].ver+' terverifikasi).');
    }else{
      const bestKat=katUsed.filter(k=>S.kat[k].ver>0).sort((a,b)=>mutuPct(S.kat[b].ver,S.kat[b].n)-mutuPct(S.kat[a].ver,S.kat[a].n))[0];
      finds.push(bestKat?'Persentase terverifikasi tertinggi pada jenis <b>'+E(MUTU_KAT_NAME[bestKat])+'</b> ('+F(mutuPct(S.kat[bestKat].ver,S.kat[bestKat].n))+'%).':'Belum ada RTL yang terverifikasi pada periode ini.');
    }
    finds.push(S.late>0?'<b>'+S.late+'</b> RTL melewati target waktu dan belum selesai.':'Tidak ada RTL yang melewati target waktu.');
    if(S.live.n)finds.push('<b>'+S.live.tidak+'</b> temuan sudah tidak muncul pada data terkini dan <b>'+S.live.ada+'</b> temuan masih muncul.');
    const qr=mutuQr(d),foot=mutuFoot();
    const intro='Laporan ini memuat hasil tindak lanjut atas temuan evaluasi mutu'+(single?' jenis <b>'+E(MUTU_KAT_NAME[kat])+'</b>':'')+'. Pelaksana (Dosen PJMK atau Ketua Prodi) mengisi status, hasil realisasi, dan bukti; Ketua Prodi memeriksa RTL yang dilaksanakan Dosen PJMK; UPM memverifikasi. RTL dinyatakan tuntas setelah berstatus Terverifikasi.';
    const page1='<div class="page"><div class="in">'+mutuTop(d,meta,'LAPORAN HASIL RENCANA TINDAK LANJUT (RTL)',single?'Jenis temuan: '+MUTU_KAT_NAME[kat]:'')
      +'<p class="intro">'+intro+'</p>'
      +'<div class="kpis">'+mutuKpi('#17365D',S.total,'RTL DISUSUN','Rencana tindak lanjut atas '+(d.rows||[]).filter(r=>r.rtl.length).length+' temuan evaluasi.')
      +mutuKpi('#0EA5E9',F(mutuPct(S.done,S.total))+'%','SUDAH DITINDAKLANJUTI',S.done+' RTL berstatus Selesai, Diperiksa Kaprodi, atau Terverifikasi.')
      +mutuKpi('#3F9B4B',F(mutuPct(S.ver,S.total))+'%','TERVERIFIKASI UPM',S.ver+' RTL telah diverifikasi dan dinyatakan tuntas.')
      +mutuKpi('#D64545',S.late,'RTL TERLAMBAT','RTL yang melewati target waktu dan belum selesai.')+'</div>'
      +'<div class="row r2"><div class="box"><span class="ttl">Distribusi status RTL</span>'+donut+'</div>'
      +'<div class="box"><span class="ttl">'+ttlRecap+'</span><table><thead><tr>'+recapHead+'</tr></thead><tbody>'+recap+'</tbody></table></div></div>'
      +'<div class="row r3"><div class="box"><span class="ttl">'+ttlHb+'</span>'+hbMain+'</div>'
      +'<div><div class="box"><span class="ttl">PIC dengan RTL terbanyak</span>'+hbPic+'</div><div class="box" style="margin-top:10px"><span class="ttl">Kondisi terkini temuan</span>'+live+'</div></div></div>'
      +'<div class="fd"><div style="flex:1"><span class="ttl">Temuan utama</span><ul>'+finds.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'+qr+'</div></div>'+foot+'</div>';
    if(opt.noLamp)return page1;
    const fu=mutuRtlList(d).filter(o=>MUTU_DONE.indexOf(o.x.status)>=0).sort((a,b)=>MUTU_RTL.indexOf(b.x.status)-MUTU_RTL.indexOf(a.x.status)||MUTU_KAT.indexOf(mutuKat(a.r))-MUTU_KAT.indexOf(mutuKat(b.r)));
    const stCol=s=>MUTU_RTL_COL[MUTU_RTL.indexOf(s)]||'#334155';
    const nCol=single?7:8;
    const lamp=fu.length?fu.map((o,i)=>{const x=o.x;return '<tr><td>'+(i+1)+'</td>'+(single?'':'<td class="l">'+E(mutuJenis(o.r))+'</td>')+'<td class="l">'+E(o.r.mk||'—')+'</td><td class="l">'+E(mutuCut(x.rencana,160))+'</td><td class="l">'+E(x.pic||'—')+'</td><td class="l">'+E(mutuCut(x.hasil,220))+'</td><td>'+(/^https?:\/\//i.test(x.bukti||'')?'<a href="'+mutuAttr(x.bukti)+'">Tautan</a>':'—')+'</td><td style="color:'+stCol(x.status)+';font-weight:700">'+E(x.status)+'</td></tr>';}).join(''):'<tr><td colspan="'+nCol+'" class="mut">Belum ada RTL yang ditindaklanjuti pada filter ini.</td></tr>';
    const page2='<div class="page pb flow"><div class="in"><span class="ttl">Lampiran — Hasil tindak lanjut atas temuan evaluasi'+(single?' jenis '+E(MUTU_KAT_NAME[kat]):'')+'</span><table><thead><tr><th>No</th>'+(single?'':'<th>Jenis</th>')+'<th>Mata kuliah</th><th>Rencana tindak lanjut</th><th>PIC</th><th>Hasil realisasi</th><th>Bukti</th><th>Status</th></tr></thead><tbody>'+lamp+'</tbody></table></div></div>';
    return page1+page2;
  }
  function openRtlInfographic(d,meta,win,mode){
    mode=mode||'';
    let html='';
    if(mode==='SPLIT'){
      html=rtlPages(d,meta,'',{noLamp:true});
      MUTU_KAT.filter(k=>mutuRtlList(d).some(o=>mutuKat(o.r)===k)).forEach(k=>{html+=rtlPages(mutuView(d,k),meta,k,{});});
    }else html=rtlPages(mutuView(d,mode),meta,mode,{});
    if(!html){if(win)try{win.close();}catch(e){}showToast(mode&&mode!=='SPLIT'?'Belum ada rencana tindak lanjut untuk jenis ini pada filter yang dipilih.':'Belum ada rencana tindak lanjut pada filter ini.');return;}
    mutuOpen('Laporan Hasil RTL'+(mode&&mode!=='SPLIT'?' - '+MUTU_KAT_NAME[mode]:''),html,win);
  }

  /* ---------- Halaman menu: Laporan Monitoring dan Evaluasi / Laporan Hasil RTL ---------- */
  function renderMutuReport(kind){
    const isRtl=kind==='rtl';
    const ui=moduleRoot(isRtl?'Laporan Hasil RTL':'Laporan Monitoring dan Evaluasi',isRtl?'Hasil temuan evaluasi yang sudah ditindaklanjuti: status RTL, hasil realisasi, bukti, dan verifikasi. Laporan dapat dibuat untuk semua jenis temuan atau per jenis temuan.':'Rekap temuan evaluasi yang telah dikirim UPM beserta status penanganannya. Laporan dapat dibuat untuk semua jenis temuan atau per jenis temuan.');
    const canDelete=!!(currentUser&&currentUser.role==='UPM');
    if(!isRtl){
      const notifBox=el('div');notifBox.style.cssText='margin:0 0 16px 0';ui.panel.appendChild(notifBox);
      if(!(currentUser&&currentUser.role==='PIMPINAN'))callServer('apiGetQualityNotifications',[sessionToken],items=>{
        notifBox.textContent='';
        if(items&&items.length){
          notifBox.appendChild(el('h4',null,'Notifikasi Evaluasi Mutu'));
          items.forEach(n=>{
            const card=el('div','info-note');card.style.cssText='display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap;margin:8px 0';
            const body=el('div');body.appendChild(el('strong',null,n.title||'Evaluasi Mutu Baru'));body.appendChild(el('p',null,n.message||''));card.appendChild(body);
            const read=mkBtn('Tandai sudah dibaca','secondary-btn');read.onclick=()=>callServer('apiMarkQualityNotificationRead',[sessionToken,n.id],()=>{card.remove();if(!notifBox.querySelector('.info-note'))notifBox.textContent='Tidak ada notifikasi baru.';},e=>showToast(serverError(e)));
            card.appendChild(read);notifBox.appendChild(card);
          });
        }else notifBox.textContent='Tidak ada notifikasi baru.';
      },e=>{notifBox.textContent='Notifikasi tidak dapat dimuat: '+serverError(e);});
    }
    const fbar=el('div','form-grid');
    const taW=field('Tahun Akademik','mtTa','select'),semW=field('Semester','mtSem','select'),katW=field('Jenis Temuan','mtKat','select');fbar.append(taW,semW,katW);ui.panel.appendChild(fbar);
    const taSel=taW.querySelector('select'),semSel=semW.querySelector('select'),katSel=katW.querySelector('select');
    taSel.add(new Option('Semua Tahun Akademik',''));semSel.add(new Option('Semua Semester',''));
    katSel.add(new Option('Semua jenis temuan',''));MUTU_KAT.forEach(k=>katSel.add(new Option(MUTU_KAT_NAME[k],k)));
    const act=el('div','form-actions');
    const ib=mkBtn('Buat Infografis Laporan (PDF)','primary-btn'),ibAll=mkBtn('Cetak Semua Jenis (1 PDF)','secondary-btn'),ex=mkBtn('Unduh Excel','secondary-btn');
    ibAll.title='Satu PDF berisi ringkasan semua jenis, lalu satu bagian untuk setiap jenis temuan';
    act.append(ib,ibAll,ex);
    let liveCb=null;
    if(isRtl){const lb=document.createElement('label');lb.style.cssText='display:inline-flex;gap:8px;align-items:center;font-weight:600;margin-left:8px';liveCb=document.createElement('input');liveCb.type='checkbox';liveCb.style.cssText='width:18px;height:18px;margin:0';lb.append(liveCb,document.createTextNode('Sertakan cek kondisi terkini (lebih lama)'));act.appendChild(lb);}
    ui.panel.appendChild(act);
    const out=el('div');ui.panel.appendChild(out);
    let data=null,seq=0,optReady=false,shown=100;
    const txt=(sel,def)=>sel.value?sel.options[sel.selectedIndex].text:def;
    const metaOf=()=>({ta:txt(taSel,'Semua Tahun Akademik'),sem:semSel.value?txt(semSel,''):''});
    const katName=()=>katSel.value?MUTU_KAT_NAME[katSel.value]:'';
    function fillSem(){semSel.innerHTML='';semSel.add(new Option('Semua Semester',''));((data&&data.semester)||[]).filter(x=>!taSel.value||x.tahunAkademikId===taSel.value).forEach(x=>semSel.add(new Option(x.name,x.id)));}
    function updBtn(){ib.textContent=katSel.value?'Buat Infografis '+katName()+' (PDF)':'Buat Infografis Laporan (PDF)';}
    function load(){
      const my=++seq;out.textContent='Memuat data...';
      const f={};if(taSel.value)f.tahunAkademikId=taSel.value;if(semSel.value)f.semId=semSel.value;if(liveCb&&liveCb.checked)f.cekLive=true;if(!isRtl)f.sesuai=true;
      callServer('apiGetMonitoringTemuan',[sessionToken,f],d=>{
        if(my!==seq)return;data=d;
        if(!optReady){optReady=true;(d.tahunAkademik||[]).forEach(x=>taSel.add(new Option(x.name,x.id)));fillSem();}
        shown=100;render();
      },e=>{if(my===seq)out.textContent=serverError(e);});
    }
    taSel.addEventListener('change',()=>{fillSem();load();});semSel.addEventListener('change',load);
    katSel.addEventListener('change',()=>{updBtn();if(data){shown=100;render();}});
    if(liveCb)liveCb.addEventListener('change',load);
    function render(){
      out.textContent='';
      const V=mutuView(data,katSel.value),single=!!katSel.value;
      const grid=el('div','stats-grid');out.appendChild(grid);
      if(!isRtl){
        const S=mutuMonevStats(V);
        grid.appendChild(statCard('Temuan dikirim UPM',S.total,'▤',single?katName():'Pada periode terpilih'));
        grid.appendChild(statCard('Sudah ada RTL',S.withRtl,'▦',F2pct(S.withRtl,S.total)));
        grid.appendChild(statCard('Belum ditangani',S.belum,'⚑','Tanpa RTL atau belum dilaksanakan'));
        grid.appendChild(statCard('Terverifikasi',S.tuntas,'✓','Seluruh RTL terverifikasi UPM'));
        out.appendChild(el('h4',null,'Data yang sudah sesuai (kondisi data saat ini)'));
        const SR=monevSesuaiRows(V,katSel.value);
        if(SR.length){
          const wS=el('div','table-wrap');wS.appendChild(mutuCenterTable(['Jenis','Objek yang dievaluasi','Sudah sesuai','Masih temuan','% Sesuai'],SR.map(r=>[r.name,r.total+' '+r.unit,r.sesuai,r.temuan,mutuF2(r.pct)+'%'])));out.appendChild(wS);
          out.appendChild(el('p','muted','Dihitung dari data terkini terhadap ambang '+(data.sesuai&&data.sesuai.threshold!=null?mutuF2(data.sesuai.threshold)+'%':'mutu')+'. Angka ini dapat berbeda dari temuan yang dicatat UPM di bawah.'));
        }else out.appendChild(el('p','muted',data.sesuai?'Belum ada data yang dievaluasi pada filter ini.':'Data kesesuaian belum tersedia. Pastikan kode server versi terbaru sudah di-deploy.'));
        out.appendChild(el('h4',null,single?'Rekapitulasi temuan per mata kuliah — '+katName():'Rekapitulasi temuan per jenis'));
        let rec,head;
        if(single){head=['Mata kuliah','Temuan','Sudah ada RTL','Belum ditangani','Terverifikasi'];rec=mutuByMk(V.rows||[]).map(o=>[o.name,o.n,o.rtl,o.belum,o.ver]);}
        else{head=['Jenis temuan','Temuan','Sudah ada RTL','Belum ditangani','Terverifikasi'];rec=MUTU_KAT.filter(k=>S.kat[k].n>0).map(k=>{const K=S.kat[k];return [MUTU_KAT_NAME[k],K.n,K.rtl,K.belum,K.ver];});}
        const w1=el('div','table-wrap');w1.appendChild(mutuCenterTable(head,rec.length?rec:[['Belum ada temuan',null,null,null,null]],{placeholder:!rec.length}));out.appendChild(w1);
        out.appendChild(el('h4',null,'Daftar temuan'));
        const rows=V.rows||[];
        if(!rows.length){out.appendChild(el('p','muted','Belum ada temuan evaluasi'+(single?' jenis '+katName():'')+' pada periode ini.'));return;}
        const heads=['No','Jenis','Mata kuliah','Temuan','Pelaksana','Status','Dicatat'].concat(canDelete?['Aksi']:[]);
        const vis=rows.slice(0,shown);
        const t=mutuCenterTable(heads,vis.map((r,i)=>[i+1,mutuJenis(r),r.mk||'—',mutuCut(r.analisis,180),r.pelaksana,r.status,r.dibuat||'—'].concat(canDelete?['']:[])),{nowrap:[1,4,5,6],minWidth:{2:'150px',3:'260px'}});
        Array.from(t.querySelectorAll('tbody tr')).forEach((tr,i)=>{
          const r=vis[i];tr.children[5].textContent='';tr.children[5].appendChild(tmnBadge(r.status,tmnStTone(r.status)));
          if(canDelete){
            const td=tr.lastElementChild;td.textContent='';
            const del=mkBtn('Hapus','danger-btn');del.title='Hapus temuan evaluasi ini beserta rencana tindak lanjutnya';
            del.onclick=()=>{
              if(!confirm('Hapus temuan evaluasi ini?\n\n'+(r.mk?r.mk+'\n':'')+String(r.analisis||'').slice(0,160)+'\n\nRencana tindak lanjut dan notifikasi terkait ikut terhapus. Tindakan ini tidak dapat dibatalkan.'))return;
              del.disabled=true;
              callServer('apiDeleteObeEvaluation',[sessionToken,r.id],res=>{alert((res&&res.message)||'Temuan evaluasi dihapus.');load();},e=>{del.disabled=false;alert(serverError(e));});
            };
            td.appendChild(del);
          }
        });
        const w2=el('div','table-wrap');w2.appendChild(t);out.appendChild(w2);
        if(rows.length>vis.length){const more=mkBtn('Tampilkan '+Math.min(100,rows.length-vis.length)+' berikutnya','secondary-btn');more.onclick=()=>{shown+=100;render();};out.appendChild(more);}
        out.appendChild(el('p','muted','Menampilkan '+vis.length+' dari '+rows.length+' temuan.'));
      }else{
        const S=mutuRtlStats(V);
        grid.appendChild(statCard('RTL disusun',S.total,'▦',single?katName():'Rencana tindak lanjut'));
        grid.appendChild(statCard('Sudah ditindaklanjuti',S.done,'◔',F2pct(S.done,S.total)));
        grid.appendChild(statCard('Terverifikasi UPM',S.ver,'✓',F2pct(S.ver,S.total)));
        grid.appendChild(statCard('RTL terlambat',S.late,'⚑','Melewati target waktu'));
        out.appendChild(el('h4',null,'Distribusi status RTL'+(single?' — '+katName():'')));
        const w1=el('div','table-wrap');w1.appendChild(mutuCenterTable(['Status RTL','Jumlah','Persentase'],MUTU_RTL.map(s=>[s,S.st[s]||0,mutuF2(mutuPct(S.st[s]||0,S.total))+'%'])));out.appendChild(w1);
        out.appendChild(el('h4',null,'Hasil tindak lanjut'));
        const fu=mutuRtlList(V).filter(o=>MUTU_DONE.indexOf(o.x.status)>=0).sort((a,b)=>MUTU_RTL.indexOf(b.x.status)-MUTU_RTL.indexOf(a.x.status)||MUTU_KAT.indexOf(mutuKat(a.r))-MUTU_KAT.indexOf(mutuKat(b.r)));
        if(!fu.length){out.appendChild(el('p','muted','Belum ada RTL'+(single?' jenis '+katName():'')+' yang ditindaklanjuti (berstatus Selesai, Diperiksa Kaprodi, atau Terverifikasi) pada periode ini.'));return;}
        const vis=fu.slice(0,shown);
        const t=mutuCenterTable(['No','Jenis','Mata kuliah','Rencana tindak lanjut','PIC','Hasil realisasi','Bukti','Status'],vis.map((o,i)=>[i+1,mutuJenis(o.r),o.r.mk||'—',mutuCut(o.x.rencana,140),o.x.pic||'—',mutuCut(o.x.hasil,200),'',o.x.status]),{nowrap:[1,6,7],minWidth:{2:'150px',3:'220px',5:'220px'}});
        Array.from(t.querySelectorAll('tbody tr')).forEach((tr,i)=>{
          const x=vis[i].x;
          const tb=tr.children[6];tb.textContent='';
          if(/^https?:\/\//i.test(x.bukti||'')){const a=el('a',null,'Tautan');a.href=x.bukti;a.target='_blank';a.rel='noopener';tb.appendChild(a);}else tb.textContent='—';
          const ts=tr.children[7];ts.textContent='';ts.appendChild(tmnBadge(x.status,tmnStTone(x.status)));
        });
        const w2=el('div','table-wrap');w2.appendChild(t);out.appendChild(w2);
        if(fu.length>vis.length){const more=mkBtn('Tampilkan '+Math.min(100,fu.length-vis.length)+' berikutnya','secondary-btn');more.onclick=()=>{shown+=100;render();};out.appendChild(more);}
        out.appendChild(el('p','muted','Menampilkan '+vis.length+' dari '+fu.length+' RTL yang sudah ditindaklanjuti.'));
      }
    }
    const F2pct=(a,b)=>b?mutuF2(a*100/b)+'% dari total':'—';
    function buat(mode){
      if(!data){showToast('Data belum dimuat.');return;}
      const win=window.open('','_blank');if(!win){showToast('Pop-up diblokir browser. Izinkan pop-up lalu coba lagi.');return;}
      try{win.document.write('<p style="font-family:Arial;padding:24px">Menyusun infografis...</p>');}catch(e){}
      const meta=metaOf(),snap=data;
      loadQrLib(()=>{if(isRtl)openRtlInfographic(snap,meta,win,mode);else openMonevInfographic(snap,meta,win,mode);});
    }
    ib.onclick=()=>buat(katSel.value);
    ibAll.onclick=()=>buat('SPLIT');
    ex.onclick=()=>{
      if(!data){showToast('Data belum dimuat.');return;}
      const V=mutuView(data,katSel.value),suffix=katSel.value?'_'+katSel.value.toLowerCase():'';
      if(!isRtl){
        const head=['Jenis','Mata kuliah','Temuan','Aktual','Target','Pelaksana','Status','Dicatat'];
        const conv=rs=>rs.map(r=>[mutuJenis(r),r.mk||'',r.analisis,r.aktual,r.target,r.pelaksana,r.status,r.dibuat||'']);
        const sheets=[{name:katSel.value?katName():'Semua temuan',rows:[head].concat(conv(V.rows||[]))}];
        const SRx=monevSesuaiRows(data,katSel.value);
        if(SRx.length)sheets.push({name:'Kesesuaian',rows:[['Jenis','Objek yang dievaluasi','Satuan','Sudah sesuai','Masih temuan','% Sesuai']].concat(SRx.map(r=>[r.name,r.total,r.unit,r.sesuai,r.temuan,Math.round(r.pct*100)/100]))});
        const LB=data.sesuai&&data.sesuai.daftar;
        if(LB){const lr=[];MUTU_KAT.forEach(k=>{if(katSel.value&&k!==katSel.value)return;(LB[k]||[]).forEach(x=>lr.push([MUTU_KAT_NAME[k],x.kode,x.nama,x.semester,x.pjmk,x.ket]));});if(lr.length)sheets.push({name:'Daftar Sesuai',rows:[['Jenis','Kode','Mata kuliah / CPL','Semester','PJMK','Keterangan']].concat(lr)});}
        if(!katSel.value)MUTU_KAT.forEach(k=>{const rs=(data.rows||[]).filter(r=>mutuKat(r)===k);if(rs.length)sheets.push({name:MUTU_KAT_NAME[k],rows:[head].concat(conv(rs))});});
        exportXlsx('laporan_monitoring_evaluasi'+suffix+'.xlsx',sheets);
      }else{
        const head=['Jenis','Mata kuliah','Masalah','Rencana','PIC','Target waktu','Status','Hasil realisasi','Bukti','Terlambat'];
        const conv=d=>mutuRtlList(d).map(o=>[mutuJenis(o.r),o.r.mk||'',o.x.masalah,o.x.rencana,o.x.pic,o.x.target,o.x.status,o.x.hasil,o.x.bukti,o.x.terlambat?'Ya':'']);
        const sheets=[{name:katSel.value?katName():'Semua RTL',rows:[head].concat(conv(V))}];
        if(!katSel.value)MUTU_KAT.forEach(k=>{const rs=conv(mutuView(data,k));if(rs.length)sheets.push({name:MUTU_KAT_NAME[k],rows:[head].concat(rs)});});
        exportXlsx('laporan_hasil_rtl'+suffix+'.xlsx',sheets);
      }
    };
    load();
  }

  /* ---------- ADMIN: PESERTA KULIAH ---------- */
  function renderEnrollment(){
    const ui=moduleRoot('Peserta Kuliah','Pilih Tahun Akademik dan Semester, lalu Mata Kuliah dan Kelas, kemudian daftarkan mahasiswa berdasarkan NIM. Kelas dibuat melalui menu Penugasan Tim Dosen. Peserta menjadi dasar Input Nilai dosen dan portal mahasiswa.');
    const grid=el('div','form-grid');ui.panel.appendChild(grid);
    const taW=field('Tahun Akademik','enrTa','select'),semW=field('Semester','enrSem','select'),mkW=field('Mata Kuliah','enrMk','select'),klW=field('Kelas','enrKelas','select');
    grid.append(taW,semW,mkW,klW);
    const taS=taW.querySelector('select'),semS=semW.querySelector('select'),mkS=mkW.querySelector('select'),sel=klW.querySelector('select');
    mkW.classList.add('hidden');klW.classList.add('hidden');
    const msg=el('div','message');
    const ta=el('textarea');ta.rows=5;ta.style.cssText='width:100%;margin:6px 0';ta.placeholder='Tempel daftar NIM (satu per baris), atau unggah Excel/CSV kolom pertama berisi NIM';
    const file=el('input');file.type='file';file.accept='.xlsx,.xls,.csv';
    const tpl=mkBtn('Unduh template','secondary-btn');tpl.onclick=()=>downloadImportTemplate('NIM','template_peserta_kuliah.xlsx');
    file.onchange=()=>{const f=file.files[0];if(!f||typeof XLSX==='undefined')return;const rd=new FileReader();rd.onload=ev=>{try{const wb=XLSX.read(ev.target.result,{type:'array'});const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1});
      const nims=rows.map(r=>String((r&&r[0])===undefined?'':r[0]).trim()).filter(x=>x&&x.toUpperCase()!=='NIM');ta.value=(ta.value?ta.value+'\n':'')+nims.join('\n');msg.textContent=nims.length+' NIM dibaca dari file.';}catch(err){msg.textContent='File tidak dapat dibaca.';}};rd.readAsArrayBuffer(f);};
    const add=mkBtn('Tambahkan ke Kelas','primary-btn');
    const list=el('div','table-wrap');list.style.marginTop='16px';
    const tools=el('div');tools.style.cssText='display:flex;gap:10px;align-items:center;flex-wrap:wrap';tools.append(file,tpl);
    const ren=mkBtn('Ganti nama kelas','secondary-btn');ren.title='Ganti nama kelas terpilih tanpa kehilangan peserta, nilai, dan penugasan dosen';
    const hRow=el('div');hRow.style.cssText='display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:16px';hRow.append(el('h4',null,'Peserta kelas ini'),ren);
    ui.panel.append(el('label',null,'Daftar NIM'),ta,tools,add,msg,hRow,list);
    let classes=[];
    const opt=(s,v,t)=>s.add(new Option(t,v));
    function uniqOpts(items,idKey,labelFn){const seen={},out=[];items.forEach(c=>{const id=String(c[idKey]||'');if(!seen[id]){seen[id]=1;out.push([id,labelFn(c)]);}});return out;}
    function fillTa(keep){
      taS.innerHTML='';opt(taS,'','— Pilih Tahun Akademik —');
      uniqOpts(classes,'taId',c=>c.taNama||'—').sort((x,y)=>String(y[1]).localeCompare(String(x[1]))).forEach(o=>opt(taS,o[0],o[1]));
      if(keep!==undefined&&Array.from(taS.options).some(o=>o.value===keep))taS.value=keep;
    }
    function inTa(){return classes.filter(c=>String(c.taId||'')===taS.value);}
    function fillSem(keep){
      semS.innerHTML='';opt(semS,'','— Pilih Semester —');semS.disabled=!taS.value;
      if(taS.value)uniqOpts(inTa(),'semId',c=>c.semNama||'—').sort((x,y)=>String(x[1]).localeCompare(String(y[1]))).forEach(o=>opt(semS,o[0],o[1]));
      if(keep&&Array.from(semS.options).some(o=>o.value===keep))semS.value=keep;
    }
    function inSem(){return inTa().filter(c=>String(c.semId)===semS.value);}
    function fillMk(keep){
      mkS.innerHTML='';opt(mkS,'','— Pilih Mata Kuliah —');mkW.classList.toggle('hidden',!semS.value);
      if(semS.value)uniqOpts(inSem(),'mkId',c=>(c.mkKode?c.mkKode+' - ':'')+(c.mkNama||'')).sort((x,y)=>String(x[1]).localeCompare(String(y[1]))).forEach(o=>opt(mkS,o[0],o[1]));
      if(keep&&Array.from(mkS.options).some(o=>o.value===keep))mkS.value=keep;
    }
    function fillKelas(keep){
      sel.innerHTML='';klW.classList.toggle('hidden',!mkS.value);
      if(!mkS.value){return;}
      const ks=inSem().filter(c=>String(c.mkId)===mkS.value).sort((x,y)=>String(x.kelas).localeCompare(String(y.kelas)));
      if(ks.length!==1)opt(sel,'','— Pilih Kelas —');
      ks.forEach(c=>opt(sel,c.id,'Kelas '+c.kelas+' ('+c.jumlah+' mhs)'));
      if(keep&&Array.from(sel.options).some(o=>o.value===keep))sel.value=keep;
      else if(ks.length===1)sel.value=ks[0].id;
    }
    function current(){return classes.find(c=>c.id===sel.value)||null;}
    function loadList(){
      const cur=current();
      if(!cur){list.textContent='';return;}list.textContent='Memuat...';
      callServer('apiGetKelasPeserta',[sessionToken,cur.id],rows=>{list.textContent='';if(!rows.length){list.textContent='Belum ada peserta pada kelas ini.';return;}
        const t=obeTable(['No','NIM','Nama','Tahun Akademik','Semester','Mata Kuliah','Kelas',''],rows.map((r,i)=>[i+1,r.nim,r.nama,cur.taNama||'',cur.semNama||'',(cur.mkKode?cur.mkKode+' - ':'')+(cur.mkNama||''),cur.kelas||'','']));list.appendChild(t);
        t.querySelectorAll('tbody tr').forEach((tr,i)=>{const b=iconActionBtn('trash','Keluarkan dari kelas');b.onclick=()=>{if(!confirm('Keluarkan '+rows[i].nama+' dari kelas ini?'))return;callServer('apiSaveKelasPeserta',[sessionToken,{kelasId:cur.id,action:'remove',pesertaIds:[rows[i].pesertaId]}],r=>{showToast(r.message);loadList();refreshKelas(true);},e=>showToast(serverError(e)));};tr.lastChild.textContent='';tr.lastChild.appendChild(b);});
        // ===== Keluarkan masal: kotak centang per baris + pilih semua =====
        const bulk=el('div');bulk.style.cssText='display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:0 0 10px';
        const info=el('span','muted','0 dipilih dari '+rows.length+' peserta');
        const bSel=mkBtn('Keluarkan yang Dipilih','table-save');bSel.disabled=true;
        const bAll=mkBtn('Keluarkan Semua ('+rows.length+')','table-save');
        bulk.append(info,bSel,bAll);list.insertBefore(bulk,t);
        const cbStyle='width:auto;padding:0;margin:0;cursor:pointer;transform:scale(1.15)';
        const allCb=document.createElement('input');allCb.type='checkbox';allCb.style.cssText=cbStyle;allCb.title='Pilih semua';
        const th0=document.createElement('th');th0.appendChild(allCb);t.querySelector('thead tr').insertBefore(th0,t.querySelector('thead tr').firstChild);
        const cbs=[];
        t.querySelectorAll('tbody tr').forEach(tr=>{const cb=document.createElement('input');cb.type='checkbox';cb.style.cssText=cbStyle;cbs.push(cb);const td=document.createElement('td');td.appendChild(cb);tr.insertBefore(td,tr.firstChild);});
        const picked=()=>rows.filter((r,i)=>cbs[i].checked);
        const upd=()=>{const n=picked().length;info.textContent=n+' dipilih dari '+rows.length+' peserta';bSel.disabled=n===0;bSel.textContent=n?'Keluarkan '+n+' yang Dipilih':'Keluarkan yang Dipilih';allCb.checked=n===rows.length;allCb.indeterminate=n>0&&n<rows.length;};
        cbs.forEach(cb=>cb.onchange=upd);
        allCb.onchange=()=>{cbs.forEach(cb=>cb.checked=allCb.checked);upd();};
        const doRemove=(chosen,text)=>{
          if(!chosen.length)return;
          if(!confirm(text))return;
          bSel.disabled=true;bAll.disabled=true;info.textContent='Memproses '+chosen.length+' peserta...';
          callServer('apiSaveKelasPeserta',[sessionToken,{kelasId:cur.id,action:'remove',pesertaIds:chosen.map(r=>r.pesertaId)}],r=>{showToast(r.message);loadList();refreshKelas(true);},e=>{bAll.disabled=false;upd();showToast(serverError(e));});
        };
        bSel.onclick=()=>{const c=picked();doRemove(c,'Keluarkan '+c.length+' peserta terpilih dari kelas ini?\n\nPeserta dinonaktifkan dari kelas (nilai yang sudah ada tidak dihapus).');};
        bAll.onclick=()=>doRemove(rows,'Keluarkan SEMUA '+rows.length+' peserta dari kelas ini?\n\nPeserta dinonaktifkan dari kelas (nilai yang sudah ada tidak dihapus).');
      },e=>list.textContent=serverError(e));
    }
    function refreshKelas(keep){
      const k=keep?{ta:taS.value,sem:semS.value,mk:mkS.value,kl:sel.value}:null;
      callServer('apiGetEnrollmentOverview',[sessionToken],rows=>{
        classes=rows||[];
        if(!classes.length){taS.innerHTML='';opt(taS,'','Belum ada kelas — buat melalui Penugasan Tim Dosen');semS.innerHTML='';mkW.classList.add('hidden');klW.classList.add('hidden');list.textContent='';return;}
        if(k){fillTa(k.ta);fillSem(k.sem);fillMk(k.mk);fillKelas(k.kl);return;}
        fillTa();
        const st=appData&&appData.appSettings||{};
        if(st.tahunAkademikAktif&&Array.from(taS.options).some(o=>o.value===String(st.tahunAkademikAktif))){
          taS.value=String(st.tahunAkademikAktif);fillSem();
          if(st.semesterAktif&&Array.from(semS.options).some(o=>o.value===String(st.semesterAktif))){semS.value=String(st.semesterAktif);}
          fillMk();fillKelas();loadList();
        }else{fillSem();fillMk();fillKelas();list.textContent='';}
      },e=>msg.textContent=serverError(e));
    }
    taS.addEventListener('change',()=>{fillSem();fillMk();fillKelas();loadList();});
    semS.addEventListener('change',()=>{fillMk();fillKelas();loadList();});
    mkS.addEventListener('change',()=>{fillKelas();loadList();});
    sel.addEventListener('change',loadList);
    ren.onclick=()=>{
      const cur=current();if(!cur){msg.textContent='Pilih kelas yang akan diganti namanya.';return;}
      const nb=prompt('Nama baru untuk Kelas "'+cur.kelas+'" ('+(cur.mkKode?cur.mkKode+' - ':'')+(cur.mkNama||'')+'):',cur.kelas);
      if(nb===null)return;const nama=nb.replace(/\s+/g,' ').trim();
      if(!nama||nama===cur.kelas){msg.textContent='Nama kelas tidak diubah.';return;}
      if(!confirm('Ganti nama Kelas "'+cur.kelas+'" menjadi "'+nama+'"?\n\nPeserta ('+cur.jumlah+' mahasiswa), nilai, dan penugasan dosen tetap mengikuti kelas ini. Bila sudah ada kelas kosong bernama "'+nama+'", kelas kosong itu dinonaktifkan.'))return;
      ren.disabled=true;msg.textContent='Mengganti nama kelas...';
      callServer('apiRenameKelasKuliah',[sessionToken,{kelasId:cur.id,namaBaru:nama}],r=>{ren.disabled=false;showToast('Nama kelas diganti.');msg.textContent=r.message;refreshKelas(true);setTimeout(loadList,400);},e=>{ren.disabled=false;msg.textContent=serverError(e);});
    };
    refreshKelas(false);
    add.onclick=()=>{const cur=current();if(!cur){msg.textContent='Pilih Tahun Akademik, Semester, Mata Kuliah, dan Kelas terlebih dahulu.';return;}
      const nims=ta.value.split(/[\s,;]+/).map(x=>x.trim()).filter(Boolean);add.disabled=true;
      callServer('apiSaveKelasPeserta',[sessionToken,{kelasId:cur.id,action:'add',nims:nims}],r=>{add.disabled=false;msg.textContent=r.message;showToast('Peserta diproses.');ta.value='';loadList();refreshKelas(true);},e=>{add.disabled=false;msg.textContent=serverError(e);});};
  }

  function renderAppSettings(){
    const ui=moduleRoot('Pengaturan Aplikasi','Atur identitas program studi, tahun akademik aktif, dan semester aktif (Ganjil atau Genap). Semester Ganjil mengaktifkan Semester 1, 3, 5, 7; Genap mengaktifkan Semester 2, 4, 6, 8 pada tahun akademik aktif. Dosen dan mahasiswa hanya dapat masuk dan bekerja pada periode aktif.');
    const msg=el('div','message');
    const form=el('div','import-box module-editor-card');form.style.marginTop='14px';
    const grid=el('div','form-grid');form.appendChild(grid);
    const prodiW=field('Nama Program Studi','setProdi','text'),taW=field('Tahun Akademik Aktif','setTa','select'),semW=field('Semester Aktif (Ganjil / Genap)','setSem','select');
    grid.append(prodiW,taW,semW);
    const prodi=prodiW.querySelector('input'),taS=taW.querySelector('select'),semS=semW.querySelector('select');
    const save=mkBtn('Simpan Pengaturan','primary-btn');const act=el('div','form-actions');act.appendChild(save);form.appendChild(act);
    const info=el('div','import-box module-editor-card');info.style.marginTop='14px';
    ui.panel.append(form,msg,info);
    let data=null;
    const semHint=el('p','muted');semHint.style.margin='4px 0 0';form.insertBefore(semHint,act);
    const kindOf=x=>{const n=String(x.NamaSemester||'').toLowerCase();if(n.indexOf('ganjil')>=0)return 'Ganjil';if(n.indexOf('genap')>=0)return 'Genap';const m=n.match(/(\d+)/);return m?(Number(m[1])%2===1?'Ganjil':'Genap'):'';};
    function showAktif(){
      if(!semS.value||!taS.value){semHint.textContent='Pilih Tahun Akademik dan jenis semester. Ganjil mengaktifkan Semester 1, 3, 5, 7; Genap mengaktifkan Semester 2, 4, 6, 8.';return;}
      const list=(data.semester||[]).filter(x=>String(x.TahunAkademikID)===taS.value&&kindOf(x)===semS.value).map(x=>x.NamaSemester||x.SemesterID);
      semHint.textContent=list.length?'Semester yang aktif pada tahun akademik ini: '+list.join(', ')+'.':'Belum ada data Semester '+semS.value+' pada tahun akademik ini. Tambahkan di menu Semester.';
    }
    function fillSem(keep){
      semS.textContent='';semS.add(new Option('— Tidak ditentukan —',''));
      semS.add(new Option('Ganjil (Semester 1, 3, 5, 7)','Ganjil'));semS.add(new Option('Genap (Semester 2, 4, 6, 8)','Genap'));
      if(keep)semS.value=keep;
      showAktif();
    }
    function renderInfo(){
      info.textContent='';info.appendChild(el('h4',null,'Informasi Sistem'));
      const st=data.standards||{};
      const rows=[['Nama aplikasi',data.appName||''],['Versi tampilan',APP_VERSION],['Versi server',data.serverVersion||'(server lama - belum diperbarui)'],['Target CPL',(st.targetCpl!==undefined?st.targetCpl+'%':'—')],['Target mahasiswa mencapai ambang',(st.targetMahasiswa!==undefined?st.targetMahasiswa+'%':'—')],['Nilai ambang',st.threshold!==undefined?String(st.threshold):'—'],['Target CPMK / Sub-CPMK',(st.targetCpmk!==undefined?st.targetCpmk+'% / '+st.targetSubCpmk+'%':'—')]];
      const wrap=el('div','table-wrap');wrap.appendChild(obeTable(['Pengaturan (ditetapkan Ketua Prodi pada menu Standar OBE)','Nilai'],rows));info.appendChild(wrap);
      const counts=data.counts||{};
      const p=el('p','muted','Data tersimpan: '+(counts.Dosen||0)+' dosen, '+(counts.Mahasiswa||0)+' mahasiswa, '+(counts.MataKuliah||0)+' mata kuliah, '+(counts.CPL||0)+' CPL, '+(counts.Akun||0)+' akun.');p.style.marginTop='10px';info.appendChild(p);
      if(data.databaseUrl){const a=el('a',null,'Buka spreadsheet database');a.href=data.databaseUrl;a.target='_blank';a.rel='noopener';info.appendChild(a);}
    }
    taS.addEventListener('change',()=>showAktif());
    semS.addEventListener('change',showAktif);
    msg.textContent='Memuat pengaturan...';
    callServer('apiGetAppSettings',[sessionToken],d=>{
      data=d;msg.textContent='';
      prodi.value=d.programStudi||'';
      taS.textContent='';taS.add(new Option('— Tidak ditentukan —',''));
      (d.tahunAkademik||[]).slice().sort((a,b)=>String(b.NamaTahunAkademik||'').localeCompare(String(a.NamaTahunAkademik||''))).forEach(t=>taS.add(new Option(t.NamaTahunAkademik||t.TahunAkademikID,t.TahunAkademikID)));
      taS.value=d.tahunAkademikAktif||'';fillSem(d.jenisSemesterAktif||'');renderInfo();
    },e=>{msg.textContent=serverError(e);});
    save.onclick=()=>{
      if(!data)return;save.disabled=true;msg.textContent='Menyimpan...';
      const payload={programStudi:prodi.value.trim(),tahunAkademikAktif:taS.value,jenisSemester:semS.value};
      callServer('apiSaveAppSettings',[sessionToken,payload],r=>{
        save.disabled=false;msg.textContent=r.message;showToast(r.message);
        if(appData)appData.appSettings=Object.assign({},appData.appSettings||{},{programStudi:payload.programStudi,tahunAkademikAktif:payload.tahunAkademikAktif,semesterAktif:r.semesterAktif||'',jenisSemesterAktif:payload.jenisSemester});data.tahunAkademikAktif=payload.tahunAkademikAktif;data.semesterAktif=r.semesterAktif||'';data.jenisSemesterAktif=payload.jenisSemester;renderInfo();dropApiMemo();
      },e=>{save.disabled=false;msg.textContent=serverError(e);});
    };
  }

  function renderStandardsRadar(items){
    const canvas=$('obeStandardsRadar');
    if(!canvas || typeof Chart==='undefined') return;
    if(standardsChart) standardsChart.destroy();
    const labels=items.map(x=>x.label);
    const values=items.map(x=>Math.max(0,Math.min(100,Number(x.value)||0)));
    standardsChart=new Chart(canvas,{
      type:'radar',
      data:{labels:labels,datasets:[{
        label:'Standar OBE',data:values,fill:true,
        backgroundColor:'rgba(55, 116, 180, 0.18)',
        borderColor:'#3774b4',pointBackgroundColor:'#17365d',
        pointBorderColor:'#fff',pointHoverBackgroundColor:'#fff',
        pointHoverBorderColor:'#17365d',borderWidth:2,pointRadius:4
      }]},
      options:{responsive:true,maintainAspectRatio:false,
        scales:{r:{min:0,max:100,ticks:{stepSize:20,backdropColor:'transparent',font:{size:9}},
          pointLabels:{font:{size:10,weight:'600'},color:'#52657c'},grid:{color:'#e6edf5'},angleLines:{color:'#e6edf5'}}},
        plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>ctx.formattedValue+'%'}}}}
    });
  }

  function installBulkAccountBox(){
    if($('bulkAccountBox'))return;
    const anchor=$('accountsTableWrap');if(!anchor)return;
    const box=document.createElement('div');box.id='bulkAccountBox';box.className='import-box module-editor-card';box.style.margin='0 0 16px';
    box.innerHTML='<div class="section-heading"><h4>Buat Akun Massal</h4></div><p class="muted">Membuat akun untuk semua Dosen atau Mahasiswa aktif yang belum punya akun. Username = NIM (mahasiswa) atau NUPTK/NIDN (dosen). Password awal dibuat acak dan unik per akun, lalu diunduh sebagai file Excel satu kali saja.</p>'
      +'<div class="form-grid"><div><label>Buat akun untuk</label><select id="bulkTarget"><option value="Mahasiswa">Mahasiswa</option><option value="Dosen">Dosen</option></select></div></div>'
      +'<div class="form-actions" style="margin-top:12px"><button type="button" class="secondary-btn" id="bulkPreview">Pratinjau</button><button type="button" class="primary-btn" id="bulkCreate">Buat Akun &amp; Unduh Excel</button></div><div id="bulkMsg" class="message"></div>';
    anchor.parentNode.insertBefore(box,anchor);
    box.classList.add('hidden');
    const refresh=$('refreshAccounts');
    if(refresh&&!$('openBulkAccount')){
      const openBtn=document.createElement('button');openBtn.type='button';openBtn.id='openBulkAccount';openBtn.className='secondary-btn';openBtn.textContent='👥 Buat Akun Massal';
      const group=document.createElement('div');group.style.cssText='display:flex;gap:10px;flex-wrap:wrap;align-items:center';
      refresh.parentNode.insertBefore(group,refresh);group.append(openBtn,refresh);
      openBtn.onclick=()=>{box.classList.toggle('hidden');if(!box.classList.contains('hidden'))box.scrollIntoView({behavior:'smooth',block:'start'});};
    }
    const msg=$('bulkMsg'),pv=$('bulkPreview'),cr=$('bulkCreate');
    const report=r=>r.message+(r.skippedCount?' Dilewati: '+r.skipped.slice(0,5).join(' | ')+(r.skippedCount>5?' | ...':''):'');
    pv.onclick=()=>{pv.disabled=true;msg.textContent='Memeriksa data...';callServer('apiBulkCreateAccounts',[sessionToken,{target:$('bulkTarget').value,dryRun:true}],r=>{pv.disabled=false;msg.textContent=report(r);},e=>{pv.disabled=false;msg.textContent=serverError(e);});};
    cr.onclick=()=>{
      const t=$('bulkTarget').value;if(!confirm('Buat akun untuk semua '+t+' aktif yang belum punya akun?'))return;
      cr.disabled=pv.disabled=true;msg.textContent='Membuat akun, mohon tunggu...';
      callServer('apiBulkCreateAccounts',[sessionToken,{target:t,dryRun:false}],r=>{
        cr.disabled=pv.disabled=false;msg.textContent=report(r);showToast(r.message);
        if(r.created.length){
          if(typeof XLSX==='undefined'){msg.textContent+=' Library Excel belum dimuat, password tidak dapat diunduh.';}
          else{const aoa=[['Username','Nama','Role','Password awal']].concat(r.created.map(x=>[x.username,x.nama,x.role,x.password]));
            const ws=XLSX.utils.aoa_to_sheet(aoa);ws['!cols']=[{wch:22},{wch:34},{wch:12},{wch:20}];const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'AKUN');
            XLSX.writeFile(wb,'AKUN_'+t.toUpperCase()+'_'+new Date().toISOString().slice(0,10)+'.xlsx');
            msg.textContent+=' File Excel berisi password awal sudah diunduh. Simpan dengan aman; password tidak dapat dilihat lagi.';}
        }
        loadAccounts();
      },e=>{cr.disabled=pv.disabled=false;msg.textContent=serverError(e);});
    };
  }

  function loadAccounts(){
    installUnifiedModuleStyles();
    installBulkAccountBox();
    const accountRoot=$('accountManagement');if(accountRoot)accountRoot.classList.add('module-page-card');
    ['accountFormBox','accessBox'].forEach(id=>{const el=$(id);if(el)el.classList.add('module-editor-card');});
    const accountTable=$('accountsTableWrap');if(accountTable)accountTable.classList.add('table-wrap','module-table-wrap');
    $('accountsTableWrap').innerHTML='<p class="muted">Memuat akun...</p>';
    callServer('apiGetUserAccounts',[sessionToken],data=>{
      cachedRoles=data.roles||[];
      populateRoleSelect();installRoleFilter();fillRoleFilter();
      renderAccountsTable(data);if($('accountMessage').textContent==='Memuat data terbaru...')$('accountMessage').textContent='Data terbaru dimuat.';
    },err=>{$('accountsTableWrap').textContent=serverError(err);});
  }

  function populateRoleSelect(){
    const select=$('newRole'); select.textContent='';
    const first=document.createElement('option'); first.value=''; first.textContent='Pilih role'; select.appendChild(first);
    cachedRoles.forEach(role=>{
      const option=document.createElement('option'); option.value=role.roleId; option.textContent=role.roleName+' ('+role.roleCode+')'; select.appendChild(option);
    });
  }

  let accessUser=null;
  let lastAccountData=null;
  function installRoleFilter(){
    if($('accountRoleFilter'))return;
    const anchor=$('accountsTableWrap');if(!anchor)return;
    const box=document.createElement('div');box.id='accountRoleFilterBox';box.style.cssText='max-width:280px;margin:0 0 12px';
    const lb=document.createElement('label');lb.textContent='Filter Role';lb.htmlFor='accountRoleFilter';
    const sl=document.createElement('select');sl.id='accountRoleFilter';
    box.append(lb,sl);anchor.parentNode.insertBefore(box,anchor);
    sl.addEventListener('change',()=>{if(lastAccountData)renderAccountsTable(lastAccountData);});
  }
  function fillRoleFilter(){
    const sl=$('accountRoleFilter');if(!sl)return;const keep=sl.value;sl.textContent='';
    sl.add(new Option('Semua Role',''));
    const names={ADMIN:'Admin',KAPRODI:'Kaprodi',DOSEN:'Dosen',MAHASISWA:'Mahasiswa',UPM:'UPM',PIMPINAN:'Pimpinan'};
    const order=['ADMIN','KAPRODI','DOSEN','MAHASISWA'];
    const codes=cachedRoles.map(r=>String(r.roleCode));
    order.concat(codes.filter(c=>order.indexOf(c)<0)).forEach(c=>{if(codes.indexOf(c)>=0||order.indexOf(c)>=0)sl.add(new Option(names[c]||c,c));});
    sl.value=keep;
  }
  function accountRoleCode(u){const r=cachedRoles.find(x=>String(x.roleId)===String(u.roleId));return r?String(r.roleCode):'';}
  function renderAccountsTable(data){
    lastAccountData=data;installRoleFilter();
    const wrap=$('accountsTableWrap'); wrap.textContent='';
    const roleSel=$('accountRoleFilter');
    if(roleSel&&!roleSel.options.length)fillRoleFilter();
    const wantRole=roleSel?roleSel.value:'';
    const allUsers=data.users;
    data=Object.assign({},data,{users:wantRole?allUsers.filter(u=>accountRoleCode(u)===wantRole):allUsers});
    if(!data.users.length){const p=document.createElement('p');p.className='muted';p.textContent=wantRole?'Tidak ada akun dengan role ini.':'Belum ada akun pengguna.';wrap.appendChild(p);return;}
    const table=document.createElement('table');table.className='accounts-table';
    const thead=document.createElement('thead');const trh=document.createElement('tr');
    ['No','Pengguna','Username / Email','Role','Status','Aksi'].forEach(label=>{const th=document.createElement('th');th.textContent=label;trh.appendChild(th);});
    thead.appendChild(trh);table.appendChild(thead);
    const tbody=document.createElement('tbody');
    data.users.forEach((user,i)=>{
      const tr=document.createElement('tr');
      const noCell=document.createElement('td');noCell.textContent=String(i+1);
      const nameCell=document.createElement('td');const strong=document.createElement('strong');strong.textContent=user.name;const ref=document.createElement('small');ref.textContent=user.refId?'RefID: '+user.refId:'ID: '+String(user.userId).slice(0,16);nameCell.append(strong,ref);
      const accountCell=document.createElement('td');const un=document.createElement('strong');un.textContent=user.username;const em=document.createElement('small');em.textContent=user.email;accountCell.append(un,em);
      const roleObj=cachedRoles.find(r=>String(r.roleId)===String(user.roleId));
      const roleCell=document.createElement('td');roleCell.textContent=roleObj?roleObj.roleCode:String(user.roleId);
      const statusCell=document.createElement('td');const badge=pill(user.status);
      if(!user.userId){badge.title='Sedang disinkronkan, tunggu sebentar';statusCell.appendChild(badge);}
      else if(user.userId===data.currentUserId){statusCell.appendChild(makeClickable(badge,'Klik untuk mengubah email akun Anda (role dan status akun sendiri tidak dapat diubah)',()=>openAccess(user,true)));}
      else statusCell.appendChild(makeClickable(badge,'Klik untuk mengubah email, role, dan status',()=>openAccess(user,false)));
      const actCell=document.createElement('td');
      const resetBtn=mkBtn('🔑','secondary-btn');resetBtn.setAttribute('aria-label','Reset Password');resetBtn.title='Reset Password: atur password baru untuk pengguna ini';if(!user.userId){resetBtn.disabled=true;resetBtn.title='Sedang disinkronkan, tunggu sebentar';}else resetBtn.onclick=()=>openResetPassword(user);
      actCell.style.whiteSpace='nowrap';actCell.append(resetBtn);
      tr.append(noCell,nameCell,accountCell,roleCell,statusCell,actCell);tbody.appendChild(tr);
    });
    table.appendChild(tbody);wrap.appendChild(table);
  }
  function openResetPassword(user){
    const old=document.getElementById('resetPwModal');if(old)old.remove();
    const ov=document.createElement('div');ov.id='resetPwModal';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
    ov.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
    const card=document.createElement('div');
    card.style.cssText='background:#fff;color:#1e293b;border-radius:16px;max-width:460px;width:100%;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.3);display:grid;gap:12px';
    const title=document.createElement('h4');title.textContent='Reset Password';title.style.margin='0';
    const info=document.createElement('div');info.className='muted';info.textContent='Pengguna: '+user.name+' ('+user.username+'). Password lama tidak dapat dilihat. Isi password baru, lalu sampaikan kepada pengguna.';
    const pwW=field('Password baru (minimal 6 karakter)','resetPwNew','text');const pwInp=pwW.querySelector('input');pwInp.autocomplete='off';
    const gen=mkBtn('Buat otomatis','secondary-btn');
    gen.onclick=()=>{const al='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789',a=new Uint32Array(10);crypto.getRandomValues(a);pwInp.value=Array.from(a,x=>al.charAt(x%al.length)).join('');};
    const msg=document.createElement('div');msg.className='message';
    const row=document.createElement('div');row.className='form-actions';
    const cancel=mkBtn('Batal','secondary-btn'),save=mkBtn('Simpan Password','primary-btn');
    row.append(save,gen,cancel);
    card.append(title,info,pwW,msg,row);ov.appendChild(card);document.body.appendChild(ov);
    const close=()=>{ov.remove();document.removeEventListener('keydown',onKey);};
    const onKey=e=>{if(e.key==='Escape')close();};
    document.addEventListener('keydown',onKey);
    ov.addEventListener('mousedown',e=>{if(e.target===ov)close();});
    cancel.onclick=close;
    save.onclick=()=>{
      const pw=pwInp.value;
      if(pw.length<6){msg.textContent='Password minimal 6 karakter.';pwInp.focus();return;}
      save.disabled=true;cancel.disabled=true;gen.disabled=true;msg.textContent='Menyimpan...';
      callServer('apiResetUserPassword',[sessionToken,user.userId,pw],r=>{
        cancel.disabled=false;cancel.textContent='Tutup';pwInp.readOnly=true;
        msg.textContent=r.message+' Password baru: '+pw+' (catat dan sampaikan kepada pengguna).';showToast(r.message);
      },e=>{save.disabled=false;cancel.disabled=false;gen.disabled=false;msg.textContent=serverError(e);});
    };
    pwInp.focus();
  }
  function openAccess(user,selfOnly){
    accessUser=user;
    const old=document.getElementById('accessModal');if(old)old.remove();
    const ov=document.createElement('div');ov.id='accessModal';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
    ov.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
    const card=document.createElement('div');
    card.style.cssText='background:#fff;color:#1e293b;border-radius:16px;max-width:460px;width:100%;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.3);display:grid;gap:12px';
    const title=document.createElement('h4');title.textContent='Ubah Akun Pengguna';title.style.margin='0';
    const info=document.createElement('div');info.className='muted';info.textContent='Pengguna: '+user.name+' ('+user.username+')';
    const emailW=field('Email','accessModalEmail','text');const emailInp=emailW.querySelector('input');emailInp.value=user.email||'';emailInp.autocomplete='off';emailInp.placeholder='nama@kampus.ac.id';
    const refW=field('RefID (DosenID atau MahasiswaID)','accessModalRef','text');const refInp=refW.querySelector('input');refInp.value=user.refId||'';refInp.autocomplete='off';refInp.placeholder='Kosong = belum terhubung';
    const dosW=field('Tautkan ke data dosen (pilih untuk mengisi RefID otomatis)','accessModalDosen','select');const dosSel=dosW.querySelector('select');
    dosSel.add(new Option('— pilih data dosen —',''));
    dosSel.addEventListener('change',()=>{if(dosSel.value)refInp.value=dosSel.value;});
    callServer('apiGetAssignmentSource',[sessionToken],d=>{(d.dosen||[]).forEach(x=>{dosSel.add(new Option(x.NamaDosen+' ('+(x.NUPTK||'-')+')',x.DosenID));});if(user.refId)dosSel.value=user.refId;},()=>{});
    const roleW=field('Role pengguna','accessModalRole','select'),stW=field('Status akun','accessModalStatus','select');
    const roleSel=roleW.querySelector('select'),stSel=stW.querySelector('select');
    cachedRoles.forEach(r=>{roleSel.add(new Option(r.roleName+' ('+r.roleCode+')',r.roleId));});
    roleSel.value=user.roleId;
    stSel.add(new Option('Aktif','Aktif'));stSel.add(new Option('Nonaktif','Nonaktif'));stSel.value=user.status;
    if(selfOnly){roleSel.disabled=true;stSel.disabled=true;info.textContent+=' — role dan status akun sendiri tidak dapat diubah.';}
    const msg=document.createElement('div');msg.className='message';
    const row=document.createElement('div');row.className='form-actions';
    const cancel=mkBtn('Batal','secondary-btn'),save=mkBtn('Simpan Perubahan','primary-btn');
    row.append(save,cancel);
    card.append(title,info,emailW,refW,dosW,roleW,stW,msg,row);ov.appendChild(card);document.body.appendChild(ov);
    const close=()=>{ov.remove();document.removeEventListener('keydown',onKey);};
    const onKey=e=>{if(e.key==='Escape')close();};
    document.addEventListener('keydown',onKey);
    ov.addEventListener('mousedown',e=>{if(e.target===ov)close();});
    cancel.onclick=close;
    save.onclick=()=>{
      const newEmail=emailInp.value.trim(),newRef=refInp.value.trim();
      const emailChanged=newEmail!==String(user.email||''),refChanged=newRef!==String(user.refId||'');
      const accessChanged=!selfOnly&&(roleSel.value!==String(user.roleId)||stSel.value!==String(user.status));
      if(!emailChanged&&!refChanged&&!accessChanged){msg.textContent='Tidak ada perubahan untuk disimpan.';return;}
      if(emailChanged&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)){msg.textContent='Format email tidak valid.';emailInp.focus();return;}
      save.disabled=true;cancel.disabled=true;msg.textContent='Menyimpan...';
      const fail=err=>{save.disabled=false;cancel.disabled=false;msg.textContent=serverError(err);if(lastAccountData)renderAccountsTable(lastAccountData);};
      const finish=text=>{close();dropApiMemo();showToast(text);const am=$('accountMessage');if(am)am.textContent=text;if(lastAccountData)renderAccountsTable(lastAccountData);};
      const tasks=[];
      if(emailChanged)tasks.push(next=>callServer('apiUpdateUserEmail',[sessionToken,user.userId,newEmail],r=>{user.email=r.email||newEmail;next(r.message);},fail));
      if(refChanged)tasks.push(next=>callServer('apiUpdateUserRefId',[sessionToken,user.userId,newRef],r=>{user.refId=r.refId;next(r.message);},fail));
      if(accessChanged)tasks.push(next=>callServer('apiUpdateUserAccess',[sessionToken,user.userId,roleSel.value,stSel.value],r=>{user.roleId=roleSel.value;user.status=stSel.value;next(r.message);},fail));
      const msgs=[];
      (function run(i){if(i>=tasks.length){finish(msgs.join(' ')||'Perubahan disimpan.');return;}tasks[i](m=>{if(m)msgs.push(m);run(i+1);});})(0);
    };
    roleSel.focus();
  }
  on('openAccountForm','click',()=>{$('accessBox').classList.add('hidden');$('accountFormBox').classList.remove('hidden');$('accountFormBox').scrollIntoView({behavior:'smooth',block:'start'});});
  on('closeAccountForm','click',()=>$('accountFormBox').classList.add('hidden'));
  on('closeAccess','click',()=>$('accessBox').classList.add('hidden'));
  on('saveAccess','click',function(){
    if(!accessUser)return;const btn=this;btn.disabled=true;$('accessMessage').textContent='Menyimpan...';
    callServer('apiUpdateUserAccess',[sessionToken,accessUser.userId,$('accessRole').value,$('accessStatus').value],result=>{
      btn.disabled=false;showToast(result.message);$('accessBox').classList.add('hidden');$('accountMessage').textContent=result.message;loadAccounts();
    },err=>{btn.disabled=false;$('accessMessage').textContent=serverError(err);});
  });
  on('accountForm','submit',function(e){
    e.preventDefault();
    const payload={username:$('newUsername').value.trim(),name:$('newName').value.trim(),email:$('newEmail').value.trim(),roleId:$('newRole').value,refId:$('newRefId').value.trim(),password:$('newUserPassword').value};
    const button=this.querySelector('button[type="submit"]');setBusy(button,true,'Buat Akun Pengguna');
    $('accountFormMessage').textContent='Membuat akun, mohon tunggu...';
    callServer('apiSaveUserAccount',[sessionToken,payload],result=>{
      setBusy(button,false,'Buat Akun Pengguna');
      try{
        this.reset();populateRoleSelect();$('accountFormMessage').textContent='';
        showToast(result.message);
        const fb=$('accountFormBox');if(fb)fb.classList.add('hidden');
        const am=$('accountMessage');if(am)am.textContent=result.message;
        /* Akun langsung tampil di tabel; bila server lama tidak mengirim data akun, baris sementara ditampilkan lalu disinkronkan. */
        const nu=result.user||{userId:'',username:payload.username,name:payload.name,email:payload.email,roleId:payload.roleId,refId:payload.refId,status:'Aktif',lastLogin:''};
        if(lastAccountData&&Array.isArray(lastAccountData.users)){lastAccountData.users.push(nu);renderAccountsTable(lastAccountData);if(!result.user)loadAccounts();}
        else loadAccounts();
      }catch(err){loadAccounts();}
    },err=>{$('accountFormMessage').textContent=serverError(err);setBusy(button,false,'Buat Akun Pengguna');});
  });
  on('refreshAccounts','click',()=>{$('accountMessage').textContent='Memuat data terbaru...';loadAccounts();});

  on('menuToggle','click',()=>$('sidebar').classList.toggle('open'));
  /* ===== NOTIFIKASI DALAM APLIKASI (semua peran) =====
     Lonceng + panel di sebelah kartu pengguna. Data dari apiGetMyNotifications; dimuat saat login,
     saat panel dibuka, dan disegarkan tiap 3 menit selama tab terlihat. */
  let notifTimer=null,notifBell=null,notifPrevUnread=null,notifData={unread:0,items:[]};
  function installNotifStyles(){
    if(document.getElementById('obeNotifStyles'))return;
    const st=document.createElement('style');st.id='obeNotifStyles';
    st.textContent=`
      .obe-notif-group{display:inline-flex;align-items:center;gap:10px}
      .obe-notif{position:relative;display:inline-flex;align-items:center}
      .obe-notif.fixed{position:fixed;top:12px;right:14px;z-index:60}
      .obe-notif-btn{position:relative;width:40px;height:40px;padding:0;border-radius:50%;border:1px solid #dbe4ef;background:#fff;cursor:pointer;font-size:18px;line-height:1;display:inline-flex;align-items:center;justify-content:center}
      .obe-notif-btn:hover{background:#f1f5f9}
      .obe-notif-badge{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:9px;background:#dc2626;color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center}
      .obe-notif-hide{display:none!important}
      .obe-notif-panel{position:absolute;top:48px;right:0;width:340px;max-width:calc(100vw - 24px);max-height:70vh;overflow:auto;background:#fff;border:1px solid #e2e8f0;border-radius:12px;box-shadow:0 12px 32px rgba(15,23,42,.18);z-index:70;text-align:left}
      .obe-notif-head{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #edf2f7;position:sticky;top:0;background:#fff}
      .obe-notif-link{border:0;background:none;color:#2563eb;font-size:12px;font-weight:650;cursor:pointer;padding:0}
      .obe-notif-link:disabled{color:#94a3b8;cursor:default}
      .obe-notif-item{padding:11px 14px;border-bottom:1px solid #edf2f7;cursor:pointer;border-left:3px solid transparent}
      .obe-notif-item:hover{background:#f8fafc}
      .obe-notif-item.unread{background:#eff6ff;border-left-color:#2563eb}
      .obe-notif-title{font-size:13px;font-weight:700;color:#172b4d}
      .obe-notif-msg{font-size:12.5px;color:#475569;line-height:1.5;margin-top:2px;overflow-wrap:anywhere}
      .obe-notif-time{font-size:11px;color:#94a3b8;margin-top:4px}
      .obe-notif-empty{padding:22px 14px;text-align:center;color:#64748b;font-size:13px}
      .obe-notif-panel.obe-mobile{position:fixed;left:12px;right:12px;top:var(--obe-notif-top,72px);width:auto;max-width:none;max-height:calc(100vh - var(--obe-notif-top,72px) - 16px);max-height:calc(100dvh - var(--obe-notif-top,72px) - 16px);z-index:1000}
    `;
    document.head.appendChild(st);
  }
  /* Ponsel: panel dipindah ke <body> dan dipasang fixed selebar layar agar tidak terpotong; desktop: kembali ke bawah lonceng. */
  function positionNotifPanel(wrap,btn,panel){
    if(window.innerWidth<=640){
      if(panel.parentElement!==document.body)document.body.appendChild(panel);
      panel.classList.add('obe-mobile');
      const r=btn.getBoundingClientRect();panel.style.setProperty('--obe-notif-top',Math.max(8,Math.round(r.bottom+8))+'px');
    }else{
      panel.classList.remove('obe-mobile');panel.style.removeProperty('--obe-notif-top');
      if(panel.parentElement!==wrap)wrap.appendChild(panel);
    }
  }
  function buildNotifBell(){
    if(notifBell)return notifBell;
    installNotifStyles();
    const wrap=el('div','obe-notif');
    const btn=el('button','obe-notif-btn','🔔');btn.type='button';btn.setAttribute('aria-label','Notifikasi');btn.title='Notifikasi';
    const badge=el('span','obe-notif-badge obe-notif-hide','0');btn.appendChild(badge);
    const panel=el('div','obe-notif-panel obe-notif-hide');
    wrap.append(btn,panel);
    /* Letakkan di samping kartu pengguna tanpa mengubah markup halaman: kartu dan lonceng dibungkus satu grup
       yang menggantikan posisi kartu, sehingga tata letak bilah atas tidak bergeser. Jika kartu tidak ditemukan,
       lonceng ditempel di pojok kanan atas. */
    const a=$('userInitial'),b=$('userName');let anchor=null;
    if(a&&b){let n=a;while(n&&!n.contains(b))n=n.parentElement;if(n&&n!==$('appView')&&n!==document.body&&n.parentElement)anchor=n;}
    if(anchor){const group=el('div','obe-notif-group');anchor.parentElement.insertBefore(group,anchor);group.append(wrap,anchor);}
    else{wrap.classList.add('fixed');document.body.appendChild(wrap);}
    btn.addEventListener('click',e=>{
      e.stopPropagation();
      if(panel.classList.contains('obe-notif-hide')){positionNotifPanel(wrap,btn,panel);panel.classList.remove('obe-notif-hide');refreshNotifications();}
      else panel.classList.add('obe-notif-hide');
    });
    document.addEventListener('click',e=>{if(!wrap.contains(e.target)&&!panel.contains(e.target))panel.classList.add('obe-notif-hide');});
    notifBell={wrap:wrap,btn:btn,badge:badge,panel:panel};
    return notifBell;
  }
  function openMenuByName(name){
    if(name==='Laporan Evaluasi Mutu')name='Laporan Monitoring dan Evaluasi';
    const target=Array.from(document.querySelectorAll('#sideMenu .nav-item:not(.nav-group)')).find(x=>x.dataset.menuName===name||x.dataset.menuKey===name);
    if(target)target.click();
  }
  function renderNotifs(){
    const b=buildNotifBell(),d=notifData,n=d.unread||0;
    b.badge.textContent=n>99?'99+':String(n);b.badge.classList.toggle('obe-notif-hide',n<1);
    b.btn.title=n?('Notifikasi ('+n+' belum dibaca)'):'Notifikasi';
    const p=b.panel;p.textContent='';
    const head=el('div','obe-notif-head');head.appendChild(el('strong',null,'Notifikasi'));
    const all=el('button','obe-notif-link','Tandai semua dibaca');all.type='button';all.disabled=n<1;
    all.onclick=()=>markNotifs('all');head.appendChild(all);p.appendChild(head);
    if(!d.items.length){p.appendChild(el('div','obe-notif-empty','Belum ada notifikasi.'));return;}
    d.items.forEach(it=>{
      const row=el('div','obe-notif-item'+(it.read?'':' unread'));
      row.appendChild(el('div','obe-notif-title',it.title));
      row.appendChild(el('div','obe-notif-msg',it.message));
      row.appendChild(el('div','obe-notif-time',it.time));
      row.tabIndex=0;row.setAttribute('role','button');
      const go=()=>{if(!it.read)markNotifs([it.id]);p.classList.add('obe-notif-hide');if(it.link)openMenuByName(it.link);};
      row.onclick=go;
      row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};
      p.appendChild(row);
    });
  }
  function markNotifs(ids){
    const all=ids==='all';
    notifData.items.forEach(it=>{if(!it.read&&(all||ids.indexOf(it.id)>=0)){it.read=true;notifData.unread=Math.max(0,notifData.unread-1);}});
    if(all)notifData.unread=0;
    notifPrevUnread=notifData.unread;renderNotifs();
    callServer('apiMarkMyNotificationsRead',[sessionToken,ids],()=>{},()=>refreshNotifications());
  }
  function markNotifsByKind(kind){
    const ids=notifData.items.filter(it=>!it.read&&it.kind===kind).map(it=>it.id);
    if(ids.length)markNotifs(ids);
  }
  function refreshNotifications(){
    if(!sessionToken)return;
    callServer('apiGetMyNotifications',[sessionToken],d=>{
      if(!d)return;
      notifData={unread:d.unread||0,items:d.items||[]};
      if(notifPrevUnread!==null&&notifData.unread>notifPrevUnread)showToast('Anda memiliki notifikasi baru.');
      notifPrevUnread=notifData.unread;renderNotifs();
    },()=>{});
  }
  function startNotifications(){
    buildNotifBell();notifPrevUnread=null;refreshNotifications();
    if(notifTimer)clearInterval(notifTimer);
    notifTimer=setInterval(()=>{if(!document.hidden)refreshNotifications();},90000);
    if(!window.__obeNotifWake){
      window.__obeNotifWake=true;
      let lastWake=0;
      const wake=()=>{if(!sessionToken||document.hidden)return;const n=Date.now();if(n-lastWake<8000)return;lastWake=n;refreshNotifications();};
      document.addEventListener('visibilitychange',wake);
      window.addEventListener('focus',wake);
      window.addEventListener('pageshow',wake);
      window.addEventListener('online',wake);
    }
  }
  function stopNotifications(){
    if(notifTimer){clearInterval(notifTimer);notifTimer=null;}
    notifData={unread:0,items:[]};notifPrevUnread=null;
    if(notifBell){notifBell.panel.classList.add('obe-notif-hide');notifBell.panel.textContent='';notifBell.badge.classList.add('obe-notif-hide');}
  }
  function doLogout(){
    const token=sessionToken;
    // Keluar langsung di sisi browser agar tombol terasa responsif; sesi server dihapus di latar belakang.
    sessionStorage.removeItem('obeSessionToken');sessionToken='';currentUser=null;dropApiMemo();stopNotifications();
    const pm=$('passwordModal');if(pm)pm.classList.add('hidden');
    $('appView').classList.add('hidden');$('loginView').classList.remove('hidden');
    const pw=$('password');if(pw)pw.value='';
    const lm=$('loginMessage');if(lm)lm.textContent='Anda telah keluar dari aplikasi.';
    if(token){if(API_URL){apiPost('apiLogout',[token],function(){},function(){});}else{try{const r=google.script.run.withSuccessHandler(function(){}).withFailureHandler(function(){});if(typeof r.apiLogout==='function')r.apiLogout(token);}catch(e){}}}
  }
  function ensurePasswordModal(){
    let m=$('passwordModal');if(m)return m;
    m=document.createElement('div');m.id='passwordModal';m.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px';
    m.innerHTML='<form id="passwordForm" style="background:#fff;border-radius:14px;padding:22px;max-width:420px;width:100%;box-sizing:border-box"><h3 style="margin:0 0 12px">Ubah Password</h3>'
      +'<label>Password lama<input id="oldPassword" type="password" autocomplete="current-password" required style="width:100%;box-sizing:border-box;margin:4px 0 10px;min-height:38px"></label>'
      +'<label>Password baru (minimal 6 karakter)<input id="newPassword" type="password" autocomplete="new-password" minlength="6" required style="width:100%;box-sizing:border-box;margin:4px 0 10px;min-height:38px"></label>'
      +'<label>Konfirmasi password baru<input id="confirmPassword" type="password" autocomplete="new-password" required style="width:100%;box-sizing:border-box;margin:4px 0 10px;min-height:38px"></label>'
      +'<div id="passwordMessage" class="message"></div>'
      +'<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:8px"><button type="button" id="closePassword" class="secondary-btn">Batal</button><button type="submit" class="primary-btn">Simpan Password</button></div></form>';
    document.body.appendChild(m);return m;
  }
  function openPasswordModal(){
    const m=ensurePasswordModal();const pf=$('passwordForm');if(pf)pf.reset();
    const pmsg=$('passwordMessage');if(pmsg)pmsg.textContent='';
    m.classList.remove('hidden');if(m.style.display==='none')m.style.display='flex';
    setTimeout(()=>{const o=$('oldPassword');if(o)o.focus();},30);
  }
  // Delegasi klik: tetap berfungsi walau tombol dibuat ulang atau ada binding lain yang gagal.
  document.addEventListener('click',function(e){
    const t=e.target&&e.target.closest?e.target.closest('button,a,[role="button"]'):null;if(!t)return;
    const txt=(t.textContent||'').trim().toLowerCase();
    if(t.id==='logoutBtn'||t.getAttribute('data-action')==='logout'||/^\W*(keluar|logout)\W*$/.test(txt)){e.preventDefault();doLogout();return;}
    if(t.id==='changePasswordBtn'||t.getAttribute('data-action')==='change-password'||/^\W*(ubah|ganti)\s+password\W*$/.test(txt)){e.preventDefault();openPasswordModal();return;}
    if(t.id==='closePassword'){if(forcePasswordChange)return;const m=$('passwordModal');if(m)m.classList.add('hidden');}
  });
  document.addEventListener('submit',function(e){
    if(!e.target||e.target.id!=='passwordForm')return;
    e.preventDefault();
    const next=$('newPassword').value;
    const pmsg=$('passwordMessage');
    if(next.length<6){pmsg.textContent='Password baru minimal 6 karakter.';return;}
    if(next!==$('confirmPassword').value){pmsg.textContent='Konfirmasi password tidak sama.';return;}
    if(next===$('oldPassword').value){pmsg.textContent='Password baru tidak boleh sama dengan password lama.';return;}
    pmsg.textContent='Menyimpan...';
    callServer('apiChangePassword',[sessionToken,$('oldPassword').value,next],result=>{
      pmsg.textContent='';$('passwordForm').reset();
      $('passwordModal').classList.add('hidden');showToast(result.message);
      if(forcePasswordChange){forcePasswordChange=false;const cp=$('closePassword');if(cp)cp.classList.remove('hidden');loadApp();}
    },err=>{pmsg.textContent=serverError(err);});
  });

  (function fixPasswordUi(){
    const np=$('newPassword'); if(!np)return;
    np.removeAttribute('minlength'); np.minLength=6;
    const lb=np.closest('label')||document.querySelector('label[for="newPassword"]')||np.previousElementSibling;
    if(lb&&lb.firstChild&&/12/.test(lb.textContent)){const w=document.createTreeWalker(lb,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))n.nodeValue=n.nodeValue.replace(/12 karakter/,'6 karakter');}
    const u=$('newUserPassword'); if(u){u.removeAttribute('minlength');u.minLength=6;}
  })();
  /* ---------- Identitas aplikasi: SIPAKAR ---------- */
  /* ----- PENGATURAN IDENTITAS: ubah di sini -----
     name      : nama singkat (judul di menu samping)
     full      : nama lengkap aplikasi (bilah atas dan teks di bawah SIPAKAR)
     logoText  : tulisan di kotak logo hijau (maks. 3-4 huruf agar muat)
     logoImage : isi dengan alamat gambar (https://...) atau data:image/png;base64,... untuk memakai logo gambar;
                 kosongkan ('') untuk memakai logoText. */
  const APP_VERSION='2026.11.19-merek-sipakar';
  const APP_BRAND={name:'SIPAKAR',full:'Sistem Informasi Penilaian dan Analisis Ketercapaian Pembelajaran',logoText:'SIP',logoImage:''};
  APP_BRAND.tagline=APP_BRAND.full;
  /* ---------- Logo dan ikon aplikasi ----------
     Gambar disisipkan langsung sebagai data URI (Apps Script tidak menyimpan berkas gambar).
     icon       : ikon persegi untuk sidebar (SIPAKAR ditulis di sisi kanannya, teks panjang dihapus)
     horizontal : logo lebar untuk halaman login
     banner     : banner di bagian atas Dashboard
     favicon    : ikon tab bila aplikasi dibuka langsung (di dalam Blogger, ikon tab diatur dari Pengaturan > Favicon Blogger)
     Isi dengan '' untuk memakai tampilan lama. */
  const APP_LOGO={
    icon:'data:image/png;base64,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',
    horizontal:'',
    banner:'',
    favicon:'data:image/png;base64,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',
    bannerDiDashboard:false   /* ubah menjadi false bila banner tidak ingin ditampilkan di Dashboard */
  };
  function brandStyle(el,css){Object.keys(css).forEach(k=>el.style.setProperty(k,css[k],'important'));}
  function applyLogos(){
    try{
      if(APP_LOGO.favicon){
        Array.from(document.querySelectorAll('link[rel~="icon"]')).forEach(l=>l.remove());
        const lk=document.createElement('link');lk.rel='icon';lk.type='image/png';lk.href=APP_LOGO.favicon;document.head.appendChild(lk);
      }
      const reject={acceptNode:n=>{const t=n.parentNode&&n.parentNode.nodeName;return(t==='SCRIPT'||t==='STYLE'||t==='NOSCRIPT')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}};
      const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,reject);
      const boxes=[];let n;
      while((n=w.nextNode())){
        if(n.nodeValue.trim()!==APP_BRAND.logoText)continue;
        const el=n.parentElement;
        if(!el||el.children.length||el.dataset.brandDone)continue;
        boxes.push(el);
      }
      boxes.forEach(box=>{
        const inSide=!!box.closest('#sidebar'),inLogin=!!box.closest('#loginView');
        const row=box.parentElement;
        if(!row||(!inSide&&!inLogin))return;
        const blocks=Array.from(row.children).filter(c=>c!==box&&(c.textContent||'').indexOf(APP_BRAND.name)>=0);
        if(inLogin){/* halaman login: sembunyikan kotak logo "SIP" dan tulisan SIPAKAR */
          box.style.setProperty('display','none','important');
          blocks.forEach(tb=>{const kids=Array.from(tb.children);const ne=kids.find(k=>(k.textContent||'').trim()===APP_BRAND.name);
            if(ne)ne.style.setProperty('display','none','important');else if((tb.textContent||'').trim()===APP_BRAND.name)tb.style.setProperty('display','none','important');});
          box.dataset.brandDone='1';return;
        }
        const img=document.createElement('img');img.alt='Logo '+APP_BRAND.name;img.decoding='async';
        if(inSide&&APP_LOGO.icon){
          img.src=APP_LOGO.icon;
          brandStyle(box,{background:'none','box-shadow':'none',border:'0',padding:'0',width:'56px',height:'56px','min-width':'56px',flex:'none'});
          brandStyle(img,{width:'100%',height:'100%','object-fit':'contain',display:'block'});
          brandStyle(row,{display:'flex','align-items':'center',gap:'14px'});
          blocks.forEach(tb=>{
            const kids=Array.from(tb.children);
            const nameEl=kids.find(k=>(k.textContent||'').trim()===APP_BRAND.name)||tb;
            kids.forEach(k=>{if(k!==nameEl&&!k.contains(nameEl))k.style.setProperty('display','none','important');});
            brandStyle(nameEl,{color:'#fff','font-size':'24px','font-weight':'700','line-height':'1.1','letter-spacing':'.3px'});
          });
        }else if(inLogin&&APP_LOGO.horizontal){
          img.src=APP_LOGO.horizontal;
          brandStyle(box,{background:'none','box-shadow':'none',border:'0',padding:'0',width:'auto',height:'60px','min-width':'0',flex:'none'});
          brandStyle(img,{height:'100%',width:'auto','max-width':'100%',display:'block'});
          blocks.forEach(tb=>tb.style.setProperty('display','none','important'));
        }else return;
        box.dataset.brandDone='1';box.textContent='';box.appendChild(img);
      });
    }catch(e){}
  }
  function applyBranding(){
    try{
      document.title=APP_BRAND.name;
      const map={'obe system':APP_BRAND.name,'academic assessment':APP_BRAND.tagline,'penilaian outcome-based education':APP_BRAND.full,'penilaian outcome based education':APP_BRAND.full,'sistem informasi penilaian obe':APP_BRAND.full,'penilaian obe':APP_BRAND.name,'outcome-based education assessment system':APP_BRAND.full};
      const reject={acceptNode:n=>{const t=n.parentNode&&n.parentNode.nodeName;return(t==='SCRIPT'||t==='STYLE'||t==='NOSCRIPT')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}};
      const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,reject);
      const hits=[],logos=[];let n;
      while((n=w.nextNode())){
        const raw=n.nodeValue.trim();if(!raw)continue;
        if(raw==='OBE'){logos.push(n);continue;}
        if(raw.length>60)continue;
        const key=raw.replace(/[\u2010-\u2015]/g,'-').replace(/\s+/g,' ').toLowerCase();
        if(map[key])hits.push([n,raw,map[key],key]);
      }
      hits.forEach(x=>{
        x[0].nodeValue=x[0].nodeValue.replace(x[1],x[2]);
        /* teks di bawah SIPAKAR pada menu samping: kecilkan agar muat */
        if(x[3]==='academic assessment'||x[3]==='penilaian outcome based education'){const p=x[0].parentElement;if(p){p.style.fontSize='11px';p.style.lineHeight='1.35';p.style.letterSpacing='.01em';}}
      });
      logos.forEach(t=>{
        const el=t.parentElement;if(!el)return;
        let p=el,ok=false;for(let i=0;i<3&&p;i++){p=p.parentElement;if(p&&(p.textContent||'').indexOf(APP_BRAND.name)>=0){ok=true;break;}}
        if(!ok)return;
        if(APP_BRAND.logoImage){
          el.textContent='';const im=document.createElement('img');im.src=APP_BRAND.logoImage;im.alt='Logo '+APP_BRAND.name;
          im.style.cssText='width:100%;height:100%;object-fit:contain;display:block;border-radius:inherit';el.appendChild(im);
        }else{
          t.nodeValue=t.nodeValue.replace('OBE',APP_BRAND.logoText);
          if(APP_BRAND.logoText.length>3)el.style.fontSize='11px';
        }
      });
      applyLogos();
    }catch(e){}
  }

  /* ---------- Latar bercorak batik khas Donggala (motif Subi/Bunga dan belah ketupat Kaili) ---------- */
  /* Tingkat transparansi motif batik (0-100): makin besar makin samar.
     95 = hampir tidak terlihat (hanya 5%), 85 = halus tetapi terlihat, 70 = jelas. */
  const BATIK_TRANSPARANSI=85;
  /* Motif kain tenun Donggala: figur pusaran bunga bermata, belah ketupat bergaris tegak, dan gugus empat bunga ungu. */
  function batikTileUri(){
    const op=Math.max(0,Math.min(100,100-BATIK_TRANSPARANSI))/100;
    const C='#E58A5B',P='#F2B08A',L='#8F86C4',G='#9AA83A';
    const st=(c,w)=>' fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"';
    const swirl=(x,y)=>'<g transform="translate('+x+' '+y+')">'
      +'<ellipse rx="25" ry="10"'+st(C,5)+'/><ellipse rx="9" ry="4" fill="'+P+'"/>'
      +'<circle cy="-21" r="6"'+st(C,3.5)+'/><circle cy="21" r="6"'+st(C,3.5)+'/>'
      +'<path d="M-25 0C-47 5-56-14-44-26C-36-33-24-27-30-19"'+st(C,4)+'/>'
      +'<path d="M25 0C47 5 56-14 44-26C36-33 24-27 30-19"'+st(C,4)+'/>'
      +'<path d="M-18 13C-26 30-45 28-48 16"'+st(C,4)+'/><path d="M18 13C26 30 45 28 48 16"'+st(C,4)+'/>'
      +'<path d="M30-6l17-3M32 0l13-2"'+st(G,3)+'/><path d="M-36 14l-15 4"'+st(G,3)+'/></g>';
    const diamond=(x,y)=>{let l='';[-10,-5,0,5,10].forEach(dx=>{const hh=Math.round(26*(1-Math.abs(dx)/16));l+='M'+dx+' '+(-hh)+'V'+hh;});
      return '<g transform="translate('+x+' '+y+')"><path d="M0-32L18 0 0 32-18 0Z"'+st(P,3)+'/><path d="'+l+'"'+st(P,2.4)+'/>'
        +'<circle cx="-26" r="3" fill="'+C+'"/><circle cx="26" r="3" fill="'+C+'"/><circle cy="-40" r="3" fill="'+C+'"/><circle cy="40" r="3" fill="'+C+'"/></g>';};
    const cluster=(x,y)=>'<g transform="translate('+x+' '+y+')" fill="'+L+'"><path d="M0-17L6-10 0-3-6-10Z"/><path d="M0 17L6 10 0 3-6 10Z"/><path d="M-17 0L-10-6-3 0-10 6Z"/><path d="M17 0L10-6 3 0 10 6Z"/><circle r="2.2"/></g>';
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><g opacity="'+op+'">'
      +swirl(60,62)+diamond(188,62)+cluster(122,22)+swirl(180,182)+diamond(58,182)+cluster(122,142)+'</g></svg>';
    return 'data:image/svg+xml,'+encodeURIComponent(svg);
  }
  function installBatikBackground(){
    if(document.getElementById('obeBatikStyle'))return;
    const st=document.createElement('style');st.id='obeBatikStyle';
    st.textContent='.batik-surface{background-color:#fff!important;background-image:url("'+batikTileUri()+'")!important;background-size:240px 240px!important;background-repeat:repeat!important}'
      +'#appView .module-page-card,#appView .panel:not(.panel .panel){background:rgba(255,255,255,.93)!important}'
      +'@media print{.batik-surface{background-image:none!important}}';
    document.head.appendChild(st);
  }
  function markBatikSurfaces(){
    /* Area konten (semua role): semua wadah dari #moduleWorkspace sampai #appView diberi latar batik. */
    const app=$('appView');let n=$('moduleWorkspace');
    while(n&&n!==document.body&&n!==document.documentElement){
      n.classList.add('batik-surface');
      if(n===app)break;
      n=n.parentElement;
    }
    if(app)app.classList.add('batik-surface');
    /* Halaman login: wadah putih terdekat dari kolom username. */
    let m=$('username');
    for(let i=0;i<7&&m&&m!==document.body&&m!==document.documentElement;i++){
      const r=/^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)$/.exec(getComputedStyle(m).backgroundColor||'');
      if(r&&+r[1]>=250&&+r[2]>=250&&+r[3]>=250&&(r[4]===undefined||+r[4]>=.9)){m.classList.add('batik-surface');break;}
      m=m.parentElement;
    }
  }
  function showVersion(){
    const f=document.querySelector('footer');
    if(f&&!f.querySelector('.ver')){const v=document.createElement('span');v.className='ver';v.style.cssText='opacity:.55;margin-left:8px';v.textContent=' | v'+APP_VERSION;f.appendChild(v);}
  }
  function applyTheme(){try{installBatikBackground();markBatikSurfaces();showVersion();}catch(e){}}
  applyBranding();
  applyTheme();
  if(sessionToken) loadApp();
})();
