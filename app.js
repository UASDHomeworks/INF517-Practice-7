// Estructura de datos para almacenar toda la información
        let datosFormulario = {
            datosPersonales: {},
            familiares: [],
            condiciones: [],
            internamientos: []
        };

        // Inicializar datos desde localStorage si existen
        function inicializarDatos() {
            const datosGuardados = localStorage.getItem('formularioSalud');
            if (datosGuardados) {
                datosFormulario = JSON.parse(datosGuardados);
                cargarDatosEnFormulario();
            }
        }

        // Navegación entre páginas
        function navigateTo(pageNumber) {
            // Ocultar todas las páginas
            document.querySelectorAll('.form-page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Mostrar la página seleccionada
            document.getElementById(`page-${pageNumber}`).classList.add('active');
            
            // Actualizar la barra de progreso
            document.querySelectorAll('.progress-step').forEach(step => {
                step.classList.remove('active');
            });
            
            document.querySelector(`.progress-step[data-page="${pageNumber}"]`).classList.add('active');
            
            // Si vamos a la página 5, actualizar el resumen
            if (pageNumber === 5) {
                actualizarResumen();
            }
        }

        // Función para agregar familiar
        function agregarFamiliar() {
            const nombre = document.getElementById('familiarNombre').value;
            const parentesco = document.getElementById('parentesco').value;
            const edad = document.getElementById('familiarEdad').value;
            
            if (nombre && parentesco && edad) {
                const familiar = {
                    nombre,
                    parentesco,
                    edad
                };
                
                datosFormulario.familiares.push(familiar);
                actualizarListaFamiliares();
                
                // Limpiar campos
                document.getElementById('familiarNombre').value = '';
                document.getElementById('parentesco').value = '';
                document.getElementById('familiarEdad').value = '';
            } else {
                alert('Por favor, complete todos los campos del familiar');
            }
        }

        // Función para actualizar la lista de familiares
        function actualizarListaFamiliares() {
            const lista = document.getElementById('listaFamiliares');
            lista.innerHTML = '';
            
            datosFormulario.familiares.forEach((familiar, index) => {
                const item = document.createElement('div');
                item.className = 'list-item';
                item.innerHTML = `
                    <div>
                        <strong>${familiar.nombre}</strong> - ${familiar.parentesco} - ${familiar.edad} años
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-warning btn-sm" onclick="editarFamiliar(${index})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="eliminarFamiliar(${index})">Eliminar</button>
                    </div>
                `;
                lista.appendChild(item);
            });
        }

        // Función para eliminar familiar
        function eliminarFamiliar(index) {
            datosFormulario.familiares.splice(index, 1);
            actualizarListaFamiliares();
        }

        // Función para editar familiar
        function editarFamiliar(index) {
            const familiar = datosFormulario.familiares[index];
            
            document.getElementById('familiarNombre').value = familiar.nombre;
            document.getElementById('parentesco').value = familiar.parentesco;
            document.getElementById('familiarEdad').value = familiar.edad;
            
            // Eliminar el familiar actual para reemplazarlo después
            eliminarFamiliar(index);
        }

        // Función para agregar condición de salud
        function agregarCondicion() {
            const enfermedad = document.getElementById('enfermedad').value;
            const tiempo = document.getElementById('tiempoEnfermedad').value;
            
            if (enfermedad && tiempo) {
                const condicion = {
                    enfermedad,
                    tiempo
                };
                
                datosFormulario.condiciones.push(condicion);
                actualizarListaCondiciones();
                
                // Limpiar campos
                document.getElementById('enfermedad').value = '';
                document.getElementById('tiempoEnfermedad').value = '';
            } else {
                alert('Por favor, complete todos los campos de la condición');
            }
        }

        // Función para actualizar la lista de condiciones
        function actualizarListaCondiciones() {
            const lista = document.getElementById('listaCondiciones');
            lista.innerHTML = '';
            
            datosFormulario.condiciones.forEach((condicion, index) => {
                const item = document.createElement('div');
                item.className = 'list-item';
                item.innerHTML = `
                    <div>
                        <strong>${condicion.enfermedad}</strong> - ${condicion.tiempo}
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-warning btn-sm" onclick="editarCondicion(${index})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="eliminarCondicion(${index})">Eliminar</button>
                    </div>
                `;
                lista.appendChild(item);
            });
        }

        // Función para eliminar condición
        function eliminarCondicion(index) {
            datosFormulario.condiciones.splice(index, 1);
            actualizarListaCondiciones();
        }

        // Función para editar condición
        function editarCondicion(index) {
            const condicion = datosFormulario.condiciones[index];
            
            document.getElementById('enfermedad').value = condicion.enfermedad;
            document.getElementById('tiempoEnfermedad').value = condicion.tiempo;
            
            // Eliminar la condición actual para reemplazarla después
            eliminarCondicion(index);
        }

        // Función para agregar internamiento
        function agregarInternamiento() {
            const fecha = document.getElementById('fechaInternamiento').value;
            const centro = document.getElementById('centroMedico').value;
            const diagnostico = document.getElementById('diagnostico').value;
            
            if (fecha && centro && diagnostico) {
                const internamiento = {
                    fecha,
                    centro,
                    diagnostico
                };
                
                datosFormulario.internamientos.push(internamiento);
                actualizarListaInternamientos();
                
                // Limpiar campos
                document.getElementById('fechaInternamiento').value = '';
                document.getElementById('centroMedico').value = '';
                document.getElementById('diagnostico').value = '';
            } else {
                alert('Por favor, complete todos los campos del internamiento');
            }
        }

        // Función para actualizar la lista de internamientos
        function actualizarListaInternamientos() {
            const lista = document.getElementById('listaInternamientos');
            lista.innerHTML = '';
            
            datosFormulario.internamientos.forEach((internamiento, index) => {
                const item = document.createElement('div');
                item.className = 'list-item';
                item.innerHTML = `
                    <div>
                        <strong>${formatearFecha(internamiento.fecha)}</strong> - ${internamiento.centro}<br>
                        <em>${internamiento.diagnostico}</em>
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-warning btn-sm" onclick="editarInternamiento(${index})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="eliminarInternamiento(${index})">Eliminar</button>
                    </div>
                `;
                lista.appendChild(item);
            });
        }

        // Función para eliminar internamiento
        function eliminarInternamiento(index) {
            datosFormulario.internamientos.splice(index, 1);
            actualizarListaInternamientos();
        }

        // Función para editar internamiento
        function editarInternamiento(index) {
            const internamiento = datosFormulario.internamientos[index];
            
            document.getElementById('fechaInternamiento').value = internamiento.fecha;
            document.getElementById('centroMedico').value = internamiento.centro;
            document.getElementById('diagnostico').value = internamiento.diagnostico;
            
            // Eliminar el internamiento actual para reemplazarlo después
            eliminarInternamiento(index);
        }

        // Función para formatear fecha
        function formatearFecha(fechaString) {
            const fecha = new Date(fechaString);
            return fecha.toLocaleDateString('es-ES');
        }

        // Función para actualizar el resumen
        function actualizarResumen() {
            // Recopilar datos personales
            datosFormulario.datosPersonales = {
                nombre: document.getElementById('nombre').value,
                apellido: document.getElementById('apellido').value,
                fechaNacimiento: document.getElementById('fechaNacimiento').value,
                genero: document.getElementById('genero').value,
                direccion: document.getElementById('direccion').value,
                telefono: document.getElementById('telefono').value,
                email: document.getElementById('email').value
            };
            
            const resumen = document.getElementById('resumenDatos');
            resumen.innerHTML = '';
            
            // Datos personales
            const seccionPersonal = document.createElement('div');
            seccionPersonal.className = 'summary-section';
            seccionPersonal.innerHTML = `
                <h3>Datos Personales</h3>
                <div class="summary-item"><strong>Nombre:</strong> ${datosFormulario.datosPersonales.nombre} ${datosFormulario.datosPersonales.apellido}</div>
                <div class="summary-item"><strong>Fecha de Nacimiento:</strong> ${formatearFecha(datosFormulario.datosPersonales.fechaNacimiento)}</div>
                <div class="summary-item"><strong>Género:</strong> ${datosFormulario.datosPersonales.genero}</div>
                <div class="summary-item"><strong>Dirección:</strong> ${datosFormulario.datosPersonales.direccion}</div>
                <div class="summary-item"><strong>Teléfono:</strong> ${datosFormulario.datosPersonales.telefono}</div>
                <div class="summary-item"><strong>Email:</strong> ${datosFormulario.datosPersonales.email}</div>
            `;
            resumen.appendChild(seccionPersonal);
            
            // Familiares
            if (datosFormulario.familiares.length > 0) {
                const seccionFamiliares = document.createElement('div');
                seccionFamiliares.className = 'summary-section';
                seccionFamiliares.innerHTML = '<h3>Familiares</h3>';
                
                datosFormulario.familiares.forEach(familiar => {
                    const item = document.createElement('div');
                    item.className = 'summary-item';
                    item.innerHTML = `<strong>${familiar.nombre}</strong> - ${familiar.parentesco} - ${familiar.edad} años`;
                    seccionFamiliares.appendChild(item);
                });
                
                resumen.appendChild(seccionFamiliares);
            }
            
            // Condiciones de salud
            if (datosFormulario.condiciones.length > 0) {
                const seccionCondiciones = document.createElement('div');
                seccionCondiciones.className = 'summary-section';
                seccionCondiciones.innerHTML = '<h3>Condiciones Pre-Existentes de Salud</h3>';
                
                datosFormulario.condiciones.forEach(condicion => {
                    const item = document.createElement('div');
                    item.className = 'summary-item';
                    item.innerHTML = `<strong>${condicion.enfermedad}</strong> - ${condicion.tiempo}`;
                    seccionCondiciones.appendChild(item);
                });
                
                resumen.appendChild(seccionCondiciones);
            }
            
            // Internamientos
            if (datosFormulario.internamientos.length > 0) {
                const seccionInternamientos = document.createElement('div');
                seccionInternamientos.className = 'summary-section';
                seccionInternamientos.innerHTML = '<h3>Internamientos Realizados</h3>';
                
                datosFormulario.internamientos.forEach(internamiento => {
                    const item = document.createElement('div');
                    item.className = 'summary-item';
                    item.innerHTML = `
                        <div><strong>Fecha:</strong> ${formatearFecha(internamiento.fecha)}</div>
                        <div><strong>Centro Médico:</strong> ${internamiento.centro}</div>
                        <div><strong>Diagnóstico:</strong> ${internamiento.diagnostico}</div>
                        <br>
                    `;
                    seccionInternamientos.appendChild(item);
                });
                
                resumen.appendChild(seccionInternamientos);
            }
        }

        // Función para grabar el formulario
        function grabarFormulario() {
            // Validar que todos los campos obligatorios estén completos
            if (!datosFormulario.datosPersonales.nombre || 
                !datosFormulario.datosPersonales.apellido || 
                !datosFormulario.datosPersonales.fechaNacimiento) {
                mostrarAlerta('Por favor, complete todos los campos obligatorios en la página de datos personales', 'error');
                return;
            }
            
            // Guardar en localStorage
            localStorage.setItem('formularioSalud', JSON.stringify(datosFormulario));
            descargarDatos();
            mostrarAlerta('Formulario guardado exitosamente', 'success');
        }
        
        // DESCARGAR LOS DATOS DEL FORMULARIO 
        
        function descargarDatos() {
            // Obtener datos del localStorage
            const datos = localStorage.getItem('formularioSalud');
    
            // Crear el contenido del archivo
            const contenido = datos || "No hay datos guardados";
             const blob = new Blob([contenido], { type: 'application/json' });
    
            // Crear enlace de descarga
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'datos_formulario.json';  // Nombre del archivo
            a.click();
    
            // Limpiar
            URL.revokeObjectURL(url);
        }

        // Función para editar el formulario
        function editarFormulario() {
            navigateTo(1);
        }

        // Función para mostrar alertas
        function mostrarAlerta(mensaje, tipo) {
            const alertas = document.getElementById('alertas');
            alertas.className = `alert alert-${tipo === 'success' ? 'success' : 'danger'}`;
            alertas.textContent = mensaje;
            alertas.classList.remove('hidden');
            
            // Ocultar la alerta después de 5 segundos
            setTimeout(() => {
                alertas.classList.add('hidden');
            }, 5000);
        }

        // Función para cargar datos en el formulario desde localStorage
        function cargarDatosEnFormulario() {
            // Cargar datos personales
            if (datosFormulario.datosPersonales) {
                document.getElementById('nombre').value = datosFormulario.datosPersonales.nombre || '';
                document.getElementById('apellido').value = datosFormulario.datosPersonales.apellido || '';
                document.getElementById('fechaNacimiento').value = datosFormulario.datosPersonales.fechaNacimiento || '';
                document.getElementById('genero').value = datosFormulario.datosPersonales.genero || '';
                document.getElementById('direccion').value = datosFormulario.datosPersonales.direccion || '';
                document.getElementById('telefono').value = datosFormulario.datosPersonales.telefono || '';
                document.getElementById('email').value = datosFormulario.datosPersonales.email || '';
            }
            
            // Actualizar listas
            actualizarListaFamiliares();
            actualizarListaCondiciones();
            actualizarListaInternamientos();
        }

        // Inicializar la aplicación
        document.addEventListener('DOMContentLoaded', function() {
            inicializarDatos();
        });
