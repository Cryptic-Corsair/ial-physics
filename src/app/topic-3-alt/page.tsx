import type { Metadata } from "next";

const styles = "\n.t3a{--bg:#101820;--bg-2:#17232d;--panel:#1b2934;--paper:#f0eadf;--ink:#eee9df;--muted:#a8b1b3;--soft:#c9c9bf;--line:rgba(236,232,220,.13);--gold:#d7b17a;--mint:#a8c6b7;--rust:#d58b70;min-height:100vh;background:radial-gradient(ellipse at 78% 4%,rgba(69,94,99,.22),transparent 33rem),radial-gradient(ellipse at 8% 46%,rgba(92,71,54,.13),transparent 30rem),var(--bg);color:var(--ink);font-family:var(--font-figtree),Arial,sans-serif;font-size:16px;line-height:1.65;isolation:isolate;overflow:clip}\n.t3a *{box-sizing:border-box}\n.t3a a{color:inherit;text-decoration:none}\n.t3a a:focus-visible,.t3a summary:focus-visible{outline:2px solid var(--gold);outline-offset:5px;border-radius:4px}\n.t3a .t3a-wrap{width:min(1240px,calc(100% - 64px));margin-inline:auto}\n.t3a .t3a-topbar{position:sticky;top:14px;z-index:20;width:min(1240px,calc(100% - 40px));min-height:62px;margin:14px auto 0;padding:9px 13px 9px 18px;display:flex;align-items:center;justify-content:space-between;gap:20px;border:1px solid rgba(231,226,214,.13);border-radius:999px;background:rgba(15,23,30,.82);backdrop-filter:blur(18px);box-shadow:0 12px 34px rgba(0,0,0,.16)}\n.t3a .t3a-brand{display:flex;align-items:center;gap:11px;min-width:0}\n.t3a .t3a-mark{width:34px;height:34px;display:grid;place-items:center;border:1px solid rgba(215,177,122,.55);border-radius:50%;color:var(--gold);font-family:var(--font-fraunces),Georgia,serif;font-size:15px}\n.t3a .t3a-brand-name{font-size:11px;font-weight:700;letter-spacing:.16em;white-space:nowrap}\n.t3a .t3a-brand-sub{display:block;margin-top:1px;color:var(--muted);font-size:9px;letter-spacing:.12em;text-transform:uppercase}\n.t3a .t3a-top-meta{display:flex;align-items:center;gap:18px;color:var(--muted);font-size:11px;letter-spacing:.08em;text-transform:uppercase}\n.t3a .t3a-top-meta .edition{color:var(--gold)}\n.t3a .t3a-home-link{padding:8px 13px;border:1px solid var(--line);border-radius:999px;color:var(--soft);font-size:11px;transition:background .2s ease,color .2s ease}\n.t3a .t3a-home-link:hover{background:var(--paper);color:var(--bg)}\n.t3a .t3a-hero{position:relative;min-height:570px;padding:104px 0 82px;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(250px,.75fr);align-items:center;gap:52px}\n.t3a .t3a-hero:after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,var(--line) 12%,var(--line) 88%,transparent)}\n.t3a .t3a-eyebrow{display:flex;align-items:center;gap:11px;color:var(--gold);font-size:10px;font-weight:700;letter-spacing:.2em;text-transform:uppercase}\n.t3a .t3a-eyebrow:before{content:\"\";width:28px;height:1px;background:var(--gold)}\n.t3a .t3a-hero h1{max-width:760px;margin:24px 0 22px;font-family:var(--font-fraunces),Georgia,serif;font-size:clamp(58px,8.1vw,108px);font-weight:500;letter-spacing:-.055em;line-height:.94}\n.t3a .t3a-hero h1 span{display:block;color:var(--gold);font-style:italic;font-weight:400}\n.t3a .t3a-hero-deck{max-width:650px;margin:0;color:#c6cbc7;font-size:clamp(17px,1.65vw,21px);line-height:1.65}\n.t3a .t3a-hero-small{max-width:570px;margin:20px 0 0;color:var(--muted);font-size:13px;line-height:1.7}\n.t3a .t3a-hero-side{position:relative;min-height:330px;display:flex;align-items:center;justify-content:center}\n.t3a .t3a-orbit{position:relative;width:min(100%,340px);aspect-ratio:1;border:1px solid rgba(215,177,122,.25);border-radius:50%;display:grid;place-items:center}\n.t3a .t3a-orbit:before,.t3a .t3a-orbit:after{content:\"\";position:absolute;border:1px solid rgba(215,177,122,.18);border-radius:50%}\n.t3a .t3a-orbit:before{inset:12%}\n.t3a .t3a-orbit:after{inset:26%;border-color:rgba(168,198,183,.25)}\n.t3a .t3a-orbit-core{position:relative;z-index:1;width:35%;aspect-ratio:1;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#d7b17a,#a87e50);color:#18232b;font-family:var(--font-fraunces),Georgia,serif;font-size:clamp(50px,7vw,80px);box-shadow:0 0 60px rgba(215,177,122,.14)}\n.t3a .t3a-orbit-dot{position:absolute;z-index:2;width:11px;height:11px;border-radius:50%;background:var(--mint);box-shadow:0 0 0 7px rgba(168,198,183,.1)}\n.t3a .t3a-orbit-dot.one{top:13%;left:23%}\n.t3a .t3a-orbit-dot.two{right:10%;top:51%;background:var(--rust);box-shadow:0 0 0 7px rgba(213,139,112,.1)}\n.t3a .t3a-orbit-dot.three{bottom:12%;left:35%;background:var(--gold);box-shadow:0 0 0 7px rgba(215,177,122,.1)}\n.t3a .t3a-orbit-label{position:absolute;color:var(--muted);font-size:9px;letter-spacing:.16em;text-transform:uppercase}\n.t3a .t3a-orbit-label.work{top:9%;right:7%}\n.t3a .t3a-orbit-label.energy{bottom:13%;right:1%}\n.t3a .t3a-orbit-label.power{bottom:7%;left:7%}\n.t3a .t3a-hero-foot{display:flex;align-items:center;flex-wrap:wrap;gap:22px;margin-top:34px;color:var(--muted);font-size:10px;letter-spacing:.11em;text-transform:uppercase}\n.t3a .t3a-hero-foot span{display:inline-flex;align-items:center;gap:8px}\n.t3a .t3a-hero-foot b{width:5px;height:5px;border-radius:50%;background:var(--gold)}\n.t3a .t3a-thesis{padding:33px 0 36px;border-bottom:1px solid var(--line)}\n.t3a .t3a-thesis-label{margin-bottom:16px;color:var(--muted);font-size:9px;font-weight:700;letter-spacing:.2em;text-transform:uppercase}\n.t3a .t3a-thesis-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:32px}\n.t3a .t3a-thesis-item{padding-right:26px;border-right:1px solid var(--line)}\n.t3a .t3a-thesis-item:last-child{border-right:0}\n.t3a .t3a-thesis-item b{display:block;margin-bottom:5px;color:var(--gold);font-family:var(--font-fraunces),Georgia,serif;font-size:23px;font-weight:500}\n.t3a .t3a-thesis-item p{margin:0;color:var(--muted);font-size:13px;line-height:1.65}\n.t3a .t3a-learning{display:grid;grid-template-columns:220px minmax(0,1fr);gap:70px;padding:76px 0 100px}\n.t3a .t3a-index{position:sticky;top:104px;align-self:start;padding:12px 0}\n.t3a .t3a-index-label{margin-bottom:18px;color:var(--muted);font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}\n.t3a .t3a-index nav{display:grid;gap:5px}\n.t3a .t3a-index a{display:grid;grid-template-columns:27px 1fr;align-items:center;gap:8px;padding:10px 9px;border-radius:7px;color:#aeb6b6;font-size:12px;transition:background .2s ease,color .2s ease}\n.t3a .t3a-index a:hover{background:rgba(255,255,255,.055);color:var(--ink)}\n.t3a .t3a-index a span{color:#728085;font-family:var(--font-plex),monospace;font-size:10px}\n.t3a .t3a-index-note{margin-top:24px;padding-top:17px;border-top:1px solid var(--line);color:#849195;font-size:11px;line-height:1.6}\n.t3a .t3a-article{min-width:0;max-width:840px}\n.t3a .t3a-chapter{padding:0 0 76px;margin:0 0 75px;border-bottom:1px solid var(--line);scroll-margin-top:100px}\n.t3a .t3a-chapter:last-child{margin-bottom:0;border-bottom:0}\n.t3a .t3a-chapter-head{display:grid;grid-template-columns:86px minmax(0,1fr);gap:22px;align-items:start;margin-bottom:27px}\n.t3a .t3a-chapter-num{color:rgba(215,177,122,.72);font-family:var(--font-fraunces),Georgia,serif;font-size:65px;font-weight:400;line-height:1}\n.t3a .t3a-chapter-kicker{margin:1px 0 7px;color:var(--gold);font-size:9px;font-weight:700;letter-spacing:.19em;text-transform:uppercase}\n.t3a .t3a-chapter h2{margin:0;color:var(--paper);font-family:var(--font-fraunces),Georgia,serif;font-size:clamp(35px,4vw,48px);font-weight:500;letter-spacing:-.03em;line-height:1.08}\n.t3a .t3a-spec{margin-top:10px;color:#8e9b9e;font-size:11px;line-height:1.6}\n.t3a .t3a-prose{max-width:730px;color:#c6ceca;font-size:16px;line-height:1.82}\n.t3a .t3a-prose p{margin:0 0 17px}\n.t3a .t3a-prose p:last-child{margin-bottom:0}\n.t3a .t3a-prose strong{color:var(--paper);font-weight:650}\n.t3a .t3a-prose em{color:#e4c99e}\n.t3a .t3a-subhead{margin:36px 0 13px;color:var(--paper);font-family:var(--font-fraunces),Georgia,serif;font-size:25px;font-weight:500}\n.t3a .t3a-formula{margin:27px 0;padding:23px 27px 21px;border:1px solid rgba(215,177,122,.25);border-left:3px solid var(--gold);border-radius:4px 13px 13px 4px;background:linear-gradient(110deg,rgba(215,177,122,.09),rgba(215,177,122,.025) 66%,transparent)}\n.t3a .t3a-formula-label{display:block;margin-bottom:8px;color:var(--gold);font-size:9px;font-weight:700;letter-spacing:.17em;text-transform:uppercase}\n.t3a .t3a-equation{display:block;color:#fff5e5;font-family:var(--font-fraunces),Georgia,serif;font-size:clamp(24px,3vw,34px);letter-spacing:.01em;line-height:1.35}\n.t3a .t3a-formula p{margin:8px 0 0;color:#aeb9b7;font-size:12px;line-height:1.65}\n.t3a .t3a-formula .t3a-eq-secondary{display:block;margin-top:10px;padding-top:10px;border-top:1px solid rgba(236,232,220,.12);color:#d9d1c4;font-family:var(--font-plex),monospace;font-size:14px;line-height:1.7}\n.t3a .t3a-inline-math{color:#fff1dc;font-family:var(--font-plex),monospace;font-size:.92em;white-space:normal}\n.t3a .t3a-note{margin:27px 0;padding:2px 0 2px 18px;border-left:2px solid var(--mint);color:#aebbb8;font-size:14px;line-height:1.75}\n.t3a .t3a-note strong{color:var(--mint)}\n.t3a .t3a-points{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin:25px 0 30px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n.t3a .t3a-point{padding:18px 19px 19px 0}\n.t3a .t3a-point+.t3a-point{padding-left:19px;border-left:1px solid var(--line)}\n.t3a .t3a-point b{display:block;margin-bottom:6px;color:var(--gold);font-family:var(--font-fraunces),Georgia,serif;font-size:19px;font-weight:500}\n.t3a .t3a-point p{margin:0;color:#abb7b5;font-size:12px;line-height:1.65}\n.t3a .t3a-figure{margin:31px 0 34px;padding:18px 20px 13px;border-radius:13px;background:#e8e3d8;color:#20303a}\n.t3a .t3a-figure svg{display:block;width:100%;height:auto;max-height:280px}\n.t3a .t3a-figure figcaption{margin-top:8px;color:#5a6769;font-size:10px;letter-spacing:.03em}\n.t3a .t3a-worked{margin:34px 0 28px;padding:25px 28px 24px;border:1px solid rgba(168,198,183,.25);border-radius:14px;background:linear-gradient(135deg,rgba(168,198,183,.09),rgba(168,198,183,.025))}\n.t3a .t3a-worked-top{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-bottom:14px}\n.t3a .t3a-worked-label{color:var(--mint);font-size:9px;font-weight:700;letter-spacing:.19em;text-transform:uppercase}\n.t3a .t3a-worked-mark{color:#8c9c9a;font-family:var(--font-plex),monospace;font-size:10px}\n.t3a .t3a-worked h3{margin:0 0 9px;color:var(--paper);font-family:var(--font-fraunces),Georgia,serif;font-size:24px;font-weight:500}\n.t3a .t3a-question{margin:0 0 17px;color:#c3ceca;font-size:13px;line-height:1.7}\n.t3a .t3a-steps{display:grid;gap:13px;margin:0;padding:0;list-style:none;counter-reset:steps}\n.t3a .t3a-steps li{position:relative;padding-left:36px;color:#cbd2cc;font-size:13px;line-height:1.7;counter-increment:steps}\n.t3a .t3a-steps li:before{content:counter(steps,decimal-leading-zero);position:absolute;left:0;top:0;color:var(--mint);font-family:var(--font-plex),monospace;font-size:10px}\n.t3a .t3a-steps strong{color:#fff3df}\n.t3a .t3a-answer{display:flex;align-items:flex-start;gap:10px;margin-top:19px;padding-top:15px;border-top:1px solid rgba(168,198,183,.18);color:#cce0d5;font-size:12px;font-weight:600}\n.t3a .t3a-answer span{color:var(--mint);font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}\n.t3a .t3a-check{margin:26px 0 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n.t3a .t3a-check summary{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:16px 2px;cursor:pointer;color:#d8d1c4;font-size:13px;font-weight:600;list-style:none}\n.t3a .t3a-check summary::-webkit-details-marker{display:none}\n.t3a .t3a-check summary:after{content:\"+\";color:var(--gold);font-family:var(--font-plex),monospace;font-size:18px;font-weight:400}\n.t3a .t3a-check[open] summary:after{content:\"−\"}\n.t3a .t3a-check-body{padding:0 2px 18px;color:#abb7b5;font-size:13px;line-height:1.7}\n.t3a .t3a-check-body strong{color:var(--mint)}\n.t3a .t3a-mini-table{width:100%;margin:23px 0 27px;border-collapse:collapse;color:#c2cbc7;font-size:12px}\n.t3a .t3a-mini-table th{padding:10px 12px;border-bottom:1px solid rgba(215,177,122,.35);color:var(--gold);font-size:9px;font-weight:700;letter-spacing:.13em;text-align:left;text-transform:uppercase}\n.t3a .t3a-mini-table td{padding:12px;border-bottom:1px solid var(--line);vertical-align:top;line-height:1.6}\n.t3a .t3a-mini-table td:first-child{color:var(--paper);font-weight:600}\n.t3a .t3a-steps-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin:29px 0 32px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n.t3a .t3a-flow-item{padding:17px 15px 18px 0}\n.t3a .t3a-flow-item+.t3a-flow-item{padding-left:15px;border-left:1px solid var(--line)}\n.t3a .t3a-flow-item span{display:block;margin-bottom:6px;color:var(--gold);font-family:var(--font-plex),monospace;font-size:10px}\n.t3a .t3a-flow-item b{display:block;margin-bottom:5px;color:var(--paper);font-size:12px}\n.t3a .t3a-flow-item p{margin:0;color:#9eadaa;font-size:11px;line-height:1.6}\n.t3a .t3a-closing{position:relative;margin:0 0 70px;padding:45px 48px 41px;border-radius:18px;background:linear-gradient(115deg,#d9c19c,#b4c8ba);color:#1c2b31;overflow:hidden}\n.t3a .t3a-closing:after{content:\"E\";position:absolute;right:24px;bottom:-95px;color:rgba(24,44,47,.08);font-family:var(--font-fraunces),Georgia,serif;font-size:280px;line-height:1}\n.t3a .t3a-closing-label{position:relative;z-index:1;color:#465d5a;font-size:9px;font-weight:700;letter-spacing:.19em;text-transform:uppercase}\n.t3a .t3a-closing h2{position:relative;z-index:1;max-width:690px;margin:13px 0 12px;font-family:var(--font-fraunces),Georgia,serif;font-size:clamp(32px,4.5vw,52px);font-weight:500;letter-spacing:-.035em;line-height:1.1}\n.t3a .t3a-closing p{position:relative;z-index:1;max-width:650px;margin:0;color:#405653;font-size:14px;line-height:1.75}\n.t3a .t3a-equation-shelf{position:relative;z-index:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px 24px;margin-top:26px;padding-top:20px;border-top:1px solid rgba(28,43,49,.2)}\n.t3a .t3a-shelf-item{display:flex;justify-content:space-between;gap:12px;color:#263a3a;font-family:var(--font-plex),monospace;font-size:12px}\n.t3a .t3a-shelf-item span:last-child{color:#59716a;font-family:var(--font-figtree),Arial,sans-serif;font-size:10px}\n.t3a .t3a-footer{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:25px 0 40px;border-top:1px solid var(--line);color:#859395;font-size:10px;letter-spacing:.08em;text-transform:uppercase}\n.t3a .t3a-footer strong{color:#c9c2b4;font-weight:600}\n@media(max-width:900px){.t3a .t3a-hero{grid-template-columns:minmax(0,1fr) 260px;gap:24px;min-height:520px}.t3a .t3a-learning{grid-template-columns:175px minmax(0,1fr);gap:38px}.t3a .t3a-chapter-head{grid-template-columns:66px minmax(0,1fr)}.t3a .t3a-chapter-num{font-size:54px}.t3a .t3a-equation-shelf{grid-template-columns:1fr}}\n@media(max-width:680px){.t3a .t3a-wrap{width:min(100% - 36px,540px)}.t3a .t3a-topbar{width:calc(100% - 20px);top:8px;min-height:55px;margin-top:8px;padding:7px 8px 7px 13px}.t3a .t3a-mark{width:31px;height:31px}.t3a .t3a-brand-name{font-size:10px}.t3a .t3a-brand-sub{font-size:8px}.t3a .t3a-top-meta{gap:9px;font-size:9px}.t3a .t3a-top-meta .edition{display:none}.t3a .t3a-home-link{padding:7px 10px;font-size:10px}.t3a .t3a-hero{min-height:0;display:block;padding:80px 0 52px}.t3a .t3a-hero h1{margin:19px 0 17px;font-size:clamp(56px,15vw,82px)}.t3a .t3a-hero-deck{font-size:17px}.t3a .t3a-hero-small{font-size:12px}.t3a .t3a-hero-side{min-height:0;margin:36px auto 0;width:220px}.t3a .t3a-orbit{width:220px}.t3a .t3a-orbit-label{font-size:7px}.t3a .t3a-hero-foot{gap:12px;margin-top:24px;font-size:9px}.t3a .t3a-thesis{padding:27px 0}.t3a .t3a-thesis-grid{grid-template-columns:1fr;gap:0}.t3a .t3a-thesis-item{padding:13px 0;border-right:0;border-bottom:1px solid var(--line)}.t3a .t3a-thesis-item:last-child{border-bottom:0}.t3a .t3a-thesis-item b{font-size:20px}.t3a .t3a-learning{display:block;padding:38px 0 54px}.t3a .t3a-index{position:relative;top:auto;margin-bottom:35px;padding:0 0 17px;border-bottom:1px solid var(--line)}.t3a .t3a-index-label{margin-bottom:10px}.t3a .t3a-index nav{display:flex;gap:6px;overflow-x:auto;padding:0 0 5px;scrollbar-width:thin}.t3a .t3a-index a{flex:0 0 auto;display:flex;gap:6px;padding:7px 9px;background:rgba(255,255,255,.035);font-size:10px;white-space:nowrap}.t3a .t3a-index a span{font-size:9px}.t3a .t3a-index-note{display:none}.t3a .t3a-chapter{padding-bottom:52px;margin-bottom:50px;scroll-margin-top:80px}.t3a .t3a-chapter-head{grid-template-columns:44px minmax(0,1fr);gap:13px;margin-bottom:20px}.t3a .t3a-chapter-num{font-size:38px}.t3a .t3a-chapter h2{font-size:36px}.t3a .t3a-chapter-kicker{font-size:8px}.t3a .t3a-spec{font-size:10px}.t3a .t3a-prose{font-size:15px;line-height:1.78}.t3a .t3a-subhead{margin-top:28px;font-size:22px}.t3a .t3a-formula{padding:18px 18px;margin:22px 0}.t3a .t3a-equation{font-size:24px}.t3a .t3a-points{grid-template-columns:1fr}.t3a .t3a-point{padding:14px 0}.t3a .t3a-point+.t3a-point{padding-left:0;border-left:0;border-top:1px solid var(--line)}.t3a .t3a-figure{padding:10px 9px}.t3a .t3a-worked{padding:19px 17px}.t3a .t3a-worked h3{font-size:22px}.t3a .t3a-worked-mark{display:none}.t3a .t3a-steps-flow{grid-template-columns:repeat(2,minmax(0,1fr))}.t3a .t3a-flow-item:nth-child(3){padding-left:0;border-left:0;border-top:1px solid var(--line)}.t3a .t3a-flow-item:nth-child(4){border-top:1px solid var(--line)}.t3a .t3a-closing{padding:29px 22px 28px;margin-bottom:48px}.t3a .t3a-closing:after{right:-4px;bottom:-56px;font-size:190px}.t3a .t3a-shelf-item{font-size:11px}.t3a .t3a-footer{align-items:flex-start;flex-direction:column;gap:8px;padding-bottom:28px}}\n@media(prefers-reduced-motion:reduce){.t3a *{scroll-behavior:auto!important;transition:none!important}}\n@media print{.t3a{background:#fff!important;color:#111!important}.t3a .t3a-topbar,.t3a .t3a-index{display:none!important}.t3a .t3a-wrap{width:100%}.t3a .t3a-hero{min-height:0;padding:30px 0}.t3a .t3a-hero-side{display:none}.t3a .t3a-learning{display:block;padding-top:24px}.t3a .t3a-prose,.t3a .t3a-question,.t3a .t3a-steps li{color:#222}.t3a .t3a-chapter h2,.t3a .t3a-prose strong{color:#111}.t3a .t3a-formula,.t3a .t3a-worked,.t3a .t3a-closing{break-inside:avoid}.t3a .t3a-chapter{break-inside:auto}.t3a .t3a-footer{color:#555}}\n";

