# Nómada Austral — Frontend React

**Sumativa N°3 · Fullstack Arcade Edition**
**Proyecto asignado:** Nómada Austral (`spring-nomada-austral`, backend en el puerto **8081**)

## Integrantes

| Rol | Nombre | Usuario GitHub | Casos de uso |
|---|---|---|---|
| P1 · Arquitecto y API | Maximiliano Morales | maxi0902 | Rutas, menú, servicios |
| P2 · Mantenedores | Rodrigo Valdivia | GoldenDeer4Ya | CU-01 Destinos, CU-02 Pasajeros |
| P3 · Lógica y relaciones | Constanza Sarmiento | wichyt | CU-03 Paquetes, CU-04 Reservas |
| P4 · QA e integración | Camila Cornejo | Rachelc-crypto | Tests con Vitest |

## Tecnologías

React 19 + Vite · React Router DOM · Axios · React-Bootstrap · Vitest + Testing Library

## Cómo ejecutar

1. **Backend** (en la carpeta `spring-nomada-austral`): `.\mvnw.cmd spring-boot:run`
   Swagger: http://localhost:8081/swagger-ui/index.html
2. **Frontend** (en esta carpeta): `npm install` y luego `npm run dev` → http://localhost:5173
3. **Tests:** `npm test`

## Módulos

| Ruta | Caso de uso | Endpoints |
|---|---|---|
| `/destinos` | CU-01 Gestión de Destinos | `GET` `POST` `DELETE /api/v1/destinos` |
| `/clientes` | CU-02 Registro de Pasajeros | `GET` `POST` `DELETE /api/v1/clientes` |
| `/paquetes` | CU-03 Paquetes Turísticos | `GET` `POST /api/v1/paquetes` |
| `/reservas` | CU-04 Reservas y Cupos | `GET` `POST /api/v1/reservas` · `PATCH /api/v1/reservas/{id}/cancelar` |

## Para el equipo

El paso a paso de cada integrante está en [GUIA-EQUIPO.md](GUIA-EQUIPO.md). 
 
 