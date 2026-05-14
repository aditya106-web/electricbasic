// Database User
const users = [
    {id: "260217", pass: "260217"},
    {id: "170025", pass: "170025"},
    {id: "120154", pass: "120154"},
    {id: "260213", pass: "260213"},
    {id: "260214", pass: "260214"},
    {id: "260216", pass: "260216"}
];

// Initialize Storage (Simulasi Cloud)
let EBOL_STORAGE = JSON.parse(localStorage.getItem('ebol_data')) || [];

function login() {
    const idInput = document.getElementById('userid').value;
    const passInput = document.getElementById('password').value;
    const errorMsg = document.getElementById('login-error');

    const user = users.find(u => u.id === idInput && u.pass === passInput);

    if (user) {
        document.getElementById('login-screen').classList.add('hidden');
        document.getElementById('main-app').classList.remove('hidden');
        renderData();
    } else {
        errorMsg.innerText = "ID atau Password Salah!";
    }
}

function logout() {
    location.reload();
}

function saveData() {
    const name = document.getElementById('itemName').value;
    const category = document.getElementById('category').value;
    const aircraft = document.getElementById('aircraft').value;
    const frame = document.getElementById('frameLoc').value;
    const stringer = document.getElementById('stringerLoc').value;
    const drawing = document.getElementById('refDrawing').value;
    const imageInput = document.getElementById('imageUpload');

    if (!name || !frame) return alert("Mohon isi Nama dan Frame Location");

    const reader = new FileReader();
    reader.onload = function(e) {
        const newData = {
            id: Date.now(),
            name, category, aircraft, frame, stringer, drawing,
            image: e.target.result
        };

        EBOL_STORAGE.push(newData);
        localStorage.setItem('ebol_data', JSON.stringify(EBOL_STORAGE));
        renderData();
        clearForm();
    };

    if (imageInput.files[0]) {
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        // Jika tidak ada gambar
        const newData = {
            id: Date.now(),
            name, category, aircraft, frame, stringer, drawing,
            image: "https://via.placeholder.com/150?text=No+Image"
        };
        EBOL_STORAGE.push(newData);
        localStorage.setItem('ebol_data', JSON.stringify(EBOL_STORAGE));
        renderData();
        clearForm();
    }
}

function renderData(dataToRender = EBOL_STORAGE) {
    const container = document.getElementById('storage-container');
    container.innerHTML = "";

    dataToRender.forEach(item => {
        container.innerHTML += `
            <div class="card">
                <img src="${item.image}" onclick="openImage('${item.image}')">
                <h4>${item.name}</h4>
                <p><strong>Category:</strong> ${item.category} | <strong>Type:</strong> ${item.aircraft}</p>
                <p><strong>Frame:</strong> ${item.frame}</p>
                <p><strong>Stringer:</strong> ${item.stringer}</p>
                <p><small>Ref: ${item.drawing}</small></p>
            </div>
        `;
    });
}

function filterData() {
    const searchTerm = document.getElementById('searchBar').value.toLowerCase();
    const typeTerm = document.getElementById('filterType').value;

    const filtered = EBOL_STORAGE.filter(item => {
        const matchSearch = item.name.toLowerCase().includes(searchTerm) || 
                            item.frame.toLowerCase().includes(searchTerm);
        const matchType = typeTerm === "All" || item.aircraft === typeTerm;
        return matchSearch && matchType;
    });

    renderData(filtered);
}

function openImage(src) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('imgFull');
    modal.style.display = "block";
    modalImg.src = src;
}

function closeModal() {
    document.getElementById('imageModal').style.display = "none";
}

function clearForm() {
    document.querySelectorAll('.form-grid input').forEach(i => i.value = "");
}