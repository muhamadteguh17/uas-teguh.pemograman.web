const fs = require("fs");
const path = require("path");

const dir = "./materi";

// regex blok yang akan dihapus (script, style, nav-materi lama)
const removePattern = /<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<div class="nav-materi"[\s\S]*?<\/div>/gi;

fs.readdirSync(dir).forEach(file => {
    if(file.endsWith(".html")) {
        let filePath = path.join(dir, file);
        let html = fs.readFileSync(filePath, "utf8");

        // hapus bagian lama
        let cleaned = html.replace(removePattern, "");

        // pastikan script global disisipkan sebelum </body>
        if(!cleaned.includes('<script src="../script.js"></script>')){
            cleaned = cleaned.replace(
                "</body>",
                `\n<script src="../script.js"></script>\n</body>`
            );
        }

        fs.writeFileSync(filePath, cleaned, "utf8");
        console.log("✔ Dibersihkan →", file);
    }
});

console.log("\n=== Semua halaman materi berhasil dibersihkan ===");
console.log("Silakan cek salah satu file untuk memastikan 👍");
