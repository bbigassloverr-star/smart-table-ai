
const TABLES = ["T1", "T2", "T3", "T4", "T5", "T6"];

async function updateTables() {
    try {
        const response = await fetch("/api/status", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("ไม่สามารถโหลดสถานะโต๊ะได้");
        }

        const data = await response.json();
        let freeCount = 0;

        for (const table of TABLES) {
            const el = document.getElementById(table);

            if (!el) {
                console.error("ไม่พบโต๊ะ:", table);
                continue;
            }

            const status = data[table];

            if (status !== "free" && status !== "occupied") {
                continue;
            }

            el.classList.remove("free", "occupied");
            el.classList.add(status);

            el.querySelector("p").textContent =
                status === "free" ? "ว่าง" : "มีคนนั่ง";

            if (status === "free") {
                freeCount++;
            }
        }

        document.getElementById("freeCount").textContent = freeCount;

    } catch (error) {
        console.error("Update tables error:", error);
    }
}

// โหลดสถานะครั้งแรก
updateTables();

// ตรวจสอบสถานะใหม่ทุก 3 วินาที
setInterval(updateTables, 3000);
