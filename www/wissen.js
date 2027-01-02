/* LernSchatz – Wissen (v7): LehrplanPLUS Bayern Mini-Enzyklopädie für Mathe, Deutsch,
   Englisch und HSU, Klasse 1–4 (Zyklen 1/2 und 3/4), kostenlos für alle.
   Eigenständig: Styles werden injiziert, keine andere Datei wird geändert. */
(function () {
  "use strict";

  var CSS = [
    "#p-wissen{direction:ltr;text-align:left}",
    ".wz-head{background:linear-gradient(135deg,#0f766e,#0284c7);color:#fff;border-radius:16px;padding:14px 16px;margin-bottom:12px}",
    ".wz-head h2{margin:0 0 4px;font-size:1.35rem}",
    ".wz-head p{margin:0;font-size:.92rem;opacity:.95}",
    ".wz-grades{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}",
    ".wz-grades button{flex:1 1 0;min-width:70px;min-height:48px;border:2px solid #99f6e4;border-radius:14px;background:#fff;color:#0f766e;font-weight:800;font-size:1rem;cursor:pointer}",
    ".wz-grades button.on{background:#0f766e;border-color:#0f766e;color:#fff}",
    ".wz-sum{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;margin-bottom:12px;overflow-x:auto}",
    ".wz-sum h3{margin:2px 0 8px;font-size:1.05rem;color:#0f766e}",
    ".wz-sum table{width:100%;border-collapse:collapse;font-size:.92rem}",
    ".wz-sum th,.wz-sum td{border-bottom:1px solid #e2e8f0;padding:6px 6px;text-align:left;vertical-align:top}",
    ".wz-sum th{background:#f0fdfa;color:#0f766e}",
    ".wz-card{background:#fff;border:1px solid #e2e8f0;border-radius:14px;margin-bottom:10px;overflow:hidden}",
    ".wz-card>summary{list-style:none;cursor:pointer;padding:14px;font-weight:800;font-size:1.05rem;color:#0f172a;display:flex;align-items:center;gap:10px;min-height:52px}",
    ".wz-card>summary::-webkit-details-marker{display:none}",
    ".wz-card>summary .wz-n{flex:0 0 auto;width:30px;height:30px;border-radius:50%;background:#ccfbf1;color:#0f766e;display:inline-flex;align-items:center;justify-content:center;font-size:.9rem}",
    ".wz-card>summary .wz-t{flex:1 1 auto}",
    ".wz-card>summary .wz-a{flex:0 0 auto;color:#0f766e;transition:transform .2s}",
    ".wz-card[open]>summary{background:#f0fdfa}",
    ".wz-card[open]>summary .wz-a{transform:rotate(90deg)}",
    ".wz-body{padding:4px 14px 14px;line-height:1.5;font-size:1rem}",
    ".wz-body p{margin:8px 0}",
    ".wz-tip{background:#fef3c7;border-radius:10px;padding:8px 10px;margin:8px 0}",
    ".wz-ex{margin:6px 0 0;padding-left:22px}",
    ".wz-ex li{margin:4px 0}",
    ".wz-lbl{font-weight:800;color:#0f766e}",
    "#p-wissen mark{background:#fde68a;color:#0f172a;border-radius:4px;padding:0 3px;font-weight:700}",
    ".wz-note{font-size:.8rem;color:#64748b;margin:10px 2px}",
    ".wz-pr{background:#fff;border:2px solid #99f6e4;border-radius:16px;padding:14px;margin:14px 0 8px}",
    ".wz-pr h3{margin:0 0 4px;color:#0f766e;font-size:1.15rem}",
    ".wz-pr .wz-pr-sub{margin:0 0 10px;color:#475569;font-size:.92rem}",
    ".wz-pr-top{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px}",
    ".wz-pr-score{font-weight:800;color:#0f766e;background:#f0fdfa;border-radius:999px;padding:6px 10px}",
    ".wz-pr-q{font-size:1.12rem;font-weight:800;color:#0f172a;margin:8px 0 12px;line-height:1.4}",
    ".wz-pr-opts{display:grid;grid-template-columns:1fr;gap:8px}",
    ".wz-pr-opts button{min-height:48px;border:2px solid #cbd5e1;border-radius:14px;background:#fff;color:#0f172a;font-weight:700;font-size:1rem;text-align:left;padding:10px 12px;cursor:pointer}",
    ".wz-pr-opts button.ok{background:#dcfce7;border-color:#16a34a;color:#14532d}",
    ".wz-pr-opts button.bad{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}",
    ".wz-pr-fb{margin:10px 0 0;padding:8px 10px;border-radius:10px;font-weight:700}",
    ".wz-pr-fb.ok{background:#dcfce7;color:#14532d}",
    ".wz-pr-fb.bad{background:#fee2e2;color:#7f1d1d}",
    ".wz-pr-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}",
    ".wz-pr-actions button{min-height:48px;border:0;border-radius:14px;background:#0f766e;color:#fff;font-weight:800;font-size:1rem;padding:10px 14px;cursor:pointer}",
    ".wz-pr-actions button.sec{background:#fff;color:#0f766e;border:2px solid #0f766e}",
    ".wz-pr-miss{background:#f8fafc;border:1px dashed #94a3b8;border-radius:14px;padding:12px;margin-top:12px;color:#475569}",

    /* LehrplanPLUS Wissen-Karten */
    ".wz-intro{background:linear-gradient(135deg,#fff7ed,#fdf2f8 55%,#eff6ff);border:2px solid #fff;border-radius:22px;padding:12px 14px;margin:4px 0 12px;box-shadow:0 4px 0 rgba(251,191,36,.25)}",
    ".wz-intro h2{margin:0 0 2px;font-size:1.15rem;color:#9a3412}",
    ".wz-intro p{margin:0;font-size:.86rem;color:#57534e;font-weight:600}",
    ".wz-k{background:#fff;border:2px solid #fde68a;border-radius:22px;margin-bottom:12px;box-shadow:0 5px 0 rgba(251,191,36,.28);overflow:hidden}",
    ".wz-k>summary{padding:12px 14px;align-items:flex-start}",
    ".wz-k[open]>summary{background:linear-gradient(90deg,#fffbeb,#fdf2f8)}",
    ".wz-k>summary .wz-n{background:#fef3c7;color:#b45309;font-weight:900;margin-top:2px}",
    ".wz-k .wz-t{display:flex;flex-direction:column;gap:5px}",
    ".wz-k .wz-tt{font-size:1.05rem;line-height:1.3}",
    ".wz-badges{display:flex;flex-wrap:wrap;gap:5px}",
    ".wz-badge{display:inline-block;font-size:.7rem;font-weight:800;border-radius:999px;padding:3px 8px;line-height:1.25}",
    ".wz-b-subj{background:#e0f2fe;color:#075985}",
    ".wz-b-band{background:#ede9fe;color:#5b21b6}",
    ".wz-b-cat{background:#f1f5f9;color:#334155}",
    ".wz-b-lvl{background:#ffedd5;color:#9a3412}",
    ".wz-b-opt{background:#dcfce7;color:#166534}",".wz-b-demo{background:#dcfce7;color:#166534}",".wz-b-lock{background:#fef3c7;color:#92400e}",".wz-card.wz-locked{opacity:.92}",".wz-card.wz-locked>summary{cursor:pointer}",
    ".wz-b-lb{background:#ccfbf1;color:#115e59}",
    ".wz-k .wz-body{padding:6px 14px 14px}",
    ".wz-rule{margin:6px 0 10px;color:#1e293b}",
    ".wz-visual{background:#f8fafc;border:2px dashed #e2e8f0;border-radius:18px;padding:10px;margin:8px 0;overflow-x:auto}",
    ".wz-merke{background:#fef9c3;border-radius:16px;padding:9px 12px;margin:8px 0;color:#713f12;font-weight:700}",
    ".wz-merke b,.wz-so b,.wz-extra b,.wz-check b{margin-right:4px}",
    ".wz-so{background:#ecfdf5;border-radius:16px;padding:9px 12px;margin:8px 0}",
    ".wz-so>b{color:#047857}",
    ".wz-extra{background:#f5f3ff;border-radius:16px;padding:8px 12px;margin:8px 0;color:#4c1d95;font-size:.93rem}",
    ".wz-check{background:#fff1f2;border-radius:16px;padding:10px 12px;margin:8px 0}",
    ".wz-check>b{color:#be123c}",
    ".wz-q{font-weight:800;color:#0f172a;margin:6px 0 8px}",
    ".wz-solbtn{min-height:44px;border:0;border-radius:14px;background:linear-gradient(135deg,#fb923c,#f472b6);color:#fff;font-weight:900;font-size:.98rem;padding:9px 16px;cursor:pointer;box-shadow:0 3px 0 #db2777}",
    ".wz-solbtn:active{transform:translateY(2px);box-shadow:0 1px 0 #db2777}",
    ".wz-sol{margin-top:10px;background:#fff;border:2px solid #86efac;border-radius:14px;padding:9px 12px;animation:wzIn .25s ease}",
    ".wz-sol .wz-ans{font-weight:900;color:#15803d}",
    ".wz-sol p{margin:4px 0 0;color:#334155}",
    "@keyframes wzIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}",
    ".wz-steps{list-style:none;margin:6px 0 0;padding:0}",
    ".wz-steps li{display:flex;gap:8px;align-items:flex-start;margin:5px 0}",
    ".wz-sn{flex:0 0 auto;width:22px;height:22px;border-radius:50%;background:#a7f3d0;color:#065f46;font-weight:900;font-size:.8rem;display:inline-flex;align-items:center;justify-content:center;margin-top:1px}",
    ".wz-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}",
    ".wz-chip{border-radius:14px;padding:6px 10px;font-weight:800;font-size:.9rem;background:#e2e8f0;color:#1e293b}",
    ".c1{background:#dbeafe;color:#1e40af}.c2{background:#dcfce7;color:#166534}.c3{background:#fef3c7;color:#92400e}.c4{background:#fce7f3;color:#9d174d}.c5{background:#ede9fe;color:#5b21b6}.c6{background:#ffedd5;color:#9a3412}",
    ".wz-pics{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}",
    ".wz-pic{background:#fff;border:2px solid #f1f5f9;border-radius:16px;padding:8px 4px;text-align:center;display:flex;flex-direction:column;gap:1px;box-shadow:0 2px 0 #e2e8f0}",
    ".wz-pe{font-size:1.9rem;line-height:1.15}",
    ".wz-pic b{font-size:.9rem;color:#0f172a}",
    ".wz-pic small{font-size:.72rem;color:#64748b}",
    ".wz-cap{font-size:.8rem;color:#475569;text-align:center;margin:6px 0 0!important;font-weight:700}",
    ".wz-row{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px;flex-wrap:wrap}",
    ".wz-tenf{display:grid;grid-template-columns:repeat(5,18px);gap:3px;padding:4px;background:#fff;border:2px solid #94a3b8;border-radius:8px}",
    ".wz-tenf i{width:18px;height:18px;border-radius:50%;background:#e2e8f0;border:1px solid #cbd5e1}",
    ".wz-tenf i.on{background:#f87171;border-color:#dc2626}",
    ".wz-plus,.wz-eq{font-weight:900;font-size:1.1rem}",
    ".wz-tree{text-align:center}",
    ".wz-tree-top{display:inline-block;background:#fde68a;border-radius:50%;width:44px;height:44px;line-height:44px;font-weight:900;font-size:1.3rem}",
    ".wz-tree-br{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}",
    ".wz-tree-br span{background:#dbeafe;color:#1e40af;border-radius:12px;padding:5px 9px;font-weight:800}",
    ".wz-steps-vis{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
    ".wz-steps-vis>div{background:#fff;border-radius:14px;padding:6px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px;border:2px solid #e0f2fe}",
    ".wz-steps-vis b{color:#0369a1;font-size:.8rem}",
    ".wz-steps-vis span{font-weight:800;font-size:.9rem}",
    ".wz-split{display:inline-flex;gap:3px}",
    ".wz-split i{font-style:normal;border-radius:8px;padding:1px 7px;color:#fff}",
    ".wz-split i.a{background:#2563eb}.wz-split i.b{background:#f97316}",
    ".wz-family{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}",
    ".wz-family span{background:#fff;border:2px solid #bbf7d0;border-radius:12px;padding:6px;text-align:center;font-weight:800}",
    ".wz-shapes{display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));gap:8px;text-align:center}",
    ".wz-shapes>div{background:#fff;border-radius:14px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:2px}",
    ".wz-shapes svg{width:64px;height:56px}",
    ".wz-shapes small{font-size:.72rem;color:#475569}",
    ".wz-clocks{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}",
    ".wz-clocks>div{display:flex;flex-direction:column;align-items:center;font-size:.85rem}",
    ".wz-clocks svg{width:76px;height:76px}",
    ".wz-clocks small{color:#64748b}",
    ".wz-k-blue{color:#1d4ed8}.wz-k-red{color:#ef4444}",
    ".wz-hundert{border-collapse:collapse;margin:0 auto;font-size:.72rem}",
    ".wz-hundert td{width:24px;height:20px;text-align:center;border:1px solid #e2e8f0;background:#fff}",
    ".wz-hundert td.ten{background:#fef3c7;font-weight:800}",
    ".wz-hundert td.hl,.wz-strahl .hl{background:#fb7185;color:#fff;font-weight:900;border-radius:4px}",
    ".wz-strahl{display:flex;justify-content:center;gap:2px;margin-top:8px;flex-wrap:wrap}",
    ".wz-strahl span{min-width:24px;text-align:center;border-top:3px solid #334155;padding-top:3px;font-size:.78rem;font-weight:700}",
    ".wz-ruler{display:flex;justify-content:center;background:#fef9c3;border:2px solid #ca8a04;border-radius:6px;padding:4px 2px 10px;margin:0 auto;max-width:330px}",
    ".wz-ruler span{flex:1;border-left:2px solid #854d0e;font-size:.7rem;padding-left:2px;font-weight:700}",
    ".wz-calc{border-collapse:collapse;margin:0 auto 6px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:1.25rem;font-weight:800}",
    ".wz-calc td{min-width:30px;text-align:center;padding:2px 5px;position:relative}",
    ".wz-calc td.hd{font-size:.75rem;color:#64748b}",
    ".wz-calc td.wz-op{color:#0f172a}",
    ".wz-calc tr:nth-last-child(2) td{border-bottom:3px solid #0f172a}",
    ".wz-calc td.res{color:#047857;background:#d1fae5}",
    ".wz-calc td.ue{color:#dc2626;font-size:.85rem}",
    ".wz-calc s{color:#94a3b8}",
    ".wz-calc .nw{font-size:.72em;font-weight:900;vertical-align:middle}",
    ".wz-calc .n-org{color:#ea580c}.wz-calc .n-blu{color:#2563eb}.wz-calc .n-pur{color:#9333ea}",
    ".wz-calc td.top{border-bottom:1px dashed #cbd5e1;padding-bottom:0}",
    ".wz-calc sup{font-size:.7em;vertical-align:super}",
    ".wz-calc td.ent sup{color:#ea580c}.wz-calc td.neu sup{color:#2563eb}.wz-calc td.mid sup{color:#9333ea}",
    ".wz-ue{color:#dc2626;font-weight:900}",
    ".wz-ent{color:#ea580c}.wz-neu{color:#2563eb}.wz-mid{color:#9333ea}",
    ".wz-f1{color:#2563eb}.wz-f2{color:#ea580c}",
    ".wz-calc td.f1{color:#2563eb;background:#dbeafe}.wz-calc td.f2{color:#ea580c;background:#ffedd5}",
    ".wz-pv{border-collapse:collapse;margin:0 auto 6px;font-weight:800}",
    ".wz-pv th,.wz-pv td{border:2px solid #fff;min-width:34px;text-align:center;padding:4px 6px}",
    ".wz-pv td{background:#fff;font-size:1.15rem}",
    ".wz-pv0{background:#ede9fe}.wz-pv1{background:#dbeafe}.wz-pv2{background:#dcfce7}.wz-pv3{background:#fef3c7}.wz-pv4{background:#fce7f3}.wz-pv5{background:#ffedd5}",
    ".wz-div{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:800;font-size:1.1rem;background:#fff;border-radius:12px;padding:8px 12px;display:inline-block;white-space:pre;margin:0 auto;}",
    ".wz-visual:has(.wz-div){text-align:center}",
    ".wz-fracs{display:flex;justify-content:center;gap:14px}",
    ".wz-fracs>div{display:flex;flex-direction:column;align-items:center}",
    ".wz-fracs svg{width:58px;height:58px}",
    ".wz-silben{display:flex;justify-content:center;gap:4px;font-size:1.4rem;font-weight:800;margin:4px 0}",
    ".wz-silben span{display:inline-flex;flex-direction:column;align-items:center}",
    ".wz-silben i{display:block;width:100%;height:10px;border:3px solid #f472b6;border-top:0;border-radius:0 0 20px 20px;margin-top:-4px}",
    ".wz-sent{background:#fff;border-radius:12px;padding:6px 10px;font-size:1.05rem;font-weight:700}",
    ".wz-sent small{display:block;font-size:.75rem;color:#64748b;font-weight:700}",
    ".wz-nouns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}",
    ".wz-noun{display:inline-flex;align-items:center;flex-wrap:wrap;gap:5px;background:#fff;border:2px solid #f1f5f9;border-radius:14px;padding:5px 8px;font-size:1rem}",
    ".wz-art{display:inline-block;border-radius:8px;padding:1px 7px;font-weight:900;color:#fff}",
    ".wz-der{background:#2563eb}.wz-die{background:#dc2626}.wz-das{background:#16a34a}.wz-plart{background:#eab308;color:#422006}",
    ".wz-plural{border:0;border-radius:999px;background:#fde047;color:#713f12;font-weight:900;font-size:.75rem;padding:4px 8px;cursor:pointer;box-shadow:0 2px 0 #ca8a04}",
    ".wz-pl{display:inline-flex;align-items:center;gap:4px;background:#fef9c3;border-radius:10px;padding:1px 6px;animation:wzIn .2s ease}",
    ".wz-pl[hidden]{display:none}",
    ".wz-sol[hidden],.wz-eye span[hidden]{display:none!important}",
    ".wz-schrift{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}",
    ".wz-schrift>div{background:#fff;border-radius:14px;padding:8px 14px;text-align:center;display:flex;flex-direction:column}",
    ".wz-schrift small{color:#64748b;font-weight:700}",
    ".wz-schrift em{font-style:normal;font-size:.78rem;color:#9333ea;font-weight:800}",
    ".wz-schrift .wz-arrow{background:none;font-size:1.4rem;padding:0}",
    ".wz-druck{font-size:1.6rem;font-weight:700;letter-spacing:2px}",
    ".wz-kursiv{font-size:1.8rem;font-family:'Segoe Script','Comic Sans MS',cursive}",
    ".wz-wortarten{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
    ".wz-wortarten>div{border-radius:14px;padding:8px 4px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:3px}",
    ".wz-wortarten small{font-size:.72rem}",
    ".wa-n{background:#dbeafe}.wa-v{background:#dcfce7}.wa-a{background:#fce7f3}",
    ".wa-n-t{background:#dbeafe;border-radius:6px;padding:0 3px}.wa-v-t{background:#dcfce7;border-radius:6px;padding:0 3px}.wa-a-t{background:#fce7f3;border-radius:6px;padding:0 3px}",
    ".wz-satzarten{display:grid;gap:6px}",
    ".wz-satzarten>div{border-radius:14px;padding:7px 10px;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center}",
    ".wz-satzarten span{font-weight:700}.wz-satzarten em{font-style:normal;margin-left:auto;font-weight:800;font-size:.8rem}",
    ".wz-abc{display:flex;flex-wrap:wrap;gap:3px;justify-content:center}",
    ".wz-abc span{width:26px;height:26px;border-radius:8px;background:#fff;border:2px solid #fde68a;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:.85rem}",
    ".wz-strat{display:flex;gap:8px;align-items:center;justify-content:center;margin-bottom:8px;font-weight:800}",
    ".wz-strat span:first-child,.s-mit,.s-nach,.s-merk{border-radius:12px;padding:5px 10px;font-weight:900}",
    ".s-mit{background:#dbeafe;color:#1e40af}.s-nach{background:#fef3c7;color:#92400e}.s-merk{background:#fce7f3;color:#9d174d}",
    ".wz-ableit{display:flex;align-items:center;justify-content:center;gap:8px;margin:5px 0;font-size:1.05rem;font-weight:700;flex-wrap:wrap}",
    ".wz-familie{text-align:center}",
    ".wz-stamm{display:inline-block;background:#fde68a;border-radius:999px;padding:6px 18px;font-weight:900;font-size:1.2rem}",
    ".wz-fam-list{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}",
    ".wz-fam-list>span{background:#fff;border:2px solid #fde68a;border-radius:12px;padding:4px 8px;font-weight:700}",
    ".wz-zeit{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
    ".wz-zeit.z4{grid-template-columns:repeat(2,1fr)}",
    ".wz-zeit>div{border-radius:14px;padding:7px 4px;text-align:center;display:flex;flex-direction:column;gap:2px}",
    ".wz-zeit small{font-size:.7rem}",
    ".wz-zeit span{font-weight:800}",
    ".z1{background:#dcfce7}.z2{background:#fef3c7}.z3{background:#dbeafe}.z5{background:#fce7f3}",
    ".wz-steig{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;align-items:end}",
    ".wz-steig>div{background:#ede9fe;border-radius:14px 14px 6px 6px;padding:6px;text-align:center;display:flex;flex-direction:column;gap:2px}",
    ".wz-steig>div:nth-child(2){background:#ddd6fe;padding-top:16px}.wz-steig>div:nth-child(3){background:#c4b5fd;padding-top:28px}",
    ".wz-steig span{font-weight:800}",
    ".wz-begleit{color:#0369a1}.wz-anf{color:#db2777;font-weight:900;font-size:1.2rem}.wz-rede{background:#fce7f3;border-radius:6px;padding:0 3px}",
    ".wz-faelle{width:100%;border-collapse:collapse;font-size:.9rem}",
    ".wz-faelle th,.wz-faelle td{padding:5px 6px;text-align:left;border-bottom:2px solid #fff}",
    ".wz-faelle .f1{background:#dbeafe}.wz-faelle .f2{background:#fef3c7}.wz-faelle .f3{background:#dcfce7}.wz-faelle .f4{background:#fce7f3}",
    ".wz-glieder{display:flex;flex-wrap:wrap;gap:5px;justify-content:center}",
    ".wz-glieder>span{border-radius:12px;padding:6px 8px;font-weight:800;text-align:center;display:flex;flex-direction:column}",
    ".wz-glieder small{font-size:.68rem;font-weight:700}",
    ".g1{background:#dbeafe}.g2{background:#fef3c7}.g3{background:#dcfce7}.g4{background:#fce7f3}",
    ".wz-check{display:block}",
    ".wz-check>div{border-radius:12px;padding:6px 10px;margin:5px 0;display:flex;flex-direction:column}",
    ".wz-cols{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
    ".wz-col{border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:3px;font-size:.86rem}",
    ".wz-col b{margin-bottom:3px}",
    ".wz-basis{background:#dcfce7;border:2px solid #86efac}.wz-extra{background:#fef3c7;border:2px solid #fcd34d}",
    ".wz-model{background:#fff;border-radius:12px;padding:6px 10px;margin:8px 0 0!important;font-weight:700;text-align:center}",
    ".wz-speak{margin-top:8px;min-height:42px;border:2px solid #93c5fd;border-radius:999px;background:#eff6ff;color:#1d4ed8;font-weight:900;padding:7px 14px;cursor:pointer}",
    ".wz-stoffe{width:100%;border-collapse:collapse;font-size:.86rem}",
    ".wz-stoffe th,.wz-stoffe td{padding:5px 6px;text-align:left;border-bottom:2px solid #fff;background:#fff}",
    ".wz-stoffe th{background:#fef3c7}",
    ".wz-stoffe tr:nth-child(even) td{background:#f8fafc}",
    ".wz-monate{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:8px}",
    ".wz-monate span{background:#ede9fe;color:#5b21b6;border-radius:10px;text-align:center;padding:4px 0;font-weight:800;font-size:.82rem}",
    ".wz-auge{display:grid;gap:8px}",
    ".wz-auge svg{width:100%;max-width:260px;margin:0 auto;display:block}",
    ".wz-auge-parts{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}",
    ".wz-eye{border:2px solid #bae6fd;background:#fff;border-radius:12px;padding:6px 8px;text-align:left;cursor:pointer;font:inherit;display:flex;flex-direction:column;gap:2px}",
    ".wz-eye b{color:#0369a1}",
    ".wz-eye span{font-size:.82rem;color:#334155}",
    ".wz-eye.on{background:#e0f2fe}",
    ".wz-notruf{text-align:center;font-size:1.6rem;background:#fee2e2;border-radius:16px;padding:6px;color:#991b1b}",
    ".wz-notruf small{display:block;font-size:.78rem;font-weight:700}",
    ".wz-5w{display:grid;gap:5px;margin-top:8px}",
    ".wz-5w>div{background:#fff;border-left:6px solid #f87171;border-radius:10px;padding:5px 10px;font-weight:700}",
    ".wz-5w>div:nth-child(2){border-color:#fb923c}.wz-5w>div:nth-child(3){border-color:#facc15}.wz-5w>div:nth-child(4){border-color:#4ade80}.wz-5w>div:nth-child(5){border-color:#60a5fa}",
    ".wz-geheim{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}",
    ".wz-geheim>div{border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:3px;font-size:.85rem}",
    ".wz-geheim .gut{background:#dcfce7}.wz-geheim .schlecht{background:#fef3c7}",
    ".wz-wasser,.wz-feuer{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;align-items:center}",
    ".wz-wasser span,.wz-feuer span{background:#fff;border-radius:12px;padding:5px 8px;font-weight:800;font-size:.86rem}",
    ".wz-feuer span{background:#ffedd5;color:#9a3412;font-size:1rem}",
    ".wz-karte{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}",
    ".wz-kompass,.wz-legende{background:#fff;border-radius:14px;padding:8px 12px;display:flex;flex-direction:column;align-items:center;gap:2px}",
    ".wz-legende{align-items:flex-start}",
    ".wz-bezirke{display:grid;grid-template-columns:repeat(2,1fr);gap:5px}",
    ".wz-bezirke span{background:#dbeafe;color:#1e40af;border-radius:12px;padding:5px 8px;font-weight:800;text-align:center;font-size:.88rem}",
    ".wz-bezirke span.hl{background:#fde047;color:#713f12}",
    ".wz-kreuzung{display:flex;align-items:center;gap:10px;margin-top:8px;font-weight:700;font-size:.88rem}",
    ".wz-kreuzung svg{flex:0 0 100px;background:#86efac;border-radius:12px}",
    ".wz-strom svg{width:100%;max-width:240px;display:block;margin:0 auto 6px}",
    ".wz-say{cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease,box-shadow .12s ease,background .12s ease;position:relative}",
    ".wz-pic.wz-say{border-color:#7dd3fc}",
    ".wz-say:active{transform:scale(.96)}",
    ".wz-say:focus-visible{outline:3px solid #0284c7;outline-offset:2px}",
    ".wz-spk{display:inline-block;margin-left:4px;font-size:.78em;opacity:.8;vertical-align:middle}",
    ".wz-cols .wz-say{border-radius:8px;padding:1px 4px}",
    ".wz-cols .wz-say:hover,.wz-pic.wz-say:hover{background:#f0f9ff}",
    ".wz-say.ls-tts-speaking{background:#e0f2fe!important;box-shadow:0 0 0 3px #38bdf8}",
    ".wz-speak.ls-tts-speaking{background:#dbeafe!important}",
    ".wz-model.wz-say{cursor:pointer}"
  ].join("\n");

/* ===== LehrplanPLUS Bayern – Wissen-Karten (Renderer) ===== */
function wzSteps(arr) {
  return '<ol class="wz-steps">' + arr.map(function (s, i) {
    return '<li><span class="wz-sn">' + (i + 1) + '</span><span>' + s + '</span></li>';
  }).join("") + "</ol>";
}
function wzChips(arr) {
  return '<div class="wz-chips">' + arr.map(function (c) {
    return '<span class="wz-chip' + (c[1] ? " " + c[1] : "") + '">' + c[0] + "</span>";
  }).join("") + "</div>";
}
function wzPics(arr) {
  return '<div class="wz-pics">' + arr.map(function (p) {
    return '<div class="wz-pic"><span class="wz-pe">' + p[0] + '</span><b>' + p[1] + "</b>" + (p[2] ? "<small>" + p[2] + "</small>" : "") + "</div>";
  }).join("") + "</div>";
}
function wzNoun(art, word, plural) {
  var cls = art === "der" ? "der" : art === "die" ? "die" : art === "das" ? "das" : "pl";
  return '<span class="wz-noun"><span class="wz-art wz-' + cls + '">' + art + '</span> <b>' + word + '</b>' +
    (plural ? '<button type="button" class="wz-plural" data-wz-plural="1" aria-expanded="false">🟡 Plural zeigen</button><span class="wz-pl" hidden><span class="wz-art wz-plart">die</span> <b>' + plural + "</b></span>" : "") + "</span>";
}
function wzNouns(list) { return '<div class="wz-nouns">' + list.map(function (n) { return wzNoun(n[0], n[1], n[2]); }).join("") + "</div>"; }
function wzCalc(rows) {
  /* rows: [{op:"", cells:[..], cls:[..]}] */
  var h = '<table class="wz-calc">';
  rows.forEach(function (r) {
    h += "<tr><td class=\"wz-op\">" + (r.op || "") + "</td>";
    r.cells.forEach(function (c, i) { h += '<td class="' + ((r.cls && r.cls[i]) || "") + '">' + c + "</td>"; });
    h += "</tr>";
  });
  return h + "</table>";
}
function wzPV(heads, rows) {
  var h = '<table class="wz-pv"><tr>' + heads.map(function (x, i) { return '<th class="wz-pv' + (i % 6) + '">' + x + "</th>"; }).join("") + "</tr>";
  rows.forEach(function (r) { h += "<tr>" + r.map(function (x, i) { return '<td class="wz-pv' + (i % 6) + '">' + x + "</td>"; }).join("") + "</tr>"; });
  return h + "</table>";
}
function wzCols(a, b) {
  return '<div class="wz-cols"><div class="wz-col wz-basis"><b>⭐ Basis-Wortschatz</b>' + a.map(function (x) { return "<span>" + x + "</span>"; }).join("") + '</div><div class="wz-col wz-extra"><b>✨ Extra-Wörter</b>' + b.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div></div>";
}
function wzTen(filled, total, label) {
  var h = '<div class="wz-tenf" aria-label="' + (label || "") + '">';
  for (var i = 0; i < total; i++) h += '<i class="' + (i < filled ? "on" : "") + '"></i>';
  return h + "</div>";
}

var CARDS = [];
function C(o) { CARDS.push(o); }

/* ===================== MATHE ===================== */
/* ---- Klasse 1 ---- */
C({ subject: "Mathe", grade: 1, category: "Zahlen & Operationen", title: "Verliebte Zahlen – Partnerzahlen bis 10",
  short_rule: "Zwei Zahlen, die zusammen 10 ergeben, heißen Partnerzahlen oder „verliebte Zahlen“. Wenn du sie kennst, rechnest du viel schneller.",
  visual_html: wzChips([["0 + 10", "c1"], ["1 + 9", "c2"], ["2 + 8", "c3"], ["3 + 7", "c4"], ["4 + 6", "c5"], ["5 + 5", "c6"], ["6 + 4", "c5"], ["7 + 3", "c4"], ["8 + 2", "c3"], ["9 + 1", "c2"], ["10 + 0", "c1"]]) + '<div class="wz-row">' + wzTen(6, 10, "6") + '<span class="wz-plus">+</span>' + wzTen(4, 10, "4") + '<span class="wz-eq">= 10</span></div>',
  mascot_tip: "Merke dir: Die verliebten Zahlen halten sich an den Händen und ergeben immer 10!",
  example: wzSteps(["Ich habe 6 Punkte im Zehnerfeld.", "Bis 10 fehlen noch 4 Punkte.", "Also ist 6 + 4 = 10. Die Partnerzahl von 6 ist 4."]),
  extra_info: "Auch rückwärts: 10 − 6 = 4. So findest du die Partnerzahl mit Minus.",
  mini_check_question: "Welche Zahl ist die Partnerzahl von 7 bis 10?", correct_answer: "3", short_explanation: "7 + 3 = 10. Deshalb ist 3 die Partnerzahl von 7." });

C({ subject: "Mathe", grade: 1, category: "Zahlen & Operationen", title: "Zahlzerlegung – Zahlen zerlegen",
  short_rule: "Jede Zahl kannst du in zwei Teile zerlegen. Das hilft dir beim Plus- und Minusrechnen.",
  visual_html: '<div class="wz-tree"><div class="wz-tree-top">8</div><div class="wz-tree-br"><span>1 + 7</span><span>2 + 6</span><span>3 + 5</span><span>4 + 4</span><span>5 + 3</span></div></div>',
  mascot_tip: "Merke dir: Zerlegen ist wie ein Schokoriegel – die Stücke ergeben zusammen wieder das Ganze.",
  example: wzSteps(["Nimm die Zahl 8.", "Lege 3 Plättchen nach links und 5 nach rechts.", "8 = 3 + 5. Beide Zerlegungen sind richtig."]),
  extra_info: "Zerlegungen kannst du auch im Schüttelkarton oder mit Wendeplättchen zeigen.",
  mini_check_question: "Zerlege 9: 4 + ?", correct_answer: "5", short_explanation: "4 + 5 = 9. Also ist 9 = 4 + 5." });

C({ subject: "Mathe", grade: 1, category: "Zahlen & Operationen", title: "Zehnerübergang bis 20",
  short_rule: "Beim Zehnerübergang rechnest du zuerst bis 10 und dann den Rest weiter. So wird eine schwere Aufgabe leicht.",
  visual_html: '<div class="wz-steps-vis"><div><b>Schritt 1</b><span>8 + 2 = 10</span>' + wzTen(8, 10) + '</div><div><b>Schritt 2</b><span>5 = 2 + 3</span><span class="wz-split"><i class="a">2</i><i class="b">3</i></span></div><div><b>Schritt 3</b><span>10 + 3 = 13</span>' + wzTen(10, 10) + wzTen(3, 10) + '</div></div>',
  mascot_tip: "Merke dir: Erst zur 10, dann den Rest dazu!",
  example: wzSteps(["<b>Schritt 1:</b> 8 + 2 = 10 (bis zur 10 fehlen 2).", "<b>Schritt 2:</b> Zerlege 5 in 2 + 3.", "<b>Schritt 3:</b> 10 + 3 = 13. Also 8 + 5 = 13."]),
  extra_info: "Beim Minus gehst du genauso zuerst zur 10: 13 − 5 → 13 − 3 = 10 → 10 − 2 = 8.",
  mini_check_question: "Wie viel ist 9 + 4? Rechne mit dem Zehnerübergang.", correct_answer: "13", short_explanation: "9 + 1 = 10 und 10 + 3 = 13. Also ist 9 + 4 = 13." });

C({ subject: "Mathe", grade: 1, category: "Zahlen & Operationen", title: "Plus & Minus – Tausch- und Umkehraufgaben",
  short_rule: "Beim Plus darfst du die Zahlen tauschen. Plus und Minus sind Umkehraufgaben: Sie machen sich gegenseitig rückgängig.",
  visual_html: '<div class="wz-family"><span>3 + 4 = 7</span><span>4 + 3 = 7</span><span>7 − 4 = 3</span><span>7 − 3 = 4</span></div><p class="wz-cap">Eine Aufgabenfamilie – vier Aufgaben.</p>',
  mascot_tip: "Merke dir: Tauschen beim Plus, umkehren mit Minus!",
  example: wzSteps(["3 + 4 = 7.", "Tauschen: 4 + 3 = 7.", "Umkehren: 7 − 4 = 3 und 7 − 3 = 4."]),
  extra_info: "Mit der Umkehraufgabe kannst du dein Ergebnis überprüfen.",
  mini_check_question: "Welche Umkehraufgabe passt zu 5 + 2 = 7?", correct_answer: "7 − 2 = 5", short_explanation: "Die Umkehraufgabe geht vom Ergebnis zurück. 7 − 2 = 5 führt wieder zur 5." });

C({ subject: "Mathe", grade: 1, category: "Raum & Form", title: "Ebene Formen – Kreis, Dreieck, Quadrat, Rechteck",
  short_rule: "Ebene Formen sind flach. Du erkennst sie an ihren Ecken und Seiten.",
  visual_html: '<div class="wz-shapes"><div><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="24" fill="#f9a8d4"/></svg><b>Kreis</b><small>0 Ecken</small></div><div><svg viewBox="0 0 60 60"><polygon points="30,6 56,52 4,52" fill="#93c5fd"/></svg><b>Dreieck</b><small>3 Ecken</small></div><div><svg viewBox="0 0 60 60"><rect x="8" y="8" width="44" height="44" fill="#86efac"/></svg><b>Quadrat</b><small>4 gleiche Seiten</small></div><div><svg viewBox="0 0 60 60"><rect x="3" y="15" width="54" height="30" fill="#fcd34d"/></svg><b>Rechteck</b><small>4 Ecken</small></div></div>',
  mascot_tip: "Merke dir: Das Quadrat ist ein besonderes Rechteck mit vier gleich langen Seiten.",
  example: wzSteps(["Schau dir ein Fenster an.", "Es hat 4 Ecken und 4 Seiten.", "Zwei Seiten sind lang, zwei sind kurz: Es ist ein Rechteck."]),
  extra_info: "Formen findest du überall: Die Uhr ist oft ein Kreis, ein Verkehrsschild kann ein Dreieck sein.",
  mini_check_question: "Wie viele Ecken hat ein Dreieck?", correct_answer: "3 Ecken", short_explanation: "Ein Dreieck hat drei Seiten und drei Ecken." });

C({ subject: "Mathe", grade: 1, category: "Größen & Messen", title: "Geld: Euro & Cent",
  short_rule: "Wir bezahlen mit Euro (€) und Cent (ct). 100 Cent sind 1 Euro.",
  visual_html: wzPics([["🪙", "1 ct · 2 ct · 5 ct", "Kupfer"], ["🪙", "10 ct · 20 ct · 50 ct", "Gold"], ["🪙", "1 € · 2 €", "Silber & Gold"], ["💶", "5 € · 10 € · 20 € …", "Scheine"]]) + '<p class="wz-cap">100 ct = 1 €</p>',
  mascot_tip: "Merke dir: 100 Cent machen zusammen 1 Euro!",
  example: wzSteps(["Du hast 50 ct und 50 ct.", "50 ct + 50 ct = 100 ct.", "100 ct = 1 €."]),
  extra_info: "Beim Einkaufen rechnest du: Preis + Rest = bezahltes Geld.",
  mini_check_question: "Wie viele Cent sind 1 Euro?", correct_answer: "100 Cent", short_explanation: "1 € = 100 ct. Zwei 50-Cent-Münzen ergeben zusammen 1 €." });

C({ subject: "Mathe", grade: 1, category: "Größen & Messen", title: "Uhrzeit – volle Stunden",
  short_rule: "Der kleine Zeiger zeigt die Stunde, der große Zeiger die Minuten. Bei einer vollen Stunde steht der große Zeiger auf der 12.",
  visual_html: '<div class="wz-clocks">' + [3, 7, 12].map(function (hh) { var a = hh * 30; return '<div><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#fff" stroke="#0f766e" stroke-width="4"/><line x1="40" y1="40" x2="40" y2="12" stroke="#ef4444" stroke-width="3"/><line x1="40" y1="40" x2="' + (40 + 16 * Math.sin(a * Math.PI / 180)).toFixed(1) + '" y2="' + (40 - 16 * Math.cos(a * Math.PI / 180)).toFixed(1) + '" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/></svg><b>' + hh + ' Uhr</b></div>'; }).join("") + '</div><p class="wz-cap"><span class="wz-k-blue">■</span> kleiner Zeiger = Stunde · <span class="wz-k-red">■</span> großer Zeiger = Minuten</p>',
  mascot_tip: "Merke dir: Großer Zeiger auf der 12 – dann ist es eine volle Stunde!",
  example: wzSteps(["Der große rote Zeiger steht auf der 12.", "Der kleine blaue Zeiger zeigt auf die 3.", "Es ist 3 Uhr."]),
  extra_info: "Ein Tag hat 24 Stunden. Der Stundenzeiger geht zweimal am Tag ganz herum.",
  mini_check_question: "Wo steht der große Zeiger bei 7 Uhr?", correct_answer: "Auf der 12", short_explanation: "Bei jeder vollen Stunde zeigt der große Zeiger auf die 12. Der kleine Zeiger zeigt dann auf die 7." });

/* ---- Klasse 2 ---- */
C({ subject: "Mathe", grade: 2, category: "Zahlen & Operationen", title: "Hundertertafel & Zahlenstrahl bis 100",
  short_rule: "In der Hundertertafel stehen die Zahlen von 1 bis 100 in 10 Reihen. Auf dem Zahlenstrahl werden die Zahlen der Größe nach geordnet.",
  visual_html: (function () { var h = '<table class="wz-hundert">'; for (var r = 0; r < 10; r++) { h += "<tr>"; for (var c = 1; c <= 10; c++) { var n = r * 10 + c; h += '<td class="' + (n === 47 ? "hl" : (c === 10 ? "ten" : "")) + '">' + n + "</td>"; } h += "</tr>"; } h += "</table>"; h += '<div class="wz-strahl">'; [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].forEach(function (n) { h += '<span class="' + (n === 50 ? "hl" : "") + '">' + n + "</span>"; }); return h + "</div>"; })(),
  mascot_tip: "Merke dir: Ein Schritt nach unten in der Hundertertafel ist +10, ein Schritt nach rechts ist +1.",
  example: wzSteps(["Starte bei 47.", "Gehe eine Reihe nach unten: 47 + 10 = 57.", "Gehe ein Feld nach rechts: 57 + 1 = 58."]),
  extra_info: "Die letzte Spalte zeigt die Zehnerzahlen: 10, 20, 30 … 100.",
  mini_check_question: "Welche Zahl steht in der Hundertertafel direkt unter der 34?", correct_answer: "44", short_explanation: "Eine Reihe nach unten bedeutet +10. 34 + 10 = 44." });

C({ subject: "Mathe", grade: 2, category: "Zahlen & Operationen", title: "Zehnerübergang bis 100",
  short_rule: "Auch bis 100 rechnest du zuerst zum nächsten Zehner und dann den Rest weiter.",
  visual_html: '<div class="wz-steps-vis"><div><b>Schritt 1</b><span>37 + 3 = 40</span></div><div><b>Schritt 2</b><span>5 = 3 + 2</span><span class="wz-split"><i class="a">3</i><i class="b">2</i></span></div><div><b>Schritt 3</b><span>40 + 2 = 42</span></div></div><div class="wz-strahl"><span>37</span><span>38</span><span>39</span><span class="hl">40</span><span>41</span><span class="hl">42</span></div>',
  mascot_tip: "Merke dir: Erst zum Zehner, dann weiter!",
  example: wzSteps(["<b>Schritt 1:</b> 37 + 3 = 40.", "<b>Schritt 2:</b> Zerlege 5 in 3 + 2.", "<b>Schritt 3:</b> 40 + 2 = 42. Also 37 + 5 = 42."]),
  extra_info: "Beim Minus: 42 − 5 → 42 − 2 = 40 → 40 − 3 = 37.",
  mini_check_question: "Wie viel ist 46 + 7?", correct_answer: "53", short_explanation: "46 + 4 = 50 und 50 + 3 = 53. Also ist 46 + 7 = 53." });

C({ subject: "Mathe", grade: 2, category: "Zahlen & Operationen", title: "Einmaleins-Tricks",
  short_rule: "Das Einmaleins lernst du am leichtesten mit Tricks: zuerst die Reihen ×1, ×2, ×5 und ×10, dann die Kernaufgaben und die Umkehraufgaben.",
  visual_html: wzChips([["×1: bleibt gleich", "c1"], ["×2: verdoppeln", "c2"], ["×5: halb so viel wie ×10", "c3"], ["×10: eine 0 anhängen", "c4"]]) + '<div class="wz-family"><span>3 · 4 = 12</span><span>4 · 3 = 12</span><span>12 : 4 = 3</span><span>12 : 3 = 4</span></div>',
  mascot_tip: "Merke dir: Mal-Aufgaben darfst du tauschen – so kennst du schon die Hälfte!",
  example: wzSteps(["×10: 6 · 10 = 60.", "×5 ist die Hälfte davon: 6 · 5 = 30.", "Umkehren: 30 : 5 = 6."]),
  extra_info: "Kernaufgaben sind Aufgaben, die du auswendig kannst. Daraus leitest du Nachbaraufgaben ab: 6 · 5 = 30, also 7 · 5 = 35.",
  mini_check_question: "Wie viel ist 8 · 5?", correct_answer: "40", short_explanation: "8 · 10 = 80. Die Hälfte davon ist 40, also 8 · 5 = 40." });

C({ subject: "Mathe", grade: 2, category: "Raum & Form", title: "Körper – Würfel, Quader, Kugel, Zylinder",
  short_rule: "Körper sind nicht flach, sie haben ein Volumen. Manche rollen, manche kippen, manche lassen sich stapeln.",
  visual_html: wzPics([["🎲", "Würfel", "6 gleiche Flächen"], ["📦", "Quader", "6 Flächen"], ["⚽", "Kugel", "rollt"], ["🥫", "Zylinder", "rollt & steht"]]) + wzChips([["Würfel: stapelbar", "c2"], ["Kugel: rollt in alle Richtungen", "c5"], ["Zylinder: rollt und steht", "c3"]]),
  mascot_tip: "Merke dir: Körper kann man anfassen – Formen sind nur flach.",
  example: wzSteps(["Nimm eine Konservendose.", "Sie hat oben und unten einen Kreis.", "Sie kann stehen und rollen: Das ist ein Zylinder."]),
  extra_info: "Ein Würfel hat 6 Flächen, 12 Kanten und 8 Ecken.",
  mini_check_question: "Welcher Körper rollt in alle Richtungen?", correct_answer: "Die Kugel", short_explanation: "Die Kugel ist ganz rund und rollt deshalb in jede Richtung." });

C({ subject: "Mathe", grade: 2, category: "Größen & Messen", title: "Längen: cm & m",
  short_rule: "Kurze Längen messen wir in Zentimetern (cm), längere in Metern (m). 100 cm sind 1 m.",
  visual_html: '<div class="wz-ruler">' + [0,1,2,3,4,5,6,7,8,9,10].map(function (n) { return '<span>' + n + '</span>'; }).join("") + '</div><p class="wz-cap">Lineal in cm · 100 cm = 1 m</p>' + wzPics([["✏️", "Stift", "ca. 15 cm"], ["🚪", "Tür", "ca. 2 m"], ["📏", "Meterstab", "1 m"]]),
  mascot_tip: "Merke dir: 100 cm = 1 m – wie 100 Cent = 1 Euro.",
  example: wzSteps(["Lege das Lineal mit der 0 an den Anfang des Stiftes.", "Lies am Ende des Stiftes ab: 15.", "Der Stift ist 15 cm lang."]),
  extra_info: "Miss immer genau ab der 0 auf dem Lineal.",
  mini_check_question: "Wie viele Zentimeter sind 1 Meter?", correct_answer: "100 cm", short_explanation: "1 m = 100 cm. Ein Meterstab ist 100 cm lang." });

C({ subject: "Mathe", grade: 2, category: "Größen & Messen", title: "Uhrzeit – Minuten",
  short_rule: "Eine Stunde hat 60 Minuten. Der große Zeiger wandert von Zahl zu Zahl: Jede Zahl bedeutet 5 Minuten.",
  visual_html: '<div class="wz-clocks"><div><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#fff" stroke="#0f766e" stroke-width="4"/><line x1="40" y1="40" x2="58" y2="40" stroke="#ef4444" stroke-width="3"/><line x1="40" y1="40" x2="46" y2="26" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/></svg><b>halb 4</b><small>3:30 Uhr</small></div><div><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#fff" stroke="#0f766e" stroke-width="4"/><line x1="40" y1="40" x2="40" y2="66" stroke="#ef4444" stroke-width="3"/><line x1="40" y1="40" x2="49" y2="29" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/></svg><b>viertel vor 5</b><small>4:45 Uhr</small></div></div>' + wzChips([["Viertelstunde = 15 min", "c2"], ["halbe Stunde = 30 min", "c3"], ["Dreiviertelstunde = 45 min", "c4"], ["1 Stunde = 60 min", "c5"]]),
  mascot_tip: "Merke dir: Jede Zahl auf der Uhr sind 5 Minuten für den großen Zeiger.",
  example: wzSteps(["Der große Zeiger steht auf der 6.", "6 · 5 = 30 Minuten.", "Der kleine Zeiger steht zwischen 3 und 4: Es ist halb 4 (3:30 Uhr)."]),
  extra_info: "„Viertel nach 3“ ist 3:15 Uhr, „viertel vor 4“ ist 3:45 Uhr.",
  mini_check_question: "Wie viele Minuten hat eine Stunde?", correct_answer: "60 Minuten", short_explanation: "Eine Stunde hat 60 Minuten. Eine halbe Stunde hat 30 Minuten." });

/* ---- Klasse 3 ---- */
C({ subject: "Mathe", grade: 3, category: "Zahlen & Operationen", title: "Stellenwerttafel & Runden bis 1.000",
  short_rule: "In der Stellenwerttafel hat jede Ziffer ihren Platz: Hunderter (H), Zehner (Z) und Einer (E). Beim Runden schaust du auf die Ziffer rechts von der Stelle, auf die du rundest.",
  visual_html: wzPV(["H", "Z", "E"], [["4", "6", "7"], ["4", "7", "0"]]) + wzChips([["0–4: abrunden ↓", "c2"], ["5–9: aufrunden ↑", "c5"]]),
  mascot_tip: "Merke dir: 0, 1, 2, 3, 4 – die runden wir ab. 5, 6, 7, 8, 9 – die runden wir auf!",
  example: wzSteps(["Runde 467 auf Zehner.", "Rechts von den Zehnern steht die 7 (Einer).", "7 ist 5 oder mehr: aufrunden. 467 ≈ 470."]),
  extra_info: "Beim Runden auf Hunderter schaust du auf die Zehnerziffer: 467 ≈ 500.",
  mini_check_question: "Runde 432 auf Zehner.", correct_answer: "430", short_explanation: "Die Einerziffer ist 2, also rundest du ab. 432 ≈ 430." });

C({ subject: "Mathe", grade: 3, category: "Schriftliches Rechnen", title: "Schriftliche Addition – mit Übertrag",
  short_rule: "Du schreibst die Zahlen stellengerecht untereinander und rechnest von rechts nach links: Einer, Zehner, Hunderter. Ist eine Spalte 10 oder mehr, schreibst du den Übertrag klein darunter.",
  visual_html: wzCalc([
    { op: "", cells: ["H", "Z", "E"], cls: ["hd", "hd", "hd"] },
    { op: "", cells: ["3", "7", "6"] },
    { op: "+", cells: ["2", "5", "8"] },
    { op: "", cells: ["", "1", "1"], cls: ["", "ue", "ue"] },
    { op: "", cells: ["6", "3", "4"], cls: ["res", "res", "res"] }]) + wzSteps(["<b>Schritt 1:</b> Einer 6 + 8 = 14 → 4 schreiben, <span class=\"wz-ue\">1</span> übertragen.", "<b>Schritt 2:</b> Zehner 7 + 5 + <span class=\"wz-ue\">1</span> = 13 → 3 schreiben, <span class=\"wz-ue\">1</span> übertragen.", "<b>Schritt 3:</b> Hunderter 3 + 2 + <span class=\"wz-ue\">1</span> = 6."]),
  mascot_tip: "Merke dir: Der kleine Übertrag gehört zur nächsten Spalte links!",
  example: wzSteps(["Schreibe 376 und 258 untereinander.", "Rechne die Einer, dann die Zehner, dann die Hunderter.", "Ergebnis: 376 + 258 = 634."]),
  extra_info: "Probe: Rechne die Aufgabe noch einmal oder überschlage: 380 + 260 = 640. Das liegt nah an 634.",
  mini_check_question: "Wie viel ist 6 + 8 in der Einerspalte – und was überträgst du?", correct_answer: "14: Du schreibst 4 und überträgst 1.", short_explanation: "6 + 8 = 14. Die 4 kommt in die Einerspalte, die 1 wird als Übertrag unter die Zehner geschrieben." });

C({ subject: "Mathe", grade: 3, category: "Schriftliches Rechnen", title: "Abziehverfahren mit Entbündeln",
  short_rule: "Beim Abziehverfahren ziehst du die untere Ziffer von der oberen ab. Ist die obere Ziffer kleiner, entbündelst du: Du streichst die Nachbarziffer links, sie wird um 1 kleiner, und die obere Ziffer bekommt 10 dazu.",
  visual_html: wzCalc([
    { op: "", cells: ["H", "Z", "E"], cls: ["hd", "hd", "hd"] },
    { op: "", cells: ["5", "3", "2"] },
    { op: "", cells: ["<span class=\"nw n-org\">4</span>", "<span class=\"nw n-blu\">12</span>", "<span class=\"nw n-blu\">12</span>"], cls: ["top", "top", "top"] },
    { op: "−", cells: ["1", "7", "8"] },
    { op: "", cells: ["3", "5", "4"], cls: ["res", "res", "res"] }]) + wzSteps(["<b>Schritt 1:</b> Einer: 2 ist kleiner als 8. Entbündle 1 Zehner: <s>3</s> wird <b class=\"wz-ent\">2</b>, aus 2 Einern werden <b class=\"wz-neu\">12</b>. 12 − 8 = <b>4</b>.", "<b>Schritt 2:</b> Zehner: 2 ist kleiner als 7. Entbündle 1 Hunderter: <s>5</s> wird <b class=\"wz-ent\">4</b>, aus 2 Zehnern werden <b class=\"wz-neu\">12</b>. 12 − 7 = <b>5</b>.", "<b>Schritt 3:</b> Hunderter: 4 − 1 = <b>3</b>."]) + '<p class="wz-cap"><span class="wz-ent">■ entbündelt (wird 1 kleiner)</span> · <span class="wz-neu">■ bekommt 10 dazu</span></p>',
  mascot_tip: "Merke dir: Oben zu klein? Nachbarn fragen – der Nachbar gibt 1 ab, du bekommst 10!",
  example: wzSteps(["Rechne 532 − 178.", "Entbündle bei den Einern und bei den Zehnern.", "Ergebnis: 532 − 178 = 354."]),
  extra_info: "Probe mit der Umkehraufgabe: 354 + 178 = 532. ✔",
  mini_check_question: "Bei 532 − 178: Was passiert mit der 3 in der Zehnerspalte, wenn du für die Einer entbündelst?", correct_answer: "Die 3 wird gestrichen und zu 2.", short_explanation: "Du entbündelst 1 Zehner. Deshalb wird die 3 um 1 kleiner und die Einer bekommen 10 dazu: Aus 2 werden 12." });

C({ subject: "Mathe", grade: 3, level_tag: "Fortgeschritten / Ende Klasse 3", category: "Schriftliches Rechnen", title: "Schriftliche Multiplikation mit 1-stelligem Faktor",
  short_rule: "Bei der schriftlichen Multiplikation malnimmst du jede Stelle mit dem 1-stelligen Faktor, von rechts nach links. Überträge schreibst du klein dazu und rechnest sie bei der nächsten Stelle mit.",
  visual_html: wzCalc([
    { op: "", cells: ["H", "Z", "E"], cls: ["hd", "hd", "hd"] },
    { op: "", cells: ["2", "3", "4"], cls: ["", "", "f1"] },
    { op: "·", cells: ["", "", "3"], cls: ["", "", "f2"] },
    { op: "", cells: ["", "1", "1"], cls: ["", "ue", "ue"] },
    { op: "", cells: ["7", "0", "2"], cls: ["res", "res", "res"] }]) + wzSteps(["<b>Schritt 1:</b> 4 · 3 = 12 → 2 schreiben, <span class=\"wz-ue\">1</span> übertragen.", "<b>Schritt 2:</b> 3 · 3 = 9, + <span class=\"wz-ue\">1</span> = 10 → 0 schreiben, <span class=\"wz-ue\">1</span> übertragen.", "<b>Schritt 3:</b> 2 · 3 = 6, + <span class=\"wz-ue\">1</span> = 7."]),
  mascot_tip: "Merke dir: Malnehmen, Übertrag dazuzählen, weiterschreiben!",
  example: wzSteps(["Rechne 234 · 3.", "Beginne bei den Einern.", "Ergebnis: 234 · 3 = 702."]),
  extra_info: "Überschlag: 200 · 3 = 600. Das Ergebnis 702 passt dazu.",
  mini_check_question: "Wie viel ist 234 · 3?", correct_answer: "702", short_explanation: "4 · 3 = 12, 3 · 3 + 1 = 10, 2 · 3 + 1 = 7. Also ist 234 · 3 = 702." });

C({ subject: "Mathe", grade: 3, level_tag: "Fortgeschritten / Ende Klasse 3", category: "Schriftliches Rechnen", title: "Schriftliche Division – Teiler bis 10",
  short_rule: "Beim schriftlichen Teilen gehst du immer in vier Schritten vor: teilen → malnehmen → abziehen → nächste Ziffer herunterholen.",
  visual_html: '<div class="wz-div"><div>8 4 6 : 3 = 2 8 2</div><div>− 6 ↓</div><div>&nbsp; 2 4</div><div>&nbsp;− 2 4 ↓</div><div>&nbsp;&nbsp;&nbsp; 0 6</div><div>&nbsp;&nbsp;− &nbsp;6</div><div>&nbsp;&nbsp;&nbsp;&nbsp; 0</div></div>' + wzSteps(["<b>Schritt 1 – teilen:</b> 8 : 3 = 2.", "<b>Schritt 2 – malnehmen:</b> 2 · 3 = 6.", "<b>Schritt 3 – abziehen:</b> 8 − 6 = 2.", "<b>Schritt 4 – herunterholen:</b> Die 4 kommt nach unten → 24. Weiter mit 24 : 3."]),
  mascot_tip: "Merke dir: Teilen, malnehmen, abziehen, herunterholen – und wieder von vorn!",
  example: wzSteps(["Rechne 846 : 3.", "24 : 3 = 8, dann 6 : 3 = 2.", "Ergebnis: 846 : 3 = 282."]),
  extra_info: "Probe mit Malnehmen: 282 · 3 = 846. ✔",
  mini_check_question: "Welcher Schritt kommt beim schriftlichen Teilen direkt nach dem Malnehmen?", correct_answer: "Abziehen", short_explanation: "Die Reihenfolge ist: teilen → malnehmen → abziehen → nächste Ziffer herunterholen." });

C({ subject: "Mathe", grade: 3, category: "Raum & Form", title: "Rechter Winkel, parallele & senkrechte Linien",
  short_rule: "Ein rechter Winkel ist so groß wie eine Zimmerecke. Parallele Linien haben überall den gleichen Abstand. Senkrechte Linien treffen sich im rechten Winkel.",
  visual_html: '<div class="wz-shapes"><div><svg viewBox="0 0 70 60"><path d="M12 6 V48 H64" stroke="#1d4ed8" stroke-width="4" fill="none"/><rect x="12" y="36" width="12" height="12" fill="none" stroke="#ef4444" stroke-width="2"/><circle cx="18" cy="42" r="1.8" fill="#ef4444"/></svg><b>rechter Winkel</b><small>90°</small></div><div><svg viewBox="0 0 70 60"><line x1="6" y1="20" x2="64" y2="20" stroke="#16a34a" stroke-width="4"/><line x1="6" y1="42" x2="64" y2="42" stroke="#16a34a" stroke-width="4"/></svg><b>parallel</b><small>gleicher Abstand</small></div><div><svg viewBox="0 0 70 60"><line x1="6" y1="32" x2="64" y2="32" stroke="#9333ea" stroke-width="4"/><line x1="35" y1="4" x2="35" y2="56" stroke="#9333ea" stroke-width="4"/></svg><b>senkrecht</b><small>rechter Winkel</small></div></div>',
  mascot_tip: "Merke dir: Mit dem Geodreieck prüfst du den rechten Winkel – die Ecke passt genau hinein.",
  example: wzSteps(["Schau auf ein Blatt Papier.", "Die gegenüberliegenden Seiten sind parallel.", "Zwei Seiten, die sich an einer Ecke treffen, sind senkrecht zueinander."]),
  extra_info: "Das Zeichen für parallel ist ∥, das Zeichen für senkrecht ist ⊥.",
  mini_check_question: "Wie nennt man zwei Linien, die sich im rechten Winkel treffen?", correct_answer: "Senkrecht", short_explanation: "Linien, die sich im rechten Winkel treffen, stehen senkrecht zueinander." });

C({ subject: "Mathe", grade: 3, category: "Größen & Messen", title: "Gewichte (g, kg) & Hohlmaße (ml, l)",
  short_rule: "Gewichte messen wir in Gramm (g) und Kilogramm (kg). Flüssigkeiten messen wir in Millilitern (ml) und Litern (l).",
  visual_html: wzChips([["1 kg = 1.000 g", "c2"], ["1 l = 1.000 ml", "c3"], ["½ kg = 500 g", "c4"], ["½ l = 500 ml", "c5"]]) + wzPics([["🍫", "Tafel Schokolade", "100 g"], ["🥛", "Milchtüte", "1 l"], ["🍉", "Wassermelone", "ca. 3 kg"]]),
  mascot_tip: "Merke dir: Kilo und Liter haben beide 1.000 kleine Teile!",
  example: wzSteps(["Eine Packung Mehl wiegt 1 kg.", "1 kg = 1.000 g.", "Zwei Packungen wiegen 2 kg = 2.000 g."]),
  extra_info: "Auch ¼ l = 250 ml und ¼ kg = 250 g.",
  mini_check_question: "Wie viele Milliliter sind 1 Liter?", correct_answer: "1.000 ml", short_explanation: "1 l = 1.000 ml. Eine halbe Literflasche hat 500 ml." });

/* ---- Klasse 4 ---- */
C({ subject: "Mathe", grade: 4, category: "Zahlen & Operationen", title: "Zahlenraum bis 1.000.000 – Stellenwerttafel & Runden",
  short_rule: "Große Zahlen liest du leichter, wenn du sie in der Stellenwerttafel ordnest. Nach drei Stellen darfst du einen kleinen Abstand lassen: 1.000.000.",
  visual_html: wzPV(["M", "HT", "ZT", "T", "H", "Z", "E"], [["", "3", "4", "5", "6", "7", "8"]]) + '<p class="wz-cap">345.678 = dreihundertfünfundvierzigtausendsechshundertachtundsiebzig</p>' + wzChips([["0–4: abrunden ↓", "c2"], ["5–9: aufrunden ↑", "c5"]]),
  mascot_tip: "Merke dir: Tausender, Zehntausender, Hunderttausender – dann kommt die Million!",
  example: wzSteps(["Runde 345.678 auf Tausender.", "Rechts von den Tausendern steht die 6 (Hunderter).", "6 ist 5 oder mehr: aufrunden. 345.678 ≈ 346.000."]),
  extra_info: "1.000.000 = 1 Million = 1.000 Tausender.",
  mini_check_question: "Runde 345.678 auf Tausender.", correct_answer: "346.000", short_explanation: "Die Hunderterziffer ist 6, also rundest du auf. Aus 345 Tausendern werden 346 Tausender." });

C({ subject: "Mathe", grade: 4, category: "Schriftliches Rechnen", title: "Abziehverfahren mit Entbündeln – mit Nullen",
  short_rule: "Auch bei großen Zahlen rechnest du mit dem Abziehverfahren mit Entbündeln. Steht neben der kleinen Ziffer eine 0, entbündelst du weiter links und gibst die 10 Schritt für Schritt weiter.",
  visual_html: wzCalc([
    { op: "", cells: ["T", "H", "Z", "E"], cls: ["hd", "hd", "hd", "hd"] },
    { op: "", cells: ["5", "0", "0", "0"] },
    { op: "", cells: ["<span class=\"nw n-org\">4</span>", "<span class=\"nw n-pur\">9</span>", "<span class=\"nw n-pur\">9</span>", "<span class=\"nw n-blu\">10</span>"], cls: ["top", "top", "top", "top"] },
    { op: "−", cells: ["1", "2", "3", "6"] },
    { op: "", cells: ["3", "7", "6", "4"], cls: ["res", "res", "res", "res"] }]) + wzSteps(["<b>Schritt 1:</b> Einer: 0 ist kleiner als 6. Die Nachbarziffer ist auch 0 – gehe weiter nach links bis zur 5.", "<b>Schritt 2:</b> <s>5</s> T wird <b class=\"wz-ent\">4</b>. Die 0 H wird zu 10, davon geht 1 weiter: <b class=\"wz-mid\">9</b>. Die 0 Z wird zu 10 und gibt davon 1 weiter: <b class=\"wz-mid\">9</b>. Von diesen 10 geht 1 zu den Einern: <b class=\"wz-neu\">10</b>.", "<b>Schritt 3:</b> 10 − 6 = 4 · 9 − 3 = 6 · 9 − 2 = 7 · 4 − 1 = 3."]) + '<p class="wz-cap"><span class="wz-ent">■ entbündelt</span> · <span class="wz-mid">■ weitergegeben</span> · <span class="wz-neu">■ bekommt 10 dazu</span></p>',
  mascot_tip: "Merke dir: Nullen geben nichts ab – frag den nächsten Nachbarn links, der etwas hat!",
  example: wzSteps(["Rechne 5.000 − 1.236.", "Entbündle über die Nullen hinweg.", "Ergebnis: 5.000 − 1.236 = 3.764."]),
  extra_info: "Probe: 3.764 + 1.236 = 5.000. ✔",
  mini_check_question: "Bei 5.000 − 1.236: Welche Ziffer wird zuerst entbündelt?", correct_answer: "Die 5 (Tausender)", short_explanation: "Die Zehner und Hunderter sind 0 und können nichts abgeben. Deshalb entbündelst du die 5, sie wird zu 4." });

C({ subject: "Mathe", grade: 4, category: "Schriftliches Rechnen", title: "Schriftliche Multiplikation mit 2-stelligem Faktor",
  short_rule: "Bei einem 2-stelligen Faktor rechnest du zweimal: einmal mit den Zehnern und einmal mit den Einern. Die Zehner-Zeile bekommt am Ende eine 0, weil du mit Zehnern malnimmst. Am Schluss addierst du beide Zeilen.",
  visual_html: wzCalc([
    { op: "", cells: ["", "2", "3", "4", "·", "<span class=\"wz-f2\">2</span>", "<span class=\"wz-f1\">3</span>"] },
    { op: "", cells: ["4", "6", "8", "0", "", "", ""], cls: ["f2", "f2", "f2", "f2", "", "", ""] },
    { op: "+", cells: ["", "7", "0", "2", "", "", ""], cls: ["", "f1", "f1", "f1", "", "", ""] },
    { op: "", cells: ["", "1", "", "", "", "", ""], cls: ["", "ue", "", "", "", "", ""] },
    { op: "", cells: ["5", "3", "8", "2", "", "", ""], cls: ["res", "res", "res", "res", "", "", ""] }]) + wzSteps(["<b>Schritt 1 – <span class=\"wz-f2\">Zehner</span>:</b> 234 · <span class=\"wz-f2\">2</span>0 = 4.680 (mit 0 am Ende).", "<b>Schritt 2 – <span class=\"wz-f1\">Einer</span>:</b> 234 · <span class=\"wz-f1\">3</span> = 702.", "<b>Schritt 3 – addieren:</b> 4.680 + 702 = 5.382."]) + '<p class="wz-cap"><span class="wz-f2">■ Zehner</span> · <span class="wz-f1">■ Einer</span></p>',
  mascot_tip: "Merke dir: Zehner-Zeile mit Null, Einer-Zeile ohne – dann beide zusammenzählen!",
  example: wzSteps(["Rechne 234 · 23.", "Teile 23 in 20 und 3.", "Ergebnis: 234 · 23 = 5.382."]),
  extra_info: "Überschlag: 230 · 20 = 4.600. Das Ergebnis 5.382 ist etwas größer – das passt.",
  mini_check_question: "Warum steht in der Zeile 4.680 eine 0 am Ende?", correct_answer: "Weil du mit 20 (2 Zehnern) malnimmst.", short_explanation: "234 · 2 = 468. Weil es 2 Zehner sind, ist das Ergebnis zehnmal so groß: 4.680." });

C({ subject: "Mathe", grade: 4, category: "Schriftliches Rechnen", title: "Schriftliche Division bis 10 mit Rest & Probe",
  short_rule: "Beim Teilen durch Zahlen bis 10 bleibt manchmal ein Rest. Der Rest muss immer kleiner sein als der Teiler. Mit der Probe prüfst du dein Ergebnis.",
  visual_html: '<div class="wz-div"><div>9 5 : 4 = 2 3 Rest 3</div><div>− 8 ↓</div><div>&nbsp; 1 5</div><div>&nbsp;− 1 2</div><div>&nbsp;&nbsp;&nbsp;&nbsp; 3</div></div>' + wzSteps(["<b>Schritt 1 – teilen:</b> 9 : 4 = 2.", "<b>Schritt 2 – malnehmen:</b> 2 · 4 = 8.", "<b>Schritt 3 – abziehen:</b> 9 − 8 = 1.", "<b>Schritt 4 – herunterholen:</b> 15. Dann 15 : 4 = 3, 3 · 4 = 12, 15 − 12 = 3."]) + '<p class="wz-cap">Probe: 23 · 4 + 3 = 92 + 3 = 95 ✔</p>',
  mascot_tip: "Merke dir: Der Rest ist immer kleiner als der Teiler!",
  example: wzSteps(["Rechne 95 : 4.", "Ergebnis: 23 Rest 3.", "Probe: 23 · 4 + 3 = 95."]),
  extra_info: "Schreibweise: 95 : 4 = 23 Rest 3.",
  mini_check_question: "Wie viel ist 95 : 4?", correct_answer: "23 Rest 3", short_explanation: "4 passt 23-mal in 95, denn 23 · 4 = 92. Es bleiben 3 übrig." });

C({ subject: "Mathe", grade: 4, category: "Raum & Form", title: "Umfang, Flächeninhalt & Kreis",
  short_rule: "Der Umfang ist die Länge um eine Fläche herum. Der Flächeninhalt sagt, wie groß die Fläche ist. Beim Kreis ist der Radius der Abstand vom Mittelpunkt zum Rand, der Durchmesser geht durch den Mittelpunkt.",
  visual_html: '<div class="wz-shapes"><div><svg viewBox="0 0 80 60"><rect x="8" y="10" width="64" height="40" fill="#dbeafe" stroke="#1d4ed8" stroke-width="4"/></svg><b>Rechteck</b><small>U = 2 · (a + b)<br>A = a · b</small></div><div><svg viewBox="0 0 80 60"><circle cx="40" cy="30" r="25" fill="#fce7f3" stroke="#db2777" stroke-width="3"/><line x1="40" y1="30" x2="65" y2="30" stroke="#1d4ed8" stroke-width="3"/><line x1="15" y1="30" x2="65" y2="30" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="3 2"/><circle cx="40" cy="30" r="2.5" fill="#0f172a"/></svg><b>Kreis</b><small><span class="wz-k-blue">Radius r</span> · <span style="color:#16a34a">Durchmesser d = 2 · r</span></small></div></div>',
  mascot_tip: "Merke dir: Umfang läufst du außen herum, Flächeninhalt legst du innen aus!",
  example: wzSteps(["Ein Rechteck ist 5 cm lang und 3 cm breit.", "Umfang: 2 · (5 cm + 3 cm) = 16 cm.", "Flächeninhalt: 5 cm · 3 cm = 15 cm²."]),
  extra_info: "Umfang in cm oder m, Flächeninhalt in cm² oder m². Beim Quadrat gilt: U = 4 · a und A = a · a.",
  mini_check_question: "Wie groß ist der Durchmesser eines Kreises mit Radius 4 cm?", correct_answer: "8 cm", short_explanation: "Der Durchmesser ist doppelt so lang wie der Radius: 2 · 4 cm = 8 cm." });

C({ subject: "Mathe", grade: 4, category: "Größen & Messen", title: "Kommazahlen, Brüche im Alltag & Maßstab",
  short_rule: "Brüche zeigen Teile von einem Ganzen: ½ ist die Hälfte, ¼ ein Viertel, ¾ drei Viertel. Kommazahlen schreiben dasselbe anders: 0,5 = ½. Der Maßstab sagt, wie viel kleiner etwas auf einer Karte ist.",
  visual_html: '<div class="wz-fracs"><div><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#fde68a"/><path d="M30 30 L30 4 A26 26 0 0 1 30 56 Z" fill="#f59e0b"/></svg><b>½</b><small>0,5</small></div><div><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#fde68a"/><path d="M30 30 L30 4 A26 26 0 0 1 56 30 Z" fill="#f59e0b"/></svg><b>¼</b><small>0,25</small></div><div><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#f59e0b"/><path d="M30 30 L30 4 A26 26 0 0 0 4 30 Z" fill="#fde68a"/></svg><b>¾</b><small>0,75</small></div></div>' + wzChips([["Maßstab 1 : 100 → 1 cm auf der Karte = 100 cm in echt", "c2"]]),
  mascot_tip: "Merke dir: ½ = 0,5 · ¼ = 0,25 · ¾ = 0,75.",
  example: wzSteps(["Eine Pizza wird in 4 gleiche Stücke geteilt.", "Du isst 1 Stück: ¼ der Pizza.", "Es bleiben 3 Stücke: ¾ der Pizza."]),
  extra_info: "Geld ist auch eine Kommazahl: 2,50 € = 2 € und 50 ct.",
  mini_check_question: "Welche Kommazahl gehört zu ½?", correct_answer: "0,5", short_explanation: "Die Hälfte von 1 ist 0,5. Deshalb ist ½ = 0,5." });

/* ===================== DEUTSCH ===================== */
/* ---- Klasse 1 ---- */
C({ subject: "Deutsch", grade: 1, category: "Laute & Buchstaben", title: "Anlauttabelle & Laute hören",
  short_rule: "Der Anlaut ist der erste Laut eines Wortes. In der Anlauttabelle findest du zu jedem Laut ein Bild. So findest du den passenden Buchstaben.",
  visual_html: wzPics([["🍎", "A", "Apfel"], ["🍌", "B", "Banane"], ["🍦", "E", "Eis"], ["🐟", "F", "Fisch"], ["🏠", "H", "Haus"], ["🐭", "M", "Maus"]]),
  mascot_tip: "Merke dir: Sprich das Wort langsam und höre genau auf den ersten Laut!",
  example: wzSteps(["Sprich „Banane“ langsam: Bbb-anane.", "Der erste Laut ist B.", "Suche in der Anlauttabelle das Bild Banane: Dort steht B."]),
  extra_info: "Selbstlaute (Vokale) sind A, E, I, O, U und Ä, Ö, Ü. Du kannst sie lange singen.",
  mini_check_question: "Mit welchem Laut beginnt das Wort „Maus“?", correct_answer: "Mit M", short_explanation: "Wenn du „Mmm-aus“ sprichst, hörst du am Anfang das M." });

C({ subject: "Deutsch", grade: 1, category: "Laute & Buchstaben", title: "Silben schwingen – Silbenbögen",
  short_rule: "Wörter bestehen aus Silben. Du kannst die Silben klatschen, hüpfen oder schwingen. Unter jede Silbe malst du einen Silbenbogen.",
  visual_html: '<div class="wz-silben"><span>Ba<i>‿</i></span><span>na<i>‿</i></span><span>ne<i>‿</i></span></div><div class="wz-silben"><span>Schmet<i>‿</i></span><span>ter<i>‿</i></span><span>ling<i>‿</i></span></div>',
  mascot_tip: "Merke dir: In jeder Silbe wohnt ein Selbstlaut (a, e, i, o, u)!",
  example: wzSteps(["Sprich „Banane“ und schwinge mit dem Arm.", "Du schwingst 3-mal: Ba – na – ne.", "Das Wort hat 3 Silben."]),
  extra_info: "Silben helfen dir, lange Wörter richtig zu schreiben und am Zeilenende zu trennen.",
  mini_check_question: "Wie viele Silben hat das Wort „Schmetterling“?", correct_answer: "3 Silben", short_explanation: "Schmet-ter-ling: Du klatschst 3-mal, also hat das Wort 3 Silben." });

C({ subject: "Deutsch", grade: 1, category: "Sätze & Satzzeichen", title: "Wort & Satz – Satzzeichen (. ? !)",
  short_rule: "Ein Wort ist ein einzelnes Wort. Ein Satz besteht aus mehreren Wörtern und ergibt einen Sinn. Am Satzanfang schreibst du groß, am Satzende steht ein Satzzeichen.",
  visual_html: wzChips([["Aussagesatz → Punkt <b>.</b>", "c2"], ["Fragesatz → Fragezeichen <b>?</b>", "c3"], ["Ausrufesatz / Aufforderung → Ausrufezeichen <b>!</b>", "c5"]]) + '<p class="wz-sent"><b>I</b>ch lese ein Buch<b class="wz-k-blue">.</b></p><p class="wz-sent"><b>K</b>ommst du mit<b class="wz-k-red">?</b></p><p class="wz-sent"><b>P</b>ass auf<b>!</b></p>',
  mascot_tip: "Merke dir: Satzanfang groß – und am Ende ein Zeichen!",
  example: wzSteps(["„kommst du mit“", "Am Anfang groß: „Kommst du mit“", "Es ist eine Frage: „Kommst du mit?“"]),
  extra_info: "Wort: Hund. Satz: Der Hund bellt.",
  mini_check_question: "Welches Satzzeichen steht am Ende von „Wie heißt du“?", correct_answer: "Ein Fragezeichen (?)", short_explanation: "„Wie heißt du?“ ist eine Frage. Deshalb steht am Ende ein Fragezeichen." });

C({ subject: "Deutsch", grade: 1, category: "Nomen & Artikel", title: "Nomen großschreiben – mit Artikeln",
  short_rule: "Nomen (Namenwörter) sind Wörter für Menschen, Tiere, Pflanzen und Dinge. Nomen schreibst du immer groß. Vor einem Nomen steht oft ein Artikel: der, die oder das.",
  visual_html: wzNouns([["der", "Hund", "Hunde"], ["die", "Katze", "Katzen"], ["das", "Haus", "Häuser"], ["der", "Apfel", "Äpfel"], ["die", "Blume", "Blumen"], ["das", "Kind", "Kinder"]]) + '<p class="wz-cap"><span class="wz-art wz-der">der</span> blau · <span class="wz-art wz-die">die</span> rot · <span class="wz-art wz-das">das</span> grün · <span class="wz-art wz-plart">Plural</span> gelb</p>',
  mascot_tip: "Merke dir: Lerne jedes Nomen zusammen mit seinem Artikel!",
  example: wzSteps(["„hund“ ist ein Tier.", "Tiere sind Nomen, also groß: Hund.", "Mit Artikel: der Hund."]),
  extra_info: "Tippe auf „Plural zeigen“, um die Mehrzahl zu sehen.",
  mini_check_question: "Wie schreibst du „katze“ richtig?", correct_answer: "die Katze", short_explanation: "Katze ist ein Nomen. Nomen schreibt man groß und lernt sie mit Artikel: die Katze." });

C({ subject: "Deutsch", grade: 1, category: "Schreiben", title: "Von der Druckschrift zur Schreibschrift (VA / SAS)",
  short_rule: "Zuerst lernst du die Druckschrift: Jeder Buchstabe steht einzeln. Danach lernst du eine Schreibschrift, bei der die Buchstaben verbunden werden: die VA (Vereinfachte Ausgangsschrift) oder die SAS (Schulausgangsschrift).",
  visual_html: '<div class="wz-schrift"><div><small>1. Druckschrift</small><span class="wz-druck">Mama</span></div><div class="wz-arrow">➜</div><div><small>2. Schreibschrift</small><span class="wz-kursiv">Mama</span><em>VA oder SAS</em></div></div>',
  mascot_tip: "Merke dir: Erst Druckschrift, dann Schreibschrift – VA oder SAS!",
  example: wzSteps(["Schreibe „Mama“ in Druckschrift.", "Dann verbinde die Buchstaben in der Schreibschrift deiner Schule.", "Die Buchstaben bleiben gleich, nur die Verbindungen sind neu."]),
  extra_info: "Welche Schreibschrift du lernst (VA oder SAS), entscheidet deine Schule.",
  mini_check_question: "Welche Schrift lernst du zuerst: Druckschrift oder Schreibschrift?", correct_answer: "Die Druckschrift", short_explanation: "Zuerst lernst du die Druckschrift mit einzelnen Buchstaben. Danach kommt die Schreibschrift VA oder SAS." });

/* ---- Klasse 2 ---- */
C({ subject: "Deutsch", grade: 2, category: "Wortarten", title: "Wortarten – Nomen, Verben, Adjektive",
  short_rule: "Nomen (Namenwörter) benennen Menschen, Tiere und Dinge. Verben (Tunwörter) sagen, was jemand tut. Adjektive (Wiewörter) sagen, wie etwas ist.",
  visual_html: '<div class="wz-wortarten"><div class="wa-n"><b>Nomen</b><small>Namenwort</small>' + wzNoun("der", "Hund", "Hunde") + '</div><div class="wa-v"><b>Verb</b><small>Tunwort</small><span>laufen, bellen</span></div><div class="wa-a"><b>Adjektiv</b><small>Wiewort</small><span>schnell, braun</span></div></div><p class="wz-sent">Der <span class="wa-n-t">Hund</span> <span class="wa-v-t">läuft</span> <span class="wa-a-t">schnell</span>.</p>',
  mascot_tip: "Merke dir: Nomen groß, Verben tun etwas, Adjektive beschreiben!",
  example: wzSteps(["Satz: „Die Katze schläft ruhig.“", "Nomen: die Katze. Verb: schläft.", "Adjektiv: ruhig."]),
  extra_info: "Frage beim Adjektiv: Wie ist es?",
  mini_check_question: "Welche Wortart ist „bellen“?", correct_answer: "Ein Verb (Tunwort)", short_explanation: "„Bellen“ sagt, was der Hund tut. Deshalb ist es ein Verb." });

C({ subject: "Deutsch", grade: 2, category: "Nomen & Artikel", title: "Einzahl & Mehrzahl",
  short_rule: "Die Einzahl (Singular) meint eins, die Mehrzahl (Plural) meint mehrere. In der Mehrzahl heißt der Artikel immer „die“.",
  visual_html: wzNouns([["der", "Baum", "Bäume"], ["die", "Blume", "Blumen"], ["das", "Auto", "Autos"], ["der", "Ball", "Bälle"], ["das", "Buch", "Bücher"]]) + '<p class="wz-cap">Einzahl: <span class="wz-art wz-der">der</span> / <span class="wz-art wz-die">die</span> / <span class="wz-art wz-das">das</span> · Mehrzahl: immer <span class="wz-art wz-plart">die</span></p>',
  mascot_tip: "Merke dir: In der Mehrzahl sind alle Nomen „die“-Wörter!",
  example: wzSteps(["Einzahl: der Baum.", "Mehrere: die Bäume.", "Aus a wird ä, und hinten kommt ein e dazu."]),
  extra_info: "Tippe auf „Plural zeigen“. Manchmal ändert sich der Selbstlaut: Baum → Bäume.",
  mini_check_question: "Wie heißt die Mehrzahl von „das Buch“?", correct_answer: "die Bücher", short_explanation: "In der Mehrzahl heißt der Artikel immer „die“. Aus u wird ü: die Bücher." });

C({ subject: "Deutsch", grade: 2, category: "Sätze & Satzzeichen", title: "Satzarten – Aussage, Frage, Ausruf",
  short_rule: "Es gibt drei Satzarten: den Aussagesatz, den Fragesatz und den Ausrufesatz. Jede Satzart hat ihr eigenes Satzzeichen.",
  visual_html: '<div class="wz-satzarten"><div class="c2"><b>Aussagesatz</b><span>Wir spielen im Garten.</span><em>Punkt .</em></div><div class="c3"><b>Fragesatz</b><span>Spielst du mit?</span><em>Fragezeichen ?</em></div><div class="c5"><b>Ausrufesatz</b><span>Komm schnell her!</span><em>Ausrufezeichen !</em></div></div>',
  mascot_tip: "Merke dir: Erzählen → Punkt. Fragen → Fragezeichen. Rufen → Ausrufezeichen!",
  example: wzSteps(["„Wo ist mein Ball“", "Das ist eine Frage.", "Also: „Wo ist mein Ball?“"]),
  extra_info: "Beim Fragesatz geht die Stimme am Ende oft nach oben.",
  mini_check_question: "Welches Satzzeichen passt zu „Pass auf“?", correct_answer: "Ein Ausrufezeichen (!)", short_explanation: "„Pass auf!“ ist ein Ausruf, eine Aufforderung. Deshalb steht dort ein Ausrufezeichen." });

C({ subject: "Deutsch", grade: 2, category: "Schreiben", title: "Schreibschrift-Tipps (VA / SAS)",
  short_rule: "In der Schreibschrift (VA oder SAS) verbindest du die Buchstaben. Schreibe flüssig, aber bleib auf der Linie und lass genug Platz zwischen den Wörtern.",
  visual_html: '<div class="wz-schrift"><div><small>Druckschrift</small><span class="wz-druck">Schule</span></div><div class="wz-arrow">➜</div><div><small>Schreibschrift VA / SAS</small><span class="wz-kursiv">Schule</span></div></div>' + wzChips([["auf der Linie bleiben", "c2"], ["gleichmäßig schreiben", "c3"], ["Wortabstände lassen", "c4"], ["locker in der Hand halten", "c5"]]),
  mascot_tip: "Merke dir: Schön verbunden ist besser als schnell gekritzelt!",
  example: wzSteps(["Schreibe das Wort „Schule“.", "Verbinde die Buchstaben ohne abzusetzen, wo es geht.", "Achte darauf, dass alle Buchstaben auf der Linie stehen."]),
  extra_info: "Deine Schule verwendet entweder die VA (Vereinfachte Ausgangsschrift) oder die SAS (Schulausgangsschrift).",
  mini_check_question: "Welche zwei Schreibschriften gibt es in Bayern nach der Druckschrift?", correct_answer: "Die VA und die SAS", short_explanation: "VA heißt Vereinfachte Ausgangsschrift, SAS heißt Schulausgangsschrift. Deine Schule wählt eine davon." });

C({ subject: "Deutsch", grade: 2, category: "Nachschlagen", title: "ABC & der Wörterbuch-Trick",
  short_rule: "Im Wörterbuch stehen die Wörter nach dem ABC. Sind die ersten Buchstaben gleich, schaust du auf den zweiten, dann auf den dritten.",
  visual_html: '<div class="wz-abc">' + "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ".split("").map(function (c) { return "<span>" + c + "</span>"; }).join("") + '</div>' + wzChips([["Affe", "c1"], ["Ameise", "c2"], ["Ampel", "c3"], ["Apfel", "c4"]]),
  mascot_tip: "Merke dir: Gleicher Anfang? Dann entscheidet der nächste Buchstabe!",
  example: wzSteps(["Ordne: Apfel, Affe, Ampel.", "Alle beginnen mit A. Schau auf den 2. Buchstaben: p, f, m.", "2. Buchstabe: f (Affe, Apfel) vor m (Ampel). Affe und Apfel: 3. Buchstabe f vor p. Also: Affe, Ampel, Apfel."]),
  extra_info: "Das ABC-Lied hilft dir, die Reihenfolge zu merken.",
  mini_check_question: "Welches Wort steht im Wörterbuch zuerst: „Ball“ oder „Baum“?", correct_answer: "Ball", short_explanation: "Beide beginnen mit Ba. Der dritte Buchstabe l kommt vor u. Also steht Ball zuerst." });

/* ---- Klasse 3 ---- */
C({ subject: "Deutsch", grade: 3, category: "Rechtschreibung · Grundwortschatz", title: "Mitsprechwort",
  short_rule: "Ein Mitsprechwort schreibst du so, wie du es deutlich hörst. Sprich es langsam Silbe für Silbe und schreibe jeden Laut, den du hörst.",
  visual_html: '<div class="wz-strat"><span class="s-mit">Mitsprechwort</span><span>hören ✔</span></div><div class="wz-silben"><span>Gar<i>‿</i></span><span>ten<i>‿</i></span></div>' + wzNouns([["der", "Garten", "Gärten"], ["die", "Sonne", "Sonnen"], ["der", "Winter", "Winter"]]),
  mascot_tip: "Merke dir: Sprich deutlich – dann hörst du, wie man es schreibt!",
  example: wzSteps(["Sprich „Garten“ langsam: Gar – ten.", "Du hörst G-a-r-t-e-n.", "Schreibe: der Garten."]),
  extra_info: "Strategie-Check: Kann ich das Wort so schreiben, wie ich es spreche? Dann ist es ein Mitsprechwort.",
  mini_check_question: "Ist „Sonne“ ein Mitsprechwort?", correct_answer: "Ja", short_explanation: "Son-ne: Du hörst alle Laute deutlich. Deshalb ist „Sonne“ ein Mitsprechwort." });

C({ subject: "Deutsch", grade: 3, category: "Rechtschreibung · Grundwortschatz", title: "Nachdenkwort – verlängern",
  short_rule: "Am Wortende klingen b, d und g oft wie p, t und k. Verlängere das Wort, dann hörst du den richtigen Buchstaben.",
  visual_html: '<div class="wz-strat"><span class="s-nach">Nachdenkwort</span><span>verlängern ➜</span></div><div class="wz-ableit"><span>' + wzNoun("der", "Hund", "") + '</span><b>→</b><span><span class="wz-art wz-plart">die</span> <b>Hun<mark>d</mark>e</b></span></div><div class="wz-ableit"><span>er ren<mark>n</mark>t</span><b>→</b><span>ren<mark>n</mark>en</span></div><div class="wz-ableit"><span>gel<mark>b</mark></span><b>→</b><span>gel<mark>b</mark>e</span></div>',
  mascot_tip: "Merke dir: Verlängern hilft – Hund → Hunde, dann hörst du das d!",
  example: wzSteps(["Du hörst „Hunt“.", "Verlängere: die Hunde.", "Du hörst das d: der Hund."]),
  extra_info: "Auch bei doppelten Mitlauten hilft Verlängern: rennt → rennen.",
  mini_check_question: "Wie schreibt man „Kint“ richtig? Verlängere das Wort.", correct_answer: "das Kind", short_explanation: "Verlängere: die Kinder. Dort hörst du das d. Also schreibt man „das Kind“." });

C({ subject: "Deutsch", grade: 3, category: "Rechtschreibung · Grundwortschatz", title: "Nachdenkwort – ableiten",
  short_rule: "Bei ä und äu suchst du ein verwandtes Wort mit a oder au. So findest du heraus, ob du ä oder e, äu oder eu schreibst.",
  visual_html: '<div class="wz-strat"><span class="s-nach">Nachdenkwort</span><span>ableiten ↩</span></div><div class="wz-ableit"><span>' + wzNoun("der", "Bäcker", "") + '</span><b>←</b><span>b<mark>a</mark>cken</span></div><div class="wz-ableit"><span>' + wzNoun("die", "Bäume", "") + '</span><b>←</b><span>' + wzNoun("der", "B<mark>au</mark>m", "") + '</span></div><div class="wz-ableit"><span>tr<mark>äu</mark>men</span><b>←</b><span>' + wzNoun("der", "Tr<mark>au</mark>m", "") + '</span></div>',
  mascot_tip: "Merke dir: Such ein verwandtes Wort – Bäcker ← backen!",
  example: wzSteps(["Du hörst „Becker“.", "Suche ein verwandtes Wort: backen.", "Dort hörst du a, also schreibst du ä: der Bäcker."]),
  extra_info: "ä kommt von a, äu kommt von au. Wenn es kein verwandtes Wort gibt, ist es oft ein Merkwort.",
  mini_check_question: "Warum schreibt man „Bäume“ mit äu?", correct_answer: "Weil es von „Baum“ kommt.", short_explanation: "„Baum“ schreibt man mit au. Deshalb schreibt man die Mehrzahl „Bäume“ mit äu." });

C({ subject: "Deutsch", grade: 3, category: "Rechtschreibung · Grundwortschatz", title: "Merkwort – Merktricks",
  short_rule: "Ein Merkwort kannst du nicht durch Mitsprechen oder Nachdenken herausfinden. Du musst es dir merken – mit einem Trick, einem Bild oder durch Üben.",
  visual_html: '<div class="wz-strat"><span class="s-merk">Merkwort</span><span>merken 💡</span></div>' + wzChips([["<b>V</b>ater – das V sieht aus wie ein V!", "c1"], ["v<b>ie</b>l – das lange i schreibt man ie", "c2"], ["fa<b>h</b>ren – das h dehnt das a", "c3"], ["Mu<b>tt</b>er – nach kurzem u kommt tt", "c4"]]) + wzNouns([["der", "Vater", "Väter"], ["die", "Mutter", "Mütter"]]),
  mascot_tip: "Merke dir: Merkwörter sind wie Schätze – du sammelst sie und übst sie immer wieder!",
  example: wzSteps(["Das Wort „Vater“ beginnt mit V, klingt aber wie F.", "Merke dir: Vater hat ein V.", "Schreibe es dreimal schön ab: der Vater."]),
  extra_info: "Weitere Merkwörter: die Uhr, das Fahrrad, der Vogel, vier.",
  mini_check_question: "Mit welchem Buchstaben beginnt das Merkwort „Vater“?", correct_answer: "Mit V", short_explanation: "„Vater“ ist ein Merkwort und beginnt mit V, auch wenn es wie F klingt." });

C({ subject: "Deutsch", grade: 3, category: "Wortschatz", title: "Wortfamilien & Wortstamm",
  short_rule: "Wörter, die zusammengehören und denselben Wortstamm haben, bilden eine Wortfamilie. Der Wortstamm bleibt in allen Wörtern gleich.",
  visual_html: '<div class="wz-familie"><div class="wz-stamm">fahr</div><div class="wz-fam-list"><span>' + wzNoun("das", "Fahrrad", "Fahrräder") + '</span><span>fahren</span><span>' + wzNoun("der", "Fahrer", "Fahrer") + '</span><span>' + wzNoun("die", "Fahrt", "Fahrten") + '</span><span>abfahren</span></div></div>',
  mascot_tip: "Merke dir: Der Wortstamm ist das Herz der Wortfamilie!",
  example: wzSteps(["Wortstamm: fahr.", "Wörter der Familie: fahren, der Fahrer, die Fahrt, das Fahrrad.", "Alle haben „fahr“ gemeinsam."]),
  extra_info: "Wortfamilien helfen bei der Rechtschreibung: fährt ← fahren.",
  mini_check_question: "Welcher Wortstamm steckt in „spielen“, „das Spiel“ und „der Spieler“?", correct_answer: "spiel", short_explanation: "In allen drei Wörtern steckt „spiel“. Das ist der gemeinsame Wortstamm." });

C({ subject: "Deutsch", grade: 3, category: "Grammatik · Zeitformen", title: "Zeitformen – Präsens, Präteritum, Perfekt",
  short_rule: "Das Präsens ist die Gegenwart. Das Präteritum ist die Vergangenheit, die man schreibt. Das Perfekt ist die Vergangenheit, die man meistens spricht.",
  visual_html: '<div class="wz-zeit"><div class="z1"><b>Präsens</b><small>jetzt</small><span>ich spiele</span></div><div class="z2"><b>Präteritum</b><small>gestern · geschrieben</small><span>ich spielte</span></div><div class="z3"><b>Perfekt</b><small>gestern · gesprochen</small><span>ich habe gespielt</span></div></div>',
  mascot_tip: "Merke dir: Perfekt hat immer ein Hilfsverb (haben oder sein) und ein Partizip mit ge-!",
  example: wzSteps(["Präsens: Heute spiele ich Fußball.", "Präteritum: Gestern spielte ich Fußball.", "Perfekt: Gestern habe ich Fußball gespielt."]),
  extra_info: "Manche Verben bilden das Perfekt mit „sein“: ich bin gelaufen.",
  mini_check_question: "In welcher Zeitform steht „Ich habe gelacht“?", correct_answer: "Im Perfekt", short_explanation: "„habe“ ist das Hilfsverb und „gelacht“ ist das Partizip. Das ist das Perfekt." });

C({ subject: "Deutsch", grade: 3, category: "Grammatik", title: "Steigerung von Adjektiven",
  short_rule: "Adjektive kannst du steigern: Grundstufe, Komparativ und Superlativ. Oft wird dabei aus a, o, u ein ä, ö, ü.",
  visual_html: '<div class="wz-steig"><div><b>Grundstufe</b><span>klein</span><span>groß</span></div><div><b>Komparativ</b><span>kleiner</span><span>größer</span></div><div><b>Superlativ</b><span>am kleinsten</span><span>am größten</span></div></div>',
  mascot_tip: "Merke dir: schnell – schneller – am schnellsten!",
  example: wzSteps(["Grundstufe: Der Baum ist groß.", "Komparativ: Der Turm ist größer.", "Superlativ: Der Berg ist am größten."]),
  extra_info: "Unregelmäßig: gut – besser – am besten, viel – mehr – am meisten.",
  mini_check_question: "Wie heißt der Superlativ von „schnell“?", correct_answer: "am schnellsten", short_explanation: "schnell – schneller – am schnellsten. Der Superlativ ist die höchste Stufe." });

C({ subject: "Deutsch", grade: 3, level_tag: "Fortgeschritten / Ende Klasse 3", category: "Grammatik · Sätze", title: "Wörtliche Rede",
  short_rule: "Die wörtliche Rede gibt genau wieder, was jemand sagt. Sie steht zwischen Anführungszeichen: „…“.",
  visual_html: '<p class="wz-sent"><span class="wz-begleit">Mia sagt:</span> <span class="wz-anf">„</span><span class="wz-rede">Ich komme gleich!</span><span class="wz-anf">“</span></p>' + wzChips([["Anführungszeichen „ “", "c3"], ["Begleitsatz: Mia sagt", "c2"], ["Doppelpunkt vor der Rede", "c4"]]),
  mascot_tip: "Merke dir: Was jemand sagt, kommt in Anführungszeichen!",
  example: wzSteps(["Mia sagt etwas.", "Schreibe den Begleitsatz und einen Doppelpunkt: Mia sagt:", "Setze die Rede in Anführungszeichen: Mia sagt: „Ich komme gleich!“"]),
  extra_info: "Das Satzzeichen der Rede steht vor dem schließenden Anführungszeichen.",
  mini_check_question: "Welche Zeichen stehen um die wörtliche Rede?", correct_answer: "Anführungszeichen („ “)", short_explanation: "Die wörtliche Rede steht zwischen Anführungszeichen: „Ich komme gleich!“" });

/* ---- Klasse 4 ---- */
C({ subject: "Deutsch", grade: 4, category: "Grammatik · Zeitformen", title: "Alle 4 Zeitformen – Präsens, Präteritum, Perfekt, Futur",
  short_rule: "Es gibt vier wichtige Zeitformen: Präsens (jetzt), Präteritum (Vergangenheit, geschrieben), Perfekt (Vergangenheit, gesprochen) und Futur (Zukunft).",
  visual_html: '<div class="wz-zeit z4"><div class="z3"><b>Perfekt</b><small>Vergangenheit</small><span>ich habe gelernt</span></div><div class="z2"><b>Präteritum</b><small>Vergangenheit</small><span>ich lernte</span></div><div class="z1"><b>Präsens</b><small>Gegenwart</small><span>ich lerne</span></div><div class="z5"><b>Futur</b><small>Zukunft</small><span>ich werde lernen</span></div></div>',
  mascot_tip: "Merke dir: Futur bildet man mit „werden“ + Grundform!",
  example: wzSteps(["Präsens: Heute lerne ich.", "Präteritum: Gestern lernte ich. Perfekt: Gestern habe ich gelernt.", "Futur: Morgen werde ich lernen."]),
  extra_info: "Signalwörter: heute (Präsens), gestern (Präteritum/Perfekt), morgen (Futur).",
  mini_check_question: "In welcher Zeitform steht „Morgen werde ich schwimmen“?", correct_answer: "Im Futur", short_explanation: "„werde“ + „schwimmen“ zeigt die Zukunft. Das ist das Futur." });

C({ subject: "Deutsch", grade: 4, category: "Grammatik · Fälle", title: "Die 4 Fälle – mit Fragewörtern",
  short_rule: "Nomen stehen in einem Fall. Den Fall findest du mit dem Fragewort: Wer oder was? (Nominativ), Wessen? (Genitiv), Wem? (Dativ), Wen oder was? (Akkusativ).",
  visual_html: '<table class="wz-faelle"><tr><th>Fall</th><th>Frage</th><th>Beispiel</th></tr><tr class="f1"><td>Nominativ</td><td>Wer oder was?</td><td><span class="wz-art wz-der">der</span> Hund</td></tr><tr class="f2"><td>Genitiv</td><td>Wessen?</td><td>das Halsband <span class="wz-art wz-der">des</span> Hundes</td></tr><tr class="f3"><td>Dativ</td><td>Wem?</td><td><span class="wz-art wz-der">dem</span> Hund</td></tr><tr class="f4"><td>Akkusativ</td><td>Wen oder was?</td><td><span class="wz-art wz-der">den</span> Hund</td></tr></table>',
  mascot_tip: "Merke dir: Wer? Wessen? Wem? Wen? – so fragst du nach den vier Fällen!",
  example: wzSteps(["Satz: Ich gebe dem Hund einen Knochen.", "Frage: Wem gebe ich einen Knochen? → dem Hund.", "„dem Hund“ steht im Dativ."]),
  extra_info: "Der Genitiv zeigt oft, wem etwas gehört: das Halsband des Hundes.",
  mini_check_question: "Mit welchem Fragewort fragst du nach dem Dativ?", correct_answer: "Wem?", short_explanation: "Der Dativ antwortet auf die Frage „Wem?“. Zum Beispiel: Wem gebe ich den Ball? Dem Kind." });

C({ subject: "Deutsch", grade: 4, category: "Grammatik · Satzglieder", title: "Satzglieder – Umstellprobe & Ersatzprobe",
  short_rule: "Ein Satz besteht aus Satzgliedern: Subjekt, Prädikat, Dativobjekt und Akkusativobjekt. Mit der Umstellprobe und der Ersatzprobe findest du heraus, welche Wörter zusammen ein Satzglied sind.",
  visual_html: '<div class="wz-glieder"><span class="g1">Das Kind<small>Subjekt · Wer?</small></span><span class="g2">gibt<small>Prädikat</small></span><span class="g3">dem Hund<small>Dativobjekt · Wem?</small></span><span class="g4">den Ball<small>Akkusativobjekt · Wen/Was?</small></span></div>' + wzSteps(["<b>Umstellprobe:</b> Den Ball gibt das Kind dem Hund. Was zusammen wandert, ist ein Satzglied.", "<b>Ersatzprobe:</b> Es gibt ihm ihn. Ein Satzglied lässt sich durch ein Wort ersetzen."]),
  mascot_tip: "Merke dir: Das Prädikat (Verb) ist der Chef im Satz – es bleibt beim Umstellen an zweiter Stelle!",
  example: wzSteps(["Satz: Das Kind gibt dem Hund den Ball.", "Stelle um: Dem Hund gibt das Kind den Ball.", "„dem Hund“ wandert zusammen – es ist ein Satzglied."]),
  extra_info: "Subjekt: Wer oder was? Dativobjekt: Wem? Akkusativobjekt: Wen oder was?",
  mini_check_question: "Welches Satzglied ist „das Kind“ im Satz „Das Kind gibt dem Hund den Ball“?", correct_answer: "Das Subjekt", short_explanation: "Frage: Wer gibt dem Hund den Ball? Das Kind. Deshalb ist „das Kind“ das Subjekt." });

C({ subject: "Deutsch", grade: 4, category: "Grammatik", title: "Pronomen & Bindewörter",
  short_rule: "Pronomen (Fürwörter) stehen für ein Nomen: ich, du, er, sie, es, wir, ihr, sie. Bindewörter (Konjunktionen) verbinden Wörter oder Sätze: und, oder, aber, weil, denn.",
  visual_html: wzChips([["ich", "c1"], ["du", "c1"], ["er / sie / es", "c1"], ["wir", "c1"], ["ihr", "c1"], ["sie", "c1"]]) + '<p class="wz-sent"><span class="wz-art wz-der">Der</span> Hund bellt. → <mark>Er</mark> bellt.</p>' + wzChips([["und", "c3"], ["oder", "c3"], ["aber", "c3"], ["weil", "c3"], ["denn", "c3"]]),
  mascot_tip: "Merke dir: Pronomen ersetzen Nomen, Bindewörter verbinden!",
  example: wzSteps(["„Die Katze schläft.“", "Ersetze „die Katze“ durch ein Pronomen: „Sie schläft.“", "Verbinde: „Sie schläft, weil sie müde ist.“"]),
  extra_info: "Vor „weil“, „aber“ und „denn“ steht meistens ein Komma.",
  mini_check_question: "Welches Pronomen ersetzt „der Hund“?", correct_answer: "er", short_explanation: "„der Hund“ ist ein der-Wort. Das passende Pronomen ist „er“: Er bellt." });

C({ subject: "Deutsch", grade: 4, category: "Grammatik · Sätze", title: "Wörtliche Rede – Begleitsatz vorn oder hinten",
  short_rule: "Der Begleitsatz kann vor oder nach der wörtlichen Rede stehen. Steht er vorn, folgt ein Doppelpunkt. Steht er hinten, steht nach der Rede ein Komma.",
  visual_html: '<p class="wz-sent"><span class="wz-begleit">Tom ruft:</span> <span class="wz-anf">„</span><span class="wz-rede">Warte auf mich!</span><span class="wz-anf">“</span><small>Begleitsatz vorn → Doppelpunkt</small></p><p class="wz-sent"><span class="wz-anf">„</span><span class="wz-rede">Warte auf mich!</span><span class="wz-anf">“</span><span class="wz-begleit">, ruft Tom.</span><small>Begleitsatz hinten → Komma</small></p>',
  mascot_tip: "Merke dir: Begleitsatz vorn – Doppelpunkt. Begleitsatz hinten – Komma!",
  example: wzSteps(["Vorn: Tom ruft: „Warte auf mich!“", "Hinten: „Warte auf mich!“, ruft Tom.", "Der Begleitsatz hinten beginnt klein."]),
  extra_info: "Ist die Rede ein Aussagesatz, fällt der Punkt vor dem Komma weg: „Ich komme“, sagt Lea.",
  mini_check_question: "Welches Zeichen steht zwischen der Rede und dem Begleitsatz in: „Warte auf mich!“ ___ ruft Tom.", correct_answer: "Ein Komma", short_explanation: "Wenn der Begleitsatz hinten steht, steht nach der Rede ein Komma." });

C({ subject: "Deutsch", grade: 4, category: "Rechtschreibung · Grundwortschatz", title: "Grundwortschatz-Profi – der Strategie-Check",
  short_rule: "Bei jedem schwierigen Wort fragst du dich: Kann ich es mitsprechen? Kann ich es verlängern oder ableiten? Oder muss ich es mir merken?",
  visual_html: '<div class="wz-check"><div class="s-mit"><b>1. Mitsprechwort?</b><span>Höre ich alle Laute? → Garten</span></div><div class="s-nach"><b>2. Nachdenkwort?</b><span>verlängern: Wald → Wälder · ableiten: Bäcker ← backen</span></div><div class="s-merk"><b>3. Merkwort?</b><span>merken: Vater, viel, Uhr</span></div></div>',
  mascot_tip: "Merke dir: Erst hören, dann nachdenken, dann merken!",
  example: wzSteps(["Wort: „Wald“.", "Mitsprechen? Du hörst „Walt“. Verlängern: die Wälder – du hörst das d.", "Also ist „Wald“ ein Nachdenkwort: der Wald."]),
  extra_info: "Schreibe dir Merkwörter in ein kleines Merkheft und übe sie regelmäßig.",
  mini_check_question: "Welche Strategie hilft bei „Wald“?", correct_answer: "Nachdenkwort – verlängern (die Wälder)", short_explanation: "Am Ende hörst du ein t, aber in „Wälder“ hörst du das d. Deshalb verlängerst du das Wort." });

/* ===================== ENGLISCH ===================== */
var OPT12 = "Optional / Spielend entdecken (Bayern)";
/* ---- Klasse 1 ---- */
C({ subject: "Englisch", grade: 1, level_tag: OPT12, category: "Greetings & Feelings", title: "Hello! – Greetings & Feelings",
  short_rule: "Auf Englisch begrüßt man sich mit „Hello!“ oder „Hi!“. Mit „I'm happy“ oder „I'm sad“ sagst du, wie du dich fühlst.",
  visual_html: wzPics([["👋", "Hello!", "he-LOU"], ["😊", "I'm happy.", "hä-pi"], ["😢", "I'm sad.", "säd"], ["😴", "I'm tired.", "tai-ed"], ["🙋", "Goodbye!", "gud-BAI"]]) + '<p class="wz-cap">🤸 Wink mit der Hand bei „Hello!“ und zeig mit dem Gesicht, wie du dich fühlst.</p>',
  speak: "Hello! I'm happy. Goodbye!",
  mascot_tip: "Merke dir: Hello zum Hallo, Goodbye zum Tschüss!",
  example: wzSteps(["Wink und sag: „Hello!“", "Zeig auf dein Lächeln: „I'm happy.“", "Wink zum Abschied: „Goodbye!“"]),
  extra_info: "Englisch in Klasse 1/2 ist in Bayern optional – spielerisch entdecken reicht völlig.",
  mini_check_question: "Hör zu und tippe: Welches Gesicht passt zu „I'm sad“? 😊 oder 😢", correct_answer: "😢", short_explanation: "„Sad“ heißt traurig. Dazu passt das traurige Gesicht 😢." });

C({ subject: "Englisch", grade: 1, level_tag: OPT12, category: "Colours & Numbers", title: "Colours – Farben",
  short_rule: "Farben heißen auf Englisch colours. Du lernst sie am besten mit bunten Bildern und einem Lied.",
  visual_html: wzPics([["🔴", "red", "red"], ["🔵", "blue", "bluh"], ["🟢", "green", "griin"], ["🟡", "yellow", "je-lou"], ["⚫", "black", "bläk"], ["⚪", "white", "wait"]]),
  speak: "red, blue, green, yellow, black, white",
  mascot_tip: "Merke dir: Sing die Farben – so bleiben sie im Kopf!",
  example: wzSteps(["Zeig auf etwas Rotes.", "Sag: „red“.", "Mach weiter mit blue, green und yellow."]),
  extra_info: "🎵 Tipp: Sing die Farben zur Melodie von „Bruder Jakob“.",
  mini_check_question: "Welche Farbe ist „blue“? 🔵 oder 🟡", correct_answer: "🔵", short_explanation: "„Blue“ heißt blau. Also passt der blaue Kreis 🔵." });

C({ subject: "Englisch", grade: 1, level_tag: OPT12, category: "Colours & Numbers", title: "Numbers 1–10 – Zahlen",
  short_rule: "Zählen auf Englisch macht Spaß mit Fingern und einem Zähllied.",
  visual_html: wzPics([["1️⃣", "one", "wan"], ["2️⃣", "two", "tuh"], ["3️⃣", "three", "ßrii"], ["4️⃣", "four", "foa"], ["5️⃣", "five", "faiw"], ["6️⃣", "six", "ßiks"], ["7️⃣", "seven", "ße-wen"], ["8️⃣", "eight", "eit"], ["9️⃣", "nine", "nain"], ["🔟", "ten", "ten"]]),
  speak: "one, two, three, four, five, six, seven, eight, nine, ten",
  mascot_tip: "Merke dir: Zeig bei jeder Zahl die Finger – one, two, three!",
  example: wzSteps(["Zeig einen Finger: „one“.", "Zeig zwei Finger: „two“.", "Zähl weiter bis „ten“."]),
  extra_info: "🎵 Zähllied: „One, two, three, four, five, once I caught a fish alive …“",
  mini_check_question: "Wie viele Finger sind „three“? ✌️ oder 🤟 (3 Finger)", correct_answer: "3 Finger", short_explanation: "„Three“ heißt drei. Also zeigst du 3 Finger." });

C({ subject: "Englisch", grade: 1, level_tag: OPT12, category: "Animals & Pets", title: "Animals & Pets – Tiere",
  short_rule: "Tiere heißen animals, Haustiere heißen pets. Viele Tiere machen auf Englisch andere Geräusche als auf Deutsch.",
  visual_html: wzPics([["🐶", "dog", "dog · woof!"], ["🐱", "cat", "kät · miaow!"], ["🐰", "rabbit", "rä-bit"], ["🐦", "bird", "börd"], ["🐴", "horse", "hoas"], ["🐟", "fish", "fisch"]]),
  speak: "dog, cat, rabbit, bird, horse, fish",
  mascot_tip: "Merke dir: Mach das Tier nach und sag seinen englischen Namen!",
  example: wzSteps(["Mach „Wau!“ und sag „dog“.", "Mach „Miau!“ und sag „cat“.", "Hüpf wie ein Hase: „rabbit“."]),
  extra_info: "🤸 Spiel: Ein Kind macht ein Tier nach, die anderen raten den englischen Namen.",
  mini_check_question: "Welches Tier ist „cat“? 🐶 oder 🐱", correct_answer: "🐱", short_explanation: "„Cat“ heißt Katze. Also passt 🐱." });

C({ subject: "Englisch", grade: 1, level_tag: OPT12, category: "Family & Body", title: "My Family – meine Familie",
  short_rule: "Mit einfachen Wörtern kannst du deine Familie auf Englisch vorstellen.",
  visual_html: wzPics([["👩", "mum", "mam"], ["👨", "dad", "däd"], ["👧", "sister", "ßis-ter"], ["👦", "brother", "bra-dher"], ["👵", "grandma", "grän-ma"], ["👴", "grandpa", "grän-pa"]]),
  speak: "mum, dad, sister, brother, grandma, grandpa",
  mascot_tip: "Merke dir: Mum und Dad – Mama und Papa!",
  example: wzSteps(["Zeig auf ein Familienfoto.", "Sag: „This is my mum.“", "Sag: „This is my dad.“"]),
  extra_info: "„This is my …“ heißt „Das ist mein/meine …“.",
  mini_check_question: "Wer ist „grandma“? 👵 oder 👦", correct_answer: "👵", short_explanation: "„Grandma“ heißt Oma. Also passt 👵." });

C({ subject: "Englisch", grade: 1, level_tag: OPT12, category: "Family & Body", title: "My Body – mein Körper",
  short_rule: "Die Körperteile lernst du am besten mit Bewegungsliedern wie „Head, shoulders, knees and toes“.",
  visual_html: wzPics([["🙂", "head", "hed"], ["💪", "arm", "aam"], ["✋", "hand", "händ"], ["🦵", "leg", "leg"], ["🦶", "foot", "fut"], ["👀", "eyes", "ais"]]),
  speak: "head, shoulders, knees and toes",
  mascot_tip: "Merke dir: Fass das Körperteil an und sag das englische Wort!",
  example: wzSteps(["Fass an deinen Kopf: „head“.", "Fass an deine Schultern: „shoulders“.", "Sing und zeig weiter: knees and toes."]),
  extra_info: "🎵 Lied: „Head, shoulders, knees and toes“ – dabei zeigst du die Körperteile.",
  mini_check_question: "Was ist „hand“? ✋ oder 🦶", correct_answer: "✋", short_explanation: "„Hand“ heißt Hand. Also passt ✋." });

/* ---- Klasse 2 ---- */
C({ subject: "Englisch", grade: 2, level_tag: OPT12, category: "Food & Fruit", title: "Food & Fruit – Essen & Obst",
  short_rule: "Obst heißt fruit. Mit „I like …“ sagst du, was du gern magst.",
  visual_html: wzPics([["🍎", "apple", "ä-pel"], ["🍌", "banana", "be-naa-ne"], ["🍓", "strawberry", "stroo-be-ri"], ["🍞", "bread", "bred"], ["🧀", "cheese", "tschiis"], ["🥛", "milk", "milk"]]),
  speak: "I like apples. I like bananas.",
  mascot_tip: "Merke dir: I like … – Ich mag …!",
  example: wzSteps(["Zeig auf einen Apfel.", "Sag: „apple“.", "Sag: „I like apples.“"]),
  extra_info: "„Yummy!“ heißt „Lecker!“.",
  mini_check_question: "Was ist „banana“? 🍎 oder 🍌", correct_answer: "🍌", short_explanation: "„Banana“ heißt Banane. Also passt 🍌." });

C({ subject: "Englisch", grade: 2, level_tag: OPT12, category: "Weather & Seasons", title: "Weather – das Wetter",
  short_rule: "Über das Wetter sprichst du mit „It's …“. So kannst du jeden Morgen das Wetter beschreiben.",
  visual_html: wzPics([["☀️", "It's sunny.", "ßa-ni"], ["🌧️", "It's rainy.", "rei-ni"], ["☁️", "It's cloudy.", "klau-di"], ["❄️", "It's snowy.", "ßnou-i"], ["💨", "It's windy.", "win-di"]]),
  speak: "It's sunny. It's rainy. It's snowy.",
  mascot_tip: "Merke dir: Schau aus dem Fenster und sag: It's …!",
  example: wzSteps(["Schau aus dem Fenster.", "Die Sonne scheint.", "Sag: „It's sunny.“"]),
  extra_info: "🤸 Spiel: Ein Kind zeigt ein Wetterbild, die anderen sagen den englischen Satz.",
  mini_check_question: "Welches Bild passt zu „It's snowy“? ❄️ oder ☀️", correct_answer: "❄️", short_explanation: "„Snowy“ heißt verschneit. Also passt ❄️." });

C({ subject: "Englisch", grade: 2, level_tag: OPT12, category: "Weather & Seasons", title: "Seasons – die Jahreszeiten",
  short_rule: "Es gibt vier Jahreszeiten: spring, summer, autumn und winter.",
  visual_html: wzPics([["🌸", "spring", "ßpring"], ["🏖️", "summer", "ßa-mer"], ["🍂", "autumn", "oo-tem"], ["⛄", "winter", "win-ter"]]),
  speak: "spring, summer, autumn, winter",
  mascot_tip: "Merke dir: Spring, summer, autumn, winter – das Jahr geht rund!",
  example: wzSteps(["Im Frühling blühen Blumen: „spring“.", "Im Sommer ist es warm: „summer“.", "Im Herbst fallen Blätter: „autumn“. Im Winter schneit es: „winter“."]),
  extra_info: "In Großbritannien sagt man „autumn“, in Amerika oft „fall“.",
  mini_check_question: "Welche Jahreszeit ist „winter“? ⛄ oder 🌸", correct_answer: "⛄", short_explanation: "„Winter“ heißt Winter. Dazu passt der Schneemann ⛄." });

C({ subject: "Englisch", grade: 2, level_tag: OPT12, category: "Greetings & Feelings", title: "How are you? – Wie geht's?",
  short_rule: "Mit „How are you?“ fragst du, wie es jemandem geht. Du kannst antworten: „I'm fine, thank you.“",
  visual_html: wzPics([["🙂", "How are you?", "hau aa ju"], ["😀", "I'm fine, thank you.", "aim fain ßänk ju"], ["👍", "Great!", "greit"], ["🙏", "Thank you!", "ßänk ju"], ["😊", "You're welcome.", "ju aa wel-kem"]]),
  speak: "How are you? I'm fine, thank you.",
  mascot_tip: "Merke dir: How are you? – I'm fine, thank you!",
  example: wzSteps(["Frag: „How are you?“", "Antworte: „I'm fine, thank you.“", "Sag: „Thank you!“ – „You're welcome.“"]),
  extra_info: "🤸 Spielt zu zweit einen kleinen Dialog und winkt euch zu.",
  mini_check_question: "Was antwortest du auf „How are you?“ – „I'm fine, thank you.“ oder „Goodbye!“?", correct_answer: "I'm fine, thank you.", short_explanation: "Auf „How are you?“ antwortet man zum Beispiel „I'm fine, thank you.“ (Mir geht es gut, danke.)." });

C({ subject: "Englisch", grade: 2, level_tag: OPT12, category: "Animals & Pets", title: "Farm Animals – Tiere auf dem Bauernhof",
  short_rule: "Auf dem Bauernhof (farm) leben viele Tiere. Lerne ihre englischen Namen mit Geräuschen.",
  visual_html: wzPics([["🐄", "cow", "kau · moo!"], ["🐷", "pig", "pig · oink!"], ["🐑", "sheep", "schiip · baa!"], ["🐔", "chicken", "tschi-ken"], ["🦆", "duck", "dak · quack!"]]),
  speak: "cow, pig, sheep, chicken, duck",
  mascot_tip: "Merke dir: Old MacDonald had a farm – sing mit!",
  example: wzSteps(["Die Kuh macht „muh“: „cow“.", "Das Schwein macht „oink“: „pig“.", "Die Ente macht „quack“: „duck“."]),
  extra_info: "🎵 Lied: „Old MacDonald had a farm“.",
  mini_check_question: "Welches Tier ist „pig“? 🐷 oder 🐑", correct_answer: "🐷", short_explanation: "„Pig“ heißt Schwein. Also passt 🐷." });

C({ subject: "Englisch", grade: 2, level_tag: OPT12, category: "Classroom", title: "Classroom – in der Schule",
  short_rule: "Im Englischunterricht hörst du einfache Anweisungen. Wenn du sie kennst, kannst du gut mitmachen.",
  visual_html: wzPics([["👂", "Listen!", "li-ßen"], ["👀", "Look!", "luk"], ["📖", "Open your book.", "ou-pen joa buk"], ["🧍", "Stand up!", "ständ ap"], ["🪑", "Sit down!", "ßit daun"]]),
  speak: "Listen! Look! Stand up! Sit down!",
  mascot_tip: "Merke dir: Listen = hör zu, Look = schau!",
  example: wzSteps(["Die Lehrerin sagt: „Stand up!“", "Du stehst auf.", "Dann sagt sie: „Sit down!“ – du setzt dich."]),
  extra_info: "🤸 Spiel: „Simon says …“ – nur wenn „Simon says“ davor steht, machst du die Bewegung.",
  mini_check_question: "Was machst du bei „Stand up“? Aufstehen oder Hinsetzen?", correct_answer: "Aufstehen", short_explanation: "„Stand up!“ heißt „Steh auf!“. „Sit down!“ heißt „Setz dich!“." });

/* ---- Klasse 3 ---- */
C({ subject: "Englisch", grade: 3, category: "At School", title: "At School – in der Schule",
  short_rule: "Mit „I have got …“ sagst du, was du dabeihast. Die Schulsachen lernst du mit Bildern.",
  visual_html: wzCols(["pen – Stift", "book – Buch", "bag – Tasche", "pencil – Bleistift", "ruler – Lineal"], ["rubber – Radiergummi", "scissors – Schere", "glue – Kleber", "exercise book – Heft"]) + '<p class="wz-model">💬 <b>I have got</b> a pencil and a ruler.</p>',
  speak: "I have got a pencil and a ruler.",
  mascot_tip: "Merke dir: I have got … = Ich habe …!",
  example: wzSteps(["Schau in deine Schultasche.", "Du findest einen Stift.", "Sag: „I have got a pen.“"]),
  extra_info: "Schulen haben 1 oder 2 Englischstunden pro Woche. Die Basis-Wörter brauchst du immer, die Extra-Wörter sind für Schnelle.",
  mini_check_question: "Was heißt „book“? Buch oder Tasche?", correct_answer: "Buch", short_explanation: "„Book“ heißt Buch. Tasche heißt „bag“." });

C({ subject: "Englisch", grade: 3, category: "Hobbies & Free Time", title: "Hobbies & Free Time – Hobbys",
  short_rule: "Mit „I like …“ erzählst du, was du gern machst. Nach „like“ kommt oft die -ing-Form: I like swimming.",
  visual_html: wzCols(["football – Fußball", "swimming – Schwimmen", "reading – Lesen", "dancing – Tanzen"], ["riding a bike – Radfahren", "playing games – Spiele spielen", "drawing – Zeichnen"]) + '<p class="wz-model">💬 <b>I like</b> swimming.</p>',
  speak: "I like swimming. I like football.",
  mascot_tip: "Merke dir: I like … = Ich mag …!",
  example: wzSteps(["Du schwimmst gern.", "Swimming heißt Schwimmen.", "Sag: „I like swimming.“"]),
  extra_info: "Frage: „What do you like?“ – Was magst du?",
  mini_check_question: "Ergänze: I l_ke football. Fehlt i oder a?", correct_answer: "i → I like football.", short_explanation: "„Like“ schreibt man mit i. Der Satz heißt: I like football." });

C({ subject: "Englisch", grade: 3, category: "Food & Shopping", title: "Food & Shopping – Essen & Einkaufen",
  short_rule: "Im Laden fragst du höflich mit „Can I have …, please?“. So bekommst du, was du möchtest.",
  visual_html: wzCols(["apple – Apfel", "bread – Brot", "milk – Milch", "water – Wasser", "cheese – Käse"], ["juice – Saft", "sweets – Süßigkeiten", "cake – Kuchen", "ice cream – Eis"]) + '<p class="wz-model">💬 <b>Can I have</b> an apple, please?</p>',
  speak: "Can I have an apple, please?",
  mascot_tip: "Merke dir: Can I have …, please? = Kann ich bitte … haben?",
  example: wzSteps(["Du möchtest einen Apfel.", "Sag: „Can I have an apple, please?“", "Bedanke dich: „Thank you!“"]),
  extra_info: "Vor a, e, i, o, u heißt es „an“: an apple.",
  mini_check_question: "Was heißt „please“? bitte oder danke?", correct_answer: "bitte", short_explanation: "„Please“ heißt bitte. Danke heißt „thank you“." });

C({ subject: "Englisch", grade: 3, category: "My Day & Time", title: "My Day – mein Tag",
  short_rule: "Mit einfachen Sätzen erzählst du, was du an einem Tag machst.",
  visual_html: wzCols(["get up – aufstehen", "breakfast – Frühstück", "go to school – zur Schule gehen", "lunch – Mittagessen", "go to bed – ins Bett gehen"], ["brush my teeth – Zähne putzen", "homework – Hausaufgaben", "dinner – Abendessen"]) + '<p class="wz-model">💬 I <b>get up</b> at seven o\'clock.</p>',
  speak: "I get up at seven o'clock. I go to school.",
  mascot_tip: "Merke dir: get up = aufstehen, go to bed = ins Bett gehen!",
  example: wzSteps(["Am Morgen stehst du auf.", "Get up heißt aufstehen.", "Sag: „I get up at seven o'clock.“"]),
  extra_info: "„o'clock“ heißt „Uhr“ bei vollen Stunden.",
  mini_check_question: "Was heißt „go to bed“? ins Bett gehen oder aufstehen?", correct_answer: "ins Bett gehen", short_explanation: "„Go to bed“ heißt ins Bett gehen. Aufstehen heißt „get up“." });

C({ subject: "Englisch", grade: 3, category: "At Home & Town", title: "At Home – zu Hause",
  short_rule: "Mit „There is …“ (es gibt eins) und „There are …“ (es gibt mehrere) beschreibst du dein Zuhause.",
  visual_html: wzCols(["house – Haus", "kitchen – Küche", "bedroom – Schlafzimmer", "bathroom – Badezimmer", "garden – Garten"], ["living room – Wohnzimmer", "stairs – Treppe", "window – Fenster", "door – Tür"]) + '<p class="wz-model">💬 <b>There is</b> a kitchen. <b>There are</b> two bedrooms.</p>',
  speak: "There is a kitchen. There are two bedrooms.",
  mascot_tip: "Merke dir: There is = eins, There are = mehrere!",
  example: wzSteps(["In deinem Haus gibt es eine Küche.", "Sag: „There is a kitchen.“", "Es gibt zwei Schlafzimmer: „There are two bedrooms.“"]),
  extra_info: "„room“ heißt Zimmer: bed + room = bedroom.",
  mini_check_question: "There ___ two bedrooms. is oder are?", correct_answer: "are", short_explanation: "Bei mehreren Dingen sagst du „There are“. Also: There are two bedrooms." });

C({ subject: "Englisch", grade: 3, category: "Nature & Holidays", title: "Animals & Nature – Tiere & Natur",
  short_rule: "In der Natur (nature) entdeckst du Tiere und Pflanzen. Mit „I can see …“ sagst du, was du siehst.",
  visual_html: wzCols(["tree – Baum", "flower – Blume", "bird – Vogel", "dog – Hund", "cat – Katze"], ["squirrel – Eichhörnchen", "hedgehog – Igel", "butterfly – Schmetterling", "river – Fluss"]) + '<p class="wz-model">💬 <b>I can see</b> a butterfly.</p>',
  speak: "I can see a butterfly and a bird.",
  mascot_tip: "Merke dir: I can see … = Ich sehe …!",
  example: wzSteps(["Du siehst einen Schmetterling.", "Butterfly heißt Schmetterling.", "Sag: „I can see a butterfly.“"]),
  extra_info: "„Butterfly“ setzt sich zusammen aus butter und fly.",
  mini_check_question: "Was ist ein „hedgehog“? Igel oder Eichhörnchen?", correct_answer: "Igel", short_explanation: "„Hedgehog“ heißt Igel. Eichhörnchen heißt „squirrel“." });

/* ---- Klasse 4 ---- */
C({ subject: "Englisch", grade: 4, category: "My Day & Time", title: "What time is it? – Wie spät ist es?",
  short_rule: "Mit „What time is it?“ fragst du nach der Uhrzeit. Du antwortest mit „It's … o'clock.“",
  visual_html: wzCols(["o'clock – volle Stunde", "half past – halb", "quarter past – Viertel nach", "quarter to – Viertel vor"], ["a.m. – vormittags", "p.m. – nachmittags", "noon – Mittag"]) + '<div class="wz-clocks"><div><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#fff" stroke="#0f766e" stroke-width="4"/><line x1="40" y1="40" x2="40" y2="12" stroke="#ef4444" stroke-width="3"/><line x1="40" y1="40" x2="52" y2="19" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/></svg><b>It\'s two o\'clock.</b></div></div><p class="wz-model">💬 <b>What time is it?</b> – It\'s two o\'clock.</p>',
  speak: "What time is it? It's two o'clock.",
  mascot_tip: "Merke dir: What time is it? – It's … o'clock!",
  example: wzSteps(["Der kleine Zeiger steht auf der 2, der große auf der 12.", "Es ist 2 Uhr.", "Sag: „It's two o'clock.“"]),
  extra_info: "„Half past two“ heißt halb drei (2:30 Uhr).",
  mini_check_question: "It's ___ o'clock. (3 Uhr) three oder tree?", correct_answer: "three", short_explanation: "„Three“ heißt drei. „Tree“ heißt Baum. Also: It's three o'clock." });

C({ subject: "Englisch", grade: 4, category: "At Home & Town", title: "In Town – in der Stadt",
  short_rule: "In der Stadt (town) gibt es viele Orte. Mit „Where is …?“ fragst du nach dem Weg.",
  visual_html: wzCols(["shop – Laden", "school – Schule", "park – Park", "bus stop – Bushaltestelle", "street – Straße"], ["library – Bücherei", "cinema – Kino", "supermarket – Supermarkt", "playground – Spielplatz"]) + '<p class="wz-model">💬 <b>Where is</b> the park? – It\'s next to the school.</p>',
  speak: "Where is the park? It's next to the school.",
  mascot_tip: "Merke dir: Where is …? = Wo ist …?",
  example: wzSteps(["Du suchst den Park.", "Frag: „Where is the park?“", "Antwort: „It's next to the school.“ (neben der Schule)"]),
  extra_info: "„next to“ = neben, „opposite“ = gegenüber.",
  mini_check_question: "Was heißt „library“? Bücherei oder Kino?", correct_answer: "Bücherei", short_explanation: "„Library“ heißt Bücherei. Kino heißt „cinema“." });

C({ subject: "Englisch", grade: 4, category: "Nature & Holidays", title: "Holidays – Ferien & Urlaub",
  short_rule: "In den Ferien (holidays) reist man oft. Mit „I go to …“ oder „I'm going to …“ erzählst du, wohin du fährst.",
  visual_html: wzCols(["holiday – Ferien/Urlaub", "beach – Strand", "sea – Meer", "mountains – Berge", "camp – Zeltlager"], ["suitcase – Koffer", "passport – Reisepass", "hotel – Hotel", "sightseeing – Besichtigungen"]) + '<p class="wz-model">💬 I <b>go to</b> the beach in the holidays.</p>',
  speak: "I go to the beach in the holidays.",
  mascot_tip: "Merke dir: holidays = Ferien – Zeit für Abenteuer!",
  example: wzSteps(["In den Ferien fährst du ans Meer.", "Beach heißt Strand.", "Sag: „I go to the beach in the holidays.“"]),
  extra_info: "„Have a nice holiday!“ heißt „Schöne Ferien!“.",
  mini_check_question: "Was heißt „beach“? Strand oder Berg?", correct_answer: "Strand", short_explanation: "„Beach“ heißt Strand. Berge heißen „mountains“." });

C({ subject: "Englisch", grade: 4, category: "Food & Shopping", title: "Shopping – Einkaufen",
  short_rule: "Beim Einkaufen fragst du nach dem Preis mit „How much is it?“. Höflich bestellst du mit „I'd like …, please.“",
  visual_html: wzCols(["How much is it? – Wie viel kostet es?", "pound (£) – Pfund", "shop – Laden", "buy – kaufen"], ["I'd like … – Ich hätte gern …", "change – Wechselgeld", "receipt – Kassenbon", "cheap / expensive – billig / teuer"]) + '<p class="wz-model">💬 <b>How much is it?</b> – It\'s two pounds.</p>',
  speak: "How much is it? It's two pounds.",
  mascot_tip: "Merke dir: How much is it? = Wie viel kostet es?",
  example: wzSteps(["Du möchtest ein Eis kaufen.", "Frag: „How much is it?“", "Antwort: „It's two pounds.“"]),
  extra_info: "In Großbritannien bezahlt man mit Pfund (£), nicht mit Euro.",
  mini_check_question: "How much ___ it? is oder are?", correct_answer: "is", short_explanation: "„It“ ist Einzahl, deshalb heißt es „How much is it?“." });

C({ subject: "Englisch", grade: 4, category: "Hobbies & Free Time", title: "Free Time & Sports – Freizeit & Sport",
  short_rule: "Mit „Can you …?“ fragst du, was jemand kann. Du antwortest mit „Yes, I can.“ oder „No, I can't.“",
  visual_html: wzCols(["play football – Fußball spielen", "swim – schwimmen", "ride a bike – Rad fahren", "sing – singen"], ["play the guitar – Gitarre spielen", "skate – skaten", "climb – klettern"]) + '<p class="wz-model">💬 <b>Can you</b> swim? – Yes, I can.</p>',
  speak: "Can you swim? Yes, I can.",
  mascot_tip: "Merke dir: Can you …? – Yes, I can!",
  example: wzSteps(["Du kannst schwimmen.", "Jemand fragt: „Can you swim?“", "Du antwortest: „Yes, I can.“"]),
  extra_info: "„can't“ ist die Kurzform von „cannot“.",
  mini_check_question: "Can you sing? Du kannst singen. Yes, I ___ . can oder can't?", correct_answer: "can", short_explanation: "Wenn du etwas kannst, sagst du „Yes, I can.“." });

C({ subject: "Englisch", grade: 4, category: "My Day & Time", title: "Days & Months – Tage & Monate",
  short_rule: "Die Wochentage und Monate schreibt man auf Englisch immer groß.",
  visual_html: wzCols(["Monday – Montag", "Tuesday – Dienstag", "Wednesday – Mittwoch", "Thursday – Donnerstag", "Friday – Freitag", "Saturday – Samstag", "Sunday – Sonntag"], ["January – Januar", "June – Juni", "December – Dezember", "birthday – Geburtstag"]) + '<p class="wz-model">💬 My birthday is in <b>June</b>.</p>',
  speak: "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday",
  mascot_tip: "Merke dir: Wochentage und Monate schreibt man groß!",
  example: wzSteps(["Dein Geburtstag ist im Juni.", "June heißt Juni.", "Sag: „My birthday is in June.“"]),
  extra_info: "In England beginnt die Woche oft mit Monday.",
  mini_check_question: "Welcher Tag ist „Friday“? Freitag oder Montag?", correct_answer: "Freitag", short_explanation: "„Friday“ heißt Freitag. Montag heißt „Monday“." });

/* ===================== HSU ===================== */
var LB = { 1: "1. Demokratie und Gesellschaft", 2: "2. Körper und Gesundheit", 3: "3. Natur und Umwelt", 4: "4. Zeit und Wandel", 5: "5. Raum und Mobilität", 6: "6. Technik und Kultur" };
/* ---- Klasse 1 ---- */
C({ subject: "HSU", grade: 1, category: LB[5], title: "Sicherer Schulweg",
  short_rule: "Auf dem Schulweg gehst du auf dem Gehweg. Über die Straße gehst du an der Ampel, am Zebrastreifen oder mit der Schülerlotsin. Schau immer: links – rechts – links.",
  visual_html: wzPics([["🚦", "Ampel", "Rot: stehen · Grün: gehen"], ["🦓", "Zebrastreifen", "Autos halten an"], ["🦺", "Schülerlotse", "hilft beim Überqueren"], ["👀", "Schauen", "links – rechts – links"]]) + wzChips([["Helle Kleidung tragen", "c3"], ["Nicht zwischen parkenden Autos gehen", "c5"]]),
  mascot_tip: "Merke dir: Links, rechts, links – erst schauen, dann gehen!",
  example: wzSteps(["Du kommst an die Ampel.", "Warte, bis das Ampelmännchen grün ist.", "Schau trotzdem links und rechts und geh dann zügig hinüber."]),
  extra_info: "Übe den Schulweg mehrmals mit einem Erwachsenen.",
  mini_check_question: "Wie schaust du, bevor du über die Straße gehst?", correct_answer: "Links – rechts – links", short_explanation: "Zuerst schaust du nach links, dann nach rechts und noch einmal nach links. Dann siehst du, ob die Straße frei ist." });

C({ subject: "HSU", grade: 1, category: LB[2], title: "Unsere 5 Sinne",
  short_rule: "Mit unseren fünf Sinnen nehmen wir die Welt wahr: sehen, hören, riechen, schmecken und fühlen.",
  visual_html: wzPics([["👀", "Sehen", "Augen"], ["👂", "Hören", "Ohren"], ["👃", "Riechen", "Nase"], ["👅", "Schmecken", "Zunge"], ["✋", "Fühlen / Tasten", "Haut"]]),
  mascot_tip: "Merke dir: Fünf Sinne – fünf Wege, die Welt zu entdecken!",
  example: wzSteps(["Nimm eine Zitrone.", "Du siehst: gelb. Du riechst: frisch.", "Du schmeckst: sauer."]),
  extra_info: "Beim Fühlspiel ertastest du mit geschlossenen Augen einen Gegenstand und rätst, was es ist.",
  mini_check_question: "Mit welchem Körperteil hörst du?", correct_answer: "Mit den Ohren", short_explanation: "Die Ohren sind für das Hören da. Mit den Augen siehst du." });

C({ subject: "HSU", grade: 1, category: LB[1], title: "Regeln in der Klasse & Familie",
  short_rule: "Regeln helfen uns, gut zusammenzuleben. In der Klasse und in der Familie gibt es Regeln, an die sich alle halten.",
  visual_html: wzChips([["🙋 Ich melde mich.", "c2"], ["👂 Ich höre zu.", "c3"], ["🤝 Ich helfe anderen.", "c4"], ["🧹 Ich räume auf.", "c5"], ["💛 Ich bin freundlich.", "c6"]]) + '<p class="wz-cap">🗳️ Klassenregeln kann die Klasse gemeinsam beschließen.</p>',
  mascot_tip: "Merke dir: Regeln sind wie Leitplanken – sie schützen alle!",
  example: wzSteps(["Du möchtest etwas sagen.", "Du meldest dich und wartest.", "Dann bist du dran und alle hören dir zu."]),
  extra_info: "Auch zu Hause gibt es Aufgaben für alle, zum Beispiel den Tisch decken.",
  mini_check_question: "Was machst du, wenn du im Unterricht etwas sagen möchtest?", correct_answer: "Ich melde mich.", short_explanation: "Wenn du dich meldest, kann jeder der Reihe nach sprechen und alle können zuhören." });

C({ subject: "HSU", grade: 1, category: LB[4], title: "Die 4 Jahreszeiten",
  short_rule: "Ein Jahr hat vier Jahreszeiten: Frühling, Sommer, Herbst und Winter. Jede Jahreszeit sieht anders aus.",
  visual_html: wzPics([["🌸", "Frühling", "Blüten, Vögel brüten"], ["☀️", "Sommer", "warm, lange Tage"], ["🍂", "Herbst", "Blätter fallen, Ernte"], ["❄️", "Winter", "kalt, Schnee"]]),
  mascot_tip: "Merke dir: Frühling, Sommer, Herbst und Winter – das Jahr dreht sich im Kreis!",
  example: wzSteps(["Im Herbst werden die Blätter bunt.", "Sie fallen von den Bäumen.", "Danach kommt der Winter."]),
  extra_info: "Jede Jahreszeit hat drei Monate.",
  mini_check_question: "In welcher Jahreszeit fallen die Blätter von den Bäumen?", correct_answer: "Im Herbst", short_explanation: "Im Herbst werden die Blätter bunt und fallen ab. Danach kommt der Winter." });

C({ subject: "HSU", grade: 1, category: LB[6], title: "Stoffe erkennen: Holz, Kunststoff, Metall, Glas & Papier",
  short_rule: "Dinge sind aus verschiedenen Stoffen gemacht. Jeder Stoff fühlt sich anders an und hat besondere Eigenschaften.",
  visual_html: '<table class="wz-stoffe"><tr><th>Stoff</th><th>Fühlt sich an</th><th>Besonderheit</th></tr><tr><td>🪵 Holz</td><td>warm, fest</td><td>schwimmt meist</td></tr><tr><td>🧴 Kunststoff</td><td>glatt, leicht</td><td>biegsam oder hart</td></tr><tr><td>🔩 Metall</td><td>kalt, schwer</td><td>oft magnetisch</td></tr><tr><td>🥛 Glas</td><td>glatt, hart</td><td>durchsichtig, zerbrechlich</td></tr><tr><td>📄 Papier</td><td>dünn, leicht</td><td>lässt sich reißen und falten</td></tr></table>',
  mascot_tip: "Merke dir: Fühlen, klopfen, schauen – so erkennst du den Stoff!",
  example: wzSteps(["Nimm einen Löffel.", "Er fühlt sich kalt und glatt an.", "Ein Magnet bleibt daran hängen: Er ist aus Metall."]),
  extra_info: "Viele Dinge bestehen aus mehreren Stoffen, zum Beispiel ein Fenster aus Glas und Holz.",
  mini_check_question: "Welcher Stoff ist durchsichtig und zerbrechlich?", correct_answer: "Glas", short_explanation: "Durch Glas kannst du hindurchsehen. Wenn es herunterfällt, kann es zerbrechen." });

C({ subject: "HSU", grade: 1, category: LB[3], title: "Tiere & Pflanzen vor der Haustür",
  short_rule: "Vor deiner Haustür leben viele Tiere und Pflanzen. Du kannst sie beobachten und bestimmen.",
  visual_html: wzPics([["🐦", "Amsel", "Vogel"], ["🦔", "Igel", "Stacheln"], ["🐿️", "Eichhörnchen", "klettert"], ["🌼", "Löwenzahn", "Blume"], ["🌳", "Linde", "Baum"]]),
  mascot_tip: "Merke dir: Schau genau hin, aber lass Tiere und Pflanzen in Ruhe!",
  example: wzSteps(["Schau im Garten oder Park auf die Wiese.", "Du siehst gelbe Blüten.", "Das ist der Löwenzahn – später wird daraus eine Pusteblume."]),
  extra_info: "Pflanzen brauchen Wasser, Licht und Erde zum Wachsen.",
  mini_check_question: "Welches Tier hat Stacheln?", correct_answer: "Der Igel", short_explanation: "Der Igel hat Stacheln. Wenn er Angst hat, rollt er sich zu einer Kugel zusammen." });

/* ---- Klasse 2 ---- */
C({ subject: "HSU", grade: 2, category: LB[6], title: "Stoffe und ihre Eigenschaften: Löslichkeit, Schwimmen/Sinken & Magnetismus",
  short_rule: "Stoffe haben verschiedene Eigenschaften. Manche lösen sich in Wasser, manche schwimmen oder sinken, manche werden vom Magneten angezogen.",
  visual_html: '<table class="wz-stoffe"><tr><th>Versuch</th><th>Ja</th><th>Nein</th></tr><tr><td>💧 Löslichkeit</td><td>Salz, Zucker lösen sich</td><td>Sand, Holz lösen sich nicht</td></tr><tr><td>🌊 Schwimmen / Sinken</td><td>Holz, Kork schwimmen</td><td>Stein, Metall sinken meist</td></tr><tr><td>🧲 Magnetismus</td><td>Eisen, manche Metalle</td><td>Holz, Glas, Kunststoff, Papier</td></tr></table>',
  mascot_tip: "Merke dir: Ausprobieren macht schlau – forsche wie ein kleiner Wissenschaftler!",
  example: wzSteps(["Gib einen Löffel Salz in ein Glas Wasser und rühre.", "Das Salz verschwindet – es hat sich gelöst.", "Gib Sand dazu: Der Sand bleibt am Boden liegen."]),
  extra_info: "Ein Schiff aus Metall schwimmt, weil es hohl ist und viel Luft enthält.",
  mini_check_question: "Was löst sich in Wasser: Salz oder Sand?", correct_answer: "Salz", short_explanation: "Salz löst sich im Wasser und wird unsichtbar. Sand bleibt am Boden liegen." });

C({ subject: "HSU", grade: 2, category: LB[2], title: "Gesunde Ernährung & Zähneputzen",
  short_rule: "Gesundes Essen gibt dir Kraft. Obst, Gemüse und Vollkornbrot sind gut für dich. Zähne putzt du mindestens zweimal am Tag.",
  visual_html: wzPics([["🥕", "Gemüse", "jeden Tag"], ["🍎", "Obst", "jeden Tag"], ["🍞", "Vollkornbrot", "macht satt"], ["💧", "Wasser", "bester Durstlöscher"], ["🍬", "Süßes", "nur wenig"]]) + wzChips([["🪥 2× täglich Zähne putzen", "c2"], ["⏱️ etwa 3 Minuten", "c3"], ["Kreisen – von Rot (Zahnfleisch) nach Weiß (Zähne)", "c4"]]),
  mascot_tip: "Merke dir: Nach dem Essen Zähne putzen – KAI sagt dir wie: Kauflächen, Außenflächen, Innenflächen!",
  example: wzSteps(["Putze zuerst die Kauflächen.", "Dann die Außenflächen in Kreisen.", "Dann die Innenflächen. Fertig!"]),
  extra_info: "Viel Zucker ist schlecht für die Zähne.",
  mini_check_question: "Wie oft am Tag solltest du mindestens Zähne putzen?", correct_answer: "Zweimal", short_explanation: "Morgens und abends Zähne putzen schützt vor Karies." });

C({ subject: "HSU", grade: 2, category: LB[4], title: "Kalender, Monate & Wochentage",
  short_rule: "Eine Woche hat 7 Tage. Ein Jahr hat 12 Monate und 365 Tage (im Schaltjahr 366).",
  visual_html: wzChips([["Montag", "c1"], ["Dienstag", "c2"], ["Mittwoch", "c3"], ["Donnerstag", "c4"], ["Freitag", "c5"], ["Samstag", "c6"], ["Sonntag", "c1"]]) + '<div class="wz-monate">' + ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"].map(function (m) { return "<span>" + m + "</span>"; }).join("") + "</div>",
  mascot_tip: "Merke dir: 7 Tage = 1 Woche · 12 Monate = 1 Jahr!",
  example: wzSteps(["Heute ist Dienstag.", "Morgen ist der nächste Tag.", "Morgen ist Mittwoch."]),
  extra_info: "Die Faustregel: Monate auf den Knöcheln haben 31 Tage, die Täler dazwischen weniger.",
  mini_check_question: "Wie viele Monate hat ein Jahr?", correct_answer: "12 Monate", short_explanation: "Ein Jahr hat 12 Monate, von Januar bis Dezember." });

C({ subject: "HSU", grade: 2, category: LB[3], title: "Heimische Bäume & Wiese",
  short_rule: "An Blättern und Früchten erkennst du Bäume. Auf der Wiese leben viele Pflanzen und kleine Tiere.",
  visual_html: wzPics([["🌳", "Eiche", "Eicheln"], ["🌰", "Buche", "Bucheckern"], ["🍁", "Ahorn", "Nasen-Früchte"], ["🌲", "Fichte", "Nadeln, Zapfen"], ["🐝", "Wiese", "Bienen, Käfer, Blumen"]]),
  mascot_tip: "Merke dir: Jeder Baum hat seine eigenen Blätter und Früchte!",
  example: wzSteps(["Finde unter einem Baum eine Frucht mit Hütchen.", "Das ist eine Eichel.", "Der Baum ist eine Eiche."]),
  extra_info: "Laubbäume verlieren im Herbst ihre Blätter. Nadelbäume haben Nadeln.",
  mini_check_question: "Welcher Baum hat Eicheln?", correct_answer: "Die Eiche", short_explanation: "Die Früchte der Eiche heißen Eicheln. Eichhörnchen sammeln sie gern." });

C({ subject: "HSU", grade: 2, category: LB[1], title: "Miteinander & Gefühle",
  short_rule: "Jeder Mensch hat Gefühle. Wenn wir über Gefühle sprechen und einander zuhören, gelingt das Miteinander besser.",
  visual_html: wzPics([["😀", "Freude", ""], ["😢", "Traurigkeit", ""], ["😠", "Wut", ""], ["😨", "Angst", ""], ["😌", "Ruhe", ""]]) + wzChips([["Ich-Botschaft: „Ich bin traurig, weil …“", "c3"], ["Zuhören", "c2"], ["Sich entschuldigen", "c4"]]),
  mascot_tip: "Merke dir: Gefühle darf man zeigen – sprich darüber!",
  example: wzSteps(["Ein Kind nimmt dir den Stift weg.", "Du sagst ruhig: „Ich bin ärgerlich, weil ich den Stift noch brauche.“", "Ihr findet gemeinsam eine Lösung."]),
  extra_info: "Bei Streit hilft ein Klassensprecher oder eine Lehrkraft.",
  mini_check_question: "Wie beginnt eine Ich-Botschaft?", correct_answer: "Mit „Ich …“", short_explanation: "Eine Ich-Botschaft beginnt mit „Ich“, zum Beispiel: „Ich bin traurig, weil …“. So greifst du niemanden an." });

C({ subject: "HSU", grade: 2, category: LB[5], title: "Verkehrsschilder für Fußgänger",
  short_rule: "Verkehrsschilder sagen uns, was wir tun dürfen oder müssen. Als Fußgänger solltest du die wichtigsten Schilder kennen.",
  visual_html: wzPics([["🚸", "Zebrastreifen", "Vorrang für Fußgänger"], ["🚦", "Ampel", "Rot stehen, Grün gehen"], ["⛔", "Stoppschild", "Autos müssen halten"], ["🛑", "Verbot", "Durchfahrt verboten"], ["🚶", "Gehweg", "für Fußgänger"]]),
  mascot_tip: "Merke dir: Schilder sind die Sprache der Straße!",
  example: wzSteps(["Du siehst ein blaues Schild mit einem Zebrastreifen.", "Dort ist ein Fußgängerüberweg.", "Warte, bis die Autos halten, und geh dann hinüber."]),
  extra_info: "Dreieckige Schilder mit rotem Rand warnen, runde Schilder verbieten oder gebieten etwas.",
  mini_check_question: "Was bedeutet ein rotes Ampelmännchen?", correct_answer: "Stehen bleiben und warten", short_explanation: "Bei Rot bleibst du stehen. Erst bei Grün darfst du gehen – und schaust trotzdem." });

/* ---- Klasse 3 ---- */
C({ subject: "HSU", grade: 3, category: LB[2], title: "Das Auge",
  short_rule: "Mit den Augen sehen wir. Das Licht fällt durch die Pupille ins Auge und wird auf der Netzhaut zu einem Bild. Tippe auf die Teile des Auges!",
  visual_html: '<div class="wz-auge"><svg viewBox="0 0 220 140" role="img" aria-label="Auge im Querschnitt"><ellipse cx="100" cy="70" rx="80" ry="55" fill="#f8fafc" stroke="#334155" stroke-width="3"/><path d="M22 40 Q5 70 22 100" fill="#bae6fd" stroke="#0284c7" stroke-width="4"/><circle cx="42" cy="70" r="22" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/><circle cx="42" cy="70" r="9" fill="#0f172a"/><ellipse cx="66" cy="70" rx="9" ry="24" fill="#fde68a" stroke="#d97706" stroke-width="2"/><path d="M150 25 Q178 70 150 115" fill="none" stroke="#f472b6" stroke-width="6"/><path d="M178 62 Q205 60 216 50 M178 78 Q205 80 216 90" fill="none" stroke="#facc15" stroke-width="7"/></svg><div class="wz-auge-parts">' + [["Hornhaut", "Die Hornhaut ist die durchsichtige Schutzschicht ganz vorn am Auge."], ["Iris", "Die Iris ist der farbige Ring, der die Pupille umgibt."], ["Pupille", "Die Pupille ist das schwarze Loch, durch das Licht ins Auge fällt."], ["Linse", "Die Linse bündelt das Licht, damit ein scharfes Bild entsteht."], ["Netzhaut", "Auf der Netzhaut entsteht das Bild, das auf dem Kopf steht."], ["Sehnerv", "Der Sehnerv leitet die Informationen vom Auge zum Gehirn."]].map(function (p, i) { return '<button type="button" class="wz-eye" data-wz-eye="' + i + '"><b>' + p[0] + '</b><span hidden>' + p[1] + "</span></button>"; }).join("") + "</div></div>",
  mascot_tip: "Merke dir: Licht rein durch die Pupille, Bild auf der Netzhaut, Nachricht über den Sehnerv ins Gehirn!",
  example: wzSteps(["Licht fällt durch die Hornhaut und die Pupille.", "Die Linse bündelt das Licht auf die Netzhaut.", "Der Sehnerv schickt das Bild zum Gehirn – dort wird es richtig herum erkannt."]),
  extra_info: "Schütze deine Augen: Schau nicht direkt in die Sonne und mach Pausen bei Bildschirmen.",
  mini_check_question: "Welcher Teil des Auges leitet die Informationen zum Gehirn?", correct_answer: "Der Sehnerv", short_explanation: "Der Sehnerv verbindet das Auge mit dem Gehirn. Erst im Gehirn verstehen wir, was wir sehen." });

C({ subject: "HSU", grade: 3, category: LB[2], title: "Erste Hilfe & Notruf 112",
  short_rule: "Bei einem Notfall rufst du die 112 an. Die Leitstelle stellt dir die 5 W-Fragen. Du bleibst ruhig und legst erst auf, wenn alles gefragt wurde.",
  visual_html: '<div class="wz-notruf">📞 <b>112</b><small>Feuerwehr & Rettungsdienst</small></div><div class="wz-5w"><div><b>Wo</b> ist es passiert?</div><div><b>Was</b> ist passiert?</div><div><b>Wie viele</b> Verletzte?</div><div><b>Welche</b> Verletzungen?</div><div><b>Warten!</b> Erst auflegen, wenn die Leitstelle es sagt.</div></div>',
  mascot_tip: "Merke dir: Wo? Was? Wie viele? Welche Verletzungen? Warten!",
  example: wzSteps(["Ein Kind ist vom Rad gefallen und verletzt.", "Hol einen Erwachsenen und wähle 112.", "Beantworte die 5 W-Fragen und warte, bis die Leitstelle das Gespräch beendet."]),
  extra_info: "Die 110 ist der Notruf der Polizei. Bei einem Unfall mit Verletzten rufst du 112.",
  mini_check_question: "Welche Nummer rufst du bei einem Notfall mit Verletzten an?", correct_answer: "112", short_explanation: "Die 112 ist der Notruf für Feuerwehr und Rettungsdienst. Sie gilt in ganz Europa." });

C({ subject: "HSU", grade: 3, category: LB[1], title: "Schutz vor Missbrauch – Mein Körper gehört mir",
  short_rule: "Dein Körper gehört dir. Du darfst bestimmen, wer dich berühren darf und wer nicht. Wenn sich etwas falsch oder komisch anfühlt, darfst du Nein sagen und Hilfe holen.",
  visual_html: wzChips([["🧍 Mein Körper gehört mir.", "c2"], ["✋ Ich darf Nein sagen.", "c5"], ["📣 Ich darf laut „NEIN!“ rufen.", "c3"], ["🏃 Ich darf weggehen.", "c4"], ["💬 Ich darf es einer Vertrauensperson erzählen.", "c6"]]) + '<div class="wz-geheim"><div class="gut"><b>😊 Gutes Geheimnis</b><span>Zum Beispiel eine Geburtstagsüberraschung. Es fühlt sich schön an.</span></div><div class="schlecht"><b>😟 Schlechtes Geheimnis</b><span>Es macht ein komisches oder unangenehmes Gefühl. Darüber darfst du sprechen.</span></div></div>',
  mascot_tip: "Merke dir: Dein Gefühl ist wichtig – hol dir Hilfe bei Menschen, denen du vertraust!",
  example: wzSteps(["Jemand möchte etwas, das sich für dich falsch anfühlt.", "Du sagst laut „Nein!“ und gehst weg.", "Du erzählst es einer Vertrauensperson, zum Beispiel deinen Eltern oder deiner Lehrkraft."]),
  extra_info: "Vertrauenspersonen sind Erwachsene, bei denen du dich sicher fühlst. Kinder haben keine Schuld, wenn ihnen etwas Unangenehmes passiert.",
  mini_check_question: "Was darfst du tun, wenn sich etwas falsch anfühlt?", correct_answer: "Laut „Nein!“ sagen und einer Vertrauensperson davon erzählen.", short_explanation: "Du darfst immer Nein sagen. Eine Vertrauensperson hört dir zu und hilft dir." });

C({ subject: "HSU", grade: 3, category: LB[3], title: "Wald & Wasserkreislauf",
  short_rule: "Der Wald ist Lebensraum für viele Tiere und Pflanzen. Das Wasser auf der Erde ist immer in Bewegung: Es verdunstet, bildet Wolken und fällt als Regen wieder herunter.",
  visual_html: '<div class="wz-wasser"><span>☀️ Sonne</span><span>➜</span><span>💧 Verdunstung</span><span>➜</span><span>☁️ Wolken</span><span>➜</span><span>🌧️ Regen / Schnee</span><span>➜</span><span>🏞️ Bach, Fluss, Grundwasser</span><span>➜</span><span>☀️ …</span></div>' + wzPics([["🌳", "Baumschicht", "Vögel, Eichhörnchen"], ["🌿", "Strauchschicht", "Beeren"], ["🍄", "Krautschicht", "Pilze, Farne"], ["🍂", "Bodenschicht", "Käfer, Würmer"]]),
  mascot_tip: "Merke dir: Wasser geht nie verloren – es reist immer im Kreis!",
  example: wzSteps(["Die Sonne erwärmt das Wasser im See.", "Das Wasser verdunstet und steigt auf. Es bilden sich Wolken.", "Aus den Wolken fällt Regen. Das Wasser fließt zurück in Bäche und Flüsse."]),
  extra_info: "Der Wald speichert Wasser und reinigt die Luft.",
  mini_check_question: "Was bildet sich, wenn Wasserdampf in der Luft abkühlt?", correct_answer: "Wolken", short_explanation: "Wasserdampf steigt auf und kühlt ab. Dabei bilden sich kleine Tropfen – eine Wolke entsteht." });

C({ subject: "HSU", grade: 3, category: LB[6], title: "Feuer & Feuerwehr",
  short_rule: "Feuer braucht drei Dinge: Brennstoff, Sauerstoff und Wärme. Fehlt eines davon, geht das Feuer aus. Bei einem Brand rufst du die 112.",
  visual_html: '<div class="wz-feuer"><span>🪵 Brennstoff</span><span>💨 Sauerstoff</span><span>🌡️ Wärme</span></div><p class="wz-cap">🔥 = alle drei zusammen</p>' + wzChips([["🚒 Feuerwehr: 112", "c5"], ["🧯 Löschen: Wasser oder Schaum nimmt Sauerstoff und Wärme weg", "c2"], ["🚪 Bei Rauch: Raum verlassen, Tür schließen", "c3"]]),
  mascot_tip: "Merke dir: Brennstoff, Sauerstoff, Wärme – fehlt eins, ist das Feuer aus!",
  example: wzSteps(["Eine Kerze brennt.", "Du stülpst ein Glas darüber.", "Der Sauerstoff geht aus – die Kerze erlischt."]),
  extra_info: "Spiele nie mit Feuer oder Streichhölzern. Sag einem Erwachsenen Bescheid, wenn du Feuer siehst.",
  mini_check_question: "Welche drei Dinge braucht Feuer?", correct_answer: "Brennstoff, Sauerstoff und Wärme", short_explanation: "Nur wenn alle drei zusammenkommen, kann Feuer brennen. Nimmt man eines weg, erlischt es." });

C({ subject: "HSU", grade: 3, category: LB[5], title: "Karten lesen & Maßstab",
  short_rule: "Eine Karte zeigt die Welt von oben und verkleinert. Der Maßstab sagt, wie stark verkleinert wurde. Die Legende erklärt die Zeichen.",
  visual_html: '<div class="wz-karte"><div class="wz-kompass">⬆️<b>N</b><span>W ⬅ ➡ O</span><b>S</b>⬇️</div><div class="wz-legende"><b>Legende</b><span>🟩 Wald</span><span>🟦 Wasser</span><span>🟥 Gebäude</span><span>━━ Straße</span></div></div>' + wzChips([["Maßstab 1 : 25.000", "c2"], ["1 cm auf der Karte = 25.000 cm in echt = 250 m", "c3"]]),
  mascot_tip: "Merke dir: Oben auf der Karte ist meistens Norden!",
  example: wzSteps(["Auf der Karte sind zwei Orte 2 cm voneinander entfernt.", "Der Maßstab ist 1 : 25.000, also ist 1 cm = 250 m.", "2 cm = 500 m in Wirklichkeit."]),
  extra_info: "Mit dem Kompass findest du die Himmelsrichtungen: Norden, Osten, Süden, Westen.",
  mini_check_question: "Welche Himmelsrichtung ist auf einer Karte meistens oben?", correct_answer: "Norden", short_explanation: "Die meisten Karten sind nach Norden ausgerichtet. Deshalb ist oben meistens Norden." });

C({ subject: "HSU", grade: 3, category: LB[4], title: "Früher und heute",
  short_rule: "Das Leben der Menschen hat sich stark verändert. Früher gab es zum Beispiel kein Handy und keine Autos. Quellen wie Fotos, Gegenstände und Erzählungen zeigen uns, wie es früher war.",
  visual_html: '<table class="wz-stoffe"><tr><th>Früher</th><th>Heute</th></tr><tr><td>🐴 Pferdekutsche</td><td>🚗 Auto, 🚆 Bahn</td></tr><tr><td>✉️ Brief</td><td>📱 Nachricht, E-Mail</td></tr><tr><td>🕯️ Kerze, Öllampe</td><td>💡 elektrisches Licht</td></tr><tr><td>🧺 Waschen von Hand</td><td>🫧 Waschmaschine</td></tr></table>',
  mascot_tip: "Merke dir: Frag deine Großeltern – sie sind lebendige Geschichtsbücher!",
  example: wzSteps(["Früher schrieben die Menschen Briefe.", "Ein Brief brauchte Tage, bis er ankam.", "Heute schickst du eine Nachricht in Sekunden."]),
  extra_info: "Im Museum kannst du alte Gegenstände anschauen.",
  mini_check_question: "Womit beleuchteten die Menschen früher oft ihre Wohnungen?", correct_answer: "Mit Kerzen oder Öllampen", short_explanation: "Elektrisches Licht gibt es noch nicht so lange. Früher nutzten die Menschen Kerzen und Öllampen." });

/* ---- Klasse 4 ---- */
C({ subject: "HSU", grade: 4, category: LB[1], title: "Werbung & Medien im Alltag",
  short_rule: "Werbung möchte, dass wir etwas kaufen. Sie benutzt Tricks, zum Beispiel lustige Figuren, bekannte Stars oder Geschenke. Wer die Tricks kennt, kann besser entscheiden.",
  visual_html: wzChips([["🎭 Lustige Figuren", "c1"], ["⭐ Stars & Influencer", "c2"], ["🎁 Gratis-Geschenke", "c3"], ["🎨 Bunte Farben & Musik", "c4"], ["⏰ „Nur heute!“", "c5"]]) + wzChips([["🔐 Keine persönlichen Daten im Internet teilen", "c2"], ["👨‍👩‍👧 Eltern fragen", "c3"], ["🤔 Fragen: Brauche ich das wirklich?", "c6"]]),
  mascot_tip: "Merke dir: Werbung will verkaufen – du entscheidest selbst!",
  example: wzSteps(["Du siehst eine Werbung für ein Spielzeug mit einem Gratis-Geschenk.", "Frag dich: Gefällt mir das Spielzeug oder nur das Geschenk?", "Sprich mit deinen Eltern, bevor du etwas kaufst oder online bestellst."]),
  extra_info: "Im Internet: Teile nie deinen Namen, deine Adresse oder Fotos mit Fremden.",
  mini_check_question: "Was möchte Werbung erreichen?", correct_answer: "Dass wir etwas kaufen.", short_explanation: "Werbung soll Produkte bekannt machen und uns zum Kaufen bringen. Deshalb lohnt es sich, genau hinzuschauen." });

C({ subject: "HSU", grade: 4, category: LB[6], title: "Stromkreis & erneuerbare Energien",
  short_rule: "Strom fließt nur in einem geschlossenen Stromkreis. Erneuerbare Energien wie Sonne, Wind und Wasser gehen nicht aus.",
  visual_html: '<div class="wz-strom"><svg viewBox="0 0 200 100"><rect x="20" y="20" width="160" height="60" fill="none" stroke="#334155" stroke-width="4"/><rect x="80" y="12" width="40" height="16" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text x="100" y="24" font-size="9" text-anchor="middle">Batterie</text><circle cx="100" cy="80" r="12" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/><text x="100" y="84" font-size="9" text-anchor="middle">💡</text><rect x="14" y="42" width="12" height="16" fill="#fff" stroke="#334155" stroke-width="2"/><text x="40" y="52" font-size="9">Schalter</text></svg></div>' + wzPics([["☀️", "Sonnenenergie", "Solarzellen"], ["🌬️", "Windenergie", "Windräder"], ["💧", "Wasserkraft", "Flüsse, Stauseen"]]),
  mascot_tip: "Merke dir: Nur ein geschlossener Kreis lässt die Lampe leuchten!",
  example: wzSteps(["Verbinde Batterie, Kabel und Lämpchen.", "Schließe den Schalter: Der Kreis ist geschlossen.", "Das Lämpchen leuchtet."]),
  extra_info: "⚠️ Niemals an Steckdosen experimentieren! Versuche nur mit Batterien machen.",
  mini_check_question: "Wann leuchtet das Lämpchen im Stromkreis?", correct_answer: "Wenn der Stromkreis geschlossen ist.", short_explanation: "Strom kann nur fließen, wenn der Kreis geschlossen ist. Ist er unterbrochen, bleibt das Lämpchen aus." });

C({ subject: "HSU", grade: 4, category: LB[5], title: "Deutschland & Europa – Die 16 Bundesländer",
  short_rule: "Du wohnst in einem der 16 Bundesländer. Dein Bundesland gehört zu Deutschland. Deutschland hat 16 Bundesländer, jedes mit einer eigenen Landeshauptstadt. Die Hauptstadt von Deutschland ist Berlin. Deutschland liegt mitten in Europa und hat 9 Nachbarländer.",
  visual_html: '<div class="wz-bezirke">' + [["Baden-Württemberg", "Stuttgart"], ["Bayern", "München"], ["Berlin", "Berlin"], ["Brandenburg", "Potsdam"], ["Bremen", "Bremen"], ["Hamburg", "Hamburg"], ["Hessen", "Wiesbaden"], ["Mecklenburg-Vorpommern", "Schwerin"], ["Niedersachsen", "Hannover"], ["Nordrhein-Westfalen", "Düsseldorf"], ["Rheinland-Pfalz", "Mainz"], ["Saarland", "Saarbrücken"], ["Sachsen", "Dresden"], ["Sachsen-Anhalt", "Magdeburg"], ["Schleswig-Holstein", "Kiel"], ["Thüringen", "Erfurt"]].map(function (b) { return '<span' + (b[0] === "Berlin" ? ' class="hl"' : "") + '>' + b[0] + ' <small>– ' + b[1] + "</small></span>"; }).join("") + '</div><p class="wz-cap">Bundesland – Landeshauptstadt · 🟡 Berlin ist auch die Hauptstadt von Deutschland</p>' + wzChips([["🇩🇪 16 Bundesländer", "c2"], ["🏛️ Hauptstadt: Berlin", "c3"], ["🤝 9 Nachbarländer", "c5"], ["🇪🇺 Europa", "c4"]]) + '<p class="wz-cap">Nachbarländer Deutschlands: Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien, Niederlande</p>',
  mascot_tip: "Merke dir: Deutschland hat 16 Bundesländer. Egal, wo du wohnst – dein Bundesland gehört zu Deutschland, und Berlin ist die Hauptstadt!",
  example: wzSteps(["Du wohnst in einem der 16 Bundesländer.", "Dein Bundesland gehört zu Deutschland.", "Deutschland liegt mitten in Europa und hat 9 Nachbarländer."]),
  extra_info: "Deutschland hat 9 Nachbarländer. Berlin, Hamburg und Bremen sind Stadtstaaten – sie sind Stadt und Bundesland zugleich.",
  mini_check_question: "Wie viele Bundesländer hat Deutschland und wie heißt die Hauptstadt?", correct_answer: "16 Bundesländer, Hauptstadt ist Berlin.", short_explanation: "Deutschland besteht aus 16 Bundesländern. Die Hauptstadt von Deutschland ist Berlin." });

C({ subject: "HSU", grade: 4, category: LB[5], title: "Fahrradprüfung & Verkehrsregeln",
  short_rule: "Ein verkehrssicheres Fahrrad hat zwei Bremsen, Licht, Reflektoren und eine Klingel. Im Straßenverkehr gelten Regeln wie rechts vor links.",
  visual_html: wzChips([["🛑 zwei Bremsen", "c5"], ["💡 Licht vorn & hinten", "c3"], ["⚪ Reflektoren", "c2"], ["🔔 Klingel", "c4"], ["⛑️ Helm", "c6"]]) + '<div class="wz-kreuzung"><svg viewBox="0 0 120 120"><rect x="45" y="0" width="30" height="120" fill="#cbd5e1"/><rect x="0" y="45" width="120" height="30" fill="#cbd5e1"/><text x="60" y="100" font-size="14" text-anchor="middle">🚲</text><text x="100" y="66" font-size="14" text-anchor="middle">🚗</text></svg><span>Rechts vor links: Das Auto kommt von rechts – es darf zuerst fahren.</span></div>',
  mascot_tip: "Merke dir: Rechts vor links – wer von rechts kommt, darf zuerst!",
  example: wzSteps(["Du kommst an eine Kreuzung ohne Schilder.", "Von rechts kommt ein Auto.", "Du wartest und lässt das Auto zuerst fahren."]),
  extra_info: "Linksabbiegen: nach hinten schauen, links Handzeichen geben, zur Mitte einordnen und abbiegen.",
  mini_check_question: "Wer darf an einer Kreuzung ohne Schilder zuerst fahren?", correct_answer: "Wer von rechts kommt.", short_explanation: "Die Regel heißt „rechts vor links“. Das Fahrzeug, das von rechts kommt, hat Vorfahrt." });

C({ subject: "HSU", grade: 4, category: LB[3], title: "Wetter, Klima & Umweltschutz",
  short_rule: "Das Wetter ist der Zustand der Luft an einem Tag. Das Klima ist das Wetter über viele Jahre. Wir können die Umwelt schützen, indem wir Energie, Wasser und Müll sparen.",
  visual_html: wzPics([["🌡️", "Temperatur", "Wetter"], ["🌧️", "Niederschlag", "Wetter"], ["📅", "viele Jahre", "Klima"]]) + wzChips([["🚲 Rad statt Auto", "c2"], ["💡 Licht ausschalten", "c3"], ["♻️ Müll trennen", "c4"], ["💧 Wasser sparen", "c5"]]),
  mascot_tip: "Merke dir: Wetter ist heute, Klima ist über viele Jahre!",
  example: wzSteps(["Heute regnet es – das ist das Wetter.", "In Bayern sind die Winter oft kalt – das gehört zum Klima.", "Du schützt das Klima, wenn du mit dem Rad fährst statt mit dem Auto."]),
  extra_info: "Mülltrennung: Papier, Biomüll, Plastik/Verpackungen, Restmüll.",
  mini_check_question: "Was beschreibt das Klima: das Wetter heute oder das Wetter über viele Jahre?", correct_answer: "Das Wetter über viele Jahre", short_explanation: "Das Wetter ändert sich jeden Tag. Das Klima beschreibt, wie das Wetter über lange Zeit typischerweise ist." });

C({ subject: "HSU", grade: 4, category: LB[2], title: "Körper & Erwachsenwerden / Gesundheit",
  short_rule: "Wenn Kinder älter werden, verändert sich ihr Körper. Das nennt man Pubertät. Jeder Mensch entwickelt sich in seinem eigenen Tempo. Gesundheit heißt, gut auf Körper und Seele zu achten.",
  visual_html: wzChips([["📏 Der Körper wächst.", "c2"], ["🗣️ Die Stimme kann sich verändern.", "c3"], ["💪 Muskeln und Körperbau verändern sich.", "c4"], ["😊 Gefühle können stärker schwanken.", "c5"]]) + wzPics([["🥗", "gesund essen", ""], ["🏃", "bewegen", ""], ["😴", "genug schlafen", ""], ["💬", "über Gefühle reden", ""]]),
  mascot_tip: "Merke dir: Jeder Körper ist einzigartig und entwickelt sich in seinem Tempo!",
  example: wzSteps(["In der Pubertät wachsen viele Kinder schnell.", "Manche Fragen kannst du mit deinen Eltern oder der Lehrkraft besprechen.", "Bewegung, Schlaf und gesundes Essen helfen deinem Körper."]),
  extra_info: "Fragen zum Erwachsenwerden sind ganz normal. Vertrauenspersonen helfen dir gern.",
  mini_check_question: "Entwickeln sich alle Kinder gleich schnell?", correct_answer: "Nein", short_explanation: "Jeder Mensch entwickelt sich in seinem eigenen Tempo. Das ist ganz normal." });

C({ subject: "HSU", grade: 4, category: LB[1], title: "Demokratie & Gemeinde",
  short_rule: "In einer Demokratie entscheiden die Menschen mit. In der Gemeinde wählen die Bürgerinnen und Bürger den Gemeinderat und den Bürgermeister oder die Bürgermeisterin. Auch Kinder dürfen mitreden.",
  visual_html: wzPics([["🗳️", "Wahl", "geheim abstimmen"], ["🏛️", "Gemeinderat", "entscheidet für die Gemeinde"], ["👔", "Bürgermeister/in", "leitet die Gemeinde"], ["🧒", "Kinder", "Kinder- und Jugendparlament, Klassensprecher"]]) + wzChips([["Mehrheit entscheidet", "c2"], ["Meinungen anderer achten", "c3"]]),
  mascot_tip: "Merke dir: Demokratie heißt: Alle dürfen mitbestimmen!",
  example: wzSteps(["Die Klasse wählt einen Klassensprecher.", "Jedes Kind darf geheim abstimmen.", "Wer die meisten Stimmen hat, wird gewählt."]),
  extra_info: "Der Gemeinderat entscheidet zum Beispiel über Spielplätze, Schulen und Straßen.",
  mini_check_question: "Wer wird in einer Gemeinde von den Bürgerinnen und Bürgern gewählt?", correct_answer: "Der Gemeinderat und der Bürgermeister / die Bürgermeisterin", short_explanation: "In einer Demokratie wählen die Bürgerinnen und Bürger ihre Vertreter. In der Gemeinde sind das der Gemeinderat und das Gemeindeoberhaupt." });

  var LABELS = { de: "Wissen", en: "Knowledge", fr: "Savoir", ro: "Cunoștințe", tr: "Bilgi", pl: "Wiedza", ru: "Знания", ar: "المعرفة", it: "Sapere", es: "Saber", uk: "Знання", fa: "دانش", sr: "Znanje" };

  var grade = 1;
  try { var gv = Number(localStorage.getItem("ls_spiele_grade") || localStorage.getItem("ls_free_grade_v1")); if (gv >= 1 && gv <= 4) grade = gv; } catch (_) {}
  var SUBJ_ORDER = ["Mathe", "Deutsch", "Englisch", "HSU"];
  var subj = "Deutsch";
  /* Knowledge currently holds German grammar only; other subjects show a friendly note. */
  var EMPTY = {
    de: "Für {s} gibt es hier noch keine Wissens-Karten. Wähle Deutsch, um die Grammatik nachzuschlagen.",
    en: "There are no Knowledge cards for {s} yet. Choose German to look up grammar.",
    fr: "Pas encore de fiches Savoir pour {s}. Choisis Allemand pour consulter la grammaire.",
    ro: "Încă nu există fișe de cunoștințe pentru {s}. Alege Germana pentru a consulta gramatica.",
    tr: "{s} için henüz bilgi kartı yok. Dil bilgisini görmek için Almanca seç.",
    pl: "Nie ma jeszcze kart wiedzy dla {s}. Wybierz Niemiecki, aby sprawdzić gramatykę.",
    ru: "Для предмета «{s}» пока нет карточек знаний. Выбери Немецкий, чтобы открыть грамматику.",
    ar: "لا توجد بطاقات معرفة لمادة {s} بعد. اختر الألمانية للاطلاع على القواعد.",
    it: "Non ci sono ancora schede Sapere per {s}. Scegli Tedesco per consultare la grammatica.",
    es: "Todavía no hay tarjetas de Saber para {s}. Elige Alemán para consultar la gramática.",
    uk: "Для предмета «{s}» поки немає карток знань. Обери Німецьку, щоб переглянути граматику.",
    fa: "هنوز کارت دانشی برای {s} وجود ندارد. برای دیدن دستور زبان، آلمانی را انتخاب کن.",
    sr: "Još nema kartica znanja za {s}. Izaberi Nemački da pogledaš gramatiku."
  };
  function extObj() { try { return (window.LSExt && window.LSExt()) || {}; } catch (_) { return {}; } }
  function subjLabel(sj) { var i = SUBJ_ORDER.indexOf(sj); var e = extObj(); return (i >= 0 && e.subjects && e.subjects[i]) ? e.subjects[i] : sj; }
  function gradeLabel(g) { var e = extObj(); return e.grade ? e.grade.replace("{k}", g) : "Klasse " + g; }
  function escAttr(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function renderSelector() {
    var fs = document.getElementById("fWzSubj");
    var fg = document.getElementById("fWzGrade");
    if (fs) fs.innerHTML = SUBJ_ORDER.map(function (sj) {
      return '<button type="button" class="chip ' + (subj === sj ? "active" : "") + '" data-ws="' + sj + '" aria-pressed="' + (subj === sj) + '"><img src="img/fluffy/test-subj-' + sj.toLowerCase() + '.webp" alt=""><span class="ls-chip-lbl">' + escAttr(subjLabel(sj)) + "</span></button>";
    }).join("");
    if (fg) fg.innerHTML = [1, 2, 3, 4].map(function (g) {
      return '<button type="button" class="chip ' + (grade === g ? "active" : "") + '" data-wg="' + g + '" aria-pressed="' + (grade === g) + '"><img src="img/fluffy/test-grade-' + g + '.webp" alt=""><span class="ls-chip-lbl">' + escAttr(gradeLabel(g)) + "</span></button>";
    }).join("");
  }
  function syncGrade(g) {
    try { localStorage.setItem("ls_spiele_grade", String(g)); localStorage.setItem("ls_free_grade_v1", String(g)); } catch (_) {}
    try { window.dispatchEvent(new CustomEvent("lernschatz:gradechange", { detail: { grade: g } })); } catch (_) {}
  }

  function lang() {
    var l = "de";
    try { l = localStorage.getItem("ls_lang") || (navigator.language || "de").slice(0, 2); } catch (_) {}
    return LABELS[l] ? l : "de";
  }
  function label() {
    var b = document.querySelector('.nav button[data-t="wissen"]');
    if (!b) return;
    var txt = LABELS[lang()];
    try { var ext = window.LSExt && window.LSExt(); if (ext && ext.navWissen) txt = ext.navWissen; } catch (_) {}
    b.textContent = "💡 " + txt;
  }
  function ex(s) { return s.replace(/\[\[/g, "<mark>").replace(/\]\]/g, "</mark>"); }


  var PR = {
    de: { title: "Üben / Practice", sub: "125+ Aufgaben · 500+ pro Fach", score: "Punkte", next: "Weiter", nextSet: "Nächste 10 Aufgaben", again: "Neue 10 Aufgaben", ok: "Richtig!", bad: "Leider falsch.", answer: "Richtige Antwort", hint: "Tipp", qof: "Aufgabe", done: "Dieser Satz ist geschafft.", loading: "Übungen werden geladen …", missing: "Die Übungen sind gerade nicht verfügbar.", start: "Üben starten" },
    en: { title: "Üben / Practice", sub: "125+ tasks · 500+ per subject", score: "Score", next: "Next", nextSet: "Next 10 tasks", again: "New 10 tasks", ok: "Correct!", bad: "Not quite.", answer: "Correct answer", hint: "Hint", qof: "Task", done: "This set is finished.", loading: "Loading exercises …", missing: "Exercises are not available right now.", start: "Start practice" },
    ro: { title: "Üben / Practice", sub: "125+ exerciții · 500+ pe materie", score: "Puncte", next: "Mai departe", nextSet: "Următoarele 10 exerciții", again: "Alte 10 exerciții", ok: "Corect!", bad: "Nu e corect.", answer: "Răspunsul corect", hint: "Indiciu", qof: "Exercițiul", done: "Setul acesta s-a terminat.", loading: "Se încarcă exercițiile …", missing: "Exercițiile nu sunt disponibile acum.", start: "Începe exersarea" },
    fr: { title: "Üben / Practice", sub: "125+ exercices · 500+ par matière", score: "Points", next: "Suivant", nextSet: "10 exercices suivants", again: "10 nouveaux exercices", ok: "Correct !", bad: "Pas tout à fait.", answer: "Bonne réponse", hint: "Indice", qof: "Exercice", done: "Cette série est terminée.", loading: "Chargement des exercices …", missing: "Les exercices ne sont pas disponibles pour le moment.", start: "Commencer" },
    tr: { title: "Üben / Practice", sub: "125+ görev · ders başına 500+", score: "Puan", next: "İleri", nextSet: "Sonraki 10 görev", again: "Yeni 10 görev", ok: "Doğru!", bad: "Yanlış.", answer: "Doğru cevap", hint: "İpucu", qof: "Görev", done: "Bu set bitti.", loading: "Alıştırmalar yükleniyor …", missing: "Alıştırmalar şu anda yok.", start: "Alıştırmaya başla" },
    pl: { title: "Üben / Practice", sub: "125+ zadań · 500+ na przedmiot", score: "Punkty", next: "Dalej", nextSet: "Następne 10 zadań", again: "Nowe 10 zadań", ok: "Dobrze!", bad: "Niestety źle.", answer: "Poprawna odpowiedź", hint: "Wskazówka", qof: "Zadanie", done: "Ten zestaw jest skończony.", loading: "Ładowanie ćwiczeń …", missing: "Ćwiczenia są teraz niedostępne.", start: "Zacznij ćwiczyć" },
    ru: { title: "Üben / Practice", sub: "125+ заданий · 500+ на предмет", score: "Очки", next: "Дальше", nextSet: "Следующие 10 заданий", again: "Новые 10 заданий", ok: "Верно!", bad: "Неверно.", answer: "Правильный ответ", hint: "Подсказка", qof: "Задание", done: "Этот набор закончен.", loading: "Задания загружаются …", missing: "Задания сейчас недоступны.", start: "Начать" },
    ar: { title: "Üben / Practice", sub: "125+ مهمة · 500+ لكل مادة", score: "النقاط", next: "التالي", nextSet: "المهام العشر التالية", again: "10 مهام جديدة", ok: "صحيح!", bad: "غير صحيح.", answer: "الإجابة الصحيحة", hint: "تلميح", qof: "مهمة", done: "انتهت هذه المجموعة.", loading: "جارٍ تحميل التمارين …", missing: "التمارين غير متاحة الآن.", start: "ابدأ التمرين" },
    it: { title: "Üben / Practice", sub: "125+ esercizi · 500+ per materia", score: "Punti", next: "Avanti", nextSet: "Prossimi 10 esercizi", again: "Nuovi 10 esercizi", ok: "Giusto!", bad: "Non è giusto.", answer: "Risposta corretta", hint: "Suggerimento", qof: "Esercizio", done: "Questa serie è finita.", loading: "Caricamento esercizi …", missing: "Gli esercizi non sono disponibili ora.", start: "Inizia" },
    es: { title: "Üben / Practice", sub: "125+ ejercicios · 500+ por materia", score: "Puntos", next: "Siguiente", nextSet: "Siguientes 10 ejercicios", again: "Nuevos 10 ejercicios", ok: "¡Correcto!", bad: "No es correcto.", answer: "Respuesta correcta", hint: "Pista", qof: "Ejercicio", done: "Esta serie ha terminado.", loading: "Cargando ejercicios …", missing: "Los ejercicios no están disponibles ahora.", start: "Empezar" },
    uk: { title: "Üben / Practice", sub: "125+ завдань · 500+ на предмет", score: "Бали", next: "Далі", nextSet: "Наступні 10 завдань", again: "Нові 10 завдань", ok: "Правильно!", bad: "Неправильно.", answer: "Правильна відповідь", hint: "Підказка", qof: "Завдання", done: "Цей набір завершено.", loading: "Завдання завантажуються …", missing: "Завдання зараз недоступні.", start: "Почати" },
    fa: { title: "Üben / Practice", sub: "۱۲۵+ تمرین · ۵۰۰+ برای هر درس", score: "امتیاز", next: "بعدی", nextSet: "۱۰ تمرین بعدی", again: "۱۰ تمرین جدید", ok: "درست!", bad: "نادرست.", answer: "پاسخ درست", hint: "راهنما", qof: "تمرین", done: "این مجموعه تمام شد.", loading: "در حال بارگذاری تمرین‌ها …", missing: "تمرین‌ها اکنون در دسترس نیستند.", start: "شروع تمرین" },
    sr: { title: "Üben / Practice", sub: "125+ zadataka · 500+ po predmetu", score: "Poeni", next: "Dalje", nextSet: "Sledećih 10 zadataka", again: "Novih 10 zadataka", ok: "Tačno!", bad: "Netačno.", answer: "Tačan odgovor", hint: "Savet", qof: "Zadatak", done: "Ovaj set je završen.", loading: "Vežbe se učitavaju …", missing: "Vežbe trenutno nisu dostupne.", start: "Počni vežbanje" }
  };
  function prText() { return PR[lang()] || PR.de; }
  function escHtml(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var practice = { key: "", set: [], index: 0, score: 0, answered: 0, picked: null, done: false };
  var bankState = "idle";
  var bankWaiters = [];

  function bankReady() {
    var b = window.LS_EXERCISE_BANK;
    return !!(b && typeof b.getRandomSet === "function");
  }
  function ensureBank(cb) {
    if (bankReady()) { cb(); return; }
    bankWaiters.push(cb);
    if (bankState === "loading" || bankState === "missing") {
      if (bankState === "missing") { var w = bankWaiters.splice(0); w.forEach(function (fn) { fn(); }); }
      return;
    }
    bankState = "loading";
    var s = document.createElement("script");
    s.src = "exercise-bank-500.js";
    s.async = true;
    s.onload = function () { bankState = bankReady() ? "ready" : "missing"; var w = bankWaiters.splice(0); w.forEach(function (fn) { fn(); }); };
    s.onerror = function () { bankState = "missing"; var w = bankWaiters.splice(0); w.forEach(function (fn) { fn(); }); };
    document.head.appendChild(s);
  }
  function practiceKey() { return subj + "|" + grade; }
  function loadSet(force) {
    var key = practiceKey();
    if (!force && practice.key === key && practice.set.length) return;
    practice.key = key;
    practice.index = 0;
    practice.score = 0;
    practice.answered = 0;
    practice.picked = null;
    practice.done = false;
    practice.set = [];
    if (!bankReady()) return;
    try { practice.set = window.LS_EXERCISE_BANK.getRandomSet(subj, grade, 10) || []; } catch (_) { practice.set = []; }
  }
  function renderPractice() {
    var box = document.getElementById("wzPractice");
    if (!box) return;
    var t = prText();
    if (!bankReady()) {
      box.innerHTML = '<div class="wz-pr-miss"><strong>' + escHtml(t.title) + "</strong><p>" + escHtml(bankState === "loading" || bankState === "idle" ? t.loading : t.missing) + "</p></div>";
      if (bankState === "idle") ensureBank(function () { renderPractice(); });
      return;
    }
    loadSet(false);
    var poolN = 0;
    try { poolN = (window.LS_EXERCISE_BANK.getPool(subj, grade) || []).length; } catch (_) {}
    var h = '<section class="wz-pr" aria-label="' + escHtml(t.title) + '">';
    h += '<div class="wz-pr-top"><div><h3>' + escHtml(t.title) + "</h3><p class=\"wz-pr-sub\">" + escHtml(subjLabel(subj)) + " · " + escHtml(gradeLabel(grade)) + " · " + escHtml(t.sub) + (poolN ? " · " + poolN : "") + "</p></div>";
    h += '<div class="wz-pr-score">' + escHtml(t.score) + ": " + practice.score + " / " + practice.answered + "</div></div>";
    if (!practice.set.length) {
      h += "<p>" + escHtml(t.missing) + "</p></section>";
      box.innerHTML = h;
      return;
    }
    if (practice.done || practice.index >= practice.set.length) {
      h += "<p class=\"wz-pr-q\">" + escHtml(t.done) + "</p>";
      h += '<div class="wz-pr-actions"><button type="button" data-wz-new="1">' + escHtml(t.nextSet) + "</button></div></section>";
      box.innerHTML = h;
      return;
    }
    var item = practice.set[practice.index];
    h += "<p>" + escHtml(t.qof) + " " + (practice.index + 1) + " / " + practice.set.length + (item.topic ? " · " + escHtml(item.topic) : "") + "</p>";
    h += '<p class="wz-pr-q">' + escHtml(item.q) + "</p>";
    h += '<div class="wz-pr-opts">';
    (item.options || []).forEach(function (opt, i) {
      var cls = "";
      if (practice.picked != null) {
        if (String(opt) === String(item.answer)) cls = " ok";
        else if (String(opt) === String(practice.picked)) cls = " bad";
      }
      h += '<button type="button" data-wz-opt="' + i + '"' + (practice.picked != null ? " disabled" : "") + ' class="' + cls.trim() + '">' + escHtml(opt) + "</button>";
    });
    h += "</div>";
    if (practice.picked != null) {
      var good = String(practice.picked) === String(item.answer);
      h += '<div class="wz-pr-fb ' + (good ? "ok" : "bad") + '">' + escHtml(good ? t.ok : t.bad);
      if (!good) h += " " + escHtml(t.answer) + ": " + escHtml(item.answer) + ".";
      if (item.hint) h += "<br>" + escHtml(t.hint) + ": " + escHtml(item.hint);
      h += "</div>";
      h += '<div class="wz-pr-actions"><button type="button" data-wz-next="1">' + escHtml(practice.index + 1 >= practice.set.length ? t.done : t.next) + '</button><button type="button" class="sec" data-wz-new="1">' + escHtml(t.nextSet) + "</button></div>";
    } else {
      h += '<div class="wz-pr-actions"><button type="button" class="sec" data-wz-new="1">' + escHtml(t.nextSet) + "</button></div>";
    }
    h += "</section>";
    box.innerHTML = h;
  }
  function attachPractice() {
    var root = document.getElementById("wzBody");
    if (!root) return;
    var box = document.getElementById("wzPractice");
    if (!box) {
      box = document.createElement("div");
      box.id = "wzPractice";
      root.appendChild(box);
    }
    renderPractice();
  }


  var INTRO = {
    "Mathe": ["🔢 Rechen-Tricks & Erklär-Karten", "Kurze Regeln, bunte Rechenwege und ein Merksatz – Schritt für Schritt."],
    "Deutsch": ["📚 Wörter-Labor & Schreib-Spickzettel", "Artikel, Rechtschreib-Strategien und Grammatik – kurz und bunt erklärt."],
    "Englisch": ["🎧 Picture Dictionary & Tap-to-Listen", "Bilder, Wörter und Aussprache – tippe auf 🔊 Anhören."],
    "HSU": ["🔎 Entdecker-Lexikon", "Die Welt entdecken – nach den 6 Lernbereichen des LehrplanPLUS Bayern."]
  };
  var UI = {
    de: { show: "Lösung zeigen", hide: "Lösung verbergen", ans: "Richtige Antwort:", listen: "🔊 Anhören", plural: "🟡 Plural zeigen" },
    en: { show: "Show answer", hide: "Hide answer", ans: "Correct answer:", listen: "🔊 Listen", plural: "🟡 Show plural" },
    ro: { show: "Arată răspunsul", hide: "Ascunde răspunsul", ans: "Răspunsul corect:", listen: "🔊 Ascultă", plural: "🟡 Arată pluralul" },
    fr: { show: "Voir la réponse", hide: "Masquer la réponse", ans: "Bonne réponse :", listen: "🔊 Écouter", plural: "🟡 Voir le pluriel" },
    tr: { show: "Çözümü göster", hide: "Çözümü gizle", ans: "Doğru cevap:", listen: "🔊 Dinle", plural: "🟡 Çoğulu göster" },
    pl: { show: "Pokaż rozwiązanie", hide: "Ukryj rozwiązanie", ans: "Poprawna odpowiedź:", listen: "🔊 Posłuchaj", plural: "🟡 Pokaż liczbę mnogą" },
    ru: { show: "Показать ответ", hide: "Скрыть ответ", ans: "Правильный ответ:", listen: "🔊 Послушать", plural: "🟡 Показать множественное число" },
    ar: { show: "أظهر الحل", hide: "أخفِ الحل", ans: "الإجابة الصحيحة:", listen: "🔊 استمع", plural: "🟡 أظهر الجمع" },
    it: { show: "Mostra la soluzione", hide: "Nascondi la soluzione", ans: "Risposta corretta:", listen: "🔊 Ascolta", plural: "🟡 Mostra il plurale" },
    es: { show: "Mostrar la solución", hide: "Ocultar la solución", ans: "Respuesta correcta:", listen: "🔊 Escuchar", plural: "🟡 Mostrar el plural" },
    uk: { show: "Показати відповідь", hide: "Сховати відповідь", ans: "Правильна відповідь:", listen: "🔊 Послухати", plural: "🟡 Показати множину" },
    fa: { show: "نمایش پاسخ", hide: "پنهان کردن پاسخ", ans: "پاسخ درست:", listen: "🔊 گوش بده", plural: "🟡 نمایش جمع" },
    sr: { show: "Prikaži rešenje", hide: "Sakrij rešenje", ans: "Tačan odgovor:", listen: "🔊 Slušaj", plural: "🟡 Prikaži množinu" }
  };
  function uiText() { return UI[lang()] || UI.de; }
  function bandOf(g) { return g <= 2 ? "1/2" : "3/4"; }

  function renderCard(c, i, u) {
    var band = c.grade_band || bandOf(c.grade);
    var h = '<details class="wz-card wz-k"' + (i === 0 ? " open" : "") + '><summary><span class="wz-n">' + (i + 1) + '</span><span class="wz-t"><span class="wz-badges">';
    h += '<span class="wz-badge wz-b-subj">' + escHtml(c.subject) + " · Klasse " + c.grade + "</span>";
    h += '<span class="wz-badge wz-b-band">Zyklus ' + band + "</span>";
    h += '<span class="wz-badge ' + (c.subject === "HSU" ? "wz-b-lb" : "wz-b-cat") + '">' + escHtml(c.category) + "</span>";
    if (c.level_tag) h += '<span class="wz-badge ' + (/Optional/.test(c.level_tag) ? "wz-b-opt" : "wz-b-lvl") + '">' + escHtml(c.level_tag) + "</span>";
    h += '</span><span class="wz-tt">' + escHtml(c.title) + '</span></span><span class="wz-a">▶</span></summary><div class="wz-body">';
    h += '<p class="wz-rule">' + c.short_rule + "</p>";
    if (c.visual_html) h += '<div class="wz-visual">' + c.visual_html + "</div>";
    if (c.speak) h += '<button type="button" class="wz-speak" data-wz-speak="' + escAttr(c.speak) + '">' + escHtml(u.listen) + "</button>";
    h += '<div class="wz-merke">💡 ' + c.mascot_tip + "</div>";
      h += ((window.LSParentExplain && window.LSParentExplain.buttonHtml) ? '<div style="margin:6px 0 2px">' + window.LSParentExplain.buttonHtml(c.title || c.category || "", subj, grade) + '</div>' : '')
    h += '<div class="wz-so"><b>👣 So geht\'s:</b>' + c.example + "</div>";
    if (c.extra_info) h += '<div class="wz-extra"><b>ℹ️ Gut zu wissen:</b> ' + c.extra_info + "</div>";
    h += '<div class="wz-check"><b>❓ Kurz testen?</b><p class="wz-q">' + c.mini_check_question + "</p>";
    h += '<button type="button" class="wz-solbtn" data-wz-sol="1" aria-expanded="false">' + escHtml(u.show) + "</button>";
    h += '<div class="wz-sol" hidden><span class="wz-ans">✅ ' + escHtml(u.ans) + " " + c.correct_answer + "</span><p>" + c.short_explanation + "</p></div>";
    h += "</div></div></details>";
    return h;
  }

  function render() {
    var root = document.getElementById("wzBody");
    if (!root) return;
    renderSelector();
    var u = uiText();
    var list = CARDS.filter(function (c) { return c.subject === subj && c.grade === grade; });
    var info = INTRO[subj] || ["💡 Wissen", ""];
    var h = '<div class="wz-intro"><h2>' + info[0] + "</h2><p>" + escHtml(subjLabel(subj)) + " · " + escHtml(gradeLabel(grade)) + " · Zyklus " + bandOf(grade) + " · LehrplanPLUS Bayern · " + info[1] + "</p></div>";
    if (!list.length) {
      var msg = (EMPTY[lang()] || EMPTY.de).replace("{s}", subjLabel(subj));
      h += '<div class="wz-empty"><p>' + escHtml(msg) + "</p></div>";
    }
    var unlockedGrade = false;
    try {
      var ui = window.LernSchatzBillingUI;
      if (ui) {
        if (typeof ui.reviewAccessUntil === "function" && ui.reviewAccessUntil() > Date.now()) unlockedGrade = true;
        else if (typeof ui.hasGradeAccess === "function" && ui.hasGradeAccess(Number(grade))) unlockedGrade = true;
        else if (typeof ui.getState === "function") {
          var st = ui.getState();
          var subs = Array.isArray(st && st.activeSubs) ? st.activeSubs.map(Number) : [];
          var owned = Array.isArray(st && st.ownedGrades) ? st.ownedGrades.map(Number) : [];
          unlockedGrade = subs.indexOf(Number(grade)) !== -1 || owned.indexOf(Number(grade)) !== -1;
        }
      }
    } catch (_) {}
    var FREE_WISSEN_CARDS = 3;
    list.forEach(function (c, i) {
      var cardHtml = renderCard(c, i, u);
      if (!unlockedGrade) {
        if (i < FREE_WISSEN_CARDS) {
          cardHtml = cardHtml.replace('<div class="wz-badges">', '<div class="wz-badges"><span class="wz-badge wz-b-demo">Gratis-Demo</span>');
        } else {
          cardHtml = cardHtml.replace('<details class="wz-card"', '<details class="wz-card wz-locked" data-wz-locked="1" data-wz-grade="' + grade + '"')
            .replace('<div class="wz-badges">', '<div class="wz-badges"><span class="wz-badge wz-b-lock">LernSchatz Plus</span>');
        }
      }
      h += cardHtml;
    });
    h += '<p class="wz-note">Im Gratis-Bereich sind ' + FREE_WISSEN_CARDS + ' Demo-Karten je Fach und Klasse dauerhaft kostenlos. Alle weiteren Karten folgen dem LehrplanPLUS Bayern (Klasse 1–4) mit LernSchatz Plus.</p>';
    root.innerHTML = h + '<div id="wzPractice"></div>';
    /* localize plural buttons */
    if (u.plural !== UI.de.plural) {
      var pb = root.querySelectorAll("[data-wz-plural]");
      for (var k = 0; k < pb.length; k++) pb[k].textContent = u.plural;
    }
    attachPractice();
    try { enhanceAudio(list, u); } catch (e) { try { console.warn("[Wissen] audio enhance", e); } catch (_) {} }
  }

  /* ===== Audio: Anhoeren + Tap-to-Listen (native Android TTS bridge, Web fallback) ===== */
  function plain(html) {
    var d = document.createElement("div");
    d.innerHTML = String(html == null ? "" : html);
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }
  function stripEmoji(t) {
    return String(t || "").replace(/[\u2190-\u2BFF\uFE0F\u200D\u20E3]|[\uD800-\uDBFF][\uDC00-\uDFFF]/g, " ").replace(/\s+/g, " ").trim();
  }
  function englishPart(t) {
    t = stripEmoji(t);
    var m = t.split(/\s+[\u2013\u2014-]\s+/);
    return (m[0] || t).trim();
  }
  function markSay(el, text, lang) {
    text = String(text || "").trim();
    if (!el || !text) return;
    el.setAttribute("data-wz-say", text);
    el.setAttribute("data-wz-lang", lang);
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", "listen: " + text);
    el.classList.add("wz-say");
    if (!el.querySelector(".wz-spk")) {
      var ic = document.createElement("span");
      ic.className = "wz-spk"; ic.setAttribute("aria-hidden", "true"); ic.textContent = "\uD83D\uDD0A";
      el.appendChild(ic);
    }
  }
  function cardTiles(cardEl, c) {
    var en = c.subject === "Englisch";
    var lang = en ? "en-GB" : "de-DE";
    var words = [];
    var pics = cardEl.querySelectorAll(".wz-pic");
    for (var i = 0; i < pics.length; i++) {
      var b = pics[i].querySelector("b");
      var t = b ? stripEmoji(b.textContent) : "";
      if (!t) continue;
      if (en) t = englishPart(t);
      markSay(pics[i], t, lang);
      words.push(t);
    }
    if (en) {
      var spans = cardEl.querySelectorAll(".wz-cols .wz-col span");
      for (var j = 0; j < spans.length; j++) {
        var w = englishPart(spans[j].textContent);
        if (!w) continue;
        markSay(spans[j], w, "en-GB");
        words.push(w);
      }
      var models = cardEl.querySelectorAll(".wz-model");
      for (var k = 0; k < models.length; k++) {
        var mt = stripEmoji(models[k].textContent);
        if (mt) { markSay(models[k], mt, "en-GB"); words.push(mt); }
      }
    }
    return words;
  }
  function germanListenText(c) {
    var parts = [stripEmoji(c.title), stripEmoji(plain(c.short_rule)), stripEmoji(plain(c.mascot_tip))];
    return parts.filter(function (x) { return x; }).map(function (x) { return /[.!?]$/.test(x) ? x : x + "."; }).join(" ");
  }
  function enhanceAudio(list, u) {
    var root = document.getElementById("wzBody");
    if (!root) return;
    var cards = root.querySelectorAll("details.wz-card");
    for (var i = 0; i < cards.length && i < list.length; i++) {
      var c = list[i], el = cards[i];
      var en = c.subject === "Englisch";
      var words = cardTiles(el, c);
      var btn = el.querySelector(".wz-speak");
      var text, lang;
      if (en) {
        lang = "en-GB";
        text = words.length ? words.map(function (w) { return /[.!?]$/.test(w) ? w : w + "."; }).join(" ") : (c.speak || "");
      } else {
        lang = "de-DE";
        text = germanListenText(c);
      }
      if (!btn && text) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wz-speak";
        btn.textContent = u.listen;
        var body = el.querySelector(".wz-body");
        var merke = body && body.querySelector(".wz-merke");
        if (merke) body.insertBefore(btn, merke); else if (body) body.appendChild(btn);
      }
      if (btn && text) {
        btn.setAttribute("data-wz-speak", text);
        btn.setAttribute("data-wz-lang", lang);
      }
    }
  }
  function wzSpeak(text, lang, el) {
    try {
      if (!text) return;
      lang = lang || "en-GB";
      if (window.LernSchatzTTS && typeof window.LernSchatzTTS.speak === "function") {
        window.LernSchatzTTS.speak(text, lang, 0.88, el || null);
        return;
      }
      if (!("speechSynthesis" in window) || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") return;
      window.speechSynthesis.cancel();
      var ut = new SpeechSynthesisUtterance(text);
      ut.lang = lang;
      ut.rate = 0.85;
      window.speechSynthesis.speak(ut);
    } catch (_) {}
  }

  function show(on) {
    var p = document.getElementById("p-wissen");
    if (p) p.style.display = on ? "block" : "none";
    if (on) { render(); try { window.scrollTo(0, 0); } catch (_) {} }
  }

  function init() {
    var st = document.createElement("style");
    st.id = "wzStyle";
    st.textContent = CSS;
    document.head.appendChild(st);
    render();
    label();
    ["lernschatz:authchange", "lernschatz:accountchange"].forEach(function (evName) {
      window.addEventListener(evName, function () {
        var p = document.getElementById("p-wissen");
        if (p && p.style.display !== "none") render();
      });
    });
    document.addEventListener("click", function (e) {
      var lockedCard = e.target.closest && e.target.closest("details.wz-card.wz-locked");
      if (lockedCard) {
        e.preventDefault();
        e.stopPropagation();
        var lg = Number(lockedCard.getAttribute("data-wz-grade") || grade || 1);
        if (typeof window.LS_OPEN_DEMO_LIMIT_MODAL === "function") window.LS_OPEN_DEMO_LIMIT_MODAL("wissen", lg);
        else if (typeof window.LS_OPEN_SUB_MODAL === "function") window.LS_OPEN_SUB_MODAL(lg);
        return;
      }
      var b = e.target.closest && e.target.closest("[data-t]");
      if (b) { try { if (window.LernSchatzTTS && window.LernSchatzTTS.stop) window.LernSchatzTTS.stop(); } catch (_) {} show(b.dataset.t === "wissen"); }
      var opt = e.target.closest && e.target.closest("[data-wz-opt]");
      if (opt && practice.picked == null && practice.set[practice.index]) {
        var item = practice.set[practice.index];
        var chosen = (item.options || [])[Number(opt.getAttribute("data-wz-opt"))];
        practice.picked = chosen;
        practice.answered += 1;
        if (String(chosen) === String(item.answer)) practice.score += 1;
        renderPractice();
        return;
      }
      var nx = e.target.closest && e.target.closest("[data-wz-next]");
      if (nx) {
        if (practice.index + 1 >= practice.set.length) practice.done = true;
        else { practice.index += 1; practice.picked = null; }
        renderPractice();
        return;
      }
      var sol = e.target.closest && e.target.closest("[data-wz-sol]");
      if (sol) {
        var sb = sol.parentNode.querySelector(".wz-sol");
        var open = sb && sb.hidden;
        if (sb) sb.hidden = !open;
        var uu = uiText();
        sol.textContent = open ? uu.hide : uu.show;
        sol.setAttribute("aria-expanded", open ? "true" : "false");
        return;
      }
      var pl = e.target.closest && e.target.closest("[data-wz-plural]");
      if (pl) {
        var ps = pl.nextElementSibling;
        if (ps) { ps.hidden = !ps.hidden; pl.setAttribute("aria-expanded", ps.hidden ? "false" : "true"); }
        return;
      }
      var sp = e.target.closest && e.target.closest("[data-wz-speak]");
      if (sp) { wzSpeak(sp.getAttribute("data-wz-speak"), sp.getAttribute("data-wz-lang") || "en-GB", sp); return; }
      var say = e.target.closest && e.target.closest("[data-wz-say]");
      if (say) { wzSpeak(say.getAttribute("data-wz-say"), say.getAttribute("data-wz-lang") || "en-GB", say); return; }
      var ey = e.target.closest && e.target.closest("[data-wz-eye]");
      if (ey) {
        var es = ey.querySelector("span");
        if (es) es.hidden = !es.hidden;
        ey.classList.toggle("on");
        return;
      }
      var nw = e.target.closest && e.target.closest("[data-wz-new]");
      if (nw) { loadSet(true); renderPractice(); return; }
      var sb = e.target.closest && e.target.closest("#fWzSubj [data-ws]");
      if (sb) { try { if (window.LernSchatzTTS && window.LernSchatzTTS.stop) window.LernSchatzTTS.stop(); } catch (_) {} subj = sb.dataset.ws; practice.key = ""; render(); return; }
      var g = e.target.closest && e.target.closest("#fWzGrade [data-wg]");
      if (g) { try { if (window.LernSchatzTTS && window.LernSchatzTTS.stop) window.LernSchatzTTS.stop(); } catch (_) {} grade = Number(g.dataset.wg); practice.key = ""; render(); syncGrade(grade); }
    });
    window.addEventListener("lernschatz:langchange", function () { label(); render(); });
    window.addEventListener("lernschatz:gradechange", function (ev) {
      var g = Number(ev.detail && ev.detail.grade);
      if (g >= 1 && g <= 4 && g !== grade) { grade = g; render(); }
    });
    var sel = document.getElementById("lang");
    if (sel) sel.addEventListener("change", function () { setTimeout(label, 0); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var say = e.target && e.target.closest && e.target.closest("[data-wz-say]");
      if (!say) return;
      e.preventDefault();
      wzSpeak(say.getAttribute("data-wz-say"), say.getAttribute("data-wz-lang") || "en-GB", say);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

