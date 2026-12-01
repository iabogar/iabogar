# ⚖️ IAbogar

> **« Experiencia Inteligente en el Derecho »**
> Plataforma de Inteligencia Artificial Jurídica para Colombia.

---

## 🎯 Qué es IAbogar

IAbogar es un **entorno de trabajo jurídico profesional**, no un chatbot. Combina:

- 🔍 **Investigación jurídica** con fuentes oficiales colombianas verificables.
- 🧠 **Análisis asistido por IA** con protocolo de cero alucinaciones.
- 📁 **Gestión de expedientes** con aislamiento multi-tenant.
- 📊 **Dashboards especializados** por rama del derecho.

## 🏗️ Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Frontend | Next.js 14 (App Router) + React 18 + TypeScript |
| Estilos | Tailwind CSS + Radix UI |
| Backend | Next.js API Routes |
| Base de Datos | Turso (libSQL) |
| Almacenamiento | Cloudinary |
| Despliegue | Vercel |
| IA | Vercel AI SDK + Claude / OpenAI |

## 🚀 Piloto Funcional

- ✅ Derecho Administrativo
- ✅ Derecho Laboral
- ✅ Derecho Civil

## 🛠️ Desarrollo Local

```bash
# Clonar
git clone https://github.com/iabogar/iabogar.git
cd iabogar

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus credenciales de Turso

# Levantar
npm run dev
