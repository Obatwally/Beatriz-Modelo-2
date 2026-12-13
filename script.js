const photos=[1,2,3,4,5,6].map(n=>`fotos/beatriz-${String(n).padStart(2,"0")}.jpg`);
const instagramUrl=""; // Cole aqui o link do Instagram da Beatriz, se quiser exibi-lo.
document.querySelector("#year").textContent=new Date().getFullYear();
const insta=document.querySelector("#instagram");
if(instagramUrl)insta.href=instagramUrl;else insta.hidden=true;
const viewer=document.querySelector("#viewer"),large=document.querySelector("#large"),count=document.querySelector("#count");
let active=0;
function openPhoto(n){active=(n+photos.length)%photos.length;large.src=photos[active];large.alt=`Fotografia ${active+1} de Beatriz`;count.textContent=`${String(active+1).padStart(2,"0")}  /  ${String(photos.length).padStart(2,"0")}`;if(!viewer.open)viewer.showModal();}
document.querySelectorAll(".photo").forEach(btn=>btn.addEventListener("click",()=>openPhoto(Number(btn.dataset.index))));
document.querySelector("#close").addEventListener("click",()=>viewer.close());
document.querySelector("#prev").addEventListener("click",()=>openPhoto(active-1));
document.querySelector("#next").addEventListener("click",()=>openPhoto(active+1));
viewer.addEventListener("click",e=>{if(e.target===viewer)viewer.close()});
document.addEventListener("keydown",e=>{if(!viewer.open)return;if(e.key==="ArrowLeft")openPhoto(active-1);if(e.key==="ArrowRight")openPhoto(active+1)});
