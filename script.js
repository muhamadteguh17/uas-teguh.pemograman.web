/* =============================
    GLOBAL WEBSITE SCRIPT
    (Prev/Next Nav + TOC + Scroll + Dark Mode)
=============================*/

// 1. NAVIGASI PREV / NEXT PERTEMUAN
document.addEventListener("DOMContentLoaded", () => {
    let current = parseInt(location.pathname.match(/\d+/));

    if(!isNaN(current)) {
        const navBox = document.createElement("div");
        navBox.className = "nav-materi";

        if(current > 1){
            let prev = document.createElement("button");
            prev.innerText = "← Pertemuan Sebelumnya";
            prev.className = "nav-btn";
            prev.onclick = ()=>location.href=`pertemuan${current-1}.html`;
            navBox.appendChild(prev);
        }

        if(current < 21){
            let next = document.createElement("button");
            next.innerText = "Pertemuan Selanjutnya →";
            next.className = "nav-btn";
            next.onclick = ()=>location.href=`pertemuan${current+1}.html`;
            navBox.appendChild(next);
        }

        document.body.appendChild(navBox);
    }
});


// 2. AUTO TOC (Daftar Isi per halaman)
document.addEventListener("DOMContentLoaded", ()=>{
    let content = document.querySelector("main");
    if(!content) return;

    let headings = content.querySelectorAll("h2, h3");

    if(headings.length > 1){
        let toc = document.createElement("div");
        toc.className = "toc-box";
        toc.innerHTML = "<h3>Daftar Isi</h3>";
        let ul = document.createElement("ul");

        headings.forEach((h,i)=>{
            let id = "section-"+i;
            h.id = id;

            let li = document.createElement("li");
            li.innerHTML = `<a href="#${id}">${h.innerText}</a>`;
            ul.appendChild(li);
        });

        toc.appendChild(ul);
        content.prepend(toc);
    }
});


// 3. SCROLL ANIMATION
const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting) entry.target.classList.add("show");
    });
});

document.addEventListener("DOMContentLoaded", ()=>{
    document.querySelectorAll("p, h2, h3, li, img").forEach(el=>{
        el.classList.add("fade-in");
        observer.observe(el);
    });
});


// 4. DARK MODE GLOBAL
document.addEventListener("DOMContentLoaded", ()=>{
    const savedTheme = localStorage.getItem("theme");
    if(savedTheme) document.documentElement.classList.toggle("dark", savedTheme==="dark");

    const toggle = document.getElementById("dark-toggle");
    if(toggle){
        toggle.onclick = ()=>{
            document.documentElement.classList.toggle("dark");
            localStorage.setItem("theme",
                document.documentElement.classList.contains("dark") ? "dark" : "light"
            );
        }
    }
});
