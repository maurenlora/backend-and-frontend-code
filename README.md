# Gestión de Compras

Sistema de gestión de clientes, productos y compras. Este repositorio contiene el componente front-end del proyecto formativo, desarrollado como evidencia **GA7-220501096-AA4-EV03** (Componente front-end del proyecto formativo y proyectos de clase).

- **Aprendiz:** Mauren Andrea Lora Villadiego
- **Programa:** Tecnología en Análisis y Desarrollo de Software, ficha 3336213
- **Grupo:** 3

## Enlaces

- Repositorio: https://github.com/maurenlora/backend-and-frontend-code
- Aplicación publicada: https://codigo-backend-y-frontend.vercel.app

## Tecnologías

- Next.js (TypeScript)
- Neon (Postgres)
- Better Auth (autenticación)
- GitHub (control de versiones)
- Vercel (publicación)

## Funcionalidades

- Registro de usuarios
- Inicio de sesión
- Catálogo de productos
- Carrito de compras
- Mis compras

## Cómo ejecutarlo en local

1. Clonar o descargar el repositorio.
2. Instalar dependencias:

```bash
pnpm install
```

3. Crear un archivo `.env` en la raíz con estas variables (sin subirlo al repositorio):

```
DATABASE_URL=cadena_de_conexion_de_neon
BETTER_AUTH_SECRET=clave_secreta
```

4. Iniciar el servidor de desarrollo:

```bash
pnpm dev
```

5. Abrir http://localhost:3000

## Nota

La versión inicial del sistema estaba en Angular 21 con un backend Spring Boot y MySQL. Se migró a Next.js para poder publicarla en Vercel.
