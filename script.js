function scrollKeKontak() {
    document.getElementById("kontak").scrollIntoView({ behavior: "smooth" });
}

const statistik = {
    proyek: 3,
    klien: 2,
    pengalaman: "1 Tahun",
    kepuasan: "90%"
};

document.getElementById("statistik").innerHTML = `
    Total Proyek: ${statistik.proyek}<br>
    Klien Puas: ${statistik.klien}<br>
    Pengalaman: ${statistik.pengalaman}<br>
    Tingkat Kepuasan: ${statistik.kepuasan}
`;

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("notif").innerText =
        "Pesan berhasil dikirim. Terima kasih!";
    this.reset();
});
