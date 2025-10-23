// Sistema de Gestión de Inventario de Computadoras
// Archivo: script.js

// Variables globales
let products = [];
const FILE_NAME = 'inventario_computadoras.txt';

// Elementos del DOM
const productForm = document.getElementById('productForm');
const productId = document.getElementById('productId');
const productName = document.getElementById('productName');
const productQuantity = document.getElementById('productQuantity');
const productPrice = document.getElementById('productPrice');
const productCategory = document.getElementById('productCategory');
const productDescription = document.getElementById('productDescription');
const insertBtn = document.getElementById('insertBtn');
const updateBtn = document.getElementById('updateBtn');
const clearBtn = document.getElementById('clearBtn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const showAllBtn = document.getElementById('showAllBtn');
const tableBody = document.getElementById('tableBody');
const messageArea = document.getElementById('messageArea');

// Event Listeners
document.addEventListener('DOMContentLoaded', init);
insertBtn.addEventListener('click', insertProduct);
updateBtn.addEventListener('click', updateProduct);
clearBtn.addEventListener('click', clearForm);
searchBtn.addEventListener('click', searchProduct);
showAllBtn.addEventListener('click', showAllProducts);

// Inicialización del sistema
function init() {
    try {
        loadProducts();
        displayMessage('Sistema cargado correctamente. Listo para gestionar productos.', 'success');
        console.log('Sistema inicializado correctamente');
    } catch (error) {
        displayMessage('Error al inicializar el sistema: ' + error.message, 'error');
        console.error('Error en init:', error);
    }
}

// Cargar productos desde el archivo (simulado con localStorage)
function loadProducts() {
    try {
        const storedProducts = localStorage.getItem(FILE_NAME);
        
        if (storedProducts) {
            products = JSON.parse(storedProducts);
            console.log('Productos cargados:', products.length);
        } else {
            // Datos de ejemplo para demostración
            products = [
                {
                    id: 'PC001',
                    name: 'Laptop Gaming ASUS ROG',
                    quantity: 5,
                    price: 1499.99,
                    category: 'Laptop',
                    description: 'Laptop gaming de alto rendimiento con RTX 4060'
                },
                {
                    id: 'PC002',
                    name: 'Desktop HP Pavilion',
                    quantity: 3,
                    price: 899.99,
                    category: 'Desktop',
                    description: 'Computadora de escritorio para oficina'
                },
                {
                    id: 'PC003',
                    name: 'Teclado Mecánico RGB',
                    quantity: 15,
                    price: 79.99,
                    category: 'Periférico',
                    description: 'Teclado mecánico con iluminación RGB'
                }
            ];
            saveProducts();
            console.log('Datos de ejemplo creados');
        }
        renderTable();
    } catch (error) {
        console.error('Error en loadProducts:', error);
        throw new Error('No se pudieron cargar los productos: ' + error.message);
    }
}

// Guardar productos en el archivo (simulado con localStorage)
function saveProducts() {
    try {
        localStorage.setItem(FILE_NAME, JSON.stringify(products));
        console.log('Productos guardados:', products.length);
    } catch (error) {
        console.error('Error en saveProducts:', error);
        throw new Error('No se pudieron guardar los productos: ' + error.message);
    }
}

// Insertar un nuevo producto
function insertProduct() {
    try {
        // Validar campos
        if (!validateForm()) return;

        // Verificar si el ID ya existe
        const existingProduct = products.find(p => p.id === productId.value);
        if (existingProduct) {
            displayMessage('Error: El ID del producto ya existe. Use un ID único.', 'error');
            console.warn('Intento de insertar ID duplicado:', productId.value);
            return;
        }

        // Crear nuevo producto
        const newProduct = {
            id: productId.value.trim(),
            name: productName.value.trim(),
            quantity: parseInt(productQuantity.value),
            price: parseFloat(productPrice.value),
            category: productCategory.value,
            description: productDescription.value.trim()
        };

        // Agregar a la lista
        products.push(newProduct);
        
        // Guardar y actualizar la tabla
        saveProducts();
        renderTable();
        clearForm();
        
        displayMessage('Producto insertado correctamente.', 'success');
        console.log('Producto insertado:', newProduct);
    } catch (error) {
        console.error('Error en insertProduct:', error);
        displayMessage('Error al insertar el producto: ' + error.message, 'error');
    }
}

// Actualizar un producto existente
function updateProduct() {
    try {
        // Validar campos
        if (!validateForm()) return;

        // Buscar el producto por ID
        const productIndex = products.findIndex(p => p.id === productId.value);
        if (productIndex === -1) {
            displayMessage('Error: No se encontró un producto con ese ID. Use la función de búsqueda primero.', 'error');
            console.warn('Intento de actualizar producto inexistente:', productId.value);
            return;
        }

        // Actualizar el producto
        const updatedProduct = {
            id: productId.value.trim(),
            name: productName.value.trim(),
            quantity: parseInt(productQuantity.value),
            price: parseFloat(productPrice.value),
            category: productCategory.value,
            description: productDescription.value.trim()
        };

        products[productIndex] = updatedProduct;

        // Guardar y actualizar la tabla
        saveProducts();
        renderTable();
        
        displayMessage('Producto actualizado correctamente.', 'success');
        console.log('Producto actualizado:', updatedProduct);
    } catch (error) {
        console.error('Error en updateProduct:', error);
        displayMessage('Error al actualizar el producto: ' + error.message, 'error');
    }
}

// Buscar un producto
function searchProduct() {
    try {
        const searchTerm = searchInput.value.trim().toLowerCase();
        
        if (!searchTerm) {
            displayMessage('Ingrese un término de búsqueda.', 'warning');
            return;
        }

        // Filtrar productos
        const filteredProducts = products.filter(p => 
            p.id.toLowerCase().includes(searchTerm) || 
            p.name.toLowerCase().includes(searchTerm)
        );

        if (filteredProducts.length === 0) {
            renderTable([]);
            displayMessage('No se encontraron productos con ese criterio.', 'warning');
            console.log('Búsqueda sin resultados:', searchTerm);
            return;
        }

        // Mostrar resultados
        renderTable(filteredProducts);
        displayMessage(`Se encontraron ${filteredProducts.length} producto(s).`, 'success');
        console.log('Búsqueda exitosa:', filteredProducts.length, 'resultados');
    } catch (error) {
        console.error('Error en searchProduct:', error);
        displayMessage('Error al buscar productos: ' + error.message, 'error');
    }
}

// Mostrar todos los productos
function showAllProducts() {
    try {
        renderTable();
        searchInput.value = '';
        displayMessage('Mostrando todos los productos.', 'success');
        console.log('Mostrando todos los productos');
    } catch (error) {
        console.error('Error en showAllProducts:', error);
        displayMessage('Error al cargar todos los productos: ' + error.message, 'error');
    }
}

// Validar el formulario
function validateForm() {
    try {
        // Verificar campos vacíos
        if (!productId.value.trim()) {
            displayMessage('Error: El campo Identificador Único es obligatorio.', 'error');
            productId.focus();
            return false;
        }

        if (!productName.value.trim()) {
            displayMessage('Error: El campo Nombre del Producto es obligatorio.', 'error');
            productName.focus();
            return false;
        }

        if (!productQuantity.value || parseInt(productQuantity.value) < 0) {
            displayMessage('Error: La cantidad debe ser un número válido mayor o igual a 0.', 'error');
            productQuantity.focus();
            return false;
        }

        if (!productPrice.value || parseFloat(productPrice.value) <= 0) {
            displayMessage('Error: El precio debe ser un número válido mayor a 0.', 'error');
            productPrice.focus();
            return false;
        }

        if (!productCategory.value) {
            displayMessage('Error: Debe seleccionar una categoría.', 'error');
            productCategory.focus();
            return false;
        }

        return true;
    } catch (error) {
        console.error('Error en validateForm:', error);
        displayMessage('Error en la validación: ' + error.message, 'error');
        return false;
    }
}

// Limpiar el formulario
function clearForm() {
    productForm.reset();
    displayMessage('Formulario limpiado.', 'success');
    console.log('Formulario limpiado');
}

// Renderizar la tabla de productos
function renderTable(productsToRender = products) {
    try {
        tableBody.innerHTML = '';

        if (productsToRender.length === 0) {
            const row = document.createElement('tr');
            row.innerHTML = `<td colspan="7" style="text-align: center;">No hay productos para mostrar.</td>`;
            tableBody.appendChild(row);
            return;
        }

        productsToRender.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.quantity}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td>${product.category}</td>
                <td>${product.description}</td>
                <td>
                    <button class="btn" onclick="loadProductToForm('${product.id}')">Editar</button>
                    <button class="btn btn-danger" onclick="deleteProduct('${product.id}')">Eliminar</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
        
        console.log('Tabla renderizada con', productsToRender.length, 'productos');
    } catch (error) {
        console.error('Error en renderTable:', error);
        displayMessage('Error al mostrar la tabla: ' + error.message, 'error');
    }
}

