import{A as e,Lt as t,U as n,ar as r,j as i,lr as a,qt as o}from"./three.core-BF58tRDi.js";import{t as s}from"./config-Dnv2z4bw.js";import{n as c}from"./Terrain-C83WuyUS.js";import{t as l}from"./Wetness-CS7e7Mel.js";import{i as u,t as d}from"./WaterSSR-Dv6ntlUF.js";function f(e){let t=Object.keys(e.attributes),n=t.map(t=>e.attributes[t]);if(e.index||n.some(e=>e.isInterleavedBufferAttribute||!(e.array instanceof Float32Array)))return e;let r=n[0].count,a=n.map(e=>new Uint32Array(e.array.buffer,e.array.byteOffset,e.array.length)),o=n.map(e=>e.itemSize),s=n.length,c=1;for(;c<r*2;)c<<=1;let l=new Int32Array(c).fill(-1),u=new Uint32Array(r),d=new Uint32Array(r),f=0;for(let e=0;e<r;e++){let t=2166136261;for(let n=0;n<s;n++)for(let r=e*o[n],i=r+o[n];r<i;r++)t=Math.imul(t^a[n][r],16777619),t^=t>>>15;for(let n=t&c-1;;n=n+1&c-1){let t=l[n];if(t<0){l[n]=f,u[e]=f,d[f++]=e;break}let r=d[t],i=!0;for(let t=0;t<s&&i;t++)for(let n=0;n<o[t];n++)if(a[t][e*o[t]+n]!==a[t][r*o[t]+n]){i=!1;break}if(i){u[e]=t;break}}}let p=new i;return t.forEach((e,t)=>p.setAttribute(e,m(n[t],d,f))),h(p,u,f,e)}function p(e,t,n={}){let r=e.attributes.position.count,a=new Uint32Array(r),o=new Uint32Array(r),s=new Map,c=0;for(let e=0;e<r;e++){let n=t(e),r=n<0?void 0:s.get(n);r===void 0&&(r=c,n>=0&&s.set(n,c),o[c++]=e),a[e]=r}let l=new i;for(let[t,r]of Object.entries({...e.attributes,...n}))l.setAttribute(t,m(r,o,c));return h(l,a,c,e)}function m(t,n,r){let i=t.itemSize,a=new Float32Array(r*i);for(let e=0;e<r;e++)for(let r=0;r<i;r++)a[e*i+r]=t.array[n[e]*i+r];return new e(a,i,t.normalized)}function h(t,n,r,i){t.setIndex(new e(r<65536?new Uint16Array(n):n,1));for(let e of i.groups)t.addGroup(e.start,e.count,e.materialIndex);return t.boundingSphere=i.boundingSphere,t.boundingBox=i.boundingBox,t.userData=i.userData,t}var g=[[107.34396,53.19322],[107.34859,53.19363],[107.35443,53.19461],[107.35683,53.19574],[107.3594,53.19621],[107.37134,53.19667],[107.374,53.19698],[107.38138,53.19852],[107.38704,53.20291],[107.39013,53.20651],[107.39485,53.20826],[107.40009,53.20986],[107.40181,53.21167],[107.40386,53.21383],[107.41597,53.21599],[107.42043,53.21579],[107.41846,53.22109],[107.4291,53.21996],[107.43365,53.22022],[107.4424,53.22243],[107.4485,53.22341],[107.45322,53.22382],[107.46918,53.22604],[107.48764,53.22836],[107.49098,53.23083],[107.50575,53.23577],[107.51544,53.24051],[107.52583,53.25204],[107.52849,53.25271],[107.53235,53.25544],[107.53467,53.2577],[107.53562,53.26059],[107.53836,53.26208],[107.54179,53.26635],[107.55046,53.27222],[107.55939,53.27602],[107.56866,53.27865],[107.57287,53.28086],[107.57862,53.28348],[107.5854,53.28569],[107.58694,53.28729],[107.59183,53.28816],[107.59458,53.28775],[107.60188,53.28893],[107.60608,53.29104],[107.60866,53.29089],[107.60883,53.29207],[107.61097,53.29279],[107.61265,53.29446],[107.61338,53.29554],[107.61509,53.29642],[107.61595,53.29652],[107.61634,53.29703],[107.6175,53.29714],[107.61797,53.29765],[107.6199,53.29796],[107.62166,53.29996],[107.62256,53.30032],[107.62308,53.30081],[107.62424,53.30084],[107.62475,53.30068],[107.62711,53.3012],[107.62883,53.30128],[107.62981,53.3012],[107.6314,53.30074],[107.63312,53.30063],[107.63531,53.30135],[107.63715,53.30228],[107.63964,53.30259],[107.64265,53.30269],[107.64501,53.30344],[107.64612,53.30469],[107.64775,53.30595],[107.65106,53.31048],[107.65522,53.31454],[107.67247,53.32389],[107.67316,53.32564],[107.67556,53.32621],[107.67642,53.32759],[107.68234,53.33078],[107.6856,53.33438],[107.68818,53.33587],[107.68878,53.3373],[107.69384,53.34254],[107.69831,53.34424],[107.70011,53.34527],[107.70586,53.34886],[107.71118,53.35246],[107.7238,53.36175],[107.72414,53.36273],[107.7274,53.3654],[107.73144,53.37325],[107.73496,53.37997],[107.72869,53.39378],[107.73118,53.39237],[107.73427,53.39116],[107.73955,53.39111],[107.74375,53.39201],[107.75165,53.39467],[107.75448,53.39429],[107.76358,53.3956],[107.76633,53.39673],[107.7762,53.39896],[107.77942,53.39921],[107.77676,53.40378],[107.77937,53.40473],[107.78491,53.40622],[107.78551,53.40765],[107.78723,53.40773],[107.78959,53.41075],[107.78607,53.40699],[107.78525,53.40468],[107.78418,53.40411],[107.78375,53.40304],[107.78427,53.40221],[107.78169,53.3998],[107.77993,53.3975],[107.78092,53.39642],[107.78178,53.39626],[107.78315,53.39503],[107.78482,53.39419],[107.78641,53.39298],[107.78946,53.39201],[107.79225,53.3919],[107.78826,53.39185],[107.785,53.39121],[107.78101,53.38993],[107.78092,53.38949],[107.78165,53.38593],[107.78173,53.38369],[107.7807,53.38262],[107.77955,53.38059],[107.77375,53.37671],[107.77049,53.37351],[107.7677,53.37207],[107.76624,53.37027],[107.76564,53.36863],[107.76354,53.36727],[107.76071,53.36622],[107.75882,53.36498],[107.75144,53.3626],[107.74629,53.3599],[107.74161,53.35733],[107.7362,53.35418],[107.7341,53.35243],[107.73333,53.34994],[107.73388,53.34722],[107.73436,53.34411],[107.7341,53.34134],[107.7344,53.33915],[107.73599,53.33687],[107.73805,53.33638],[107.73998,53.33661],[107.7444,53.33571],[107.74002,53.3363],[107.73843,53.33628],[107.73556,53.33658],[107.73354,53.33836],[107.73182,53.33915],[107.72882,53.33866],[107.72697,53.33569],[107.72517,53.3326],[107.72401,53.33034],[107.72401,53.32893],[107.72702,53.32559],[107.73079,53.32328],[107.73328,53.32212],[107.73843,53.32253],[107.74096,53.3234],[107.73848,53.3223],[107.73397,53.32179],[107.72985,53.32271],[107.72371,53.32351],[107.72294,53.3234],[107.7123,53.32091],[107.71127,53.32135],[107.70921,53.32109],[107.70187,53.3178],[107.69917,53.3159],[107.69608,53.31513],[107.69354,53.31482],[107.69041,53.31508],[107.68874,53.31539],[107.68281,53.31536],[107.67818,53.31626],[107.67346,53.31739],[107.67187,53.31729],[107.66968,53.31678],[107.66694,53.3157],[107.66445,53.31449],[107.66041,53.31331],[107.65818,53.31225],[107.65719,53.31179],[107.65333,53.31117],[107.65136,53.3103],[107.64822,53.30606],[107.64702,53.30493],[107.64651,53.30452],[107.64548,53.30333],[107.64479,53.30297],[107.64342,53.30254],[107.64067,53.30228],[107.63891,53.30225],[107.6375,53.30184],[107.63582,53.30122],[107.63316,53.3003],[107.63192,53.30043],[107.63024,53.30063],[107.62921,53.30084],[107.62642,53.30081],[107.62436,53.30025],[107.62338,53.30032],[107.62218,53.29955],[107.62115,53.29847],[107.62007,53.29745],[107.61791,53.29705],[107.61715,53.29662],[107.61655,53.2967],[107.61602,53.29622],[107.61484,53.29603],[107.6137,53.29525],[107.61155,53.29264],[107.60917,53.29189],[107.60906,53.29067],[107.60612,53.29079],[107.60192,53.28851],[107.59482,53.2874],[107.59177,53.28776],[107.58726,53.28692],[107.58559,53.28524],[107.57881,53.28301],[107.56911,53.2782],[107.55963,53.2756],[107.55096,53.27182],[107.54259,53.26595],[107.53907,53.26183],[107.53624,53.26026],[107.53546,53.25746],[107.52907,53.25229],[107.52611,53.25149],[107.51632,53.23957],[107.50645,53.23488],[107.49847,53.2321],[107.49109,53.22968],[107.48809,53.22721],[107.44826,53.22232],[107.43307,53.21923],[107.42891,53.21959],[107.42852,53.21755],[107.4232,53.21585],[107.42148,53.21575],[107.42097,53.21549],[107.41577,53.21562],[107.40393,53.21333],[107.40041,53.20936],[107.39058,53.20629],[107.38749,53.20269],[107.38179,53.19784],[107.37269,53.1963],[107.3593,53.19575],[107.35694,53.19532],[107.35415,53.19387],[107.34664,53.19294]],_=[{id:`ferry`,name:`Паромная переправа`,subtitle:`Пролив Ольхонские ворота`,lat:53.02294,lon:106.93071,radius:45,marker:`pier`,partner:`mrs`,text:`Ворота на остров. Летом паромы ходят от посёлка Сахюрта (МРС) на материке через пролив Ольхонские ворота, переправа бесплатная. Здесь курсирует «Ольхонские ворота» — паром сквозного проезда, построенный в 2008 году: берёт до 96 пассажиров и 16 легковых машин. Заезжайте на палубу — он сам отвезёт на другой берег.`},{id:`mrs`,name:`МРС (Сахюрта)`,subtitle:`Материковый берег переправы`,lat:53.01895,lon:106.90042,radius:45,marker:`pier`,partner:`ferry`,mapLabel:`left`,text:`Маломорская речная станция в селе Сахюрта — отсюда паромы уходят на Ольхон. В разгар сезона очередь на паром тянется на часы.`},{id:`khuzhir`,name:`Хужир`,subtitle:`Главный посёлок острова`,lat:53.193456,lon:107.343646,radius:70,marker:`village`,houses:380,spread:130,text:`Крупнейший посёлок Ольхона, почти в центре западного побережья. Сюда приводит асфальт от переправы, отсюда грунтовки расходятся на север — к Харанцам, Песчаной, Узурам и Хобою. Рядом — мыс Бурхан со скалой Шаманкой.`},{id:`shamanka`,name:`Скала Шаманка`,subtitle:`Мыс Бурхан`,lat:53.2042,lon:107.3405,radius:40,marker:`shamanka`,text:`Визитная карточка Байкала. Мыс Бурхан с двумя вершинами (около 30 и 42 м) соединён с островом низким перешейком, сложен мраморами и гранитами. Святыня для бурятских шаманистов и буддистов; у подхода — 13 столбов-сэргэ.`},{id:`airport`,name:`Аэропорт Хужир`,subtitle:`Грунтовый аэродром у Харанцов`,lat:53.21778,lon:107.40972,radius:60,marker:`airport`,text:`Аэродром острова открыли в 1957 году: грунтовая полоса 08/26 длиной 560 м у деревни Харанцы. Регулярные рейсы потом надолго прекратились, но старый начальник аэропорта, бывший пилот, берёг полосу и каждую зиму убирал её маркеры, чтобы не украли. В 2019 году авиакомпания «СиЛА» вернула сюда рейсы. Рядом с куполом стоит Ан-2 — подойдите и нажмите E, чтобы сесть в него.`},{id:`kharantsy`,name:`Харанцы`,subtitle:`Деревня и смотровая площадка`,lat:53.221058,lon:107.418467,radius:55,marker:`village`,houses:70,spread:55,text:`Небольшая деревня к северо-востоку от Хужира. Название с бурятского переводят как «сторожевой», «дозорный». Со смотровой площадки видно Приморский хребет и скалистые островки Малого Моря, которые называют Лев и Крокодил. Зимой у берега образуются ледяные гроты.`},{id:`peschanaya`,name:`Песчаная`,subtitle:`Пляж и песчаная пустошь`,lat:53.28567943,lon:107.58379976,radius:60,marker:`dunes`,text:`Урочище Песчаное на берегу Нюрганской губы, примерно в 20 км от Хужира. Вдоль воды тянется длинный песчаный пляж, а от него вглубь соснового леса уходит песчаная пустошь, маленькая пустыня почти на два километра. Сосны стоят на песке редкими куртинами.`},{id:`uzury`,name:`Узуры`,subtitle:`Северо-восточный берег`,lat:53.323352,lon:107.740827,radius:55,marker:`uzury`,text:`Маленькое поселение на «морской» стороне острова, обращённой к открытому Байкалу, с метеостанцией. Восточный берег Ольхона — крутые скалы и тайга, совсем не похожие на степной запад. Неподалёку — гора Жима, самая высокая точка острова.`},{id:`keeper`,name:`Хранитель Байкала`,subtitle:`Скульптура Даши Намдакова`,lat:53.33650729,lon:107.74470473,radius:40,marker:`keeper`,text:`Бронзовая скульптура бурятского скульптора Даши Намдакова около Узур. Фигура высотой около 7,5 м — старец, похожий на дерево: в ней соединены образы шамана, духа-хранителя и самого Байкала. Её отливали в Улан-Удэ и привезли на остров в разобранном виде.`},{id:`brothers`,name:`Мыс Три брата`,subtitle:`Саган-Хушун`,lat:53.393537,lon:107.728965,radius:50,marker:`brothers`,text:`Саган-Хушун по-бурятски — «белый мыс»: мраморные скалы, покрытые рыжими и красными лишайниками. Три останца гиды связывают с легендой о трёх братьях, ослушавшихся отца-шамана. До Хобоя отсюда около 5 км; в ясную погоду виден восточный берег Байкала.`},{id:`khoboy`,name:`Мыс Хобой`,subtitle:`Северная оконечность Ольхона`,lat:53.410652,lon:107.789498,radius:50,marker:`cape`,text:`«Хобой» по-бурятски — «клык»: узкий мыс длиной около километра обрывается в воду острой скалой. Отсюда открывается самая широкая часть Байкала, в ясную погоду видно полуостров Святой Нос на восточном берегу.`},{id:`shunte`,name:`Мыс Шунтэ-Левый`,subtitle:`«Мыс Любви»`,lat:53.391851,lon:107.792163,radius:45,marker:`shunte`,text:`Мыс на восточной стороне северной оконечности острова, который в последние годы называют мысом Любви: его очертания напоминают сердце. К двум скалам ведут две тропы, а с мыса открывается вид на гору Жиму.`},{id:`ogoy`,name:`Ступа Просветления`,subtitle:`Остров Огой`,lat:53.129002,lon:106.998402,rot:18,radius:35,marker:`stupa`,text:`Огой — самый крупный остров Малого Моря, узкий и безводный, вытянут с севера на юг. На его высшей точке в 2005 году буддисты возвели белую Ступу Просветления; внутри заложены реликвии и статуя дакини Трома Нагмо. Ступу принято обходить по часовой стрелке.`}],v={asphalt:5,main:3.67,street:3.07,track:2.27},y=.95,b=1+y/(v.asphalt/2),x={asphalt:{edge:`#4d5053`,mid:`#5b5e61`},main:{edge:`#d9c196`,mid:`#e4cda3`},street:{edge:`#d6bd91`,mid:`#e0c89d`},track:{edge:`#dcc49a`,mid:`#e2cba1`,rut:`#d4bb90`}},S={asphalt:`main`,main:`dirt`,street:`dirt`,track:`track`},C={asphalt:3,main:2,street:2,track:1};function w(e,t=.06){if(e.length<3)return e;let n=[T(e[0],e[1],-1),...e,T(e[e.length-1],e[e.length-2],-1)],r=[e[0]];for(let e=1;e<n.length-2;e++){let t=n[e-1],i=n[e],a=n[e+1],o=n[e+2],s=0+E(t,i),c=s+E(i,a),l=c+E(a,o),u=Math.max(1,Math.ceil(Math.hypot(a.x-i.x,a.z-i.z)/.5));for(let e=1;e<=u;e++){let n=s+(c-s)*e/u,d=D(t,i,0,s,n),f=D(i,a,s,c,n),p=D(a,o,c,l,n),m=D(d,f,0,c,n),h=D(f,p,s,l,n);r.push(e===u?a:D(m,h,s,c,n))}}return O(r,t)}var T=(e,t,n)=>({x:e.x+(t.x-e.x)*n,z:e.z+(t.z-e.z)*n}),E=(e,t)=>Math.max(1e-4,Math.sqrt(Math.hypot(t.x-e.x,t.z-e.z))),D=(e,t,n,r,i)=>T(e,t,(i-n)/(r-n));function O(e,t){let n=new Uint8Array(e.length);n[0]=n[e.length-1]=1;let r=[[0,e.length-1]];for(;r.length;){let[i,a]=r.pop(),o=e[i],s=e[a],c=s.x-o.x,l=s.z-o.z,u=c*c+l*l||1,d=0,f=-1;for(let t=i+1;t<a;t++){let n=Math.max(0,Math.min(1,((e[t].x-o.x)*c+(e[t].z-o.z)*l)/u)),r=Math.hypot(e[t].x-o.x-n*c,e[t].z-o.z-n*l);r>d&&(d=r,f=t)}d>t&&(n[f]=1,r.push([i,f],[f,a]))}let i=[];for(let t=0;t<e.length;t++)n[t]&&i.push(e[t]);return i}var ee=class n{static async load(e,t){let r=null;try{r=await fetch(s.terrain.roadsUrl).then(e=>e.json())}catch{return new n(e,t,{roads:[]})}return new n(e,t,r)}constructor(e,t,n){this.hm=e,this.cell=25,this.grid=new Map,this.lines=[];for(let t of n.roads){let n=w(t.p.map(([t,n])=>e.lonLatToWorld(t,n)));this.lines.push({c:t.c,cls:S[t.c],name:t.n,pts:n})}this.route=g.map(([t,n])=>e.lonLatToWorld(t,n)),this._piers=_.filter(e=>e.marker===`pier`).map(t=>e.lonLatToWorld(t.lon,t.lat)),this._index(),this._mergeArcs()&&(this.grid=new Map,this._index()),this.mesh=this._build(),t.add(this.mesh)}_index(){let e=this.cell;for(let t of this.lines){let n=v[t.c]/2;for(let r=0;r<t.pts.length-1;r++){let i=t.pts[r],a=t.pts[r+1],o={ax:i.x,az:i.z,bx:a.x,bz:a.z,hw:n,c:t.c,line:t},s=Math.floor((Math.min(i.x,a.x)-n)/e),c=Math.floor((Math.max(i.x,a.x)+n)/e),l=Math.floor((Math.min(i.z,a.z)-n)/e),u=Math.floor((Math.max(i.z,a.z)+n)/e);for(let e=s;e<=c;e++)for(let t=l;t<=u;t++){let n=e*1e5+t;this.grid.has(n)||this.grid.set(n,[]),this.grid.get(n).push(o)}}}}roadAt(e,t,n=0){let r=this.grid.get(Math.floor(e/this.cell)*1e5+Math.floor(t/this.cell));if(!r)return null;let i=null,a=1/0;for(let o of r){let r=o.bx-o.ax,s=o.bz-o.az,c=r*r+s*s||1,l=Math.max(0,Math.min(1,((e-o.ax)*r+(t-o.az)*s)/c)),u=Math.hypot(e-o.ax-l*r,t-o.az-l*s)-o.hw;u<n&&u<a&&(a=u,i=o.c)}return i}nearestEdge(e,t,n=0){let r=this.grid.get(Math.floor(e/this.cell)*1e5+Math.floor(t/this.cell));if(!r)return null;let i=null;for(let a of r){let r=a.bx-a.ax,o=a.bz-a.az,s=r*r+o*o||1,c=Math.max(0,Math.min(1,((e-a.ax)*r+(t-a.az)*o)/s)),l=e-a.ax-c*r,u=t-a.az-c*o,d=Math.hypot(l,u),f=d-a.hw;f<n&&(!i||f<i.d)&&(i={d:f,nx:d>.001?l/d:-o/Math.sqrt(s),nz:d>.001?u/d:r/Math.sqrt(s)})}return i}surfaceAt(e,t){let n=this.roadAt(e,t);return n?C[n]:0}_mergeArcs(){let e=80*Math.PI/180,t=0;for(let n of this.lines)if(!(n.c===`asphalt`||n.pts.length<2)){n.joinFade=[0,0];for(let r of[0,1]){let i=r?n.pts:[...n.pts].reverse(),a=i[i.length-1],o=this._hostSeg(n,a.x,a.z);if(!o)continue;let s=N(i,i.length-1,-1,3),c=k(a.x-s.p.x,a.z-s.p.z);if(!c)continue;let l=o.line.pts,u=A(i);if(!o.dir)continue;let d=j(c,o.dir),f=Math.min(d,Math.PI-d),p=Math.min(u*.4,3+9*Math.sin(f)+v[o.line.c]),m=null;for(let t of[1,-1]){let n=P(l,o.i,o.t,t,p);if(!n.ok)continue;let r=j(c,{x:n.dir.x*t,z:n.dir.z*t});r<e&&(!m||r<m.a)&&(m={a:r,B:n.p,tB:{x:n.dir.x*t,z:n.dir.z*t}})}if(!m||m.a<.12||p<2)continue;let h=N(i,i.length-1,-1,p);if(h.rest>.01)continue;let g=Math.hypot(m.B.x-h.p.x,m.B.z-h.p.z),_=k(i[h.i+1].x-h.p.x,i[h.i+1].z-h.p.z)??c,y={x:h.p.x+_.x*g*.42,z:h.p.z+_.z*g*.42},b={x:m.B.x-m.tB.x*g*.42,z:m.B.z-m.tB.z*g*.42},x=Math.max(4,Math.ceil(g/.6)),S=[];for(let e=1;e<=x;e++)S.push(M(h.p,y,b,m.B,e/x));let C=[...i.slice(0,h.i+1),h.p,...S];n.pts=r?C:C.reverse(),n.joinFade[r]=p*.7,t++}}return t}_hostSeg(e,t,n,r=2.5){let i=this.grid.get(Math.floor(t/this.cell)*1e5+Math.floor(n/this.cell)),a=null,o=1/0;for(let s of i??[]){if(s.line===e)continue;let i=s.bx-s.ax,c=s.bz-s.az,l=i*i+c*c||1,u=Math.max(0,Math.min(1,((t-s.ax)*i+(n-s.az)*c)/l)),d=Math.hypot(t-s.ax-u*i,n-s.az-u*c);if(d<s.hw+r&&d<o){let e=s.line.pts,t=0;for(;t<e.length-1&&(e[t].x!==s.ax||e[t].z!==s.az||e[t+1].x!==s.bx||e[t+1].z!==s.bz);t++);if(t>=e.length-1)continue;o=d,a={line:s.line,i:t,t:u,dir:k(i,c)}}}return a}_hostHW(e,t,n,r=2.5){let i=this.grid.get(Math.floor(t/this.cell)*1e5+Math.floor(n/this.cell)),a=0;for(let o of i??[]){if(o.line===e)continue;let i=o.bx-o.ax,s=o.bz-o.az,c=i*i+s*s||1,l=Math.max(0,Math.min(1,((t-o.ax)*i+(n-o.az)*s)/c));Math.hypot(t-o.ax-l*i,n-o.az-l*s)<o.hw+r&&(a=Math.max(a,o.hw))}return a}_onOtherRoad(e,t,n,r=2.5){let i=this.grid.get(Math.floor(t/this.cell)*1e5+Math.floor(n/this.cell));if(!i)return!1;for(let a of i){if(a.line===e)continue;let i=a.bx-a.ax,o=a.bz-a.az,s=i*i+o*o||1,c=Math.max(0,Math.min(1,((t-a.ax)*i+(n-a.az)*o)/s));if(Math.hypot(t-a.ax-c*i,n-a.az-c*o)<a.hw+r)return!0}return!1}_build(){let n=this.hm,a=1200,s={track:.03,street:.045,main:.06,asphalt:.09},c=[`track`,`street`,`main`,`asphalt`],l={track:-3,street:-5,main:-7,asphalt:-9},u=new o;u.name=`roads`;let d=(e,t)=>{let n=1/0;for(let r of this._piers)n=Math.min(n,Math.hypot(r.x-e,r.z-t));return n<40?.16+.84*Math.min(1,Math.max(0,(n-24)/16)):1},p=e=>(e+n.width/2)/n.cellX,m=e=>(e+n.depth/2)/n.cellZ,h=[e=>p(e.x),e=>m(e.z),e=>p(e.x)+m(e.z)];this.stats={tris:0,meshes:0};for(let o of c){let c=s[o],p=new Map,m=(e,t=0)=>{if(e.length<3)return;let r=0,i=0;for(let t of e)r+=t.x,i+=t.z;if(r/=e.length,i/=e.length,n.heightAt(r,i)<.05)return;let o=Math.floor(r/a)*1e3+Math.floor(i/a),s=p.get(o);s||p.set(o,s={pos:[],attr:[]});let l=e.map(e=>[e.x,n.heightAt(e.x,e.z)+(c+t)*d(e.x,e.z),e.z]);for(let t=1;t<e.length-1;t++){let n=t,r=t+1,i=(l[n][2]-l[0][2])*(l[r][0]-l[0][0])-(l[n][0]-l[0][0])*(l[r][2]-l[0][2]);if(!(Math.abs(i)<1e-7)){i<0&&([n,r]=[r,n]);for(let t of[0,n,r])s.pos.push(l[t][0],l[t][1],l[t][2]),s.attr.push(e[t].s,e[t].a,e[t].u,e[t].w)}}},g=(e,t)=>{let n=[e];for(let e of h){let t=[];for(let r of n){let n=r.map(e),i=Math.min(...n),a=Math.max(...n);for(let n=Math.floor(i)+1;n<a-1e-6;n++){if(n<=i+1e-6)continue;let[a,o]=L(r,e,n);if(a.length>=3&&t.push(a),r=o,r.length<3)break}r.length>=3&&t.push(r)}n=t}for(let e of n)m(e,t)};for(let e of this.lines.filter(e=>e.c===o)){if(e.pts.length<2)continue;let t=I(e.pts,18,1),r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+Math.hypot(t[e].x-t[e-1].x,t[e].z-t[e-1].z));let i=r[r.length-1],a=t[0],s=t[t.length-1],c=e=>this._piers.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<30),l=this._hostHW(e,a.x,a.z),u=this._hostHW(e,s.x,s.z),d=l>0,f=u>0,p=!d&&!c(a),m=!f&&!c(s),h=Math.min(14,i*.45),_=o===`asphalt`?b:1,y=v[o]/2,x=o===`asphalt`&&(d||f)?.008:0,S=[],C=[];for(let n=0;n<t.length;n++){let a=t[n],o=t[Math.max(0,n-1)],s=t[Math.min(t.length-1,n+1)],c=k(a.x-o.x,a.z-o.z)??k(s.x-a.x,s.z-a.z),g=k(s.x-a.x,s.z-a.z)??c,v=c.x+g.x,b=c.z+g.z,x=Math.hypot(v,b)||1;v/=x,b/=x;let w=Math.min(1.6,1/Math.max(.2,v*g.x+b*g.z)),T=1;p&&r[n]<h&&(T=Math.min(T,r[n]/h)),m&&i-r[n]<h&&(T=Math.min(T,(i-r[n])/h)),T=T*T*(3-2*T);let E=y*_*(.55+.45*T)*w,D=1;d&&(D=Math.min(D,F(r[n]/Math.max(l*.9+.5,e.joinFade?.[0]??0)))),f&&(D=Math.min(D,F((i-r[n])/Math.max(u*.9+.5,e.joinFade?.[1]??0))));let O=1+D;S.push({x:a.x-b*E,z:a.z+v*E,s:_,a:T,u:r[n],w:O}),C.push({x:a.x+b*E,z:a.z-v*E,s:-_,a:T,u:r[n],w:O})}for(let e=0;e<t.length-1;e++)g([S[e],C[e],S[e+1]],x),g([C[e],C[e+1],S[e+1]],x);for(let[t,r,i]of[[a,d,e.joinFade?.[0]],[s,f,e.joinFade?.[1]]]){if(!r||i||n.heightAt(t.x,t.z)<.05)continue;let e=y*W,a={x:t.x,z:t.z,s:1,a:1,u:0,w:0};for(let n=0;n<16;n++){let r=n/16*Math.PI*2,i=(n+1)/16*Math.PI*2;g([a,{x:t.x+Math.cos(r)*e,z:t.z+Math.sin(r)*e,s:1,a:1,u:0,w:1},{x:t.x+Math.cos(i)*e,z:t.z+Math.sin(i)*e,s:1,a:1,u:0,w:1}],.01+x)}}}let _=U(o,l[o]);for(let n of p.values()){if(!n.pos.length)continue;let a=new i;a.setAttribute(`position`,new t(n.pos,3)),a.setAttribute(`aRoad`,new t(n.attr,4));let s=new Float32Array(n.pos.length);for(let e=1;e<s.length;e+=3)s[e]=1;a.setAttribute(`normal`,new e(s,3)),a.computeBoundingSphere();let c=new r(f(a),_);c.receiveShadow=!0,c.name=`roads-`+o,u.add(c),o!==`asphalt`&&K.push({mesh:c,cls:o,oldMat:_,ruts:null}),this.stats.tris+=n.pos.length/9,this.stats.meshes++}}return u}drawOnMap(e,t,n=1){let r={track:[`rgba(120,95,60,0.45)`,.7],street:[`rgba(110,85,55,0.7)`,.9],main:[`rgba(120,85,40,0.9)`,1.4],asphalt:[`#3f4245`,2.4]};for(let i of[`track`,`street`,`main`,`asphalt`]){e.strokeStyle=r[i][0],e.lineWidth=r[i][1]*n,e.lineCap=e.lineJoin=`round`,e.beginPath();for(let n of this.lines)n.c===i&&n.pts.forEach((n,r)=>{let[i,a]=t(n.x,n.z);r?e.lineTo(i,a):e.moveTo(i,a)});e.stroke()}}},k=(e,t)=>{let n=Math.hypot(e,t);return n>1e-6?{x:e/n,z:t/n}:null},A=e=>{let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n].x-e[n-1].x,e[n].z-e[n-1].z);return t},j=(e,t)=>Math.acos(Math.max(-1,Math.min(1,e.x*t.x+e.z*t.z))),M=(e,t,n,r,i)=>{let a=1-i,o=a*a*a,s=3*a*a*i,c=3*a*i*i,l=i*i*i;return{x:e.x*o+t.x*s+n.x*c+r.x*l,z:e.z*o+t.z*s+n.z*c+r.z*l}};function N(e,t,n,r){let i=e[t];for(;r>0;){let a=t+n;if(a<0||a>=e.length)return{p:i,i:Math.min(t,a<0?0:e.length-2),rest:r};let o=e[a],s=Math.hypot(o.x-i.x,o.z-i.z);if(s>=r){let e=r/s;return{p:{x:i.x+(o.x-i.x)*e,z:i.z+(o.z-i.z)*e},i:Math.min(t,a),rest:0}}r-=s,i=o,t=a}return{p:i,i:n<0?Math.max(0,t-1):t,rest:0}}function P(e,t,n,r,i){let a=e[t],o=e[t+1],s={x:a.x+(o.x-a.x)*n,z:a.z+(o.z-a.z)*n},c=r>0?t+1:t,l=t;for(;;){if(c<0||c>=e.length)return{ok:!1};let t=e[c],n=Math.hypot(t.x-s.x,t.z-s.z);if(n>=i){let r=n>1e-9?i/n:0,a=k(e[l+1].x-e[l].x,e[l+1].z-e[l].z)??{x:1,z:0};return{ok:!0,p:{x:s.x+(t.x-s.x)*r,z:s.z+(t.z-s.z)*r},dir:a}}if(i-=n,s=t,l=r>0?c:c-1,c+=r,l<0||l>=e.length-1)return{ok:!1}}}var F=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function I(e,t,n){let r=[e[0]],i=0,a=0;for(let t=1;t<e.length;t++)a+=Math.hypot(e[t].x-e[t-1].x,e[t].z-e[t-1].z);for(let o=1;o<e.length;o++){let s=e[o-1],c=e[o],l=Math.hypot(c.x-s.x,c.z-s.z),u=i<t||a-(i+l)<t?Math.max(1,Math.ceil(l/n)):1;for(let e=1;e<u;e++)r.push(T(s,c,e/u));r.push(c),i+=l}return r}function L(e,t,n){let r=[],i=[];for(let a=0;a<e.length;a++){let o=e[a],s=e[(a+1)%e.length],c=t(o)-n,l=t(s)-n;if(c<=0&&r.push(o),c>=0&&i.push(o),c<0&&l>0||c>0&&l<0){let e=c/(c-l),t={x:o.x+(s.x-o.x)*e,z:o.z+(s.z-o.z)*e,s:o.s+(s.s-o.s)*e,a:o.a+(s.a-o.a)*e,u:o.u+(s.u-o.u)*e,w:o.w+(s.w-o.w)*e};r.push(t),i.push(t)}}return[r,i]}var R=[];function z(e){for(let t of R)t.defines?.SOFT_ROAD!==void 0!==e&&(t.defines??={},e?t.defines.SOFT_ROAD=``:delete t.defines.SOFT_ROAD,t.needsUpdate=!0)}function B(e){e.uniforms.uAsphalt=l.uAsphalt,e.vertexShader=e.vertexShader.replace(`varying float vPatch;`,`varying float vPatch;
varying float vAlong;`).replace(`vPatch = aRoad.w;`,`vPatch = aRoad.w;
vAlong = aRoad.z;`),e.fragmentShader=e.fragmentShader.replace(/void\s+main\s*\(\s*\)/,`
      uniform float uAsphalt;
      varying float vAlong;
      float aCrack = 0.0;
      float aPx = 0.01;
      float aHs(vec2 p) { vec3 q = fract(vec3(mod(p, 1021.0).xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float aNs(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(aHs(i), aHs(i + vec2(1.0, 0.0)), f.x), mix(aHs(i + vec2(0.0, 1.0)), aHs(i + vec2(1.0, 1.0)), f.x), f.y); }
      float crLine(float d, float w, float px) { float W = max(w, px); return (1.0 - smoothstep(W * 0.45, W, d)) * min(1.0, w / px); }
      float crNet(vec2 p) {
        vec2 i = floor(p), f = p - i;
        float a = 9.0, b = 9.0;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
          vec2 o = vec2(float(x), float(y)), c = o + 0.1 + 0.8 * vec2(aHs(i + o + 0.7), aHs(i.yx + o.yx + 5.3)) - f;
          float d = dot(c, c);
          if (d < a) { b = a; a = d; } else if (d < b) b = d;
        }
        return (sqrt(b) - sqrt(a)) * 0.5;
      }
      vec3 asphaltLook(vec3 c, vec3 P, float side) {
        vec2 p = P.xz;
        float D = length(P - cameraPosition), px = aPx;
        c *= vec3(1.3, 1.2, 1.08) * (0.84 + 0.32 * (aNs(p * 0.23) * 0.6 + aNs(p * 0.9 + 4.0) * 0.4));
        c *= 1.0 + 0.1 * (1.0 - smoothstep(0.05, 0.24, abs(abs(side) - 0.45)));
        c = mix(c, vec3(dot(c, vec3(0.333))) * vec3(1.45, 1.3, 1.02), smoothstep(0.8, 1.0, abs(side) + (aNs(p * 1.9) - 0.5) * 0.25) * 0.5);
        if (D > 90.0) return c;
        float g1 = 1.0 - smoothstep(0.006, 0.02, px), g2 = 1.0 - smoothstep(0.015, 0.06, px);
        if (g1 > 0.0) {
        vec2 sc = floor(p * 52.0), sf = p * 52.0 - sc - 0.5;
        float s = aHs(sc + 0.5), sr = 1.0 - smoothstep(0.25, 0.48, length(sf - (vec2(aHs(sc + 7.0), aHs(sc.yx + 3.0)) - 0.5) * 0.3));
        c *= 1.0 + (aNs(p * 52.0) - 0.5) * 0.55 * g1 + (aNs(p * 19.0) - 0.5) * 0.34 * g2;
        c *= 1.0 + (step(0.86, s) * 0.34 - step(s, 0.14) * 0.26) * sr * g1;
        } else if (g2 > 0.0) c *= 1.0 + (aNs(p * 19.0) - 0.5) * 0.34 * g2;
        float far = 1.0 - smoothstep(50.0, 90.0, D), k = 0.0;
        float cell = floor(vAlong / 10.0), q = aHs(vec2(cell, 3.7));
        float at = (cell + 0.3 + 0.4 * q) * 10.0;
        if (abs(vAlong - at) < 0.8 + px && aHs(vec2(cell, 9.1)) < 0.75) at += (aNs(vec2(side * 2.2, cell * 5.0)) - 0.5) * 1.3 + (aNs(p * 5.0) - 0.5) * 0.16, k = crLine(abs(vAlong - at), 0.014 + 0.016 * aNs(p * 1.7), px);
        float zone = aNs(p * 0.11 + 31.0);
        float plate = smoothstep(0.44, 0.56, aNs(p * 0.33 + 11.0));
        if (plate > 0.0) {
        vec2 wp2 = p * 0.4 + (vec2(aNs(p * 1.3), aNs(p * 1.3 + 17.0)) - 0.5) * 0.3 + (vec2(aNs(p * 6.0), aNs(p * 6.0 + 29.0)) - 0.5) * 0.06;
        k = max(k, crLine(crNet(wp2) / 0.4, 0.016, px) * plate);
        }
        if (zone > 0.6) k = max(k, crLine(crNet(p * 2.6 + (aNs(p * 4.0) - 0.5) * 0.5) / 2.6, 0.009, px) * smoothstep(0.6, 0.72, zone) * 0.8);
        aCrack = k * far;
        return c * (1.0 - 0.72 * aCrack);
      }
      void main()`).replace(`diffuseColor.a *= vRoad.y;`,`
        aPx = max(length(fwidth(vWorldPosCS.xz)) * 0.6, 1e-4);
        if (uAspEdge > 0.5) {
          vec3 aBase = diffuseColor.rgb / max(rc, vec3(1e-3));
          float aOut = roadEdge(vWorldPosCS);
          if (vPatch < 1.0) diffuseColor.rgb = aBase * mix(uMid, uRut, 0.8);
          if (aVerge < 1.0) {
            if (uAsphalt > 0.5) diffuseColor.rgb = asphaltLook(diffuseColor.rgb, vWorldPosCS, vPatch < 1.0 ? 0.3 : clamp(vRoad.x, -1.0, 1.0));
            diffuseColor.rgb = edgeWear(diffuseColor.rgb, vWorldPosCS.xz);
          }
          if (aVerge > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, aBase * vergeSoil(vWorldPosCS.xz), aVerge);
          diffuseColor.a *= aOut;
          if (diffuseColor.a < 0.1) discard;
        } else {
          float aS = abs(vRoad.x);
          diffuseColor.a *= clamp((1.0 - aS) / max(fwidth(aS), 1e-5) + 0.5, 0.0, 1.0);
          if (diffuseColor.a < 0.1) discard;
          if (uAsphalt > 0.5) diffuseColor.rgb = asphaltLook(diffuseColor.rgb, vWorldPosCS, clamp(vRoad.x, -1.0, 1.0));
        }
        diffuseColor.a *= vRoad.y;`)}function V(e){e.uniforms.uAspEdge=l.uAspEdge,e.uniforms.uSoil={value:new n(q.main.soil)},e.uniforms.uSoil2={value:new n(q.main.soil2)},e.fragmentShader=e.fragmentShader.replace(/void\s+main\s*\(\s*\)/,`
      uniform float uAspEdge;
      uniform vec3 uSoil, uSoil2;
      ${Z}
      #define A_HW ${(v.asphalt/2).toFixed(2)}
      #define A_VERGE ${y.toFixed(2)}
      float aVerge = 0.0;
      float aIn = 9.0;
      float aPit = 0.0;
      float roadEdge(vec3 P) {
        vec2 p = P.xz;
        bool cap = vPatch < 1.0;
        float m = (cap ? vPatch * ${W.toFixed(3)} : abs(vRoad.x)) * A_HW;
        if (m < A_HW - 2.0) return 1.0;
        float bite = smoothstep(0.6, 0.8, aNs(p * 0.62 + 50.0)) * 0.3 + smoothstep(0.6, 0.78, aNs(p * 1.9 + 23.0)) * 0.16;
        float e = A_HW - 0.02 - 0.18 * aNs(p * 0.3 + 9.0) - bite - 0.09 * aNs(p * 5.0) - 0.05 * aNs(p * 17.0);
        aIn = e - m;
        float hole = 0.7 + 0.2 * smoothstep(0.1, 0.9, aIn) - aNs(p * 1.7 + 80.0) * 0.62;
        if (hole < 0.6 && aIn > -0.1) hole -= aNs(p * 5.3 + 3.0) * 0.25 + aNs(p * 15.0) * 0.13;
        aPit = smoothstep(-0.1, 0.12, aIn);
        if (!cap) aIn = min(aIn, hole * (hole > 0.0 ? 5.0 : 0.9));
        aVerge = 1.0 - smoothstep(-0.5, 0.5, aIn / max(aPx, 0.012));
        if (cap) { aIn = 9.0; return 1.0 - aVerge; }
        float w = A_VERGE * smoothstep(0.75, 1.0, vPatch - 1.0);
        if (aVerge <= 0.0) return 1.0;
        float rag = rtN(p * 0.33) * 0.55 + rtN(p * 1.6) * 0.45 - 0.5;
        float x = (m - A_HW) / max(w, 1e-3) - rag * 0.75;
        float g = (aNs(p * 9.0) - 0.5) * 0.5 + (aNs(p * 26.0) - 0.5) * 0.4 * (1.0 - smoothstep(0.01, 0.05, aPx));
        return w < 0.02 ? 1.0 - aVerge : max(1.0 - aVerge, 1.0 - smoothstep(0.4, 0.85, x + g * 0.7));
      }
      vec3 vergeSoil(vec2 p) {
        float n2 = rtN(p * 1.6), n3 = rtN(p * 6.5), far = clamp(aPx * 14.0, 0.0, 1.0);
        vec3 soil = mix(uSoil, uSoil2, smoothstep(0.25, 0.85, n2 * 0.7 + n3 * 0.3));
        vec2 pc = floor(p * 12.0);
        float peb = step(0.94, rtH(pc)) * (1.0 - smoothstep(0.35, 0.9, length(fract(p * 12.0) - 0.5) * 2.0)) * (1.0 - far);
        soil = mix(soil, rtH(pc + 7.0) > 0.5 ? soil * 1.12 : soil * 0.78, peb * 0.8);
        vec2 q = p * 21.0 + (vec2(aNs(p * 31.0), aNs(p * 31.0 + 17.0)) - 0.5) * 0.9, qc = floor(q);
        float near = 1.0 - smoothstep(0.0, 0.4, -aIn);
        float cr = 0.12 + 0.3 * aHs(qc + 13.0);
        float chip = step(1.0 - 0.32 * near, aHs(qc + 2.0)) * (1.0 - smoothstep(cr * 0.7, cr, length(fract(q) - 0.5 - (vec2(aHs(qc + 5.0), aHs(qc.yx + 9.0)) - 0.5) * 0.3)));
        soil = mix(soil, vec3(0.2, 0.19, 0.17), chip * 0.6 * (1.0 - smoothstep(0.012, 0.05, aPx)));
        float sh = 1.0 - smoothstep(0.0, 0.07, -aIn);
        soil *= 1.0 - aPit * (0.42 + 0.3 * (n3 - 0.5));
        return soil * (1.0 - 0.45 * sh * min(1.0, 0.05 / aPx));
      }
      vec3 edgeWear(vec3 c, vec2 p) {
        if (aIn > 1.0) return c;
        float dust = (1.0 - smoothstep(0.0, 0.55, aIn + (aNs(p * 2.7) - 0.5) * 0.5)) * (0.35 + 0.5 * aNs(p * 11.0));
        c = mix(c, uSoil2 * 0.62, dust * 0.5);
        c *= 1.0 + 0.3 * (1.0 - smoothstep(0.0, 0.035, aIn)) * min(1.0, 0.03 / aPx);
        if (aPx > 0.12) return c;
        float k = 0.0, z = aNs(p * 0.21 + 71.0);
        float lx = aIn - 0.34 - 0.3 * aNs(p * 0.7 + 13.0) - 0.08 * aNs(p * 5.0 + 2.0);
        k = crLine(abs(lx), 0.015, aPx) * smoothstep(0.42, 0.52, aNs(p * 0.27 + 5.0));
        float zone = smoothstep(0.4, 0.6, z) * (1.0 - smoothstep(0.2, 0.75, aIn + (aNs(p * 1.7) - 0.5) * 0.5));
        if (zone > 0.0) k = max(k, crLine(crNet(p * 3.4 + (aNs(p * 5.0) - 0.5) * 0.5) / 3.4, 0.014, aPx) * zone);
        aCrack = max(aCrack, k);
        return c * (1.0 - 0.7 * k);
      }
      void main()`)}function H(e){Object.assign(e.uniforms,d,{uPuddle:l.uPuddle,uRainNow:l.uRainNow,uWetTop:l.uWetTop}),e.fragmentShader=e.fragmentShader.replace(/void\s+main\s*\(\s*\)/,`
      ${u}
      uniform float uPuddle, uRainNow;
      uniform vec3 uWetTop;
      vec2 dropRings(vec2 p) {
        p /= 0.35;
        vec2 i = floor(p), g = vec2(0.0);
        float s = aHs(i + 0.5), T = uTime * (1.1 + 0.6 * s) + s * 9.0, k = floor(T), f = T - k;
        vec2 c = vec2(aHs(i + k * 1.7), aHs(i.yx - k * 2.3)) * 0.5 + 0.25, d = fract(p) - c;
        float r = length(d), w = r - f * 0.45;
        return d / max(r, 1e-3) * sin(w * 60.0) * exp(-w * w * 350.0) * (1.0 - f) * (1.0 - f);
      }
      void main()`).replace(`#include <opaque_fragment>`,`
      if (uAspEdge > 0.5) outgoingLight *= 1.0 + aVerge * ((1.0 - 0.42 * uRainWet) / (1.0 - 0.5 * uRainWet) - 1.0);
      if (uRainWet > 0.01 && aVerge < 0.99) {
        vec3 aP = vWorldPosCS, aV = cameraPosition - aP;
        float aD = length(aV);
        aV /= aD;
        vec3 aN = cross(normalize(dFdx(aP) + 1e-6), normalize(dFdy(aP) + 1e-6));
        aN = dot(aN, aN) > 1e-8 ? normalize(aN) : vec3(0.0, 1.0, 0.0);
        if (aN.y < 0.0) aN = -aN;
        float nearK = 1.0 - smoothstep(12.0, 45.0, aD);
        vec2 grain = nearK > 0.0 ? (vec2(aNs(aP.xz * 42.0), aNs(aP.zx * 42.0 + 3.0)) - 0.5) * 1.4 : vec2(0.0);
        float pn = aNs(aP.xz * 0.42 + 7.0) * 0.62 + aNs(aP.xz * 1.3) * 0.38 + 0.07 * (1.0 - smoothstep(0.0, 0.2, abs(abs(vRoad.x) - 0.45)));
        pn += (aNs(aP.xz * 7.0) - 0.5) * 0.07 + grain.x * 0.05 * nearK;
        float pud = smoothstep(0.62, 0.71, pn) * uPuddle * (1.0 - smoothstep(0.8, 0.95, abs(vRoad.x)));
        vec2 wob = vec2(aNs(aP.xz * 2.3), aNs(aP.xz * 2.3 + 19.0)) - 0.5;
        if (uAspEdge > 0.5) pud = smoothstep(0.66, 0.78, pn) * uPuddle * smoothstep(0.1, 0.6, aIn);
        vec2 bump = (grain * 0.34 * nearK + wob * 0.1) * (1.0 - 0.8 * pud);
        vec2 ring = aD < 25.0 && uRainNow > 0.0 ? dropRings(aP.xz) * uRainNow * (1.0 - aD / 25.0) : vec2(0.0);
        bump += ring * mix(0.03, 0.14, pud);
        ssrRough = uAspEdge > 0.5 ? 1.7 - 0.9 * pud : 1.0 - 0.6 * pud;
        vec3 aR = reflect(-aV, normalize(aN + vec3(bump.x, 0.0, bump.y)));
        aR.y = abs(aR.y) + 0.01;
        float fr = 0.07 + 0.93 * pow(1.0 - clamp(dot(aV, aN), 0.0, 1.0), 2.4);
        float matK = fr * mix(0.17 * (1.0 + 0.5 * grain.y * nearK) * (1.0 - 0.85 * aCrack), 0.34, pud) + 0.04 * pud;
        vec3 refl = mix(uWetLow * 1.05, uWetTop, smoothstep(0.03, 0.45, aR.y));
        if (uSsrOn > 0.5 && aD < 220.0 && (uAspEdge < 0.5 || matK > 0.03)) {
          vec4 sk, hit = ssrTrace(aP + aN * 0.12, normalize(aR), sk);
          refl = mix(mix(refl, sk.rgb, sk.a), hit.rgb, hit.a * mix(0.7, 0.9, pud));
        }
        refl *= 1.0 + 0.7 * pud * dot(ring, vec2(0.6, 0.8));
        if (!(dot(refl, refl) < 1e6)) refl = uWetLow;
        float film = mix(0.46 * (0.7 + 1.2 * (grain.y + 0.5) * nearK + 0.6 * (1.0 - nearK)) * (1.0 - 0.85 * aCrack), 0.62, pud);
        float aK = clamp(fr * film + 0.1 * pud, 0.0, 0.55);
        if (uAspEdge > 0.5) {
          refl = mix(refl, vec3(dot(refl, vec3(0.299, 0.587, 0.114))), 0.6 - 0.1 * pud);
          aK = min(matK, 0.3) * (1.0 - aVerge);
        }
        outgoingLight = mix(outgoingLight * (1.0 - 0.25 * pud), refl, aK * uRainWet);
      }
      #include <opaque_fragment>`)}function U(e,t){let r=x[e],i=new n(r.edge),o=new n(r.mid),s=r.rut?new n(r.rut):i.clone().lerp(o,.5),l=c(new a({color:`#ffffff`,alphaToCoverage:!0,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:t}),.32,e===`asphalt`?.5:.42),u=l.onBeforeCompile;return l.onBeforeCompile=t=>{u(t),t.uniforms.uEdge={value:i},t.uniforms.uRut={value:s},t.uniforms.uMid={value:o},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aRoad;
varying vec2 vRoad;
varying float vPatch;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRoad = aRoad.xy;
vPatch = aRoad.w;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform vec3 uEdge, uRut, uMid;
        varying vec2 vRoad;
        varying float vPatch;
        #ifdef SOFT_ROAD
          float rdH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
          float rdN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
            return mix(mix(rdH(i), rdH(i + vec2(1.0, 0.0)), f.x), mix(rdH(i + vec2(0.0, 1.0)), rdH(i + vec2(1.0, 1.0)), f.x), f.y); }
        #endif`).replace(`#include <color_fragment>`,`#include <color_fragment>
        if (vPatch < 1.0 && vPatch > ${G.toFixed(3)}) discard;
        float ra = clamp(abs(vRoad.x), 0.0, 1.0);
        vec3 rc = ra < 0.45 ? mix(uMid, uRut, ra / 0.45) : mix(uRut, uEdge, (ra - 0.45) / 0.55);
        diffuseColor.rgb *= rc;
        diffuseColor.a *= vRoad.y;
        #ifdef SOFT_ROAD
          float rdE = rdN(vWorldPosCS.xz * 0.45) * 0.65 + rdN(vWorldPosCS.xz * 2.4) * 0.35;
          diffuseColor.a *= 1.0 - smoothstep(0.5 + rdE * 0.3, 1.0, ra);
        #endif`),e===`asphalt`&&(B(t),V(t),H(t))},l.customProgramCacheKey=()=>e===`asphalt`?`road-asphalt`:`road-stripes`,e!==`asphalt`&&R.push(l),l}var W=1.25,G=1.1/W,K=[],q={main:{soil:`#dcc59c`,soil2:`#c9b086`,baseA:1,rut:`#c2a678`,rut2:`#ad9165`,gauge:.8,rutW:.22,wander:.55,pair2:.7,rutA:.9},street:{soil:`#d8c096`,soil2:`#c6ad83`,baseA:1,rut:`#bfa477`,rut2:`#ab9066`,gauge:.8,rutW:.21,wander:.4,pair2:.5,rutA:.9},track:{soil:`#c4b585`,soil2:`#b0a172`,baseA:.5,rut:`#e0cca5`,rut2:`#cfb88e`,gauge:.78,rutW:.21,wander:.18,pair2:0,rutA:.95}},J={track:1,street:2,main:3},Y={},X=320,Z=`
  float rtH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  float rtN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(rtH(i), rtH(i + vec2(1.0, 0.0)), f.x), mix(rtH(i + vec2(0.0, 1.0)), rtH(i + vec2(1.0, 1.0)), f.x), f.y); }
