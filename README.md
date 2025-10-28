# Simulador de Propinas y Consumos

Este proyecto es una aplicación web desarrollada con **React**, **TypeScript** y **Vite** que permite simular el cálculo de propinas y el consumo en un restaurante. El objetivo es facilitar la gestión de pedidos, visualizar el menú, calcular el total a pagar y agregar una propina personalizada.

## Características principales

- **Visualización del menú:** Muestra los platillos disponibles con sus precios.
- **Gestión de consumo:** Permite agregar y quitar productos del pedido.
- **Cálculo de propina:** El usuario puede seleccionar o ingresar el porcentaje de propina.
- **Resumen del pedido:** Muestra el total del consumo, la propina y el monto final a pagar.
- **Interfaz moderna:** Utiliza Tailwind CSS para estilos responsivos y atractivos.

## Tecnologías utilizadas

- **React:** Biblioteca principal para construir la interfaz de usuario.
- **TypeScript:** Tipado estático para mayor robustez y mantenibilidad.
- **Vite:** Herramienta de desarrollo rápida con soporte para HMR (Hot Module Replacement).
- **Tailwind CSS:** Framework de utilidades para estilos rápidos y personalizables.
- **ESLint:** Linter para mantener la calidad y consistencia del código.
- **React Hooks:** Para la gestión del estado y lógica de negocio.
- **UseReducer:** Para la gestión del estado y lógica de negocio.

## Estructura del proyecto

- `/src/components`: Componentes reutilizables como el menú, el formulario de propina y el resumen del pedido.
- `/src/hooks`: Hooks personalizados para la lógica de la orden.
- `/src/types`: Definiciones de tipos TypeScript para los datos del menú y pedidos.
- `/src/data`: Datos simulados del menú.

## Instalación y ejecución

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abre [http://localhost:5173](http://localhost:5173) en tu navegador para ver la aplicación.

## Contribución

Las contribuciones son bienvenidas. Puedes crear issues o pull requests para mejorar la funcionalidad, corregir errores o proponer nuevas características.

---

**¡Explora el simulador y facilita el cálculo de propinas en tu restaurante!**