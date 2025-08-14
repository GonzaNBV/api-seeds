document.addEventListener('DOMContentLoaded', () => {
    const catalogListContainer = document.getElementById('catalog-list-container');
    const createForm = document.getElementById('create-form');
    const toggleFormBtn = document.getElementById('toggle-form-btn');
    const formContainer = document.querySelector('.form-container');

    const fetchAndRenderSeeds = async () => {
        try {
            const response = await fetch('/api/seeds');
            const seeds = await response.json();
            
            catalogListContainer.innerHTML = '';
            
            if (seeds.length === 0) {
                catalogListContainer.innerHTML = '<p class="info-message">No hay semillas en el catálogo. ¡Crea la primera!</p>';
            }

            seeds.forEach(seed => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.onclick = () => {
                    window.location.href = `/seed-detail.html?id=${seed._id}`;
                };
                const shortId = seed._id.slice(-6).toUpperCase();
                card.innerHTML = `
                    <div class="product-image">
                        <img src="${seed.imagen || 'https://via.placeholder.com/200x200/eee/888?text=4x4'}" alt="${seed.nombre}">
                    </div>
                    <div class="product-content">
                        <div class="product-text">
                            <h2 class="product-title">${seed.nombre}</h2>
                            <p class="product-subtitle">Siembra vida, cosecha esperanza.</p>
                            <p class="product-description">${seed.descripcion || 'Descripción no disponible.'}</p>
                        </div>
                        <div class="product-details-table-container">
                            <table class="product-details-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>CLIMA IDEAL</th>
                                        <th>ÉPOCA</th>
                                        <th>PRECIO</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>${shortId}</td>
                                        <td>${seed.climaIdeal}</td>
                                        <td>${seed.epocaSiembra || 'N/A'}</td>
                                        <td>$${seed.precio.toLocaleString()}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                catalogListContainer.appendChild(card);
            });

        } catch (error) {
            console.error('Error al cargar semillas:', error);
            catalogListContainer.innerHTML = '<p class="info-message error">Error al cargar el catálogo.</p>';
        }
    };

    toggleFormBtn.addEventListener('click', () => {
        formContainer.classList.toggle('hidden');
    });

    createForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const newSeed = {
            nombre: document.getElementById('nombre').value,
            climaIdeal: document.getElementById('climaIdeal').value,
            tiempoGerminacion: document.getElementById('tiempoGerminacion').value,
            precio: document.getElementById('precio').value,
            stock: document.getElementById('stock').value,
            profundidadSiembra: document.getElementById('profundidadSiembra').value,
            epocaSiembra: document.getElementById('epocaSiembra').value,
            riego: document.getElementById('riego').value,
            descripcion: document.getElementById('descripcion').value,
            imagen: document.getElementById('imagen').value
        };

        const token = prompt("Introduce tu token de administrador para crear la semilla:");

        if (!token) {
            alert("Operación cancelada. Se necesita un token.");
            return;
        }

        try {
            const response = await fetch('/api/seeds', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(newSeed)
            });

            if (!response.ok) {
                 const errorData = await response.json();
                 throw new Error(errorData.message || 'Error al crear la semilla.');
            }

            createForm.reset();
            formContainer.classList.add('hidden');
            fetchAndRenderSeeds();
        } catch (error) {
            console.error('Error al crear semilla:', error);
            alert(`Error: ${error.message}. Asegúrate de que el token sea válido.`);
        }
    });

    fetchAndRenderSeeds();
});