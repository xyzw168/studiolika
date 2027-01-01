// Pasang Studiolika sebagai aplikasi. Chrome dan Edge memberi tombol sendiri; Safari lewat menu Bagikan.
let offer = null;
const waiting = new Set();

addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; waiting.forEach(paint => paint()); });
addEventListener('appinstalled', () => { offer = null; waiting.forEach(paint => paint()); });

const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;

export function installPanel(box) {
  const paint = () => {
    box.innerHTML = `<h2>Aplikasi Studiolika</h2>${installed() ? '<p>Sudah terpasang di perangkat ini.</p>' : offer
      ? '<p>Pasang ke layar utama. Bisa dibuka seperti aplikasi dan jalan tanpa internet.</p><button type="button" class="pill solid">Pasang aplikasi</button>'
      : `<p>Bisa dipasang seperti aplikasi, tanpa toko aplikasi.</p><ul>
          <li><strong>Android (Chrome):</strong> menu titik tiga, lalu Instal aplikasi.</li>
          <li><strong>iPhone (Safari):</strong> tombol Bagikan, lalu Tambah ke Layar Utama.</li>
          <li><strong>Laptop (Chrome atau Edge):</strong> ikon pasang di ujung kolom alamat.</li></ul>`}`;
    box.querySelector('button')?.addEventListener('click', async () => {
      await offer.prompt();
      offer = null;
      paint();
    });
  };
  waiting.add(paint);
  paint();
}
