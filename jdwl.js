// Data Jadwal Latihan
const schedules = [
    { hari: 'Senin', jam: '16:00 - 18:00', fokus: 'Footwork & Fisik', status: 'Aktif' },
    { hari: 'Selasa', jam: '19:00 - 21:00', fokus: 'Drilling Smash', status: 'Aktif' },
    { hari: 'Rabu', jam: 'Libur', fokus: '-', status: 'Libur' },
    { hari: 'Kamis', jam: '16:00 - 18:00', fokus: 'Netting & Control',  status: 'Aktif' },
    { hari: 'Jumat', jam: '19:00 - 21:00', fokus: 'Defense Strategy',  status: 'Aktif' },
    { hari: 'Sabtu', jam: '08:00 - 11:00', fokus: 'Sparring Game', status: 'Aktif' },
    { hari: 'Minggu', jam: 'Libur', fokus: '-', status: 'Libur' }
];

function loadSchedule() {
    const tableBody = document.getElementById('trainingSchedule');
    let html = '';

    schedules.forEach(item => {
        const statusClass = item.status === 'Aktif' ? 'text-success' : 'text-danger';
        const badgeClass = item.kategori === 'Prestasi' ? 'bg-warning text-dark' : 'bg-info text-dark';

        html += `
            <tr>
                <td class="fw-bold">${item.hari}</td>
                <td>${item.jam}</td>
                <td>${item.fokus}</td>

                <td class="${statusClass} fw-bold">${item.status}</td>
            </tr>
        `;
    });

    tableBody.innerHTML = html;
}

// Jalankan fungsi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    loadSchedule();
    
    // Set bulan saat ini secara otomatis
    const options = { month: 'long', year: 'numeric' };
    document.getElementById('currentDate').innerText = new Date().toLocaleDateString('id-ID', options);
});



 

    