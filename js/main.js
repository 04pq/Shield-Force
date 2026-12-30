
const D = {
 main:"https://discord.gg/YHVtB9TaQE",
 police:"https://discord.gg/a8HFWUMgnh",
 gangs:"https://discord.gg/tPMZ3TD7jV",
 ticket:"https://discord.com/channels/1354151122000023602/1586349891293155338",
 voice:"https://discord.com/channels/1354151122000023602/1586352105596125294",
 ban:"https://discord.com/channels/1354151122000023602/1586323137816170548",
 admin:"https://discord.com/channels/1354151122000023602/1586322312712552568",
 suggest:"https://discord.com/channels/1354151122000023602/1586355943036424284"
};
const nav = [
 ["index.html","الرئيسية","home"],["index.html#team","الطاقم","team"],
 ["rules.html","القوانين","rules"],["gallery.html","المعرض","gallery"],["store.html","المتجر","store"]
];
const current = location.pathname.split("/").pop() || "index.html";
const header = document.querySelector("#site-header");
if(header) header.innerHTML = `
 <a class="brand" href="index.html" aria-label="Shield Force RP - الرئيسية">
  <img src="imgs/logo.webp" alt="شعار Shield Force RP"><span><b>SHIELD FORCE</b><small>ROLEPLAY • SAUDI CITY</small></span>
 </a>
 <button class="menu-toggle" aria-label="فتح القائمة" aria-expanded="false"><i></i><i></i><i></i></button>
 <nav class="main-nav" aria-label="القائمة الرئيسية">
 ${nav.map(([href,label])=>`<a href="${href}" ${(current===href || (href==="index.html#team" && location.hash==="#team"))?'aria-current="page"':''}>${label}</a>`).join("")}
 <a class="nav-discord" href="${D.main}" target="_blank" rel="noopener noreferrer">الديسكورد الرسمي <span>↗</span></a>
 </nav>`;
const footer = document.querySelector("#site-footer");
if(footer) footer.innerHTML = `
 <div class="footer-main">
  <div class="footer-brand"><img src="imgs/logo.webp" alt=""><div><b>SHIELD FORCE RP</b><p>مدينة تُكتب فيها القصص بالمواقف، والاختيارات تصنع الفرق.</p></div></div>
  <div><h3>استكشف</h3><a href="index.html">الرئيسية</a><a href="index.html#team">الطاقم</a><a href="rules.html">القوانين</a><a href="gallery.html">المعرض</a><a href="store.html">المتجر</a></div>
  <div><h3>المجتمع</h3><a href="${D.main}" target="_blank" rel="noopener noreferrer">الديسكورد الرسمي ↗</a><a href="${D.police}" target="_blank" rel="noopener noreferrer">ديسكورد الشرطة ↗</a><a href="${D.gangs}" target="_blank" rel="noopener noreferrer">ديسكورد العصابات ↗</a></div>
 </div>
 <div class="footer-bottom"><span>© <span id="year"></span> Shield Force RP. جميع الحقوق محفوظة.</span><span>BUILT FOR THE CITY.</span></div>`;
document.querySelector("#year")?.append(String(new Date().getFullYear()));
const toggle=document.querySelector(".menu-toggle");
toggle?.addEventListener("click",()=>{
 const open=toggle.getAttribute("aria-expanded")==="true";
 toggle.setAttribute("aria-expanded",String(!open));
 document.querySelector(".main-nav")?.classList.toggle("is-open",!open);
 document.body.classList.toggle("menu-open",!open);
});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>{
 document.querySelector(".main-nav")?.classList.remove("is-open");
 toggle?.setAttribute("aria-expanded","false");
 document.body.classList.remove("menu-open");
}));

const heroImages=["imgs/city/1.jpg", "imgs/city/2.jpg", "imgs/city/3.jpg", "imgs/gangs/1.jpg", "imgs/gangs/10.jpg", "imgs/gangs/2.jpg", "imgs/gangs/3.jpg", "imgs/gangs/4.jpg", "imgs/gangs/5.jpg", "imgs/gangs/6.jpg", "imgs/gangs/7.jpg", "imgs/gangs/8.jpg", "imgs/gangs/9.jpg", "imgs/police/1.jpg", "imgs/police/10.jpg", "imgs/police/2.jpg", "imgs/police/3.jpg", "imgs/police/4.jpg", "imgs/police/5.jpg", "imgs/police/6.jpg", "imgs/police/7.jpg", "imgs/police/8.jpg", "imgs/police/9.jpg"];
const heroRoot=document.querySelector("#hero-slideshow");if(heroRoot){const layers=[...heroRoot.querySelectorAll(".hero-slide")];let current=0,active=0;const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;const rotate=()=>{const next=(current+1)%heroImages.length,target=1-active;layers[target].style.backgroundImage=`url("${heroImages[next]}")`;layers[target].classList.add("is-active");layers[active].classList.remove("is-active");current=next;active=target;const counter=document.querySelector(".hero-index span");if(counter)counter.textContent=String(current+1).padStart(2,"0");const preload=new Image();preload.src=heroImages[(current+1)%heroImages.length];};if(!reduced)window.setInterval(rotate,6500);}

const progress=document.querySelector(".scroll-progress");
const topBtn=document.querySelector(".back-top");
function updateScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;
 if(progress) progress.style.transform=`scaleX(${max>0?scrollY/max:0})`;
 document.body.classList.toggle("header-scrolled",scrollY>18);
 topBtn?.classList.toggle("visible",scrollY>500);
}
addEventListener("scroll",updateScroll,{passive:true}); updateScroll();
topBtn?.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
const revealObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries=>{
 entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("revealed");revealObserver.unobserve(e.target)}});
},{threshold:.12}) : null;
document.querySelectorAll("[data-reveal]").forEach(el=>revealObserver?revealObserver.observe(el):el.classList.add("revealed"));
