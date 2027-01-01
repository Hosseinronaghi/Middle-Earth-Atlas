const lineage=(...ids)=>ids.slice(1).map((n,i)=>[[ids[i]],[n]])
const span=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
families.push(
 ['بئور',[[[175],[198,698]],[[198],[697,702]],[[698],[699]],[[699],[700]],[[199],[176,200,709]],[[176,177],[116]],[[200],[178,179]],[[179],[180]],[[178],[181]]]],
 ['هالت',[[[192],[190,191]],...lineage(191,716,715),[[715],[193,189,718]],[[193,713],[194]],[[194,717],[195]],[[718],[719,720]],[[720],[721]]]],
 ['ماراخ',[[[187],[710,728]],[[728],[729]],...lineage(710,711,712,186),[[186,714],[713,188]],[[188,189],[120,184]]]],
 ['سیندار',[[[153],[691]],[[691],[33,692]],[[692],[155]],[[155,154],[157,156,158]],[[33,0],[165]]]],
 ['بانوان نومه‌نور',[[[870],[869]],[[207,869],[208,878,879]],[[878],[880]],[[871,881],[209]],[[208,209],[210]],[[210,872],[211]]]],
 ['وارثان الروس',[[[202],[203,693,694,695]],...lineage(203,204,205),[[205],[206,207]],[[206,863],[231]],[[207,869],[208]]]],
 ['آرنور',lineage(4,359,...span(763,769),770)],
 ['آرتداین',lineage(...span(770,783),376,378)],
 ['سرکردگان شمال',lineage(378,...span(784,795),355,352,21)],
 ['شاهان آغازین گوندور',[...lineage(232,358,...span(796,803)),[[803],[804,806]],...lineage(806,807,808,809,810)]],
 ['بازماندگان آتاناتار',[[[810],[811,812]],...lineage(812,813,814),[[814,815],[816]],[[816],[817,818]],...lineage(817,819,820),[[820],[821,822]],...lineage(822,823,824,825,826,827),[[827],[377,828,829]]]],
 ['کارگزاران گوندور',lineage(854,853,852,851,850,849,848,847)],
 ['دول آمروت',[[[867,868],[865,866]],...lineage(861,860,856),[[856],[855,364,363]],[[363],[859,857,858,351]],[[364,32],[27,28]],[[31,351],[895]]]],
 ['شاهان روهان',[[[887],[322]],[[322],[323]],[[323],[888,324,889]],...lineage(324,325,326,327,328,329),[[329],[330,892]],[[330],[331,332]],[[892],[333]],...lineage(333,334,335,336,337),[[337],[338,893,894]],...lineage(338,339,29)]],
 ['توک و بولجر',[[[301],[288,906]],[[302,303],[304,305,306,26]],[[26,903],[904]],[[24,313],[905]],[[901,902],[311,312]]]],
 ['برندی‌باک',[[[309,906],[310,290]],[[310],[308]],[[308,307],[25]],[[290,289],[10]]]],
 ['دیل',lineage(19,281,897,896)],
 ['جنگل بزرگ',[[[875],[17]],[[17],[11]],[[882],[883]]]]
)
const familyIndex={}
for(const [j,[name,rows]] of families.entries())for(const [parents,children] of rows){
 for(const i of [...parents,...children])(familyIndex[i]??=new Set()).add(j)
}
function kinChart(f,focus,rows){
 const rank={},parentsOf={},levels=[]
 for(const [par,kids] of rows)for(const i of [...par,...kids])rank[i]=0
 for(let iter=0;iter<rows.length+2;iter++)for(let [p,c] of rows){
  const y=Math.max(...p.map(i=>rank[i]),...c.map(i=>rank[i]-1))
  for(let i of p)rank[i]=y
  for(let i of c){rank[i]=y+1;parentsOf[i]=p}
 }
 const order=[...new Set(rows.flat(2))];for(let i of order)(levels[rank[i]]??=[]).push(i)
 let w=Math.max(420,...levels.map(g=>g.length*154)),h=levels.length*94,coord={},edges='',nodes=''
 levels.forEach((g,j)=>g.forEach((i,x)=>coord[i]=[w/2+(x-(g.length-1)/2)*154,36+j*94]))
 for(let [p,c] of rows){
  let row=[...p,...c].map(i=>coord[i][0]),y=coord[p[0]][1]+46
  edges+='<path d="M'+Math.min(...row)+' '+y+'H'+Math.max(...row)+[...p,...c].map(i=>'M'+coord[i][0]+' '+coord[i][1]+'V'+y).join('')+'"/>'
 }
 for(const [i,[x,y]] of Object.entries(coord)){
  let n=data[i][1].split(' / ')[0]
  nodes+='<a href="#tree/'+f+','+i+'"><rect x="'+(x-71)+'" y="'+(y-21)+'" rx="14" width="142" height="42" fill="'+(+i===focus?'var(--accent)':'var(--soft)')+'"/><image href="thumb/face'+i+'.webp" width="32" height="32" x="'+(x+33)+'" y="'+(y-16)+'" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(49%)"/><text text-anchor="middle" x="'+(x-17)+'" y="'+(y+5)+'" font-size="'+Math.min(14,156/n.length)+'" fill="'+(+i===focus?'var(--paper)':'var(--ink)')+'">'+n+'</text></a>'
 }
 return '<div class="flow"><button id="treeIn" class="pill" aria-label="بزرگ کردن تبارنامه">+</button><button id="treeOut" class="pill" aria-label="کوچک کردن تبارنامه">−</button><button class="link" id="fitTree">نمای کامل</button></div><div class="genealogy" role="region"><svg id="kin" width="'+w+'" viewBox="0 0 '+w+' '+h+'"><g stroke="var(--gold)" stroke-width="1.6" fill="none">'+edges+'</g>'+nodes+'</svg></div>'
}
const plainFamily=features.tree[3]
features.tree[3]=sub=>{
 let [j,i]=String(sub||0).split(',').map(Number);if(!families[j])j=0
 plainFamily(sub)
 const picks=main.querySelector('.picks'),panel=document.createElement('details')
 panel.className='families45'
 panel.open=matchMedia('(min-width: 720px)').matches
 const nodes=[...picks.querySelectorAll('a')]
 const needles=families.map(([title,rows])=>clean([title,...[...new Set(rows.flat(2))].flatMap(k=>[data[k][1],data[k][2],aliases[k]||''])].join('|')))
 panel.innerHTML='<summary><span>انتخاب خاندان · '+num(families.length)+' شجره‌نامه</span></summary><input id="findFamily45" type="search" aria-label="جست‌وجوی خاندان یا عضو" placeholder="نام خاندان یا یکی از اعضا را بنویسید"><p class="empty45" role="status" hidden></p>'
 picks.before(panel);panel.append(picks)
 nodes[j].setAttribute('aria-current','page')
 const status=panel.querySelector('.empty45')
 panel.querySelector('input').oninput=e=>{
  const q=clean(e.target.value);let count=0
  nodes.forEach((a,k)=>{a.hidden=!!q&&!needles[k].includes(q);if(!a.hidden)count++})
  status.hidden=!q
  status.textContent=count?num(count)+' شجره‌نامه':'خاندانی با این نام پیدا نشد.'
 }
 nodes[j].onclick=()=>{if(!atlasRoute.hash.includes(','))panel.open=false}

 const first=document.querySelector('.branch')
 first.insertAdjacentHTML('beforebegin',kinChart(j,i,families[j][1]))
 const g=$('kin'),outer=g.parentElement
 let z=1
 function apply(k){z=k?Math.max(.5,Math.min(z+k,2.4)):outer.clientWidth/g.viewBox.baseVal.width;g.setAttribute('width',g.viewBox.baseVal.width*z);const focusLink=Array.from(g.querySelectorAll('a')).find(a=>a.getAttribute('href')==='#tree/'+j+','+(Number.isInteger(i)?i:families[j][1][0][0][0]))
 if(focusLink){const b=focusLink.getBoundingClientRect(),r=outer.getBoundingClientRect();outer.scrollLeft+=b.left+b.width/2-r.left-r.width/2}
 else outer.scrollLeft=(outer.scrollWidth-outer.clientWidth)/2}
 $('treeIn').onclick=()=>apply(.2);$('treeOut').onclick=()=>apply(-.2);$('fitTree').onclick=()=>apply(0)
 outer.tabIndex=0;outer.setAttribute('aria-label','نمودار خاندان '+families[j][0])
 apply(.001)
 const note=document.createElement('p');note.className='muted'
 note.textContent='برای دیدن شاخه‌های دیگر، نمودار را به چپ و راست بکشید.'
 outer.before(note)
 const refresh=()=>note.hidden=outer.scrollWidth<=outer.clientWidth+2
 refresh()
 const observer=new ResizeObserver(refresh);observer.observe(outer);observer.observe(g)
 window.addEventListener('hashchange',()=>observer.disconnect(),{once:true})
}
