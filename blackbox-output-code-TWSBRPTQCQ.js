document.getElementById('sorryButton').addEventListener('click', function() {
    document.getElementById('message').style.display = 'block';
});

// Fungsi untuk membuka kado
document.getElementById('gift').addEventListener('click', function() {
    document.getElementById('giftContainer').style.display = 'none';
    document.getElementById('flowers').style.display = 'block';
});