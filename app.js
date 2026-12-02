const products = {
  zpto: {
    id:"zpto", concern:"DANDRUFF & DRYNESS", name:"1% ZPTO Anti-Dandruff Shampoo", price:"₹499", oldPrice:"₹549", rating:"4.7", size:"200 ml", feature1:"1% ZPTO", feature2:"Scalp hydration", feature3:"200 ml",
    description:"A dual-action scalp wash with 1% ZPTO and a hydration blend. Made for flakes and dryness.",
    image:"https://i.mscwlns.co/media/misc/pdp_rcl/1-zpto-anti-dandruff-shampoo/1_Hero%20%282%29_6pq9xd.jpg?tr=w-1080%2Cc-at_max", alt:"Be Bodywise 1% ZPTO Anti-Dandruff Shampoo",
    url:"https://bebodywise.com/product/1-zpto-anti-dandruff-shampoo", kicker:"THE SCALP RESET", sticker:"FLAKE CARE", stickerLine:"Meet your\\nscalp reset."
  },
  keratin: {
    id:"keratin", concern:"DRY & FRIZZY HAIR · BREAKAGE", name:"Keratin Shampoo for Hair Fall", price:"₹449", oldPrice:"₹499", rating:"4.5", size:"200 ml", feature1:"Keratin", feature2:"Biotin + caffeine", feature3:"200 ml",
    description:"A sulphate-free shampoo with keratin, biotin and caffeine, listed by Be Bodywise for dry and frizzy hair.",
    image:"https://i.mscwlns.co/media/misc/pdp_rcl/hair-fall-control-shampoo/IntroPage_lh0mnp.png?tr=w-1080%2Cc-at_max", alt:"Be Bodywise Keratin Shampoo for Hair Fall",
    url:"https://bebodywise.com/product/hair-fall-control-shampoo", kicker:"THE WASH-DAY PICK", sticker:"BREAKAGE?", stickerLine:"Start with\\nwash day."
  },
  serum: {
    id:"serum", concern:"HAIR THINNING · TARGETED CARE", name:"Advanced Hair Growth Serum Roll On", price:"₹569", oldPrice:"₹599", rating:"4.7", size:"25 ml", feature1:"Roll-on applicator", feature2:"Redensyl + rosemary", feature3:"25 ml",
    description:"A leave-in scalp roll-on listed for hair thinning and new hair growth. The brand lists this product for women 18+.",
    image:"https://i.mscwlns.co/media/misc/others/1%20%286%29_76u3li.jpeg?tr=w-1080%2Cc-at_max", alt:"Be Bodywise Advanced Hair Growth Serum Roll On",
    url:"https://bebodywise.com/product/hair-growth-roll-on-new", kicker:"TARGETED SCALP CARE", sticker:"THINNING?", stickerLine:"A targeted\\nscalp step."
  },
  kit: {
    id:"kit", concern:"DANDRUFF + HAIR FALL", name:"Anti-Dandruff & Hair Fall Kit", price:"₹998", oldPrice:"₹1,098", rating:"4.6", size:"Shampoo + gummies", feature1:"1% ZPTO shampoo", feature2:"Biotin + iron + zinc", feature3:"2-piece kit",
    description:"A two-part kit combining the 1% ZPTO shampoo and Hair Health Gummies, listed for dandruff and hair fall together.",
    image:"https://i.mscwlns.co/media/misc/pdp_rcl/1-zpto-ads-hg30-kit/Artboard%201%20%2826%29_3r06ln.jpg?tr=w-1080%2Cc-at_max", alt:"Be Bodywise Anti-Dandruff and Hair Fall Kit",
    url:"https://bebodywise.com/product/1-zpto-ads-hg30-kit", kicker:"A TWO-STEP ROUTINE", sticker:"BOTH?", stickerLine:"Scalp +\\nroot care."
  },
  rollon: {
    id:"rollon", concern:"UNDERARM ODOUR & PIGMENTATION", name:"6% AHA BHA Underarm Roll On", price:"₹399", oldPrice:"", rating:"4.7", size:"50 ml", feature1:"6% AHA + BHA", feature2:"Aqua fragrance", feature3:"50 ml",
    description:"A daily underarm roll-on with 4% lactic acid and 1% salicylic acid, listed for pigmentation and odour control.",
    image:"https://i.mscwlns.co/media/misc/pdp_rcl/6-aha-bha-underarm-roll-on-aqua/IntroPage%20copy%202-2_g73lii.jpg?tr=w-1080%2Cc-at_max", alt:"Be Bodywise 6% AHA BHA Underarm Roll On",
    url:"https://bebodywise.com/product/6-aha-bha-underarm-roll-on-aqua", kicker:"UNDERARM CARE", sticker:"DAILY CARE", stickerLine:"A smoother\\ncare step."
  },
  underarmKit: {
    id:"underarmKit", concern:"UNDERARM ODOUR & SEVERE PIGMENTATION", name:"Advanced Underarm Pigmentation Kit", price:"₹859", oldPrice:"₹998", rating:"4.7", size:"Roll-on + repair cream", feature1:"6% AHA BHA roll-on", feature2:"Repair cream", feature3:"AM + PM routine",
    description:"A two-step underarm routine with a 6% AHA BHA roll-on and a pigmentation repair cream, listed for odour and severe pigmentation.",
    image:"https://i.mscwlns.co/media/misc/pdp_rcl/advanced-underarm-pigmentation-kit/IntroPage%20copy%202b_bfy594.jpg?tr=w-1080%2Cc-at_max", alt:"Be Bodywise Advanced Underarm Pigmentation Kit",
    url:"https://bebodywise.com/product/advanced-underarm-pigmentation-kit", kicker:"A TWO-STEP ROUTINE", sticker:"AM + PM", stickerLine:"Care for\\nboth."
  },
  hairPack: {
    id:"hairPack", concern:"HAIR FALL · TARGETED ROUTINE", name:"Hair Growth Pack", price:"₹949", oldPrice:"₹1,448", rating:"4.6", size:"Gummies + 50 ml serum", feature1:"Hair gummies", feature2:"Hair serum", feature3:"3-month routine",
    description:"A bundle of Hair Health Gummies and Hair Growth Serum listed for Stage 2 hair loss. Brand page states this is for women aged 18+.",
    image:"https://i.mscwlns.co/media/misc/pdp_rcl/hair-pro-growth-pack/Artboard%205%20%2811%29_e6la0r.jpg?tr=w-1080%2Cc-at_max", alt:"Be Bodywise Hair Growth Pack",
    url:"https://bebodywise.com/product/hair-pro-growth-pack", kicker:"THE TARGETED ROUTINE", sticker:"GROWTH", stickerLine:"A routine,\\nnot a quick fix."
  }
};
const slides = [products.zpto, products.keratin, products.rollon];
const concerns = [
  {id:"dandruff",icon:"✳",title:"Dandruff & flaky scalp",sub:"Flakes, dryness or an itchy scalp",products:["zpto","kit"]},
  {id:"hairfall",icon:"〰",title:"Hair fall or thinning",sub:"Breakage, thinning or a widening part",products:["keratin","serum","kit"]},
  {id:"underarm",icon:"◉",title:"Underarm odour or pigmentation",sub:"Everyday freshness or uneven underarm tone",products:["rollon"]}
];
const state={step:0,concern:null,detail:null,preference:null,slide:0,finished:false};
const $=id=>document.getElementById(id);
function paintSpotlight(product){
  const image=$("hero-product-image");image.classList.add("changing");
  window.setTimeout(()=>{image.src=product.image;image.alt=product.alt;image.onload=()=>image.classList.remove("changing");},140);
  $("slide-kicker").textContent=product.kicker;$("spotlight-name").textContent=product.name;
  $("product-concern").textContent=`FOR ${product.concern}`;$("product-link").href=product.url;
  $("creative-sticker").innerHTML=`<span>${product.sticker}</span><b>${product.stickerLine.replace("\\n","<br>")}</b>`;
  const index=slides.findIndex(s=>s.id===product.id);if(index>=0){state.slide=index;$("slide-number").textContent=String(index+1).padStart(2,"0");document.querySelectorAll(".carousel-dots button").forEach((d,i)=>d.classList.toggle("active",i===index));}
}
function showSlide(index){state.finished=false;state.slide=(index+slides.length)%slides.length;paintSpotlight(slides[state.slide]);}
$("slide-prev").addEventListener("click",()=>showSlide(state.slide-1));
$("slide-next").addEventListener("click",()=>showSlide(state.slide+1));
document.querySelectorAll(".carousel-dots button").forEach((dot,index)=>dot.addEventListener("click",()=>showSlide(index)));
let carouselTimer=window.setInterval(()=>{if(!state.finished&&state.step===0)showSlide(state.slide+1);},6500);
function concernFrom(id){return concerns.find(item=>item.id===id);}
function updateCreativeForConcern(){const c=concernFrom(state.concern);if(c)paintSpotlight(products[c.products[0]]);}
function option(label,sub,index,selected){return `<button class="option-card ${selected===index?"active":""}" data-index="${index}" aria-pressed="${selected===index}"><span class="option-check">✓</span><b>${label}</b><small>${sub}</small></button>`;}
function render(){
  const container=$("finder-content");const title=$("finder-title");const subtitle=$("finder-subtitle");const tag=$("step-tag");const caption=$("step-caption");const progress=$("progress-bar");const next=$("continue-button");const back=$("back-button");
  tag.textContent=state.finished?"YOUR MATCH · READY TO EXPLORE":state.step===0?"START HERE · 01 / 03":`QUESTION ${state.step} / 2`;
  progress.style.width=state.finished?"100%":state.step===0?"0%":`${state.step*33}%`;
  back.disabled=state.step===0||state.finished;
  next.disabled=state.finished?false:state.step===0?!state.concern:state.step===1?!Number.isInteger(state.detail):!Number.isInteger(state.preference);
  next.innerHTML=state.finished?'Start again <span>↺</span>':state.step===2?'See my match <span>→</span>':'Continue <span>→</span>';
  if(state.finished){
    title.textContent="Here’s a place to start.";subtitle.textContent="A product match based on the concern you selected and the answers you gave.";caption.textContent="MATCHED TO YOUR ANSWERS";
    const match=getMatch();const p=products[match.product];
    container.innerHTML=`<article class="result-card"><img src="${p.image}" alt="${p.alt}"><div class="result-copy"><span class="result-badge">BE BODYWISE · ${p.concern}</span><h3>${p.name}</h3><p>${match.description}</p><div class="why-match"><b>Why this match?</b> ${match.why}</div><div class="result-price-row"><b>${p.price}</b><a href="${p.url}" target="_blank" rel="noreferrer">VIEW ON BE BODYWISE ↗</a></div></div></article><button class="result-restart" id="edit-answers">Edit my answers</button>`;
    $("edit-answers").addEventListener("click",()=>{state.step=0;state.finished=false;render();});
    paintSpotlight(p);return;
  }
  if(state.step===0){
    title.textContent="What would you like help with?";subtitle.textContent="Pick the concern that brought you here. We’ll only show products listed for that need.";caption.textContent="PICK A CONCERN TO GET STARTED";
    container.innerHTML=`<div class="question-label">CHOOSE ONE CONCERN</div><div class="option-grid">${concerns.map((c,i)=>option(c.title,c.sub,i,concerns.findIndex(x=>x.id===state.concern))).join("")}</div><div class="inline-tip"><b>✳</b><span>Starting from your concern makes it easier to compare products made for that specific need.</span></div>`;
    container.querySelectorAll(".option-card").forEach(btn=>btn.addEventListener("click",()=>{const c=concerns[Number(btn.dataset.index)];state.concern=c.id;state.detail=null;state.preference=null;updateCreativeForConcern();render();}));
  }else if(state.step===1){
    const c=concernFrom(state.concern);title.textContent="Which of these sounds closest?";subtitle.textContent="This helps us find the most relevant product page, without trying to diagnose the cause.";caption.textContent="CHOOSE THE CLOSEST DESCRIPTION";
    let choices=[];
    if(c.id==="dandruff")choices=[["Flakes or dry scalp","A single shampoo step may be a useful place to explore."],["Flakes and hair fall together","See the brand’s combined shampoo and gummies kit."]];
    if(c.id==="hairfall")choices=[["Hair feels dry, frizzy or breaks","The brand lists its keratin shampoo for dry and frizzy hair."],["I notice thinning or a wider part","See the targeted scalp roll-on (listed for women 18+)."],["Hair fall along with dandruff","See the brand’s combined shampoo and gummies kit."]];
    if(c.id==="underarm")choices=[["Mostly looking for odour control","Explore the 6% AHA BHA roll-on."],["Odour and uneven underarm tone","Explore underarm care for both concerns."]];
    container.innerHTML=`<div class="question-label">YOUR MAIN CONCERN</div><div class="option-grid">${choices.map((v,i)=>option(v[0],v[1],i,state.detail)).join("")}</div><div class="inline-tip"><b>↗</b><span>Choose what you’re shopping for; the tool matches catalogue language to your selection.</span></div>`;
    container.querySelectorAll(".option-card").forEach(btn=>btn.addEventListener("click",()=>{state.detail=Number(btn.dataset.index);state.preference=null;render();}));
  }else{
    const c=concernFrom(state.concern);title.textContent="What kind of first step suits you?";subtitle.textContent="One last preference, then we’ll show the product and explain the match.";caption.textContent="CHOOSE YOUR ROUTINE STYLE";
    const choices=[["Keep it to one product","A simple first step to explore."],["Show me the full routine","A bundled or more targeted approach, if listed."]];
    container.innerHTML=`<div class="question-label">YOUR ROUTINE PREFERENCE</div><div class="option-grid">${choices.map((v,i)=>option(v[0],v[1],i,state.preference)).join("")}</div><div class="inline-tip"><b>i</b><span>${c.id==="hairfall"&&state.detail===1?"The brand lists the Advanced Hair Growth Serum for women aged 18 and over. Check the product page before purchase.":"We’ll use this preference to choose between a single product and a bundled match."}</span></div>`;
    container.querySelectorAll(".option-card").forEach(btn=>btn.addEventListener("click",()=>{state.preference=Number(btn.dataset.index);render();}));
  }
}
function getMatch(){
  const c=state.concern;const d=state.detail;const pref=state.preference;
  if(c==="dandruff")return d===1||pref===1?{product:"kit",description:"Two products in one: the 1% ZPTO shampoo and Hair Health Gummies.",why:"You selected flakes alongside hair fall, or said you’re open to a combined routine; the brand lists this kit for dandruff and hair fall together."}:{product:"zpto",description:"1% ZPTO shampoo with the brand’s listed hydration blend.",why:"You chose flakes or dry scalp and prefer a single wash-day product."};
  if(c==="hairfall"){
    if(d===2)return{product:"kit",description:"A shampoo and gummies combination listed for dandruff and hair fall together.",why:"You said dandruff is part of your hair fall concern; the brand has a combined kit for that selection."};
    if(d===1&&pref===1)return{product:"hairPack",description:"A serum and gummies pack listed for Stage 2 hair loss. The brand lists it for women 18+.",why:"You chose visible thinning and said you are open to a more involved routine. This pack is listed for Stage 2 hair loss; see the brand's age and use guidance."};
    if(d===1)return{product:"serum",description:"A targeted scalp roll-on listed for hair thinning. Brand guidance says 18+.",why:"You chose visible thinning and prefer one product. The brand lists this leave-in scalp treatment for women 18+."};
    return{product:"keratin",description:"A keratin shampoo listed for dry and frizzy hair, priced at ₹449 on the product page.",why:"You chose breakage or dry, frizzy hair and asked for a single product. This is the closest match in the brand’s hair catalogue."};
  }
  return d===1&&pref===1?{product:"underarmKit",description:"The kit pairs the 6% AHA BHA roll-on with a pigmentation repair cream.",why:"You selected odour alongside uneven tone and said you are open to an AM/PM routine. The brand's product page recommends patch testing."}:d===1?{product:"rollon",description:"A single roll-on listed for underarm odour and pigmentation care.",why:"You selected odour alongside uneven tone but prefer one product. The roll-on is the closest single-product match; the brand recommends patch testing."}:{product:"rollon",description:"A single daily-use roll-on listed for underarm odour control.",why:"You selected everyday odour care and prefer one product. This is the closest single-product match in the catalogue."};
}
$("back-button").addEventListener("click",()=>{if(state.step>0&&!state.finished){state.step--;render();}});
$("continue-button").addEventListener("click",()=>{
  if(state.finished){state.step=0;state.concern=null;state.detail=null;state.preference=null;state.finished=false;showSlide(0);render();return;}
  if(state.step<2){state.step++;render();return;}
  state.finished=true;const match=getMatch();paintSpotlight(products[match.product]);render();
});
render();

