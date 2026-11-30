const configured=window.HANI_SUPABASE_URL?.startsWith("https://")&&window.HANI_SUPABASE_ANON_KEY&&!window.HANI_SUPABASE_ANON_KEY.startsWith("KU_DAR");
const sb=configured&&window.supabase?window.supabase.createClient(window.HANI_SUPABASE_URL,window.HANI_SUPABASE_ANON_KEY):null;
const $=id=>document.getElementById(id);
const loginPanel=$("login-panel"),dashboard=$("dashboard");
function message(id,text,isError=true){$(id).textContent=text;$(id).style.color=isError?"#a33":"#28734a"}
function reset(){ $("product-form").reset();$("product-id").value="";$("form-title").textContent="Alaab cusub ku dar";$("p-image").required=false; }
$("login-form").addEventListener("submit",async e=>{
 e.preventDefault();if(!sb){message("login-message","Marka hore ku xir Supabase adigoo buuxinaya config.js.");return}
 const {error}=await sb.auth.signInWithPassword({email:$("email").value,password:$("password").value});
 if(error){message("login-message","Gelitaanka ma suurtagelin. Hubi email-ka iyo password-ka.");return}await showDashboard();
});
async function showDashboard(){
 const {data:{session}}=await sb.auth.getSession();if(!session){loginPanel.classList.remove("hidden");dashboard.classList.add("hidden");return}
 loginPanel.classList.add("hidden");dashboard.classList.remove("hidden");await loadInventory();
}
$("logout").addEventListener("click",async()=>{await sb.auth.signOut();location.reload()});
$("refresh").addEventListener("click",loadInventory);$("reset-form").addEventListener("click",reset);
async function loadInventory(){
 const {data,error}=await sb.from("products").select("*").order("created_at",{ascending:false});
 if(error){$("inventory-list").textContent="Alaabta lama soo qaadi karin.";return}
 $("inventory-list").innerHTML="";
 (data||[]).forEach(p=>{
  const row=document.createElement("div");row.className="inventory-item";
  const img=document.createElement("img");img.src=p.image_url||"assets/hani-logo.png";img.alt="";
  const detail=document.createElement("div");const name=document.createElement("b");name.textContent=p.name;const meta=document.createElement("small");meta.textContent=p.category+" · $"+Number(p.price).toFixed(2)+(p.is_active?"":" · Qarsoon");detail.append(name,meta);
  const actions=document.createElement("div");actions.className="item-actions";
  const edit=document.createElement("button");edit.className="outline-btn";edit.textContent="Wax ka beddel";edit.onclick=()=>editProduct(p);
  const del=document.createElement("button");del.className="outline-btn danger";del.textContent="Tirtir";del.onclick=()=>deleteProduct(p);
  actions.append(edit,del);row.append(img,detail,actions);$("inventory-list").append(row);
 });
 if(!data?.length)$("inventory-list").textContent="Weli alaab lama darin.";
}
function editProduct(p){$("product-id").value=p.id;$("p-name").value=p.name;$("p-category").value=p.category;$("p-price").value=p.price;$("p-description").value=p.description||"";$("p-featured").checked=!!p.featured;$("form-title").textContent="Wax ka beddel alaabta";window.scrollTo({top:0,behavior:"smooth"})}
async function deleteProduct(p){if(!confirm("Ma hubtaa inaad tirtirayso "+p.name+"?"))return;const {error}=await sb.from("products").delete().eq("id",p.id);if(error){alert("Tirtiriddu ma suurtagelin.");return}await loadInventory()}
$("product-form").addEventListener("submit",async e=>{
 e.preventDefault();const id=$("product-id").value;let imageUrl=null;const file=$("p-image").files[0];
 if(file){if(!file.type.startsWith("image/")){message("form-message","Fadlan dooro sawir sax ah.");return}if(file.size>5*1024*1024){message("form-message","Sawirku ha ka badnaan 5MB.");return}
  const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"");const path=crypto.randomUUID()+"."+ext;
  const {error:upErr}=await sb.storage.from("product-images").upload(path,file,{upsert:false});
  if(upErr){message("form-message","Sawirka lama gelin. Hubi Storage bucket-ka.");return}
  imageUrl=sb.storage.from("product-images").getPublicUrl(path).data.publicUrl;
 }
 const record={name:$("p-name").value.trim(),category:$("p-category").value,price:Number($("p-price").value),description:$("p-description").value.trim(),featured:$("p-featured").checked,is_active:true};
 if(imageUrl)record.image_url=imageUrl;
 let result=id?await sb.from("products").update(record).eq("id",id):await sb.from("products").insert(record);
 if(result.error){message("form-message","Kaydintu ma suurtagelin. Hubi RLS iyo database setup.");return}
 message("form-message","Alaabta si guul leh ayaa loo kaydiyey.",false);reset();await loadInventory();
});
if(!configured){message("login-message","Fadlan marka hore buuxi config.js iyo dejinta Supabase.");}
else showDashboard();
