// 1. Array loo isticmaalayo keydinta tigidhada (Requirement)
let tickets = [];

function bookTicket() {
    const matchInput = document.getElementById('match-name');
    const qualitySelect = document.getElementById('seat-quality');
    const qtyInput = document.getElementById('ticket-qty');
    const errorMsg = document.getElementById('error-msg');

    // 2. Input Validation (Requirement)
    if (matchInput.value.trim() === "" || qualitySelect.value === "" || qtyInput.value <= 0) {
        errorMsg.style.display = "block";
        return;
    }
    errorMsg.style.display = "none";

    // 3. Object for ticket data (Requirement)
    const newTicket = {
        id: Date.now(),
        match: matchInput.value,
        quality: qualitySelect.options[qualitySelect.selectedIndex].text,
        price: parseFloat(qualitySelect.value),
        quantity: parseInt(qtyInput.value),
        subTotal: parseFloat(qualitySelect.value) * parseInt(qtyInput.value)
    };

    tickets.push(newTicket);
    
    // Nadiifi meelaha wax laga qoro
    matchInput.value = "";
    qualitySelect.value = "";
    qtyInput.value = "";

    updateTicketUI();
}

// 4. DOM Manipulation & Dynamic Updates (Requirement)
function updateTicketUI() {
    const list = document.getElementById('ticket-list');
    const totalDisplay = document.getElementById('total-price');
    
    list.innerHTML = ""; // Nadiifi liiska hore
    let grandTotal = 0;

    tickets.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div>
                <strong>${item.match}</strong> <br>
                <small>${item.quality} (${item.quantity} xabob)</small>
            </div>
            <b>$${item.subTotal.toFixed(2)}</b>
        `;
        list.appendChild(li);
        grandTotal += item.subTotal;
    });

    totalDisplay.innerText = grandTotal.toFixed(2);
}