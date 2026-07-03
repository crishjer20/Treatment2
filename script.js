const STORAGE_KEY = "data-buku-perpusku";

function ambilData() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function simpanData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function formatTanggal(tanggal) {
    const bulan = [
        "Januari",
        "Februari",
        "Maret",
        "April",
        "Mei",
        "Juni",
        "Juli",
        "Agustus",
        "September",
        "Oktober",
        "November",
        "Desember"
    ];

    const bagian = tanggal.split("-");
    const tahun = bagian[0];
    const namaBulan = bulan[Number(bagian[1]) - 1];
    const hari = Number(bagian[2]);

    return hari + " " + namaBulan + " " + tahun;
}

function jalankanForm() {
    const form = document.getElementById("formPinjam");

    if (!form) {
        return;
    }

    const pesanError = document.getElementById("pesanError");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const nim = document.getElementById("nim").value.trim();
        const judul = document.getElementById("judul").value.trim();
        const kategori = document.getElementById("kategori").value;
        const tanggal = document.getElementById("tanggal").value;
        const keterangan = document.getElementById("keterangan").value.trim();

        if (nama === "" || nim === "" || judul === "" || kategori === "" || tanggal === "" || keterangan === "") {
            pesanError.textContent = "Semua data wajib diisi.";
            return;
        }

        if (isNaN(nim)) {
            pesanError.textContent = "NIM harus berupa angka.";
            return;
        }

        const dataBaru = {
            id: Date.now(),
            nama: nama,
            nim: nim,
            judul: judul,
            kategori: kategori,
            tanggal: tanggal,
            keterangan: keterangan
        };

        const semuaData = ambilData();
        semuaData.push(dataBaru);
        simpanData(semuaData);

        alert("Data peminjaman berhasil disimpan.");
        form.reset();
        window.location.href = "data.html";
    });
}

function tampilkanData() {
    const isiTabel = document.getElementById("isiTabel");

    if (!isiTabel) {
        return;
    }

    const jumlahData = document.getElementById("jumlahData");
    const dataKosong = document.getElementById("dataKosong");
    const hapusSemua = document.getElementById("hapusSemua");

    const semuaData = ambilData();

    isiTabel.innerHTML = "";
    jumlahData.textContent = semuaData.length + " data peminjaman";

    if (semuaData.length === 0) {
        dataKosong.style.display = "block";
        hapusSemua.style.display = "none";
        return;
    }

    dataKosong.style.display = "none";
    hapusSemua.style.display = "inline-block";

    semuaData.forEach(function(item, index) {
        const baris = document.createElement("tr");

        baris.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>${item.nim}</td>
            <td>${item.judul}</td>
            <td>${item.kategori}</td>
            <td>${formatTanggal(item.tanggal)}</td>
            <td>${item.keterangan}</td>
            <td>
                <button class="btn-delete" onclick="hapusData(${item.id})">Hapus</button>
            </td>
        `;

        isiTabel.appendChild(baris);
    });
}

function hapusData(id) {
    const yakin = confirm("Yakin ingin menghapus data ini?");

    if (!yakin) {
        return;
    }

    let semuaData = ambilData();

    semuaData = semuaData.filter(function(item) {
        return item.id !== id;
    });

    simpanData(semuaData);
    tampilkanData();
}

function jalankanHapusSemua() {
    const tombol = document.getElementById("hapusSemua");

    if (!tombol) {
        return;
    }

    tombol.addEventListener("click", function() {
        const yakin = confirm("Yakin ingin menghapus semua data?");

        if (!yakin) {
            return;
        }

        localStorage.removeItem(STORAGE_KEY);
        tampilkanData();
    });
}

document.addEventListener("DOMContentLoaded", function() {
    jalankanForm();
    tampilkanData();
    jalankanHapusSemua();
});