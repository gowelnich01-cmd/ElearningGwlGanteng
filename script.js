form.addEventListener("submit", function(e) {
  e.preventDefault(); // ⛔ INI PENTING BANGET

  // lanjut fetch di sini
});
const form = document.getElementById("quizForm");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // ⛔ biar gak reload

  const data = {
    user: document.getElementById("nama").value,
    email: document.getElementById("email").value,
    nilai: 100 // contoh, nanti ambil dari hasil quiz kamu
  };

  // 🔥 INI YANG KAMU KASIH
  fetch("http://localhost:3000/kirim", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then(res => res.text())
  .then(res => {
    alert("✅ Hasil berhasil dikirim ke admin!");
  })
  .catch(err => {
    alert("❌ Gagal kirim!");
  });

});