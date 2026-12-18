"use strict";
const D=window.DESIGN, app=document.querySelector("#app"), modal=document.querySelector("#modal"), modalContent=document.querySelector("#modal-content");
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const escapeHTML=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const paragraphs=t=>String(t||"").split(/\n\s*\n/).filter(Boolean).map(t=>`<p>${escapeHTML(t).replace(/\n/g,"<br>")}</p>`).join("");
const money=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
const iconCart='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.5h3l2.4 12h11.4l2.3-8.5H6.2"/><circle cx="9.5" cy="20" r="1.35"/><circle cx="18.2" cy="20" r="1.35"/></svg>';
const products=D.products;
const readStorage=(key,def)=>{try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}};
const writeStorage=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}};
let cart=readStorage("dd-cart-v1",{});if(!cart||Array.isArray(cart)||typeof cart!=="object")cart={};
Object.keys(cart).forEach(id=>{if(!products.some(p=>p.id===id)||!Number.isInteger(cart[id])||cart[id]<=0)delete cart[id]});
let reviewIndex=0,toastTimer,previousFocus;
const brand=(white=false)=>`<a class="brand" href="#home" aria-label="Danielle’s Designs home"><img src="assets/graphics/logo-black.svg" alt="Danielle’s Designs"></a>`;
const cartButton=()=>`<button class="cart-link" data-action="cart" aria-label="Open shopping cart">${iconCart}<span class="cart-count">${Object.values(cart).reduce((a,b)=>a+b,0)}</span></button>`;
const navItems=(page)=>{const links=[["home","Home"],["catalog","Catalog"],["about","About"],["contact","Contact"],["instagram","Instagram"]];return links.map(([id,t])=>`<a href="#${id}"${id===page?' aria-current="page"':''}>${t}</a>`).join("")};
const header=(page,white=false)=>`<header class="site-header ${white?"light":""}">${brand(white)}<nav id="site-nav" class="unified-nav" aria-label="Main navigation">${navItems(page)}</nav><div class="nav-right">${cartButton()}<button class="menu-toggle" data-action="menu" aria-label="Toggle menu" aria-expanded="false" aria-controls="site-nav">☰</button></div></header>`;
const footer=()=>`<footer class="footer">${brand()}<div class="footer-links">${[["catalog","Catalog"],["about","About"],["contact","Contact"],["privacy","Privacy"],["review","Review"],["keychains","Keychains"],["services","Services"],["donate","Donate"],["instagram","Instagram"],["etsy","Etsy"]].map(([id,t])=>`<a href="#${id}">${t}</a>`).join("")}</div><div class="footer-meta"><span>© ${new Date().getFullYear()} Danielle’s Designs</span><span>Handmade with love, care and caffeine.</span></div></footer>`;
const home=()=>`<main id="main"><section class="hero">${header("home",true)}<div class="hero-floor"></div><div class="hero-copy"><h1>Meet George</h1><p>A lovable giraffe with a heart as warm as his crocheted fur. Learn more about him and five of his closest friends.</p><a class="btn white" href="#catalog/george">Shop Now</a></div><div class="hero-art"><div class="hero-pedestal"></div><div class="hero-shadow"></div><img class="hero-character" src="assets/images/george.webp" alt="George the handmade yellow crochet giraffe"></div></section>
<section class="split"><img class="split-photo" src="assets/images/keychain.webp" alt="Lavender Danielle’s Designs keychain"><div class="split-content"><h2>Accessorize<br>Everything</h2>${paragraphs(D.intro)}<a class="btn" href="#keychains">Checkmate, Professors</a></div></section>
<section class="split reverse"><div class="split-content"><h2>Love in<br>Every Stitch</h2>${paragraphs(D.love)}<a class="btn" href="#catalog">Don’t Break My Heart</a></div><img class="split-photo" src="assets/images/display.webp" alt="Handmade green crochet craft display" loading="lazy"></section>
<section class="reviews-section" id="reviews"><div class="reviews-top"><div class="laurel"><strong>50+</strong><span>Satisfied<br>Customers</span></div><div>${paragraphs(D.reviewIntro)}</div></div><div class="review-band"><div id="review-cards" class="review-cards"></div></div><div class="review-controls"><button class="round-btn" data-action="review-prev" aria-label="Previous reviews">‹</button><div id="review-dots" class="qty"></div><button class="round-btn" data-action="review-next" aria-label="Next reviews">›</button></div><p class="review-link"><a class="text-button" href="#review">Satisfied Customer? Leave a Review</a></p></section></main>${footer()}`;
const catalogNav=()=>`<nav class="catalog-nav" aria-label="Catalog navigation"><a href="#home">Home</a><a href="#about">About</a><a href="#contact">Contact</a><a href="#instagram">Instagram</a>${cartButton()}</nav>`;
const jump=(target,label,dir)=>`<button class="catalog-arrow ${dir==="up"?"up":""}" data-action="jump" data-target="${target}" aria-label="${label}">${dir==="up"?"⌃":"⌄"}</button>`;
const gridBtn=()=>'<button class="grid-btn" data-action="grid" aria-label="Browse all products"><img src="assets/graphics/grid.svg" alt=""></button>';
const catalog=()=>`<main id="main" class="catalog"><section class="catalog-panel catalog-intro" id="catalog-start"><div class="product-art" style="--c1:#f8f1e4;--c2:#30454c;--c3:#daead5">${brand()}<div class="framed-photo"><img class="picture" src="assets/images/hallway.webp" alt="Ornate architectural illustration"><img class="frame-img" src="assets/images/frame.webp" alt=""></div></div><div class="product-info">${catalogNav()}<h1>Capitalism at<br>its Finest</h1>${paragraphs(D.catalogIntro)}<button class="btn" data-action="jump" data-target="george">Take My Money</button>${jump("george","Scroll to George","down")}${gridBtn()}</div></section>${products.map((p,i)=>`<section class="catalog-panel" id="${p.id}" style="--c1:${p.colors[0]};--c2:${p.colors[1]};--c3:${p.colors[2]}"><div class="product-art ${["edgar","pete"].includes(p.id)?"dark":""}">${brand()}<img class="product-photo" src="${p.image}" alt="${escapeHTML(p.name)} crochet toy" ${i>1?'loading="lazy"':""}></div><div class="product-info">${catalogNav()}<div class="timeline"></div>${jump(i?products[i-1].id:"catalog-start","Previous item","up")}<h2>${escapeHTML(p.name)}</h2><p>${escapeHTML(p.description)}</p><div class="buy-line"><button class="text-button detail" data-action="info" data-id="${p.id}">Product Info</button><button class="btn" data-action="add" data-id="${p.id}">Add - ${money(p.price)}</button></div>${i<products.length-1?jump(products[i+1].id,"Next item","down"):""}${gridBtn()}</div></section>`).join("")}</main>${footer()}`;
const about=()=>`<main id="main" class="about-page">${header("about")}<section class="about-row"><div class="photos"><img class="photo-print one" src="assets/images/team.webp" alt="Our team"><img class="photo-print two" src="assets/images/founders.webp" alt="Danielle and a friend outdoors"><img class="pin-img" src="assets/images/pin.webp" alt=""></div><article><h1>A Crochet Hook<br>And A Dream</h1>${paragraphs(D.aboutIntro)}</article><img class="island" src="assets/images/island.webp" alt=""></section><section class="about-row alt"><article><h2>Love, Care,<br>and Caffeine</h2>${paragraphs(D.aboutCare)}</article><div class="wide-art"><img class="picture" src="assets/images/display.webp" alt="Crochet craftwork"><img class="gold-frame" src="assets/images/gold-frame.webp" alt=""></div></section><section class="about-row"><div class="wide-art"><img src="assets/images/robot.webp" alt="A friendly robot" style="width:70%;margin:auto;filter:drop-shadow(0 8px 20px #0002)"></div><article><h2>“The Future is Now, Old Man”</h2>${paragraphs(D.aboutFuture)}<div class="about-actions"><a class="btn" href="#catalog">Shop Now</a><a class="btn" href="#donate">Donate</a><a class="btn" href="#instagram">Instagram</a><a class="btn" href="#etsy">Etsy</a><a class="btn" href="#contact">Contact</a></div></article><img class="mountains" src="assets/images/mountains.webp" alt=""></section></main>${footer()}`;
const simple=(key,title,body)=>`<main id="main" class="simple-page">${header(key)}<div class="simple-content"><h1>${title}</h1>${body}</div></main>${footer()}`;
const form=(kind,fields,button)=>`<form class="form" data-form="${kind}">${fields}<button class="btn" type="submit">${button}</button></form><div class="form-result" aria-live="polite"></div>`;
const contact=()=>simple("contact","Contact",'<p>Questions about our crochet animals, keychains or a custom order? Leave a message below.</p>'+form("contact",'<label>Your name<input name="name" autocomplete="name" required maxlength="100"></label><label>Email<input type="email" name="email" autocomplete="email" required></label><label>Subject<input name="subject" maxlength="120" required></label><label>Message<textarea name="message" required maxlength="3000"></textarea></label>',"Save message"));
const review=()=>simple("review","Leave a Review",'<p>Tell us what you think of your new crocheted friend.</p>'+form("review",'<label>Your name<input name="name" required maxlength="100"></label><label>Rating<select name="rating"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></label><label>Your review<textarea name="review" required maxlength="1000"></textarea></label>',"Save review")+'<h2 style="margin-top:2.5rem">Your reviews</h2><div id="local-reviews"></div>');
const keychains=()=>simple("keychains","Keychains",'<div class="feature-row"><img src="assets/images/keychain.webp" alt="Danielle’s Designs lavender keychain"><div><h2>Accessorize Everything.</h2><p>Give your keys a little personality. Our keychains are designed to make sure you never lose your sense of fun — or your keys.</p><a class="btn" href="#contact">Ask about keychains</a></div></div>');
const donate=()=>simple("donate","Donate",'<div class="feature-row"><img src="assets/images/heart.webp" alt="Crochet heart" style="height:290px;object-fit:contain"><div><h2>Support the stitches.</h2><p>Thank you for supporting handmade art and the people behind it.</p><a href="#contact" class="btn">Get in touch</a></div></div>');
const services=()=>simple("services","Services",'<div class="feature-row"><img src="assets/images/display.webp" alt="Handmade craft display"><div><h2>Made for you.</h2><p>Ask about custom crochet designs, handmade gifts and keychains.</p><a class="btn" href="#contact">Contact us</a></div></div>');
const external=(which)=>simple(which,which==="etsy"?"Etsy":"Instagram",`<p>Get in touch for updates on the latest handmade designs.</p><a class="btn" href="#contact" style="margin-top:20px">Contact</a>`);
const privacy=()=>simple("privacy","Privacy",'<p>This website uses browser storage to remember your bag, saved messages and reviews. It does not use third-party analytics or process payments.</p><p>You can remove local data at any time using the button below.</p><button class="btn" data-action="clear" style="margin-top:20px">Clear local data</button>');
const renderers={home:()=>window.FIGMA_DESKTOP.home,catalog:()=>window.FIGMA_DESKTOP.catalog,about:()=>window.FIGMA_DESKTOP.about,contact,review,keychains,donate,services,privacy,instagram:()=>external("instagram"),etsy:()=>external("etsy")};
let currentPage="",currentLayout="";
const responsiveMedia=window.matchMedia("(max-width: 1100px), (max-width: 1366px) and (max-aspect-ratio: 4/3), (max-width: 1400px) and (pointer: coarse), (max-height: 520px) and (pointer: coarse)");
function route(options={}){
 const [raw,section]=location.hash.replace(/^#/,"").split("/");const page=Object.hasOwn(renderers,raw)?raw:"home";
 const layout=responsiveMedia.matches?"responsive":"desktop";
 const changed=currentPage!==page||currentLayout!==layout||!app.firstChild;
 const oldScroll=options.preserveScroll?window.scrollY:0;
 const oldMax=options.preserveScroll?Math.max(1,document.documentElement.scrollHeight-window.innerHeight):1;
 if(changed){
  clearCatalogScroll();clearLandingScroll();clearAboutPointer();clearAboutInteractions();clearResponsive();
  currentPage=page;currentLayout=layout;
  document.documentElement.classList.toggle("responsive-layout",layout==="responsive");
  app.innerHTML=layout==="responsive"?responsiveRender(page):renderers[page]();
  document.title=(page==="home"?"Danielle’s Designs — Handmade crochet":page[0].toUpperCase()+page.slice(1)+" | Danielle’s Designs");
  if(layout==="responsive"){setupResponsive(page);}
  else{
   setupUnifiedNavigation(page);
   if(page==="about"){setupAboutPointer();setupAboutInteractions();}
   if(page==="home")setupLandingScroll();
   if(page==="catalog")setupCatalogScroll();
  }
  if(page==="home")renderReviews();
  if(page==="review")renderLocalReviews();
 }
 fitDesktop();
 if(section&&page==="catalog")requestAnimationFrame(()=>navigateCatalog(section,changed?"instant":"smooth"));
 else if(options.preserveScroll&&changed){
  const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
  window.scrollTo({top:oldScroll/oldMax*max,behavior:"instant"});
 }else if(!section)window.scrollTo({top:0,behavior:"instant"});
 updateCartCount();
}
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2400)}
function openModal(html){hideAboutPointer();previousFocus=document.activeElement;modalContent.innerHTML=html;if(!modal.open)modal.showModal();$(".close",modal).focus()}
function closeModal(){modal.close();if(previousFocus instanceof HTMLElement)previousFocus.focus()}
function updateCartCount(){$$(".cart-count").forEach(el=>el.textContent=Object.values(cart).reduce((a,b)=>a+b,0));writeStorage("dd-cart-v1",cart)}
function showGrid(){openModal(`<h2>Meet our friends</h2><div class="catalog-grid">${products.map(p=>`<button class="catalog-card" data-action="grid-item" data-id="${p.id}" style="--c:${p.colors[0]}"><img src="${p.image}" alt=""><span>${escapeHTML(p.name)}</span><small>${money(p.price)}</small></button>`).join("")}</div>`)}
function showInfo(p){openModal(`<h2>${escapeHTML(p.name)}</h2><img src="${p.image}" alt="" style="height:160px;margin:0 auto;object-fit:contain"><p>${escapeHTML(p.description)}</p><p>Handmade crochet animal. Price: ${money(p.price)}.</p><div class="dialog-actions"><button class="btn" data-action="add" data-id="${p.id}">Add to bag — ${money(p.price)}</button></div>`)}
function cartTotal(){return Object.entries(cart).reduce((sum,[id,q])=>sum+products.find(p=>p.id===id).price*q,0)}
function showCart(){const ids=Object.keys(cart);openModal(`<h2>Your bag</h2>${ids.length?ids.map(id=>{const p=products.find(x=>x.id===id);return `<div class="cart-item"><img src="${p.image}" alt=""><div><h3>${escapeHTML(p.name)}</h3><p>${money(p.price)} each</p><div class="qty"><button data-action="minus" data-id="${id}" aria-label="Decrease quantity">−</button><span>${cart[id]}</span><button data-action="plus" data-id="${id}" aria-label="Increase quantity">+</button></div></div><div>${money(p.price*cart[id])}<br><button class="text-button muted" data-action="remove" data-id="${id}">Remove</button></div></div>`}).join("")+`<div class="cart-summary"><span>Total</span><span>${money(cartTotal())}</span></div><div class="dialog-actions"><button class="btn ghost" data-action="close">Keep shopping</button></div>`:'<p>Your bag is empty.</p><div class="dialog-actions"><button class="btn" data-action="browse">Browse catalog</button></div>'}`)}
function download(name,text){const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)}
function localReviews(){return readStorage("dd-reviews-v1",[])}
function renderLocalReviews(){const e=$("#local-reviews");if(!e)return;const list=localReviews();e.innerHTML=list.length?list.map(r=>`<article class="local-result"><strong>${escapeHTML(r.name)} · ${escapeHTML(r.rating)}/5</strong><p>${escapeHTML(r.review)}</p></article>`).join(""):"<p class='muted'>No saved reviews yet.</p>"}
function allReviews(){return [...D.reviews,...localReviews().map(r=>({text:r.review,author:r.name,rating:Number(r.rating)}))]}
function renderReviews(){const el=$("#review-cards");if(!el){const a=allReviews();if(!a.length)return;const pageCount=Math.ceil(a.length/2);reviewIndex=(reviewIndex%pageCount+pageCount)%pageCount;for(let i=0;i<2;i++){const r=a[(reviewIndex*2+i)%a.length];const t=document.querySelector('[data-review-field="text-'+i+'"] span');const u=document.querySelector('[data-review-field="author-'+i+'"] span');if(t)t.textContent=r.text;if(u)u.textContent="– "+r.author;}document.querySelectorAll("[data-action=review-dot]").forEach((dot,i)=>{dot.style.backgroundColor=i===reviewIndex?"rgba(255,255,255,1)":"rgba(255,255,255,0.5)";dot.setAttribute("aria-current",i===reviewIndex?"true":"false")});return}const all=allReviews(),perPage=currentLayout==="responsive"&&window.matchMedia("(max-width: 700px)").matches?1:2,pageCount=Math.ceil(all.length/perPage);reviewIndex=(reviewIndex%pageCount+pageCount)%pageCount;el.innerHTML=Array.from({length:Math.min(perPage,all.length-reviewIndex*perPage)},(_,i)=>all[reviewIndex*perPage+i]).map(r=>`<article class="review-card"><p>${escapeHTML(r.text)}</p><footer><span class="stars" aria-label="${r.rating||5} out of 5 stars">${"★".repeat(r.rating||5)}${"☆".repeat(5-(r.rating||5))}</span><span>${r.rating||5}/5</span><span>– ${escapeHTML(r.author)}</span></footer></article>`).join("");$("#review-dots").innerHTML=Array.from({length:pageCount},(_,i)=>`<button class="dot ${i===reviewIndex?"active":""}" data-action="review-dot" data-index="${i}" aria-label="Review ${i+1}"></button>`).join("")}
function changeQty(id,n){if(!products.some(p=>p.id===id))return;cart[id]=Math.min(99,(cart[id]||0)+n);if(cart[id]<=0)delete cart[id];updateCartCount()}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-action]");if(!b)return;
 const id=b.dataset.id, action=b.dataset.action,p=products.find(p=>p.id===id);
 switch(action){
 case "menu":{const n=$("#site-nav");if(n){const state=n.classList.toggle("open");b.setAttribute("aria-expanded",String(state));}break}
 case "cart":showCart();break;case "grid":showGrid();break;case "close":closeModal();break;
 case "grid-item":closeModal();if(location.hash==="#catalog/"+id)navigateCatalog(id);else location.hash="catalog/"+id;break;
 case "jump":if(currentPage==="catalog")navigateCatalog(b.dataset.target);else document.getElementById(b.dataset.target)?.scrollIntoView({behavior:"smooth"});break;
 case "r-catalog-step":stepResponsiveCatalog(Number(b.dataset.dir));break;
 case "r-painting":{const active=b.classList.toggle("is-tilted");b.setAttribute("aria-expanded",String(active));break;}
 case "info":if(p)showInfo(p);break;
 case "add":if(p){changeQty(id,1);toast(p.name+" added to your bag");showCart()}break;
 case "plus":changeQty(id,1);showCart();break;case "minus":changeQty(id,-1);showCart();break;
 case "remove":delete cart[id];updateCartCount();showCart();break;
 case "browse":closeModal();location.hash="catalog";break;
 case "review-prev":reviewIndex--;renderReviews();break;case "review-next":reviewIndex++;renderReviews();break;case "review-dot":reviewIndex=Number(b.dataset.index);renderReviews();break;
 case "clear":openModal('<h2>Clear local data?</h2><p>This removes items, reviews and messages saved on this device.</p><div class="dialog-actions"><button class="btn ghost" data-action="close">Cancel</button><button class="btn" data-action="confirm-clear">Clear</button></div>');break;
 case "confirm-clear":cart={};for(const k of ["dd-cart-v1","dd-reviews-v1","dd-messages-v1"])try{localStorage.removeItem(k)}catch{}updateCartCount();closeModal();toast("Local data cleared");break;
 }
});
document.addEventListener("submit",e=>{const f=e.target;if(!f.matches("form[data-form]"))return;e.preventDefault();const value=Object.fromEntries(new FormData(f));value.savedAt=new Date().toISOString();const type=f.dataset.form;if(type==="review"){const rows=localReviews();rows.push(value);writeStorage("dd-reviews-v1",rows);renderLocalReviews()}else{const rows=readStorage("dd-messages-v1",[]);rows.push(value);writeStorage("dd-messages-v1",rows);download("DaniellesDesigns-message.txt",Object.entries(value).map(([k,v])=>k+": "+v).join("\n"))}f.reset();$(".form-result",f.parentElement).innerHTML='<div class="local-result">'+(type==="review"?"Your review has been saved on this device.":"Your message was saved to this device.")+'</div>';toast("Saved")});
$(".close",modal).addEventListener("click",closeModal);modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});modal.addEventListener("cancel",()=>{if(previousFocus instanceof HTMLElement)previousFocus.focus()});
// The Figma landing frame is 1920 × 1146, including George's platform.
const DESIGN_WIDTH=1920, HERO_HEIGHT=1146, STANDARD_HEIGHT=1080;
const originalLayerGeometry=new WeakMap();
function layerGeometry(el){
 if(!originalLayerGeometry.has(el)){
  const m=el.style.transform.match(/^matrix\(([^)]+)\)$/);
  originalLayerGeometry.set(el,{matrix:m?m[1].split(",").map(Number):null,width:parseFloat(el.style.width),left:parseFloat(el.style.left),backgroundSize:el.style.backgroundSize});
 }
 return originalLayerGeometry.get(el);
}
function fitDesktop(){
 if(currentLayout==="responsive"){app.style.zoom="1";app.style.width="100%";sizeResponsive();return;}
 const viewportWidth=document.documentElement.clientWidth;
 const viewportHeight=window.innerHeight;
 const boards=app.querySelectorAll(".fig-board");
 // Figma boards must scale independently: the hero is 1146px tall,
 // while the rest of the desktop design uses a 1080px viewport reference.
 const scaleFor=height=>Math.min(viewportHeight/height,viewportWidth/DESIGN_WIDTH);
 if(!boards.length){
  const scale=scaleFor(STANDARD_HEIGHT);
  app.style.zoom=String(scale);
  app.style.width=viewportWidth/scale+"px";
  return;
 }
 // CSS zoom on each board participates in normal document flow, so the
 // next section begins directly below the scaled previous section.
 app.style.zoom="1";
 app.style.width=viewportWidth+"px";
 for(const page of app.querySelectorAll(".fig-page"))page.style.width=viewportWidth+"px";
 for(const board of boards){
  const id=board.dataset.artboard;
  const scale=scaleFor(id==="8:11"?HERO_HEIGHT:STANDARD_HEIGHT);
  const logicalWidth=viewportWidth/scale;
  const extra=Math.max(0,logicalWidth-DESIGN_WIDTH);
  const ratio=logicalWidth/DESIGN_WIDTH;
  board.style.zoom=String(scale);
  board.style.width=logicalWidth+"px";
  for(const el of board.children){
   const g=layerGeometry(el);
   if(!g.matrix){
    if(Number.isFinite(g.left))el.style.left=(g.left+extra*(el.classList.contains("fig-cart")?1:.5))+"px";
    continue;
   }
   const m=g.matrix.slice(), x=m[4], y=m[5], w=g.width;
   let dx=extra/2, newWidth=w;
   // Full-width background fills, never resize foreground artwork or typography.
   if(x===0 && w===DESIGN_WIDTH){dx=0;newWidth=logicalWidth;}
   else if(id==="8:11"){
    // Keep the stage, shadows and giraffe rigidly aligned; anchor navigation to the right.
    dx=extra*(x>=1090?(y<100?1:.9):.05);
   }else if(id==="33:68"){
    if(x===0){dx=0;newWidth=w*ratio;el.style.backgroundSize="cover";}
    else dx=extra*.7;
   }else if(id==="86:184"){
    if(x===1155){dx=x*(ratio-1);newWidth=w*ratio;el.style.backgroundSize="cover";}
    else dx=extra*.3;
   }else if(currentPage==="catalog" && id!=="113:113"){
    if((x===0||x===492||x===980)&&(w===492||w===488||w===980||w===940)){
     dx=x*(ratio-1);newWidth=w*ratio;
    }else if(y<100){dx=extra*(x<980?.05:x>=1700?1:.55);}
    else if(x===1821){dx=extra;}
    else dx=extra*(x<980?.255:.755);
   }else if(id==="93:203"){
    if(y===482)dx=extra*(x<960?.25:.75);
   }else if(id==="113:290"){
    if(y<100 && el.classList.contains("fig-action"))dx=extra*(x>1600?1:.05);
   }
   m[4]=x+dx;
   el.style.transform="matrix("+m.join(",")+")";
   if(Number.isFinite(newWidth))el.style.width=newWidth+"px";
   // The About background group contains a full-width solid fill.
   if(newWidth!==w && w===DESIGN_WIDTH){
    for(const child of el.children){
     const cg=layerGeometry(child);
     if(cg.width===DESIGN_WIDTH && cg.matrix && cg.matrix[4]===0)child.style.width=logicalWidth+"px";
    }
   }
  }
 }
 sizeLandingScroll();
 sizeCatalogScroll();
}
// Landing-only scroll choreography. The original Figma sections are moved
// into a sticky scene, not duplicated; their original content remains intact.
let landingScroll=null, landingRaf=0, landingSnap=null, lastLandingWheel=0;
const reducedLandingMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
const clamp01=n=>Math.max(0,Math.min(1,n));
const smoothRange=(a,b,t)=>{const x=clamp01((t-a)/(b-a));return x*x*(3-2*x)};
function clearLandingScroll(){
 if(landingRaf)cancelAnimationFrame(landingRaf);
 landingScroll=null;landingRaf=0;landingSnap=null;lastLandingWheel=0;
 document.documentElement.classList.remove("landing-scroll");
}
function setupLandingScroll(){
 clearLandingScroll();
 if(reducedLandingMotion.matches)return;
 const first=app.querySelector('[data-artboard="33:68"]');
 const second=app.querySelector('[data-artboard="86:184"]');
 if(!first||!second)return;
 const track=document.createElement("div");
 track.className="landing-feature-track";
 const scene=document.createElement("div");
 scene.className="landing-feature-scene";
 first.before(track);track.append(scene);scene.append(first,second);
 first.classList.add("landing-feature-board","landing-feature-first");
 second.classList.add("landing-feature-board","landing-feature-second");
 const layer=(board,id)=>board.querySelector('[data-figma-id="'+id+'"]');
 landingScroll={track,scene,first,second,
  photoA:layer(first,"77:177"),photoB:layer(second,"108:3"),
  pairs:[["55:145","86:190"],["41:109","113:101"],["86:193","113:110"]]
   .map(([a,b])=>[layer(first,a),layer(second,b)]),height:0,lastY:window.scrollY};
 document.documentElement.classList.add("landing-scroll");
}
function sizeLandingScroll(){
 const f=landingScroll;if(!f)return;
 // CSS zoom contributes to the rendered board height. The scene is pinned
 // over exactly one further panel-height of natural vertical page scrolling.
 f.height=parseFloat(f.first.style.height)*parseFloat(f.first.style.zoom);
 f.scene.style.height=f.height+"px";f.track.style.height=(2*f.height)+"px";
 f.travel=f.pairs.map(([a,b])=>{
  const values=el=>el.style.transform.match(/^matrix\(([^)]+)\)$/)[1].split(",").map(Number);
  const A=values(a),B=values(b);
  return [A[4]-B[4],A[5]-B[5]];
 });
 paintLandingScroll();
}
function landingBounds(){
 const f=landingScroll;
 const start=f.track.getBoundingClientRect().top+window.scrollY;
 return {start,end:start+f.height};
}
function paintLandingScroll(){
 const f=landingScroll;if(!f||!f.height)return;
 const {start}=landingBounds(),p=clamp01((window.scrollY-start)/f.height);
 const out=1-smoothRange(.30,.52,p),incoming=smoothRange(.48,.70,p);
 // Horizontal reveal masks and slower photo movement provide a parallax
 // effect. Text and its call-to-action travel together between the layouts.
 f.photoA.style.clipPath="inset(0 "+(p*100)+"% 0 0)";
 f.photoB.style.clipPath="inset(0 0 0 "+((1-p)*100)+"%)";
 f.photoA.style.translate=(-p*parseFloat(f.photoA.style.width)*.18)+"px 0";
 f.photoB.style.translate=((1-p)*parseFloat(f.photoB.style.width)*.18)+"px 0";
 f.pairs.forEach(([a,b],i)=>{
  const [dx,dy]=f.travel[i];
  a.style.translate=(-dx*p)+"px "+(-dy*p)+"px";
  b.style.translate=(dx*(1-p))+"px "+(dy*(1-p))+"px";
  a.style.opacity=String(out);b.style.opacity=String(incoming);
 });
 // Hidden links cannot be clicked or focused during the transition.
 if(f.first.inert!==(p>=.5))f.first.inert=p>=.5;
 if(f.second.inert!==(p<.5))f.second.inert=p<.5;
}
function requestLandingPaint(){
 if(!landingScroll||landingRaf)return;
 landingRaf=requestAnimationFrame(()=>{landingRaf=0;paintLandingScroll()});
}
function snapLanding(target,direction){
 landingSnap={target,direction,started:performance.now()};
 window.scrollTo({top:target,behavior:"smooth"});
}
window.addEventListener("wheel",e=>{
 const f=landingScroll;
 if(!f||!f.height||e.ctrlKey||e.shiftKey||modal.open||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;
 const now=performance.now(),gap=now-lastLandingWheel;
 lastLandingWheel=now;
 const direction=Math.sign(e.deltaY),y=window.scrollY;
 if(landingSnap){
  const active=now-landingSnap.started<1800;
  if(active&&direction===landingSnap.direction&&(Math.abs(y-landingSnap.target)>2||gap<180)){
   e.preventDefault();return;
  }
  landingSnap=null;
 }
 const {start,end}=landingBounds();
 // A single downward wheel gesture from the hero lands at Accessorize.
 if(direction>0&&y<start-2){e.preventDefault();snapLanding(start,1);return;}
 // Between the feature frames the browser scrolls naturally, driving the
 // animation. Only catch the final edge so Love in Every Stitch is not skipped.
 const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?window.innerHeight:1);
 const edge=Math.min(60,f.height*.06);
 if(direction>0&&y>=start-2&&y<end-2&&y+delta>=end-edge){
  e.preventDefault();snapLanding(end,1);
 }else if(direction<0&&y>start+2&&y<=end+2&&y+delta<=start+edge){
  e.preventDefault();snapLanding(start,-1);
 }
},{passive:false});
window.addEventListener("scroll",()=>{
 const f=landingScroll;if(!f)return;
 const y=window.scrollY,previous=f.lastY;
 f.lastY=y;
 requestLandingPaint();
 // Catch a browser-smoothed wheel overshoot as well. The snap is deliberately
 // limited to the feature track; the rest of the landing page scrolls freely.
 if(!landingSnap&&performance.now()-lastLandingWheel<180&&f.height){
  const {start,end}=landingBounds();
  if(previous<end-2&&previous>=start-2&&y>end+2)snapLanding(end,1);
  else if(previous>start+2&&previous<=end+2&&y<start-2)snapLanding(start,-1);
 }
},{passive:true});
reducedLandingMotion.addEventListener("change",()=>{
 if(currentPage==="home"&&currentLayout==="desktop"){
  const oldY=window.scrollY;
  clearLandingScroll();app.innerHTML=renderers.home();setupUnifiedNavigation("home");renderReviews();setupLandingScroll();
  fitDesktop();updateCartCount();window.scrollTo({top:oldY,behavior:"instant"});
 }
});
// Catalog: a single sticky scene with fixed palette geometry, fixed timeline,
// and seven independent foregrounds, positioned by real scroll progress.
let catalogScroll=null,catalogRaf=0,catalogSnap=null,catalogIdle=0,catalogLastWheel=0;
function clearCatalogScroll(){
 if(catalogRaf)cancelAnimationFrame(catalogRaf);
 clearTimeout(catalogIdle);
 catalogScroll=null;catalogRaf=0;catalogSnap=null;catalogIdle=0;catalogLastWheel=0;
 document.documentElement.classList.remove("catalog-scroll");
}
function setupCatalogScroll(){
 const boards=[...app.querySelectorAll(".fig-board[id]")];
 if(!boards.length)return;
 const track=document.createElement("div"),scene=document.createElement("div"),base=document.createElement("div");
 track.className="catalog-scroll-track";scene.className="catalog-scroll-scene";
 base.className="fig-board catalog-fixed-base";base.dataset.artboard="catalog-background";
 base.style.cssText="width:1920px;height:1080px";
 base.setAttribute("aria-hidden","true");
 boards[0].before(track);track.append(scene);scene.append(base);
 const palette=[...boards[0].children].slice(0,4).map(el=>el.cloneNode(true));
 base.append(...palette);
 const panels=boards.map((board,i)=>{
  const id=board.id,marker=document.createElement("div");
  marker.id=id;marker.className="catalog-snap-marker";marker.setAttribute("aria-hidden","true");
  board.removeAttribute("id");track.append(marker);scene.append(board);
  board.classList.add("catalog-product-board");
  const fixedColors=[...board.children].slice(0,4);
  const colors=fixedColors.slice(0,3).map(el=>el.style.backgroundColor.match(/[\d.]+/g).slice(0,3).map(Number));
  fixedColors.forEach(el=>el.remove());
  const moving=[],navigation=[];
  let dotFound=false;
  for(const el of [...board.children]){
   const g=layerGeometry(el),m=g.matrix;
   if(m&&g.width===914&&parseFloat(el.style.height)===0){
    if(!base.querySelector(".catalog-timeline")){
     const line=el.cloneNode(true);line.classList.add("catalog-timeline");base.append(line);
    }
    el.remove();continue;
   }
   const isDot=m&&g.width===13&&parseFloat(el.style.height)===13;
   if(isDot&&dotFound){el.remove();continue;}
   if(isDot)dotFound=true;
   if(!m||m[5]<125||["grid","jump"].includes(el.dataset.action)){
    navigation.push(el);
    if(i===boards.length-1&&el.dataset.action==="jump"&&el.dataset.target===id)el.dataset.target="catalog-footer";
   }else moving.push({el,kind:isDot?"dot":m[4]<980?"image":"text",opacity:Number(el.style.opacity||1),y:m[5]});
  }
  return {id,board,marker,colors,moving,navigation};
 });
 const footer=app.querySelector('[data-artboard="113:113"]');
 if(footer)footer.id="catalog-footer";
 catalogScroll={track,scene,base,palette,panels,footer,height:0,active:-1};
 document.documentElement.classList.add("catalog-scroll");
}
function sizeCatalogScroll(){
 const c=catalogScroll;if(!c)return;
 c.height=1080*parseFloat(c.panels[0].board.style.zoom);
 c.scene.style.height=c.height+"px";
 c.track.style.height=c.height*c.panels.length+"px";
 c.panels.forEach((p,i)=>p.marker.style.top=i*c.height+"px");
 paintCatalogScroll();
}
function catalogStart(){
 return catalogScroll.track.getBoundingClientRect().top+window.scrollY;
}
function catalogStops(){
 const c=catalogScroll,start=catalogStart(),max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
 const tops=c.panels.map((_,i)=>Math.min(max,start+i*c.height));
 if(c.footer){const y=Math.min(max,c.footer.getBoundingClientRect().top+window.scrollY);if(y>tops.at(-1)+2)tops.push(y)}
 return tops;
}
function nearestCatalogStop(y,stops){
 return stops.reduce((best,n,i)=>Math.abs(n-y)<Math.abs(stops[best]-y)?i:best,0);
}
function paintCatalogScroll(){
 const c=catalogScroll;if(!c||!c.height)return;
 let pos=Math.max(0,Math.min(c.panels.length-1,(window.scrollY-catalogStart())/c.height));
 if(reducedLandingMotion.matches)pos=Math.round(pos);
 const active=Math.round(pos),lo=Math.floor(pos),hi=Math.min(lo+1,c.panels.length-1);
 const coverage=(pos-lo)*100;
 // Original layer order: bottom-right, bottom-left, top.
 // Hard stops make the incoming rectangle expand without color blending.
 const wipeDirections=["to bottom","to left","to right"];
 c.palette.slice(0,3).forEach((el,i)=>{
  const previous="rgb("+c.panels[lo].colors[i].join(",")+")";
  const incoming="rgb("+c.panels[hi].colors[i].join(",")+")";
  el.style.backgroundColor=previous;
  el.style.backgroundImage=coverage===0||previous===incoming?"none":
   "linear-gradient("+wipeDirections[i]+", "+incoming+" 0%, "+incoming+" "+coverage+"%, "+previous+" "+coverage+"%, "+previous+" 100%)";
 });
 const line=c.base.querySelector(".catalog-timeline");
 if(line)line.style.opacity=String(smoothRange(.1,.9,pos));
 c.panels.forEach((p,i)=>{
  const d=i-pos,dist=Math.abs(d),near=dist<1.001;
  p.board.style.visibility=near?"visible":"hidden";
  if(p.board.inert!==(i!==active))p.board.inert=i!==active;
  p.board.style.zIndex=i===active?"3":"2";
  p.navigation.forEach(el=>el.style.visibility=i===active?"visible":"hidden");
  if(!near)return;
  const alpha=1-smoothRange(.04,.92,dist);
  p.moving.forEach(({el,kind,opacity,y})=>{
   const offset=d*(kind==="image"?1080:820);
   el.style.translate="0 "+offset+"px";
   // Desktop retains the original vertical movement and timeline fade.
   let fade=kind==="image"?1-smoothRange(.36,1,dist):alpha;
   if(kind==="dot")fade*=smoothRange(151,245,y+offset)*(1-smoothRange(950,1065,y+offset));
   el.style.opacity=String(fade*opacity);
  });
 });
 c.active=active;
}
function requestCatalogPaint(){
 if(!catalogScroll||catalogRaf)return;
 catalogRaf=requestAnimationFrame(()=>{catalogRaf=0;paintCatalogScroll()});
}
function snapCatalog(index,behavior){
 const c=catalogScroll;if(!c)return;
 const stops=catalogStops();
 index=Math.max(0,Math.min(stops.length-1,index));
 clearTimeout(catalogIdle);
 catalogSnap={index,target:stops[index],started:performance.now()};
 window.scrollTo({top:stops[index],behavior:behavior||(reducedLandingMotion.matches?"instant":"smooth")});
 requestCatalogPaint();
}
function goCatalogId(id){
 const c=catalogScroll;if(!c)return;
 const index=id==="catalog-footer"?catalogStops().length-1:c.panels.findIndex(p=>p.id===id);
 if(index>=0)snapCatalog(index);
}
function catalogStep(direction,gestureGap){
 const stops=catalogStops(),y=window.scrollY,now=performance.now();
 let index=nearestCatalogStop(y,stops);
 if(catalogSnap){
  const inFlight=Math.abs(y-catalogSnap.target)>2&&now-catalogSnap.started<1800;
  if(inFlight||gestureGap<180)return;
  index=catalogSnap.index;catalogSnap=null;
 }
 snapCatalog(index+direction);
}
window.addEventListener("wheel",e=>{
 if(!catalogScroll||!catalogScroll.height||modal.open||e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;
 e.preventDefault();
 const now=performance.now(),gap=now-catalogLastWheel;catalogLastWheel=now;
 // Ignore wheel inertia within the current gesture; one gesture advances
 // one product, regardless of trackpad/wheel delta.
 catalogStep(Math.sign(e.deltaY),gap);
},{passive:false});
window.addEventListener("keydown",e=>{
 if(!catalogScroll||modal.open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest("input,textarea,select,button,a,[contenteditable]"))return;
 const direction=["ArrowDown","PageDown"," "].includes(e.key)?(e.shiftKey?-1:1):["ArrowUp","PageUp"].includes(e.key)?-1:0;
 if(direction){e.preventDefault();catalogStep(direction,1000)}
});
window.addEventListener("scroll",()=>{
 if(!catalogScroll)return;
 requestCatalogPaint();
 clearTimeout(catalogIdle);
 // Native scrollbar dragging, touch scroll and keyboard Home/End also
 // settle at the nearest frame when scrolling stops.
 catalogIdle=setTimeout(()=>{
  if(!catalogScroll)return;
  const stops=catalogStops(),y=window.scrollY;
  const index=nearestCatalogStop(y,stops);
  if(Math.abs(stops[index]-y)>2)snapCatalog(index);
  else if(catalogSnap&&performance.now()-catalogLastWheel>180)catalogSnap=null;
 },200);
},{passive:true});
// The Figma scroll badge becomes a non-intercepting custom mouse cursor.
// Keep its original button as the keyboard/touch fallback.
let aboutPointer=null,aboutPointerPosition=null;
function clearAboutPointer(){
 if(aboutPointer)aboutPointer.remove();
 aboutPointer=null;aboutPointerPosition=null;
 document.documentElement.classList.remove("about-pointer-ready","about-pointer-active");
}
function setupAboutPointer(){
 const badge=app.querySelector(".about-scroll-button");
 if(!badge)return;
 const pointer=document.createElement("div");
 pointer.className="about-mouse-pointer";
 pointer.setAttribute("aria-hidden","true");
 pointer.hidden=true;
 const glyph=document.createElement("div");
 glyph.className="about-mouse-glyph";
 glyph.innerHTML=badge.innerHTML;
 glyph.querySelectorAll("[data-figma-id]").forEach(el=>el.removeAttribute("data-figma-id"));
 pointer.append(glyph);document.body.append(pointer);
 aboutPointer=pointer;
}
function hideAboutPointer(){
 if(aboutPointer)aboutPointer.hidden=true;
 document.documentElement.classList.remove("about-pointer-active");
}
function paintAboutPointer(){
 if(!aboutPointer||!aboutPointerPosition)return;
 const {x,y}=aboutPointerPosition;
 const target=document.elementFromPoint(x,y);
 const onStory=target?.closest('[data-artboard="113:290"]');
 // Standard mouse pointers remain available for actual links, controls,
 // and dialogs. The badge never intercepts a click or wheel event.
 if(!onStory||modal.open||target.closest('a,button,input,textarea,select,[contenteditable]')){
  hideAboutPointer();return;
 }
 document.documentElement.classList.add("about-pointer-active");
 aboutPointer.hidden=false;
 aboutPointer.style.transform="translate3d("+x+"px,"+y+"px,0) translate(-50%,-50%)";
}
window.addEventListener("pointermove",e=>{
 if(!aboutPointer)return;
 if(e.pointerType!=="mouse"){
  aboutPointerPosition=null;hideAboutPointer();
  document.documentElement.classList.remove("about-pointer-ready");return;
 }
 document.documentElement.classList.add("about-pointer-ready");
 aboutPointerPosition={x:e.clientX,y:e.clientY};
 paintAboutPointer();
},{passive:true});
window.addEventListener("scroll",()=>{if(aboutPointerPosition)paintAboutPointer()},{passive:true});
window.addEventListener("pointerout",e=>{
 if(aboutPointer&&!e.relatedTarget){aboutPointerPosition=null;hideAboutPointer()}
},{passive:true});
window.addEventListener("blur",()=>{aboutPointerPosition=null;hideAboutPointer()});
// Shared primary navigation on the desktop artboards and simple pages.
function setupUnifiedNavigation(page){
 const boards=[...app.querySelectorAll(".fig-board")].filter(b=>b.dataset.artboard==="8:11"||b.dataset.artboard==="113:290"||(page==="catalog"&&b.id));
 for(const board of boards){
  // Remove only the original title-bar text links, never a footer or CTA.
  for(const link of board.querySelectorAll(":scope > a.fig-text.fig-action")){
   const m=link.style.transform.match(/^matrix\(([^)]+)\)$/);
   if(m&&Number(m[1].split(",")[5])===62)link.remove();
  }
  const nav=document.createElement("nav");
  nav.className="unified-nav fig-unified-nav"+(page==="home"?" light":"");
  nav.setAttribute("aria-label","Main navigation");nav.innerHTML=navItems(page);
  board.append(nav);
  if(page==="about"&&!board.querySelector(":scope > a[aria-label='Danielle’s Designs home']")){
   const logo=document.createElement("a");
   logo.href="#home";logo.setAttribute("aria-label","Danielle’s Designs home");
   logo.className="fig-layer fig-action";
   logo.style.cssText="width:208.97394px;height:109.87846px;transform:matrix(1,0,0,1,40,39);opacity:1";
   logo.innerHTML='<img class="fig-logo" src="assets/graphics/logo-black.svg" alt="Danielle’s Designs">';
   board.append(logo);
  }
 }
}
// About interactions are scoped to the existing original Figma coordinates.
let aboutNotificationObserver=null;
function clearAboutInteractions(){
 if(aboutNotificationObserver)aboutNotificationObserver.disconnect();
 aboutNotificationObserver=null;
}
function setupAboutInteractions(){
 const board=app.querySelector('[data-artboard="113:290"]');
 if(!board)return;
 const layer=id=>board.querySelector('[data-figma-id="'+id+'"]');
 const painting=layer("201:140");
 if(painting){
  const holder=document.createElement("div");
  holder.className="fig-layer about-painting-hover";
  holder.style.cssText="width:"+painting.style.width+";height:"+painting.style.height+";transform:"+painting.style.transform;
  holder.tabIndex=0;holder.setAttribute("aria-label","Portrait of Lord Skeinjamin Purlington the Third, the yarn god. Hover or focus to tilt the painting.");
  painting.before(holder);holder.append(painting);
  painting.classList.add("about-painting-art");
  painting.style.transform="matrix(1,0,0,1,0,0)";
  const note=document.createElement("div");
  note.className="about-yarn-note";
  note.innerHTML='<svg class="about-note-arrow" aria-hidden="true" viewBox="0 0 124 75"><path d="M117 67 C88 68 49 63 21 14 M22 14 L26 38 M22 14 L46 22" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Meet Lord Skeinjamin<br>Purlington III, the yarn god.</span>';
  holder.append(note);
 }
 const carrier=layer("235:40");
 if(carrier){const label=carrier.querySelector("span");if(label)label.textContent="RoboMobile";}
 const card=layer("236:75"),title=layer("239:76"),body=layer("240:77"),avatar=layer("241:84");
 if(card&&title&&body&&avatar){
  const wrapper=document.createElement("div");
  wrapper.className="fig-layer about-notification";
  wrapper.style.cssText="width:533px;height:156px;transform:matrix(1,0,0,1,219,2300)";
  card.before(wrapper);
  for(const el of [card,title,body,avatar]){
   const m=el.style.transform.match(/^matrix\(([^)]+)\)$/)[1].split(",").map(Number);
   m[4]-=219;m[5]-=2300;el.style.transform="matrix("+m.join(",")+")";
   wrapper.append(el);
  }
  if("IntersectionObserver" in window){
   wrapper.classList.add("is-observed");
   aboutNotificationObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){
     if(entry.isIntersecting&&entry.intersectionRatio>=.25)entry.target.classList.add("is-visible");
     else if(entry.intersectionRatio===0)entry.target.classList.remove("is-visible");
    }
   },{threshold:[0,.25],rootMargin:"0px 0px -7% 0px"});
   aboutNotificationObserver.observe(wrapper);
  }
 }
}
window.addEventListener("resize",()=>{if((responsiveMedia.matches?"responsive":"desktop")!==currentLayout)route({preserveScroll:true});else fitDesktop();});
responsiveMedia.addEventListener("change",()=>{if((responsiveMedia.matches?"responsive":"desktop")!==currentLayout)route({preserveScroll:true});});
window.addEventListener("hashchange",()=>{if(modal.open)closeModal();route()});route();
