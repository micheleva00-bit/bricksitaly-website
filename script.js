const translations = {
  it: {
    nav_about:"Chi siamo",nav_selection:"Cosa trovi",nav_stores:"I nostri negozi",nav_social:"Social",
    eyebrow:"IL MONDO DEI MATTONCINI, SENZA LIMITI",hero_title:"Trova il pezzo giusto.<br><em>Costruisci</em> qualcosa di unico.",hero_text:"Pezzi LEGO®, minifigure, part-out selezionati e componenti vintage. Scopri BricksItaly e visita i nostri negozi online.",bricklink_btn:"Visita BrickLink",brickowl_btn:"Visita BrickOwl",hero_note:"Due marketplace. Un'unica passione per i mattoncini.",chip_parts:"Parti e componenti",chip_collect:"Collezionismo",
    strip_1:"Pezzi LEGO®",strip_2:"Minifigure",strip_3:"Part-out selezionati",strip_4:"Vintage & Pat Pend",
    about_kicker:"BENVENUTI DA BRICKSITALY",about_title:"La passione per i dettagli<br><em>fa la differenza.</em>",about_text:"BricksItaly nasce dalla passione per il mondo LEGO® e dalla cura per ogni singolo componente. Qui puoi scoprire una selezione di pezzi, minifigure e articoli per completare, personalizzare o dare nuova vita alle tue costruzioni.",about_link:"Scopri i nostri negozi",
    selection_kicker:"COSA PUOI TROVARE",selection_title:"Cosa trovi da BricksItaly",selection_intro:"Un assortimento pensato per chi costruisce, colleziona e cerca quel componente speciale.",feature_1_title:"Pezzi LEGO®",feature_1_text:"Componenti nuovi e usati per completare le tue costruzioni.",feature_2_title:"Minifigure",feature_2_text:"Personaggi, parti e accessori per arricchire la tua collezione.",feature_3_title:"Part-out selezionati",feature_3_text:"Selezioni di componenti provenienti da set scelti.",feature_4_title:"Pezzi storici",feature_4_text:"Una selezione di elementi vintage, inclusi pezzi Pat Pend.",
    stores_kicker:"ACQUISTA DOVE PREFERISCI",stores_title:"BricksItaly ti aspetta<br><em>sui marketplace.</em>",stores_text:"Visita i nostri store per consultare il catalogo aggiornato, verificare disponibilità e condizioni degli articoli e completare il tuo ordine.",store_bl_sub:"Apri lo store BricksItaly",store_bo_sub:"Apri lo store BricksItaly",store_note:"Cataloghi, disponibilità e condizioni sono gestiti direttamente sulle rispettive piattaforme.",
    social_kicker:"SEGUI BRICKSITALY",social_title:"Mattoncino dopo<br><em>mattoncino.</em>",social_text:"Seguici sui social per novità, selezioni, curiosità dal mondo LEGO® e aggiornamenti da BricksItaly.",social_btn:"Scopri i nostri social",footer_rights:"Tutti i diritti riservati.",disclaimer:"BricksItaly è un negozio indipendente e non è affiliato né approvato da LEGO®."
  },
  en: {
    nav_about:"About",nav_selection:"What you’ll find",nav_stores:"Our stores",nav_social:"Social",
    eyebrow:"THE WORLD OF BRICKS, WITHOUT LIMITS",hero_title:"Find the right piece.<br><em>Build</em> something unique.",hero_text:"LEGO® parts, minifigures, selected part-outs and vintage elements. Discover BricksItaly and visit our online stores.",bricklink_btn:"Visit BrickLink",brickowl_btn:"Visit BrickOwl",hero_note:"Two marketplaces. One passion for building bricks.",chip_parts:"Parts & components",chip_collect:"Collectibles",
    strip_1:"LEGO® parts",strip_2:"Minifigures",strip_3:"Selected part-outs",strip_4:"Vintage & Pat Pend",
    about_kicker:"WELCOME TO BRICKSITALY",about_title:"A passion for details<br><em>makes the difference.</em>",about_text:"BricksItaly was born from a passion for the LEGO® world and care for every single component. Discover a selection of parts, minifigures and items to complete, customize or bring new life to your builds.",about_link:"Discover our stores",
    selection_kicker:"WHAT YOU CAN FIND",selection_title:"What you’ll find at BricksItaly",selection_intro:"A range for builders, collectors and anyone looking for that special component.",feature_1_title:"LEGO® parts",feature_1_text:"New and used components to complete your builds.",feature_2_title:"Minifigures",feature_2_text:"Characters, parts and accessories to grow your collection.",feature_3_title:"Selected part-outs",feature_3_text:"Curated selections of components from chosen sets.",feature_4_title:"Vintage parts",feature_4_text:"A selection of vintage elements, including Pat Pend parts.",
    stores_kicker:"SHOP WHERE YOU PREFER",stores_title:"BricksItaly is waiting<br><em>on the marketplaces.</em>",stores_text:"Visit our stores to browse the current catalog, check item availability and condition, and complete your order.",store_bl_sub:"Visit the BricksItaly store",store_bo_sub:"Visit the BricksItaly store",store_note:"Catalogs, availability and item conditions are managed directly on each marketplace.",
    social_kicker:"FOLLOW BRICKSITALY",social_title:"One brick at a time<br><em>build your world.</em>",social_text:"Follow us for news, curated selections, LEGO® world discoveries and BricksItaly updates.",social_btn:"Explore our social channels",footer_rights:"All rights reserved.",disclaimer:"BricksItaly is an independent store and is not affiliated with or endorsed by LEGO®."
  }
};
function setLanguage(lang){
  const selected=translations[lang]?lang:"it",dict=translations[selected];
  document.documentElement.lang=selected;
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(dict[key]!==undefined)el.textContent=dict[key]});
  document.querySelectorAll("[data-i18n-html]").forEach(el=>{const key=el.dataset.i18nHtml;if(dict[key]!==undefined)el.innerHTML=dict[key]});
  document.querySelectorAll(".lang").forEach(btn=>{const active=btn.dataset.lang===selected;btn.classList.toggle("active",active);btn.setAttribute("aria-pressed",String(active))});
  const menu=document.querySelector(".mobile-nav");
  if(menu){menu.querySelectorAll("a").forEach(a=>{const key=a.dataset.navKey;if(key&&dict[key])a.textContent=dict[key]})}
  try{localStorage.setItem("bricksitaly-language",selected)}catch(e){}
}
document.querySelectorAll(".lang").forEach(btn=>btn.addEventListener("click",()=>setLanguage(btn.dataset.lang)));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
let initial="it";try{initial=localStorage.getItem("bricksitaly-language")||"it"}catch(e){}
if(new URLSearchParams(location.search).get("lang")==="en")initial="en";
setLanguage(initial);
const menuButton=document.querySelector(".mobile-menu");
menuButton?.addEventListener("click",()=>{
  const existing=document.querySelector(".mobile-nav");
  if(existing){existing.remove();menuButton.setAttribute("aria-expanded","false");return}
  const nav=document.createElement("nav");nav.className="mobile-nav";nav.id="mobile-navigation";nav.setAttribute("aria-label",initial==="en"?"Main navigation":"Navigazione principale");
  const items=[["about","#about"],["selection","#selection"],["stores","#stores"],["social","#social"]];
  const keys={about:"nav_about",selection:"nav_selection",stores:"nav_stores",social:"nav_social"};
  items.forEach(([id,href])=>{const a=document.createElement("a");a.href=href;a.dataset.navKey=keys[id];a.textContent=translations[document.documentElement.lang][keys[id]];nav.appendChild(a)});
  document.querySelector(".site-header").after(nav);menuButton.setAttribute("aria-expanded","true");
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.remove();menuButton.setAttribute("aria-expanded","false")}));
});
document.addEventListener("click",e=>{const nav=document.querySelector(".mobile-nav");if(nav&&!nav.contains(e.target)&&!menuButton.contains(e.target)){nav.remove();menuButton.setAttribute("aria-expanded","false")}});
