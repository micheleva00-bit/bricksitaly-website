const translations = {
  it: {
    nav_home:"Home",nav_about:"Chi siamo",nav_selection:"Cosa trovi",nav_stores:"Negozi",nav_social:"Social",nav_contact:"Contatti",
    eyebrow:"",hero_title:"Pezzi LEGO®, minifigure<br>e componenti selezionati.",hero_text:"Scopri la nostra selezione su BrickLink e BrickOwl: pezzi singoli, part-out, vintage e rari.",bricklink_btn:"BrickLink",brickowl_btn:"BrickOwl",hero_note:"",chip_parts:"Parti e componenti",chip_collect:"Collezionismo",
    strip_1:"Pezzi LEGO®",strip_2:"Minifigure",strip_3:"Part-out selezionati",strip_4:"Vintage & Pat Pend",
    about_kicker:"CHI SIAMO",about_title:"BricksItaly",about_text:"Nasce dalla passione per il mondo LEGO® e dalla cura per ogni singolo componente. Selezioniamo, cataloghiamo e rendiamo disponibili pezzi e minifigure per collezionisti, costruttori e appassionati.",about_link:"Scopri i nostri negozi",
    selection_kicker:"COSA PUOI TROVARE",selection_title:"Cosa trovi da BricksItaly",selection_intro:"Un assortimento pensato per chi costruisce, colleziona e cerca quel componente speciale.",feature_1_title:"Pezzi LEGO®",feature_1_text:"Componenti nuovi e usati per completare le tue costruzioni.",feature_2_title:"Minifigure",feature_2_text:"Personaggi, parti e accessori per arricchire la tua collezione.",feature_3_title:"Part-out selezionati",feature_3_text:"Selezioni di componenti provenienti da set scelti.",feature_4_title:"Pezzi storici",feature_4_text:"Una selezione di elementi vintage, inclusi pezzi Pat Pend.",
    stores_kicker:"",stores_title:"Visita i nostri negozi online",stores_text:"Scopri l'intero catalogo e le ultime novità su BrickLink e BrickOwl.",store_bl_sub:"Apri lo store BricksItaly",store_bo_sub:"Apri lo store BricksItaly",store_note:"",
    social_kicker:"",social_title:"Seguici sui social",social_text:"",social_btn:"",footer_rights:"Tutti i diritti riservati.",disclaimer:"BricksItaly è un negozio indipendente e non è affiliato né approvato da LEGO®."
  },
  en: {
    nav_home:"Home",nav_about:"About",nav_selection:"What you’ll find",nav_stores:"Stores",nav_social:"Social",nav_contact:"Contact",
    eyebrow:"",hero_title:"LEGO® parts, minifigures<br>and selected components.",hero_text:"Discover our selection on BrickLink and BrickOwl: individual parts, part-outs, vintage and rare pieces.",bricklink_btn:"BrickLink",brickowl_btn:"BrickOwl",hero_note:"",chip_parts:"Parts & components",chip_collect:"Collectibles",
    strip_1:"LEGO® parts",strip_2:"Minifigures",strip_3:"Selected part-outs",strip_4:"Vintage & Pat Pend",
    about_kicker:"ABOUT US",about_title:"BricksItaly",about_text:"Born from a passion for the LEGO® world and care for every single component. We select, catalog and offer parts and minifigures for collectors, builders and enthusiasts.",about_link:"Discover our stores",
    selection_kicker:"WHAT YOU CAN FIND",selection_title:"What you’ll find at BricksItaly",selection_intro:"A range for builders, collectors and anyone looking for that special component.",feature_1_title:"LEGO® parts",feature_1_text:"New and used components to complete your builds.",feature_2_title:"Minifigures",feature_2_text:"Characters, parts and accessories to grow your collection.",feature_3_title:"Selected part-outs",feature_3_text:"Curated selections of components from chosen sets.",feature_4_title:"Vintage parts",feature_4_text:"A selection of vintage elements, including Pat Pend parts.",
    stores_kicker:"",stores_title:"Visit our online stores",stores_text:"Explore the full catalog and latest updates on BrickLink and BrickOwl.",store_bl_sub:"Visit the BricksItaly store",store_bo_sub:"Visit the BricksItaly store",store_note:"",
    social_kicker:"",social_title:"Follow us on social media",social_text:"",social_btn:"",footer_rights:"All rights reserved.",disclaimer:"BricksItaly is an independent store and is not affiliated with or endorsed by LEGO®."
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
  const items=[["home","#home"],["selection","#selection"],["about","#about"],["contact","#contact"]];
  const keys={home:"nav_home",selection:"nav_selection",about:"nav_about",contact:"nav_contact"};
  items.forEach(([id,href])=>{const a=document.createElement("a");a.href=href;a.dataset.navKey=keys[id];a.textContent=translations[document.documentElement.lang][keys[id]];nav.appendChild(a)});
  document.querySelector(".site-header").after(nav);menuButton.setAttribute("aria-expanded","true");
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.remove();menuButton.setAttribute("aria-expanded","false")}));
});
document.addEventListener("click",e=>{const nav=document.querySelector(".mobile-nav");if(nav&&!nav.contains(e.target)&&!menuButton.contains(e.target)){nav.remove();menuButton.setAttribute("aria-expanded","false")}});
