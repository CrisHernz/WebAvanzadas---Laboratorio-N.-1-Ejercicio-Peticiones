# Módulo de Gestión de Productos

## Descripción

Este módulo implementa la pantalla de gestión de productos con validaciones personalizadas y diseño moderno utilizando Angular Material.

## Características Implementadas

### 1. Campos del Producto

- **Código del Producto**: Campo de texto con validación personalizada
- **Nombre**: Campo de texto con validación de longitud mínima
- **Costo**: Campo numérico con validación de valor positivo
- **Precio**: Campo numérico flotante con validación de rango
- **Valor**: Campo numérico flotante

### 2. Validaciones Personalizadas

#### Precio (10 - 100)

- **Validador**: `ProductoValidators.precioEnRango()`
- **Mensaje**: "El precio está fuera de rango."
- **Regla**: El precio debe estar entre 10 y 100

#### Código de Producto (Letra + Números)

- **Validador**: `ProductoValidators.codigoValido()`
- **Mensaje**: "El código debe iniciar con una letra seguida de números (ej: A001)."
- **Regla**: Formato válido ejemplo: A001, B123, Z999
- **Patrón**: `^[A-Za-z]\d+$`

#### Nombre del Producto (Mínimo 5 caracteres)

- **Validador**: `ProductoValidators.nombreMinimo()`
- **Mensaje**: "El nombre del producto debe tener mínimo 5 caracteres."
- **Regla**: No puede ser nulo y debe tener al menos 5 caracteres

#### Costo (Mayor a cero)

- **Validador**: `ProductoValidators.costoMayorACero()`
- **Mensaje**: "Ingrese un costo válido."
- **Regla**: El costo debe ser mayor a 0

### 3. Componentes de Angular Material Utilizados

- **MatFormField**: Campos de formulario con estilo Material Design
- **MatInput**: Campos de entrada de texto
- **MatButton**: Botones con estilo Material
- **MatCard**: Tarjetas para organizar el contenido
- **MatTable**: Tabla para mostrar la lista de productos
- **MatIcon**: Iconos de Material Design
- **MatSnackBar**: Notificaciones toast
- **MatTooltip**: Tooltips informativos

### 4. Funcionalidades

#### CRUD Completo

- ✅ **Crear**: Agregar nuevos productos con validación completa
- ✅ **Leer**: Visualizar lista de productos en tabla
- ✅ **Actualizar**: Editar productos existentes
- ✅ **Eliminar**: Eliminar productos de la lista

#### Validación en Tiempo Real

- Validación de campos mientras el usuario escribe
- Mensajes de error personalizados
- Indicadores visuales de campos inválidos

#### Diseño Responsivo

- Adaptable a diferentes tamaños de pantalla
- Diseño moderno y limpio
- Animaciones suaves

## Estructura de Archivos

```
src/app/
├── models/
│   └── producto.model.ts          # Interfaz del modelo Producto
├── services/
│   └── producto.service.ts        # Servicio de gestión de productos
├── validators/
│   └── producto.validators.ts     # Validadores personalizados
└── productos/
    ├── productos.component.ts     # Lógica del componente
    ├── productos.component.html   # Template HTML
    └── productos.component.css    # Estilos CSS
```

## Uso

### Acceso a la Pantalla

1. Iniciar sesión en la aplicación
2. Desde el Dashboard, hacer clic en "Gestión de Productos"
3. O navegar directamente a: `/productos`

### Agregar un Producto

1. Completar todos los campos del formulario
2. Asegurarse de cumplir con las validaciones:
   - Código: Letra seguida de números (ej: A001)
   - Nombre: Mínimo 5 caracteres
   - Costo: Mayor a 0
   - Precio: Entre 10 y 100
   - Valor: Cualquier número positivo
3. Hacer clic en "Agregar Producto"

### Editar un Producto

1. En la tabla de productos, hacer clic en el icono de editar (✏️)
2. Modificar los campos deseados
3. Hacer clic en "Actualizar Producto"
4. O hacer clic en "Cancelar" para descartar cambios

### Eliminar un Producto

1. En la tabla de productos, hacer clic en el icono de eliminar (🗑️)
2. El producto se eliminará inmediatamente

## Validadores Personalizados

Los validadores están implementados en `src/app/validators/producto.validators.ts`:

```typescript
export class ProductoValidators {
  static precioEnRango(): ValidatorFn;
  static codigoValido(): ValidatorFn;
  static nombreMinimo(): ValidatorFn;
  static costoMayorACero(): ValidatorFn;
}
```

## Ejemplos de Uso

### Producto Válido

```json
{
  "codigo": "A001",
  "nombre": "Laptop HP",
  "costo": 500.0,
  "precio": 75.5,
  "valor": 850.0
}
```

### Ejemplos de Códigos Válidos

- `A001` ✅
- `B123` ✅
- `Z999` ✅
- `a100` ✅

### Ejemplos de Códigos Inválidos

- `001` ❌ (No empieza con letra)
- `AB01` ❌ (Más de una letra)
- `A` ❌ (Sin números)
- `1A23` ❌ (Empieza con número)

## Tecnologías Utilizadas

- **Angular 17**: Framework principal
- **Angular Material 17**: Componentes UI
- **Reactive Forms**: Manejo de formularios
- **TypeScript**: Lenguaje de programación
- **RxJS**: Programación reactiva

## Notas de Desarrollo

- El componente es **standalone**, lo que permite su uso modular
- Los datos se almacenan en memoria (servicio ProductoService)
- Para persistencia, se puede integrar con un backend API
- El diseño utiliza gradientes y animaciones para mejor UX
- Todos los campos son requeridos para agregar un producto
