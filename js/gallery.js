
(()=>{
const grid=document.querySelector("#gallery-grid"),box=document.querySelector("#lightbox");if(!grid||!box)return;
const items=[...grid.querySelectorAll(".gallery-item")],img=box.querySelector("img"),count=box.querySelector(".lightbox-count");
let index=0,previousFocus=null,touchX=0;
function show(i){index=(i+items.length)%items.length;img.src=items[index].dataset.full;img.alt=items[index].querySelector("img").alt;count.textContent=`${index+1} / ${items.length}`;}
function open(i){previousFocus=document.activeElement;show(i);box.classList.add("open");document.body.style.overflow="hidden";box.querySelector(".lightbox-close").focus();}
function close(){box.classList.remove("open");document.body.style.overflow="";if(previousFocus)previousFocus.focus();}
items.forEach((item,i)=>item.addEventListener("click",()=>open(i)));
box.querySelector(".lightbox-close").addEventListener("click",close);
box.querySelector(".lightbox-prev").addEventListener("click",()=>show(index-1));
box.querySelector(".lightbox-next").addEventListener("click",()=>show(index+1));
box.addEventListener("click",e=>{if(e.target===box)close()});
box.addEventListener("touchstart",e=>{touchX=e.changedTouches[0].screenX},{passive:true});
box.addEventListener("touchend",e=>{const delta=e.changedTouches[0].screenX-touchX;if(Math.abs(delta)>55)show(index+(delta<0?1:-1))},{passive:true});
document.addEventListener("keydown",e=>{if(!box.classList.contains("open"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(index+1);if(e.key==="ArrowRight")show(index-1)});
})();
