(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function o(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(n){if(n.ep)return;n.ep=!0;const a=o(n);fetch(n.href,a)}})();const Fn="modulepreload",_n=function(e,t){return new URL(e,t).href},$o={},Zn=function(t,o,r){let n=Promise.resolve();if(o&&o.length>0){const l=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),z=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));n=Promise.allSettled(o.map(T=>{if(T=_n(T,r),T in $o)return;$o[T]=!0;const g=T.endsWith(".css"),i=g?'[rel="stylesheet"]':"";if(!!r)for(let F=l.length-1;F>=0;F--){const D=l[F];if(D.href===T&&(!g||D.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${T}"]${i}`))return;const E=document.createElement("link");if(E.rel=g?"stylesheet":Fn,g||(E.as="script"),E.crossOrigin="",E.href=T,z&&E.setAttribute("nonce",z),document.head.appendChild(E),g)return new Promise((F,D)=>{E.addEventListener("load",F),E.addEventListener("error",()=>D(new Error(`Unable to preload CSS for ${T}`)))})}))}function a(l){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=l,window.dispatchEvent(h),!h.defaultPrevented)throw l}return n.then(l=>{for(const h of l||[])h.status==="rejected"&&a(h.reason);return t().catch(a)})},At=180,sn=22,Do=4.44,cn=7.1,ln=e=>Math.max(.39,Math.min(1,Math.sqrt(40/e)));function eo(e,t,o=!1,r=0){const n=Math.max(1,Math.ceil(Math.sqrt(25+e*.5)-5)),a=Math.max(0,Math.log2(e/At)),l=o?7.25:cn,h=o?Math.min(15,6+a*1.4):Math.min(19,9+a*1.66);return{count:e,rows:n,width:l,depth:h,x:o?t:t*3,z:o?r+4.8:-h*.43}}function fn(e,t){const o=Math.floor(Math.sqrt(25+t*.5)-5),n=(t-2*o*(o+10)+.5)/(22+4*o),a=Math.log(1+(o+.5)/6)/Math.log(1+e.rows/6);return{x:e.x+(n-.5)*e.width,z:e.z+a*e.depth,height:Math.min(1.81,2.18*e.width/(22+4*o))}}const Dn=`#version 300 es
precision highp float;
precision highp int;
uniform vec3 eye,lens,base,layoutSize,clock;
out vec4 style;
void main(){
 int id=gl_VertexID;
 float i=float(id);
 float row=floor(sqrt(25.+i*.5)-5.);
 float col=i-2.*row*(row+10.);
 float cols=22.+4.*row;
 float salt=fract(float((uint(id)*2654435761u)>>8u)/16777216.);
 float v=log(1.+(row+.5)/6.)/layoutSize.z;
 float u=(col+.5+.32*(salt-.5))/cols;
 float cell=layoutSize.x/cols;
 float phase=clock.x*13.+salt*6.283;
 float stride=cell>.018?sin(phase):0.;
 float x=base.x+(u-.5)*layoutSize.x*(.95+.045*sin(v*9.+clock.x*2.))
       +cell*.08*stride;
 float z=base.y+v*layoutSize.y+cell*.36*(fract(salt*17.)-.5);
 z+=cell*.65*sin(col*1.72+row*2.15+clock.x*1.4);
 z-=smoothstep(.72,1.,v)*layoutSize.y*(.36*(u-.5)*(u-.5)+.026*sin(26.*u+clock.x*2.));
 float h=min(1.81,cell*2.18);
 float y=h*(.48+.034*abs(stride));
 float fusion=clock.y;
 if(fusion>0.){
   float t=clamp(fusion-i/base.z*2.86,0.,1.);
   if(t>=1.){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;style=vec4(0.);return;}
   float a=t*t*(3.-2.*t),theta=salt*6.283+t*5.2;
   vec2 spin=vec2(cos(theta),sin(theta));
   vec2 p=mix(vec2(x,z),vec2(0.,9.),a)+spin*(sin(a*3.14159)*6.8+1.6*a);
   x=p.x;z=p.y;y+=a*(.3+17.*i/base.z)+sin(a*3.14159)*2.8;
   h*=1.-.7*a;
 }
 vec3 delta=vec3(x,y,z)-eye;
 float c=cos(lens.x),s=sin(lens.x),d=c*delta.z-s*delta.y;
 vec2 p=vec2(delta.x,c*delta.y+s*delta.z);
 vec2 frame=mat2(cos(lens.z),sin(lens.z),-sin(lens.z),cos(lens.z))*p;
 gl_Position=vec4(vec2(1.32,1.76)*lens.y*frame,1.001*d-.2,d);
 float size=h*clock.z*.88*lens.y/d;
 gl_PointSize=max(1.,size);
 style=vec4(salt,stride,size,v);
}`,Nn=`#version 300 es
precision highp float;
in vec4 style;
uniform vec3 clock;
uniform float hostile;
out vec4 pixel;
void main(){
 float salt=style.x, stride=style.y, size=style.z;
 vec3 suit=vec3(.112,.107,.144);
 vec3 cloth=mix(vec3(.16,.154,.18),vec3(.57,.38,.223),salt*salt);
 if(hostile>.5)cloth=mix(vec3(.36,.06,.053),vec3(.9,.2,.08),salt);
 vec3 color=cloth;
 if(size>3.){
   vec2 p=gl_PointCoord;
   float x=p.x-.5,y=p.y;
   float ax=abs(x);
   if(y<.205){
     vec2 q=vec2(x,(y-.119)*.82);
     if(length(q)>.094)discard;
     color=length(q)>.076?vec3(.82,.59,.35):suit;
     if(hostile>.5&&y>.112&&y<.156)color=vec3(1.,.28,.05);
   }else if(y<.65){
     float w=.17+.022*sin(14.*y)+.03*stride*sign(x);
     if(ax>w)discard;
     if(ax>.13)color=suit;
     else color=cloth*(.83+.18*cos(x*54.));
     if(y<.257)color+=vec3(.24,.17,.08);
     if(ax>.105&&ax<.118)color+=.15;
     if(y>.53&&y<.575)color*=.48;
    if(hostile<=.5 && ax<.105+.14*(y-.21)){
      color=cloth*(.83+.18*cos(x*62.+stride));
      if(abs(x-.06)<.026) color*=.57;
      if(y<.3)color+=vec3(.14,.11,.08);
    }
   }else{
     float leg=sign(x)*stride;
     if(y>.88+.11*leg||abs(ax-.064)>.05)discard;
     color=suit*(.98+.24*leg);
   }
 }else if(size>1.8&&abs(gl_PointCoord.x-.5)>.32)discard;
 color=mix(color,vec3(.75,.49,.28),style.w*.19);
 if(clock.y>0.)color=mix(color,salt>.33?vec3(.35,.91,1.):vec3(1.,.74,.26),.64);
 pixel=vec4(color,1.);
}`;function Un(e,t,o){const r=e.createProgram();for(const[f,E]of[[e.VERTEX_SHADER,Dn],[e.FRAGMENT_SHADER,Nn]]){const F=e.createShader(f);if(e.shaderSource(F,E),e.compileShader(F),!e.getShaderParameter(F,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(F)||"Crowd shader");e.attachShader(r,F)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)||"Crowd link");const n=e.createVertexArray(),a=f=>e.getUniformLocation(r,f),l=a("eye"),h=a("lens"),z=a("base"),T=a("layoutSize"),g=a("clock"),i=a("hostile");return(f,E,F,D,X)=>{if(!f.count||X>=3.86)return;e.useProgram(r),e.bindVertexArray(n),e.uniform3f(l,F.x,F.y,F.z),e.uniform3f(h,F.pitch,F.zoom,F.roll),e.uniform3f(z,f.x,f.z,f.count),e.uniform3f(T,f.width,f.depth,Math.log(1+f.rows/6)),e.uniform3f(g,D,X,o),e.uniform1f(i,E?1:0);const Q=E||X>0?0:Math.min(sn,f.count);e.drawArrays(e.POINTS,Q,f.count-Q),e.useProgram(t)}}const Eo=["Příliv","Rozžhavená soutěska","Oko bouře"],jn=[[["×5","+120"],["+80","×2"],["×3","+180"],270,["÷2","−110"],["×2","+260"],["+350","−120"],720,["+400","×2"],["÷3","−420"],["+320","+500"],1250,["×2","+750"],["−900","÷2"],["+920","+640"],3200],[["+160","×6"],["×3","+270"],["−80","÷2"],360,["+380","×2"],["+320","+410"],["×2","−200"],990,["÷2","−660"],["+630","×2"],["−400","÷3"],1620,["+940","×2"],["÷2","−790"],["+730","+990"],4200],[["×8","+120"],["+300","×3"],["×2","+390"],660,["÷2","−330"],["+620","×2"],["+440","+350"],1320,["−470","÷2"],["×3","+990"],["÷2","−880"],2400,["×2","+980"],["−790","÷2"],["+980","+740"],5550]];function Cn(){return{shields:0,dodges:0,beat:0,side:1,boost:0,chain:0,bursts:[]}}const ao=e=>e%4===2?[1,-1,-1,1][Math.floor(e/4)%4]:0,Bt=e=>e.index===e.track.length-1?5:3,Ot=e=>.86-.09*e.level-(Bt(e)===5?.08:0);function st(e,t,o,r,n=1){e.crowd.rush.bursts.push({x:t,z:o+e.traveled,age:0,color:r,power:n}),e.shake=Math.max(e.shake,n*.29)}function In(e,t,o=!1){const r=e.crowd,n=r.rush,a=ao(r.index),l=(r.lane===a||o&&a!==0)&&n.shields<3;l&&(n.shields++,r.notice="ŠTÍT +1"),n.chain=t?n.chain+1:0,n.chain===3&&(n.chain=0,n.boost=2.2,r.notice="TURBO",e.events.push("rumble")),r.noticeT=.66,st(e,e.groupX*3,3,l?16764217:t?3341055:16730145,1.05)}function Bn(e){const t=e.rush;t.beat=0,t.side=(e.index+e.level)%3===0?1:-1,e.cost=0}function On(e,t){const o=e.crowd,r=o.rush;if(o.battle+=t,o.battle<Ot(o))return;const n=o.lane!==r.side,a=!n&&r.shields>0;a&&r.shields--,n&&r.dodges++;const l=Math.ceil(o.enemy/(Bt(o)-r.beat)),h=Math.min(e.survivors,a?0:n?Math.ceil(l*.2):l);o.cost+=h,e.survivors-=h;const z=a?l:Math.min(l,h*(n?5:1));if(o.enemy-=z,o.defeated+=z,!n&&!a&&(e.damageFlash=.57),e.events.push("boom"),st(e,4.2*r.side,4,16737314,1.55),st(e,4.2*o.lane,2,a?16768338:n?4587482:16726302,1.15),o.notice=a?"ŠTÍT":(n?"ÚHYB ":"ZÁSAH ")+"−"+h,o.noticeT=.42,r.beat++,o.enemy)o.battle-=Ot(o),r.side=r.beat===2&&(o.index+o.level)%3===1?r.side:-r.side;else if(o.battle=0,o.index++,o.noticeT=.74,e.survivors){if(st(e,0,9,16763475,2.4),o.index===o.track.length)for(const T of[-1,1])st(e,T*5,14,16733475,2.3);e.events.push("horn")}}const Xn=[["+95","×4"],["×3","+180"],["+140","×2"],380,["+180","−60"],["÷2","−170"],["×2","+310"],850,["+570","+360"],["−320","÷2"],["+270","+510"],1150,["÷2","−540"],["+450","+350"],["+420","×2"],1820,["−620","÷3"],["+680","+410"],["−150","+490"],2100,["÷2","−720"],["+520","+760"],["+380","+570"],2800,["+620","+360"],["−880","÷2"],["+640","+870"],3050,["+490","×2"],["÷3","−970"],["+380","+710"],4200,["÷2","−960"],["+670","+820"],["+910","−430"],4400,["+740","+410"],["−920","÷2"],["+520","+840"],4920,["−910","÷2"],["+850","+480"],["+570","+820"],5500,["+410","+850"],["÷3","−980"],["+790","+540"],6e3,["÷2","−920"],["+650","+980"],["+930","+710"],6600,["+890","+630"],["−960","÷2"],["+820","+650"],7200,["−990","÷2"],["+650","+990"],["+910","+540"],7700,["+780","×2"],["−980","÷2"],["+990","+890"],9900];function Hn(){return{wave:-1,side:1,volleys:0,shots:0,finale:0,pending:[],bolts:[]}}function $n(e,t,o){const r=e.crowd,n=r.fusion,a=r.index|3;if(!(a>=r.track.length||o-e.traveled>150)){if(n.wave!==a&&(n.wave=a,n.side=[1,-1,-1,1,-1,1,1,-1][(a>>2)%8],n.volleys=0,r.enemy=r.track[a],r.brain)){const l=.64+.018*(a>>2);r.enemy=r.brain.force=Math.max(r.enemy,Math.floor(e.survivors*l))}for(n.bolts=n.bolts.filter(l=>(l.t+=t)<l.duration);r.enemy>0&&n.volleys<25&&o-e.traveled<=150-6*n.volleys;){const l=r.lane===n.side,h=Math.ceil(e.survivors*(r.brain&&r.brain.combo>=3?2:1)*(l?.044:.019)),z=150-6*n.volleys,T=Math.min(11,z*.46);n.pending.push({at:o-z+T,hit:h}),n.volleys++,n.shots++,n.volleys%2===1&&e.events.push("shoot");const g=e.members.length?null:eo(e.survivors,e.groupX),i=Math.min(e.survivors,5+Math.floor(Math.log2(e.survivors)));for(let f=0;f<i;f++){const E=(f*31+n.shots*13)%e.survivors,F=e.members[E],D=g?fn(g,Math.floor((f+.5)*g.count/i)):{x:F.wx*3,z:F.wz,height:1.81*ln(e.survivors)},X=D.x,Q=e.traveled+D.z;n.bolts.push({y:D.height*.78,x:X,z:Q,tx:n.side*4.25+3.1*Math.sin(f*13+n.shots),tz:o+5+f%3,t:0,duration:T/e.speed})}}for(;n.pending.length&&n.pending[0].at<=e.traveled;){const l=n.pending.shift();if(!r.enemy)continue;const h=Math.min(r.enemy,l.hit);r.enemy-=h,r.defeated+=h,(!r.enemy||n.volleys%4===0)&&(st(e,n.side*4.25,o+5-e.traveled,16745516,r.enemy?.55:1.55),r.enemy||e.events.push("boom"))}}}function Vn(e){const t=e.crowd,o=t.fusion,r=t.rush,n=t.enemy>0&&r.shields>0;n&&r.shields--;const a=!!t.brain&&t.lane===o.side,l=n?0:Math.min(e.survivors,t.enemy*(a?2:1));if(e.survivors-=l,t.notice=n?"ŠTÍT":l?"PRŮLOM  −"+l:"ČISTÝ PRŮLET",t.brain&&(l&&(t.brain.combo=0),!t.enemy&&a)){const h=Math.floor(t.brain.force/4);e.survivors+=h,t.peak=Math.max(t.peak,e.survivors),t.brain.recruits+=h,t.notice="POSILY +"+h,e.events.push("pickup")}t.noticeT=.76,t.enemy&&(e.events.push("boom"),st(e,o.side*4,4,n?16767812:16732192,1.3)),l&&(e.damageFlash=.44),o.pending=[],o.bolts=[],t.index++,t.enemy=0}const dn=7.6;function qn(e,t){const o=e.crowd.fusion,r=o.finale;o.finale=Math.min(dn,r+t);for(const n of[.42,1.48,2.4,3.35,4.12,5.25])r<n&&o.finale>=n&&(e.events.push(n===4.12?"horn":n===5.25?"win":n<1?"rumble":"boom"),st(e,0,9,n<4?5106431:16763736,n===4.12?2.45:1.15))}function Kn(){return{combo:0,max:0,doubles:0,recruits:0,entry:0,force:0}}const un=12,No=e=>e.every(t=>t[0]==="+"||t[0]==="×");function Gn(e,t,o,r,n){const a=o>0?1:0,l=No(t)&&e.entry!==0&&e.entry!==o,h=t[1-a],z=t[a],T=n(l?n(r,h):r,z);return l&&e.doubles++,e.combo=l||T>=n(r,h)?e.combo+1:0,e.max=Math.max(e.max,e.combo),e.entry=0,{result:T,both:l,first:h,last:z}}const To=960,Vo=720,qo=192,Wn=648,Ko=16,Yn=148,Wt=3,Qn=80,ht=1500,hn=11,Jn=19,er=3.8,Go=2.3,Tt=20,Wo=.7,Uo=22,Yt=.35,Yo=.26,to=2,tr=400,Fe=(e,t,o)=>Math.min(o,Math.max(t,e)),ie=e=>Fe(e,0,1),me=(e,t,o)=>e+(t-e)*o,_=(e,t)=>e+Math.random()*(t-e),or=e=>Ko/(Ko+Math.max(e,-6));function ca(e,t){const o=or(t);return{x:To/2+e*Yn*o,y:qo+(Wn-qo)*o,s:o}}const zo=["Solné pláně","Rudý kaňon","Poslední průsmyk"],pn=[[["+18","×2"],["×2","+12"],24,["−12","÷2"],["+24","×2"],["+16","−10"],35,["÷2","−18"],["×3","+55"],["+22","+36"],54],[["×3","+22"],["−16","÷2"],18,["+30","×2"],["×3","+40"],["−40","÷2"],48,["+42","×2"],["÷3","−28"],["+36","+50"],["−20","÷2"],64],[["+30","×2"],["×3","+42"],["÷2","−38"],56,["−24","÷2"],["×3","+54"],["×2","+64"],67,["+30","+45"],["−65","÷2"],["+52","+70"],["÷2","−48"],86]];function so(e,t){const o=Number(t.slice(1));return t[0]==="+"?e+o:t[0]==="−"?Math.max(0,e-o):t[0]==="×"?e*o:Math.floor(e/o)}function nr(e){return pn[e].reduce((t,o)=>typeof o=="number"?t-o:Math.max(so(t,o[0]),so(t,o[1])),20)}function rt(e){return 36+40*e}function vn(e,t,o=!1,r=!1,n=!1){const a=r?Xn:(o?jn:pn)[t];e.mode="running",e.crowd={level:t,track:a,brain:n?Kn():void 0,fusion:r?Hn():void 0,rush:o?Cn():void 0,index:0,lane:-1,end:rt(a.length-1)+27,peak:20,defeated:0,battle:0,enemy:0,cost:0,elapsed:0,notice:"",noticeT:0},e.groupX=-Do/3;for(const l of e.members)l.bx=0;mn(e,1)}function mn(e,t){const o=e.crowd,r=o.rush&&e.survivors>At?0:e.survivors;e.members.length=Math.min(r,e.members.length);const n=Math.min(o.rush?20:13,Math.ceil(Math.sqrt(r*1.25))),a=Math.ceil(r/n),l=1-Math.exp(-t*11);for(let h=0;h<r;h++){const z=Math.floor(h/n),T=Math.min(n,r-z*n),g=h*2.39996,i=(h%n-(T-1)/2)*Math.min(.33,(o.rush?(cn-.52)/3:2.15)/Math.max(1,n-1)),f=(z-(a-1)/2)*Math.min(.88,(o.rush?12:8)/Math.max(1,a-1)),E=e.members[h]??(e.members[h]={bx:0,bz:0,phase:g,variant:h%3,alive:!0,wx:e.groupX+i*.33,wz:f*.3});E.bx=me(E.bx,i,l),E.wx=e.groupX+E.bx*(o.battle&&!o.rush?1.35:1)+.026*Math.sin(e.time*3+g),E.wz=me(E.wz,f+.13*Math.cos(g+e.time*2)+(o.battle?4-Math.min(o.rush?6:4,a*.42)+.45*Math.sin(g+e.time*13):0),l)}}function bo(e,t){e.notice=t,e.noticeT=1.15}function rr(e,t){const o=e.crowd;e.time+=t,e.shake=Math.max(0,e.shake-t*2),e.damageFlash=Math.max(0,e.damageFlash-t*2),o.noticeT=Math.max(0,o.noticeT-t);for(const T of e.effects)T.t+=t;e.effects=e.effects.filter(T=>T.t<T.dur);const r=o.rush;if(r&&(r.boost=Math.max(0,r.boost-t),r.bursts=r.bursts.filter(T=>(T.age+=t)<.86),e.mode==="won"&&o.fusion?qn(e,t):e.mode==="won"&&r.bursts.length<5&&st(e,Math.sin(e.time*11)*7,8+Math.sin(e.time*16)*4,16763972,1.2)),e.mode!=="running")return;o.elapsed+=t;const n=o.track[o.index],a=rt(o.index)-e.traveled,h=typeof n=="number"&&a<17&&!r||n===void 0?0:o.lane*Do/3,z=Array.isArray(n)?Math.min(1,t*e.speed/Math.max(.001,a-2)):0;if(e.groupX=me(e.groupX,h,Math.max(z,1-Math.exp(-t*17))),e.lean=(h-e.groupX)*.27,e.prevTraveled=e.traveled,e.speed=12+o.level*1.4+2*e.traveled/o.end,r&&(e.speed=(26+o.level*3+9*e.traveled/o.end)*(r.boost?1.31:1)),o.brain&&(e.speed*=1.14+Math.min(o.brain.combo,6)*.025),o.battle&&r)On(e,t);else if(o.battle){o.battle+=t;const T=.88+o.cost*.011,g=Math.round(o.cost*(1-ie(o.battle/T))),i=o.cost-g,f=n-i;f<o.enemy&&(e.survivors-=o.enemy-f,o.defeated+=o.enemy-f,o.enemy=f,e.shake=.18,o.enemy%4===0&&e.events.push("hit"),e.effects.push({kind:"spark",x:Math.sin(o.enemy*4)*1.1,absZ:e.traveled+4.4,t:0,dur:.32,seed:o.enemy})),g||(o.battle=0,o.index++,bo(o,"Souboj  −"+o.cost),e.events.push("rumble"))}else if(e.traveled=Math.min(o.end,e.traveled+e.speed*t),o.brain&&Array.isArray(n)&&No(n)&&!o.brain.entry&&rt(o.index)-e.traveled<=un&&(o.brain.entry=o.lane),Array.isArray(n)&&rt(o.index)-e.traveled<=2&&(e.groupX=h),o.fusion&&$n(e,t,rt(o.index|3)),n!==void 0&&e.traveled>=rt(o.index))if(o.fusion&&typeof n=="number")Vn(e);else if(typeof n=="number")e.traveled=rt(o.index),o.battle=.001,o.enemy=n,o.cost=Math.min(n,e.survivors),r&&Bn(o),e.events.push("horn"),o.noticeT=0;else{const T=n[o.lane>0?1:0],g=e.survivors,i=o.brain?Gn(o.brain,n,o.lane,g,so):void 0;e.survivors=(i==null?void 0:i.result)??so(g,T),o.peak=Math.max(o.peak,e.survivors);const f=e.survivors>g;e.events.push(f?"pickup":"zap"),bo(o,g+" "+T+" = "+e.survivors),r&&In(e,f,i==null?void 0:i.both),i!=null&&i.both&&(bo(o,i.first+" → "+i.last+" = "+e.survivors),o.noticeT=.54),f||(e.damageFlash=.32),o.index++}mn(e,t),e.score=o.defeated,(!e.survivors||e.traveled>=o.end)&&(e.mode=e.survivors?"won":"lost",e.finalScore=e.survivors,e.events.push(e.survivors?o.fusion?"horn":"win":"lose"))}function ar(e=!1,t=!1,o=!1){return o?`<div class="kicker">2 583 M &nbsp; / &nbsp; 16 VLN</div><h1>DUNA</h1><h2>Dvojitý průchod</h2>
  <p>Šipkami ← → nebo dotykem vybírej brány. Když obě přidávají lidi, přeběhni v posledních 12 m na druhou stranu a získáš obě v pořadí průchodu.</p>
  <p>Na straně nepřátel střílíš silněji. Znič celou vlnu a na téže straně získáš čtvrtinu její síly. Pokud někdo zbude, ztráty jsou dvojnásobné.</p>
  <p>Tři dobré volby v řadě zdvojnásobí palbu.</p>
  <button>Vyrazit →</button><div class="kicker">R RESTART &nbsp; P PAUZA &nbsp; M ZVUK</div>`:t?`<div class="kicker">2 583 M &nbsp; / &nbsp; 16 VLN</div><h1>DUNA</h1><h2>Jeden kmen</h2>
 <p>Veď dav šipkami ← → nebo dotykem. Fremeni střílí za běhu. Na straně nepřátel je palba silnější.</p>
 <p>Vyber bránu a po průchodu se vrať do útoku. Zlatý štít zastaví jednu vlnu. Za cílem se celý kmen spojí.</p>
 <button>Vyrazit →</button><div class="kicker">R RESTART &nbsp; P PAUZA &nbsp; M ZVUK</div>`:e?`<div class="kicker">01 / 03 &nbsp; • &nbsp; PŘÍLIV</div><h1>DUNA</h1><h2>Žhavá vlna</h2>
 <p>Rozjeď dav. Tři růstové brány za sebou spustí turbo. Zlatá brána přidá štít.</p>
 <p>Šipkami ← → nebo dotykem vybírej stranu. V boji uteč z červené zóny na tyrkysovou. Úhyb sníží ztráty o 80 %, štít vykryje jednu chybu.</p>
 <button>Rozpoutat bouři →</button><div class="kicker">P &nbsp; PAUZA &nbsp; · &nbsp; M &nbsp; ZVUK</div>`:`<div class="kicker">01 — 03 &nbsp; / &nbsp; VÝPRAVA</div><h1>DUNA</h1><h2>Síla kmene</h2>
 <p>Začínáš s 20 Fremeny. Proveď jich co nejvíc do cíle.</p>
 <p>Šipkami ← → nebo klepnutím na stranu vyber bránu. Dělení zaokrouhluje dolů. Každý nepřítel tě stojí jednoho bojovníka.</p>
 <button>Vyrazit do pouště →</button><div class="kicker">P &nbsp; PAUZA &nbsp; · &nbsp; M &nbsp; ZVUK</div>`}function sr(e){const t=e.crowd,o=e.mode==="won",r=t.brain?"duna.double.1":t.fusion?"duna.fusion.1":(t.rush?"duna.rush.":"duna.crowd.")+t.level;let n="";if(o)try{const l=Math.max(Number(localStorage.getItem(r))||0,e.survivors);localStorage.setItem(r,String(l)),n=" · Rekord "+l}catch{}if(t.brain)return`<div class="kicker">${Math.floor(e.traveled)} M &nbsp; / &nbsp; ${Math.floor(t.index/4)} Z 16 VLN</div>
  <h1>${e.survivors} <small>v cíli</small></h1>
  <h2>${o?"Jeden kmen":"Kmen padl"}</h2>
  <p>Dvojité průchody ${t.brain.doubles} · Nejdelší série ${t.brain.max}<br>Posily ${t.brain.recruits} · Poraženo ${t.defeated}${n}</p>
  <button>Běžet znovu →</button>`;if(t.fusion)return`<div class="kicker">${Math.floor(e.traveled)} M &nbsp; / &nbsp; ${Math.floor(t.index/4)} Z 16 VLN</div>
  <h1>${e.survivors} <small>v cíli</small></h1>
  <h2>${o?"Jeden kmen":"Kmen padl"}</h2>
  <p>Největší dav ${t.peak} · Poraženo ${t.defeated}<br>${t.fusion.shots} salv${n}</p>
  <button>Běžet znovu →</button>`;if(t.rush)return`<div class="kicker">0${t.level+1} / 03 &nbsp; ${Eo[t.level]}</div>
  <h1>${e.survivors} <small>v cíli</small></h1>
  <h2>${o?t.level===2?"Bouře pokořena":"Titán padl":"Kmen padl"}</h2>
  <p>Největší dav ${t.peak} · Úhyby ${t.rush.dodges}<br>Poraženo ${t.defeated}${n}</p>
  <button>Zkusit znovu</button>${o?`<button id="next-crowd">${t.level===2?"Nová výprava":Eo[t.level+1]} →</button>`:""}`;const a=nr(t.level);return`<div class="kicker">0${t.level+1} / 03 &nbsp; ${zo[t.level]}</div>
 <h1>${e.survivors} <small>v cíli</small></h1>
 <h2>${o?e.survivors===a?"Dokonalá trasa":t.level===2?"Výprava dokončena":"Průsmyk dobyt":"Kmen padl"}</h2>
 <p>Největší skupina ${t.peak} · Poraženo ${t.defeated}<br>Maximum v cíli ${a}${n}</p>
 <button>Zkusit znovu</button>${o?`<button id="next-crowd">${t.level===2?"Nová výprava":zo[t.level+1]} →</button>`:""}`}function ir(e){const t=document.createElement("div");t.id="tribe",t.hidden=!0,e.append(t),t.innerHTML='<div class="tribe-top"><div>FREMENI<b></b></div><div><span></span><div class="meter"><i></i></div></div><div>PORAŽENO<b></b></div></div><div class="choice"><strong></strong><em></em><strong></strong></div>';const o=document.createElement("div");o.className="rush-bar",t.append(o);const r=document.createElement("div");r.className="shock",t.append(r);const[n,a]=t.querySelectorAll("b"),[l,h]=t.querySelectorAll("strong"),z=t.querySelector("span"),T=t.querySelector("i"),g=t.querySelector("em");return i=>{const f=i.crowd;if(t.hidden=!f||i.mode!=="running",!f||t.hidden)return;n.textContent=String(i.survivors),a.textContent=String(f.defeated),z.textContent=f.fusion?"VLNA "+Math.min(16,1+Math.floor(f.index/4))+" / 16   ·   "+Math.ceil(f.end-i.traveled)+" M":"0"+(f.level+1)+"   /   "+(f.rush?Eo:zo)[f.level].toUpperCase(),T.style.width=100*i.traveled/f.end+"%";const E=f.track[f.index],F=Math.ceil(rt(f.index)-i.traveled);l.hidden=h.hidden=!Array.isArray(E),Array.isArray(E)&&(l.textContent="←  "+E[0],h.textContent=E[1]+"  →",l.classList.toggle("chosen",f.lane<0),h.classList.toggle("chosen",f.lane>0)),g.textContent=f.noticeT?f.notice:f.battle?i.survivors+"  VS  "+f.enemy:typeof E=="number"?"Nepřátelé  ·  "+E:E?F+" m":"CÍL",g.style.color=f.noticeT?"#ffde8a":typeof E=="number"?"#ff997e":"#ffedd1";const D=f.rush;if(!D)return;const X=f.brain,Q=!!f.battle,Ee=D.boost>0;t.classList.toggle("power",Ee&&!Q),t.classList.toggle("combat",Q),t.classList.toggle("danger-left",D.side<0);const ge=D.bursts[D.bursts.length-1];if(r.style.opacity=String(ge?Math.max(0,1-ge.age*3.5)*.62:0),r.style.color=ge?"#"+ge.color.toString(16).padStart(6,"0"):"#fff",n.style.color=ge&&ge.age<.22?"#8effef":"",Q)l.hidden=h.hidden=!1,l.textContent=D.side===1?"← ÚHYB":"×",h.textContent=D.side===-1?"ÚHYB →":"×",l.classList.toggle("chosen",f.lane<0),h.classList.toggle("chosen",f.lane>0),g.textContent=f.noticeT?f.notice:"VS  "+f.enemy,o.textContent=(Bt(f)===5?"TITÁN":"VLNA")+"  "+(D.beat+1)+" / "+Bt(f)+"   ·   ŠTÍT "+D.shields,o.style.setProperty("--charge",100*(1-f.battle/Ot(f))+"%");else if(Array.isArray(E)&&(ao(f.index)===-1&&(l.textContent+=" ◆"),ao(f.index)===1&&(h.textContent="◆ "+h.textContent)),o.textContent="◆ ŠTÍT "+D.shields+"   /   "+(Ee?"TURBO "+D.boost.toFixed(1)+" s":"TURBO "+D.chain+" / 3"),o.style.setProperty("--charge",100*(Ee?D.boost/2.2:D.chain/3)+"%"),f.fusion){const Ze=f.fusion,we=Ze.wave===(f.index|3)&&f.enemy>0;if(o.textContent="◆ "+D.shields+"   /   "+(we?(Ze.side<0?"← ":"")+f.enemy+(Ze.side>0?" →":"")+(Ze.side===f.lane?"   ·   SILNÁ PALBA":"   ·   PALBA"):"VOLNO")+(Ee?"  ⚡":""),typeof E=="number"&&(g.textContent=we?Ze.side<0?"←  ZAÚTOČ VLEVO":"ZAÚTOČ VPRAVO  →":"VOLNÝ PRŮCHOD",g.style.color=we?"#ffcd87":"#8dffda"),X){const oe=Ze.side<0?"←":"→";o.textContent="◆ "+D.shields+"   ·   SÉRIE "+X.combo+(X.combo>=3?"  2× PALBA":"")+(we?"   ·   "+oe+" "+f.enemy:""),Array.isArray(E)&&No(E)&&(X.entry?g.textContent=f.lane===X.entry?f.lane<0?"PŘEBĚHNI →":"← PŘEBĚHNI":"OBĚ BRÁNY":(!f.noticeT||F<=24)&&(g.textContent="PŘEBĚH ZA "+(F-un)+" m")),typeof E=="number"&&(g.textContent=we?Ze.side===f.lane?D.shields?"ŠTÍT":"RIZIKO ×2":"ÚHYB":oe+" POSILY +"+Math.floor(X.force/4),g.style.color=we?"#ffcd87":"#8dffda"),o.style.setProperty("--charge",Math.min(100,X.combo*100/3)+"%")}}else!f.noticeT&&typeof E=="number"&&(g.textContent=(Bt(f)===5?"TITÁN  ":"VLNA  ")+E)}}const Vt=[305,1120],cr=["Průzkumník","Léčitel","Navigátor","Velitel"],pt=[1,4,8,11];function bn(e=new Date){return new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Prague",year:"numeric",month:"2-digit",day:"2-digit"}).format(e)}function lr(e){let t=Number(e.replace(/-/g,""))||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function jt(e,t,o,r=1){e.trials.push({z:t,kind:o,side:r,seen:new Set,failed:!1,match:!1,perfect:!1,near:!1,done:!1})}function fr(e,t=bn()){const o=lr(t),r={day:t,trials:[],routes:[],split:0,fan:0,charge:0,focus:0,slow:0,jumpBuffer:0,duckAge:0,chain:0,max:1,clean:0,losses:0,saves:0,perfects:0,splits:0,praise:"",praiseT:0,medic:0,pending:[],events:[],trace:[],ghost:[]};e.challenge=r;for(const[a,l]of e.members.entries()){const h=[0,3,7,10,14,17].filter(T=>T<=a).length-1,z=[0,3,7,10,14,17][h];l.bx=(a-z-(h===1||h===3?1.5:1))*.46+(o()-.5)*.09,l.bz=h*.55+(o()-.5)*.13,l.phase=o()*Math.PI*2}const n=[[49,"wave"],[92,"arch"],[142,"wreck"],[211,"trench"],[261,"collapse"],[462,"slider"],[526,"arch"],[598,"wreck"],[702,"pit"],[764,"trench"],[829,"collapse"],[903,"slider"],[970,"arch"],[1031,"wreck"],[1286,"trench"],[1350,"slider"],[1410,"arch"],[1491,"gate"]];for(const[a,l]of n)jt(r,a,l,o()<.5?-1:1);for(const a of[27,68,164,201,446,560,730,858,942,1064,1310,1440])e.supplies.push({absZ:a,x:a===27?0:(o()<.5?-1:1)*(.73+o()*.98),taken:!1});for(const a of[177,487,746,1079,1371])e.stragglers.push({x:(o()-.5)*2.65,absZ:a,taken:!1});for(const a of[181,557,863,1320]){const l=(o()<.5?-1:1)*1.83;e.towers.push({x:l,absZ:a,fenceHalfW:.74,fenceHalfD:1.75,flash:0,cooldown:1/0,canVolley:!0,volleyCooldown:.42,aim:null,burst:null})}for(const a of[232,506,803,1089,1384]){const l=o()<.5?1:-1;for(const h of[.93,1.82,2.7])e.mines.push({absZ:a,x:h*l,exploded:!1})}return r.events=[{z:11,type:"crash",x:-3.8},{z:229,type:"fall",x:0},{z:637,type:"fly",x:0},{z:789,type:"fall",x:0},{z:933,type:"impact",x:0},{z:1050,type:"impact",x:0},{z:1241,type:"fly",x:0},{z:1400,type:"horn",x:0},{z:1438,type:"impact",x:0}],e.genAt=1/0,r}const Ro=e=>Math.min(5,1+Math.floor(e.chain/2));function wt(e,t,o,r){const n=e.challenge,a=o*Ro(n);e.bonusScore+=a,n.chain++,n.max=Math.max(n.max,Ro(n)),n.charge=Math.min(100,n.charge+r*(e.members[pt[3]].alive?1.2:1)),n.praise=t+"  +"+a,n.praiseT=1.12}function dr(e){const t=e.challenge;t.losses++,t.clean=e.traveled,t.chain=0,t.praiseT=0;for(const o of t.trials)Math.abs(o.z-e.traveled)<4&&(o.failed=!0)}function ur(e,t,o){const r=e.challenge;t.focus&&r.charge>=100&&r.focus<=0&&(r.focus=3,r.charge=0,e.events.push("horn"));const n=r.focus>0;return r.focus=Math.max(0,r.focus-o),r.slow=Math.max(0,r.slow-o),r.medic=Math.max(0,r.medic-o),r.praiseT=Math.max(0,r.praiseT-o),r.jumpBuffer=t.jumpPressed?.155:Math.max(0,r.jumpBuffer-o),r.duckAge=t.duck?r.duckAge+o:0,n?.42:r.slow>0?.66:1}function hr(e,t,o){const r=e.challenge,n=Vt[r.routes.length],a=n!==void 0&&n-e.traveled<30;r.split=ie(r.split+(t.split&&!a&&!t.tighten?1:-1)*o*3.6),r.fan=ie(r.fan+(t.fan&&!t.split&&!t.tighten?1:-1)*o*4),!t.left&&!t.right&&r.trials.some(h=>!h.done&&h.z-e.traveled<30&&(t.split&&h.kind==="wreck"||t.tighten&&h.kind==="gate"))&&(e.groupX*=Math.exp(-o*6));const l=2.3-1.11*r.split-.77*r.fan;e.groupX=Fe(e.groupX,-l,l)}function pr(e,t,o){const r=e.challenge,a=(Math.abs(t.bx)<.1?o===1||o===15?1:-1:Math.sign(t.bx))*(1.12+.68*Math.abs(t.bx));t.wx=Fe(e.groupX+me((t.wx-e.groupX)*(1+.92*r.fan),a,r.split),-2.95,2.95)}function vr(e,t){const o=e.challenge,r=Vt[t],n=e.groupX>.05;if(o.routes.push(n?1:-1),n){jt(o,r+42,"trench"),jt(o,r+78,"arch"),jt(o,r+114,"wreck");for(const[a,l]of[24,59,96,128].entries())e.supplies.push({x:a%2?-.72:.72,absZ:r+l,taken:!1});e.stragglers.push({x:0,absZ:r+91,taken:!1})}else jt(o,r+70,"pit",-1),e.supplies.push({x:-1.3,absZ:r+32,taken:!1});o.praise=n?"RUINY  ·  4 ZÁSOBY":"ÚDOLÍ  ·  KLIDNÁ CESTA",o.praiseT=1.65}function mr(e){const t=e.challenge,o=Vt[t.routes.length];e.traveled>=o&&vr(e,t.routes.length);for(const n of t.events)if(!(e.prevTraveled>=n.z||e.traveled<n.z))if(n.type==="fly")e.thopter={x:e.groupX,t:0,warn:1.35,dur:2.4,impactsFired:0},e.events.push("thopter");else if(n.type==="impact")e.strikes.push({x:e.groupX,absZ:e.traveled+e.speed*1.24+1.6,t:1.24,dur:1.24,seed:n.z}),e.events.push("incoming");else if(n.type==="horn")e.events.push("horn");else{const a=t.trials.find(z=>z.kind==="collapse"&&z.z>n.z),l=n.type==="crash"?n.x:2.31*((a==null?void 0:a.side)??1),h=n.type==="crash"?37:a.z;e.effects.push({kind:"boom",x:l,absZ:h,t:0,dur:.86,seed:n.z}),e.smokes.push({x:l,absZ:h,t:0,dur:6,seed:n.z}),e.shake=.43,e.events.push("boom")}e.traveled-t.clean>=100&&(t.clean+=100,wt(e,"100 M BEZ ZTRÁTY",250,18));const r=Math.floor(e.traveled/3);for(;t.trace.length<=r;)t.trace.push(Math.round(e.groupX*100))}function xn(e,t){const o=.59+1.64*ie((e.z-t-3)/46),r=e.side*1.52*Math.sin((e.z-t)*.097+.65);switch(e.kind){case"gate":return[[-3,-o],[o,3]];case"slider":return[[r-.68,r+.68]];case"wreck":return[[-.89,.89]];case"collapse":return e.side<0?[[-3,.47]]:[[-.47,3]];case"pit":return e.side<0?[[-3,-.25]]:[[.25,3]];default:return[[-3,3]]}}function br(e,t,o){const r=e.challenge,n=(a,l,h)=>{l.failed=!0,(l.z>100||a.bz>2.5)&&o(e,a,h)};r.pending=r.pending.filter(a=>!a.member.alive||e.jumpT>0?!1:(a.remaining-=t,a.remaining>0?!0:(n(a.member,a.trial,"trench"),!1)));for(const a of r.trials){const l=a.z-e.traveled;if(a.done||l>4)continue;const h=a.kind==="wave"||a.kind==="trench"||a.kind==="pit",z=a.kind==="arch",T=xn(a,e.traveled);for(const g of e.members){if(!g.alive||a.seen.has(g)||l>g.wz)continue;a.seen.add(g);const i=Math.min(...T.map(([f,E])=>Math.max(f-g.wx,g.wx-E)));if(i>0){i<.24&&(a.near=!0);continue}a.match=!0,h?(!e.airborne&&e.jumpT<=0&&r.pending.push({member:g,trial:a,remaining:.092}),e.jumpH>.94&&(a.perfect=!0)):z&&e.ducking?r.duckAge<.38&&(a.perfect=!0):n(g,a,z?"shot":"fence")}if(l<-.4&&!r.pending.some(g=>g.trial===a)){if(a.done=!0,a.failed||e.mode!=="running")continue;a.match&&a.perfect?(r.perfects++,wt(e,z?"PŘESNÉ SKRČENÍ":"PŘESNÝ SKOK",100,24)):a.kind==="wreck"&&r.split>.85?(r.splits++,wt(e,"ROZDĚLENÍ",150,23)):a.near?(r.slow=.24,wt(e,"TĚSNÝ ÚHYB",50,17)):wt(e,"ČISTÝ PRŮCHOD",50,12)}}}function xr(e){const t=e.challenge,o=e.traveled,r=Vt[t.routes.length];if(r>o&&r-o<40)return"← ÚDOLÍ  ·  bezpečí     |     RUINY  ·  zásoby →";const n=t.trials.filter(a=>!a.done&&a.z>=o-1).sort((a,l)=>a.z-l.z)[0];return n&&n.z-o<e.speed*(e.members[pt[0]].alive?2.16:1.58)?["wave","trench","pit"].includes(n.kind)&&n.z-o<e.speed*.48+.45?e.jumpT>0?"↑  SKOK":"↑  SKOČ TEĎ":{wave:"Přílivová vlna",trench:"Příkop",arch:"↓  Skrč se",wreck:"Rozděl skupinu",gate:"Střed + semknout",pit:"Písek se propadá",slider:"Uhni pohyblivé stěně",collapse:n.side>0?"←  Utíkej vlevo":"Utíkej vpravo  →"}[n.kind]+"   ·   "+Math.max(0,Math.ceil(n.z-o))+" m":e.shots.some(a=>a.kind==="volley"&&a.absZ-o<40)?"↓  Skrč se pod paprskem":e.thopter||e.strikes.length?"Uhni z červené zóny":o>1400?"BRÁNA SE ZAVÍRÁ   ·   "+Math.ceil(ht-o)+" m":o<24?"←  →   Veď skupinu":""}const yn="duna.challenge.v1";function jo(e){const t={day:e,scores:[],best:0,ghost:[],badges:[]};try{const o=JSON.parse(localStorage.getItem(yn)??"null");return!o||!Number.isFinite(o.best)||!Array.isArray(o.scores)||!Array.isArray(o.ghost)||!Array.isArray(o.badges)?t:o.day===e?o:{...t,best:o.best,badges:o.badges}}catch{return t}}function yr(e){const t=bn(),o=jo(t);return`<div class="daily">DENNÍ VÝZVA · ${t.split("-").reverse().join(".")}</div>
    <h1>DUNA</h1><h2>Útěk z pobřeží</h2>
    <p>Proveď 20 lidí přes 1 500 m pobřeží. Každý v cíli má cenu 400 bodů.</p>
    <button>Vyběhnout</button>
    <div class="daily">${o.best?"REKORD  "+o.best+"  ·  DNES  "+(o.scores[0]??0):"5 ÚSEKŮ  ·  2 ROZCESTÍ"}</div>
    <p>${e?"Drž stranu pro úhyb. Švihni nahoru pro skok nebo dolů pro skrčení.":"← → pohyb &nbsp; ↑ skok &nbsp; ↓ skrčení<br>Drž mezerník pro rozdělení, E zpomalí čas."}</p>
    <details><summary>Formace a pravidla</summary>
    <p>Drž mezerník uprostřed dráhy, abys oběhl vrak z obou stran. Uvolněním se skupina spojí. Shift ji semkne, Q rozptýlí. Na telefonu podrž příslušné tlačítko.</p>
    <p>Na rozcestí běž vlevo do bezpečí nebo vpravo pro zásoby. Za každý druhý úspěch roste násobič bonusů až na ×5. Ztráta člena sérii ukončí. Plný instinkt spustíš klávesou E nebo klepnutím na ukazatel.</p>
    <p>Modrá značka patří průzkumníkovi, který varuje dřív. Zelený léčitel odvrátí jednu ztrátu za 22 s. Fialový navigátor zlepšuje viditelnost v bouři a zlatý velitel urychluje nabíjení.</p>
    <p>P pauza · M zvuk · F výkon. Zlatá šipka ukazuje stopu dnešního nejlepšího běhu na tomto zařízení.</p></details>`}function gn(e){const t=fr(e);t.ghost=jo(t.day).ghost}function gr(e){const t=e.challenge,o=e.mode==="won",r=jo(t.day),n=e.finalScore>r.best;e.finalScore>(r.scores[0]??0)&&(r.ghost=t.trace),r.best=Math.max(e.finalScore,r.best),r.scores=[...r.scores,e.finalScore].sort((h,z)=>z-h).slice(0,5);const a=[];t.splits&&a.push("Dvě křídla"),t.max===5&&a.push("Kombo ×5"),t.perfects>=5&&a.push("Přesné načasování"),t.saves>=3&&a.push("Záchranář"),o&&a.push("Za branou"),o&&!t.losses&&a.push("Beze ztrát"),r.badges=Array.from(new Set([...r.badges,...a]));let l=!0;try{localStorage.setItem(yn,JSON.stringify(r))}catch{l=!1}return`<div class="daily">${n?"NOVÝ REKORD":"DENNÍ VÝZVA"} · ${Math.min(1500,Math.floor(e.traveled))} M</div>
    <h1>${o?t.losses?"V cíli":"Beze ztrát":"Skupina padla"}</h1>
    <div class="stats"><strong>${e.finalScore}</strong> bodů · ${e.survivors} / 20 přežilo</div>
    <p>Nejvyšší kombo ×${t.max} · Záchrany ${t.saves} · Přesné akce ${t.perfects}</p>
    ${a.length?'<p class="daily">'+a.join("  ·  ")+"</p>":""}
    <button>Běžet znovu</button>
    <button id="save-run">Uložit kartu PNG</button>
    <div class="daily">${l?"DNES NA TOMTO ZAŘÍZENÍ<br>"+r.scores.map(Number).join(" · ")+"<br>REKORD "+r.best+" · ODZNAKY "+r.badges.length+"/6":"ÚLOŽIŠTĚ NENÍ DOSTUPNÉ"}</div>`}function wr(e){const t=document.createElement("canvas");t.width=1200,t.height=630;const o=t.getContext("2d"),r=o.createLinearGradient(0,0,1200,630);r.addColorStop(0,"#1d1513"),r.addColorStop(1,"#975123"),o.fillStyle=r,o.fillRect(0,0,1200,630),o.fillStyle="#ffcf8e",o.beginPath(),o.arc(944,225,135,0,Math.PI*2),o.fill();for(let a=0;a<5;a++){o.fillStyle=["#a7592c","#834325","#603221","#402019","#261714"][a],o.beginPath(),o.moveTo(0,630);for(let l=0;l<=1200;l+=5)o.lineTo(l,402+a*47+Math.sin(l*.006+a)*46);o.lineTo(1200,630),o.fill()}o.fillStyle="#ffe2ad",o.font="500 33px system-ui",o.fillText("D U N A     /     ÚTĚK Z POBŘEŽÍ",74,96),o.font="bold 112px system-ui",o.fillText(String(e.finalScore)+" b.",68,254),o.font="38px system-ui",o.fillText(e.survivors+" / 20 přežilo     ·     "+Math.min(1500,Math.floor(e.traveled))+" m",74,336),o.font="28px system-ui",o.fillText("Denní výzva   "+e.challenge.day+"      /      Nejvyšší kombo ×"+e.challenge.max,74,565);const n=document.createElement("a");n.download="duna-"+e.challenge.day+".png",n.href=t.toDataURL(),n.click()}function Mr(e,t){const o=document.createElement("div");o.id="challenge",o.hidden=!0,o.innerHTML=`<div id="advice"></div><div id="praise"></div>
  <div id="streak"></div><div id="actions"><button data-action="fan">Q · Rozptyl</button><button data-action="split">${t?"":"Mezerník · "}Rozdělit</button><button data-action="tighten">${t?"":"Shift · "}Semknout</button><button data-action="focus"></button></div>`,e.append(o);const r=o.querySelector("#advice"),n=o.querySelector("#praise"),a=o.querySelector("#streak"),l=new Set;let h=!1;const z=Array.from(o.querySelectorAll("button")),T=z[3];for(const i of z){const f=i.dataset.action;i.addEventListener("pointerdown",E=>{E.stopPropagation(),E.preventDefault(),i.setPointerCapture(E.pointerId),f==="focus"?h=!0:l.add(f)});for(const E of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(E,()=>l.delete(f))}window.addEventListener("blur",()=>{l.clear(),h=!1});let g=0;return{held:l,pop(){const i=h;return h=!1,i},update(i){var F,D;const f=i.challenge;if(o.hidden=!f||i.mode!=="running",!f||o.hidden){l.clear(),h=!1;return}o.classList.toggle("instinct",f.focus>0);const E=xr(i).replace("Rozděl skupinu",t?"Drž ROZDĚLIT":"Drž MEZERNÍK").replace("Střed + semknout",t?"Střed + SEMKNOUT":"Střed + SHIFT");r.textContent=E,r.classList.toggle("urgent",E.includes("TEĎ")||E.endsWith(" m")&&!E.startsWith("BRÁNA")&&Number((F=E.split("·").pop())==null?void 0:F.replace("m",""))<=i.speed*.52),n.textContent=f.praiseT>0?f.praise:"",a.textContent="×"+Ro(f)+"  ·  "+Math.max(0,1500-Math.floor(i.traveled))+" m",a.title=cr.filter((X,Q)=>i.members[pt[Q]].alive).join(" · "),T.textContent=f.focus>0?"Instinkt  "+f.focus.toFixed(1)+" s":(t?"":"E · ")+"Instinkt "+Math.floor(f.charge)+" %",T.style.setProperty("--energy",(f.focus?f.focus/3*100:f.charge)+"%"),[f.fan>.4,f.split>.4,i.tight>.4,f.charge>=100||f.focus>0].forEach((X,Q)=>z[Q].classList.toggle("on",X)),i.damageFlash>g&&t&&((D=navigator.vibrate)==null||D.call(navigator,35)),g=i.damageFlash}}}const wn=["Vypnuto","Odrazy","Stíny","Nepřímé světlo","Vše"],io=48,kr=`#version 300 es
precision highp float;
precision highp int;
in vec2 uv;
out vec4 result;
uniform highp sampler2D scene,depths,history,noiseMap;
uniform vec3 eye,lens,oldEye,oldLens;
uniform vec4 objects[${io*2}];
uniform int count,mode;
uniform float run,seed,blend;
vec2 rotate(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
vec3 direction(vec2 tc){
  vec2 q=rotate((tc*2.-1.)/(vec2(1.32,1.76)*lens.y),-lens.z);
  return vec3(q.x,rotate(vec2(q.y,1.),lens.x));
}
vec3 projectPoint(vec3 p,vec3 origin,vec3 settings){
  vec3 v=p-origin;
  v.yz=rotate(v.yz,-settings.x);
  return vec3(.5+.5*rotate(v.xy,settings.z)*vec2(1.32,1.76)*settings.y/max(.01,v.z),v.z);
}
float depthAt(vec2 tc){
  return min(.1/max(.0005,1.0005-textureLod(depths,tc,0.).x),eye.y/max(.0001,-direction(tc).y));
}
vec3 point(vec2 tc){return eye+direction(tc)*depthAt(tc);}
bool inside(vec3 screen){
  return screen.z>.1 && all(greaterThan(screen.xy,vec2(.001))) && all(lessThan(screen.xy,vec2(.999)));
}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
float noiseAt(vec2 p){return textureLod(noiseMap,p/256.,0.).r;}
float field(vec2 p){return .54*noiseAt(p)+.27*noiseAt(p*2.15)+.13*noiseAt(p*4.25)+.06*noiseAt(p*8.7);}
struct Hit {float t; int index;};
Hit trace(vec3 o,vec3 d,float limit,bool occlusion){
  Hit h=Hit(limit,-1);
  vec3 inv=1./(d+vec3(.000001));
  for(int i=0;i<${io};i++){
    if(i>=count)break;
    vec4 obj=objects[i*2],bounds=objects[i*2+1];
    if(occlusion && obj.w==3.)continue;
    vec3 rel=o-obj.xyz;
    float t;
    if(obj.w==2. || obj.w==4.){
      vec3 a=-rel*inv,b=abs(inv)*bounds.xyz;
      vec3 nearT=a-b,farT=a+b;
      t=max(nearT.x,max(nearT.y,nearT.z));
      if(t>min(farT.x,min(farT.y,farT.z)))continue;
    }else{
      vec3 q=rel/bounds.xyz,v=d/bounds.xyz;
      float A=dot(v,v),B=dot(q,v),C=dot(q,q)-1.;
      if(B>=0. || C<=0.)continue;
      float disc=B*B-A*C;
      if(disc<0.)continue;
      t=(-B-sqrt(disc))/A;
    }
    if(t>.045 && t<h.t){
      h=Hit(t,i);
      if(occlusion)break;
    }
  }
  return h;
}
vec3 radiance(Hit h,vec3 origin,vec3 ray){
  vec4 obj=objects[2*h.index];
  vec4 shape=objects[2*h.index+1];
  vec3 pos=origin+h.t*ray;
  vec3 screen=projectPoint(pos,eye,lens);
  vec3 col=obj.w==1.?vec3(.17,.124,.104):vec3(.41,.288,.205);
  if(inside(screen) && abs(depthAt(screen.xy)-screen.z)<1.25)
    col=textureLod(scene,screen.xy,1.4).rgb;
  if(obj.w==3.)return vec3(1.55,.56,.091)*shape.w;
  if(obj.w==2. && abs(pos.y-6.)<.145 && abs(pos.x-obj.x)<1.1)
     col+=vec3(1.25,.092,.008);
  return col;
}
void main(){
  float z=depthAt(uv);
  vec3 view=direction(uv),p=eye+view*z;
  float encoded=log2(1.+z)/8.;
  vec3 delta=vec3(0.);
  if(z>64. || p.y>20.){result=vec4(vec3(.5),encoded);return;}
  bool ground=p.y<.012;
  vec3 n=vec3(0.,1.,0.);
  vec2 px=1./vec2(textureSize(depths,0));
  if(!ground){
    vec3 a=point(uv+vec2(px.x,0.))-p,b=p-point(uv-vec2(px.x,0.));
    vec3 c=point(uv+vec2(0.,px.y))-p,d=p-point(uv-vec2(0.,px.y));
    n=cross(length(a)<length(b)?a:b,length(c)<length(d)?c:d);
    n=length(n)>.000001?normalize(n):normalize(-view);
    if(dot(n,view)>0.)n=-n;
  }
  vec3 base=textureLod(scene,uv,0.).rgb;
  float rnd=hash(gl_FragCoord.xy+seed*vec2(13.71,4.23));
  float rnd2=hash(gl_FragCoord.yx+seed*vec2(6.43,23.41));
  vec2 disk=vec2(cos(6.283*rnd),sin(6.283*rnd))*sqrt(rnd2);
  vec3 origin=p+n*.039;
  if(mode==1 || mode==4){
    vec2 a=p.xz+vec2(0.,run);
    float wet=ground?smoothstep(.48,.57,field(a*vec2(.21,.49))+.15*field(a*vec2(.7,3.8))+.035*sin(a.y*1.4))*(1.-smoothstep(230.,490.,a.y)):0.;
    float metal=(!ground && p.y>1.75 && abs(p.x)<9.)?.21:0.;
    float strength=ground?.045+.43*wet:metal;
    if(strength>.01){
      vec2 rip=vec2(noiseAt(a*vec2(3.5,25.)-seed*.006),noiseAt(a*vec2(1.2,12.)+seed*.008))-.5;
      vec3 normal=normalize(n+vec3(rip.x,0.,rip.y)*(ground?.087:.008));
      vec3 ray=normalize(reflect(normalize(view),normal)+vec3(disk,0.)*mix(.064,.013,wet));
      Hit h=trace(origin,ray,42.,false);
      if(h.index>=0){
        vec3 col=radiance(h,origin,ray);
        delta+=(col-base)*strength*(1.-smoothstep(16.,42.,h.t));
      }else if(ray.y<-.01){
        vec3 tc=projectPoint(origin-ray*origin.y/ray.y,eye,lens);
        if(inside(tc))delta+=(textureLod(scene,tc.xy,2.).rgb-base)*strength;
      }
    }
  }
  if(mode==2 || mode==4){
    vec3 sun=normalize(vec3(.32,.204,1.)+vec3(disk*.046,0.));
    if(dot(n,sun)>0. && trace(origin,sun,44.,true).index>=0)
      delta-=base*vec3(.28,.29,.26);
    // Occlusion of local light sources by other scene geometry.
    for(int i=0;i<4;i++){
      if(i>=count || objects[i*2].w!=3.)break;
      vec3 v=objects[i*2].xyz-origin;
      float dist=length(v);
      if(dist<11. && trace(origin,normalize(v+vec3(disk*.28,0.)),dist-.25,true).index>=0)
        delta-=vec3(.21,.095,.023)*objects[i*2+1].w/(1.+.06*dist*dist);
    }
  }
  if(mode==3 || mode==4){
    // One cosine-weighted diffuse bounce, with an analytic beach and sky.
    vec3 right=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));
    vec3 ray=normalize(right*disk.x+cross(n,right)*disk.y+n*sqrt(1.-rnd2));
    float plane=ray.y<-.001?-origin.y/ray.y:1e4;
    Hit h=trace(origin,ray,min(12.,plane),false);
    vec3 incoming=vec3(.19,.22,.28);
    if(h.index>=0){
      incoming=radiance(h,origin,ray);
    }else if(plane<12.){
      vec3 tc=projectPoint(origin+ray*plane,eye,lens);
      incoming=vec3(.81,.48,.244);
      if(inside(tc) && abs(depthAt(tc.xy)-tc.z)<.22)incoming=textureLod(scene,tc.xy,2.).rgb;
    }
    delta+=incoming*incoming*(.19+.23*base)*(1.-base);
  }
  // Reject history across silhouettes, camera cuts, changes of mode and new runs.
  vec3 prev=projectPoint(p,oldEye,oldLens);
  if(blend>0. && inside(prev)){
    vec4 old=textureLod(history,prev.xy,0.);
    if(abs(old.a-log2(1.+prev.z)/8.)<.0055)
      delta=mix(delta,clamp(old.rgb-.5,delta-.13,delta+.13),blend);
  }
  result=vec4(.5+delta*(1.-smoothstep(32.,64.,z)),encoded);
}`,Er=`
uniform highp sampler2D traced;
uniform int rtMode;
uniform float split;
vec3 resolveLight(vec2 tc,float z){
  if(rtMode==0 || tc.x<split)return vec3(0.);
  vec2 dp=1./vec2(textureSize(traced,0));
  float code=log2(1.+z)/8.;
  vec3 sum=vec3(0.);float total=.0001;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec4 tap=textureLod(traced,tc+dp*vec2(float(x),float(y)),0.);
    float w=(1.-smoothstep(.002,.012,abs(tap.a-code)))/(1.+float(x*x+y*y));
    sum+=(tap.rgb-.5)*w;total+=w;
  }
  return sum/total;
}`;function Tr(e,t,o,r){const n=e.createProgram();for(const[J,ce]of[[e.VERTEX_SHADER,r],[e.FRAGMENT_SHADER,kr]]){const G=e.createShader(J);if(e.shaderSource(G,ce),e.compileShader(G),!e.getShaderParameter(G,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(G)||"RT shader");e.attachShader(n,G)}if(e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(e.getProgramInfoLog(n)||"RT link");e.useProgram(n);const a=J=>e.getUniformLocation(n,J);for(const[J,ce]of[["noiseMap",0],["scene",3],["depths",4],["history",5]])e.uniform1i(a(J),ce);const l=t>>1,h=o>>1;e.activeTexture(e.TEXTURE0+5);const z=[0,1].map(()=>{const J=e.createTexture(),ce=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,J),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,l,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(const G of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,G,e.CLAMP_TO_EDGE);if(e.bindFramebuffer(e.FRAMEBUFFER,ce),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("RT framebuffer");return{texture:J,fb:ce}});e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE0);const T=new Float32Array(io*8);let g=0,i,f,E=0,F=0;const D=a("objects[0]"),X=a("eye"),Q=a("lens"),Ee=a("oldEye"),ge=a("oldLens"),Ze=a("count"),we=a("mode"),oe=a("run"),U=a("seed"),Xe=a("blend");return(J,ce,G)=>{if(!G.mode){F=0;return}e.useProgram(n);const je=f??ce,et=i===J&&F===G.mode&&Math.abs(E-J.traveled)<1.5&&Math.abs(ce.z-je.z)<.6;let xe=0;function We(v,V,ee,q,ve,qe,le,ne=0){xe<io&&T.set([v,V,ee,q,ve,qe,le,ne],8*xe++)}for(const v of J.effects){if(xe===4)break;v.kind==="boom"&&v.absZ-J.traveled<40&&v.absZ-J.traveled>-6&&We(v.x*3,1.15,v.absZ-J.traveled,3,1.43,1.24,1.12,Math.max(0,1-v.t/v.dur))}for(const v of J.members)if(v.alive){const V=J.mode==="ready",ee=J.ducking?.48:.89;We(3*(V?v.bx:v.wx),ee+1.6*J.jumpH,V?v.bz:v.wz,1,.32,ee,.28)}for(const v of J.towers){const V=v.absZ-J.traveled;V<-6||V>48||(We(v.x*3,2.58,V,2,1.05,2.58,.95),We(v.x*3,6,V,2,1.86,.87,1.39))}for(let v=0;v<9;v++)for(const V of[-1,1]){const ee=v+Math.floor(J.traveled/4)+1,q=Math.sin(ee*31+V*14);We(V*(12+1.6*q),.45+q*.39,ee*4-J.traveled-6,4,.98,.62+q*.44,1.03)}e.uniform4fv(D,T),e.uniform1i(Ze,xe),e.uniform1i(we,G.mode),e.uniform1f(oe,J.traveled),e.uniform1f(U,g%256),e.uniform1f(Xe,et?.72:0),e.uniform3f(X,ce.x,ce.y,ce.z),e.uniform3f(Q,ce.pitch,ce.zoom,ce.roll),e.uniform3f(Ee,je.x,je.y,je.z+E-J.traveled),e.uniform3f(ge,je.pitch,je.zoom,je.roll);const mt=z[g%2];e.activeTexture(e.TEXTURE0+5),e.bindTexture(e.TEXTURE_2D,z[1-g%2].texture),e.bindFramebuffer(e.FRAMEBUFFER,mt.fb),e.viewport(0,0,l,h),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,mt.texture),e.activeTexture(e.TEXTURE0),e.viewport(0,0,t,o),g++,f=ce,i=J,E=J.traveled,F=G.mode}}function zr(e,t,o){const r=document.createElement("nav");r.id="rt-controls",r.setAttribute("aria-label","Ray tracing");const n=document.createElement("div");n.id="rt-divider",n.innerHTML="<span>ULTRA</span><span>ULTRA RT</span>",e.append(r,n);const a=["R · RT",...wn.slice(1).map((g,i)=>`${i+1} · ${g}`),"B · Porovnat"];let l=4;function h(g){g===0?t.mode=t.mode?0:l:g===5?(t.split=!t.split,t.split&&!t.mode&&(t.mode=l)):t.mode=g,t.mode?l=t.mode:t.split=!1,T(),o()}const z=a.map((g,i)=>{const f=document.createElement("button");return f.textContent=g,f.onclick=()=>{h(i),f.blur()},r.append(f),f});function T(){z[0].textContent=t.mode?"R · RT ON":"R · RT OFF",z.forEach((g,i)=>g.setAttribute("aria-pressed",String(i===0?!!t.mode:i===5?t.split:t.mode===i))),n.hidden=!t.split}T(),r.addEventListener("pointerdown",g=>g.stopPropagation()),document.addEventListener("keydown",g=>{if(g.repeat||g.ctrlKey||g.altKey||g.metaKey)return;const i=["KeyR","Digit1","Digit2","Digit3","Digit4","KeyB"].indexOf(g.code);i>=0&&h(i)})}function Qo(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2");let o=null,r=0;return{reset(){o&&e.deleteQuery(o),o=null,r=0},measure(n){if(!t){n();return}if(o&&e.getQueryParameter(o,e.QUERY_RESULT_AVAILABLE)){if(e.getParameter(t.GPU_DISJOINT_EXT))r=0;else{const a=e.getQueryParameter(o,e.QUERY_RESULT)/1e6;r=r?r*.88+.12*a:a}e.deleteQuery(o),o=null}if(o){n();return}if(o=e.createQuery(),!o){n();return}e.beginQuery(t.TIME_ELAPSED_EXT,o);try{n()}finally{e.endQuery(t.TIME_ELAPSED_EXT)}},label(){return r?` · GPU ${r.toFixed(1)} ms`:""}}}const gt=8,xo=1,Rr=3.4;function Ar(){const e=[3,4,3,4,3,3],t=[];let o=0;return e.forEach((r,n)=>{for(let a=0;a<r;a++)t.push({bx:(a-(r-1)/2)*.46+_(-.06,.06),bz:n*.55+_(-.08,.08),phase:_(0,Math.PI*2),variant:o++%3,alive:!0,wx:0,wz:0})}),t}function co(){return{mode:"ready",time:0,traveled:0,prevTraveled:0,speed:hn,groupX:0,lean:0,jumpT:0,jumpH:0,airborne:!1,ducking:!1,members:Ar(),fallen:[],towers:[],mines:[],trenches:[],shots:[],strikes:[],stragglers:[],supplies:[],tight:0,landingT:0,thopter:null,smokes:[],effects:[],popups:[],decals:[],events:[],genAt:85,survivors:Tt,score:0,bonusScore:0,finalScore:0,shake:0,damageFlash:0,timeScale:1,firstChunk:!0,barrageT:7,ambientT:1,thopterT:6}}function ot(e,t,o,r,n){const a={x:r??_(-1.8,1.8),absZ:t,fenceHalfW:n??_(.7,.95),fenceHalfD:_(1.6,2.1),cooldown:_(.4,1),volleyCooldown:_(2.5,5),flash:0,canVolley:o>.3&&Math.random()<.55,aim:null,burst:null};return e.towers.push(a),a}function yt(e,t,o){e.supplies.push({x:Fe(t,-2.7,2.7),absZ:o,taken:!1})}function Qt(e,t,o,r,n=0,a=2.4){const l=r??3+Math.floor(o*4)+Math.floor(_(0,2));for(let h=0;h<l;h++)e.mines.push({x:Fe(n+_(-a,a),-2.6,2.6),absZ:t+_(-5,6),exploded:!1})}function Jo(e,t){const o=Math.random()<.5?1:-1,r=6;for(let n=0;n<r;n++)e.mines.push({x:o*(-2.2+4.4*n/(r-1)),absZ:t+n*3.5,exploded:!1})}function yo(e,t,o){if(o<.3||Math.random()<.5){const a=_(-1.5,1.5),l=1.2+o*.7;return e.trenches.push({x0:Math.max(a-l,-Wt),x1:Math.min(a+l,Wt),absZ:t}),{gapX:null}}const r=_(-1.9,1.9),n=.75;return e.trenches.push({x0:-Wt,x1:r-n,absZ:t}),e.trenches.push({x0:r+n,x1:Wt,absZ:t}),{gapX:r}}function Sr(e){const t=e.genAt,o=ie(t/ht),r=.5+.5*Math.sin(t*.016+1.2),n=ie(o*.55+r*.5);if(Math.random()<(e.survivors<Tt?.3:.12)&&e.stragglers.push({x:_(-2.2,2.2),absZ:t+_(10,30),taken:!1}),e.firstChunk){e.firstChunk=!1,ot(e,t+10,o,_(-1,1)),e.genAt+=95;return}const a=Math.random();if(n<.35){if(a<.5){const l=ot(e,t,o);if(Math.random()<.5){const h=Math.random()<.5?1:-1;yt(e,l.x+h*(l.fenceHalfW+.55),l.absZ+_(-1,1))}}else a<.78?(Qt(e,t,o,3),Math.random()<.5&&yt(e,_(-1.6,1.6),t+_(-3,4))):yo(e,t,o);e.genAt+=me(90,62,o)*_(.9,1.15);return}if(n<.7){if(a<.38)ot(e,t,o),Math.random()<.45&&ot(e,t+_(20,30),o);else if(a<.5){const l=yo(e,t,o);l.gapX!==null&&o>.35&&e.mines.push({x:Fe(l.gapX+(Math.random()<.5?1.3:-1.3),-2.6,2.6),absZ:t+10,exploded:!1}),l.gapX!==null&&Math.random()<.5&&yt(e,l.gapX,t+_(2,4))}else if(a<.72)Qt(e,t,o),Math.random()<.6&&yt(e,_(-1.6,1.6),t+_(-3,4));else if(a<.88)Jo(e,t),Math.random()<.5&&yt(e,_(-.8,.8),t+_(6,12));else{const l=_(-1.8,1.8);ot(e,t,o,l),Qt(e,t+_(4,10),o,2+Math.floor(o*3),-Math.sign(l)*1.4,1.2)}e.genAt+=me(80,50,o)*_(.85,1.2);return}if(a<.35){const l=1.5+_(0,.25);ot(e,t,o,-l,.75),ot(e,t+_(-3,3),o,l,.75),Math.random()<.6&&yt(e,_(-.3,.3),t+_(-2,2)),e.genAt+=me(80,52,o)*_(.9,1.15)}else if(a<.6&&o>.35){let l=Math.random()<.5?1:-1;for(let h=0;h<4;h++)ot(e,t+h*40,o,l*_(1.3,1.7),.8),l=-l;Math.random()<.6&&yt(e,_(-.5,.5),t+60),e.genAt+=40*4+35}else a<.8?(yo(e,t,o),Qt(e,t+14,o,3+Math.floor(o*3)),e.genAt+=me(85,55,o)*_(.9,1.2)):(Jo(e,t),ot(e,t+26,o),e.genAt+=me(85,60,o)*_(.9,1.15))}function Qe(e,t,o,r,n){e.effects.push({kind:t,x:o,absZ:r,t:0,dur:n,seed:Math.random()*1e3})}function nt(e,t,o){if(!t.alive)return;const r=e.challenge;if(r&&!r.medic&&e.members[pt[1]].alive&&t!==e.members[pt[1]]){r.medic=22,e.popups.push({text:"LÉČITEL",x:t.wx,absZ:e.traveled+t.wz,t:0,color:"#85ffbe"});return}r&&dr(e),t.alive=!1,e.survivors--;const n=o==="mine";e.fallen.push({x:t.wx,absZ:e.traveled+t.wz,t:0,kind:o,variant:t.variant,vx:n?_(-2.2,2.2):_(-.3,.3),vz:n?_(.5,2.2):0,fly:n}),e.popups.push({text:"-1",x:t.wx,absZ:e.traveled+t.wz,t:0,color:"#ff7a5c"}),e.damageFlash=1,e.shake=Math.max(e.shake,.3),e.events.push("hit"),o==="shot"&&Qe(e,"spark",t.wx,e.traveled+t.wz,.4),e.survivors<=0&&e.mode==="running"&&(e.mode="lost",e.loseReason=e.loseReason??"wipe",e.finalScore=Math.floor(e.traveled*to)+e.bonusScore,e.events.push("lose"))}function St(e,t,o,r){e.smokes.length>=14&&e.smokes.shift(),e.smokes.push({x:t,absZ:o,t:0,dur:r,seed:Math.random()*1e3})}function Pr(e,t){t.exploded=!0,Qe(e,"boom",t.x,t.absZ,.7),St(e,t.x,t.absZ,_(5,8)),e.decals.push({x:t.x,absZ:t.absZ,r:.9}),e.shake=Math.max(e.shake,.9),e.events.push("boom");const o=t.absZ-e.traveled;let r=0;for(const n of e.members)!n.alive||e.airborne||Math.abs(n.wx-t.x)<1&&Math.abs(n.wz-o)<1.3&&(nt(e,n,"mine"),r++);r>=2&&(e.timeScale=.3)}function Lr(e,t){if(t.done=!0,Qe(e,"splash",t.x,t.impactAbsZ,.55),e.events.push("splash"),t.kind!=="ground")return;const o=t.impactAbsZ-e.traveled;for(const r of e.members)!r.alive||e.airborne||Math.abs(r.wx-t.x)<.55&&Math.abs(r.wz-o)<.8&&nt(e,r,"shot")}function Fr(e,t){if(t.taken=!0,e.challenge&&(e.challenge.saves++,wt(e,"ZÁCHRANA",300,24)),e.events.push("pickup"),Qe(e,"join",t.x,t.absZ,.7),e.survivors<Tt){const o=e.members.find(r=>!r.alive);if(o){o.alive=!0,e.survivors++,e.popups.push({text:"+1 FREMEN",x:t.x,absZ:t.absZ,t:0});return}}e.challenge||(e.bonusScore+=300,e.popups.push({text:"+300",x:t.x,absZ:t.absZ,t:0}))}function _r(e,t){if(Math.random()<.4)t.aim={t:Yt,dur:Yt,x:Fe(e.groupX+_(-1.6,1.6),-2.8,2.8),kind:"ground",relZ:_(5,7)};else{const r=e.members.filter(a=>a.alive),n=r[Math.floor(Math.random()*r.length)];t.aim={t:Yt,dur:Yt,x:Fe(((n==null?void 0:n.wx)??e.groupX)+_(-.2,.2),-2.9,2.9),kind:"direct",relZ:1.5}}}function Zr(e,t){const o=t.aim;t.aim=null;const r=o.kind==="ground",n=r?5:3+Math.floor(_(0,3));t.burst={kind:o.kind,x:o.x,relZ:o.relZ,left:n,n,t:0,interval:r?.11:.09}}function Dr(e,t,o){const r=t.burst,n=r.n-r.left,a=t.absZ-e.traveled,l=Math.max(a/(Uo+e.speed),.35);if(r.kind==="direct"){const h=Fe(r.x+_(-.08,.08)+n*_(-.16,.16),-2.9,2.9);e.shots.push({x:t.x,absZ:t.absZ-1.5,prevAbsZ:t.absZ-1.5,originZ:t.absZ-1.5,vx:(h-t.x)/l,kind:"direct",halfW:Yo,done:!1,impactAbsZ:e.traveled+l*e.speed-1.4,tx:h})}else{const h=r.n<=1?0:n/(r.n-1),z=me(r.relZ,1,h),T=Fe(r.x+(e.groupX-r.x)*.25*h+_(-.12,.12),-2.8,2.8);e.shots.push({x:t.x,absZ:t.absZ-1.5,prevAbsZ:t.absZ-1.5,originZ:t.absZ-1.5,vx:(T-t.x)/l,kind:"ground",halfW:Yo,done:!1,impactAbsZ:e.traveled+l*e.speed+z,tx:T})}t.flash=.1,e.events.push("shoot"),r.left--,r.left<=0?(t.burst=null,t.cooldown=me(1.7,.85,o)*_(.7,1.3)):r.t+=r.interval}function Nr(e,t){const o=e.landingT;e.landingT+=t;const r=e.landingT;o<=0&&r>0&&(e.events.push("incoming"),e.events.push("rumble")),o<xo&&r>=xo&&(e.shake=1.1,e.events.push("boom"),Qe(e,"boom",0,gt,.7),St(e,-.9,gt+.3,6),St(e,.9,gt+.6,6));const n=xo+.45;for(let a=0;a<e.members.length;a++){const l=e.members[a],h=n+a%7*.1+Math.floor(a/7)*.22,z=ie((r-h)/.85),T=(a*.37%1-.5)*.5;if(z<=0)l.wx=T,l.wz=gt+.9;else{const g=z*z*(3-2*z);l.wx=me(T,l.bx,g),l.wz=me(gt-.6,l.bz,g)}}o<2.9&&r>=2.9&&(e.popups.push({text:"VPŘED!",x:0,absZ:6,t:0}),e.events.push("horn")),r>=Rr&&(e.mode="running")}function Ur(e,t,o){e.timeScale=Math.min(1,e.timeScale+(1-e.timeScale)*t*4+t*.3);const r=e.challenge;r&&e.mode==="running"&&(e.timeScale=Math.min(e.timeScale,ur(e,o,t)));const n=t*e.timeScale;e.time+=n,e.shake=Math.max(0,e.shake-t*2.2),e.damageFlash=Math.max(0,e.damageFlash-t*3);for(const i of e.fallen)i.t+=n;e.fallen=e.fallen.filter(i=>i.t<1.4);for(const i of e.effects)i.t+=n;e.effects=e.effects.filter(i=>i.t<i.dur);for(const i of e.popups)i.t+=n;e.popups=e.popups.filter(i=>i.t<1.3);for(const i of e.towers)i.flash=Math.max(0,i.flash-n);for(const i of e.smokes)i.t+=n;if(e.smokes=e.smokes.filter(i=>i.t<i.dur&&i.absZ-e.traveled>-8),e.mode==="landing"){Nr(e,n);return}if(e.mode!=="running")return;const a=ie(e.traveled/ht);e.speed=me(hn,Jn,a)+(r?ie((e.traveled-1400)/100)*3:0),e.prevTraveled=e.traveled,e.traveled+=e.speed*n,r&&mr(e),e.score=Math.floor(e.traveled*to)+e.bonusScore;const l=(o.right?1:0)-(o.left?1:0);e.tight+=((o.tighten?1:0)-e.tight)*Math.min(1,t*7);const h=me(1,1.25,e.tight)*(1-.24*((r==null?void 0:r.fan)??0));e.groupX=Fe(e.groupX+l*er*h*(r!=null&&r.focus?t:n),-Go,Go),e.lean+=(l-e.lean)*Math.min(1,t*9),r&&hr(e,o,t),(r?r.jumpBuffer>0:o.jumpPressed)&&e.jumpT<=0&&!(r?o.duck:e.ducking)&&(e.jumpT=Wo,r&&(r.jumpBuffer=0)),e.jumpT=Math.max(0,e.jumpT-n),e.jumpH=e.jumpT>0?Math.sin(Math.PI*(1-e.jumpT/Wo)):0,e.airborne=e.jumpH>.3,e.ducking=o.duck&&e.jumpT<=0;const z=me(1,.42,e.tight);let T=!1;for(const[i,f]of e.members.entries())if(f.alive){f.wx=e.groupX+(f.bx+Math.sin(e.time*1.1+f.phase)*.12+Math.sin(e.time*.37+f.phase*2.3)*.07)*z,r&&pr(e,f,i),f.wz=f.bz+Math.sin(e.time*.8+f.phase*1.7)*.22;for(const E of e.towers){const F=E.absZ-E.fenceHalfD-e.traveled,D=E.absZ+E.fenceHalfD-e.traveled;if(f.wz<F-2.5||f.wz>D+1)continue;const X=E.fenceHalfW+.22,Q=f.wx-E.x;if(Math.abs(Q)>=X)continue;if(X-Math.abs(Q)>.55&&f.wz>=F&&f.wz<=D){Qe(e,"zap",f.wx,e.traveled+f.wz,.5),T||(e.events.push("zap"),T=!0),nt(e,f,"fence");break}const Ee=Math.sign(Q!==0?Q:e.groupX-E.x!==0?e.groupX-E.x:1);f.wx=E.x+Ee*X}}if(r&&(br(e,t,nt),e.mode!=="running"))return;for(;e.genAt<e.traveled+Qn+60;)Sr(e);for(const i of e.towers){const f=i.absZ-e.traveled;if(f>8&&f<64){if(i.burst)for(i.burst.t-=n;i.burst&&i.burst.t<=0;)Dr(e,i,a);else i.aim?(i.aim.t-=n,i.aim.t<=0&&Zr(e,i)):(i.cooldown-=n,i.cooldown<=0&&_r(e,i));i.canVolley&&f>14&&f<55&&(i.volleyCooldown-=n,i.volleyCooldown<=0&&(e.shots.push({x:Fe(e.groupX,-2,2),absZ:i.absZ-1.5,prevAbsZ:i.absZ-1.5,originZ:i.absZ-1.5,vx:0,kind:"volley",halfW:1.6,done:!1,impactAbsZ:-9999,tx:0}),e.events.push("volley"),i.volleyCooldown=me(5.5,3.2,a)*_(.8,1.25),i.flash=.2))}}if(!r&&e.traveled>110&&(e.barrageT-=n,e.barrageT<=0)){const i=3+Math.floor(a*3+_(0,2)),f=Fe(e.groupX+_(-1.5,1.5),-2.3,2.3);for(let E=0;E<i;E++){const F=_(1.15,1.65),D=_(-.5,6);e.strikes.push({x:Fe(f+_(-1.5,1.5),-2.7,2.7),absZ:e.traveled+D+e.speed*F,t:F,dur:F,seed:Math.random()*1e3})}e.events.push("incoming"),e.barrageT=me(5.5,2.8,a)*_(.75,1.3)}if(e.ambientT-=n,e.ambientT<=0){const f=(Math.random()<.5?-1:1)*_(3.4,5.4),E=e.traveled+_(8,55),F=Math.random()<.45;Qe(e,F?"splash":"boom",f,E,.8),!F&&Math.random()<.55&&St(e,f,E,_(4,8)),Math.random()<.5&&e.events.push("rumble"),e.ambientT=_(.7,1.9)}if(!r&&a>.4&&!e.thopter&&(e.thopterT-=n,e.thopterT<=0&&(e.thopter={x:Fe(e.groupX+_(-1.2,1.2),-2.4,2.4),t:0,warn:1.1,dur:2,impactsFired:0},e.events.push("thopter"))),e.thopter){const i=e.thopter;if(i.t+=n,i.t>i.warn){const f=ie((i.t-i.warn)/(i.dur-i.warn)),E=14,F=Math.min(E,Math.floor(f*E)+1);for(;i.impactsFired<F;){const D=i.impactsFired++,X=52-D/(E-1)*60,Q=i.x+(r?Math.sin(D*17)*.21:_(-.25,.25)),Ee=e.traveled+X;Qe(e,"boom",Q,Ee,.5),e.decals.push({x:Q,absZ:Ee,r:.45}),D%3===0&&St(e,Q,Ee,_(3.5,5.5)),D%4===0&&e.events.push("boom"),e.shake=Math.max(e.shake,.25);for(const ge of e.members)!ge.alive||e.airborne||Math.abs(ge.wx-Q)<.5&&Math.abs(ge.wz-X)<1&&nt(e,ge,"mine")}}i.t>=i.dur&&(e.thopter=null,e.thopterT=me(15,8,a)*_(.8,1.3))}for(const i of e.strikes)if(i.t-=n,i.t<=0){Qe(e,"boom",i.x,i.absZ,.7),St(e,i.x,i.absZ,_(4,7)),e.decals.push({x:i.x,absZ:i.absZ,r:.8}),e.shake=Math.max(e.shake,.55),e.events.push("boom");const f=i.absZ-e.traveled;for(const E of e.members)!E.alive||e.airborne||Math.abs(E.wx-i.x)<.75&&Math.abs(E.wz-f)<1&&nt(e,E,"mine")}e.strikes=e.strikes.filter(i=>i.t>0);for(const i of e.shots)i.prevAbsZ=i.absZ,i.absZ-=Uo*n,i.x+=i.vx*n,!i.done&&i.kind!=="volley"&&i.absZ<=i.impactAbsZ&&Lr(e,i),i.absZ-e.traveled<-6&&(i.done=!0);const g=(i,f)=>i-e.prevTraveled>f&&i-e.traveled<=f;for(const i of e.members)if(i.alive){for(const f of e.trenches)g(f.absZ,i.wz)&&!e.airborne&&i.wx>=f.x0&&i.wx<=f.x1&&nt(e,i,"trench");if(i.alive){for(const f of e.mines)!f.exploded&&g(f.absZ,i.wz)&&!e.airborne&&Math.abs(i.wx-f.x)<.5&&Pr(e,f);if(i.alive){for(const f of e.stragglers)!f.taken&&g(f.absZ,i.wz)&&Math.abs(i.wx-f.x)<.8&&Fr(e,f);for(const f of e.supplies)!f.taken&&g(f.absZ,i.wz)&&Math.abs(i.wx-f.x)<.6&&(f.taken=!0,r?wt(e,"VODA",150,15):(e.bonusScore+=150,e.popups.push({text:"+150",x:f.x,absZ:f.absZ,t:0,color:"#ffd34d"})),e.events.push("pickup"),Qe(e,"join",f.x,f.absZ,.6));for(const f of e.shots)if(!(f.done||f.kind==="ground"||!(f.prevAbsZ-e.prevTraveled>i.wz&&f.absZ-e.traveled<=i.wz))&&(f.kind==="volley"?!e.ducking&&Math.abs(f.x-i.wx)<=f.halfW&&nt(e,i,"shot"):Math.abs(f.x-i.wx)<=f.halfW+.08&&(nt(e,i,"shot"),f.done=!0),!i.alive))break}}}e.mode==="running"&&(r&&(e.score=Math.floor(e.traveled*to)+e.bonusScore),e.towers=e.towers.filter(i=>i.absZ-e.traveled>-12),e.mines=e.mines.filter(i=>!i.exploded&&i.absZ-e.traveled>-8),e.trenches=e.trenches.filter(i=>i.absZ-e.traveled>-8),e.shots=e.shots.filter(i=>!i.done),e.stragglers=e.stragglers.filter(i=>!i.taken&&i.absZ-e.traveled>-6),e.supplies=e.supplies.filter(i=>!i.taken&&i.absZ-e.traveled>-6),e.decals=e.decals.filter(i=>i.absZ-e.traveled>-8),e.traveled>=ht&&(e.mode="won",e.finalScore=Math.floor(ht*to)+e.bonusScore+e.survivors*tr,e.events.push("win")))}const Rt=[["Pobřeží",12],["Ruiny",373],["Kaňon",690],["Písečná bouře",1010],["Brána města",1440]];function jr(e,t,o=!1){const r=document.createElement("nav");r.id="tour",r.setAttribute("aria-label","Prohlídka prostředí"),r.innerHTML=Rt.map(([T],g)=>`<button>${o?"":g+1+" · "}${T}</button>`).join("")+"<button>Zpět ×</button>";const n=Array.from(r.querySelectorAll("button"));let a=0,l=0,h=co();function z(T){a=(T+Rt.length)%Rt.length,l=0,h=co(),h.mode="running",h.speed=11,h.traveled=Rt[a][1],a!==4&&h.towers.push({x:1.55,absZ:h.traveled+39,fenceHalfW:.83,fenceHalfD:1.84,flash:0,aim:null,burst:null,canVolley:!1,volleyCooldown:0,cooldown:0}),n.forEach((g,i)=>g.setAttribute("aria-pressed",String(i===a)))}return n.forEach((T,g)=>T.onclick=()=>g===Rt.length?t():z(g)),e.append(r),e.classList.add("touring"),z(0),{destroy(){r.remove(),e.classList.remove("touring")},key(T){T==="Escape"&&t(),T==="ArrowLeft"&&z(a-1),T==="ArrowRight"&&z(a+1),/^[1-5]$/.test(T)&&z(Number(T)-1)},advance(T){l+=T,l>=5.2&&z(a+1);const g=Rt[a][1];h.time=l,h.traveled=g+11*l,h.groupX=-.48*Math.sin(l*.85),h.lean=-.13*Math.cos(l*.85);for(const f of h.members)f.wx=f.bx+h.groupX,f.wz=f.bz+.092*Math.cos(l+f.phase);const i=h.towers[0];if(i){const f=l-2.27;i.aim=f<0&&f>-.78?{kind:"ground",x:-1.55,t:-f,dur:.78,relZ:5}:null,i.flash=f>0?Math.max(0,.14-f):0;const E={x:-1.55,absZ:g+35,seed:127,t:f};h.effects=f>=0&&f<.7?[{...E,kind:"boom",dur:.7}]:[],h.smokes=f>=0?[{...E,dur:4}]:[]}return h}}}function Re(e){const t=ie(e);return t*t*(3-2*t)}function Cr(){let e,t=0,o=0,r=0;return n=>{var we,oe,U,Xe,J;const a=n.time;e!==n&&(e=n,o=n.groupX,r=0,t=a);const l=Math.max(0,Math.min(.1,a-t));t=a,o=me(o,n.groupX,1-Math.exp(-l*9)),r=me(r,n.lean,1-Math.exp(-l*5));const h=(oe=(we=n.crowd)==null?void 0:we.fusion)==null?void 0:oe.finale;if(h){const ce=Re(h/4.15),G=Re((h-4.25)/2.75);return{x:Math.sin(ce*Math.PI)*4.2-G*1.1,y:12.4-8.5*ce,z:-18.1-3.1*ce+4*G,pitch:.328-.53*ce-.06*G,zoom:.96+.085*G,roll:0,storm:0,canyon:.3,speed:0}}if((U=n.crowd)!=null&&U.rush){const ce=n.crowd.rush,G=Re(ce.boost*3),je=Re(n.survivors/360),et=Re(Math.log2(Math.max(1,n.survivors/200))/6);return{x:o*(1.22-.49*et)+n.shake*.2*Math.sin(a*86),y:10.4+je*2+n.shake*.18*Math.sin(a*69),z:-15.7-je*2.4-et*1.6,pitch:.328+et*.067,zoom:.96-.073*G-.037*n.shake,roll:-r*.047,storm:n.crowd.level===2?.35:0,canyon:n.crowd.fusion?Re((n.traveled-490)/240)*(1-Re((n.traveled-1620)/310)):n.crowd.level===1?1:.32,speed:1}}if(n.crowd)return{x:o*1.14,y:10.85,z:-16,pitch:.328,zoom:.96,roll:-r*.016,storm:0,canyon:n.crowd.fusion?Re((n.traveled-490)/240)*(1-Re((n.traveled-1620)/310)):n.crowd.level===1?1:.24,speed:.5};const z=Re((n.traveled-1390)/110),T=ie((n.speed-11)/8),g=n.shake,i=(n.challenge&&n.members[pt[2]].alive?.69:1)*Re((n.traveled-870)/130)*(1-Re((n.traveled-1120)/145)),f=Re((n.traveled-510)/135)*(1-Re((n.traveled-870)/160)),E=n.mode==="landing"?1-Re(n.landingT/3.38):0,F=n.mode==="ready",D=F?-1.35+.56*Math.sin(a*.23):o*1.65+n.groupX*.35+E*3.2+g*.125*Math.sin(a*84),X=F?1.66+.15*Math.sin(.31*a):4.72-z*1.15-E*3.1+.034*Math.sin(a*13.4)+g*.14*Math.cos(a*91),Q=F?-4.12:-9.75+z*1.51+E*3.66,Ee=F?.078:.128-E*.247-z*.046,ge=F?1.06:1.04-T*.096-g*.033+.07*Re((((Xe=n.challenge)==null?void 0:Xe.focus)??0)*3)-.095*(((J=n.challenge)==null?void 0:J.split)??0),Ze=F?0:-.027*r+.009*g*Math.cos(82*a);return{x:D,y:X,z:Q,pitch:Ee,zoom:ge,roll:Ze,storm:i,canyon:f,speed:T}}}const en=`#version 300 es
layout(location=0) in vec3 p;
out vec2 uv;
void main(){
  gl_Position=vec4(p.xy,0.,1.);
  uv=p.xy*.5+.5;
}`,Ir=e=>`#version 300 es
precision highp float;
in vec2 uv;
out vec4 pixel;
uniform highp sampler2D scene, depths;
uniform vec3 lens, weather;

uniform float height;
${e?Er:""}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
vec2 rotate(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
float distanceAt(vec2 tc){
  float raw=texture(depths,tc).r;
  // The infinite beach is ray traced and doesn't occupy the depth buffer.
  vec2 q=rotate((tc*2.-1.)/(vec2(1.32,1.76)*lens.y),-lens.z);
  float ground=height/max(.0001,sin(lens.x)-q.y*cos(lens.x));
  return min(ground,.1/max(.0005,1.0005-raw));
}
void main(){
  vec3 c=texture(scene,uv).rgb;
  float z=distanceAt(uv);
  ${e?"c=clamp(c+resolveLight(uv,z),0.,1.);":""}
  float jitter=hash(gl_FragCoord.xy);
  vec2 centre=uv-.5;
  float occ=0.;
  // Pair opposite depth samples to reject a sloping but unoccluded surface.
  if(z<45.){
    vec2 d=vec2(cos(jitter*3.14),sin(jitter*3.14));
    for(int i=0;i<5;i++){
      vec2 off=d*(.044+.062*float(i))/max(3.,z)*vec2(.75,1.);
      float a=z-distanceAt(uv+off),b=z-distanceAt(uv-off);
      occ+=smoothstep(.025,.34,a+b)*(1.-smoothstep(.36,1.2,max(abs(a),abs(b))));
      d=mat2(.31,.951,-.951,.31)*d;
    }
  }
  c*=1.-occ*.061;
  vec3 glow=textureLod(scene,uv,3.).rgb*.57+textureLod(scene,uv,5.).rgb*.43;
  c+=max(glow-.61,vec3(0.))*.122;
  // Occluded light shafts converge on the projected sun.
  float cs=cos(lens.x),sn=sin(lens.x);
  vec2 sun=.5+.5*vec2(1.32,1.76)*lens.y*rotate(vec2(.32,cs*.204+sn)/(cs-sn*.204),lens.z);
  vec2 delta=sun-uv;
  float rays=0.;
  for(int i=0;i<16;i++){
    vec2 q=uv+delta*(float(i)+jitter)*.047;
    vec3 tap=textureLod(scene,q,2.).rgb;
    rays+=smoothstep(.76,.994,dot(tap,vec3(.3,.55,.15)));
  }
  c+=vec3(1.,.72,.39)*rays*.0052*exp(-length(delta)*2.7)*(1.-weather.x*.8);
  // Peripheral motion only. Keep the centre of the track and HUD crisp.
  float edge=smoothstep(.31,.63,length(centre));
  vec2 shift=centre*edge*(weather.y*.009+weather.z*.022);
  c=mix(c,.5*(texture(scene,uv-shift).rgb+texture(scene,uv-shift*.45).rgb),edge*.49);
  c=(c-.45)*1.059+.441;
  c+=vec3(-.031,.003,.052)*(1.-smoothstep(.08,.52,c.g));
  c*=1.-.19*dot(centre,centre);
  pixel=vec4(c+(jitter-.5)*.016,1.);
}`;function Br(e,t,o,r,n){const a=e.createProgram();for(const[F,D]of[[e.VERTEX_SHADER,en],[e.FRAGMENT_SHADER,Ir(!!n)]]){const X=e.createShader(F);if(e.shaderSource(X,D),e.compileShader(X),!e.getShaderParameter(X,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(X)||"Composite shader");e.attachShader(a,X)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a)||"Composite link");e.useProgram(a);const l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l);const h=F=>e.getUniformLocation(a,F);for(const F of[3,4]){const D=F===4;e.activeTexture(e.TEXTURE0+F),e.uniform1i(h(D?"depths":"scene"),F);const X=e.createTexture();e.bindTexture(e.TEXTURE_2D,X),e.texStorage2D(e.TEXTURE_2D,D?1:6,D?e.DEPTH_COMPONENT24:e.RGBA8,o,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,D?e.NEAREST:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,D?e.NEAREST:e.LINEAR_MIPMAP_LINEAR);for(const Q of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,Q,e.CLAMP_TO_EDGE);e.framebufferTexture2D(e.FRAMEBUFFER,D?e.DEPTH_ATTACHMENT:e.COLOR_ATTACHMENT0,e.TEXTURE_2D,X,0)}if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Composite framebuffer");e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE0),e.useProgram(t);const z=n?Tr(e,o,r,en):null,T=h("rtMode"),g=h("split");n&&(e.useProgram(a),e.uniform1i(h("traced"),5),e.useProgram(t));const i=h("lens"),f=h("weather"),E=h("height");return{begin(){e.bindFramebuffer(e.FRAMEBUFFER,l)},finish(F,D,X){e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE0+3),e.generateMipmap(e.TEXTURE_2D),e.activeTexture(e.TEXTURE0),e.disable(e.DEPTH_TEST),n&&(z==null||z(X,F,n)),e.useProgram(a),n&&(e.uniform1i(T,n.mode),e.uniform1f(g,n.split?.5:0)),e.uniform3f(i,F.pitch,F.zoom,F.roll),e.uniform3f(f,F.storm,F.speed,D),e.uniform1f(E,F.y),e.disable(e.DEPTH_TEST),e.drawArrays(e.TRIANGLES,0,3),e.useProgram(t)}}}const Mn=`
uniform vec3 lensSettings;
uniform vec3 climate;
vec2 rotateLens(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
const vec3 sun = vec3(.32,.204,1.);
vec3 shadowCoord(vec3 p) {
  return vec3((p.xz-p.y*sun.xz/sun.y+vec2(18.,12.))/vec2(36.,60.),.94-p.y/32.);
}`,Or=`#version 300 es
precision highp float;
layout(location=0) in vec3 p;
layout(location=1) in vec3 base;
layout(location=2) in vec3 size;
layout(location=3) in vec3 skew;
layout(location=4) in vec4 tint;
uniform vec3 eye;
uniform float angle,clock,distanceRun;
uniform highp int pass;
out vec3 world;
out vec3 localPos;
out vec4 color;
out vec3 rounded;
${Mn}
void main(){
  color=tint;
  localPos=p;
  rounded=vec3(0.);
  world=base+p*size;
  world.xz+=p.y*(skew.xy+(skew.z-1.)*size.xz*p.xz);
  if(pass==0){gl_Position=vec4(p.xy,1.,1.);return;}
  // Effects use the same quad buffer for floor decals and camera-facing ribbons.
  if(pass==4 && ((tint.w>=6. && tint.w<8.) || tint.w>=12.)){
    world=base+vec3(p.x*size.x,0.,(p.y-.5)*size.z);
  }
  if(pass==4 && tint.w>=8. && tint.w<12.){
    vec3 travel=skew;
    vec3 across=cross(travel,eye-base);
    world=base+p.y*travel+p.x*size.x*across/max(.00001,length(across));
  }
  if(tint.w==-1.){
    vec3 n=(p-vec3(0.,.5,0.))/max(abs(size),vec3(.001));
    n.y-=dot(n.xz,skew.xy)/max(size.y,.001);
    rounded=normalize(n);
  }
  if(tint.w==-3.){
    float seed=base.x*7.13+base.z+distanceRun;
    float angleRock=atan(p.x,p.z);
    float strata=sin(seed+p.y*21.)*.053+sin(seed*2.7+p.y*9.)*.073;
    world.xz+=size.xz*p.xz*(strata+.19*sin(seed+angleRock*5.));
    world.y+=size.y*p.y*(.14*sin(angleRock*3.+seed)+.07*sin(angleRock*7.-seed));
  }
  if(tint.w==-2.){
    if(lensSettings.z>0.){
      float wind=sin(clock*3.3+base.x*1.2+6.*p.y)+climate.x*1.6;
      world.x-=(.15+.095*wind)*(1.-p.y);
      world.z+=.19*abs(p.x)*abs(p.x)*4.-.11*wind*(1.-p.y);
      world.y+=.11*sin(p.x*7.+base.x)*pow(1.-p.y,3.);
    }
    float fold=sin(28.*p.x+2.*p.y+base.x)*.036+sin(54.*p.x+3.*p.y)*.012;
    world.z+=fold+(.11*sin(clock*7.+base.x*3.+p.y*4.+p.x*5.)-.095)*(1.-p.y);
    world.y+=.05*sin(p.x*11.+base.x+clock*5.)*pow(1.-p.y,3.);
  }
  if(pass==1){
    gl_Position=vec4(shadowCoord(world)*2.-1.,1.);
    if(tint.w>0.)gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  vec3 v=world;
  if(pass==3)v.y=-v.y;
  v-=eye;
  float c=cos(angle),s=sin(angle),d=c*v.z-s*v.y;
  vec2 frame=rotateLens(vec2(v.x,c*v.y+s*v.z),lensSettings.y);
  gl_Position=vec4(vec2(1.32,1.76)*lensSettings.x*frame,1.001*d-.2,d);
}`,Xr=`#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 world,localPos,rounded;
in vec4 color;
uniform highp int pass;
uniform vec3 eye, flare;
uniform float angle, distanceRun, clock;
uniform vec2 resolution;
uniform sampler2D noiseMap, mirrorMap;
uniform sampler2DShadow depthMap;
out vec4 pixel;
${Mn}
const vec3 haze=vec3(1.38,.69,.305);
const vec3 sunlight=vec3(4.6,2.52,1.16);
float noise2(vec2 u){return texture(noiseMap,u/256.).r;}
float terrain(vec2 u){
  return .54*noise2(u)+.27*noise2(u*2.15)+.13*noise2(u*4.25)+.06*noise2(u*8.7);
}
vec3 film(vec3 x){
  x=max(x,vec3(0.));
  return sqrt(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.));
}
float visibility(vec3 p,float bias){
  vec3 uv=shadowCoord(p);
  float boundary=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
  uv.z-=bias;
  float v=0.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)
    v+=texture(depthMap,uv+vec3(float(i),float(j),0.)*.00068);
  return mix(1.,v/9.,smoothstep(.0,.06,boundary));
}
vec3 sky(vec3 d){
  float r=length(d-normalize(sun));
  vec2 u=d.xy*vec2(4.,15.)+vec2(clock*.013,0.);
  float clouds=terrain(u+terrain(u*1.6));
  vec3 col=mix(haze,vec3(.087,.177,.235),smoothstep(.015,.42,d.y+.13*(clouds-.5)));
  col=mix(col,vec3(.745,.38,.192),.47*smoothstep(.47,.78,clouds));
  col+=sunlight*(.012/(.008+r*r)+.105*exp(-r*4.));
  col+=vec3(8.,7.,6.)*(1.-smoothstep(.044,.0455,r));
  if(lensSettings.z>0.){
    float billows=terrain(d.xy*vec2(10.,21.)+vec2(clock*.092,0.)+clouds*3.);
    col*=.71+.28*billows;
    col=mix(col,vec3(.48,.231,.083)*(.53+billows),climate.x*.94);
    col=mix(col,vec3(.096,.124,.152),.38*climate.y);
  }
  return col;
}
vec3 air(vec3 col,vec3 p,vec3 view){
  float fog=1.-exp(-.0105*max(0.,p.z-1.)*(1.+.42*exp(-abs(p.y)*.32)));
  float dust=terrain(vec2(p.x*.095+clock*.12,p.z*.065+p.y*.27));
  fog+=.19*smoothstep(.43,.78,dust)*exp(-abs(p.y)*.54);
  if(lensSettings.z>0.){
    float drift=terrain(p.xz*vec2(.093,.21)+vec2(clock*.45,p.y*.73));
    fog+=climate.x*(.18+.67*drift)*smoothstep(0.,39.,p.z+6.);
    fog*=1.-climate.y*.27;
    col*=1.-.27*climate.y;
  }
  float scatter=pow(max(0.,dot(-view,normalize(sun))),26.);
  return mix(col,mix(haze,vec3(.65,.274,.093),climate.x)*(.74+.75*scatter),clamp(fog,0.,1.));
}
vec3 flashLight(vec3 p){
  vec3 diff=flare-p;
  return vec3(7.,1.2,.15)/(1.+dot(diff,diff));
}
vec3 ground(vec3 hit,vec3 ray,vec2 uv){
  vec2 a=hit.xz+vec2(0.,distanceRun);
  float beds=terrain(a*vec2(.21,.49));
  float tide=beds+.15*terrain(a*vec2(.7,3.8))+.035*sin(a.y*1.4);
  float pool=smoothstep(.514,.554,tide);
  if(lensSettings.z>0.)pool*=1.-.94*smoothstep(230.,490.,a.y);
  float sand=terrain(a*vec2(2.,13.));
  float wave=noise2(a*vec2(1.2,12.)+clock*.34)-.5;
  float wave2=noise2(a*vec2(3.5,25.)-clock*.41)-.5;
  float grain=noise2(a*78.);
  vec3 n=normalize(vec3(wave2*.095,1.,.17*wave+.062*wave2));
  if(lensSettings.z>0.){
    float ridge=sin(25.*a.y+11.*terrain(a*1.47)+a.x*2.7+3.*terrain(a*4.2));
    ridge*=smoothstep(.24,.68,terrain(a*.7))*(1.-smoothstep(8.,23.,hit.z));
    float fine=terrain(a*vec2(24.,38.));
    n=normalize(n+vec3((fine-.5)*.32,0.,ridge*.067)*(1.-pool));
    sand+=.17*ridge*(1.-pool)+.24*(fine-.5);
  }
  vec3 reflected=reflect(ray,n);
  float gloss=pow(max(dot(reflected,normalize(sun)),0.),144.);
  float shadow=visibility(hit,.0006);
  vec3 albedo=mix(vec3(.24,.122,.056),vec3(.068,.036,.023),smoothstep(.27,.56,tide));
  albedo*=.38+.92*sand+.39*grain;
  vec3 col=albedo*(vec3(.29,.375,.47)+sunlight*max(.025,dot(n,normalize(sun)))*shadow+flashLight(hit));
  float fresnel=pow(1.-abs(ray.y),4.);
  vec3 reflection=sky(reflected);
  vec4 obj=texture(mirrorMap,uv+vec2(wave2*.006,wave*.025+wave2*.007));
  reflection=mix(reflection,obj.rgb*obj.rgb*.54,obj.a);
  col=mix(col,reflection,(.035+.56*pool)*(.34+.66*fresnel));
  col+=sunlight*gloss*shadow*(.08+pool*.79);
  vec3 virtualLight=vec3(flare.x,-flare.y,flare.z);
  vec3 trace=eye+ray*((virtualLight.y-eye.y)/ray.y);
  vec2 separation=(trace.xz-virtualLight.xz)*vec2(.95,.56)+vec2(wave2,wave);
  col+=vec3(2.5,.51,.048)*pool*exp(-dot(separation,separation));
  float line=abs(fract(a.x/3.+.5)-.5);
  float track=1.-smoothstep(.002,.011+fwidth(line),line);
  if(abs(a.x)<9.06)col+=vec3(.92,.57,.29)*track*(abs(a.x)>8.9?.48:.045);
  return air(col,hit,-ray);
}
void main(){
  if(pass==1){pixel=vec4(1.);return;}
  vec2 uv=gl_FragCoord.xy/resolution;
  if(pass==0){
    vec2 q=rotateLens((uv*2.-1.)/(vec2(1.32,1.76)*lensSettings.x),-lensSettings.y);
    float c=cos(angle),s=sin(angle);
    vec3 ray=normalize(vec3(q.x,c*q.y-s,c+s*q.y));
    vec3 col=sky(ray);
    if(ray.y<-.01){
      vec3 hit=eye-ray*(eye.y/ray.y);
      col=mix(col,ground(hit,ray,uv),smoothstep(.01,.055,-ray.y));
    }
    pixel=vec4(film(col),1.);return;
  }
  if(world.y<-.002)discard;
  if(color.a==-4. && world.z<0. && pass==2){
    // Fade only nearby structure so the party remains visible as the camera passes.
    float fade=smoothstep(-5.3,-.55,world.z);
    if(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))>fade)discard;
  }
  if(pass==4){
    vec2 p=localPos.xy-vec2(0.,.5);
    float r=2.*length(p);
    float strength=mod(color.w,2.);
    if(color.w>=12.){
      // Soft pressure marks on dry ground, expanding capillary waves in the shallows.
      if(color.w>=14.){
        float wave=sin(43.*r-4.*strength)*.5+.5;
        float foam=exp(-19.*abs(r-.68))*wave;
        pixel=vec4(color.rgb,strength*foam*.56);
      }else{
        float toe=length((p-vec2(0.,.128))*vec2(2.64,3.55));
        float heel=length((p+vec2(0.,.229))*vec2(3.43,5.86));
        float printMask=1.-smoothstep(.44,1.14,min(toe,heel));
        pixel=vec4(color.rgb,printMask*strength*.46);
      }
      return;
    }
    if(color.w>=8.){
      float a=abs(2.*p.x);
      float streak=color.w>=10.?1.-localPos.y:1.;
      float core=exp(-a*a*190.);
      pixel=vec4(mix(color.rgb,vec3(1.,.96,.79),core*.91),
                 strength*streak*min(1.,core*1.6+.64*exp(-a*4.5)));return;
    }
    if(color.w>=6.){
      float d=abs(r-.82);
      float aa=max(fwidth(r),.018);
      float rim=1.-smoothstep(.012,.012+aa,d);
      float fade=1.-smoothstep(.88,1.,r);
      pixel=vec4(mix(color.rgb,vec3(1.,.84,.49),rim*.34),
        fade*strength*min(1.,rim+.47*exp(-d*19.)+.11));return;
    }
    if(color.w>=2. && color.w<4.){
      pixel=vec4(mix(color.rgb,vec3(1.,.98,.83),exp(-r*r*39.)),
        strength*min(1.,exp(-r*r*42.)+exp(-r*r*5.)*.63));return;
    }
    float f=terrain(6.*p+vec2(world.x*.37,clock*-.87)+terrain(world.xy*2.-clock));
    float density=1.-smoothstep(.07,.96,r+.77*(f-.49));
    if(color.w>=4.){
      vec2 flow=vec2(world.x*3.,world.y*2.-clock*4.);
      float curl=terrain(flow+4.*f);
      float billow=terrain(flow*2.7+3.*curl);
      float heat=clamp(.43*density+1.24*curl+.87*billow-.89-.32*p.y,0.,1.);
      density=clamp(density*1.41+(billow-.5)*.8-r*.16,0.,1.);
      vec3 fire=mix(vec3(.18,.115,.076),vec3(1.,.26,.018),smoothstep(.17,.48,heat));
      fire=mix(fire,vec3(1.,.95,.58),smoothstep(.47,.85,heat));
      pixel=vec4(fire,strength*smoothstep(.015,.66,density)*(1.-smoothstep(.72,1.,r)));return;
    }
    vec3 col=color.rgb*(.43+f*.89)+vec3(.34,.18,.062)*smoothstep(.25,.95,r);
    pixel=vec4(col,density*strength);return;
  }
  vec3 v=normalize(vec3(eye.x,pass==3?-eye.y:eye.y,eye.z)-world);
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  if(color.a==-1.)n=normalize(rounded);
  if(dot(n,v)<0.)n=-n;
  vec3 l=normalize(sun),h=normalize(v+l);
  float nl=max(dot(n,l),0.),nv=max(dot(n,v),.001),nh=max(dot(n,h),0.);
  float vis=pass==3?1.:visibility(world+n*.019,.00065+.001*(1.-nl));
  vec2 coord=world.xy+world.zy*vec2(.65,.2)+vec2(distanceRun*.65,0.);
  float detail=noise2(localPos.xy*60.+localPos.z*41.);
  float rust=terrain(coord*vec2(4.,14.));
  bool rock=abs(world.x)>10. && (color.a==0.||color.a==-3.);
  vec3 albedo=color.rgb*color.rgb*(.66+.47*detail);
  if(rock){
    float strata=terrain(coord*vec2(.62,4.7));
    albedo*=.18+1.18*rust+.14*sin(world.y*26.+rust*6.)+.28*strata;
  }
  if(lensSettings.z>0. && color.a==-2.){
    vec2 uvCloth=localPos.xy;
    float seam=1.-smoothstep(.004,.012,abs(abs(uvCloth.x)-.454));
    float hem=1.-smoothstep(.009,.02,abs(uvCloth.y-.054));
    float weave=noise2(uvCloth*vec2(150.,210.));
    albedo*=.77+.47*weave+.17*sin(46.*uvCloth.x);
    albedo=mix(albedo,vec3(.48,.27,.11),.63*max(seam,hem));
    albedo+=vec3(.067,.041,.018)*pow(1.-uvCloth.y,3.);
  }
  bool armor=color.a==-4.;
  if(armor){
    vec2 panelUV=vec2(localPos.x+localPos.z,localPos.y);
    float border=min(.5-abs(panelUV.x),min(localPos.y,1.-localPos.y));
    float wear=1.-smoothstep(.004,.024,border);
    float streaks=terrain(coord*vec2(23.,1.4));
    albedo*=.56+.86*streaks+.21*rust;
    albedo+=vec3(.18,.137,.08)*wear*smoothstep(.29,.64,detail);
    albedo=mix(albedo,vec3(.24,.118,.043),.55*exp(-world.y*2.7));
  }
  float rough=armor?.31+.19*rust:color.a<0.?.81:.48;
  float a2=pow(rough,4.);
  float den=nh*nh*(a2-1.)+1.;
  float spec=a2/(3.14159*den*den);
  float k=(rough+1.)*(rough+1.)*.125;
  float mask=4.*mix(nv,1.,k)*mix(nl,1.,k);
  float fres=.04+.96*pow(1.-max(dot(v,h),0.),5.);
  float ao=mix(.44,1.,smoothstep(.0,.62,world.y));
  vec3 indirect=mix(vec3(.31,.14,.075),vec3(.27,.38,.53),.5+.5*n.y);
  vec3 radiance=albedo*(ao*indirect+flashLight(world));
  radiance+=sunlight*vis*nl*(albedo+spec*fres/mask);
  radiance+=vec3(1.,.47,.16)*pow(1.-nv,3.)*vis*.48;
  vec3 outColor=film(air(radiance,world,v));
  if(color.a>0.)outColor=mix(color.rgb,film(haze),smoothstep(25.,130.,world.z)*.65);
  pixel=vec4(outColor,1.);
}`;function Hr(e,t,o,r){const a=o>>1,l=r>>1,h=(g,i,f)=>{e.activeTexture(e.TEXTURE0+g),e.uniform1i(e.getUniformLocation(t,i),g);const E=e.createTexture();e.bindTexture(e.TEXTURE_2D,E);const F=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,F);const D=(X,Q)=>e.texParameteri(e.TEXTURE_2D,X,Q);if(D(e.TEXTURE_MIN_FILTER,e.LINEAR),D(e.TEXTURE_MAG_FILTER,e.LINEAR),D(e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),D(e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),f)e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH_COMPONENT24,1536,1536),D(e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,E,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE);else{e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,a,l),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,E,0);const X=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,X),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,a,l),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,X)}if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Incomplete lighting buffer");return{fb:F,texture:E}},z=h(1,"depthMap",!0),T=h(2,"mirrorMap",!1);return e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE0),g=>{e.enable(e.DEPTH_TEST),e.clearColor(0,0,0,0);for(const[i,f]of[[1,z],[2,T]])e.activeTexture(e.TEXTURE0+i),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,f.fb),e.viewport(0,0,i===1?1536:a,i===1?1536:l),e.clear(e.DEPTH_BUFFER_BIT|e.COLOR_BUFFER_BIT),g(i===1?1:3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,f.texture);e.activeTexture(e.TEXTURE0),e.viewport(0,0,o,r)}}function tn(e){const t=[],o=e?24:12,r=e?8:7;function n(a,l){const h=a/o,z=l/r;if(e)return[h-.5,z,0];const T=.5*Math.sin(Math.PI*z);return[T*Math.cos(2*Math.PI*h),.5-.5*Math.cos(Math.PI*z),T*Math.sin(2*Math.PI*h)]}for(let a=0;a<o;a++)for(let l=0;l<r;l++){const h=n(a,l),z=n(a+1,l),T=n(a,l+1),g=n(a+1,l+1);t.push(...h,...z,...T,...z,...T,...g)}return t}function $r(){const e=[],t=(o,r)=>{const n=2*Math.PI*(o%10)/10;return[.5*Math.sin(n),r/7,.5*Math.cos(n)]};for(let o=0;o<10;o++)for(let r=0;r<7;r++){const n=t(o,r),a=t(o+1,r),l=t(o,r+1),h=t(o+1,r+1);e.push(...n,...a,...l,...a,...l,...h),r===6&&e.push(...l,...h,0,1.08,0)}return e}const Vr=`#version 300 es
layout(location=0) in vec3 p;
layout(location=1) in vec3 base;
layout(location=2) in vec3 size;
layout(location=3) in vec3 skew;
layout(location=4) in vec4 tint;
uniform vec3 eye;
uniform float angle;
uniform highp int pass;
out vec3 world;
out vec4 color;
void main(){
  color=tint;
  world=base+vec3(p.x*size.x,p.y*size.y,p.z*size.z);
  world.xz+=p.y*(skew.xy+(skew.z-1.)*size.xz*p.xz);
  if(pass==0){gl_Position=vec4(p.xy,1.,1.);return;}
  if(pass==1){
    world.xz+=world.y*vec2(-.82,-1.23);
    world.y=.006;
    if(tint.w!=0.) world.y=-1000.;
  }
  vec3 v=world-eye;
  float c=cos(angle),s=sin(angle),d=c*v.z-s*v.y;
  gl_Position=vec4(1.32*v.x,1.76*(c*v.y+s*v.z),1.001*d-.2,d);
}`,qr=`#version 300 es
precision highp float;
in vec3 world;
in vec4 color;
uniform highp int pass;
uniform vec3 eye;
uniform float angle, distanceRun, clock;
uniform vec2 resolution;
uniform sampler2D noiseMap;
out vec4 pixel;
const vec3 mist=vec3(1.,.765,.518);
float noise(vec2 p){return texture(noiseMap,p/256.).r;}
void main(){
  vec2 uv=gl_FragCoord.xy/resolution;
  vec2 q=(uv*2.-1.)/vec2(1.32,1.76);
  float c=cos(angle),s=sin(angle);
  vec3 ray=vec3(q.x,c*q.y-s,c+s*q.y);
  vec3 sun=normalize(vec3(.4,.163,1.));
  float r=length(normalize(ray)-sun);
  if(pass==0){
    vec3 col;
    if(ray.y>=-.025){
      float clouds=noise(vec2(ray.x*5.+clock*.026,ray.y*32.))*.14+noise(ray.xy*vec2(24.,132.))*.035;
      col=mix(mist,vec3(.32,.43,.52),smoothstep(.0,.41,ray.y+clouds*.42));
      col+=vec3(1.,.58,.22)*(.05/(r+.04))+vec3(.6,.65,.51)*(1.-smoothstep(.061,.064,r));
    }else{
      vec3 hit=eye-ray*(eye.y/ray.y);
      vec2 a=hit.xz+vec2(0.,distanceRun);
      float wet=noise(a*vec2(.22,.42))+.19*noise(a*vec2(.7,3.));
      float rip=noise(a*vec2(1.6,14.)+clock*.28);
      float pool=smoothstep(.72,.79,wet);
      float shine=exp(-19.*abs(ray.x/ray.z-.4)+rip*2.);
      col=mix(vec3(.81,.567,.364)+.11*(wet-.6)+.09*(rip-.5),vec3(.42,.49,.5)+.19*rip,pool);
      col+=vec3(1.,.8,.51)*shine*(.04+pool*.37);
      float edge=abs(a.x);
      float line=abs(fract(a.x/3.+.5)-.5);
      if(edge<9.06) col+=.09+(1.-smoothstep(.002,.016+fwidth(line),line))*(edge>8.9?.48:.12);
      col=mix(col,mist,smoothstep(12.,128.,hit.z));
    }
    pixel=vec4(col,1.);return;
  }
  if(pass==1){pixel=vec4(.105,.066,.094,.36);return;}
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  if(dot(n,eye-world)<0.)n=-n;
  float light=max(dot(n,sun),0.);
  vec3 col=color.rgb*(vec3(.51,.49,.52)+vec3(1.,.82,.54)*light+.22*n.y);
  col+=vec3(.36,.19,.09)*pow(1.-abs(dot(n,normalize(eye-world))),3.);
  if(color.a>0.)col=color.rgb;
  pixel=vec4(mix(col,mist,smoothstep(8.,color.a>0.?135.:113.,world.z)*.96),1.);
}`;function on(e){const t=[],o=(r,n)=>{const a=(r+.5)*2*Math.PI/e,l=e===4?Math.SQRT1_2:.5;return[Math.cos(a)*l,n,Math.sin(a)*l]};for(let r=0;r<e;r++){const n=o(r,0),a=o(r+1,0),l=o(r,1),h=o(r+1,1);t.push(...n,...a,...l,...a,...l,...h,0,1,0,...l,...h,0,0,0,...n,...a)}return t}function Kr(e,t){return 19+Math.min(96,Math.max(0,t-e))}function go(e,t=!1,o=!1,r){var Oo,Xo,Ho;const n=e.getContext("webgl2",{alpha:!1,antialias:!0,stencil:!0});if(!n||!((Oo=n.getContextAttributes())!=null&&Oo.stencil))throw Error("WebGL2 unavailable");const a=n.createProgram();for(const[m,k]of[[n.VERTEX_SHADER,t?Or:Vr],[n.FRAGMENT_SHADER,t?Xr:qr]]){const w=n.createShader(m);if(n.shaderSource(w,k),n.compileShader(w),!n.getShaderParameter(w,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(w)||"shader");n.attachShader(a,w)}if(n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS))throw Error(n.getProgramInfoLog(a)||"link");n.useProgram(a);const l=m=>n.getUniformLocation(a,m),h=l("eye"),z=l("angle"),T=l("pass"),g=l("distanceRun"),i=l("clock"),f=l("resolution"),E=new Uint8Array(256*256);crypto.getRandomValues(E),n.bindTexture(n.TEXTURE_2D,n.createTexture()),n.texImage2D(n.TEXTURE_2D,0,n.R8,256,256,0,n.RED,n.UNSIGNED_BYTE,E),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR);const F=t?Hr(n,a,e.width,e.height):null,D=Cr();let X;const Q=o?Br(n,a,e.width,e.height,r):null,Ee=l("lensSettings"),ge=l("climate"),Ze=l("flare"),we=[[-1,-1,0,3,-1,0,-1,3,0],on(4),on(8),...t?[tn(!1),tn(!0),$r(),[-.5,0,0,.5,0,0,-.5,1,0,.5,0,0,-.5,1,0,.5,1,0]]:[]].map((m,k)=>{const w=n.createVertexArray();n.bindVertexArray(w),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array(m),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,3,n.FLOAT,!1,0,0);const H=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,H);const ae=new Float32Array(k?13*4096:13);n.bufferData(n.ARRAY_BUFFER,ae.byteLength,n.DYNAMIC_DRAW);for(let j=1;j<=4;j++)n.enableVertexAttribArray(j),n.vertexAttribPointer(j,j===4?4:3,n.FLOAT,!1,52,(j-1)*12),n.vertexAttribDivisor(j,1);return{vao:w,buffer:H,data:ae,count:0,vertices:m.length/3}}),[,oe,U,Xe,J,ce,G]=we,je=we.slice(1,t?6:3);function et(m){n.uniform1i(T,m);for(const k of je)n.bindVertexArray(k.vao),n.drawArraysInstanced(n.TRIANGLES,0,k.vertices,k.count)}let xe=1,We=0,mt=0;function v(m,k,w,H,ae,j,te,Te=1,Ce=0,De=0,Pe=oe,Ne=0){if(xe!==1&&(m=We+(m-We)*xe,w=mt+(w-mt)*xe,k*=xe,H*=xe,ae*=xe,j*=xe,Ce*=xe,De*=xe),w>122||w<-10||Pe.count>=4096)return;const L=Pe.data;let C=Pe.count++*13;L[C++]=m,L[C++]=k,L[C++]=w,L[C++]=H,L[C++]=ae,L[C++]=j,L[C++]=Ce,L[C++]=De,L[C++]=Te,L[C++]=(te>>16)/255,L[C++]=(te>>8&255)/255,L[C++]=(te&255)/255,L[C]=Ne||(Pe===Xe?-1:Pe===J?-2:Pe===ce?-3:0)}function V(m,k,w,H,ae,j,te,Te){Math.abs(ae-k)<.001?Math.abs(H-m)<.001||Math.abs(j-w)<.001?v((m+H)/2,k,(w+j)/2,Math.abs(H-m)+te,te,Math.abs(j-w)+te,Te,1,0,0,oe,1):v(m,k,w,te,te,te,Te,1,H-m,j-w,oe,1):v(m,k,w,te,ae-k,te,Te,1,H-m,j-w,oe,1)}const ee=16724504,q=16764502,ve=7728639,qe=6684592;function le(m,k,w,H,ae,j,te){v(m,k-ae*.5,w,H,ae,0,j,1,0,0,G,2+te)}function ne(m,k,w,H,ae,j,te,Te,Ce=1,De=!1){v(m,k,w,te,0,0,Te,j-w,H-m,ae-k,G,(De?10:8)+Ce)}function W(m,k,w,H,ae,j,te,Te=1,Ce=0,De=0){v(m,k,w,H,ae,j,te,Te,Ce,De,oe,-4)}function Ln(m,k,w,H,ae,j,te){v(m,0,k,3.98,.54,3.18,4999494,.83,0,0,U,-4),v(m,.52,k,3.34,.19,2.77,2697265,.95,0,0,U,-4),W(m,.57,k,2.25,4.73,1.98,2697265,.57),W(m,.67,k-1.02,.58,4.34,.16,4999494,.51,0,.39);for(const L of[-1,1]){W(m+L*1.14,.28,k,.82,4.86,2.08,8613979,.51,-L*.54,.04),W(m+L*1.12,.36,k-1.1,.38,4.63,.37,4999494,.58,-L*.51,.51),W(m+L*1.52,.28,k-.14,.47,2.11,1.81,4999494,.41,-L*.44,0),W(m+L*.49,.73,k-1.02,.083,4.1,.095,11107409,.77,-L*.18,.36);for(let C=0;C<4;C++){const de=C*.225;W(m+L*(1.14-.54*de),.77+4.86*de,k-1.26+.51*de,.54-.22*de,.089,.13,2697265)}W(m+L*.84,4.31,k,.39,1.09,1.34,4999494,1.57,L*.36)}for(let L=0;L<8;L++)W(m,.94+L*.24,k-1.14+L*.021,.42-L*.014,.084,.085,2697265);v(m,4.99,k,2.78,.44,2.21,2697265,1.31,0,0,U,-4),v(m,5.4,k,3.54,.18,2.75,11107409,1,0,0,U,-4),W(m,5.56,k,3.02,1.05,2.49,2697265);for(const L of[-1,1]){W(m+L*1.49,5.52,k,.77,1.22,2.71,4999494,1.21,L*.13),W(m+L*1.55,5.75,k-1.46,.65,.95,.42,8613979,.75,L*.12),W(m+L*1.87,5.88,k-.22,.26,1.38,1.53,2697265,.72,L*.13),W(m+L*1.99,6.98,k-.73,.077,L===1?1.32:.55,.083,4999494,.54);for(let C=0;C<5;C++)W(m+L*1.55,5.85+C*.124,k-1.69,.43,.042,.08,2697265);v(m+L*1.55,6.52,k-1.69,.26,.055,.05,q,1,0,0,oe,1)}W(m,6.58,k,4.06,.24,3.1,8613979,.88),W(m,6.82,k,2.63,.29,2.39,4999494,.71);for(let L=0;L<3;L++)W(m,5.62+L*.3,k-1.31,2.47,.083,.32,4999494);const Ne=j>0?1:te?.84:.39+.09*Math.sin(ae*4);if(!(k<-2.2)){v(m,5.94,k-1.49,1.84,.12,.1,j?q:ee,1,0,0,oe,1),le(m,6,k-1.62,4.8,1.14,16724489,Ne),j>0&&(le(m,6,k-1.89,5,4,16743448,ie(j*13)),le(m,6,k-1.93,8,.35,q,ie(j*10)));for(const L of[-1,1]){for(const C of[-1,1]){const de=m+w*L,Me=k+C*H;W(de,0,Me,.37,.31,.37,4999494,.69),W(de,.28,Me,.174,1.14,.174,2697265,.84),v(de,1.16,Me,.19,.13,.19,ve,1,0,0,oe,1),le(de,1.22,Me-.12,.94,.98,3719167,.93)}for(const C of[.36,.8,1.19]){const de=.055*Math.sin(ae*29+C*17+L);ne(m-w,C,k+L*H,m,C+de,k+L*H,.19,2407167,.88),ne(m,C+de,k+L*H,m+w,C,k+L*H,.19,2407167,.88),ne(m+L*w,C,k-H,m+L*w,C,k+H,.19,2407167,.87)}}}}function Ke(m,k,w,H,ae=w){if(t){v(m,.037,k,w*2.44,0,ae*2.44,H,1,0,0,G,6.97);return}for(let j=0;j<32;j++){const te=j*Math.PI/16;v(m+w*Math.cos(te),.035,k+ae*Math.sin(te),.11,.055,.11,H,1,0,0,oe,1)}}function mo(m,k,w,H,ae,j,te,Te=1,Ce=0){if(t){const I=(j?.54:1)*(1+Ce*.065),Ge=Math.sin(H)*Te,tt=Math.cos(H)*Te,ze=k+(.83+.043*Math.abs(Ge))*I,he=ze+.53*I,ke=m+te*.19+.027*Ge,ct=(o?[9663059,5326142,3751488]:[9202508,6574917,5721670])[ae],xt=3420984,He=(K,ye,s,c,u,p,d,b=0,M=0)=>v(K,ye,s,c,u,p,d,1,b,M,Xe);for(const K of[-1,1]){const ye=m+K*.111,s=w+K*Ge*.406,c=(o?.41:.31)*Math.max(0,K*tt)*I,u=w+.165+K*Ge*.22+.09*(1-I),p=ze-.39*I+c*.48;He(ye,k+c,s+.06,.164,.155,.33,2499881),v(ye,k+c+.07,s,.12,p-k-c-.07,.165,xt,1.29,0,u-s,U),He(ye,p-.099,u,.18,.2,.21,5260601),v(ye,p,u,.166,ze-p,.196,4800827,1.27,0,w-u,U);const d=ke+K*.255,b=w+.013-K*Ge*.245;if(He(d,he-.13,w+.16,.192,.212,.244,ct),v(d,he-.31*I,b,.127,.31*I,.144,xt,1.28,0,w+.16-b,U),v(d,he-.31*I,b,.132,.18*I,.159,5852739,.86,-K*.055,.23,U),He(d-K*.055,he-.2*I,b+.23,.123,.16,.154,xt),o){const M=p-k-c-.07;for(let y=0;y<3;y++){const A=.27+y*.19;v(ye,k+c+.07+M*A,s+(u-s)*A,.166,.035,.206,y===1?2631465:7362624,1,0,0,U)}v(d,he-.19*I,b+(w+.16-b)*.388,.175,.064,.19,9729106,1,0,0,U),v(m+K*.213,ze-.041,w-.095,.137,.17,.166,6376764,.89,0,0,U),v(m+K*.214,ze+.045,w-.18,.11,.027,.02,11572326)}He(ye,ze-.12,w-.05,.215,.228,.255,4668725)}He(m,ze-.14*I,w,.52,.76*I,.333,xt,ke-m,.2),v(m,ze+.027*I,w,.49,.088*I,.37,2696744,1,0,0,U),He(ke,he+.018*I,w+.218,.331,.392*I,.368,ct,0,.065);for(let K=0;K<3;K++)He(ke,he+(.004+K*.055)*I,w+.168,.504-K*.054,.136*I,.43-K*.029,K===1?10188886:ct,.012,.02);if(o){for(let K=0;K<4;K++){const ye=K/4;v(ke,he+(.117+.17*ye)*I,w+.234,.38-.043*ye,.061*I,.415-.024*ye,K%2?ct:7888455,.981,.017,.024,U)}for(const K of[-1,1]){const ye=ke+K*.148-.26-.083*tt;v(ye,he-(.24+.1*K)*I,w-.257,.088,(.37+.1*K)*I,.05,K<0?11501911:6706250,.87,ke+K*.145-ye,.311,J),v(ke+K*.12,he-.336*I,w-.21,.064,.311*I,.069,2697770,.95,K*.022,.146,U)}v(ke,he-.277*I,w-.239,.184,.174*I,.056,4602930,.94,0,.071);for(let K=0;K<3;K++)v(ke,he-(.264-K*.034)*I,w-.269+K*.014,.152,.014,.025,11833956)}const Zt=.098*tt-.1*te;v(m+Zt,ze-(.34+ae*.061)*I,w-.405,.74,(.92+ae*.061)*I,.1,ct,.72,ke-m-Zt,.437,J);for(const K of[-1,1])v(ke+K*.124,he-.306*I,w-.15,.051,.341*I,.068,3681831,1,K*.075,.161,U);He(ke,he-.32*I,w-.152,.236,.34*I,.146,4406582,0,.12),v(ke,he-.163*I,w-.18,.09,.024,.027,16759648,1,0,0,oe,1);return}const De=[11900274,8415580,6641747][ae],Pe=3157296,Ne=Math.sin(H),L=j?.52:1,C=k+.67*L+.065*Math.abs(Ne),de=m+te*.19;for(const I of[-1,1]){const Ge=w+I*Ne*.34,tt=Math.max(0,I*Math.cos(H))*.26,ze=w+.15+I*Ne*.18;v(m+I*.115,k+tt,Ge,.144,C-k-tt-.28*L,.17,Pe,1,0,ze-Ge),v(m+I*.115,C-.28*L,ze,.16,.3*L,.18,5392449,1.25,0,w-ze);const he=w-I*Ne*.33;v(m+I*.31,C+.03,he,.135,.44*L,.16,Pe,1.25,te*.19-I*.064,w-he+.14),v(m+I*.31,C+.03,he,.14,.21*L,.13,De,.76,0,.24)}v(m,C-.14,w,.45,.66*L,.32,Pe,1.13,te*.19,.16,U),v(de,C+.44*L,w+.15,.52,.33*L,.46,De,.62,0,.08,U),v(de,C+.37*L,w+.12,.63,.14*L,.46,13741696,.86,0,0,U);const Me=.09*Math.cos(H);v(m+Me,C-.29*L,w-.34,.68,.75*L,.18,De,.77,de-m-Me,.39),v(m+Me,C-.29*L,w-.44,.18,.75*L,.045,4997179,.82,de-m-Me,.38),v(de,C+.26*L,w-.16,.21,.065,.09,ve,1,0,0,oe,1)}const bt=document.createElement("div");bt.style.cssText="position:absolute;inset:0;pointer-events:none;font:bold clamp(11px,2vmin,22px) system-ui;text-shadow:0 2px 4px #231611",(Ho=(Xo=e.parentElement)==null?void 0:Xo.querySelector(".world-labels"))==null||Ho.remove(),bt.className="world-labels",e.after(bt);const Gt=new Map;let _t=[],Bo;return m=>{var Ge,tt,ze,he,ke,ct,xt,He,Zt,K,ye;const k=m.time,w=m.traveled,H=m.mode==="ready",ae=m.mode==="landing",j=D(m),te=o?j.x:H?Math.sin(k*.25)*1.6:m.groupX*1.35+m.shake*.14*Math.sin(k*84),Te=o?j.y:(H?t?2.45:3.8:t?6.48:7.45)+m.shake*.17*Math.cos(k*91),Ce=o?j.pitch:H?.114:t?.182:.232,De=o?j.z:t&&H?-6.4:-12,Pe=o?j.zoom:1,Ne=o?j.roll:0;if(n.uniform3f(Ee,Pe,Ne,o?1:0),n.uniform3f(ge,o?j.storm:0,o?j.canyon:0,0),Bo!==m&&(Gt.clear(),_t=[],Bo=m),n.uniform3f(h,te,Te,De),t){const s=m.effects.find(u=>u.kind==="boom"&&u.t<.32),c=(tt=(Ge=m.crowd)==null?void 0:Ge.rush)==null?void 0:tt.bursts.find(u=>u.age<.22&&u.power>1.1);c?n.uniform3f(Ze,c.x,1.8,c.z-w):n.uniform3f(Ze,s?s.x*3:0,1.25,s?s.absZ-w:-1e3)}n.uniform1f(z,Ce),n.uniform1f(g,w),n.uniform1f(i,k),n.uniform2f(f,e.width,e.height),n.viewport(0,0,e.width,e.height);for(const s of je)s.count=0;t&&(G.count=0);for(const s of[-1,1])for(let c=0;c<34;c++){const u=c+Math.floor(w/4),p=u*4-w-6,d=Math.sin(u*31+s*14);if(t){const b=s*(21+5*d-(o?j.canyon*3.1:0));if(o&&u%5===0){const M=s*(11.7+1.18*d);if(u*4>270&&u*4<760){for(let A=0;A<6;A++)W(M+s*A*.44,-.13,p+A*.37,.45,1.3+.64*Math.cos(A+u),1.46,6902855,.71,s*.76,.38);W(M+s*1.35,1.32,p+1.15,3.54,.23,1.91,4535603,.87,s*.39,.27);for(let A=0;A<7;A++){const Z=(A/7+k*.18)%1;v(M-Z*Z*4,.52+Z*6,p,2.52+Z*3,2.5+Z,0,4341310,1,-1.31,0,G,.61*(1-Z))}}}for(let M=0;M<6;M++){const y=Math.sin(u*73+s*12+M*44),A=(.95+d*.63)*(3+y*2+M*.45)*(o?1+j.canyon*2.08:1);v(b+s*(M*.73+y*2),-.4,p+y*2,8+y*3,A,6,9594181,.38+y*.17,s*1.6,y*1.7,M<3?ce:U),v(s*(10.6+M*.78+y*.93),-.14,p+y*3,.9+y*.55,.36+y*.18,.95,7688250,.41,.13,y*.29,U)}}else v(s*(25+7*d),-.6,p,13,5+4*d,12,9855303,.53,s*3,2,U);v(s*(12+1.6*d),-.2,p,2.4,1.2+d,2.1,6439735,.66,d,0,U),u%2===0&&v(s*9.3,0,p,.16,1.1,.16,3682090),u%2===0&&v(s*9.3,1,p,.16,.16,.16,q,1,0,0,oe,1)}const L=((ze=m.crowd)==null?void 0:ze.end)??ht,C=o?Kr(w,L):85;if(o){for(const s of[-1,1]){const c=s*14;W(c,0,C-5,8,21,7,6705986,.8);for(let u=0;u<6;u++)W(s*(10.6+u*1.31),0,C-9,.74,19+u*.45,2,8677451,.56,s*.9,1.5),v(s*(10.6+u*1.31),16,C-9.5,.16,2,.24,q,1,0,0,oe,1);for(let u=0;u<7;u++){const p=12+7*Math.cos(u*13.8);W(s*(23+u*6),0,C,7,p,8,5720380,.68)}}W(0,15,C-5,26,4,5,4996917,.91);for(let s=0;s<4;s++)W(0,15+s*.91,C-8,25,.22,.59,9598035);for(let s=0;s<17;s++)v((s-8)*1.14,15.46,C-8,.51,.17,.28,q,1,0,0,oe,1)}for(let s=-9;s<=9;s++){const c=7+5*Math.cos(s*6.86)+3*Math.sin(s*17);if(t)for(let u=-1;u<=1;u++)v(s*4+u*1.56,0,C-5+Math.sin(s)*5,1.04,c*.82,3,5587763,.84,0,2),v(s*4+u*1.56,c*.82,C-3+Math.sin(s)*5,.18,2,.28,3748138);v(s*4,0,C+5*Math.sin(s),5,c,7,4799030,.74),v(s*4,c,C+5*Math.sin(s),.23,4,.2,2564906)}for(let s=0;s<100;s++){const c=(s*19.7+k*2)%62-5;if(o){const u=1.6+j.storm*8,p=17-(s*5.831+k*1.6+j.storm*w*.43)%34,d=.18+3.1*(.5+.5*Math.cos(s*13+k));if(ne(p,d,c,p+.054*u,d+.017,c+.033,.026+j.storm*.055,16768690,.67,!0),s<18){const b=16-(s*7.13+k*3)%32;v(b,-.61,c,9,2.5+j.storm*5,0,14920308,1,-2,0,G,.135+j.storm*.53)}continue}v(16*Math.sin(s*29+k*.21),2+2*Math.cos(s*43+k),c,.08,.026,.032,16767892,1,0,0,oe,1)}if(ae){const s=15*Math.max(0,1-m.landingT)**2,c=gt;if(o)for(const p of[-1,1]){for(let d=0;d<6;d++)W(p*(1.71+d*.19),s+.42,c-.16,.112,2.74,.33,4801336,.84,-p*.41,.47),W(p*3,s+.21+d*.415,c+1,1.7,.126,2.89,4602929,.94);s>.02&&le(p*3,s,c,4.2,3.7,16750922,.96)}v(0,s,c+1.8,6,3.5,4,4472121,.72),v(0,s+.01,c-.24,2.3,2.45,.65,1183506);const u=ie((m.landingT-1)*2.5);v(0,s+.04,c-.61,2.45,2.5*(1-u)+.04,.12,7496025,1,0,-2.5*u);for(const p of[-1,1])v(p*3,s,c+1,1.7,3,2.6,7430230,.8,0,0,U),v(p*3,s+.3,c+1,1.6,-Math.min(s,3),1.6,q,.4,0,0,U,1),V(p*1.3,s+.1,c-.5,p*1.3,s+2.5,c-.5,.09,q)}let de;if(m.crowd){let s=function(p,d,b,M,y,A){const Z=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg","abcdfg"];for(let P=0;P<p.length;P++){const S=p[P],x=d+(P-(p.length-1)/2)*y*1.52,R=(B,Y,fe,Ye)=>V(x+B*y,b+Y*y,M,x+fe*y,b+Ye*y,M,.16*y,A),N=Z[Number(S)];if(N)N.includes("a")&&R(-.49,1,.49,1),N.includes("b")&&R(.5,.04,.5,.98),N.includes("c")&&R(.5,-.98,.5,-.04),N.includes("d")&&R(-.49,-1,.49,-1),N.includes("e")&&R(-.5,-.98,-.5,-.04),N.includes("f")&&R(-.5,.04,-.5,.98),N.includes("g")&&R(-.49,0,.49,0);else if(S==="×")R(-.5,-.52,.5,.52),R(.5,-.52,-.5,.52);else if(R(-.58,0,.58,0),S==="+"&&R(0,-.6,0,.6),S==="÷")for(const B of[-.5,.5])R(-.07,B,.07,B)}};const c=m.crowd,u=c.rush;if(u){if(c.fusion)for(const d of c.fusion.bolts){const b=d.t/d.duration,M=Math.max(0,b-.16),y=u.boost?q:ve,A=d.x+(d.tx-d.x)*b,Z=d.z+(d.tz-d.z)*b-w,P=Math.min(3.2,(d.tz-d.z)*.034)*(1+.23*Math.sin(d.tx*2)),S=d.y+(1.41-d.y)*b+4*b*(1-b)*P;ne(d.x+(d.tx-d.x)*M,d.y+(1.41-d.y)*M+4*M*(1-M)*P,d.z+(d.tz-d.z)*M-w,A,S,Z,.082,y,.99,!0),le(A,S,Z,.7,.74,y,.85),b<.19&&le(d.x,d.y,d.z-w,.99,1,y,.82)}const p=u.boost>0;if(!((he=c.fusion)!=null&&he.finale))for(let d=0;d<(p?92:42);d++){const M=(d%2?1:-1)*(8.6+3*Math.sin(d*12.7)**2),y=54-(d*16.75+w*1.6+k*7)%60,A=.18+3.1*Math.sin(d*43)**4;ne(M,A,y,M*1.09,A+.04,y-(p?8:3.8),p?.09:.048,p?ve:q,p?.88:.51,!0)}for(const d of u.bursts){const b=d.age,M=d.z-w,y=1-b/.86,A=d.power;if(!(M<-9)){Ke(d.x,M,(.4+b*12)*A,d.color),le(d.x,1.3,M,8*A,7*A,d.color,y**3*.96);for(let Z=0;Z<64;Z++){const P=Z*2.39996,S=Math.sin(Z*29.31)**2,x=Math.sin(P)*(4+S*11)*A,R=Math.cos(P)*(6+S*7)*A,N=(3+10*Math.cos(Z*8.15)**2)*Math.sqrt(A),B=d.x+b*x,Y=.6+N*b-11*b*b,fe=M+R*b;Y<0||(ne(B,Y,fe,B-.064*x,Y-(N-22*b)*.064,fe-.064*R,.07*y+.025,Z%3?d.color:16774074,y,!0),Z%4===0&&v(B,Y,fe,.16,.22,.11,d.color,.2,.08,0,oe,1))}}}if(c.battle){const d=c.battle/Ot(c),b=u.side*4.4;for(let M=0;M<8;M++){const y=-5+2*M;ne(b-4,.09,y,b+4,.09,y,.28,ee,.43+.45*d)}Ke(b,0,4.2*(1-d)+.16,ee);for(let M=0;M<5;M++)ne(b-3+M*1.5,15,5,b-3+M*1.5,14*(1-d),0,.085,ee,.86)}if(!((ke=c.fusion)!=null&&ke.finale)&&(u.shields||p)){Ke(m.groupX*3,0,4.4,p?ve:q,6.6);for(let d=0;d<22;d++){const b=k*3+d*.286,M=m.groupX*3+4.35*Math.cos(b),y=Math.sin(b)*6.45;ne(M,.12,y,M,.6+Math.sin(b*7)**2,y,.085,p?ve:q,.85)}}}for(let p=c.index;p<Math.min(c.index+(c.fusion?4:2),c.track.length);p++){const d=c.track[p],b=rt(p)-w;if(!(c.fusion&&p>c.index+1&&typeof d!="number")){if(typeof d=="number"){const M=c.battle||((ct=c.fusion)==null?void 0:ct.wave)===p?c.enemy:d;if(!M)continue;const y=c.fusion?(c.fusion.wave===p?c.fusion.side:1)*4.25:0;if(u&&!c.fusion&&p===c.track.length-1){const S=b+16,x=.4*Math.cos(k*4);for(const R of[-1,1]){v(R*2,0,S,2.4,6,2.6,4338219,.78,0,0,U),v(R*4.3,8.5+x,S,4.2,3.8,4.6,4270887,.7,R*.9,0,U);const N=c.battle&&u.side===R?5*(1-c.battle/Ot(c)):0;v(R*6,2.2+N,S-3,2.9,7.6-N,3.1,3745066,.77,-R,3,U),v(R*6,1+N,S-4,3.5,3.2,3.6,2958628,.85,0,0,U);for(let B=0;B<3;B++)V(R*(1+B*.8),5.9+x,S-2.42,R*(2.1+B*.78),9.7+x,S-2.42,.16,ee)}v(0,4,S,5.6,7.8,4.6,2301473,1.4,0,0,U),v(0,11+x,S,3.6,3.9,3.8,3680288,1.16,0,-.6,U),V(-1.72,13+x,S-2.41,1.72,13+x,S-2.41,.4,ee),le(0,13+x,S-2.62,8,2,ee,.9),le(0,8+x,S-2.85,5,5,16733454,.94)}const A=u&&M>At;A&&b<122&&(de=eo(M,y,!0,b));const Z=A?0:M,P=Math.ceil(Math.sqrt(Z*1.7));for(let S=0;S<Z;S++){const x=Math.floor(S/P),R=Math.min(P,Z-x*P),N=y+(S%P-(R-1)/2)*(c.fusion?Math.min(.78,7.2/P):u?.76:.94),B=b+4.68+x*.88+Math.sin(S*17+k*9)*(c.battle?.47:.09),Y=.3*Math.sin(S*2.7+k*14);if(u&&S>36){v(N,.06,B,.44,1.39,.38,10033430,1.38,Y*.25,0),v(N,1.45,B,.4,.4,.42,3152672,.8),V(N-.16,1.65,B-.23,N+.16,1.65,B-.23,.06,ee);continue}for(const fe of[-1,1])v(N+fe*.14,.06,B+fe*Y,.18,.82,.22,2301473,1.25,0,-fe*Y,U),v(N+fe*.32,.91,B,.18,.57,.22,10888217,1.15,0,-.18+fe*Y,U);v(N,.74,B,.47,.77,.39,8394e3,1.45,0,-.1,U),v(N,1.49,B-.08,.37,.38,.4,3415586,.86,0,0,U),V(N-.15,1.67,B-.295,N+.15,1.67,B-.295,.055,ee)}M&&(v(y,2.4,b+4,u?6:4.4,2.18,.18,4329226),V(y-2.2,2.4,b+3.85,y+2.2,2.4,b+3.85,.1,ee),s(String(M),y,3.48,b+3.8,Math.min(.78,3.8/String(M).length),16742228));continue}for(const M of[-1,1]){const y=M*Do,A=d[M===1?1:0],Z=A[0]==="+"||A[0]==="×",P=u&&ao(p)===M,S=P?q:Z?A[0]==="+"?3206591:5294847:16733748,x=p===c.index&&c.lane===M;for(const R of[-1,1]){const N=y+R*4.18;v(N,0,b,.34,6.42,.61,3550246,.85),V(N,0,b-.34,N,6.38,b-.34,x?.18:.09,S),v(N,0,b,.65,.64,.78,5719093,.8)}v(y,2.67,b,8.35,3.72,.39,Z?A[0]==="+"?342327:468302:5707279);for(const R of[2.67,6.4])V(y-4.18,R,b-.24,y+4.18,R,b-.24,x?.19:.09,S);if(V(y-4.1,.055,b,y+4.1,.055,b,.13,S),s(A,y,4.55,b-.36,A.length>3?1.09:1.29,16775898),u){for(const R of[-1,1]){le(y+R*4.07,3.1,b-.44,1.5,8,S,.67);for(let N=0;N<8;N++){const B=(k*4+N*.87)%6.6;ne(y+R*3.93,B,b-.55,y+R*3.93,B+.35,b-.55,.09,S,.82)}}if(P){const R=1.38+.14*Math.sin(k*7);for(const N of[-1,1])V(y,R-.88,b,y+N*.81,R-.21,b,.15,q),V(y+N*.81,R-.21,b,y+N*.81,R+.73,b,.15,q);V(y-.81,R+.73,b,y+.81,R+.73,b,.15,q),le(y,R,b,4,4,q,.78)}}if(x)for(let R=0;R<3;R++){const N=b-1.6-R*1.19+k*2%1.19;for(const B of[-1,1])for(let Y=0;Y<7;Y++)v(y+B*Y*.21,.055,N-Y*.104,.24,.055,.19,S,1,0,0,oe,1)}}}}}if(m.challenge&&t&&!H){const s=m.challenge,c=s.ghost[Math.floor(w/3)];if(c!==void 0&&m.mode==="running"){const p=c*.03;for(const d of[-1,1])ne(p+d*.53,.08,4.2,p,.08,4.75,.12,16767889,.71)}const u=Vt[s.routes.length];if(u&&u-w<74){const p=u-w;for(const d of[-1,1]){const b=d===1?q:qe;for(const M of[0,1,2,3]){const y=p-M*3;ne(d*1.1,.063,y,d*3.4,.063,y+1.6,.38,b),ne(d*5.7,.063,y,d*3.4,.063,y+1.6,.38,b)}for(const M of[1,8.2])W(d*M,0,p,.31,3.8,.51,4470834,.61),V(d*M,.44,p-.28,d*M,3.65,p-.28,.12,b);ne(d,3.65,p,d*8.2,3.65,p,.39,b),le(d*4.62,3.65,p,7,.71,b,.8)}}if(w<43){const p=ie((11-w)/11),d=-11.4-8*p,b=37-w;W(d,p*p*13,b,5.9,2.4,4.1,5851712,.67,-1.34,.66);for(const M of[-1,1])v(d+M*2.7,p*p*13,b,1.52,2.66,3.34,3748662,.76,-.88,0,U)}for(const p of s.trials){const d=p.z-w;if(d>74||d<-4)continue;const b=s.focus?ve:p.kind==="arch"?q:ee;for(const[M,y]of xn(p,w)){const A=(M+y)*1.5,Z=(y-M)*3;if(p.kind==="wave")for(let P=0;P<32;P++){const S=M*3+(P+.5)*Z/32,x=.54+.21*Math.sin(k*7+P*.82);v(S,0,d,.76,x,1.33,4289928,.64,0,-.47,U),v(S,x-.057,d-.47,.71,.18,.46,13298919,.82,0,-.08,U,1),v(S,.044,d-.82,1.24,1.29,0,14481663,1,0,0,G,.61)}else if(p.kind==="trench"||p.kind==="pit"){v(A,.018,d,Z,.049,1.98,2103574,1,0,0,oe,1);for(let P=.29;P<Z;P+=.57){const S=p.kind==="pit"?.23+.17*Math.sin(P*9+k*6):.19;v(M*3+P,0,d-.95,.54,S,.36,9595458,.76,0,0,U),p.kind==="pit"&&v(M*3+P,0,d,.8,.82,0,12090438,1,.21,0,G,.6)}}else if(p.kind==="arch"){for(const P of[-1,1])W(P*9,0,d,.5,2.52,1,4733228,.76);W(A,1.095,d,Z,.54,.88,4208181);for(let P=-8;P<=8;P+=2){W(P,1.14,d-.49,.89,.41,.13,11565364);for(const S of[-1,1])ne(P+.4*S,2.34,d,P,1.84,d,.21,q)}ne(-9,1.085,d-.52,9,1.085,d-.52,.32,q)}else if(p.kind==="collapse"){const P=ie(1-(d-9)/22),S=P*P*Math.PI/2,x=p.side*8.4,R=-p.side*(Z-.92)*Math.sin(S),N=.98+(Z-.95)*Math.cos(S);W(x,0,d,1.41,N,1.92,5850421,.87,R);for(let B=0;B<7;B++){const Y=B/7;W(x+R*Y,N*Y,d-.95,1.22,N/7,.26,B%2?10188883:3156519,1,R/7)}if(P>.88)for(let B=0;B<6;B++)v(A+Math.sin(B*13)*Z*.42,0,d,3.4,2,0,11962466,1,.35,0,G,.62)}else{const P=p.kind==="wreck",S=P?2.36:p.kind==="gate"?6.9:2.9;W(A,0,d,Z,S,1.48,4077364,P?.73:1);for(const x of[-1,1]){const R=A+x*(Z*.5-.19);if(W(R,0,d-.74,.38,S,.47,7559488,.91,P?-x*.64:0),V(R,.1,d-1,R-(P?x*.64:0),S,d-1,.073,b),P){v(A+x*1.47,.38,d-1.08,1.42,1.65,1.13,6115655,.81,-.32*x,0,U),ne(A+x*.34,1.38,d-1.73,A+x*2.18,1.38,d-1.73,.26,q);for(const N of[-1,1])ne(A+x*1.59,1.38+.43*N,d-1.73,A+x*2.18,1.38,d-1.73,.26,q)}}for(let x=1;x<5;x++)W(A,S*x/5,d-.79,Z*(P?.7:.93),.092,.15,8745051)}ne(M*3,.081,d-1.14,y*3,.081,d-1.14,.24,b)}}}const Me=((He=(xt=m.crowd)==null?void 0:xt.fusion)==null?void 0:He.finale)??0;if(Me){let s=function(x,R,N,B,Y,fe,Ye,Dt=1,Nt=0,Ut=0,se=U){const Ie=P(R,Y);Ie<.005||v(x,R,N,B,Ie,fe,Ye,1+(Dt-1)*Ie/Y,Nt*Ie/Y,Ut*Ie/Y,se)};const c=Me,u=x=>ie(x)**2*(3-2*ie(x)),d=19.5*u((c-.28)/3.76),b=.12*Math.sin(c*3),M=12094034,y=10251336,A=2567476,Z=6833201,P=(x,R)=>Math.min(R,Math.max(0,d-x)),S=u((c-3.85)/1.31);for(const x of[-1,1]){const R=x*2.35,N=x*1.94;s(R,0,8.35,2.1,1.3,3.8,A,.85),s(R,.68,9,1.56,4.4,1.85,A,1.19,-x*.41,-.5);for(let se=0;se<5;se++)s(R-x*.076*se,1.25+se*.61,8.91-se*.08,1.85,.38,2.05,se%2?y:Z,.94);s(N,4.25,8.06,2.03,1.8,2.25,4407622,.93,0,0,Xe),s(N,5,8.53,1.85,4.45,2.08,A,1.32,-x*.69,.69),s(N,5.75,8.48,2.13,1.74,2.33,Z,1.04,-x*.24,.25),s(x*2.42,8.52,9.2,1.2,1.63,1.86,y,.93);for(let se=0;se<7;se++){const Ie=Math.sin(c*4+se*.61)*.59;s(x*(1.1+se*.74)+Ie,2.3+se*.58,12.7+se*.19,1.33,11.86-se*.58,.56,se%2?Z:y,.71,-x*se*.53-Ie,-2.62)}const B=x===1?S:0,Y=x*(4.15+1.55*B),fe=10.4+B*3.1+b;s(Y,fe,9,1.87,Math.max(.7,3.67-B*3.1),2.1,A,1.19,x*3.72-Y,.26),s(x*3.48,12.6+b,9.21,3.08,2.73,3.27,y,.77,x*.37,0,Xe),s(x*3.92,12.59+b,9.16,2.32,.56,2.87,M,.98);const Ye=B*2.9,Dt=Y+x*(.43+.4*B),Nt=fe-3.3*Math.cos(Ye),Ut=8-2.65*Math.sin(Ye);for(let se=0;se<9;se++){const Ie=se/9;s(Y+(Dt-Y)*Ie,fe+(Nt-fe)*Ie-.44,9+(Ut-9)*Ie,1.83-Ie*.32,1,1.8,se===7||se===2?M:A,.98)}s(Dt,Nt-.83,Ut,1.76,1.77,1.95,2697265,.91,0,0,Xe);for(let se=0;se<4;se++)s(Dt+(se-1.5)*.37,Nt-.38,Ut-.86,.37,.8,.42,Z,.93)}s(0,8.37,9.33,4.87,6.1+b,3.28,A,1.43);for(let x=0;x<6;x++)s(0,9.7+x*.55,9.24,5.4+x*.27,.42,3.59,x%2?3749946:4802119,1.04);if(s(0,8.72,9.22,5.48,.91,3.88,3615006),s(0,8.78,7.26,1.55,.81,.35,M,1,0,0,oe),d>13){for(const x of[-1,1])V(0,11.69,7.24,x*2.8,13.13,7.24,.13,ve),V(0,11.35,7.24,x*2.67,12.61,7.24,.064,q);le(0,11.72,7.02,2.4,2.4,ve,.74)}for(let x=0;x<5;x++)s(0,13.35+x*.42+b,9,7.03-x*.55,.84,4.65-x*.14,x%2?y:Z,.94);s(0,14.7+b,9.08,4.95,4.22,4.43,Z,.94,0,0,Xe),s(0,15.08+b,7.99,3.7,2.96,2.71,1382949,1.04,0,0,Xe);for(let x=0;x<5;x++)s(0,17.05+b+x*.39,8.88,4.99-x*.23,.66,4.97-x*.21,x%2?8410684:y,.96,.08,0);for(let x=0;x<3;x++)s(0,15+b+x*.35,7.25,3.45+x*.24,.48,1.98,x%2?5255977:Z,1.06);if(d>16.86)for(const x of[-1,1])V(.31*x,16.58+b,6.48,1.14*x,16.77+b,6.48,.115,ve),le(.72*x,16.66+b,6.38,1.79,.93,1622015,.93);if(c<4.2){for(let x=0;x<56;x++){const R=x*Math.PI/28+c*3;ne(Math.cos(R)*5.5,d,9+Math.sin(R)*3.9,Math.cos(R+.12)*5.5,d,9+Math.sin(R+.12)*3.9,.13,ve)}le(0,d,5,12,3,ve,.65)}for(let x=0;x<86;x++){const R=x*2.4+c*1.8,N=(x*4.76+c*6)%21,B=6+Math.sin(x*3.4),Y=B*Math.cos(R),fe=9+B*Math.sin(R);ne(Y,N,fe,Y-.32*Math.sin(R),N+.22,fe+.32*Math.cos(R),.053,x%2?q:ve,.86)}}if((Zt=m.crowd)!=null&&Zt.rush&&m.survivors>At&&!Me){const s=eo(m.survivors,m.groupX);for(let c=0;c<sn;c++){const u=fn(s,c),p=c*2.39996+k*12.9,d=s.x+(u.x-s.x)*(.97+.026*Math.sin(k*2)),b=.12*(c%2?1:-1),M=u.z-.24+b+.18*Math.sin(c*1.72+k*1.4);We=d,mt=M,xe=u.height/1.81,mo(d,0,M,p,c%3,!1,m.lean,1,Math.sin(c*4.38)),xe=1}}for(const[s,c]of m.members.entries()){if(Me){const d=(s+.5)/m.members.length,b=ie((Me-d*2.86)/1.03);if(b>=1)continue;const M=b*b*(3-2*b),y=c.phase+b*5.2,A=Math.sin(M*Math.PI)*6.8,Z=c.wx*3*(1-M)+A*Math.cos(y)+M*1.85*Math.sin(c.phase),P=c.wz*(1-M)+9*M+A*Math.sin(y),S=M*(.3+d*17)+Math.sin(M*Math.PI)*2.8,x=1-.72*M;if(v(Z,S,P,.49*x,1.43*x,.4*x,s%2?3621201:6508610,1.21,0,.1,U),v(Z,S+1.42*x,P,.39*x,.38*x,.42*x,3352107,.92,0,0,U),b>0){const R=s%3?ve:q;ne(Z,S,P,Z+Math.sin(y)*1.3,S-1.1,P-Math.cos(y)*1.3,.105,R,.8,!0),le(Z,S+.66,P,1.52,2,R,.69)}continue}if(!c.alive||ae&&c.wz>gt)continue;m.crowd&&(We=c.wx*3,mt=c.wz,xe=ln(m.survivors));const u=Math.sin(c.phase*7.3);if(m.challenge&&!H&&pt.includes(s)){const d=[ve,qe,12031999,q][pt.indexOf(s)],b=m.jumpH*1.6+(m.ducking?.68:1.26);v(c.wx*3,b,c.wz-.202,.21,.076,.073,d,1,0,0,oe,1)}const p=o?c.phase+(H?.84*k:12.9*k+w*(.17+.02*u)+k*.49*u):c.phase+(H?.6:15)*k;if((K=m.crowd)!=null&&K.rush&&s>=115){const d=c.wx*3,b=c.wz,M=.22*Math.sin(p);for(const y of[-1,1])v(d+y*.115,.04,b+y*M,.15,.86,.16,2368042,1.2,0,-y*M);v(d,.68,b,.49,.79,.38,s%3?2118497:10184770,1.24,0,.09),v(d,1.44,b,.38,.38,.4,2368556,.85);continue}if(m.crowd&&s>=30){const d=c.wx*3,b=c.wz,M=.32*Math.sin(p);for(const y of[-1,1])v(d+y*.12,.04,b+y*M,.17,.81,.18,2434865,1.21,0,-y*M,U),v(d+y*.26,.91,b-y*M,.15,.55,.18,3553081,1.1,0,y*M,U);v(d,.73,b,.41,.72,.35,3420984,1.36,0,.05,U),v(d,.65,b-.26,.65,.86,.16,[9923908,5525594,4406840][c.variant],.83,0,.19),v(d,1.44,b,.38,.37,.38,4208432,.8,0,0,U);continue}if(o&&m.mode==="running"){const d=Math.floor((p-Math.PI*.5)/Math.PI);if(!m.airborne&&Gt.has(s)&&d!==Gt.get(s)){const b=d%2===0?1:-1;_t.push({x:c.wx*3+b*.111,at:w+c.wz+.406,born:k,wet:w<380})}Gt.set(s,d)}mo(3*(H?c.bx:c.wx),m.jumpH*1.6,H?c.bz:c.wz,p,c.variant,m.ducking,m.lean,o?H?.028:m.airborne?.52:1:1,o?u:0)}if(xe=1,o){_t=_t.filter(s=>w-s.at<8&&k-s.born<1.2);for(const s of _t){const c=s.at-w,u=(k-s.born)/.28,p=ie(1-(k-s.born)/.7);if(s.wet){const d=.32+.42*u;v(s.x,.018,c,d,0,d,16773079,1,0,0,G,14+p)}else v(s.x,.014,c,.211,0,.411,3678742,1,0,0,G,12+p);if(!(u>=1))if(s.wet)for(let d=0;d<5;d++){const b=d*2.4+s.x,M=s.x+Math.sin(b)*u*.31,y=.025+(.72+.21*Math.sin(b*8))*u*(1-u);ne(M,y,c+u*.28*Math.cos(b),M-.06*Math.sin(b),y-.05,c+.19*u*Math.cos(b),.034,16772047,1-u,!0)}else v(s.x-.16*u,-.09,c,.33+.63*u,.26+.36*u,0,13934960,1,-.16,0,G,.44*(1-u))}}for(const s of m.fallen){const c=s.t;v((s.x+s.vx*c)*3,s.fly?Math.max(0,c*(5-6*c)):0,s.absZ-w+s.vz*c,.57,.32,1.3,4470576,.7)}for(const s of m.towers){const c=s.x*3,u=s.absZ-w,p=s.fenceHalfW*3,d=s.fenceHalfD;if(u>99||u<(t?-7:-2))continue;if(t){if(Ln(c,u,p,d,k,s.flash,!!s.aim),s.aim){const y=s.aim,A=y.kind==="direct"?1:y.relZ;ne(c,6,u-1.59,y.x*3,.088,A,.35,16720647),Ke(y.x*3,A,1.3*y.t/y.dur,ee),le(y.x*3,.11,A,2,.56,ee,1)}continue}const b=1+5*ie((u-2)/7);v(c,0,u,2.9,b,2.6,4537915,.39),v(c,b,u,2.4,.74,2.3,2630953,1.3),v(c,b+.74,u,3.2,.35,3,7757904,.72),V(c-.89,b+.3,u-1.42,c+.89,b+.3,u-1.42,.155,s.flash?q:ee);for(const y of[-1,1]){for(const A of[-1,1])v(c+p*y,0,u+d*A,.14,1.31,.14,3156267);for(const A of[.29,.68,1.07])V(c-p,A,u+y*d,c+p,A,u+y*d,.044,ve),V(c+y*p,A,u-d,c+y*p,A,u+d,.044,ve)}const M=s.aim;if(M){const y=M.kind==="direct"?1:M.relZ;V(c,b+.3,u-1.46,M.x*3,.1,y,.084,ee),Ke(M.x*3,y,1.3*M.t/M.dur,ee)}}for(const s of m.mines)if(!s.exploded){const c=s.absZ-w;v(s.x*3,0,c,1.7,.32,1.25,3222569,.62,0,0,U),v(s.x*3,.32,c,.72,.12,.58,ee,1,0,0,U,1),c<55&&Ke(s.x*3,c,1.42,ee,.72)}for(const s of m.trenches){const c=(s.x0+s.x1)*1.5,u=(s.x1-s.x0)*3,p=s.absZ-w;v(c,0,p,u,.04,1.9,1380628,1,0,0,oe,1);for(const d of[-1,1]){v(c,0,p+d,u,.19,.23,7360579);for(let b=.28;b<u;b+=.83)v(s.x0*3+b,.2,p+d,.42,.04,.2,q,1,0,0,oe,1)}}for(const s of m.stragglers)if(!s.taken){const c=s.x*3,u=s.absZ-w;mo(c,0,u,0,1,!0,0),Ke(c,u,1,qe),V(c,1.6,u,c,2.6,u,.19,qe),V(c-.5,2.1,u,c+.5,2.1,u,.19,qe)}for(const s of m.supplies)if(!s.taken){const c=s.x*3,u=s.absZ-w,p=.35+.13*Math.sin(k*5);v(c,p,u,.72,.9,.42,16759609),v(c,p+.9,u,.41,.19,.22,4339509),v(c,p+.34,u,.77,.21,.48,q,1,0,0,oe,1),Ke(c,u,.8,q)}for(const s of m.shots)if(!s.done){const c=s.x*3,u=s.absZ-w;if(s.kind==="volley"){const p=s.halfW*3;if(t){ne(c-p,1.03,u,c+p,1.03,u,1.16,ee);for(const d of[-1,1])ne(c+d*.58,2.35,u,c,1.64,u,.49,q),le(c+d*p,1.03,u,1.6,1.6,ee,.95);continue}V(c-p,1.03,u,c+p,1.03,u,.24,ee),V(c-p,1.12,u-.13,c+p,1.12,u-.13,.08,q);for(const d of[-1,1])V(c+d*.6,2.34,u,c,1.64,u,.14,q)}else{const p=s.impactAbsZ-w;if(t){const d=Math.max(.01,s.originZ-s.impactAbsZ),b=A=>6*ie((A-s.impactAbsZ)/d),M=Math.min(2.64,s.originZ-s.absZ),y=b(s.absZ);le(c,y,u,1.11,1.11,16728594,1),ne(c,y,u,c-s.vx*3*M/Uo,b(s.absZ+M),u+M,.35,16736522,1,!0)}else V(c,.51,u,c-s.vx*.12,.72,u+1.6,.18,ee);s.kind==="ground"&&Ke(s.tx*3,p,.9,ee)}}for(const s of m.strikes)Ke(s.x*3,s.absZ-w,2.25,ee,1.12),Ke(s.x*3,s.absZ-w,2.25*s.t/s.dur,q,1.12*s.t/s.dur);if(m.thopter){const s=m.thopter,c=s.x*3,u=52-60*ie((s.t-s.warn)/(s.dur-s.warn));v(c,5,u,1.7,1.2,5,2433831,.58,0,0,U);for(const p of[-1,1]){V(c+p*2.15,.048,-3,c+p*2.15,.048,52,.13,ee);for(const d of[-1,1])v(c,5.6,u+d,.55,1.5*Math.sin(k*36)+.1,1.6,4274231,.44,p*7,d)}}for(const s of m.decals)v(s.x*3,.012,s.absZ-w,s.r*3,.01,s.r*2,5650219,1,0,0,U,1);if(t){for(const s of m.smokes)for(let c=0;c<9;c++){const u=(s.t*.39+c/9)%1,p=1.34+3.8*u;v(s.x*3-u*u*3+.4*Math.sin(c+s.seed),u*5-.45,s.absZ-w+c*.041,p,p,0,5325625,1,-.36,0,G,.88*(1-u)*(1-s.t/s.dur))}for(const s of m.effects){const c=s.t/s.dur,u=s.x*3,p=s.absZ-w,d=s.kind==="boom",b=s.kind==="splash",M=s.kind==="join",y=b?15398911:M?qe:s.kind==="zap"?ve:q,A=1-c;if(d){const Z=.5+Math.sqrt(c)*3.6;for(let P=0;P<10;P++){const S=s.seed+P*2.4,x=.63+2.35*c;v(u+Math.cos(S)*Z,-.21,p+Math.sin(S)*Z*.58,x,x*.59,0,12551766,1,-.28,0,G,.88*A)}for(let P=0;P<11;P++){const S=s.seed+2.4*P,x=(1.85+Math.sin(S)*.52)*(.47+Math.sqrt(c)*1.51);v(u+Math.sin(S)*Z*.37,c*(1.9+P*.28)-.64,p+Math.cos(S)*.65,x,x*1.22,0,q,1,c*(Math.sin(S)*1.17-.38),0,G,4+ie(1.38-c*1.92))}for(let P=0;P<13;P++){const S=s.seed+P*2.39,x=.63+c*2.1,R=Math.sin(S)*Z;v(u+.7*R,-.16,p-.95+.4*Math.cos(S),x,x*(.58+.42*Math.abs(Math.cos(S))),0,9855035,.75,R*.39,0,G,.78*A)}le(u,.94,p-.83,8,6,16740369,A**3),le(u,.55,p-.93,10,.63,16756025,A**4)}else le(u,.48,p,2.6,1.7,y,A);for(let Z=0;Z<(d?38:18);Z++){const P=Z*2.4+s.seed,S=.42+.58*Math.abs(Math.sin(P*13.4)),x=(d?5.4:M?.7:2.2)*S,R=Math.cos(P)*x,N=Math.sin(P)*x,B=(d?12:b?6:4)*S,Y=Ye=>.13+B*Ye-(M?0:d?10:5)*Ye*Ye,fe=Math.max(0,c-.078);Y(c)<0||(d&&Z%4===0?v(u+R*c,Y(c),p+N*c,.084,.12,.09,5716007,.61,.08,.04,U):ne(u+R*c,Y(c),p+N*c,u+R*fe,Y(fe),p+N*fe,b?.114:.086,d&&Z%2?16737554:y,A,!0))}}}else for(const s of m.smokes)for(let c=0;c<6;c++){const u=(s.t*.48+c/6)%1,p=(.8+2*u)*(1-s.t/s.dur);v(s.x*3-u*u*3,u*5,s.absZ-w,p,p,p,6838610,.72,.26,0,U)}if(!t)for(const s of m.effects){const c=s.t/s.dur,u=s.kind==="boom"?3:1;for(let p=0;p<17;p++){const d=p*13+s.seed,b=(1-c)*u*.26;v(s.x*3+Math.sin(d)*c*u,c*(1-c)*u*(2+p%4),s.absZ-w+Math.cos(d)*c*u,b,b*1.6,b,s.kind==="join"?qe:s.kind==="zap"||s.kind==="splash"?ve:p%2?q:ee,.4,0,0,U,1)}}const I=L-w-Me*28;if(I<95&&I>-10)for(const s of[-1,1])v(9*s,0,I,2,9,2,4602674,.61),V(9*s,0,I-1,9*s,9,I-1,.24,qe),V(0,8,I,s*9,8,I,.27,qe);for(;bt.childElementCount>m.popups.length;)bt.lastChild.remove();m.popups.forEach((s,c)=>{const u=bt.children[c]||bt.appendChild(document.createElement("span")),p=2+s.t*1.6-Te,d=s.absZ-w-De,b=Math.cos(Ce),M=Math.sin(Ce),y=b*d-M*p,A=s.x*3-te,Z=b*p+M*d,P=Pe*(A*Math.cos(Ne)-Z*Math.sin(Ne)),S=Pe*(Z*Math.cos(Ne)+A*Math.sin(Ne));u.textContent=s.text,u.style.cssText=`position:absolute;transform:translate(-50%,-50%);white-space:nowrap;left:${50+66*P/y}%;top:${50-88*S/y}%;color:${s.color||"#afffd7"};opacity:${ie(1.3-s.t)}`});for(const s of we.slice(1))n.bindBuffer(n.ARRAY_BUFFER,s.buffer),s.count&&n.bufferSubData(n.ARRAY_BUFFER,0,s.data,0,s.count*13);if(F==null||F(et),Q==null||Q.begin(),n.clear(n.DEPTH_BUFFER_BIT|n.STENCIL_BUFFER_BIT),n.disable(n.DEPTH_TEST),n.uniform1i(T,0),n.bindVertexArray(we[0].vao),n.drawArrays(n.TRIANGLES,0,3),t){n.enable(n.DEPTH_TEST),et(2),(ye=m.crowd)!=null&&ye.rush&&(de||m.survivors>At)&&(X??(X=Un(n,a,e.height)),de&&X(de,!0,j,k,0),m.survivors>At&&X(eo(m.survivors,m.groupX),!1,j,k,Me)),G.count&&(n.uniform1i(T,4),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),n.depthMask(!1),n.bindVertexArray(G.vao),n.drawArraysInstanced(n.TRIANGLES,0,G.vertices,G.count),n.depthMask(!0),n.disable(n.BLEND)),Q&&(n.bindVertexArray(we[0].vao),Q.finish(j,m.shake,m));return}n.enable(n.STENCIL_TEST),n.stencilFunc(n.EQUAL,0,255),n.stencilOp(n.KEEP,n.KEEP,n.INCR),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA);for(const s of[1,2])s===2&&(n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.enable(n.DEPTH_TEST)),et(s)}}const Ao=document.getElementById("survivors-value"),Gr=document.getElementById("score-value"),Wr=document.getElementById("progress-fill"),Yr=document.getElementById("damage-flash"),Qr=document.getElementById("pips"),kn=[];for(let e=0;e<Tt;e++){const t=document.createElement("span");t.className="pip",Qr.appendChild(t),kn.push(t)}let So=-1,Po=-1,Lo=-1;function Jr(e){e.survivors!==So&&(So=e.survivors,Ao.textContent=String(e.survivors),Ao.style.color=e.survivors<=5?"#e2422e":"",kn.forEach((r,n)=>r.classList.toggle("dead",n>=e.survivors)));const t=e.mode==="won"||e.mode==="lost"?e.finalScore:e.score;t!==Po&&(Po=t,Gr.textContent=String(t));const o=Math.round(ie(e.traveled/ht)*1e3)/10;o!==Lo&&(Lo=o,Wr.style.width=`${o}%`),Yr.style.opacity=String(e.damageFlash*.9)}function ea(){So=-1,Po=-1,Lo=-1,Ao.textContent=String(Tt)}let $=null,Se=null,Ct=!1;function En(e=!1){if($){$.state==="suspended"&&$.resume(),nn();return}$=new AudioContext,Se=$.createGain(),Se.gain.value=Ct?0:.5,e?(dt=$.createBiquadFilter(),dt.type="lowpass",dt.frequency.value=17570,Se.connect(dt),dt.connect($.destination)):Se.connect($.destination),oa(),nn()}let Pt=!1;async function nn(){if(!(Pt||!$||!Se)){Pt=!0;try{const e=await fetch("./music.m4a");if(!e.ok)throw new Error("Music unavailable");const t=await $.decodeAudioData(await e.arrayBuffer());if(!$||!Se)return;const o=$.createBufferSource(),r=Math.min(3*t.sampleRate,Math.floor(t.length/2));for(let a=0;a<t.numberOfChannels;a++){const l=t.getChannelData(a),h=l.length-r;for(let z=0;z<r;z++){const T=z/r*Math.PI/2;l[h+z]=l[h+z]*Math.cos(T)+l[z]*Math.sin(T)}}o.buffer=t,o.loopStart=r/t.sampleRate,o.loopEnd=t.duration,o.loop=!0;const n=$.createGain();n.gain.value=.28,o.connect(n),n.connect(Se),o.start()}catch{Pt=!1}}}function ta(){return Ct=!Ct,Se&&$&&Se.gain.setTargetAtTime(Ct?0:.5,$.currentTime,.05),Ct}function Tn(e){const t=$.createBuffer(1,Math.ceil($.sampleRate*e),$.sampleRate),o=t.getChannelData(0);for(let r=0;r<o.length;r++)o[r]=Math.random()*2-1;return t}function re(e,t,o){const r=$.createGain(),n=$.currentTime;return r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(Math.max(e,1e-4),n+t),r.gain.exponentialRampToValueAtTime(1e-4,n+t+o),r.connect(Se),r}function ue(e,t,o,r,n){const a=$.createOscillator();a.type=e;const l=$.currentTime;a.frequency.setValueAtTime(t,l),a.frequency.exponentialRampToValueAtTime(Math.max(o,1),l+r),a.connect(n),a.start(l),a.stop(l+r+.05)}function ft(e,t,o,r){const n=$.createBufferSource();n.buffer=Tn(e);const a=$.createBiquadFilter();a.type=t,a.frequency.value=o,n.connect(a),a.connect(r),n.start()}function oa(){const e=$.createBufferSource();e.buffer=Tn(2.5),e.loop=!0;const t=$.createBiquadFilter();t.type="lowpass",t.frequency.value=320;const o=$.createGain();Fo=o,o.gain.value=.05;const r=$.createOscillator();r.frequency.value=.13;const n=$.createGain();n.gain.value=.025,r.connect(n),n.connect(o.gain),r.start(),e.connect(t),t.connect(o),o.connect(Se),e.start()}function na(e){if(!(!$||!Se))switch(e){case"shoot":{const t=re(.17,.002,.08);ue("sawtooth",1150+Math.random()*150,260,.09,t);const o=re(.1,.001,.045);ft(.06,"highpass",2300,o);break}case"volley":{const t=re(.14,.08,.5);ue("sawtooth",90,150,.6,t),ue("sawtooth",93,156,.6,t);break}case"boom":{const t=re(.5,.008,.55);ft(.6,"lowpass",420,t);const o=re(.4,.005,.4);ue("sine",110,36,.45,o);break}case"splash":{const t=re(.12,.004,.18);ft(.2,"highpass",900,t);const o=re(.1,.004,.12);ue("sine",190,70,.13,o);break}case"hit":{const t=re(.18,.003,.1);ue("sine",220,70,.12,t);const o=re(.08,.002,.06);ft(.07,"highpass",1400,o);break}case"zap":{const t=re(.4,.004,.7);ue("sawtooth",60,40,.75,t);const o=re(.3,.004,.6);ft(.65,"bandpass",2600,o);break}case"pickup":{const t=re(.16,.01,.25);ue("sine",660,660,.12,t);const o=re(.16,.01,.3);setTimeout(()=>{$&&ue("sine",880,880,.18,o)},90);break}case"win":{[523,659,784,1047].forEach((t,o)=>{setTimeout(()=>{if(!$)return;const r=re(.15,.01,.5);ue("triangle",t,t,.5,r)},o*140)});break}case"lose":{const t=re(.25,.02,1.4);ue("sawtooth",130,48,1.4,t);break}case"incoming":{const t=re(.09,.05,1);ue("sine",1500,420,1.05,t);const o=re(.05,.1,.9);ue("sine",1130,330,1,o);break}case"thopter":{const t=re(.12,.12,1.6),o=$.createOscillator();o.frequency.value=17;const r=$.createGain();r.gain.value=.055,o.connect(r),r.connect(t.gain),o.start(),o.stop($.currentTime+1.8),ue("sawtooth",190,95,1.7,t);break}case"horn":{const t=re(.16,.05,.45);ue("sawtooth",294,290,.5,t),setTimeout(()=>{if(!$)return;const o=re(.18,.04,.7);ue("sawtooth",392,388,.75,o)},170);break}case"rumble":{const t=re(.1,.03,.75);ft(.8,"lowpass",180,t);const o=re(.08,.02,.6);ue("sine",52,30,.6,o);break}}}function ra(){if(!$||!Se)return;const e=re(.22,.005,.1);ue("sine",62,44,.12,e),setTimeout(()=>{if(!$)return;const t=re(.15,.005,.08);ue("sine",56,40,.1,t)},160)}let lt,Fo,dt,wo=-1,Jt=-1;function aa(e){var z,T;if(!$||!Se)return;if(!Pt&&!lt){lt=$.createGain(),lt.gain.value=0,lt.connect(Se);for(const g of[55,82.41,110.2,164.81]){const i=$.createOscillator();i.type=g===55?"triangle":"sine",i.frequency.value=g,i.connect(lt),i.start()}}const t=$.currentTime,o=e.mode==="running",r=Math.max(0,Math.min(1,(e.traveled-865)/130,(1250-e.traveled)/135)),n=(z=e.crowd)==null?void 0:z.rush,a=n?(T=e.crowd)!=null&&T.battle||n.boost?1:.55:Math.min(1,e.traveled/1700+.16*e.shots.length+.21*e.strikes.length);if(Fo&&Fo.gain.setTargetAtTime(.052+.146*r+(n!=null&&n.boost?.072:0),t,.34),lt==null||lt.gain.setTargetAtTime(o&&!Pt?.021+.023*a:0,t,.4),dt==null||dt.frequency.setTargetAtTime(670+16900*e.timeScale**4,t,.08),!o){wo=Jt=-1;return}const l=Math.floor(n?e.time*4.8:e.traveled/7);if(!Pt&&wo!==l){wo=l;const g=[110,130.81,164.81,220,246.94,220,164.81,130.81],i=g[l%g.length];n&&l%2===1&&(ft(.09,"highpass",5400,re(.035,.002,.088)),n.boost&&ue("triangle",i*4,i*2,.19,re(.048,.008,.18))),ue("sine",i,i*.998,1.35,re(.038,.087,1.25)),(l%2===0||a>.7)&&ue("sine",87,41,.37,re(.11,.009,.35))}const h=Math.floor(e.time*4.12+e.traveled*.054);if(Jt!==h&&!e.airborne){Jt=h;const g=$.createStereoPanner();g.pan.value=(Jt%2===0?-.3:.3)+e.groupX*.17,g.connect(Se);const i=re(.087,.004,.119);i.disconnect(),i.connect(g),ft(.136,"bandpass",e.traveled<380?1940:560,i),ue("sine",129,55,.115,re(.046,.004,.113))}}function zn(e){$&&(e?$.suspend():$.resume())}let O=co(),It=0,oo=0;const qt=document.getElementById("overlay"),rn=document.getElementById("overlay-panel");function Mt(e){rn.innerHTML=e,qt.classList.remove("hidden");const t=rn.querySelector("button");t==null||t.addEventListener("click",()=>{O.mode==="ready"?An():lo()})}function Co(){qt.classList.add("hidden")}const _o=window.matchMedia("(pointer: coarse)").matches;function Rn(){var t;if(Oe){Mt(ar(Kt,Ft,vo));return}if(Je){Mt(yr(_o));return}Mt(`
    <h1>DUNA</h1>
    <h2>Útěk z pobřeží</h2>
    <p>Dostaň co nejvíc z 20 Fremenů přes 1 500 metrů pobřeží.</p>
    <button>Vyběhnout</button>
    ${$e&&$t!=="2D"?'<button id="explore">Prohlídka prostředí</button>':""}
    <div class="hint">ENTER / MEZERNÍK &nbsp;·&nbsp; M = zvuk${kt?" &nbsp;·&nbsp; P = pauza &nbsp;·&nbsp; F = FPS":""}</div>
    <details><summary>Ovládání a pravidla</summary>
      ${_o?`<div class="keys">
      <span><kbd>◀</kbd> <kbd>▶</kbd></span><span>drž levou / pravou stranu obrazovky – úhyb</span>
      <span><kbd>švih ↑</kbd></span><span>skok přes zákopy a miny</span>
      <span><kbd>švih ↓</kbd></span><span>skrčení pod energetickou salvou</span>
      <span><kbd>2. prst</kbd></span><span>přilož druhý prst = semknutí formace – projde úžinou, ale výbuch zasáhne víc mužů</span>
    </div>`:`<div class="keys">
      <span><kbd>←</kbd> <kbd>→</kbd></span><span>úhyb skupiny do stran</span>
      <span><kbd>↑</kbd></span><span>skok přes zákopy a miny</span>
      <span><kbd>↓</kbd></span><span>skrčení pod energetickou salvou</span>
      <span><kbd>SHIFT</kbd></span><span>semknutí formace – projde úžinou, ale výbuch zasáhne víc mužů</span>
    </div>`}
      <p>Uhni červeným kruhům, laserům a pruhům. Vyskoč přes zákopy a miny.
      Pod širokým paprskem se skrč. Vyhni se modrým plotům.</p>
      <p>Zelený kříž označuje přeživšího, zlatý kanystr přidá 150 bodů.</p>
    </details>
  `),(t=document.getElementById("explore"))==null||t.addEventListener("click",()=>{Co(),_e=jr(be,()=>{Ve=!1,be.classList.remove("still"),_e==null||_e.destroy(),_e=void 0,Rn()},!!Ae)})}function sa(){var e,t;if(Oe){Mt(sr(O)),(e=document.getElementById("next-crowd"))==null||e.addEventListener("click",()=>{fo=(fo+1)%3,lo()});return}if(O.challenge){Mt(gr(O)),(t=document.getElementById("save-run"))==null||t.addEventListener("click",()=>wr(O));return}if(O.mode==="won"){const o=O.survivors===Tt;Mt(`
      <h1>${o?"BEZ JEDINÉ ZTRÁTY":"CÍL DOSAŽEN"}</h1>
      <h2>${o?"Maximální úspěch":"Skupina se probila"}</h2>
      <div class="stats">
        Přeživší: <strong>${O.survivors} / ${Tt}</strong><br />
        Skóre: <strong>${O.finalScore}</strong>
      </div>
      <p style="opacity:.65">${o?"Legendární výkon. Sieč na tebe bude vzpomínat.":"Každý zachráněný život se počítá."}</p>
      <button>Běžet znovu</button>
      <div class="hint">ENTER / MEZERNÍK</div>
    `)}else Mt(`
      <h1>SKUPINA PADLA</h1>
      <h2>Nikdo nedoběhl do cíle</h2>
      <div class="stats">
        Vzdálenost: <strong>${Math.floor(O.traveled)} m</strong> z ${ht} m<br />
        Skóre: <strong>${O.finalScore}</strong>
      </div>
      <button>Zkusit znovu</button>
      <div class="hint">ENTER / MEZERNÍK</div>
    `)}function An(){if(En($e),Co(),Oe){vn(O,fo,Kt,Ft,vo);return}Je&&gn(O),O.mode="landing"}function lo(){if(En($e),O=co(),It=0,ea(),Co(),Oe){vn(O,fo,Kt,Ft,vo);return}Je&&gn(O),O.mode="landing"}let Xt=0,uo=!1,Et=!1,ho=!1;const be=document.getElementById("frame"),Lt=new Set;let zt=null,Zo=0;be.addEventListener("pointerdown",e=>{if(!(e.pointerType==="mouse"&&e.button!==0)&&!(_e||!qt.classList.contains("hidden"))){Lt.add(e.pointerId);try{be.setPointerCapture(e.pointerId)}catch{}if(zt===null){if(zt=e.pointerId,Oe){Pn(e.clientX);return}Zo=e.clientY;const t=be.getBoundingClientRect(),o=(e.clientX-t.left)/t.width;Xt=o<.4?-1:o>.6?1:0}ho=Lt.size>=2}});be.addEventListener("pointermove",e=>{if(e.pointerId!==zt)return;if(Oe){Pn(e.clientX);return}const t=e.clientY-Zo;t<-34?(Et=!0,Zo=e.clientY):t>34&&(uo=!0)});const Sn=e=>{Lt.delete(e.pointerId),ho=Lt.size>=2,e.pointerId===zt&&(zt=null,Xt=0,uo=!1)};be.addEventListener("pointerup",Sn);be.addEventListener("pointercancel",Sn);document.addEventListener("keydown",e=>{if(!(e.target instanceof HTMLElement&&e.target.closest("summary, button")&&(e.key==="Enter"||e.key===" "))){if(Ft&&e.code==="KeyR"&&!e.ctrlKey&&!e.metaKey&&!e.altKey){if(e.repeat)return;e.preventDefault(),Ve&&(Ve=!1,zn(!1),be.classList.remove("still")),Ue.clear(),Lt.clear(),zt=null,oo=0,lo();return}if(_e){if(Ae&&/^[1-5]$/.test(e.key))return;_e.key(e.key),Ht=10;return}["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," ","Spacebar"].includes(e.key)&&e.preventDefault(),!(e.repeat&&(e.key===" "||e.key==="Enter"))&&((e.key==="Enter"||e.key===" ")&&!qt.classList.contains("hidden")?O.mode==="ready"?An():(O.mode==="won"||O.mode==="lost")&&lo():(e.key==="Enter"||e.key===" ")&&O.mode==="landing"&&(O.mode="running"),(e.key==="m"||e.key==="M")&&ta())}});{const e=document.createElement("canvas");e.width=160,e.height=160;const t=e.getContext("2d"),o=t.createImageData(160,160);for(let n=0;n<o.data.length;n+=4){const a=Math.floor(Math.random()*255);o.data[n]=a,o.data[n+1]=a,o.data[n+2]=a,o.data[n+3]=255}t.putImageData(o,0,0);const r=document.getElementById("grain");r.style.backgroundImage=`url(${e.toDataURL()})`}const po=new URLSearchParams(location.search);let pe=document.querySelector("#game"),at;const vt=po.get("view")??document.documentElement.dataset.view,vo=vt==="brainrot",Ft=vo||vt==="fusion",Kt=Ft||vt==="rush",Oe=Kt||vt==="crowd";be.classList.toggle("rush",Kt);let fo=0;const Mo=Oe?ir(be):null;be.classList.toggle("crowd",Oe);function Pn(e){const t=be.getBoundingClientRect();O.crowd&&!Ve&&(O.crowd.lane=e<t.left+t.width/2?-1:1)}const Je=vt==="run",Le=Je?Mr(be,_o):null;be.classList.toggle("campaign",Je);let no=!1,Ae=vt==="rt"||Je&&po.has("rt")?{mode:4,split:!1}:void 0;const $e=Oe||Je||vt==="ultra"||!!Ae;let Be,Ht=0,Io=O,_e;be.classList.toggle("cinema",$e);const kt=$e||vt==="film";let $t=Ae?"ULTRA RT":$e?"ULTRA":kt?"FILM":"3D";async function ia(){if(pe.width=To,pe.height=Vo,po.get("view")!=="2d")try{kt&&(pe.width=$e&&!Oe?1600:1280,pe.height=$e&&!Oe?1200:960);try{at=go(pe,kt,$e,Ae)}catch(e){if(!Ae)throw e;console.warn("RT unavailable, using Ultra",e),Ae=void 0,$t="ULTRA";const t=pe.cloneNode();pe.replaceWith(t),pe=t,at=go(pe,kt,$e)}Ae&&(Be=Qo(pe.getContext("webgl2")),zr(be,Ae,()=>{Be==null||Be.reset(),ut.length=0,it.value="",Ht=10})),pe.addEventListener("webglcontextlost",e=>e.preventDefault()),pe.addEventListener("webglcontextrestored",()=>{at=go(pe,kt,$e,Ae),Ae&&(Be=Qo(pe.getContext("webgl2"))),Ve&&at(Io)})}catch(e){console.warn("Using Canvas renderer",e);const t=pe.cloneNode();pe.replaceWith(t),pe=t}if(!at){$t="2D",Ae=void 0,pe.width=To,pe.height=Vo;const{render:e}=await Zn(async()=>{const{render:o}=await import("./render-BB9qZUc_.js");return{render:o}},[],import.meta.url),t=pe.getContext("2d");at=o=>e(t,o)}Rn(),requestAnimationFrame(ro)}const Ue=new Set;document.addEventListener("keydown",e=>{_e||(Je&&e.code==="KeyE"&&!e.repeat&&!Ve&&O.mode==="running"&&(no=!0),!(Je&&e.code==="Space"&&O.mode!=="running")&&(Oe&&O.crowd&&!Ve&&!e.repeat&&(["ArrowLeft","KeyA"].includes(e.code)&&(O.crowd.lane=-1),["ArrowRight","KeyD"].includes(e.code)&&(O.crowd.lane=1)),Ue.add(e.code),!e.repeat&&(e.code==="ArrowUp"||e.code==="KeyW")&&(Et=!0)))});document.addEventListener("keyup",e=>Ue.delete(e.code));window.addEventListener("blur",()=>{Ue.clear(),Lt.clear(),zt=null,Xt=0,uo=ho=Et=!1});const it=document.createElement("output");it.style.cssText="position:absolute;bottom:1%;right:1%;background:#000b;padding:4px;color:white;font:12px monospace;z-index:11;pointer-events:none";po.has("perf")&&be.append(it);document.addEventListener("keydown",e=>{e.code!=="KeyF"||e.repeat||(ut.length=0,Be==null||Be.reset(),it.isConnected?it.remove():be.append(it))});let Ve=!1;document.addEventListener("keydown",e=>{!kt||$t==="2D"&&!Je&&!Oe||e.repeat||e.code!=="KeyP"||!(_e&&Ae)&&!["landing","running"].includes(O.mode)||(Ve=!Ve,_e||zn(Ve),Ht=10,be.classList.toggle("still",Ve),ut.length=0,Et=!1)});const ut=[];let ko=0;function an(e){Io=e,Be&&it.isConnected?Be.measure(()=>at(e)):at(e)}function ro(e){const t=ko?e-ko:16.67;if(ko=e,Ve){Ae&&Ht>0&&(at(_e?_e.advance(0):Io),Ht--),Et=!1,no=!1,requestAnimationFrame(ro);return}if(it.isConnected&&!document.hidden&&(ut.push(t),ut.length===120)){const l=12e4/ut.reduce((T,g)=>T+g),h=ut.sort((T,g)=>T-g)[113],z=Ae?` · ${wn[Ae.mode]}`:"";it.value=`${$t}${z} · ${pe.width}×${pe.height} · ${l.toFixed(1)} FPS · p95 ${h.toFixed(1)} ms${(Be==null?void 0:Be.label())??""}`,ut.length=0}const o=Math.min(t/1e3,.05);if(_e){an(_e.advance(o)),requestAnimationFrame(ro);return}const r=Le==null?void 0:Le.pop(),n={split:Ue.has("Space")||(Le==null?void 0:Le.held.has("split")),fan:Ue.has("KeyQ")||(Le==null?void 0:Le.held.has("fan")),focus:no||r,left:Ue.has("ArrowLeft")||Ue.has("KeyA")||Xt<0,right:Ue.has("ArrowRight")||Ue.has("KeyD")||Xt>0,duck:Ue.has("ArrowDown")||Ue.has("KeyS")||uo,jumpPressed:Et,tighten:Ue.has("ShiftLeft")||Ue.has("ShiftRight")||ho||!!(Le!=null&&Le.held.has("tighten"))};Et=!1,no=!1;const a=O.mode;O.crowd?(rr(O,o),Mo==null||Mo(O)):(Ur(O,o,n),Jr(O)),Le==null||Le.update(O),$e&&aa(O);for(const l of O.events)na(l);O.events.length=0,O.mode==="running"&&O.survivors<=5&&(oo-=o,oo<=0&&(ra(),oo=.7+O.survivors*.09)),a==="running"&&(O.mode==="won"||O.mode==="lost")&&(It=Ft&&O.mode==="won"?dn:1.1),It>0&&(It-=o,It<=0&&qt.classList.contains("hidden")&&sa()),an(O),requestAnimationFrame(ro)}ia();export{Vo as H,Yn as L,gt as P,ht as T,Qn as V,To as W,ca as a,qo as b,ie as c,xo as d,Vt as f,At as i,me as l,rt as m,eo as p,ln as r,xn as w};
