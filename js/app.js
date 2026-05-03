const API_URL = 'https://jsonplaceholder.typicode.com/users';
let allContacts = []; // Local state for search/filtering

async function fetchContacts() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch data');
        const data = await response.json();
        
        allContacts = data.map(user => ({
            id: user.id,
            name: user.name,
            phone: user.phone
        }));
        renderContacts(allContacts);
    } catch (error) {
        console.error('Error:', error);
        alert('Error loading contacts. Check console.');
    }
}
function renderContacts(contacts) {
    const list = document.getElementById('contact-list');
    list.innerHTML = '';
    contacts.forEach(c => {
        list.innerHTML += `
            <tr>
                <td>${c.name}</td>
                <td>${c.phone}</td>
                <td>
                    <button class="edit-btn" onclick="editContact(${c.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteContact(${c.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}
async function handleSave() {
    const id = document.getElementById('contact-id').value;
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;

    if (!name || !phone) return alert('Please fill in all fields');

    const contactData = { name, phone };

    try {
        if (id) {
            const res = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                body: JSON.stringify(contactData),
                headers: { 'Content-type': 'application/json' }
            });
            if (res.ok) alert('Updated successfully (Mock)');
        } else {
            const res = await fetch(API_URL, {
                method: 'POST',
                body: JSON.stringify(contactData),
                headers: { 'Content-type': 'application/json' }
            });
            if (res.ok) alert('Added successfully (Mock)');
        }
        clearForm();
        fetchContacts();
    } catch (err) {
        alert('Error saving contact');
    }
}

async function deleteContact(id) {
    if (!confirm('Are you sure?')) return;
    try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (res.ok) {
            allContacts = allContacts.filter(c => c.id !== id);
            renderContacts(allContacts);
            alert('Deleted successfully');
        }
    } catch (err) {
        alert('Error deleting');
    }
}

function searchContacts() {
    const term = document.getElementById('search').value.toLowerCase();
    const filtered = allContacts.filter(c => 
        c.name.toLowerCase().includes(term) || c.phone.includes(term)
    );
    renderContacts(filtered);
}
function editContact(id) {
    const contact = allContacts.find(c => c.id === id);
    document.getElementById('contact-id').value = contact.id;
    document.getElementById('name').value = contact.name;
    document.getElementById('phone').value = contact.phone;
    document.getElementById('save-btn').innerText = 'Update Contact';
}

function clearForm() {
    document.getElementById('contact-id').value = '';
    document.getElementById('name').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('save-btn').innerText = 'Add Contact';
}

fetchContacts();