const catalog = [
 {name:"Biotin Hair Gummies",cat:"Hair",tag:"Hair fall",price:"₹499",rating:"4.6",img:"https://i.mscwlns.co/media/misc/pdp_rcl/hair-health-gummies/Artboard%201%20%2823%29_kwa298.jpg?tr=w-600,c-at_max",url:"https://bebodywise.com/product/hair-health-gummies"},
 {name:"Advanced Hair Growth Serum Roll On",cat:"Hair",tag:"Hair thinning",price:"₹569",rating:"4.7",img:products.serum.image,url:products.serum.url},
 {name:"Hair Growth Pack",cat:"Hair",tag:"Hair fall",price:"₹949",rating:"4.6",img:products.hairPack.image,url:products.hairPack.url},
 {name:"Keratin Shampoo for Hair Fall",cat:"Hair",tag:"Dry & frizzy hair",price:"₹449",rating:"4.5",img:products.keratin.image,url:products.keratin.url},
 {name:"1% ZPTO Anti-Dandruff Shampoo",cat:"Hair",tag:"Dandruff & dryness",price:"₹499",rating:"4.7",img:products.zpto.image,url:products.zpto.url},
 {name:"1% Salicylic Ceramide Body Wash",cat:"Body",tag:"Body acne & dry skin",price:"₹549",rating:"4.6",img:"https://i.mscwlns.co/media/misc/pdp_rcl/salicylic-ceramide-bodywash/Hero%20%2817%29_e7ujss.jpg?tr=w-600,c-at_max",url:"https://bebodywise.com/product/salicylic-ceramide-bodywash"},
 {name:"6% AHA BHA Underarm Roll On",cat:"Body",tag:"Underarm care",price:"₹499",rating:"4.8",img:products.rollon.image,url:"https://bebodywise.com/product/6-aha-bha-underarm-roll-on-flora"},
 {name:"10% Urea Body Lotion",cat:"Winter",tag:"Dry skin",price:"₹499",rating:"4.7",img:"https://i.mscwlns.co/media/misc/pdp_rcl/10-urea-lotion-300ml/1%20%282%29_35woe0.jpg?tr=w-600,c-at_max",url:"https://bebodywise.com/product/10-urea-lotion-300ml"},
 {name:"20% Urea Foot Roll On",cat:"Winter",tag:"Cracked heels",price:"₹549",rating:"4.7",img:"https://i.mscwlns.co/media/misc/pdp_rcl/20-urea-roll-on-75ml/Artboard%201%20copy%20%282%29_8q25av.jpg?tr=w-600,c-at_max",url:"https://bebodywise.com/product/20-urea-roll-on-75ml"},
 {name:"2% Salicylic Acid Face Wash",cat:"Face",tag:"Occasional acne",price:"₹232",rating:"4.6",img:"https://i.mscwlns.co/media/misc/pdp_rcl/2-salicylic-acid-face-wash/Artboard%201_ihynt3.jpg?tr=w-600,c-at_max",url:"https://bebodywise.com/product/2-salicylic-acid-face-wash"},
 {name:"Ultra Light Sunscreen SPF 50+",cat:"Sun",tag:"Broad-spectrum sun protection",price:"₹499",rating:"4.6",img:"https://i.mscwlns.co/media/misc/pdp_rcl/ultra-light-sunscreen-spf50/Ultra%20Light%20Sunscreen%20SPF%2050%2B%20PDP_h5pyrr.jpg?tr=w-600,c-at_max",url:"https://bebodywise.com/product/ultra-light-sunscreen-spf50"},
 {name:"Calcium Gummies",cat:"Health",tag:"Bone & joint health",price:"₹231",rating:"4.7",img:"https://i.mscwlns.co/media/misc/pdp_rcl/calcium-gummies/Slide%201%20copy_4unh64.jpg?tr=w-600,c-at_max",url:"https://bebodywise.com/product/calcium-gummies"},
 {name:"Advanced Underarm Pigmentation Kit",cat:"Body",tag:"Underarm care",price:"₹859",rating:"4.7",img:products.underarmKit.image,url:products.underarmKit.url},
 {name:"Sun Care Duo for Face & Body",cat:"Sun",tag:"Face & body SPF",price:"₹949",rating:"4.7",img:"https://i.mscwlns.co/media/misc/pdp_rcl/sun-care-duo-head-to-toe/Slide%201_fnuh8r.jpg?tr=w-600,c-at_max",url:"https://bebodywise.com/product/sun-care-duo-head-to-toe"}
];
const filters=["All","Hair","Body","Face","Sun","Health","Winter"];
let activeFilter="All";
function renderCatalog(){
 const filterBox=$("product-filters"), grid=$("bestseller-grid");
 filterBox.innerHTML=filters.map(f=>`<button class="filter-chip ${f===activeFilter?"active":""}" aria-pressed="${f===activeFilter}" data-filter="${f}">${f==="All"?"All bestsellers":f}</button>`).join("");
 filterBox.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;renderCatalog();}));
 const shown=activeFilter==="All"?catalog:catalog.filter(p=>p.cat===activeFilter);
 grid.innerHTML=shown.map(p=>`<article class="product-card"><a class="product-image-link" href="${p.url}" target="_blank" rel="noreferrer"><img loading="lazy" src="${p.img}" alt="${p.name}"><span class="card-arrow">↗</span></a><div class="product-card-copy"><span class="product-tag">${p.tag}</span><h3>${p.name}</h3><div class="product-meta"><b>${p.price}</b><span>★ ${p.rating}</span></div><a class="product-cta" href="${p.url}" target="_blank" rel="noreferrer">View product <span>↗</span></a></div></article>`).join("");
}
renderCatalog();
