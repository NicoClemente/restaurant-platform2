# Restaurant Platform

Sistema de gestión de restaurantes con Next.js 15, Prisma, y NextAuth.

## Features

- 🍽️ **Menú digital**: Categorías, productos, modificadores, imágenes
- 📦 **Gestión de pedidos**: Estados, historial, cocina en tiempo real
- 💳 **Facturación**: Integración AFIP (Argentina), facturas A/B/C
- 👥 **Roles y permisos**: Admin, cocina, cajero, staff
- 📊 **Reportes**: Ventas diarias, semanales, mensuales
- 🔐 **Autenticación**: NextAuth con credenciales

## Tech Stack

- **Frontend**: Next.js 15, React 18, Tailwind CSS 4
- **Backend**: Next.js Server Actions, API Routes
- **Database**: PostgreSQL, Prisma ORM
- **Auth**: NextAuth.js v5
- **Images**: Cloudinary (opcional)
- **Email**: Resend (opcional)

## Requisitos

- Node.js 18+
- PostgreSQL 14+
- npm o yarn

## Instalación

1. **Clonar e instalar dependencias**:
   ```bash
   git clone <repo>
   cd restaurant-platform
   npm install
   ```

2. **Configurar variables de entorno**:
   ```bash
   cp .env.example .env
   # Editar .env con tus valores
   ```

3. **Configurar base de datos**:
   ```bash
   # Generar cliente Prisma
   npx prisma generate
   
   # Crear tablas
   npx prisma db push
   
   # Poblar datos iniciales (roles, permisos, admin)
   npx prisma db seed
   ```

4. **Iniciar desarrollo**:
   ```bash
   npm run dev
   ```

## Variables de Entorno

```env
# Requeridas
DATABASE_URL="postgresql://user:pass@localhost:5432/restaurant"
NEXTAUTH_SECRET="tu-secret-key-muy-segura"
NEXTAUTH_URL="http://localhost:3000"

# Opcional: Cloudinary para imágenes
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Opcional: Resend para emails
RESEND_API_KEY=

# Opcional: AFIP para facturación electrónica
AFIP_ENABLED=false
AFIP_ENV=test
AFIP_CUIT=
AFIP_POINT_OF_SALE=
AFIP_CERT_BASE64=
AFIP_KEY_BASE64=

# Seed inicial
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
RESTAURANT_NAME="Mi Restaurante"
```

## Estructura del Proyecto

```
src/
├── app/                  # App Router (rutas)
│   ├── (public)/         # Rutas públicas (menú, tracking)
│   ├── admin/            # Panel administrativo
│   ├── kitchen/          # Vista cocina
│   └── api/              # API Routes
├── actions/              # Server Actions
├── components/           # Componentes reutilizables
├── db/                   # Prisma client
├── domains/              # Lógica de negocio por dominio
├── lib/                  # Utilidades (auth, permisos, etc)
├── schemas/              # Validaciones Zod
├── services/             # Integraciones externas
├── types/                # TypeScript types
└── ui/                   # Componentes de UI por vista
```

## Rutas Principales

- `/` - Landing
- `/[slug]` - Menú público del restaurante
- `/order/[token]` - Tracking de pedido
- `/staff/login` - Login staff
- `/admin` - Panel admin (pedidos)
- `/admin/menu` - Gestión de menú
- `/admin/reports` - Reportes de ventas
- `/kitchen` - Vista cocina

## Desarrollo

```bash
# Desarrollo
npm run dev

# Build producción
npm run build

# Iniciar producción
npm start

# Linting
npm run lint

# Generar Prisma client
npx prisma generate

# Ver DB con Prisma Studio
npx prisma studio
```

## Licencia

MIT