export const metadata: Metadata = {
  title: "Topic 3 Alt — Work, energy and power",
  description:
    "An independent alternate reading of WPH11 Topic 3: work done, kinetic energy, gravitational potential energy, conservation of energy, power and efficiency.",
  alternates: { canonical: "/topic-3-alt" },
  robots: { index: false, follow: true },
};

export default function TopicThreeAltPage() {
  return (
    
<main className="t3a">
  <style>{styles}</style>

  <div className="t3a-topbar">
    <a className="t3a-brand" href="/" aria-label="IAL Physics home">
      <span className="t3a-mark">φ</span>
      <span><span className="t3a-brand-name">IAL PHYSICS</span><span className="t3a-brand-sub">A different way through the subject</span></span>
    </a>
    <div className="t3a-top-meta"><span>WPH11 · Unit 1</span><span className="edition">Topic 3 Alt</span></div>
    <a className="t3a-home-link" href="/">Back to site</a>
  </div>

  <div className="t3a-wrap">
    <header className="t3a-hero">
      <div>
        <div className="t3a-eyebrow">Topic 03 · Alternate edition</div>
        <h1>Work, energy <span>&amp; power.</span></h1>
        <p className="t3a-hero-deck">A force can transfer energy. Energy can change form. Power tells us how quickly it happens. Once those ideas fit together, the equations stop feeling like a list to memorise.</p>
        <p className="t3a-hero-small">This is a fresh, independent reading of the six WPH11 statements in Topic 3. We will begin with familiar situations, build the physics underneath them, and use the mathematics when it earns its place.</p>
        <div className="t3a-hero-foot"><span><b></b> 6 specification statements</span><span><b></b> One connected idea</span><span><b></b> Worked reasoning</span></div>
      </div>
      <div className="t3a-hero-side" aria-hidden="true">
        <div className="t3a-orbit">
          <span className="t3a-orbit-dot one"></span><span className="t3a-orbit-dot two"></span><span className="t3a-orbit-dot three"></span>
          <span className="t3a-orbit-label work">Work</span><span className="t3a-orbit-label energy">Energy</span><span className="t3a-orbit-label power">Power</span>
          <div className="t3a-orbit-core">E</div>
        </div>
      </div>
    </header>

    <section className="t3a-thesis" aria-label="The central ideas">
      <div className="t3a-thesis-label">The whole topic in three sentences</div>
      <div className="t3a-thesis-grid">
        <div className="t3a-thesis-item"><b>Work is a transfer.</b><p>A force does work when it moves something along the force's direction. The transfer changes an energy store.</p></div>
        <div className="t3a-thesis-item"><b>Energy is accounted for.</b><p>It may move between kinetic, gravitational, elastic and thermal stores. It does not vanish.</p></div>
        <div className="t3a-thesis-item"><b>Power is the pace.</b><p>Two machines can transfer the same energy but take different times. The faster transfer has greater power.</p></div>
      </div>
    </section>

    <div className="t3a-learning">
      <aside className="t3a-index">
        <div className="t3a-index-label">In this chapter</div>
        <nav aria-label="Topic sections">
          <a href="#work"><span>17</span> Work done</a>
          <a href="#kinetic"><span>18</span> Kinetic energy</a>
          <a href="#gravitational"><span>19</span> Gravitational potential</a>
          <a href="#conservation"><span>20</span> Conservation</a>
          <a href="#power"><span>21</span> Power</a>
          <a href="#efficiency"><span>22</span> Efficiency</a>
          <a href="#recap"><span>∑</span> Equation shelf</a>
        </nav>
        <p className="t3a-index-note">Read it in order the first time. The later sections deliberately reuse the ideas from the earlier ones.</p>
      </aside>

      <article className="t3a-article">
        <section className="t3a-chapter" id="work">
          <div className="t3a-chapter-head">
            <div className="t3a-chapter-num">17</div>
            <div><div className="t3a-chapter-kicker">The beginning · A force transfers energy</div><h2>Work done</h2><p className="t3a-spec">Specification: use the equation for work, including when the force is not along the line of motion.</p></div>
          </div>

          <div className="t3a-prose">
            <p>Imagine pulling a suitcase across an airport floor. Your arm exerts a force, and the suitcase moves. You get tired because energy has been transferred from your body's chemical stores to the moving suitcase and to the surroundings.</p>
            <p>Physics gives that transfer a name: <strong>work done</strong>. A force does work when it acts through a displacement. A large force is not enough on its own. A force on a stationary object may change nothing about its position, so that force has done no work on the object.</p>
            <p>There is one detail that matters whenever the force is angled: <strong>only the part of the force in the direction of the displacement contributes to the work</strong>.</p>
          </div>

          <div className="t3a-formula">
            <span className="t3a-formula-label">The equation</span>
            <span className="t3a-equation">ΔW = FΔs</span>
            <p>Use this when the force is along the displacement. Work is measured in joules (J), and 1 J = 1 N m.</p>
            <span className="t3a-eq-secondary">For a force at an angle: &nbsp; ΔW = FΔs cos θ</span>
            <p>θ is the angle between the force and the displacement, not necessarily the angle the object makes with the ground.</p>
          </div>

          <h3 className="t3a-subhead">Why does the cosine appear?</h3>
          <div className="t3a-prose">
            <p>Picture the rope pulling the suitcase upwards as well as forwards. The suitcase only travels horizontally. The upward part of the pull changes the vertical force balance, but it does not move the suitcase upwards. That part therefore transfers no energy through the suitcase's horizontal displacement.</p>
            <p>Resolve the tension into two components. The horizontal component is <strong>F cos θ</strong>. That is the component that acts along the motion, so it is the one used in the work calculation.</p>
          </div>

          <figure className="t3a-figure">
            <svg viewBox="0 0 680 270" role="img" aria-label="A box pulled horizontally by a rope at an angle. The horizontal component of the tension is shown along the displacement.">
              <defs><marker id="t3a-arrow-dark" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#31444a" strokeWidth="1.2"/></marker><marker id="t3a-arrow-gold" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#b07842" strokeWidth="1.5"/></marker></defs>
              <path d="M38 208 H640" stroke="#89938d" strokeWidth="2"/>
              <path d="M38 213 H640" stroke="#b7b2a6" strokeWidth="1" strokeDasharray="3 6"/>
              <rect x="270" y="157" width="104" height="50" rx="7" fill="#c5bba8" stroke="#485b60" strokeWidth="1.5"/>
              <circle cx="294" cy="211" r="5" fill="#65777a"/><circle cx="350" cy="211" r="5" fill="#65777a"/>
              <path d="M322 169 L505 55" stroke="#31444a" strokeWidth="3" markerEnd="url(#t3a-arrow-dark)"/>
              <path d="M322 169 L505 169" stroke="#b07842" strokeWidth="3" markerEnd="url(#t3a-arrow-gold)"/>
              <path d="M505 55 V169" stroke="#7b9290" strokeWidth="1.7" strokeDasharray="5 5"/>
              <path d="M382 169 A60 60 0 0 0 373 137" fill="none" stroke="#b07842" strokeWidth="2"/>
              <text x="421" y="92" fill="#263b42" fontSize="16" fontWeight="700">Tension, F</text>
              <text x="421" y="192" fill="#a36c3c" fontSize="15" fontWeight="700">F cos θ</text>
              <text x="385" y="145" fill="#a36c3c" fontSize="14">θ</text>
              <text x="432" y="239" fill="#485b60" fontSize="13">Displacement, Δs</text>
              <path d="M270 242 H520" stroke="#485b60" strokeWidth="1.5" markerEnd="url(#t3a-arrow-dark)"/>
              <text x="322" y="145" fill="#485b60" fontSize="12">Box</text>
            </svg>
            <figcaption>Only the horizontal component of the tension does work during a horizontal displacement.</figcaption>
          </figure>

          <div className="t3a-points">
            <div className="t3a-point"><b>Along the motion</b><p>θ = 0°. cos θ = 1, so the full force contributes. Work done is positive.</p></div>
            <div className="t3a-point"><b>Against the motion</b><p>θ = 180°. The force removes energy from the object's motion. Work done by that force is negative.</p></div>
            <div className="t3a-point"><b>At right angles</b><p>θ = 90°. cos θ = 0, so the force does no work through that displacement.</p></div>
          </div>

          <div className="t3a-worked">
            <div className="t3a-worked-top"><span className="t3a-worked-label">Worked example · angled force</span><span className="t3a-worked-mark">Method, then result</span></div>
            <h3>A box pulled by a rope</h3>
            <p className="t3a-question">A 30 N tension pulls a box 5.0 m along level ground. The rope is inclined at 40° to the horizontal. Find the work done by the tension.</p>
            <ol className="t3a-steps">
              <li>The displacement is horizontal, so resolve the tension horizontally. The component along the motion is <strong>30 cos 40° N</strong>.</li>
              <li>Use the angled-force equation: <strong>ΔW = FΔs cos θ</strong>.</li>
              <li>Substitute: <strong>ΔW = 30 × 5.0 × cos 40° = 114.9 J</strong>.</li>
            </ol>
            <div className="t3a-answer"><span>Answer</span> About 115 J. The full 30 N does not act along the box's displacement.</div>
          </div>

          <h3 className="t3a-subhead">A hill introduces a second distance</h3>
          <div className="t3a-prose">
            <p>When a cyclist climbs a slope, the distance travelled is measured along the slope. But the increase in gravitational potential energy depends on the vertical height gained. Those are different distances.</p>
            <p>Suppose the cyclist and bicycle have a combined mass of 90 kg. The cyclist pushes with a 150 N force along a 215 m slope inclined at 4°. The work done by the cyclist is 150 × 215 = <strong>32.3 kJ</strong>. The vertical rise is 215 sin 4° = 15.0 m, so the gravitational potential energy increases by about <strong>13.2 kJ</strong>. The remaining 19.0 kJ is transferred against resistance, assuming those are the only two energy changes.</p>
            <p>Notice the two distances have two different jobs: use the slope distance for work by the cyclist, and the vertical height for the gravitational energy change.</p>
          </div>

          <details className="t3a-check">
            <summary>Quick check: a force acts sideways while a trolley moves forwards. How much work does that force do?</summary>
            <div className="t3a-check-body">The force is perpendicular to the displacement, so θ = 90° and cos 90° = 0. <strong>The work done is zero.</strong> The force may still change the direction of the trolley's motion, but it does not transfer energy through that instant's displacement.</div>
          </details>
        </section>

        <section className="t3a-chapter" id="kinetic">
          <div className="t3a-chapter-head">
            <div className="t3a-chapter-num">18</div>
            <div><div className="t3a-chapter-kicker">Energy of movement</div><h2>Kinetic energy</h2><p className="t3a-spec">Specification: use the equation for the kinetic energy of a body.</p></div>
          </div>

          <div className="t3a-prose">
            <p>A moving object has energy because it is moving. A fast-moving truck can do more damage in a collision than the same truck moving slowly. A tennis ball travelling quickly can knock something over that a gently thrown ball would barely move.</p>
            <p>That energy is called <strong>kinetic energy</strong>. It depends on two things: how much mass is moving and how fast that mass is moving. Speed has the stronger effect because it is squared.</p>
          </div>

          <div className="t3a-formula">
            <span className="t3a-formula-label">Kinetic energy</span>
            <span className="t3a-equation">Eₖ = ½mv²</span>
            <p>Mass m is in kilograms, speed v is in metres per second, and kinetic energy is in joules. Kinetic energy is a scalar, so it has no direction.</p>
            <span className="t3a-eq-secondary">Rearranged: &nbsp; v = √(2Eₖ ÷ m)</span>
            <p>This form is useful when a question gives you energy and mass but asks for speed.</p>
          </div>

          <h3 className="t3a-subhead">Why speed matters so much</h3>
          <div className="t3a-prose">
            <p>Keep the mass the same and double the speed. The square in the equation becomes 2², so the kinetic energy becomes four times as large. Halve the speed and the kinetic energy falls to one quarter.</p>
            <p>To double the kinetic energy, you do not need to double the speed. You need to multiply the speed by √2, which is about 1.41.</p>
          </div>

          <div className="t3a-points">
            <div className="t3a-point"><b>Double the speed</b><p>v becomes 2v. Kinetic energy becomes 4Eₖ.</p></div>
            <div className="t3a-point"><b>Double the mass</b><p>m becomes 2m. Kinetic energy becomes 2Eₖ.</p></div>
            <div className="t3a-point"><b>Same kinetic energy</b><p>A heavier object must move more slowly; speed varies with 1 ÷ √m.</p></div>
          </div>

          <div className="t3a-worked">
            <div className="t3a-worked-top"><span className="t3a-worked-label">Worked example · a moving car</span><span className="t3a-worked-mark">Watch the square</span></div>
            <h3>How much energy is in the motion?</h3>
            <p className="t3a-question">A car has a mass of 1 200 kg and travels at 20 m s⁻¹. Calculate its kinetic energy. Then find the kinetic energy when its speed is 40 m s⁻¹.</p>
            <ol className="t3a-steps">
              <li>At 20 m s⁻¹: <strong>Eₖ = ½ × 1 200 × 20² = 240 000 J</strong>, or 240 kJ.</li>
              <li>At 40 m s⁻¹: <strong>Eₖ = ½ × 1 200 × 40² = 960 000 J</strong>, or 960 kJ.</li>
              <li>The speed doubled, but the kinetic energy became four times as large. The result follows directly from v².</li>
            </ol>
            <div className="t3a-answer"><span>Answer</span> 240 kJ at 20 m s⁻¹; 960 kJ at 40 m s⁻¹.</div>
          </div>

          <details className="t3a-check">
            <summary>Quick check: if the kinetic energy becomes nine times larger, what happens to the speed?</summary>
            <div className="t3a-check-body">The speed is proportional to the square root of kinetic energy when mass is fixed. √9 = 3, so <strong>the speed triples</strong>.</div>
          </details>
        </section>

        <section className="t3a-chapter" id="gravitational">
          <div className="t3a-chapter-head">
            <div className="t3a-chapter-num">19</div>
            <div><div className="t3a-chapter-kicker">Energy of position</div><h2>Gravitational potential energy</h2><p className="t3a-spec">Specification: use the change in gravitational potential energy near the Earth's surface.</p></div>
          </div>

          <div className="t3a-prose">
            <p>Lift a book from the floor onto a shelf. You have to do work against its weight. The book is now higher, and it has more gravitational potential energy than it had before.</p>
            <p>Near the Earth's surface, the gravitational field strength is approximately constant. That makes the energy change straightforward: it depends on the mass, the field strength and the <strong>vertical change in height</strong>.</p>
          </div>

          <div className="t3a-formula">
            <span className="t3a-formula-label">Change in gravitational potential energy</span>
            <span className="t3a-equation">ΔEₚ = mgΔh</span>
            <p>Use the vertical height change Δh. A longer path up a ramp does not automatically mean a larger gain in gravitational potential energy.</p>
          </div>

          <div className="t3a-prose">
            <p>If the book rises by 2 m, use 2 m. If it is carried up a winding staircase that covers 12 m of walking distance but rises by only 2 m, the gravitational energy change is still based on 2 m. The route can affect the work done against friction, but not the gravitational energy change between the same two heights.</p>
            <p>For a slope of length L at angle θ to the horizontal, the vertical rise is <strong>Δh = L sin θ</strong>. That is the geometry step to make before using mgΔh.</p>
          </div>

          <figure className="t3a-figure">
            <svg viewBox="0 0 680 245" role="img" aria-label="An inclined ramp with slope length L and vertical height change delta h marked separately.">
              <defs><marker id="t3a-arrow-hill" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#a36c3c" strokeWidth="1.4"/></marker></defs>
              <path d="M105 196 H548 V55" fill="none" stroke="#8b9890" strokeWidth="2"/>
              <path d="M105 196 L548 55" stroke="#a36c3c" strokeWidth="4" strokeLinecap="round"/>
              <path d="M548 55 V196" stroke="#a36c3c" strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#t3a-arrow-hill)"/>
              <path d="M510 196 V184 H522" fill="none" stroke="#586a6a" strokeWidth="1.4"/>
              <path d="M170 196 A65 65 0 0 0 168 176" fill="none" stroke="#586a6a" strokeWidth="1.5"/>
              <text x="315" y="105" fill="#263b42" fontSize="16" fontWeight="700">Slope distance, L</text>
              <text x="565" y="125" fill="#a36c3c" fontSize="14" fontWeight="700">Δh</text>
              <text x="177" y="183" fill="#586a6a" fontSize="13">θ</text>
              <text x="111" y="222" fill="#586a6a" fontSize="12">Horizontal</text>
              <text x="548" y="42" fill="#263b42" fontSize="12" textAnchor="middle">Top</text>
            </svg>
            <figcaption>The slope length is L; the vertical height change is L sin θ. They are not interchangeable.</figcaption>
          </figure>

          <div className="t3a-worked">
            <div className="t3a-worked-top"><span className="t3a-worked-label">Worked example · climbing a slope</span><span className="t3a-worked-mark">Geometry first</span></div>
            <h3>Find the height before the energy</h3>
            <p className="t3a-question">A 90 kg cyclist and bicycle travel 215 m up a slope at 4.0° to the horizontal. Find the increase in gravitational potential energy.</p>
            <ol className="t3a-steps">
              <li>Find the vertical rise: <strong>Δh = 215 sin 4.0° = 15.0 m</strong>.</li>
              <li>Use the gravitational energy equation: <strong>ΔEₚ = 90 × 9.81 × 15.0</strong>.</li>
              <li>The increase is <strong>1.32 × 10⁴ J</strong>, or about 13.2 kJ.</li>
            </ol>
            <div className="t3a-answer"><span>Answer</span> 13.2 kJ. Using 215 m directly would treat the entire slope as vertical.</div>
          </div>

          <div className="t3a-note"><strong>Keep the sign in mind.</strong> Raising an object increases its gravitational potential energy. Lowering it decreases that store. The equation gives the change; the direction of the height change tells you whether the change is positive or negative.</div>

          <details className="t3a-check">
            <summary>Quick check: two routes reach the same balcony. One is a long ramp and the other is a short staircase. Which route gives the greater gain in gravitational potential energy?</summary>
            <div className="t3a-check-body">Neither. The final vertical height is the same, so <strong>the gravitational potential energy gain is the same</strong>. The work done against friction or other resistive forces may differ.</div>
          </details>
        </section>

        <section className="t3a-chapter" id="conservation">
          <div className="t3a-chapter-head">
            <div className="t3a-chapter-num">20</div>
            <div><div className="t3a-chapter-kicker">The accounting rule</div><h2>Conservation of energy</h2><p className="t3a-spec">Specification: apply conservation of energy, including work, gravitational potential energy and kinetic energy.</p></div>
          </div>

          <div className="t3a-prose">
            <p>Energy accounting is the thread that joins this topic together. When a moving object slows down, its kinetic energy has not simply disappeared. When a lift rises, the motor's input energy has not all become gravitational potential energy. Some may have warmed the motor, the cables and the surroundings.</p>
            <p>The principle is simple: <strong>energy cannot be created or destroyed</strong>. It can be transferred between stores and spread into the surroundings. A calculation works when every important transfer has been accounted for.</p>
            <p>That last sentence matters. Before choosing an equation, decide which object or system you are following, what energy it starts with, and where that energy ends up.</p>
          </div>

          <div className="t3a-formula">
            <span className="t3a-formula-label">A useful way to think about it</span>
            <span className="t3a-equation">Energy in = useful energy out + dissipated energy</span>
            <p>For a frictionless drop from rest, the loss of gravitational potential energy becomes kinetic energy:</p>
            <span className="t3a-eq-secondary">mgΔh = ½mv²</span>
          </div>

          <h3 className="t3a-subhead">A child on a slide</h3>
          <div className="t3a-prose">
            <p>A child starts from rest at the top of a smooth slide. As the child descends, their height decreases, so gravitational potential energy decreases. Their speed rises, so kinetic energy increases.</p>
            <p>The slide may curve. That means the acceleration can change as the child moves, which makes the constant-acceleration equations unsuitable for finding the maximum speed. Energy accounting does not need the acceleration to stay constant. It only needs the energy changes between the start and end points.</p>
          </div>

          <div className="t3a-worked">
            <div className="t3a-worked-top"><span className="t3a-worked-label">Worked example · conservation in action</span><span className="t3a-worked-mark">The path can curve</span></div>
            <h3>How fast at the bottom?</h3>
            <p className="t3a-question">A 24 kg child starts from rest at the top of a slide. The vertical height is 1.7 m and resistive forces are ignored. Find the speed at the bottom.</p>
            <ol className="t3a-steps">
              <li>At the top, the child has gravitational potential energy but no kinetic energy. At the bottom, the lost gravitational potential energy has become kinetic energy.</li>
              <li>Equate the changes: <strong>mgΔh = ½mv²</strong>. The mass appears on both sides and cancels.</li>
              <li>Rearrange: <strong>v = √(2gΔh) = √(2 × 9.81 × 1.7)</strong>.</li>
              <li>The speed is <strong>5.77 m s⁻¹</strong>, which rounds to 5.8 m s⁻¹.</li>
            </ol>
            <div className="t3a-answer"><span>Answer</span> 5.8 m s⁻¹. The mass and the length or shape of the slide do not affect this ideal final speed.</div>
          </div>

          <h3 className="t3a-subhead">What changes when resistance is present?</h3>
          <div className="t3a-prose">
            <p>Now imagine a skydiver. At first, the skydiver speeds up. Gravitational potential energy decreases while kinetic energy increases. At the same time, air resistance does work, transferring energy to the thermal stores of the air and the skydiver's equipment.</p>
            <p>Eventually the skydiver reaches terminal velocity. The speed is then constant, so the kinetic energy is no longer increasing. Gravitational potential energy continues to decrease, and the energy being lost from that store is transferred to the surroundings by work done against air resistance.</p>
            <p>That is a much better explanation than saying the energy is "used up". It tells us exactly which store is decreasing and where the energy goes.</p>
          </div>

          <div className="t3a-steps-flow">
            <div className="t3a-flow-item"><span>01 · Start</span><b>GPE is high</b><p>The skydiver is high above the ground and begins with little kinetic energy.</p></div>
            <div className="t3a-flow-item"><span>02 · Falling</span><b>KE increases</b><p>Speed rises while gravitational potential energy falls.</p></div>
            <div className="t3a-flow-item"><span>03 · Terminal</span><b>KE is constant</b><p>Drag balances weight, so speed no longer increases.</p></div>
            <div className="t3a-flow-item"><span>04 · Transfer</span><b>Energy dissipates</b><p>Work against drag transfers energy to the surroundings.</p></div>
          </div>

          <h3 className="t3a-subhead">The lift and its counterweight</h3>
          <div className="t3a-prose">
            <p>A lift rises while a counterweight descends. The descending counterweight loses gravitational potential energy, and that transfer helps raise the lift. The motor therefore does less work than it would have done if it had to lift the whole mass without assistance.</p>
            <p>For a lift and counterweight that move through the same vertical distance, calculate both gravitational energy changes. The motor supplies the difference, provided resistive losses are negligible. If the system is not ideal, include the energy dissipated as well.</p>
          </div>

          <details className="t3a-check">
            <summary>Quick check: at terminal velocity, is the skydiver's gravitational potential energy still decreasing?</summary>
            <div className="t3a-check-body">Yes. The skydiver is still falling, so height continues to decrease. The kinetic energy is constant because speed is constant. <strong>The lost gravitational potential energy is transferred to the surroundings by work against air resistance.</strong></div>
          </details>
        </section>

        <section className="t3a-chapter" id="power">
          <div className="t3a-chapter-head">
            <div className="t3a-chapter-num">21</div>
            <div><div className="t3a-chapter-kicker">How quickly the transfer happens</div><h2>Power</h2><p className="t3a-spec">Specification: use the equations relating power, time, energy transferred and work done.</p></div>
          </div>

          <div className="t3a-prose">
            <p>Two cranes can lift the same container through the same height. Both transfer the same amount of gravitational potential energy to it. But if one crane takes half the time, it is doing the job at twice the rate.</p>
            <p>That rate is <strong>power</strong>. Work and energy tell us how much transfer has happened. Power tells us how quickly it happens.</p>
          </div>

          <div className="t3a-formula">
            <span className="t3a-formula-label">Power</span>
            <span className="t3a-equation">P = E ÷ t = W ÷ t</span>
            <p>Power is measured in watts. 1 W = 1 J s⁻¹. A machine transferring 500 J every second has a power of 500 W.</p>
            <span className="t3a-eq-secondary">For a force along the motion: &nbsp; P = Fv</span>
            <p>This follows from P = W ÷ t, with W = Fs and s ÷ t = v.</p>
          </div>

          <div className="t3a-prose">
            <p>Be careful not to confuse power with energy. A powerful motor does not necessarily transfer more energy overall; it transfers energy more quickly. A small motor can do the same total work as a large motor if you give it more time.</p>
            <p>The equation P = Fv is especially useful when an object moves at a known speed under a driving force. At constant speed, the driving force balances the resistive force, so the motor's power is the rate at which it does work against that resistance.</p>
          </div>

          <div className="t3a-worked">
            <div className="t3a-worked-top"><span className="t3a-worked-label">Worked example · a motorboat</span><span className="t3a-worked-mark">Rate, not stored energy</span></div>
            <h3>Power at terminal speed</h3>
            <p className="t3a-question">A boat's engine provides a horizontal driving force of 5.5 kN. At terminal speed the boat travels at 4.8 m s⁻¹. Find the engine's output power.</p>
            <ol className="t3a-steps">
              <li>Convert the force: <strong>5.5 kN = 5 500 N</strong>.</li>
              <li>The engine's force acts along the direction of travel, so use <strong>P = Fv</strong>.</li>
              <li><strong>P = 5 500 × 4.8 = 26 400 W</strong>.</li>
            </ol>
            <div className="t3a-answer"><span>Answer</span> 2.64 × 10⁴ W, or 26.4 kW. The kinetic energy is not what the question is asking for.</div>
          </div>

          <h3 className="t3a-subhead">Average power over repeated actions</h3>
          <div className="t3a-prose">
            <p>An exercise machine lifts a 150 N weight by 0.25 m on each pull. A person completes 90 pulls in 120 s. The work on one pull is 150 × 0.25 = 37.5 J, so the total work is 90 × 37.5 = 3 375 J.</p>
            <p>Average power is the total work divided by the total time: 3 375 ÷ 120 = <strong>28.1 W</strong>. A display reading 35 W would not agree with those figures.</p>
          </div>

          <div className="t3a-note"><strong>A useful question to ask:</strong> Is the problem asking how much energy was transferred, or how quickly it was transferred? If time appears in the question and a rate is being requested, power is probably the quantity you need.</div>

          <details className="t3a-check">
            <summary>Quick check: a motor transfers 12 kJ in 4.0 s. What is its average power?</summary>
            <div className="t3a-check-body">Convert 12 kJ to 12 000 J, then divide by time: P = 12 000 ÷ 4.0. <strong>The average power is 3 000 W, or 3.0 kW.</strong></div>
          </details>
        </section>

        <section className="t3a-chapter" id="efficiency">
          <div className="t3a-chapter-head">
            <div className="t3a-chapter-num">22</div>
            <div><div className="t3a-chapter-kicker">How much of the input is useful?</div><h2>Efficiency</h2><p className="t3a-spec">Specification: use efficiency as a ratio of useful energy output to total energy input, or useful power output to total power input.</p></div>
          </div>

          <div className="t3a-prose">
            <p>A motor takes in electrical energy. Some of that energy raises the load, which is the job we wanted the motor to do. Some warms the motor and the surrounding air. The motor has not failed to conserve energy; it has transferred some of the input in ways that are not useful for lifting the load.</p>
            <p>Efficiency compares the useful part of the output with the total input. It tells us what fraction of the input achieves the intended job.</p>
          </div>

          <div className="t3a-formula">
            <span className="t3a-formula-label">Efficiency as an energy ratio</span>
            <span className="t3a-equation">η = useful energy output ÷ total energy input</span>
            <span className="t3a-eq-secondary">Or, using power: &nbsp; η = useful power output ÷ total power input</span>
            <p>Efficiency has no unit. Write it as a decimal or multiply by 100 to give a percentage.</p>
          </div>

          <div className="t3a-prose">
            <p>For a motor that takes in 600 J and transfers 420 J usefully to a load, the efficiency is 420 ÷ 600 = 0.70, or 70%. The remaining 180 J is transferred in less useful ways, such as heating and sound.</p>
            <p>For a real device, efficiency cannot exceed 1 (100%). An answer above 100% usually means the input and output have been mixed up, or one part of the energy accounting has been missed.</p>
          </div>

          <h3 className="t3a-subhead">Work backwards when the input is unknown</h3>
          <div className="t3a-prose">
            <p>The ratio can be rearranged. If you know the useful output and the efficiency, divide the output by the efficiency to find the total input. Do not multiply by the efficiency: that would make the input smaller than the useful output.</p>
            <p>It also helps to separate gross input from useful output. If a power station produces several streams of useful output and wastes some energy, its total input is the useful output plus the wasted energy.</p>
          </div>

          <div className="t3a-worked">
            <div className="t3a-worked-top"><span className="t3a-worked-label">Worked example · regenerative braking</span><span className="t3a-worked-mark">Identify the true input</span></div>
            <h3>How much reaches the battery?</h3>
            <p className="t3a-question">An electric car of mass 1 800 kg travels at 14 m s⁻¹ up a hill. It brakes to a stop while rising 0.76 m. During braking, 45 kJ is stored in the battery. Find the efficiency of the energy transfer into the battery.</p>
            <ol className="t3a-steps">
              <li>First find the kinetic energy lost: <strong>½ × 1 800 × 14² = 176 400 J</strong>.</li>
              <li>Some of that energy also raises the car: <strong>ΔEₚ = 1 800 × 9.81 × 0.76 = 13 414 J</strong>.</li>
              <li>The energy available from braking after allowing for the height gain is <strong>176 400 − 13 414 = 162 986 J</strong>, about 163 kJ.</li>
              <li>Efficiency = useful energy output ÷ total energy input: <strong>45 000 ÷ 162 986 = 0.276</strong>.</li>
            </ol>
            <div className="t3a-answer"><span>Answer</span> 0.28, or 28%. The rise in gravitational potential energy must be accounted for before calculating the ratio.</div>
          </div>

          <table className="t3a-mini-table">
            <thead><tr><th>What you know</th><th>What to do</th></tr></thead>
            <tbody>
              <tr><td>Useful output and efficiency</td><td>Total input = useful output ÷ efficiency.</td></tr>
              <tr><td>Total input and efficiency</td><td>Useful output = efficiency × total input.</td></tr>
              <tr><td>Total input and useful output</td><td>Wasted energy = total input − useful output.</td></tr>
              <tr><td>Efficiency as a percentage</td><td>Divide by 100 before using it in a calculation.</td></tr>
            </tbody>
          </table>

          <details className="t3a-check">
            <summary>Quick check: a lamp takes 80 J of electrical energy and transfers 12 J as light. What is its efficiency?</summary>
            <div className="t3a-check-body">Efficiency = 12 ÷ 80 = 0.15. <strong>The efficiency is 15%.</strong> The remaining 68 J is transferred to the surroundings, mainly as thermal energy.</div>
          </details>
        </section>

        <section className="t3a-closing" id="recap">
          <div className="t3a-closing-label">Keep this mental model</div>
          <h2>Follow the transfer. The equations will tell you the amount.</h2>
          <p>Start with the force and displacement when the question is about work. Track the energy stores when something speeds up, slows down or changes height. Divide by time when the question asks for a rate. Compare useful output with total input when it asks about efficiency.</p>
          <div className="t3a-equation-shelf">
            <div className="t3a-shelf-item"><span>ΔW = FΔs</span><span>work</span></div>
            <div className="t3a-shelf-item"><span>ΔW = FΔs cos θ</span><span>angled force</span></div>
            <div className="t3a-shelf-item"><span>Eₖ = ½mv²</span><span>kinetic</span></div>
            <div className="t3a-shelf-item"><span>ΔEₚ = mgΔh</span><span>gravitational</span></div>
            <div className="t3a-shelf-item"><span>P = E ÷ t = W ÷ t</span><span>power</span></div>
            <div className="t3a-shelf-item"><span>P = Fv</span><span>power at speed v</span></div>
            <div className="t3a-shelf-item"><span>η = useful output ÷ total input</span><span>efficiency</span></div>
            <div className="t3a-shelf-item"><span>Energy in = out + dissipated</span><span>accounting</span></div>
          </div>
        </section>
      </article>
    </div>

    <footer className="t3a-footer">
      <span><strong>IAL PHYSICS</strong> · WPH11 · Topic 3 Alt</span>
      <span>An independent alternate reading · Original revision notes unchanged</span>
    </footer>
  </div>
</main>

  );
}
