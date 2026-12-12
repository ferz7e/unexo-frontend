# Unexo | Frontend

Interfaz web de **Unexo**, una red social para que los estudiantes de la Universidad Nacional de San Juan (UNSJ) compartan y encuentren material de estudio.

**[Ver la demo](https://unexo.demo-preview.online)** (esta misma interfaz, con datos simulados) | **[Ver el backend](https://github.com/ferz7e/unexo-backend)**

> Proyecto propio, publicado en enero de 2026. Ya no está en producción: el código queda como muestra de trabajo.

## El problema

El material de estudio circulaba en grupos cerrados y carpetas sueltas. Quien no conocía a alguien de su carrera, no lo encontraba. La falta de información y de herramientas es uno de los motivos por los que se abandona una carrera.

Unexo reunió ese material en un solo lugar, ordenado por facultad, carrera, año y materia.

## Resultados

- **80 usuarios** en la primera semana.
- **4 clientes** compraron anuncios dentro de la plataforma.

## Qué se puede hacer

| Quién | Qué ve |
|---|---|
| **Visitante** | Busca aportes con filtros y entra al detalle de cada uno |
| **Usuario** | Publica, guarda, descarga y reporta aportes, y maneja su cuenta |
| **Administrador** | Modera aportes, usuarios y reportes |
| **Fundador** | Suma la gestión de administradores, anuncios, registros y estadísticas |

En la demo podés entrar con cada rol:

| Rol | Email | Contraseña |
|---|---|---|
| Usuario | `demo@unexo.demo` | Cualquier texto de 8 caracteres o más |
| Administrador | `admin@unexo.demo` | Igual |
| Fundador | `founder@unexo.demo` | Igual |

## Tecnologías

React 19, TypeScript, Vite, Chakra UI, Tailwind CSS, Zustand, React Router, React Hook Form, Recharts y Axios.

## Arquitectura

El código está dividido por tema, no por tipo de archivo. Cada carpeta reúne sus páginas, sus componentes y su estado:

```text
src/
├── auth/           Registro, inicio de sesión y recuperación de contraseña
├── contribution/   Publicar y ver aportes
├── filter/         Búsqueda y filtros
├── user/           Panel y cuenta del usuario
├── admin/          Panel de moderación
├── founder/        Panel del fundador
├── ad/             Anuncios y contratos
├── routes/         Control de acceso por rol
└── components/     Componentes compartidos
```

Dos partes que vale la pena mirar:

- **Acceso por rol:** [`RouteWrapper.tsx`](src/routes/RouteWrapper.tsx) decide quién entra a cada ruta y lleva a cada usuario a su panel. El backend vuelve a controlar los permisos en cada pedido.
- **Sesión:** [`sessionProvider.tsx`](src/auth/providers/sessionProvider.tsx) consulta la sesión antes de mostrar la aplicación, para que nadie vea por un instante una pantalla que no le corresponde.

## Cómo correrlo

Necesitás Node.js 20.19 o superior y el [backend](https://github.com/ferz7e/unexo-backend) funcionando.

1. Instalá las dependencias:

   ```bash
   npm install
   ```

2. Creá un archivo `.env` en la raíz:

   ```env
   VITE_API_URL=http://localhost:5001
   ```

3. Levantá la aplicación:

   ```bash
   npm run dev
   ```

Queda en `http://localhost:5173`.

## Autor

**Fernando Zárate**, desarrollador Full Stack. Hice el producto completo: idea, diseño, frontend, backend y despliegue.

[LinkedIn](https://www.linkedin.com/in/ferz7e/) | [GitHub](https://github.com/ferz7e)

## Licencia

El código se puede leer, pero no está permitido usarlo ni redistribuirlo sin autorización. Ver [LICENSE.md](LICENSE.md).