// Cargar producto en el formulario para edición
function loadProductToForm(productId) {
    try {
        const product = products.find(p => p.id === productId);
        
        if (!product) {
            displayMessage('Error: Producto no encontrado.', 'error');
            console.warn('Producto no encontrado para edición:', productId);
            return;
        }

        // Llenar el formulario con los datos del producto
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productQuantity').value = product.quantity;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productDescription').value = product.description;

        displayMessage('Producto cargado para edición.', 'success');
        console.log('Producto cargado para edición:', product);
    } catch (error) {
        console.error('Error en loadProductToForm:', error);
        displayMessage('Error al cargar el producto: ' + error.message, 'error');
    }
}

// Eliminar un producto
function deleteProduct(productId) {
    try {
        if (!confirm('¿Está seguro de que desea eliminar este producto?')) {
            console.log('Eliminación cancelada por el usuario');
            return;
        }

        const productIndex = products.findIndex(p => p.id === productId);
        
        if (productIndex === -1) {
            displayMessage('Error: Producto no encontrado.', 'error');
            console.warn('Intento de eliminar producto inexistente:', productId);
            return;
        }

        // Eliminar el producto
        const deletedProduct = products.splice(productIndex, 1)[0];
        
        // Guardar y actualizar la tabla
        saveProducts();
        renderTable();
        
        displayMessage('Producto eliminado correctamente.', 'success');
        console.log('Producto eliminado:', deletedProduct);
    } catch (error) {
        console.error('Error en deleteProduct:', error);
        displayMessage('Error al eliminar el producto: ' + error.message, 'error');
    }
}

// Mostrar mensajes al usuario
function displayMessage(message, type) {
    try {
        messageArea.innerHTML = `<div class="message ${type}">${message}</div>`;
        console.log(`Mensaje [${type}]:`, message);
        
        // Auto-ocultar mensajes después de 5 segundos (excepto errores)
        if (type !== 'error') {
            setTimeout(() => {
                if (messageArea.innerHTML.includes(message)) {
                    messageArea.innerHTML = '';
                }
            }, 5000);
        }
    } catch (error) {
        console.error('Error en displayMessage:', error);
    }
}

// Exportar funciones para uso global (necesario para los onclick en HTML)
window.loadProductToForm = loadProductToForm;
window.deleteProduct = deleteProduct;