// === NAVIGATION GENERATOR === //
const links = [
    "pertemuan1.html","pertemuan2.html","pertemuan3.html","pertemuan4.html","pertemuan5.html",
    "pertemuan6.html","pertemuan7.html","pertemuan8.html","pertemuan9.html","pertemuan10.html",
    "pertemuan11.html","pertemuan12.html","pertemuan13.html","pertemuan14.html","pertemuan15.html",
    "pertemuan16.html","pertemuan17.html","pertemuan18.html","pertemuan19.html","pertemuan20.html",
    "pertemuan21.html"
];

function generateNav(){
    if (window.location.pathname.includes("index.html")) return;

    const container = document.createElement("div");
    container.className = "nav-prev-next";

    let current = parseInt(location.pathname.match(/\d+/));

    if(current > 1){
        const prev = document.createElement("a");
        prev.href = `pertemuan${current-1}.html`;
        prev.className = "nav-btn";
        prev.textContent = "← Pertemuan Sebelumnya";
        container.appendChild(prev);
    }

    if(current < links.length){
        const next = document.createElement("a");
        next.href = `pertemuan${current+1}.html`;
        next.className = "nav-btn";
        next.textContent = "Pertemuan Selanjutnya →";
        container.appendChild(next);
    }

    document.body.appendChild(container);
}


// === LIST MATERI DI INDEX.HTML === //
function generateMateriList(){
    const list = document.getElementById("materi-list");
    if(!list) return;

    links.forEach((l,i)=>{
        const item = document.createElement("li");
        item.innerHTML = `<a href="materi/${l}">Pertemuan ${i+1}</a>`; // ← SUDAH DIBENERIN
        list.appendChild(item);
    });
}

// === Scroll Animation === //
function revealOnScroll(){
    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el=>{
        const pos = el.getBoundingClientRect().top;
        if(pos < window.innerHeight - 100) el.classList.add('show');
    });
}

window.addEventListener('scroll', revealOnScroll);


// === INIT WEBSITE === //
window.addEventListener('DOMContentLoaded', ()=> {
    // generateNav(); // dimatikan, nav pakai HTML manual
    generateMateriList();
    revealOnScroll();


    // Theme Toggle
    let toggleBtn = document.getElementById("theme-toggle");
    if(toggleBtn){
        toggleBtn.addEventListener("click", ()=>{
            document.body.classList.toggle("dark-mode");
            localStorage.setItem("theme" , document.body.classList.contains("dark-mode") ? "dark" : "light");
        });
    }

    if(localStorage.getItem("theme") === "dark"){
        document.body.classList.add("dark-mode");
    }
});
