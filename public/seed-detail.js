document.addEventListener('DOMContentLoaded', async () => {
    const detailCard = document.getElementById('detail-card-container');
    const actionsContainer = document.getElementById('detail-actions');
    const params = new URLSearchParams(window.location.search);
    const seedId = params.get('id');

    if (!seedId) {
        window.location.href = '/';
        return;
    }

    try {
        const response = await fetch(`/api/seeds/${seedId}`);
        if (!response.ok) throw new Error('Semilla no encontrada');
        
        const seed = await response.json();
        
        detailCard.innerHTML = `
            <div class="detail-row"><span class="detail-label">ID COMPLETO:</span><span class="detail-value">${seed._id}</span></div>
            <div class="detail-row"><span class="detail-label">NOMBRE:</span><span class="detail-value"><strong>${seed.nombre}</strong></span></div>
            <div class="detail-row description-row"><span class="detail-label">DESCRIPCIÓN:</span><span class="detail-value">${seed.descripcion || 'Sin descripción'}</span></div>
            <div class="detail-row"><span class="detail-label">CLIMA IDEAL:</span><span class="detail-value">${seed.climaIdeal}</span></div>
            <div class="detail-row"><span class="detail-label">GERMINACIÓN:</span><span class="detail-value">${seed.tiempoGerminacion} días</span></div>
            <div class="detail-row"><span class="detail-label">PROFUNDIDAD SIEMBRA:</span><span class="detail-value">${seed.profundidadSiembra ? seed.profundidadSiembra + ' cm' : 'N/A'}</span></div>
            <div class="detail-row"><span class="detail-label">ÉPOCA SIEMBRA:</span><span class="detail-value">${seed.epocaSiembra || 'N/A'}</span></div>
            <div class="detail-row"><span class="detail-label">RIEGO:</span><span class="detail-value">${seed.riego || 'N/A'}</span></div>
            <div class="detail-row"><span class="detail-label">STOCK:</span><span class="detail-value">${seed.stock}</span></div>
            <div class="detail-row price-row"><span class="detail-label">PRECIO:</span><span class="detail-value price-value">$${seed.precio.toLocaleString()}</span></div>
        `;

        actionsContainer.innerHTML = `<button class="btn-edit" id="edit-btn">EDITAR</button><button class="btn-delete" id="delete-btn">ELIMINAR</button>`;

        document.getElementById('edit-btn').addEventListener('click', () => {
            window.location.href = `/edit-seed.html?id=${seedId}`;
        });

        document.getElementById('delete-btn').addEventListener('click', async () => {
            if (confirm('¿Estás seguro de que quieres eliminar esta semilla?')) {
                const token = prompt("Introduce tu token de administrador para eliminar:");
                if (!token) { return; }
                try {
                    const deleteResponse = await fetch(`/api/seeds/${seedId}`, { 
                        method: 'DELETE',
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    if (!deleteResponse.ok) {
                        const errorData = await deleteResponse.json();
                        throw new Error(errorData.message || 'No se pudo eliminar la semilla.');
                    }
                    alert('Semilla eliminada exitosamente.');
                    window.location.href = '/';
                } catch (error) {
                    alert(`Error: ${error.message}. Asegúrate de que el token sea válido.`);
                }
            }
        });

    } catch (error) {
        detailCard.innerHTML = `<p class="info-message error">${error.message}</p>`;
    }
});