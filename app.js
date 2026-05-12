async function cargarDatos() {
    try {
        // 1. Cargar el JSON y el XML al mismo tiempo
        const [respuestaJson, respuestaXml] = await Promise.all([
            fetch('empresa.json'),
            fetch('empleados.xml')
        ]);

        const datosEmpresa = await respuestaJson.json();
        const textoXml = await respuestaXml.text();

        // 2. Traducir el texto del XML para que JavaScript lo entienda
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(textoXml, "application/xml");
        
        // 3. Extraer los datos del XML
        const empleado = xmlDoc.querySelector("empleado");
        const nombre = empleado.querySelector("nombre").textContent;
        const apellidos = empleado.querySelector("apellidos").textContent;
        const departamento = empleado.querySelector("departamento").textContent;

        // 4. Obtener la fecha de hoy
        const fecha = new Date().toLocaleDateString('es-MX', { 
            year: 'numeric', month: 'long', day: 'numeric' 
        });

        // 5. Inyectar todos los datos en el HTML usando los IDs
        document.getElementById('logoEmpresa').src = datosEmpresa.logo;
        document.getElementById('nombreEmpresa').textContent = datosEmpresa.nombreEmpresa;
        document.getElementById('fechaActual').textContent = fecha;
        
        document.getElementById('tituloMensaje').textContent = datosEmpresa.tituloMensaje;
        document.getElementById('nombreEmpleado').textContent = `${nombre} ${apellidos}`;
        document.getElementById('departamentoEmpleado').textContent = departamento;
        document.getElementById('mensajeEmpresa').textContent = datosEmpresa.mensaje;
        
        document.getElementById('emisorEmpresa').textContent = datosEmpresa.emisor;
        document.getElementById('firmaPersonal').textContent = datosEmpresa.firma;

    } catch (error) {
        console.error("Hubo un error al leer los archivos:", error);
    }
}

cargarDatos();