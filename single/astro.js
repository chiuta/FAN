const rad=Math.PI/180,deg=180/Math.PI,mod=(a,n)=>((a%n)+n)%n,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),pad=n=>String(n).padStart(2,'0');
/* Astronomie de precizie moderată (≈0,1–0,5°): planete (elemente JPL 1800–2050), Soare, Lună (termeni principali Meeus) */
const AU=149597870.7;
const jd=d=>d.getTime()/86400000+2440587.5;
const jcent=d=>(jd(d)-2451545)/36525;
const ELEM={ // a,e,I,L,peri,node + rate/secol
 Mercur:[0.38709927,0.00000037,0.20563593,0.00001906,7.00497902,-0.00594749,252.25032350,149472.67411175,77.45779628,0.16047689,48.33076593,-0.12534081],
 Venus:[0.72333566,0.00000390,0.00677672,-0.00004107,3.39467605,-0.00078890,181.97909950,58517.81538729,131.60246718,0.00268329,76.67984255,-0.27769418],
 Pământ:[1.00000261,0.00000562,0.01671123,-0.00004392,-0.00001531,-0.01294668,100.46457166,35999.37244981,102.93768193,0.32327364,0,0],
 Marte:[1.52371034,0.00001847,0.09339410,0.00007882,1.84969142,-0.00813131,-4.55343205,19140.30268499,-23.94362959,0.44441088,49.55953891,-0.29257343],
 Jupiter:[5.20288700,-0.00011607,0.04838624,-0.00013253,1.30439695,-0.00183714,34.39644051,3034.74612775,14.72847983,0.21252668,100.47390909,0.20469106],
 Saturn:[9.53667594,-0.00125060,0.05386179,-0.00050991,2.48599187,0.00193609,49.95424423,1222.49362201,92.59887831,-0.41897216,113.66242448,-0.28867794],
 Uranus:[19.18916464,-0.00196176,0.04725744,-0.00004397,0.77263783,-0.00242939,313.23810451,428.48202785,170.95427630,0.40805281,74.01692503,0.04240589],
 Neptun:[30.06992276,0.00026291,0.00859048,0.00005105,1.77004347,0.00035372,-55.12002969,218.45945325,44.96476227,-0.32241464,131.78422574,-0.00508664]
};
const PCOL={Mercur:'#c9c0b4',Venus:'#fff3c4',Marte:'#ff8a5c',Jupiter:'#ffe2b0',Saturn:'#e8d49a',Uranus:'#a5e8ee',Neptun:'#8fa8ff'};
const EPS=23.43928*rad;
function helio(name,T){
  const E=ELEM[name],a=E[0]+E[1]*T,e=E[2]+E[3]*T,I=(E[4]+E[5]*T)*rad,L=E[6]+E[7]*T,wb=E[8]+E[9]*T,Om=(E[10]+E[11]*T)*rad;
  const w=wb*rad-Om;let M=mod(L-wb,360);if(M>180)M-=360;M*=rad;
  let En=M+e*Math.sin(M);for(let i=0;i<12;i++){const d=(En-e*Math.sin(En)-M)/(1-e*Math.cos(En));En-=d;if(Math.abs(d)<1e-12)break}
  const xp=a*(Math.cos(En)-e),yp=a*Math.sqrt(1-e*e)*Math.sin(En);
  const cw=Math.cos(w),sw=Math.sin(w),cO=Math.cos(Om),sO=Math.sin(Om),cI=Math.cos(I),sI=Math.sin(I);
  return [(cw*cO-sw*sO*cI)*xp+(-sw*cO-cw*sO*cI)*yp,(cw*sO+sw*cO*cI)*xp+(-sw*sO+cw*cO*cI)*yp,(sw*sI)*xp+(cw*sI)*yp];
}
function eclToEq(v){ // ecliptic J2000 vector → RA(h), Dec(deg), r
  const x=v[0],y=v[1]*Math.cos(EPS)-v[2]*Math.sin(EPS),z=v[1]*Math.sin(EPS)+v[2]*Math.cos(EPS);
  return {ra:mod(Math.atan2(y,x)*deg,360)/15,dec:Math.atan2(z,Math.hypot(x,y))*deg,r:Math.hypot(x,y,z)};
}
function sunEcl(T){const e=helio('Pământ',T);return [-e[0],-e[1],-e[2]]}
const MAGP={Mercur:(r,D,i)=>-0.42+5*Math.log10(r*D)+0.0380*i-0.000273*i*i+2e-6*i**3,Venus:(r,D,i)=>-4.40+5*Math.log10(r*D)+0.0009*i+0.000239*i*i-6.5e-7*i**3,Marte:(r,D,i)=>-1.52+5*Math.log10(r*D)+0.016*i,Jupiter:(r,D)=>-9.40+5*Math.log10(r*D),Saturn:(r,D)=>-8.9+5*Math.log10(r*D),Uranus:(r,D)=>-7.19+5*Math.log10(r*D),Neptun:(r,D)=>-6.87+5*Math.log10(r*D)};
function moonEcl(T){ // longitudine/latitudine (grade, ecliptica datei), distanță km
  const Lp=218.3164477+481267.88123421*T,D=(297.8501921+445267.1114034*T)*rad,M=(357.5291092+35999.0502909*T)*rad,Mp=(134.9633964+477198.8675055*T)*rad,F=(93.2720950+483202.0175233*T)*rad;
  const lon=Lp+6.288774*Math.sin(Mp)+1.274027*Math.sin(2*D-Mp)+0.658314*Math.sin(2*D)+0.213618*Math.sin(2*Mp)-0.185116*Math.sin(M)-0.114332*Math.sin(2*F)+0.058793*Math.sin(2*D-2*Mp)+0.057066*Math.sin(2*D-M-Mp)+0.053322*Math.sin(2*D+Mp)+0.045758*Math.sin(2*D-M)-0.040923*Math.sin(M-Mp)-0.034720*Math.sin(D)-0.030383*Math.sin(M+Mp);
  const lat=5.128122*Math.sin(F)+0.280602*Math.sin(Mp+F)+0.277693*Math.sin(Mp-F)+0.173238*Math.sin(2*D-F)+0.055413*Math.sin(2*D+F-Mp)+0.046272*Math.sin(2*D-F-Mp)+0.032573*Math.sin(2*D+F)+0.017198*Math.sin(2*Mp+F)+0.009266*Math.sin(2*D+Mp-F)+0.008823*Math.sin(2*Mp-F)+0.008247*Math.sin(2*D-M-F);
  const dist=385000.56-20905.355*Math.cos(Mp)-3699.111*Math.cos(2*D-Mp)-2955.968*Math.cos(2*D)-569.925*Math.cos(2*Mp)+48.888*Math.cos(M)-3.149*Math.cos(2*F);
  return {lon:mod(lon-1.396971*T,360),lat,dist}; // −precesia → J2000
}
function gmst(date){const d=jd(date)-2451545,T=d/36525;return mod(280.46061837+360.98564736629*d+0.000387933*T*T,360)}
function horiz(raH,decD,date,lat,lon){
  const H=(gmst(date)+lon-raH*15)*rad,ph=lat*rad,de=decD*rad;
  const sa=Math.sin(ph)*Math.sin(de)+Math.cos(ph)*Math.cos(de)*Math.cos(H),alt=Math.asin(clamp(sa,-1,1));
  const az=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(ph)-Math.tan(de)*Math.cos(ph));
  return {alt:alt*deg,az:mod(az*deg+180,360)};
}
function refr(alt){return alt>-1?alt+1.02/Math.tan((alt+10.3/(alt+5.11))*rad)/60:alt}
/* poziții ale tuturor corpurilor pentru (data, lat, lon) */
function skyAt(date,lat,lon){
  const T=jcent(date),E=helio('Pământ',T),out={},sunV=[-E[0],-E[1],-E[2]],sun=eclToEq(sunV);
  const sh=horiz(sun.ra,sun.dec,date,lat,lon);
  out.Soare={name:'Soare',ra:sun.ra,dec:sun.dec,dist:sun.r,alt:sh.alt,az:sh.az,mag:-26.7,elong:0};
  const sunLon=mod(Math.atan2(sunV[1],sunV[0])*deg,360);
  for(const n of Object.keys(ELEM)){
    if(n==='Pământ')continue;const p=helio(n,T),g=[p[0]-E[0],p[1]-E[1],p[2]-E[2]],q=eclToEq(g),r=Math.hypot(...p),D=Math.hypot(...g);
    const R=Math.hypot(...E),cosi=(r*r+D*D-R*R)/(2*r*D),ph=Math.acos(clamp(cosi,-1,1))*deg;
    const hz=horiz(q.ra,q.dec,date,lat,lon),glon=mod(Math.atan2(g[1],g[0])*deg,360);let el=glon-sunLon;el=((el+540)%360)-180;
    out[n]={name:n,ra:q.ra,dec:q.dec,dist:D,alt:hz.alt,az:hz.az,mag:MAGP[n](r,D,ph),phaseAngle:ph,illum:(1+Math.cos(ph*rad))/2,elong:el};
  }
  const m=moonEcl(T),lr=m.lon*rad,br=m.lat*rad,v=[Math.cos(br)*Math.cos(lr),Math.cos(br)*Math.sin(lr),Math.sin(br)],mq=eclToEq(v);
  let mh=horiz(mq.ra,mq.dec,date,lat,lon);
  const par=Math.asin(6378.14/m.dist)*deg;mh={alt:mh.alt-par*Math.cos(mh.alt*rad),az:mh.az};
  const el=mod(m.lon-(sunLon-1.396971*T)+180,360)-180;  // elongație (aprox.)
  const k=(1-Math.cos(el*rad))/2;
  out.Luna={name:'Luna',ra:mq.ra,dec:mq.dec,dist:m.dist,alt:mh.alt,az:mh.az,mag:-12.7+(Math.abs(el)<180?2.5*Math.log10(1/Math.max(k,0.0005))*0.5:0),elong:el,illum:k,phaseAngle:Math.acos(1-2*k)*deg,waxing:el>0};
  return out;
}
function phaseName(el){const a=mod(el,360);const n=['Lună nouă','Crai nou','Primul pătrar','Lună în creștere','Lună plină','Lună în descreștere','Ultimul pătrar','Lună veche'];return n[Math.round(a/45)%8]}
function sunAlt(date,lat,lon){const s=skyAt(date,lat,lon).Soare;return s.alt}
function findCross(f,t0,t1,target,step=300000){ // prima trecere a funcției prin target în [t0,t1]
  let a=t0,fa=f(new Date(a))-target;
  for(let t=t0+step;t<=t1;t+=step){const fb=f(new Date(t))-target;if(fa<0&&fb>=0||fa>0&&fb<=0){let lo=t-step,hi=t,flo=fa;for(let i=0;i<24;i++){const mid=(lo+hi)/2,fm=f(new Date(mid))-target;if((flo<0)===(fm<0)){lo=mid;flo=fm}else hi=mid}return {t:(lo+hi)/2,rising:fb>fa}}fa=fb}
  return null;
}
function twilightInfo(date,lat,lon){
  const a=sunAlt(date,lat,lon);
  return a>0?'zi':a>-6?'amurg civil':a>-12?'amurg nautic':a>-18?'amurg astronomic':'noapte';
}
function sunEvents(date,lat,lon){ // evenimente în ziua locală (24h de la date)
  const t0=date.getTime(),t1=t0+864e5,f=d=>sunAlt(d,lat,lon),ev={};
  for(const [k,alt] of [['răsărit',-0.833],['apus',-0.833],['amurg civil',-6],['amurg astronomic',-18]]){
    let t=t0;const res=[];while(t<t1){const c=findCross(f,t,t1,alt);if(!c)break;res.push(c);t=c.t+600000}
    if(k==='răsărit')ev[k]=res.find(r=>r.rising);else if(k==='apus')ev[k]=res.find(r=>!r.rising);else ev[k+' (seara)']=res.find(r=>!r.rising),ev[k+' (dimineața)']=res.find(r=>r.rising);
  }
  return ev;
}
function moonPhases(y,m){ // luni noi / pline în luna m (0-11) a anului y, UTC
  const t0=Date.UTC(y,m,1),t1=Date.UTC(y,m+1,1),el=d=>{const T=jcent(d),s=sunEcl(T),sl=mod(Math.atan2(s[1],s[0])*deg,360),ml=moonEcl(T).lon+1.396971*T;return mod(ml-sl,360)};
  const out=[];
  for(const [name,target] of [['Lună nouă',0],['Primul pătrar',90],['Lună plină',180],['Ultimul pătrar',270]]){
    let prev=el(new Date(t0-864e5/2)),t=t0-864e5/2;
    for(;t<t1+864e5/2;t+=36e5){const c=el(new Date(t+36e5));const a=mod(prev-target+180,360)-180,b=mod(c-target+180,360)-180;
      if(a<0&&b>=0&&Math.abs(a-b)<90){let lo=t,hi=t+36e5;for(let i=0;i<30;i++){const mid=(lo+hi)/2,v=mod(el(new Date(mid))-target+180,360)-180;if(v<0)lo=mid;else hi=mid}const tt=(lo+hi)/2;if(tt>=t0&&tt<t1)out.push({name,t:new Date(tt)})}
      prev=c}
  }
  return out.sort((a,b)=>a.t-b.t);
}
const METEORS=[ // denumire, lună(0-11), zi vârf, zi început-sfârșit text, rata orientativă
 ['Quadrantide',0,3,'28 dec – 12 ian','~80/h (vârf scurt)'],['Lyride',3,22,'14–30 apr','~18/h'],['Eta Aquaride',4,6,'19 apr – 28 mai','~50/h (mai bune în emisfera sudică)'],
 ['Perseide',7,12,'17 iul – 24 aug','~100/h'],['Draconide',9,8,'6–10 oct','variabil'],['Orionide',9,21,'2 oct – 7 nov','~20/h'],
 ['Taurine (S)',10,5,'oct – nov','~5/h, bolizi'],['Leonide',10,17,'6–30 nov','~15/h, variabil'],['Geminide',11,14,'4–20 dec','~120/h'],['Urside',11,22,'17–26 dec','~10/h']];
