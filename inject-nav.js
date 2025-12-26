const fs = require("fs");
const path = require("path");

const materiFolder = path.join(__dirname, "materi");
const files = fs.readdirSync(materiFolder)
    .filter(f => f.match(/pertemuan\d+\.html/))
    .sort((a,b)=>parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/)));

files.forEach((file, index)=>{
    let nomor = index + 1;
    let fullPath = path.join(materiFolder, file);
    let html = fs.readFileSync(fullPath, "utf8");

    // Cek agar tidak dobel inject jika script sudah pernah ditambah
    if(html.includes("nav-btn") || html.includes("prev-link-btn")) return;

    const nav = `
<!-- AUTO GENERATED NAVIGATION BUTTON -->
<div class="nav-materi">
    ${nomor > 1 ? `<button onclick="location.href='pertemuan${nomor-1}.html'" class="nav-btn">← Pertemuan Sebelumnya</button>` : ''}
    ${nomor < files.length ? `<button onclick="location.href='pertemuan${nomor+1}.html'" class="nav-btn">Pertemuan Selanjutnya →</button>` : ''}
</div>

<script>
document.addEventListener("DOMContentLoaded", ()=>{
    document.body.classList.add("with-nav");
});
</script>

<style>
.nav-materi{
    display:flex;
    justify-content:space-between;
    gap:10px;
    margin-top:40px;
}
.nav-btn{
    padding:10px 18px;
    font-size:15px;
    border:none;
    border-radius:6px;
    cursor:pointer;
    background:var(--accent-color,#007bff);
    color:white;
    transition:0.3s;
}
.nav-btn:hover{
    opacity:0.85;
}
</style>
<!-- END NAV BTN -->
`;

    // Inject sebelum tag penutup body
    html = html.replace("</body>", nav + "\n</body>");
    fs.writeFileSync(fullPath, html, "utf8");

    console.log(`✔ Inject tombol nav → ${file}`);
});

console.log("\nSELESAI! Silakan buka ulang file pertemuan untuk cek tombol navigasi.");

