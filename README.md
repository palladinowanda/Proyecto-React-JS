# Fire Music

Aplicación web de e-commerce especializada en álbumes de rock, hard rock y metal, desarrollada con **React**, **Vite** y **Firebase** como proyecto final del curso de React JS de Talento Tech.

---

## Funcionalidades principales

### Tienda Pública
* **Catálogo dinámico:** Listado de discos consumido en tiempo real desde **Firestore**.
* **Filtrado por subgéneros:** Navegación por categorías (`Groove Metal`, `Hard Rock`, `Metalcore`, `Thrash Metal`, entre otros).
* **Carrito de compras:**
  * Agrupación de unidades repetidas del mismo álbum.
  * Control de cantidades, cálculo de subtotales por ítem y total final de la compra.
  * Eliminación individual de productos y flujo de confirmación de compra.
* **Notificaciones:** Alertas flotantes con **Toastify**.

### Panel de Administración (`/admin`)
* **Rutas protegidas:** Acceso restringido mediante autenticación (`Login` y `ProtectedRoute`) con separación entre `PublicLayout` y `AdminLayout`.
* **Gestión de catálogo (CRUD):**
  * Alta de nuevos productos con validación de campos y subida de carátulas.
  * Edición de álbumes existentes (nombre, precio, categoría, imagen y descripción).
  * Eliminación de productos con confirmación previa y actualización inmediata del listado.

---

## Tecnologías utilizadas

* **Frontend:** React, Vite, React Router DOM
* **Backend, base de datos y almacenamiento:** Firebase
* **Despliegue:** Vercel (con configuración `vercel.json` para soporte de rutas SPA)

---

## Estructura del proyecto

```text
├── public/
├── src/
│   ├── components/
│   │   ├── adminComponents/   # Dashboard, formularios de alta/edición y confirmación
│   │   ├── Cart/              # Vista de carrito, filas de ítems y resumen de compra
│   │   ├── Item/              # Tarjeta individual de producto
│   │   ├── ItemDetail/        # Vista y contenedor de detalle del producto
│   │   ├── ItemListContainer/ # Contenedor principal y filtrado por categoría
│   │   ├── Login/             # Formulario de inicio de sesión para administradores
│   │   └── ProtectedRoute/    # Protección de rutas privadas
│   ├── context/               # CartContext y AuthContext
│   ├── layouts/               # PublicLayout y AdminLayout
│   ├── services/              # Conexión con Firestore y subida de imágenes
│   ├── utils/                 # Validaciones de formularios
│   ├── App.jsx                # Definición de rutas públicas y de administración
│   └── main.jsx               # Punto de entrada de la aplicación
├── vercel.json                # Reescritura de rutas para evitar errores 404 en SPA
└── package.json
