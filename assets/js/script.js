
function renderizarPropiedades(propiedades, contenedor) {
    let html = ''; 

    for (let propiedad of propiedades) {
        
        let smokeIcon = '';
        let smokeText = '';
        let smokeClass = '';

        if (propiedad.smoke) {
            smokeIcon = '<i class="fas fa-smoking"></i>';
            smokeText = 'Permitido fumar';
            smokeClass = 'text-success'; 
        } else {
            smokeIcon = '<i class="fas fa-smoking-ban"></i>';
            smokeText = 'No se permite fumar';
            smokeClass = 'text-danger'; 
        }

        
        let petsIcon = '';
        let petsText = '';
        let petsClass = '';

        if (propiedad.pets) {
            petsIcon = '<i class="fas fa-paw"></i>';
            petsText = 'Mascotas permitidas';
            petsClass = 'text-success';
        } else {
            petsIcon = '<i class="fa-solid fa-ban"></i>';
            petsText = 'No se permiten mascotas';
            petsClass = 'text-danger';
        }

        
        html += `
        <div class="col-md-4 mb-4">
            <div class="card h-100">
                <img src="${propiedad.src}" class="card-img-top" alt="Imagen de la propiedad" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${propiedad.nombre}</h5>
                    <p class="card-text">${propiedad.descripcion}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}</p>
                    <p><i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones</p>
                    <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo}</p>
                    
                    <p class="${smokeClass}">
                        ${smokeIcon} ${smokeText}
                    </p>
                    <p class="${petsClass}">
                        ${petsIcon} ${petsText}
                    </p>
                </div>
            </div>
        </div>
        `;
    }

    
    contenedor.innerHTML = html;
}