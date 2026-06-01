document.addEventListener('DOMContentLoaded', function() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"][data-price]');
    const totalSpan = document.getElementById('total');

    function updateTotal() {
        let total = 0;
        checkboxes.forEach(cb => {
            if (cb.checked) {
                total += parseFloat(cb.dataset.price);
            }
        });
        if (totalSpan) totalSpan.textContent = total.toFixed(2);
    }

    checkboxes.forEach(cb => {
        cb.addEventListener('change', updateTotal);
    });
});

function showCart() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"][data-price]');
    let selectedItems = [];
    let total = 0;

    checkboxes.forEach(cb => {
        if (cb.checked) {
            const label = document.querySelector(`label[for="${cb.id}"]`).textContent;
            selectedItems.push(label);
            total += parseFloat(cb.dataset.price);
        }
    });

    if (selectedItems.length === 0) {
        alert('No items selected. Please select products to buy.');
        return;
    }

    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalP = document.getElementById('cartTotal');

    cartItemsDiv.innerHTML = '<ul>' + selectedItems.map(item => `<li>${item}</li>`).join('') + '</ul>';
    cartTotalP.textContent = `Total: $${total.toFixed(2)}`;

    document.getElementById('cartModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('cartModal').style.display = 'none';
}

function confirmPurchase() {
    alert('Thank you for your purchase! Your order has been placed.');
    // Reset checkboxes
    const checkboxes = document.querySelectorAll('input[type="checkbox"][data-price]');
    checkboxes.forEach(cb => cb.checked = false);
    closeModal();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}