/* Tablet and phone layouts use the same content and original Figma artwork.
   No external libraries or network requests are needed. */
let responsiveState=null;
const responsiveSource={};
function rSource(page){
 if(!responsiveSource[page]){
  const t=document.createElement("template");t.innerHTML=window.FIGMA_DESKTOP[page];responsiveSource[page]=t.content;
 }
 return responsiveSource[page];
}
function rLayer(page,id){return rSource(page).querySelector('[data-figma-id="'+id+'"]')}
function rArtMarkup(page,ids,x,y,w,h,classes="",label=""){
 const layers=ids.map(id=>{
  const original=rLayer(page,id);if(!original)return "";
  const el=original.cloneNode(true),m=el.style.transform.match(/^matrix\(([^)]+)\)$/);
  if(m){const a=m[1].split(",").map(Number);a[4]-=x;a[5]-=y;el.style.transform="matrix("+a.join(",")+")";}
  return el.outerHTML;
 }).join("");
 return `<div class="r-art ${classes}" data-width="${w}" style="aspect-ratio:${w}/${h}"${label?' role="img" aria-label="'+escapeHTML(label)+'"':''}><div class="r-art-canvas" style="width:${w}px;height:${h}px">${layers}</div></div>`;
}
function rImage(page,id,fallback){
 const el=rLayer(page,id),m=el?.style.backgroundImage.match(/url\(["']?([^"')]+)["']?\)/);
 return m?m[1]:fallback;
}
function rHeader(page,white=false){return header(page,white)}
function responsiveHome(){
 return `${rHeader("home",true)}<main id="main" class="r-home">
 <section class="r-hero">
  <div class="r-hero-content"><div class="r-hero-copy"><h1>Meet George</h1><p>A lovable giraffe with a heart as warm as his crocheted fur. Learn more about him and five of his closest friends.</p><a class="btn white" href="#catalog/george">Shop Now</a></div>
  ${rArtMarkup("home",["34:88","8:15","8:22","8:24","134:5"],1030,320,900,785,"r-hero-art","George the handmade yellow crochet giraffe on a purple display platform")}</div>
 </section>
 <section class="r-feature" id="r-accessorize"><div class="r-feature-photo"><img src="${rImage("home","77:177","assets/images/keychain.webp")}" alt="Handmade Danielle’s Designs keychain"></div><div class="r-feature-copy"><h2>Accessorize<br>Everything</h2>${paragraphs(D.intro)}<a class="btn" href="#keychains">Checkmate, Professors</a></div></section>
 <section class="r-feature r-feature-reverse" id="r-love"><div class="r-feature-photo"><img src="${rImage("home","108:3","assets/images/display.webp")}" alt="Handmade crochet display"></div><div class="r-feature-copy"><h2>Love in<br>Every Stitch</h2>${paragraphs(D.love)}<a class="btn" href="#catalog">Don’t Break My Heart</a></div></section>
 <section class="r-reviews" id="reviews"><div class="r-review-intro"><div class="r-laurel"><img src="assets/images/laurel.webp" alt=""><div><strong>50+</strong><span>Satisfied<br>Customers</span></div></div><div>${paragraphs(D.reviewIntro)}</div></div><div id="review-cards" class="review-cards"></div><div class="review-controls"><button class="round-btn" data-action="review-prev" aria-label="Previous reviews">‹</button><div id="review-dots" class="qty"></div><button class="round-btn" data-action="review-next" aria-label="Next reviews">›</button></div><p class="review-link"><a class="text-button" href="#review">Satisfied Customer? Leave a Review</a></p></section>
 </main>${footer()}`;
}
function rYarnNote(){return '<div class="r-yarn-note"><svg viewBox="0 0 124 75" aria-hidden="true"><path d="M117 67 C88 68 49 63 21 14 M22 14 L26 38 M22 14 L46 22" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Meet Lord Skeinjamin<br>Purlington III, the yarn god.</span></div>'}
function rScrollBadge(){
 const original=rLayer("about","199:10");
 return original?`<button class="r-scroll-cue" type="button" data-action="jump" data-target="about-care" aria-label="Scroll to the next section"><div class="r-art" data-width="178.145" style="aspect-ratio:178.145/178.496"><div class="r-art-canvas" style="width:178.145px;height:178.496px">${original.innerHTML}</div></div></button>`:"";
}
function responsiveAbout(){
 const defs=rSource("about").querySelector(".about-filter-defs")?.outerHTML||"";
 const photo=rArtMarkup("about",["127:306"],95,267,606,509,"r-photo-stack","Two framed photographs of Danielle pinned to the wall");
 const art=rArtMarkup("about",["201:140"],1080,1035,732,591,"r-painting-art","The yarn god in a gold picture frame");
 const phone=rArtMarkup("about",["232:4","234:13","234:25","235:37","235:38","235:39","235:40","236:74","236:75","239:76","240:77","241:84"],163,1864,645,1305,"r-phone","RoboMobile phone with an AI Overlords notification");
 return `${rHeader("about")}<main id="main" class="r-about">${defs}
 <section class="r-about-row"><div class="r-about-visual">${photo}</div><article><h1>A Crochet Hook<br>And A Dream</h1>${paragraphs(D.aboutIntro)}${rScrollBadge()}</article></section>
 <section class="r-about-row r-about-reverse" id="about-care"><article><h2>Love, Care,<br>and Caffeine</h2>${paragraphs(D.aboutCare)}</article><div class="r-painting-wrap"><button type="button" class="r-painting" data-action="r-painting" aria-expanded="false" aria-label="Tilt the painting to reveal its secret">${art}${rYarnNote()}</button></div></section>
 <section class="r-about-row r-about-phone-row"><div class="r-about-visual">${phone}</div><article><h2>“The Future is Now, Old Man”</h2>${paragraphs(D.aboutFuture)}<div class="r-about-actions"><a class="btn" href="#catalog">Shop Now</a><a class="btn" href="#donate">Donate</a><a class="btn" href="#instagram">Instagram</a><a class="btn" href="#etsy">Etsy</a><a class="btn" href="#contact">Contact</a></div></article></section>
 </main>${footer()}`;
}
function rPalette(colors,extra=""){return `<div class="r-palette ${extra}" aria-hidden="true"><div class="r-palette-top" style="background-color:${colors[0]}"></div><div class="r-palette-bl" style="background-color:${colors[1]}"></div><div class="r-palette-br" style="background-color:${colors[2]}"></div></div>`}
function rControls(){
 return '<div class="r-product-controls"><button class="r-grid" data-action="grid" aria-label="Browse all products"><img src="assets/graphics/grid.svg" alt=""></button></div>';
}
function responsiveCatalog(){
 const rows=[{id:"catalog-start",name:"Capitalism at its Finest",description:D.catalogIntro,colors:["#f8f1e4","#30454c","#daead5"]},...products];
 return `${rHeader("catalog")}<main id="main" class="r-catalog"><div class="r-catalog-track"><div class="r-catalog-stage"><div class="r-fixed-palette">${rPalette(rows[0].colors)}</div>${rows.map((p,i)=>`<section class="r-catalog-panel" id="${p.id}" data-index="${i}" data-colors="${p.colors.join(",")}"><div class="r-product-art">${rPalette(p.colors,"r-panel-palette")}<div class="r-product-image">${i?rArtProduct(p):rArtMarkup("catalog",["136:100"],76,256,831,567,"r-catalog-intro-art","Framed illustration")}</div></div><div class="r-product-info"><div class="r-timeline"></div><div class="r-product-copy"><i class="r-timeline-dot" aria-hidden="true"></i><h${i?"2":"1"}>${escapeHTML(p.name)}</h${i?"2":"1"}>${paragraphs(p.description)}<div class="r-buy-row">${i?`<button class="text-button" data-action="info" data-id="${p.id}">Product Info</button><button class="btn" data-action="add" data-id="${p.id}">Add - ${money(p.price)}</button>`:'<button class="btn" data-action="jump" data-target="george">Browse Catalog</button>'}</div></div>${rControls()}</div></section>`).join("")}<div class="r-fixed-timeline" aria-hidden="true"></div><div class="r-catalog-fixed-controls"><button class="r-grid" data-action="grid" aria-label="Browse all products"><img src="assets/graphics/grid.svg" alt=""></button></div></div></div></main>${footer()}`;
}
function rArtProduct(p){return `<img src="${p.image}" alt="${escapeHTML(p.name)}" draggable="false">`}
function responsiveRender(page){
 if(page==="home")return responsiveHome();
 if(page==="catalog")return responsiveCatalog();
 if(page==="about")return responsiveAbout();
 return renderers[page]();
}
function clearResponsive(){
 if(responsiveState){responsiveState.observers.forEach(o=>o.disconnect());clearTimeout(responsiveState.idle);if(responsiveState.raf)cancelAnimationFrame(responsiveState.raf);}
 responsiveState=null;
 document.documentElement.classList.remove("r-catalog-active","r-catalog-pinned","r-home-active");
}
function setupResponsive(page){
 responsiveState={page,observers:[],raf:0,idle:0,catalog:null,reviewSize:null};
 const header=app.querySelector(".site-header");
 if(header){
  const nav=header.querySelector(".unified-nav"), right=header.querySelector(".nav-right");
  if(nav&&right){const pill=document.createElement("div");pill.className="r-nav-pill";header.append(pill);pill.append(nav,right);}
 }
 if(page==="home")document.documentElement.classList.add("r-home-active");
 if(page==="catalog"){
  const track=app.querySelector(".r-catalog-track"),stage=track.querySelector(".r-catalog-stage"),panels=[...stage.querySelectorAll(".r-catalog-panel")];
  const probe=document.createElement("div");probe.className="r-viewport-probe";track.append(probe);
  const markers=panels.map(()=>{const m=document.createElement("div");m.className="r-snap-marker";m.setAttribute("aria-hidden","true");track.append(m);return m});
  responsiveState.catalog={track,stage,panels,markers,probe,palette:[...stage.querySelector(".r-fixed-palette .r-palette").children],controls:stage.querySelector(".r-catalog-fixed-controls"),pinned:false,height:0,active:0};
  document.documentElement.classList.add("r-catalog-active");
 }
 if(page==="about"){
  const canvas=app.querySelector(".r-phone .r-art-canvas");
  if(canvas){
   const node=id=>canvas.querySelector('[data-figma-id="'+id+'"]');
   const els=["236:75","239:76","240:77","241:84"].map(node);
   if(els.every(Boolean)){
    const wrapper=document.createElement("div");wrapper.className="fig-layer about-notification";
    wrapper.style.cssText="width:533px;height:156px;transform:matrix(1,0,0,1,56,436)";
    els[0].before(wrapper);
    els.forEach(el=>{const a=el.style.transform.match(/^matrix\(([^)]+)\)$/)[1].split(",").map(Number);a[4]-=56;a[5]-=436;el.style.transform="matrix("+a.join(",")+")";wrapper.append(el)});
    if("IntersectionObserver" in window){
     wrapper.classList.add("is-observed");
     const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>=.25)e.target.classList.add("is-visible");else if(e.intersectionRatio===0)e.target.classList.remove("is-visible")}),{threshold:[0,.25]});
     ob.observe(wrapper);responsiveState.observers.push(ob);
    }
   }
  }
 }
 if(page==="home"&&"IntersectionObserver" in window){
  const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("r-in-view");else if(e.intersectionRatio===0)e.target.classList.remove("r-in-view")}),{threshold:[0,.15]});
  app.querySelectorAll(".r-feature").forEach(x=>{x.classList.add("r-observed");ob.observe(x)});responsiveState.observers.push(ob);
 }
 if(document.fonts?.ready)document.fonts.ready.then(()=>{if(currentLayout==="responsive")sizeResponsive(true)});
}
function responsiveHeaderHeight(){return app.querySelector(".site-header")?.getBoundingClientRect().height||0}
function sizeResponsive(force=false){
 if(!responsiveState)return;
 const headerHeight=responsiveHeaderHeight();
 const pill=app.querySelector(".r-nav-pill");
 if(pill){
  // Preserve the cap proportion as the menu changes width (phone / iPad).
  const w=pill.offsetWidth,h=pill.offsetHeight,r=Math.min(w/2,h*.63),v=r*.57;
  if(w&&h){
   const path=`M${r} 0H${w-r}C${w-r+v} 0 ${w} 0 ${w} ${h/2}C${w} ${h} ${w-r+v} ${h} ${w-r} ${h}H${r}C${r-v} ${h} 0 ${h} 0 ${h/2}C0 0 ${r-v} 0 ${r} 0Z`;
   const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><path fill="white" d="${path}"/></svg>`;
   pill.style.setProperty("--r-pill-mask",'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")');
  }
 }
 document.documentElement.style.setProperty("--r-header-h",headerHeight+"px");
 app.querySelectorAll(".r-art").forEach(el=>{const canvas=el.firstElementChild;if(canvas)canvas.style.transform="scale("+(el.clientWidth/Number(el.dataset.width))+")"});
 if(responsiveState.page==="home"){
  const n=window.matchMedia("(max-width: 700px)").matches?1:2;
  if(responsiveState.reviewSize!==n){responsiveState.reviewSize=n;renderReviews();}
  paintResponsiveHome();
 }
 const c=responsiveState.catalog;if(!c){updateResponsiveLogo();return;}
 const available=Math.max(0,c.probe.getBoundingClientRect().height||window.innerHeight);
 const width=document.documentElement.clientWidth;
 if(!force&&c.lastWidth===width&&c.lastAvailable===available)return;
 c.lastWidth=width;c.lastAvailable=available;
 const oldPos=c.pinned&&c.height?Math.max(0,Math.min(c.panels.length-1,(window.scrollY-rCatalogStart(c))/c.height)):null;
 c.stage.style.removeProperty("height");
 c.panels.forEach(p=>{p.style.height="";p.inert=false;p.style.visibility="visible"});
 c.stage.classList.add("r-measuring");
 // Measure natural text at its real available width; artwork occupies the remainder.
 // No image intrinsic size is permitted to drive either grid track.
 const naturalInfoHeight=Math.ceil(Math.max(...c.panels.map(p=>{
  const info=p.querySelector(".r-product-info"),copy=p.querySelector(".r-product-copy");
  const css=getComputedStyle(info);
  return copy.scrollHeight+parseFloat(css.paddingTop)+parseFloat(css.paddingBottom);
 })))+3;
 // Use roughly the lower 36% for copy, capped on tall tablet screens.
 // Long descriptions can still grow beyond this minimum without clipping.
 const infoHeight=Math.max(naturalInfoHeight,Math.round(Math.min(340,available*.36)));
 c.stage.classList.remove("r-measuring");
 const artHeight=available-infoHeight;
 c.pinned=available>=420&&artHeight>=headerHeight+145;
 c.height=available;
 c.stage.style.setProperty("--r-info-h",infoHeight+"px");
 c.stage.style.setProperty("--r-art-height",(c.pinned?artHeight:Math.max(artHeight,headerHeight+190))+"px");
 c.stage.classList.toggle("r-pinned",c.pinned);
 document.documentElement.classList.toggle("r-catalog-pinned",c.pinned);
 if(c.pinned){
  c.stage.style.height=available+"px";c.track.style.height=available*c.panels.length+"px";
  c.panels.forEach((p,i)=>{p.style.height=available+"px";c.markers[i].style.top=i*available+"px";});
  if(oldPos!==null&&Math.abs(c.height*oldPos+ rCatalogStart(c)-window.scrollY)>3)window.scrollTo({top:c.height*oldPos+rCatalogStart(c),behavior:"instant"});
  paintResponsiveCatalog();
 }else{
  c.track.style.removeProperty("height");
  c.panels.forEach(p=>{p.inert=false;p.style.visibility="";for(const el of p.querySelectorAll(".r-product-image,.r-product-copy")){el.style.translate="";el.style.opacity=""}});
  paintResponsiveCatalog();
 }
 // Rescale the original framed intro after the measured art height is applied.
 app.querySelectorAll(".r-catalog-intro-art").forEach(el=>{const canvas=el.firstElementChild;if(canvas)canvas.style.transform="scale("+(el.clientWidth/Number(el.dataset.width))+")"});
 updateResponsiveLogo();
}
function rCatalogStart(c){return c.track.getBoundingClientRect().top+window.scrollY}
function paintResponsiveCatalog(){
 const c=responsiveState?.catalog;if(!c)return;
 if(!c.pinned){
  for(const p of c.panels){
   const r=p.getBoundingClientRect(), vp=window.innerHeight;
   const t=reducedLandingMotion.matches?0:Math.max(0,Math.min(1,r.top/Math.max(1,vp)));
   const copy=p.querySelector(".r-product-copy");
   copy.style.translate=(t*60)+"px 0";copy.style.opacity=String(1-t*.6);
  }
  return;
 }
 let pos=Math.max(0,Math.min(c.panels.length-1,(window.scrollY-rCatalogStart(c))/c.height));
 if(reducedLandingMotion.matches)pos=Math.round(pos);
 const a=Math.floor(pos),b=Math.min(a+1,c.panels.length-1),progress=(pos-a)*100,active=Math.round(pos);
 const prev=c.panels[a].dataset.colors.split(","),next=c.panels[b].dataset.colors.split(",");
 c.palette.forEach((el,i)=>{el.style.backgroundColor=prev[i];el.style.backgroundImage=progress&&prev[i]!==next[i]?`linear-gradient(${["to right","to left","to bottom"][i]}, ${next[i]} 0%, ${next[i]} ${progress}%, ${prev[i]} ${progress}%, ${prev[i]} 100%)`:"none"});
 c.panels.forEach((p,i)=>{
  const d=i-pos,dist=Math.abs(d);
  p.inert=i!==active;p.style.visibility=dist<=1.01?"visible":"hidden";p.style.zIndex=i===active?"3":"2";
  const alpha=1-smoothRange(.08,.94,dist);
  for(const el of p.querySelectorAll(".r-product-image,.r-product-copy")){el.style.translate=el.classList.contains("r-product-image")?"0 "+d*c.height*.66+"px":d*el.parentElement.clientWidth*.86+"px 0";el.style.opacity=String(alpha)}
 });
 c.active=active;
 updateResponsiveLogo();
}
function navigateCatalog(id,behavior="smooth"){
 if(currentLayout==="desktop"){if(catalogScroll){const c=catalogScroll,i=id==="catalog-footer"?catalogStops().length-1:c.panels.findIndex(p=>p.id===id);if(i>=0)snapCatalog(i,behavior);}return}
 const c=responsiveState?.catalog;
 if(!c)return;
 const i=c.panels.findIndex(p=>p.id===id);
 if(i<0)return;
 const top=c.pinned?rCatalogStart(c)+i*c.height:c.panels[i].getBoundingClientRect().top+window.scrollY;
 window.scrollTo({top,behavior:reducedLandingMotion.matches?"instant":behavior});
}
function stepResponsiveCatalog(dir){
 const c=responsiveState?.catalog;if(!c)return;
 navigateCatalog(c.panels[Math.max(0,Math.min(c.panels.length-1,c.active+dir))].id);
}
// Logo is always monochrome. Select black/white based on the background
// under its actual on-screen position, including left-to-right palette wipes.
function rLuminance(color){
 const nums=color?.match(/[\d.]+/g)?.map(Number);
 if(!nums||nums.length<3)return null;
 const rgb=color.startsWith("#")?[parseInt(color.slice(1,3),16),parseInt(color.slice(3,5),16),parseInt(color.slice(5,7),16)]:nums;
 if(color.startsWith("rgba")&&nums[3]<.5)return null;
 return rgb.slice(0,3).map(n=>{n/=255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0);
}
function rHexLuminance(color){
 if(/^#[0-9a-f]{6}$/i.test(color))return rLuminance("rgb("+[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)).join(",")+")");
 return rLuminance(color);
}
function updateResponsiveLogo(){
 if(!responsiveState)return;
 const brand=app.querySelector(".site-header .brand");if(!brand)return;
 const rect=brand.getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top+rect.height/2;
 let lum=null;
 const c=responsiveState.catalog;
 if(c?.pinned){
  const sr=c.stage.getBoundingClientRect();
  if(y>=sr.top&&y<sr.top+parseFloat(getComputedStyle(c.stage).getPropertyValue("--r-art-height"))){
   let pos=Math.max(0,Math.min(c.panels.length-1,(window.scrollY-rCatalogStart(c))/c.height));
   if(reducedLandingMotion.matches)pos=Math.round(pos);
   const a=Math.floor(pos),b=Math.min(a+1,c.panels.length-1);
   const top=c.panels[(pos-a)*sr.width>x-sr.left?b:a].dataset.colors.split(",")[0];
   lum=rHexLuminance(top);
  }
 }
 if(lum===null){
  for(const el of document.elementsFromPoint(x,y)){
   if(el.closest(".site-header"))continue;
   if(el.closest(".r-hero")){
    const hero=el.closest(".r-hero").getBoundingClientRect(),t=(y-hero.top)/Math.max(1,hero.height);
    lum=t>.63&&t<.83?.12:.36;break;
   }
   if(el.closest(".r-feature-photo")){lum=.12;break}
   if(el.closest(".r-palette")){
    const cell=el.closest(".r-palette-top,.r-palette-bl,.r-palette-br");
    if(cell){lum=rLuminance(getComputedStyle(cell).backgroundColor);if(lum!==null)break}
   }
   const color=getComputedStyle(el).backgroundColor;
   if(color==="transparent"||color==="rgba(0, 0, 0, 0)")continue;
   lum=rLuminance(color);if(lum!==null)break;
  }
 }
 brand.classList.toggle("r-logo-white",lum!==null&&lum<.179);
}
function closeResponsiveMenu(){
 const n=app.querySelector("#site-nav"),b=app.querySelector(".menu-toggle");
 if(n&&b){n.classList.remove("open");b.setAttribute("aria-expanded","false")}
}
document.addEventListener("click",e=>{
 if(!responsiveState)return;
 if(e.target.closest("#site-nav a")||(!e.target.closest(".site-header")&&app.querySelector("#site-nav.open")))closeResponsiveMenu();
});
window.addEventListener("keydown",e=>{if(e.key==="Escape"&&responsiveState)closeResponsiveMenu()});
function paintResponsiveHome(){
 if(reducedLandingMotion.matches)return;
 const vh=window.innerHeight;
 app.querySelectorAll(".r-feature").forEach((el,i)=>{
  const r=el.getBoundingClientRect(),center=r.top+r.height/2,progress=Math.max(-1,Math.min(1,(center-vh/2)/Math.max(vh,r.height)));
  el.style.setProperty("--r-photo-y",(-progress*20)+"px");
  el.style.setProperty("--r-copy-x",(progress*(i?-1:1)*23)+"px");
 });
}
window.addEventListener("scroll",()=>{
 const s=responsiveState;if(!s)return;
 if(!s.raf)s.raf=requestAnimationFrame(()=>{s.raf=0;if(s.page==="home")paintResponsiveHome();else if(s.catalog)paintResponsiveCatalog();updateResponsiveLogo()});
},{passive:true});
