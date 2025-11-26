async function loadMedicines() {
    const listContainer = document.getElementById('medicine-list');
    
    try {
        const response = await fetch('http://localhost:8000/medicines');
        const data = await response.json();

        // Clear "Loading..." text
        listContainer.innerHTML = '';

        // Loop through the list
        data.medicines.forEach(med => {
                        
            let displayName = med.name;
            let displayPrice = med.price;

            // 1. Fix missing name
            if (!displayName) {
                displayName = "Unknown Medicine"; 
            }

            // 2. Fix missing price (null)
            if (displayPrice === null) {
                displayPrice = "Contact for pricing";
            } else {
                displayPrice = "£" + displayPrice;
            }

            const card = document.createElement('div');
            card.className = 'medicine-card'; // Will style this class in CSS
            card.innerHTML = `
                <h3>${displayName}</h3>
                <p>Price: ${displayPrice}</p>
                <button onclick="deleteMedicine('${med.name}')" style="background:red; font-size:0.8rem">Delete</button>
            `;

            listContainer.appendChild(card);
        });

    } catch (error) {
        console.error('Error:', error);
        listContainer.innerHTML = '<p style="color:red">Failed to load data. Is the backend server running?</p>';
    }
}

async function createMedicine() {
    // 1. Get user input
    const nameInput = document.getElementById('med-name');
    const priceInput = document.getElementById('med-price');
    const nameValue = nameInput.value;
    const priceValue = priceInput.value;

    if (!nameValue || !priceValue) {
        alert("Please enter both a name and a price.");
        return;
    }

    // 2. Wrap it in "FormData" (Required by Python backend)
    const formData = new FormData();
    formData.append('name', nameValue);
    formData.append('price', priceValue);

    // 3. Send to backend
    await fetch('http://localhost:8000/create', {
        method: 'POST',
        body: formData
    });

    // 4. Refresh the list to show the new item immediately
    loadMedicines();

    // 5. Clear the inputs
    nameInput.value = '';
    priceInput.value = '';
}

// Extra: Delete function to make testing easier
async function deleteMedicine(name) {
    const formData = new FormData();
    formData.append('name', name);

    await fetch('http://localhost:8000/delete', {
        method: 'DELETE',
        body: formData
    });
    loadMedicines();
}

loadMedicines();