const WA_NUMBER = "252616303557";
document.getElementById("year").textContent = new Date().getFullYear();
const hasConfig = window.HANI_SUPABASE_URL?.startsWith("https://") && window.HANI_SUPABASE_ANON_KEY && !window.HANI_SUPABASE_ANON_KEY.startsWith("KU_DAR");
let supabaseClient = null;
if (hasConfig && window.supabase) supabaseClient = window.supabase.createClient(window.HANI_SUPABASE_URL, window.HANI_SUPABASE_ANON_KEY);
let allProducts = [];
const grid = document.getElementById("product-grid");
function money(v){return "$"+Number(v).toFixed(2)}
function drawProducts(category="Dhammaan"){
  const list=allProducts.filter(p=>(category==="Dhammaan"||p.category===category)&&p.is_active!==false);
  grid.innerHTML="";
  if(!list.length){grid.innerHTML='<div class="empty-state">Weli alaab lama darin. Fadlan mar kale soo booqo.</div>';return}
  list.forEach(p=>{
    const card=document.createElement("article");card.className="product-card";
    const img=document.createElement("div");img.className="product-image";
    if(p.image_url){const image=document.createElement("img");image.src=p.image_url;image.alt=p.name;img.append(image)}
    else img.textContent="HANI COLLECTION";
    const info=document.createElement("div");info.className="product-info";
    const cat=document.createElement("small");cat.textContent=p.category;
    const name=document.createElement("h3");name.textContent=p.name;
    const bottom=document.createElement("div");bottom.className="product-bottom";
    const price=document.createElement("span");price.className="price";price.textContent=money(p.price);
    const order=document.createElement("a");order.className="order-mini";order.target="_blank";order.rel="noopener";order.textContent="Dalbo WhatsApp";
    order.href="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent("Salaan HANI COLLECTION, waxaan rabaa: "+p.name+" — "+money(p.price));
    bottom.append(price,order);info.append(cat,name);if(p.description){const desc=document.createElement("p");desc.className="muted";desc.textContent=p.description;info.append(desc)}info.append(bottom);card.append(img,info);grid.append(card);
  });
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");drawProducts(b.dataset.category)}));
async function loadProducts(){
 if(!supabaseClient){grid.innerHTML='<div class="empty-state">Website-ka waa la diyaariyey. Marka Supabase la xiro oo xogta alaabta lagu daro, alaabtu halkan ayay ka muuqan doontaa.</div>';return}
 const {data,error}=await supabaseClient.from("products").select("*").eq("is_active",true).order("created_at",{ascending:false});
 if(error){grid.innerHTML='<div class="empty-state">Xogta alaabta lama soo qaadi karin. Hubi dejinta Supabase.</div>';return}
 allProducts=data||[];drawProducts();
}
loadProducts();
