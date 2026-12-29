const photoIndex={},catalogInfo={},profileImages={},artist={},verified={}
function reindex(){
 for(const i of Object.keys(photoIndex))delete photoIndex[i]
 for(let k of Object.keys(photos)){
  const old=Number.parseInt(k),subjects=topics[k]||(!isNaN(old)?[old]:[])
  const ids=subjects.map(n=>typeof n==='number'?n:data.findIndex(d=>d[2]===n)).filter(i=>i>=0)
  catalogInfo[k]=ids
  for(let i of ids)(photoIndex[i]??=[]).push(k)
 }
}
function picTitle(k){
 let head=catalogInfo[k]?.map(i=>data[i][1]).join('، ')
 return head|| (k==='hunt'?'شکار گالوم':photos[k][0])
}
function linksFor(k){
 const j=galleryWork(k),ls=(catalogInfo[k]||[]).map(linkId)
 if(j>=0)ls.push('<a class="chip" href="#stories/'+j+'">'+titleOf(j)+'</a>')
 else if(!ls.length)ls.push('<a class="chip" href="#archive/'+encodeURIComponent(photos[k][0])+'">عکس‌های این اثر</a>')
 return '<div class="flow subjects">'+ls.join('')+'</div>'
}
function kind(k){
 return verified[k]|| (k.startsWith('v')?(topics[k]?'تطبیق بصری با اثر':'نمای عمومی اثر'):'پروندهٔ نسخهٔ پیشین')
}
function panelPhotos(i){
 const all=(photoIndex[i]||[]).filter(k=>!isFace(k)&&!isView(k))
 if(!all.length)return ''
 return '<section class="related"><div class="line"><h2>تصاویر مرتبط</h2><small>'+num(all.length)+' تصویر</small></div><div class="strip">'+all.map(k=>'<button onclick="openPic(\''+k+'\','+i+')">'+img(k)+'<small>'+esc(k.startsWith('v')?photos[k][0]:photos[k][3])+'</small></button>').join('')+'</div></section>'
}
function provenance(k){
 const r=collection[k];if(!r)return ''
 return '<div class="credit"><small dir="auto">'+esc(artist[k])+'</small><br><bdi dir="ltr">'+r[7]+' × '+r[8]+' px</bdi> · '+ext(r[1],'تصویر در مبدأ')+'</div>'
}
function seal(i){
 const [type,name,en,work]=data[i]
 return '<div class="entry seal">'+ico(type==='مکان'?'places':type==='شخصیت'?'people':'world',30)+'<small>'+work+'</small><bdi>'+en.slice(0,1)+'</bdi></div>'
}
