/**
 * Módulo Front-End: Gestión de Clientes - Norte Cascos
 * Evidencia: GA7-220501096-AA4-EV03
 * Aprendiz: Daniel Steven Jiménez Henao
 * Tecnología: Vue.js 3
 */

const { createApp, ref, computed } = Vue;

// Definición de componente reutilizable para la barra de navegación
const NavbarComponente = {
    props: ['titulo'],
    template: `
        <header class="navbar">
            <h1>{{ titulo }}</h1>
            <span>Módulo Clientes - Vue.js 3</span>
        </header>
    `
};

// Creación de la aplicación principal de Vue
const app = createApp({
    components: {
        NavbarComponente
    },
    setup() {
        // Título principal pasado como propiedad al componente Navbar
        const nombreSistema = ref('Norte Cascos | Sistema de Gestión');

        // Lista reactiva inicial de clientes (simula datos cargados desde la base de datos)
        const listaClientes = ref([
            { id: 1, cedula: '1035440888', nombre: 'Carlos Restrepo', telefono: '3124567890', correo: 'carlos.restrepo@correo.com' },
            { id: 2, cedula: '1040752910', nombre: 'Laura Gómez', telefono: '3158894422', correo: 'laura.gomez@correo.com' },
            { id: 3, cedula: '1017234890', nombre: 'Andrés Felipe Montoya', telefono: '3014459988', correo: 'andres.montoya@correo.com' }
        ]);

        // Estado reactivo del formulario
        const formulario = ref({
            id: null,
            cedula: '',
            nombre: '',
            telefono: '',
            correo: ''
        });

        // Variables de control de interfaz
        const modoEdicion = ref(false);
        const textoBusqueda = ref('');
        const mensajeAlerta = ref('');
        const tipoAlerta = ref('exito');

        // Propiedad computada para filtrar clientes en tiempo real según el buscador
        const clientesFiltrados = computed(() => {
            const filtro = textoBusqueda.value.toLowerCase();
            if (!filtro) return listaClientes.value;

            return listaClientes.value.filter(cliente =>
                cliente.nombre.toLowerCase().includes(filtro) ||
                cliente.cedula.includes(filtro)
            );
        });

        // Función auxiliar para mostrar notificaciones temporales al usuario
        const mostrarAlerta = (mensaje, tipo = 'exito') => {
            mensajeAlerta.value = mensaje;
            tipoAlerta.value = tipo;
            setTimeout(() => {
                mensajeAlerta.value = '';
            }, 3500);
        };

        // Validación de campos obligatorios y formato de correo electrónico
        const validarFormulario = () => {
            if (!formulario.value.cedula || !formulario.value.nombre || !formulario.value.telefono || !formulario.value.correo) {
                mostrarAlerta('Todos los campos son obligatorios. Por favor complétalos.', 'error');
                return false;
            }
            if (!formulario.value.correo.includes('@') || !formulario.value.correo.includes('.')) {
                mostrarAlerta('Ingresa un correo electrónico válido (ejemplo@correo.com).', 'error');
                return false;
            }
            return true;
        };

        // Método para registrar un cliente nuevo o actualizar uno existente
        const guardarCliente = () => {
            if (!validarFormulario()) return;

            if (modoEdicion.value) {
                // Actualizar cliente existente
                const indice = listaClientes.value.findIndex(c => c.id === formulario.value.id);
                if (indice !== -1) {
                    listaClientes.value[indice] = { ...formulario.value };
                    mostrarAlerta('Datos del cliente actualizados correctamente.', 'exito');
                }
                cancelarEdicion();
            } else {
                // Validar que la cédula no esté duplicada
                const existe = listaClientes.value.some(c => c.cedula === formulario.value.cedula);
                if (existe) {
                    mostrarAlerta('Ya existe un cliente registrado con esa cédula.', 'error');
                    return;
                }

                // Crear nuevo registro
                const nuevoCliente = {
                    ...formulario.value,
                    id: Date.now()
                };
                listaClientes.value.push(nuevoCliente);
                mostrarAlerta('Cliente registrado exitosamente.', 'exito');
                limpiarFormulario();
            }
        };

        // Cargar los datos de un cliente seleccionado en el formulario para editarlo
        const cargarParaEditar = (cliente) => {
            formulario.value = { ...cliente };
            modoEdicion.value = true;
        };

        // Eliminar un cliente previo mensaje de confirmación
        const eliminarCliente = (id) => {
            if (confirm('¿Está seguro de eliminar este cliente del sistema?')) {
                listaClientes.value = listaClientes.value.filter(cliente => cliente.id !== id);
                mostrarAlerta('Cliente eliminado correctamente.', 'exito');
            }
        };

        // Limpiar los campos del formulario
        const limpiarFormulario = () => {
            formulario.value = { id: null, cedula: '', nombre: '', telefono: '', correo: '' };
        };

        // Cancelar la edición y volver al modo registro
        const cancelarEdicion = () => {
            modoEdicion.value = false;
            limpiarFormulario();
        };

        // Retornar variables y funciones disponibles para la vista HTML
        return {
            nombreSistema,
            listaClientes,
            formulario,
            modoEdicion,
            textoBusqueda,
            mensajeAlerta,
            tipoAlerta,
            clientesFiltrados,
            guardarCliente,
            cargarParaEditar,
            eliminarCliente,
            cancelarEdicion
        };
    }
});

// Montar la aplicación Vue en el elemento #app
app.mount('#app');