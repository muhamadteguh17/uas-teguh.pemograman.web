const fs = require("fs");
const path = require("path");

// folder materi
const folder = "./materi";

// ambil semua file html pertemuan
fs.readdirSync(folder).forEach(file => {
    if(file.startsWith("pertemuan") && file.endsWith(".html")){

        let filePath = path.join(folder, file);
        let content = fs.readFileSync(filePath, "utf8");

        // HTML tombol + script navigasi
        const injectCode = `
        <div class="nav-materi">
            <button id="prev-link-btn" class="nav-btn">← Pertemuan Sebelumnya</button>
            <button id="next-link-btn" class="nav-btn">Pertemuan Selanjutnya →</button>
        </div>

        <script>
            let current = parseInt(location.pathname.match(/\\d+/));
            const prevBtn = document.getElementById("prev-link-btn");
            const nextBtn = document.getElementById("next-link-btn");

            if(current > 1){
                prevBtn.onclick = ()=>location.href=\`pertemuan\${current-1}.html\`;
            } else prevBtn.style.display="none";

            if(current < 21){
                nextBtn.onclick = ()=>location.href=\`pertemuan\${current+1}.html\`;
            } else nextBtn.style.display="none";
        </script>
        `;

        // sisipkan tepat sebelum </main> atau sebelum </body>
        let newContent = content.replace("</main>", injectCode + "\n</main>");

        fs.writeFileSync(filePath, newContent, "utf8");
        console.log("✔ Navigasi ditambahkan ke " + file);
    }
});

console.log("\nSelesai! Semua halaman sudah ada tombol navigasi.");