`,te=`
  #define RUT_FAR ${X.toFixed(1)}
  uniform vec3 uSoil, uSoil2, uRutC, uRutC2;
  uniform float uHW, uBaseA, uGauge, uRutW, uWander, uPair2, uRutA;
  varying vec4 vRoad4;
${Z}
  vec2 rutDist(float u, float d) {
    float drift = (rtN(vec2(u * 0.035, 3.1)) - 0.5) * 2.0 * uWander + (rtN(vec2(u * 0.13, 8.7)) - 0.5) * 0.12;
    float c2 = (rtN(vec2(u * 0.028, 15.3)) - 0.5) * 3.2 * uWander;
    return vec2(abs(abs(d - drift) - uGauge), abs(abs(d - c2) - uGauge));
  }
`;function Q(e,t){let r=e+t;if(Y[r])return Y[r];let i=q[e],o={track:-3,street:-5,main:-7}[e]-+(t===`ruts`),s=c(new a({color:`#ffffff`,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:o}),.32,e===`asphalt`?.5:.42),l=s.onBeforeCompile;return s.onBeforeCompile=r=>{l(r);let a={uSoil:i.soil,uSoil2:i.soil2,uRutC:i.rut,uRutC2:i.rut2};for(let e in a)r.uniforms[e]={value:new n(a[e])};let o={uHW:v[e]/2,uBaseA:i.baseA,uGauge:i.gauge,uRutW:i.rutW,uWander:i.wander,uPair2:i.pair2,uRutA:i.rutA};for(let e in o)r.uniforms[e]={value:o[e]};r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aRoad;
varying vec4 vRoad4;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRoad4 = aRoad;`);let s=t===`base`?`
        vec2 wp = vWorldPosCS.xz;
        float n1 = rtN(wp * 0.33), n2 = rtN(wp * 1.6), n3 = rtN(wp * 6.5);
        float rag = n1 * 0.55 + n2 * 0.45 - 0.5;
        if (vRoad4.w < 1.0) discard;
        float ad = abs(vRoad4.x) * uHW;
        float e = 1.0 - smoothstep(uHW * (0.6 + rag * 0.35), uHW * (1.0 + rag * 0.1), ad);
        e *= vRoad4.w - 1.0;
        vec3 soil = mix(uSoil, uSoil2, smoothstep(0.25, 0.85, n2 * 0.7 + n3 * 0.3));
        vec2 pc = floor(wp * 12.0);
        float ph = rtH(pc);
        float far = clamp(fwidth(wp.x) * 12.0, 0.0, 1.0);
        float peb = step(0.94, ph) * (1.0 - smoothstep(0.35, 0.9, length(fract(wp * 12.0) - 0.5) * 2.0)) * (1.0 - far);
        soil = mix(soil, rtH(pc + 7.0) > 0.5 ? soil * 1.12 : soil * 0.78, peb * 0.8);
        diffuseColor.rgb *= soil;
        float wear = 1.0;
        if (uBaseA < 0.99) {
          vec2 rd = rutDist(vRoad4.z, vRoad4.x * uHW);
          float rx = min(rd.x, mix(9.0, rd.y, step(0.01, uPair2)));
          float hr = uRutW * (2.2 + 2.0 * n2);
          wear = mix(0.3, 1.0, 1.0 - smoothstep(uRutW, hr, rx)) * (0.5 + 0.9 * n1);
        }
        float aB = clamp(e * vRoad4.y * uBaseA * wear * (0.85 + 0.15 * n3), 0.0, 1.0);
        float rf = smoothstep(RUT_FAR * 0.7, RUT_FAR, length(vWorldPosCS - cameraPosition)) * 0.3 * uRutA * vRoad4.y * smoothstep(0.45, 1.0, vRoad4.w - 1.0) * step(abs(vRoad4.x), 1.0);
        float aR = rf * (1.0 - aB);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb / max(soil, vec3(1e-3)) * mix(uRutC, uRutC2, 0.5), aR / max(aB + aR, 1e-3));
        diffuseColor.a *= aB + aR;
        `:`
        if (vRoad4.w < 1.0) discard;
        float rutNear = 1.0 - smoothstep(RUT_FAR * 0.7, RUT_FAR, length(vWorldPosCS - cameraPosition));
        if (rutNear <= 0.0) discard;
        vec2 wp = vWorldPosCS.xz;
        float u = vRoad4.z, d = vRoad4.x * uHW;
        float n2 = rtN(wp * 1.6), n3 = rtN(wp * 5.0);
        float along = rtN(vec2(u * 0.45, d * 0.3 + 1.7));
        float w = uRutW * (0.65 + 0.45 * along + 0.25 * n2) * (0.85 + 0.3 * rtN(wp * 4.5));
        vec2 rd = rutDist(u, d);
        float x1 = rd.x;
        float r = 1.0 - smoothstep(w * 0.45, w, x1);
        r = max(r, uPair2 * (1.0 - smoothstep(w * 0.4, w, rd.y)) * (0.55 + 0.45 * rtN(vec2(u * 0.2, 2.2))));
        r *= 0.6 + 0.4 * rtN(vec2(u * 0.18, d * 0.5 + 9.0));
        r *= mix(1.0, smoothstep(0.18, 0.42, rtN(vec2(u * 0.25, d * 0.7 + 4.0))), uBaseA < 0.5 ? 0.85 : 0.35);
        float far = clamp(fwidth(d) / max(w, 1e-3), 0.0, 1.0);
        r = mix(r, 0.3, far * far);
        float tread = rtN(vec2(u * 1.2, d * 22.0));
        vec3 rc = mix(uRutC, uRutC2, clamp(tread * 0.6 + n3 * 0.4 + smoothstep(0.4, 1.0, x1 / w) * 0.4, 0.0, 1.0) * (1.0 - far));
        diffuseColor.rgb *= rc;
        diffuseColor.a *= r * uRutA * vRoad4.y * smoothstep(0.45, 1.0, vRoad4.w - 1.0) * clamp(1.0 - abs(vRoad4.x) * 0.15, 0.0, 1.0) * rutNear;
        `;r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
`+te).replace(`#include <color_fragment>`,`#include <color_fragment>
`+s)},s.customProgramCacheKey=()=>`road-ruts-`+r,Y[r]=s}var $=null;function ne(e){if(!($&&Math.hypot(e.x-$.x,e.z-$.z)<20)){$={x:e.x,z:e.z};for(let t of K){if(!t.ruts||!t.on)continue;let n=t.mesh.geometry.boundingSphere;t.ruts.visible=Math.hypot(n.center.x-e.x,n.center.z-e.z)-n.radius<X}}}function re(e){for(let t of K)e&&!t.ruts&&(t.ruts=new r(t.mesh.geometry,Q(t.cls,`ruts`)),t.ruts.receiveShadow=!0,t.ruts.name=t.mesh.name+`-ruts`,t.ruts.renderOrder=10,t.mesh.parent.add(t.ruts)),t.mesh.material=e?Q(t.cls,`base`):t.oldMat,t.mesh.renderOrder=e?J[t.cls]:0,t.ruts&&(t.ruts.visible=e),t.on=e;$=null}export{_ as a,z as i,ne as n,f as o,re as r,p as s,ee as t};