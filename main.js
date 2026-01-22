function updatePrice() {
    const partySizePrice = parseFloat(document.getElementById('partySize').value) || 0;
    const ingredientPrice = parseFloat(document.getElementById('ingredients').value) || 0;
    
    const total = partySizePrice + ingredientPrice;
    
    document.getElementById('displayPrice').innerText = "$" + total.toFixed(2);
}

// Form Submission handling
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Thank you for choosing Chefeata! We will contact you shortly to confirm your chef.");
});