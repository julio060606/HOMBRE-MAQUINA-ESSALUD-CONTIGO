# EsSalud Contigo: Ecosistema de Teleasistencia Geriátrica y Accesibilidad Universal
## Asignatura: Interacción Hombre - Máquina (Sección 21294) - UTP 2026

Este repositorio contiene el código fuente y la documentación técnica del proyecto **"EsSalud Contigo"**, una solución de arquitectura dual diseñada para mejorar la adherencia farmacológica, el monitoreo de signos vitales y la respuesta ante emergencias de adultos mayores con enfermedades crónicas adscritos al Seguro Social de Salud del Perú (**EsSalud**).

---

## Arquitectura del Proyecto

El sistema está estructurado en tres capas desacopladas:

* **`/frontend`**: Aplicación web y móvil responsiva desarrollada en **React 18 + Vite + TypeScript + Tailwind CSS**, con soporte de síntesis de voz (**Web Speech API**), efectos auditivos (**Web Audio API**) y vibración háptica (**Vibration API**).
* **`/backend`**: Servidor API REST en **Node.js + Express + TypeScript** con lógica clínica automatizada (generación de tomas diarias, control de existencias, clasificación dinámica de presión arterial y alertas SOS).
* **`/supabase`**: Esquema relacional PostgreSQL 15 (`schema.sql`), datos semilla de prueba (`seed.sql`) y script unificado (`script_database.sql`).
* **`/docs`**: Documentación académica del proyecto.

---

## Despliegue en la Nube (Producción)

* **Frontend (Vercel):** `https://hombre-maquina-essalud-contigo.vercel.app/landing`
* **Backend API (Render):** `https://hombre-maquina-essalud-contigo.onrender.com/health`

---

## Guía de Ejecución en Desarrollo Local

### 1. Requisitos Previos
* **Node.js** v18 o superior (recomendado v20).
* **npm** v9 o superior.

### 2. Configuración del archivo `.env` (Entregado aparte del `.zip`)
Por seguridad y buenas prácticas, este repositorio y el archivo `.zip` **no incluyen credenciales reales ni archivos `.env`** (solo se incluye `.env.example` como referencia de estructura).

> **Importante:** El archivo `.env` con las variables de entorno configuradas será proporcionado aparte junto con la entrega.

**¿Dónde colocar el archivo `.env`?**
1. Descomprima el proyecto y ubíquese en la carpeta raíz `ESSALUD-CONTIGO/`.
2. Copie el archivo **`.env`** entregado aparte directamente dentro de la raíz del proyecto:
   ```text
   ESSALUD-CONTIGO/
   ├── .env            <-- Colocar aquí el archivo .env proporcionado
   ├── .env.example
   ├── backend/
   │   └── .env        <-- (Opcional) También puede copiarlo aquí si ejecuta el backend de forma aislada
   ├── frontend/
   ├── supabase/
   └── package.json
   ```
   *(El servidor backend en `backend/src/config/db.ts` lee automáticamente el `.env` desde la raíz `ESSALUD-CONTIGO/.env` o desde `ESSALUD-CONTIGO/backend/.env`.)*

### 3. Base de Datos (Opcional si desea recrear o probar el script SQL)
Si necesita inicializar o verificar la estructura en una instancia limpia de PostgreSQL 15 / Supabase, utilice el archivo unificado **`script_database.sql`** (o ejecute en orden `supabase/schema.sql` seguido de `supabase/seed.sql`).

### 4. Instalación de Dependencias
Desde la carpeta raíz `ESSALUD-CONTIGO/`, ejecute el siguiente comando para instalar las dependencias de la raíz, del backend y del frontend en un solo paso:
```bash
npm run install:all
```

### 5. Ejecutar el Sistema (Frontend + Backend simultáneos)
Desde la raíz `ESSALUD-CONTIGO/`, ejecute:
```bash
npm run dev
```
*(Alternativamente, puede iniciarlos en terminales separadas con `npm run dev:backend` y `npm run dev:frontend`.)*

### 6. Verificación en el Navegador
Una vez iniciados los servicios:
* **Frontend Web / PWA (Modo Senior y Portal Cuidador):** `http://localhost:3000`
  * Acceso directo Modo Senior: `http://localhost:3000/modo-senior`
  * Portal del Cuidador: `http://localhost:3000/login`
* **Backend REST API:** `http://localhost:4000/api/v1`
* **Health Check (Estado de API y BD):** `http://localhost:4000/health`
