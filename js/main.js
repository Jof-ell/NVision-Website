document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    // buat navigasi antar page
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if(href === currentPath) {
            link.classList.add('active');
        }else {
            link.classList.remove('active');
        }
    });

    // buat button "+" di product biar nyambung ke order pas dipencet
    const addButtons = document.querySelectorAll('.grid-container .card .add-btn');
    if(addButtons.length > 0 && currentPath === 'product.html') {
        addButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const card = e.target.closest('.card');
                const nama = card.querySelector('h3').textContent;
                const harga = card.querySelector('.price').textContent;
                const gambar = card.querySelector('.card-img img').getAttribute('src');

                localStorage.setItem('checkoutNama', nama);
                localStorage.setItem('checkoutHarga', harga);
                localStorage.setItem('checkoutGambar', gambar);

                window.location.href='order.html';
            });
        });
    }

    // Get element dari produk di product page biar kebawa di order page
    if(currentPath === 'order.html'||document.getElementById('order-title')) {
         const orderImg = document.getElementById('order-img');
         const orderTitle = document.getElementById('order-title');
         const orderPrice = document.getElementById('order-price');
         const namaBarang = localStorage.getItem('checkoutNama');
         const hargaBarang = localStorage.getItem('checkoutHarga');
         const gambarBarang = localStorage.getItem('checkoutGambar');

        if(namaBarang && hargaBarang && gambarBarang) {
            if(orderImg)orderImg.src = gambarBarang;
            if(orderTitle)orderTitle.textContent = namaBarang;
            if(orderPrice)orderPrice.textContent = hargaBarang;
        }
    }
    // Validasi buat data order
    const orderForm = document.querySelector('.side-form form');
    if(orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const payment = document.querySelector('input[name="payment"]:checked');

            if(!name||!email||!payment) {
                alert('Please fill Name, Email, and Choose Payment Method!');
                return;
            }

            const produkNama=localStorage.getItem('checkoutNama')||"Produk";

            alert(`Thank you for your order!`);
            localStorage.removeItem('checkoutNama');
            localStorage.removeItem('checkoutHarga');
            localStorage.removeItem('checkoutGambar');
            window.location.href = 'index.html';
        });
    }
    // Redeem poin buat reward page
    if(currentPath === 'reward.html') {
        const rewardButtons = document.querySelectorAll('.card .add-btn');
        rewardButtons.forEach(btn => {
            btn.addEventListener('click', () => {
            const rewardName = btn.parentElement.querySelector('h3').textContent;
            const points = btn.parentElement.querySelector('.price').textContent;
            const konfirmasi = confirm(`Are you sure want to redeem ${rewardName} for ${points}?`);
            if(konfirmasi) {
                alert(`Redeem Success!`);
            }
        });
    });
}
});