function equinoxes(y){ // aproximare Meeus (zile Julian) pentru echinocții/solstiții
  const Y=(y-2000)/1000,f=[
   [2451623.80984+365242.37404*Y+0.05169*Y*Y-0.00411*Y**3-0.00057*Y**4,'Echinocțiul de primăvară'],
   [2451716.56767+365241.62603*Y+0.00325*Y*Y+0.00888*Y**3-0.00030*Y**4,'Solstițiul de vară'],
   [2451810.21715+365242.01767*Y-0.11575*Y*Y+0.00337*Y**3+0.00078*Y**4,'Echinocțiul de toamnă'],
   [2451900.05952+365242.74049*Y-0.06223*Y*Y-0.00823*Y**3+0.00032*Y**4,'Solstițiul de iarnă']];
  return f.map(([j,n])=>({name:n,t:new Date((j-2440587.5)*86400000)}));
}
function parseLocal(str,tz){ // 'YYYY-MM-DDTHH:MM' interpretat la UTC+tz → Date
  const m=String(str).match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/);if(!m)return new Date(NaN);
  return new Date(Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5])-tz*3600000);
}
function toLocalStr(d,tz){const x=new Date(d.getTime()+tz*3600000);return x.getUTCFullYear()+'-'+pad(x.getUTCMonth()+1)+'-'+pad(x.getUTCDate())+'T'+pad(x.getUTCHours())+':'+pad(x.getUTCMinutes())}
function roTz(d){ // fusul României (UTC+2 / +3 vara)
  const y=d.getUTCFullYear(),lastSun=m=>{const x=new Date(Date.UTC(y,m+1,0,1));return Date.UTC(y,m,x.getUTCDate()-x.getUTCDay(),1)};
  return d.getTime()>=lastSun(2)&&d.getTime()<lastSun(9)?3:2;
}

return { skyAt, moonPhases, equinoxes, METEORS, phaseName, roTz };
