'use strict';
function atlas(sub){
 let [m,t,k,focus]=String(sub||'6,-1').split(',').map(Number)
 if(!charts[m])m=0
 if(lastChart!==m)zoom=innerWidth<680&&(trips[t]?.map===m||m===6)?0:1
 lastChart=m
 let chart=charts[m],trip=trips[t]?.map===m?trips[t]:null
 if(!trip)t=-1
 if(!trip?.steps[k])k=0
 let stops=trip?.steps||[],current=trip?stops[k][0]:chart.points.some(p=>p[0]===focus)?focus:chart.points[0][0]
 let points=stops.map(([id])=>chart.points.find(p=>p[0]===id))
 const line=arr=>arr.map(([,x,y],j)=>(j?'L':'M')+x+' '+y).join(' ')
 let path=trip?'<path d="'+line(points)+'" stroke="#ffefc6" stroke-width="9" fill="none"/><path d="'+line(points)+'" stroke="#97462a" stroke-dasharray="9 5" stroke-width="4" fill="none"/><path d="'+line(points.slice(0,k+1))+'" stroke="#923121" stroke-width="6" fill="none"/>':''
 const jump=j=>'#atlas/'+m+','+t+','+j
 const coords=new Map(),visible=trip?points:chart.points
 const boxes=visible.map(([,x,y])=>[x,y,trip?16:11,trip?16:11])
 for(let [id,x,y] of [...visible].sort((a,b)=>(b[0]===current)-(a[0]===current))){
  let name=geoName(id,m),w=name.length*(mapEn?5.9:5)+8
  let opts=[[0,29],[0,-28],[w+13,0],[-w-13,0],[w*.5,29],[-w*.5,29],[w*.5,-28],[-w*.5,-28],[0,-45],[0,45]]
  for(let [dx,dy] of opts){
   let ax=x+dx,ay=y+dy
   if(ax<w+4||ax>996-w||ay<18||ay>582||boxes.some(([bx,by,bw,bh])=>Math.abs(bx-ax)<bw+w+2&&Math.abs(by-ay)<bh+12))continue
   coords.set(id,[ax,ay]);boxes.push([ax,ay,w,12]);break
  }
 }
 const regional=new Set([380,577,48,392,578,125,511])
 let captions=''
 const marker=([i,x,y])=>{
  let on=i===current,j=on?k:stops.findIndex(s=>s[0]===i)
  if(trip&&j<0)return ''
  let label=geoName(i,m),width=label.length*10+20
  let [tx,ty]=coords.get(i)||[x,y+29]
  const url=trip?jump(j):'#atlas/'+m+',-1,0,'+i
  const near=Math.min(100,...visible.filter(p=>p[0]!==i).map(p=>Math.hypot(p[1]-x,p[2]-y)))
  const hit=Math.min(26,near*.47)
  const radius=Math.min(trip?13:8,Math.max(3.2,hit*.8))
  const overview=m===6&&!trip
  const tx2=Math.max(width*.65,Math.min(1000-width*.65,tx)),ty2=ty<25?y+36:ty
  captions+=`<text class="caption ${on?'focusLabel':''} ${overview&&regional.has(i)?'region':''}" x="${tx2}" y="${ty2+5}" visibility="${coords.has(i)||on?'visible':'hidden'}">${label}</text>`
  return `<a href="${url}" aria-label="${label}" class="mark ${on?'selected':''} ${overview&&regional.has(i)?'region':''}"><title>${label}</title><circle cx="${x}" cy="${y}" r="${hit}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${radius}" stroke="#fff3cf" stroke-width="2.5" fill="${on?'#b83e1e':trip?'#7e3d26':'#2b5146'}"/>${trip?'<text x="'+x+'" y="'+(y+radius*.38)+'" style="font-size:'+radius*1.23+'px" fill="white">'+num(j+1)+'</text>':''}</a>`

 }
 const target=chart.points.find(p=>p[0]===current)
 main.innerHTML=`<div class="line heading"><h1>${trip?trip.name:chart.title}</h1><a class="link" href="#time">خط زمانی ←</a></div>
 <div class="flow picks mapTabs">${charts.map((c,i)=>'<a class="chip '+(i===m?'active':'')+'" href="#atlas/'+i+',-1">'+c.title+'</a>').join('')}</div>
 <select id="regionPick" aria-label="انتخاب نقشه">${charts.map((c,i)=>'<option value="'+i+'" '+(i===m?'selected':'')+'>'+c.title+'</option>').join('')}</select>
 <div class="voyage"><section><div class="mapTools"><select id="journey" aria-label="انتخاب مسیر"><option value="-1">همهٔ مکان‌های این نقشه</option>${trips.map((s,i)=>'<option value="'+i+'" '+(t===i?'selected':'')+'>سفر '+s.name+'</option>').join('')}</select><button class="pill" data-action="zoom" data-x="1" aria-label="بزرگ‌نمایی">+</button><button class="pill" data-action="zoom" data-x="-1" aria-label="کوچک‌نمایی">−</button><button class="pill" data-action="zoom" data-x="0">کامل</button></div>
 <div class="viewport" id="viewport"><svg id="terrain" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg" aria-label="${chart.title}">${relief(m)}${path}${chart.points.filter(p=>p!==target).map(marker).join('')}${marker(target)}<g class="labels" pointer-events="none">${captions}</g></svg></div>
 <p class="muted">${chart.note||"شمال بالاست. مرزها و مسیرها شماتیک‌اند."} بزرگ‌نمایی با دو انگشت یا Shift و چرخ ماوس.</p></section>
 <aside class="journeyPanel"><small>${trip?trip.time:chart.title}</small><h2>${trip?trip.name:'قلمروها و شهرها'}</h2>
 <div class="focus"><a href="#item/${current}">${trip?num(k+1)+' · ':''}${geoName(current,m)} <svg class="go45" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 5 L8 12 L15 19"/></svg></a><p>${trip?stops[k][1]:data[current][4]}</p></div>
 ${trip?'<div class="line steps">'+(k?'<a class="pill" href="'+jump(k-1)+'">قبلی</a>':'<span></span>')+num(k+1)+' از '+num(stops.length)+'<a class="pill" href="'+jump((k+1)%stops.length)+'">'+(k===stops.length-1?'از ابتدا':'بعدی')+'</a></div>':''}
 <div class="waypoints">${(trip?stops:chart.points).map(([id],j)=>'<a class="'+((trip?j===k:id===current)?'here':'')+'" href="'+(trip?jump(j):'#atlas/'+m+',-1,0,'+id)+'"><b>'+num(j+1)+'</b>'+geoName(id,m)+'</a>').join('')}</div></aside></div>`
 $('regionPick').onchange=e=>{atlasRoute.hash='atlas/'+e.target.value+',-1'}
 $('journey').onchange=e=>{let id=+e.target.value;atlasRoute.hash='atlas/'+(trips[id]?.map??m)+','+id+',0'}
 let vp=$('viewport'),svg=$('terrain')
 function size(){
  let width=zoom===0?vp.clientWidth:Math.max(vp.clientWidth,(vp.clientWidth>680?vp.clientWidth:Math.min(840,vp.clientWidth*2.05))*zoom)
  svg.style.width=width+'px';svg.classList.toggle('compact',width<600);svg.classList.toggle('overview',width<600&&m===6&&!trip);vp.scrollLeft=target[1]*width/1000-vp.clientWidth/2;vp.scrollTop=target[2]*width/1000-vp.clientHeight/2
 }
 const scale=v=>{zoom=v?Math.max(.45,Math.min(4,(zoom||.45)+v)):0;size()}
 actions.zoom=b=>scale(+b.dataset.x*.45)
 mapControls(m,chart,vp,svg,scale);routesUI(m,t,k,trip,jump,svg,chart);map45(m,t,k,trip,current,chart,svg)
 resizeMap=size;size();let row=main.querySelector('.here');row.parentElement.scrollTop=row.offsetTop-62
 let drag
 vp.onpointerdown=e=>{if(e.pointerType==='mouse')drag=[e.clientX,e.clientY,vp.scrollLeft,vp.scrollTop]}
 vp.onpointermove=e=>{if(drag&&e.buttons){vp.scrollLeft=drag[2]+drag[0]-e.clientX;vp.scrollTop=drag[3]+drag[1]-e.clientY}}
 vp.onpointerup=()=>drag=null
}

window.ready420.atlas=true;
