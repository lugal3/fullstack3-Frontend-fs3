# SmartLogix - Frontend (Microservicios)

Este es el cliente web para el sistema de logística, conectado a un BFF (Backend For Frontend).

## Instalación
1. Clonar el repositorio.
2. Ejecutar `npm install` para instalar las dependencias.

## Configuración
1. Crear un archivo `.env` en la raíz basado en `.env.example`.
2. Configurar la variable `VITE_API_URL=http://localhost:8080/api` (Apuntando al BFF).

## Ejecución
- Para iniciar en entorno de desarrollo: `npm run dev`
- Para compilar a producción: `npm run build`

## Pruebas Unitarias
- Ejecutar pruebas: `npm run test`
- Generar reporte de cobertura (>60%): `npm run coverage`
