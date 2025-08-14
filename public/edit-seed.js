document.addEventListener('DOMContentLoaded', async () => {
    const editForm = document.getElementById('edit-form');
    const params = new URLSearchParams(window.location.search);
    const seedId = params.get('id');

    if (!seedId) {
        window.location.href = '/';
        return;
    }

    const nombreInput = document.getElementById('edit-nombre');
    const climaInput = document.getElementById('edit-climaIdeal');
    const germinacionInput = document.getElementById('edit-tiempoGerminacion');
    const precioInput = document.getElementById('edit-precio');
    const stockInput = document.getElementById('edit-stock');
    const profundidadInput = document.getElementById('edit-profundidadSiembra');
    const epocaInput = document.getElementById('edit-epocaSiembra');
    const riegoInput = document.getElementById('edit-riego');
    const descripcionInput = document.getElementById('edit-descripcion');
    const imagenInput = document.getElementById('edit-imagen');

    try {
        const response = await fetch(`/api/seeds/${seedId}`);
        const seed = await response.json();
        
        nombreInput.value = seed.nombre;
        climaInput.value = seed.climaIdeal;
        germinacionInput.value = seed.tiempoGerminacion;
        precioInput.value = seed.precio;
        stockInput.value = seed.stock;
        profundidadInput.value = seed.profundidadSiembra || '';
        epocaInput.value = seed.epocaSiembra || '';
        riegoInput.value = seed.riego || '';
        descripcionInput.value = seed.descripcion || '';
        imagenInput.value = seed.imagen || '';
    } catch (error) {
        console.error('Error al cargar datos de la semilla:', error);
    }

    editForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const updatedSeed = {
            nombre: nombreInput.value,
            climaIdeal: climaInput.value,
            tiempoGerminacion: germinacionInput.value,
            precio: precioInput.value,
            stock: stockInput.value,
            profundidadSiembra: profundidadInput.value,
            epocaSiembra: epocaInput.value,
            riego: riegoInput.value,
            descripcion: descripcionInput.value,
            imagen: imagenInput.value,
        };

        const token = prompt("Introduce tu token de administrador para guardar los cambios:");
        if (!token) { return; }

        try {
            const updateResponse = await fetch(`/api/seeds/${seedId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(updatedSeed)
            });
            if(!updateResponse.ok) {
                const errorData = await updateResponse.json();
                throw new Error(errorData.message || 'No se pudo actualizar la semilla.');
            }
            alert('Semilla actualizada exitosamente.');
            window.location.href = `/seed-detail.html?id=${seedId}`;
        } catch (error) {
            alert(`Error: ${error.message}. Asegúrate de que el token sea válido.`);
        }
    });
});