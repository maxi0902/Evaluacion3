# Guía del equipo · Sumativa N°3 · Nómada Austral

Esta guía dice **qué hace cada integrante, en qué carpeta, en qué archivo y para qué sirve cada cosa**. Léanla completa una vez (10 minutos) y después vayan directo a su sección.

> **Resumen.** La arquitectura (puerto, servicios, rutas, menú y portada) ya está hecha en esta base. Las 4 páginas de los casos de uso existen pero están vacías, con instrucciones adentro. **P2** completa Destinos y Pasajeros, **P3** completa Paquetes y Reservas, **P4** escribe los tests y junta todo. Cada uno trabaja en **su propia rama** y sube **solo sus archivos**.

## Índice

1. [Quién hace qué](#1-quién-hace-qué)
2. [Mapa del proyecto](#2-mapa-del-proyecto)
3. [Preparar el computador (todos)](#3-preparar-el-computador-todos)
4. [Subir esta base a GitHub (solo el dueño del repositorio)](#4-subir-esta-base-a-github-solo-el-dueño-del-repositorio)
5. [Descargar el repositorio y crear tu rama (todos)](#5-descargar-el-repositorio-y-crear-tu-rama-todos)
6. [Las tareas de cada integrante](#6-las-tareas-de-cada-integrante)
7. [Guardar y subir tu parte a GitHub](#7-guardar-y-subir-tu-parte-a-github)
8. [Integración final y entrega](#8-integración-final-y-entrega)
9. [Problemas comunes](#9-problemas-comunes)

---

## 1. Quién hace qué

| Integrante | Rol | Archivos que le pertenecen | Rama de Git | En el video |
|---|---|---|---|---|
| **P1** | Arquitecto y API | `src/api/*`, `src/App.jsx`, `src/components/NavbarApp.jsx`, `src/pages/InicioPage.jsx`, `README.md` | `main` (ya hecho) | Hito 1 |
| **P2** | Mantenedores | `src/pages/DestinosPage.jsx`, `src/pages/ClientesPage.jsx` | `p2-mantenedores` | Hito 2 |
| **P3** | Lógica y relaciones | `src/pages/PaquetesPage.jsx`, `src/pages/ReservasPage.jsx` | `p3-relaciones` | Hitos 3 y 4 |
| **P4** | QA e integración | 4 archivos nuevos en `src/tests/` | `p4-tests` | Presentación y Hito 5 |

**Regla de oro:** nadie edita archivos de otro. Si necesitas un cambio en un archivo ajeno, se lo pides a su dueño. Así Git nunca tiene conflictos.

**Textos acordados** (los tests los buscan, no los cambien):

- Botón para crear: **Guardar Registro**. En Reservas: **Reservar**.
- Botones de cada fila: **Eliminar** y, en Reservas, **Cancelar**.
- Cada input lleva `<Form.Label htmlFor="x">` y `id="x"` con los textos exactos de esta guía.

---

## 2. Mapa del proyecto

```
nomada-austral-frontend/
├── index.html              ← La ÚNICA página HTML. Por eso es una SPA (Single Page Application).
├── package.json            ← Librerías del proyecto y comandos (npm run dev, npm test).
├── package-lock.json       ← Versiones exactas: así los 4 instalan lo mismo. No se edita a mano.
├── vite.config.js          ← Configuración de Vite (servidor) y de Vitest (tests).
├── README.md               ← Para la entrega: integrantes y proyecto asignado.
├── GUIA-EQUIPO.md          ← Esta guía.
└── src/
    ├── main.jsx            ← Punto de partida: carga Bootstrap y dibuja <App /> dentro de index.html.
    ├── App.jsx             ← RUTAS: qué página se muestra en cada URL.                [P1 · listo]
    ├── api/
    │   ├── axiosConfig.js  ← Conexión al backend (puerto 8081) y traducción de errores 400. [P1 · listo]
    │   └── entidadService.js ← Una función por cada llamada a la API.               [P1 · listo]
    ├── components/
    │   ├── NavbarApp.jsx   ← Menú de arriba.                                          [P1 · listo]
    │   └── AlertaError.jsx ← Alerta roja que muestra los errores. Es del profe: no se toca.
    ├── pages/
    │   ├── InicioPage.jsx      ← Portada con los 4 módulos.                          [P1 · listo]
    │   ├── CrudEntidadPage.jsx ← EJEMPLO del profe (sucursales). Plantilla para copiar. Se borra al final.
    │   ├── DestinosPage.jsx    ← CU-01                                               [P2]
    │   ├── ClientesPage.jsx    ← CU-02                                               [P2]
    │   ├── PaquetesPage.jsx    ← CU-03                                               [P3]
    │   └── ReservasPage.jsx    ← CU-04                                               [P3]
    └── tests/
        ├── setup.js                 ← Activa comprobaciones como toBeInTheDocument().
        ├── CrudEntidadPage.test.jsx ← Test de EJEMPLO del profe. Se borra al final.
        └── (P4 crea aquí DestinosPage.test.jsx, ClientesPage.test.jsx, PaquetesPage.test.jsx y ReservasPage.test.jsx)
```

### El viaje de un dato (los cuatro deben saber explicarlo)

```
DestinosPage.jsx            llama a  destinoService.listar()          (src/api/entidadService.js)
entidadService.js           usa      apiClient.get('/destinos')       (src/api/axiosConfig.js)
axiosConfig.js              envía    GET http://localhost:8081/api/v1/destinos   → backend Spring Boot
backend                     responde JSON con la lista
DestinosPage.jsx            guarda   setItems(lista)  → React vuelve a dibujar la tabla con items.map(...)
```

Si el backend responde **400** (dato inválido o regla de negocio), el interceptor de `axiosConfig.js` lo convierte en un `Error` con un mensaje legible. La página lo atrapa en `catch (err)`, hace `setError(err.message)` y `<AlertaError mensaje={error} />` lo muestra en rojo.

---

## 3. Preparar el computador (todos)

### 3.1 Programas necesarios

Abre **PowerShell** (tecla Windows → escribe PowerShell → Enter) y ejecuta:

```powershell
git --version
node -v
java -version
```

| Programa | Versión mínima | Si no está instalado |
|---|---|---|
| Git | cualquiera | https://git-scm.com/download/win |
| Node.js | 18 | https://nodejs.org (versión LTS) |
| Java | 17 | https://adoptium.net (JDK 21) |

Recomendado: **VS Code** para editar (https://code.visualstudio.com).

### 3.2 Configurar Git (una sola vez por computador)

```powershell
git config --global user.name "Tu Nombre Apellido"
git config --global user.email "el-correo-de-tu-cuenta-github@ejemplo.com"
git config --global pull.rebase false
```

**Para qué:** cada commit queda firmado con tu nombre, así en GitHub se ve qué hizo cada uno. Usa el mismo correo de tu cuenta de GitHub. La tercera línea le dice a Git cómo juntar cambios cuando haces `git pull` (sin ella, Git a veces se niega con "Need to specify how to reconcile divergent branches").

### 3.3 Levantar el backend (cada uno en su propio computador)

El frontend se conecta a `localhost:8081`, o sea, **a tu propio computador**. Por eso cada integrante necesita el backend corriendo.

**Paso 1 — Descargar el backend del profe** (en el Escritorio, por ejemplo):

```powershell
cd $HOME\Desktop
git clone https://github.com/profe-robert/spring-nomada-austral.git
cd spring-nomada-austral
```

**Paso 2 — Arreglo obligatorio.** Al repositorio del profe le falta la carpeta `.mvn`. Sin ella, `mvnw.cmd` falla con *"Cannot start maven from wrapper"*. Este comando (una sola línea) crea el archivo que falta. **No cambia código del backend**: solo le dice al wrapper qué versión de Maven descargar.

```powershell
New-Item -ItemType Directory -Force .mvn\wrapper | Out-Null; Set-Content -Path .mvn\wrapper\maven-wrapper.properties -Encoding ascii -Value "wrapperVersion=3.3.4","distributionType=only-script","distributionUrl=https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.11/apache-maven-3.9.11-bin.zip"
```

**Paso 3 — Levantar el servidor:**

```powershell
.\mvnw.cmd spring-boot:run
```

La primera vez tarda 1 a 3 minutos (descarga Maven y librerías). Está listo cuando aparece `Started NomadaAustralApplication`. **No cierres esa ventana**: si la cierras, se apaga el backend. Para apagarlo a propósito: `Ctrl + C`.

**Paso 4 — Comprobar:** abre http://localhost:8081/swagger-ui/index.html en el navegador. Es la documentación de todos los endpoints. Antes de programar un formulario, abre su endpoint (por ejemplo `POST /api/v1/paquetes`) y mira el **Example Value**: es el JSON exacto que espera el backend.

El backend ya trae datos de ejemplo: destinos *Puerto Natales* y *San Pedro de Atacama*; paquetes *Circuito W Torres del Paine All Inclusive* ($520.000 por persona, 10 cupos) y *Travesía Astronómica y Valle de la Luna* ($380.000, 15 cupos); pasajeros *Matías Rojas* y *Valentina Soto*; y una reserva confirmada.

---

## 4. Subir esta base a GitHub (solo el dueño del repositorio)

Lo hace **una sola persona**. Los demás esperan la invitación y siguen en el paso 5.

**4.1** Copia `nomada-austral-frontend.zip` al Escritorio → clic derecho → **Extraer todo…** → **Extraer**. Queda la carpeta `nomada-austral-frontend` con `package.json` adentro. (Si quedó una carpeta dentro de otra con el mismo nombre, usa la que tiene `package.json`).

**4.2** En https://github.com: botón **+** (arriba a la derecha) → **New repository**.

- *Repository name:* `nomada-austral-frontend`
- *Private* (recomendado).
- **No** marques *Add a README file*, ni *.gitignore*, ni licencia. La base ya los trae; si GitHub crea archivos propios, el primer `push` choca.
- **Create repository**. Copia la URL que aparece: `https://github.com/TU-USUARIO/nomada-austral-frontend.git`

**4.3** En PowerShell, dentro de la carpeta (cambia `TU-USUARIO` por el tuyo):

```powershell
cd $HOME\Desktop\nomada-austral-frontend
git init
git add .
git commit -m "Base del proyecto: arquitectura P1 y esqueletos"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/nomada-austral-frontend.git
git push -u origin main
```

| Comando | Para qué sirve |
|---|---|
| `git init` | Convierte la carpeta en un repositorio Git (crea la carpeta oculta `.git`). |
| `git add .` | Marca todos los archivos para guardar. `node_modules` queda fuera gracias a `.gitignore`. |
| `git commit -m "…"` | Guarda una "foto" de los archivos con un mensaje. |
| `git branch -M main` | Le pone `main` de nombre a la rama principal. |
| `git remote add origin URL` | Conecta tu carpeta con el repositorio de GitHub. |
| `git push -u origin main` | Sube los commits a GitHub. La primera vez se abre el navegador para iniciar sesión. |

**4.4 Invitar al equipo:** en el repositorio → **Settings** → **Collaborators** → **Add people** → escribe el usuario de GitHub de cada compañero → **Add**. A cada uno le llega un correo con la invitación; tienen que aceptarla.

**4.5 Nombres en el README:** antes de invitar (o justo después), completa la tabla de integrantes en `README.md`, y luego `git add README.md`, `git commit -m "README con integrantes"` y `git push`.

---

## 5. Descargar el repositorio y crear tu rama (todos)

**5.1** Acepta la invitación (está en tu correo o en https://github.com/notifications).

**5.2** Clona e instala:

```powershell
cd $HOME\Desktop
git clone https://github.com/maxi0902/Evaluacion3.git
cd Evaluacion3
npm install
```

`npm install` descarga las librerías (React, Bootstrap, axios, Vitest…) en la carpeta `node_modules`. Tarda unos 30 segundos.

**5.3** Comprueba que todo funciona:

```powershell
npm run dev
```

Abre http://localhost:5173. Debes ver la portada *"Nómada Austral · Panel de Gestión"* y el menú con los 4 módulos (por ahora dicen *"Página en construcción"*). **Deja esa ventana abierta**: cada vez que guardes un archivo, la página se actualiza sola. Para los demás comandos abre **otra** ventana de PowerShell en la misma carpeta.

```powershell
npm test
```

Debe decir `1 passed`: es el test de ejemplo del profe.

**5.4** Crea tu rama (cada uno la suya):

```powershell
git checkout -b p2-mantenedores
```

P3 usa `p3-relaciones` y P4 usa `p4-tests`. **Para qué:** una rama es tu propia línea de trabajo; tus cambios no tocan `main` hasta que el dueño los acepta en GitHub. Para ver en qué rama estás: `git branch` (la que tiene `*`).

**5.5** Abre el proyecto en VS Code: `code .` (o *Archivo → Abrir carpeta*).

---

## 6. Las tareas de cada integrante

### P1 · Arquitecto y API (ya está hecho en esta base)

| Archivo | Qué se hizo | Para qué sirve |
|---|---|---|
| `src/api/axiosConfig.js` | `PUERTO_BACKEND = 8081` | Todas las llamadas van a `http://localhost:8081/api/v1`. El interceptor convierte los errores 400 en mensajes legibles. |
| `src/api/entidadService.js` | `destinoService`, `clienteService`, `paqueteService` y `reservaService` (con `cancelar`) | Un servicio por entidad. Las páginas llaman a estas funciones y nunca usan axios directo. |
| `src/App.jsx` | 4 rutas: `/destinos`, `/clientes`, `/paquetes`, `/reservas` | Decide qué página se muestra en cada URL. |
| `src/components/NavbarApp.jsx` | 4 enlaces con `NavLink` | Menú que cambia de página sin recargar. |
| `src/pages/InicioPage.jsx` | Tarjetas hacia los 4 módulos | Portada. |
| `src/pages/*Page.jsx` | 4 esqueletos | Para que las rutas funcionen desde el primer minuto. |

**Lo que le queda a P1:**

1. Completar los nombres en `README.md` (paso 4.5).
2. Si es el dueño del repositorio: revisar y aceptar los Pull Requests (paso 7.6).
3. Ayudar a P3 con Reservas, que es lo más largo.
4. Con P4: limpieza final y ZIP (sección 8).

**Qué estudiar para el Hito 1** (lo explica P1 en el video):

- Qué es una SPA: hay un solo `index.html` y React Router cambia el componente según la URL **sin pedirle otra página al servidor**.
- `BrowserRouter`, `Routes`, `Route`, y por qué se usa `NavLink` y no `<a href>` (el `<a>` recarga toda la página).
- Para qué sirve cada carpeta (`api/`, `components/`, `pages/`, `tests/`).
- `useState` (guarda lo que cambia) y `useEffect` con `[]` (carga los datos una vez al abrir la página). Usa `DestinosPage.jsx` de ejemplo cuando esté lista.
- En el video: navegar con DevTools abierto (F12 → pestaña *Red*) y mostrar que no se pide un documento nuevo.

---

### P2 · CU-01 Destinos y CU-02 Pasajeros

**Archivos:** `src/pages/DestinosPage.jsx` y `src/pages/ClientesPage.jsx` · **Rama:** `p2-mantenedores`

#### CU-01: `DestinosPage.jsx`, paso a paso

**Paso 1 — Copiar la plantilla.** Abre `src/pages/CrudEntidadPage.jsx` (el ejemplo del profe: una página de sucursales que funciona). `Ctrl + A`, `Ctrl + C`. Abre `src/pages/DestinosPage.jsx`, `Ctrl + A`, `Ctrl + V` (reemplaza todo). Borra el comentario *"EJEMPLO DEL PROFE"* que queda arriba.

**Paso 2 — Nombre de la función.** Cambia `export default function CrudEntidadPage()` por:

```jsx
export default function DestinosPage() {
```

**Paso 3 — Usar el servicio de destinos.** Cambia el import:

```jsx
import { destinoService } from '../api/entidadService';
```

y reemplaza `sucursalService` por `destinoService` en todo el archivo (en VS Code: `Ctrl + H`, buscar `sucursalService`, reemplazar por `destinoService`, *Reemplazar todo*). Quedan tres usos: `destinoService.listar()` en `cargarDatos`, `destinoService.crear(formulario)` en `handleSubmit` y `destinoService.eliminar(id)` en `handleEliminar`.

**Paso 4 — Estado del formulario.** Arriba de `export default function`, fuera del componente, agrega:

```jsx
const FORMULARIO_VACIO = { ciudad: '', pais: '', descripcion: '', imagenUrl: '' };
```

Dentro del componente, reemplaza el `useState` del formulario y el reseteo que está en `handleSubmit`:

```jsx
const [formulario, setFormulario] = useState(FORMULARIO_VACIO);

// en handleSubmit, después de destinoService.crear(formulario):
setFormulario(FORMULARIO_VACIO);
```

**Para qué:** los nombres (`ciudad`, `pais`, `descripcion`, `imagenUrl`) deben ser **iguales** a los del backend, porque el objeto `formulario` se envía tal cual como JSON en el `POST`.

**Paso 5 — Inputs.** Reemplaza los 4 `<Form.Group>` del ejemplo por estos:

```jsx
<Form.Group className="mb-2">
  <Form.Label htmlFor="ciudad">Ciudad</Form.Label>
  <Form.Control id="ciudad" name="ciudad" value={formulario.ciudad} onChange={handleChange} placeholder="Ej: Puerto Natales" />
</Form.Group>
<Form.Group className="mb-2">
  <Form.Label htmlFor="pais">País</Form.Label>
  <Form.Control id="pais" name="pais" value={formulario.pais} onChange={handleChange} placeholder="Ej: Chile" />
</Form.Group>
<Form.Group className="mb-2">
  <Form.Label htmlFor="descripcion">Descripción</Form.Label>
  <Form.Control id="descripcion" name="descripcion" value={formulario.descripcion} onChange={handleChange} />
</Form.Group>
<Form.Group className="mb-3">
  <Form.Label htmlFor="imagenUrl">URL de imagen</Form.Label>
  <Form.Control id="imagenUrl" name="imagenUrl" value={formulario.imagenUrl} onChange={handleChange} />
</Form.Group>
```

**Para qué:**
- `name` debe ser igual a la propiedad del estado, porque `handleChange` hace `{ ...formulario, [e.target.name]: e.target.value }`: copia el formulario y cambia solo el campo que se escribió.
- `value` + `onChange` = **formulario controlado**: React es el dueño del valor del input.
- `htmlFor` e `id` conectan la etiqueta con su input. Los tests buscan los inputs por el texto de la etiqueta.
- **No pongas `required`**: deja que valide el backend, así aparece la alerta 400.

**Paso 6 — Tabla.** Reemplaza el `<thead>` y el `items.map(...)`:

```jsx
<thead>
  <tr><th>ID</th><th>Ciudad</th><th>País</th><th>Descripción</th><th>Acciones</th></tr>
</thead>
```

```jsx
items.map((d) => (
  <tr key={d.id}>
    <td>{d.id}</td>
    <td>{d.ciudad}</td>
    <td>{d.pais}</td>
    <td>{d.descripcion}</td>
    <td>
      <Button variant="outline-danger" size="sm" onClick={() => handleEliminar(d.id)}>Eliminar</Button>
    </td>
  </tr>
))
```

La fila de "No hay registros disponibles" debe tener `colSpan="5"` (el número de columnas). **Para qué sirve `key`:** React la usa para saber qué fila cambió y no redibujar la tabla entera.

**Paso 7 — Títulos.** `<h2>`: *Gestión de Destinos*. Encabezados de las tarjetas: *Nuevo Destino* y *Destinos Registrados*. El botón del formulario se queda como **Guardar Registro**.

**Paso 8 — Probar** (backend corriendo + `npm run dev`), en http://localhost:5173/destinos:

- [ ] Se ven *Puerto Natales* y *San Pedro de Atacama*.
- [ ] Crear uno (ej. *Pucón*, *Chile*, *Volcán Villarrica*): aparece en la tabla.
- [ ] Eliminar **el que creaste**: desaparece. No elimines los destinos de ejemplo, porque tienen paquetes asociados y se rompen los listados de Paquetes y Reservas.
- [ ] Enviar el formulario vacío: alerta roja *"ciudad: El nombre de la ciudad es obligatorio | …"*.

**Paso 9 — Guardar en GitHub** (sección 7): `git add src/pages/DestinosPage.jsx`, `git commit -m "P2: CU-01 Destinos"`, `git push`.

#### CU-02: `ClientesPage.jsx`

Mismo procedimiento, pero copiando **tu `DestinosPage.jsx` ya funcionando** y cambiando esto:

| Qué | Valor |
|---|---|
| Función | `ClientesPage` |
| Servicio | `clienteService` |
| `FORMULARIO_VACIO` | `{ nombreCompleto: '', email: '', telefono: '', documentoIdentidad: '' }` |
| Inputs (label → `id`/`name`) | **Nombre completo** → `nombreCompleto` · **Email** → `email` · **Teléfono** → `telefono` · **Documento (RUT o pasaporte)** → `documentoIdentidad` |
| Columnas | ID, Nombre, Email, Teléfono, Documento, Acciones (`colSpan="6"`) |
| Celdas | `{c.id}` `{c.nombreCompleto}` `{c.email}` `{c.telefono}` `{c.documentoIdentidad}` y el botón Eliminar |
| Títulos | *Registro de Pasajeros*, *Nuevo Pasajero*, *Pasajeros Registrados* |

Prueba extra: email `correo-malo` → alerta *"email: Formato de correo electrónico inválido"*.

**Qué estudiar para el Hito 2** (lo explica P2 en el video):

- Formulario controlado (`value` + `onChange`) y la línea del `handleChange`.
- Cómo viaja el `POST` con JSON: en el navegador, F12 → *Red* → crea un destino → clic en la petición `destinos` → pestañas *Carga útil* (lo que enviaste) y *Respuesta* (código 201).
- `DELETE` por id, y por qué después se vuelve a llamar a `cargarDatos()`.
- `src/api/axiosConfig.js` (baseURL e interceptor) y `reservaService.cancelar` (`PATCH`), **aunque los escribió P1**: el Hito 2 pide explicarlos.
- Cómo `items.map(...)` dibuja una fila por cada dato.

---

### P3 · CU-03 Paquetes y CU-04 Reservas

**Archivos:** `src/pages/PaquetesPage.jsx` y `src/pages/ReservasPage.jsx` · **Rama:** `p3-relaciones`

**Antes de empezar:** lee (sin modificar) en el backend el archivo `spring-nomada-austral\src\main\java\cl\nomadaaustral\service\ReservaService.java`. Ahí están las reglas que vas a mostrar en el Hito 3: revisa que alcancen los cupos, los descuenta, calcula `totalPagar = precio × pasajeros`, pone el estado `CONFIRMADA`; y al cancelar cambia a `CANCELADA` y devuelve los cupos.

#### CU-03: `PaquetesPage.jsx`, paso a paso

**Paso 1 — Copiar la plantilla.** Igual que P2: copia `CrudEntidadPage.jsx` dentro de `PaquetesPage.jsx`, borra el comentario de arriba y renombra la función a `PaquetesPage`.

**Paso 2 — Importar dos servicios:**

```jsx
import { destinoService, paqueteService } from '../api/entidadService';
```

**Paso 3 — Estado.** Fuera del componente:

```jsx
const FORMULARIO_VACIO = { titulo: '', dias: '', precioPorPersona: '', cuposDisponibles: '', destinoId: '' };
```

Dentro, junto a los otros `useState`:

```jsx
const [destinos, setDestinos] = useState([]);
const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
```

**Paso 4 — Cargar paquetes y destinos a la vez.** Reemplaza `cargarDatos`:

```jsx
const cargarDatos = async () => {
  try {
    setCargando(true);
    setError('');
    const [listaPaquetes, listaDestinos] = await Promise.all([
      paqueteService.listar(),
      destinoService.listar(),
    ]);
    setItems(listaPaquetes);
    setDestinos(listaDestinos);
  } catch (err) {
    setError(err.message);
  } finally {
    setCargando(false);
  }
};
```

**Para qué:** `Promise.all` lanza las dos peticiones al mismo tiempo y espera las dos. Los destinos se usan para llenar el select.

**Paso 5 — Armar el JSON al guardar.** Reemplaza `handleSubmit`:

```jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    setError('');
    await paqueteService.crear({
      titulo: formulario.titulo,
      dias: Number(formulario.dias),
      precioPorPersona: Number(formulario.precioPorPersona),
      cuposDisponibles: Number(formulario.cuposDisponibles),
      destino: { id: Number(formulario.destinoId) },
    });
    setFormulario(FORMULARIO_VACIO);
    await cargarDatos();
  } catch (err) {
    setError(err.message);
  }
};
```

**Para qué:**
- Los inputs siempre entregan **texto** (`"6"`), por eso `Number()`.
- La relación `@ManyToOne` del backend se envía como **objeto con id**: `destino: { id: 1 }`. Si envías `destinoId: 1`, el backend responde 400.

`handleEliminar` queda igual que en la plantilla, pero con `paqueteService.eliminar(id)`.

**Paso 6 — Inputs.** Cuatro `<Form.Group>` como los de P2, con estos datos, y el select al final:

| Label | `id` / `name` | Extra |
|---|---|---|
| Título | `titulo` | |
| Días | `dias` | `type="number"` |
| Precio por persona | `precioPorPersona` | `type="number"` |
| Cupos disponibles | `cuposDisponibles` | `type="number"` |

```jsx
<Form.Group className="mb-3">
  <Form.Label htmlFor="destinoId">Destino</Form.Label>
  <Form.Select id="destinoId" name="destinoId" value={formulario.destinoId} onChange={handleChange}>
    <option value="">Seleccione un destino</option>
    {destinos.map((d) => (
      <option key={d.id} value={d.id}>{d.ciudad}, {d.pais}</option>
    ))}
  </Form.Select>
</Form.Group>
```

**Paso 7 — Tabla.** Columnas: ID, Título, Destino, Días, Precio, Cupos, Acciones (`colSpan="7"`). Celdas:

```jsx
<td>{p.id}</td>
<td>{p.titulo}</td>
<td>{p.destino?.ciudad}</td>
<td>{p.dias}</td>
<td>${p.precioPorPersona?.toLocaleString('es-CL')}</td>
<td>{p.cuposDisponibles}</td>
```

más el botón Eliminar. **Para qué sirve `?.`:** el backend devuelve el destino completo dentro de cada paquete; `?.` evita que la página se caiga si alguno viniera vacío.

**Paso 8 — Títulos:** *Paquetes Turísticos*, *Nuevo Paquete*, *Paquetes Disponibles*. Botón: **Guardar Registro**.

**Paso 9 — Probar** en `/paquetes`:

- [ ] Se ven los 2 paquetes con su ciudad.
- [ ] Crear uno eligiendo destino: aparece en la tabla.
- [ ] Precio `500` → alerta *"precioPorPersona: El precio mínimo es 1000"*.

#### CU-04: `ReservasPage.jsx` (el más importante: Hitos 3 y 4)

Esta página tiene tres listas, dos selects y un botón por fila. Escríbela con estos bloques, en orden (o copia la plantilla y ve reemplazando).

**Bloque 1 — Imports y estado:**

```jsx
import { useEffect, useState } from 'react';
import { Badge, Button, Card, Col, Form, Row, Spinner, Table } from 'react-bootstrap';
import { clienteService, paqueteService, reservaService } from '../api/entidadService';
import AlertaError from '../components/AlertaError';

const FORMULARIO_VACIO = { clienteId: '', paqueteId: '', fechaViaje: '', cantidadPasajeros: '' };

export default function ReservasPage() {
  const [reservas, setReservas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [paquetes, setPaquetes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
```

**Bloque 2 — Cargar las tres listas:**

```jsx
  const cargarDatos = async () => {
    try {
      setCargando(true);
      const [listaReservas, listaClientes, listaPaquetes] = await Promise.all([
        reservaService.listar(),
        clienteService.listar(),
        paqueteService.listar(),
      ]);
      setReservas(listaReservas);
      setClientes(listaClientes);
      setPaquetes(listaPaquetes);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleChange = (e) => setFormulario({ ...formulario, [e.target.name]: e.target.value });
```

**Bloque 3 — Crear la reserva:**

```jsx
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await reservaService.crear({
        fechaViaje: formulario.fechaViaje,                         // "2026-12-20" (input type="date")
        cantidadPasajeros: Number(formulario.cantidadPasajeros),
        cliente: { id: Number(formulario.clienteId) },
        paqueteTuristico: { id: Number(formulario.paqueteId) },    // ⚠️ paqueteTuristico, NO "paquete"
      });
      setFormulario(FORMULARIO_VACIO);
      await cargarDatos();                                         // recarga también los paquetes → cupos nuevos
    } catch (err) {
      setError(err.message);                                       // ej: "Cupos insuficientes. Disponibles: 10"
    }
  };
```

**Para qué:** el atributo se llama `paqueteTuristico` porque así se llama en `Reserva.java`; con `paquete` el backend responde 400. Después de crear, `cargarDatos()` vuelve a pedir **también los paquetes**: así los cupos descontados se ven al instante (eso es lo que pide el Hito 3).

**Bloque 4 — Cancelar con PATCH:**

```jsx
  const handleCancelar = async (id) => {
    try {
      setError('');
      await reservaService.cancelar(id);   // PATCH /api/v1/reservas/{id}/cancelar
      await cargarDatos();
    } catch (err) {
      setError(err.message);
    }
  };
```

**Bloque 5 — Formulario** (columna izquierda, dentro de `<Card.Body>`):

```jsx
<Form onSubmit={handleSubmit}>
  <Form.Group className="mb-2">
    <Form.Label htmlFor="clienteId">Cliente</Form.Label>
    <Form.Select id="clienteId" name="clienteId" value={formulario.clienteId} onChange={handleChange}>
      <option value="">Seleccione un cliente</option>
      {clientes.map((c) => (
        <option key={c.id} value={c.id}>{c.nombreCompleto}</option>
      ))}
    </Form.Select>
  </Form.Group>
  <Form.Group className="mb-2">
    <Form.Label htmlFor="paqueteId">Paquete turístico</Form.Label>
    <Form.Select id="paqueteId" name="paqueteId" value={formulario.paqueteId} onChange={handleChange}>
      <option value="">Seleccione un paquete</option>
      {paquetes.map((p) => (
        <option key={p.id} value={p.id}>{p.titulo} — cupos: {p.cuposDisponibles}</option>
      ))}
    </Form.Select>
  </Form.Group>
  <Form.Group className="mb-2">
    <Form.Label htmlFor="fechaViaje">Fecha de viaje</Form.Label>
    <Form.Control id="fechaViaje" name="fechaViaje" type="date" value={formulario.fechaViaje} onChange={handleChange} />
  </Form.Group>
  <Form.Group className="mb-3">
    <Form.Label htmlFor="cantidadPasajeros">Cantidad de pasajeros</Form.Label>
    <Form.Control id="cantidadPasajeros" name="cantidadPasajeros" type="number" value={formulario.cantidadPasajeros} onChange={handleChange} />
  </Form.Group>
  <Button type="submit" variant="success" className="w-100">Reservar</Button>
</Form>

<h6 className="mt-4">Cupos disponibles</h6>
{paquetes.map((p) => (
  <div key={p.id} className="d-flex justify-content-between small mb-1">
    <span>{p.titulo}</span>
    <Badge bg="info">{p.cuposDisponibles}</Badge>
  </div>
))}
```

El bloque *Cupos disponibles* es el que se mira en el video para ver cómo bajan y suben los cupos.

**Bloque 6 — Tabla** (columna derecha). Columnas: ID, Cliente, Paquete, Fecha, Pasajeros, Total, Estado, Acciones (`colSpan="8"`). Filas:

```jsx
reservas.map((r) => (
  <tr key={r.id}>
    <td>{r.id}</td>
    <td>{r.cliente?.nombreCompleto}</td>
    <td>{r.paqueteTuristico?.titulo}</td>
    <td>{r.fechaViaje}</td>
    <td>{r.cantidadPasajeros}</td>
    <td>${r.totalPagar?.toLocaleString('es-CL')}</td>
    <td>
      <Badge bg={r.estado === 'CONFIRMADA' ? 'success' : 'secondary'}>{r.estado}</Badge>
    </td>
    <td>
      {r.estado === 'CONFIRMADA' && (
        <Button variant="outline-danger" size="sm" onClick={() => handleCancelar(r.id)}>Cancelar</Button>
      )}
    </td>
  </tr>
))
```

**Para qué sirve `{condición && (...)}`:** dibuja el botón solo si la reserva está confirmada (renderizado condicional).

Títulos: *Reservas y Cupos*, *Nueva Reserva*, *Reservas Registradas*. No olvides `<AlertaError mensaje={error} onClose={() => setError('')} />` debajo del `<h2>`, igual que en la plantilla.

**Probar en `/reservas`** (esto es el ensayo de los Hitos 3 y 4):

- [ ] *Circuito W* muestra 10 cupos. Reservar **3** pasajeros: aparece la reserva `CONFIRMADA` con total **$1.560.000** y el paquete baja a **7** cupos.
- [ ] Cancelar esa reserva: pasa a `CANCELADA` y el paquete vuelve a **10** cupos.
- [ ] Reservar **999** pasajeros: alerta *"Cupos insuficientes. Disponibles: 10"*. ← Hito 4
- [ ] Enviar el formulario vacío: alerta con los campos obligatorios.

**Qué estudiar para los Hitos 3 y 4:** las reglas de `ReservaService.java`; por qué la relación va como `{ id }`; `Promise.all`; que el `value` de un `<Form.Select>` siempre es texto; diferencia entre `POST` (crear), `PUT` (reemplazar) y `PATCH` (cambiar una parte); y el camino del error: backend 400 → interceptor → `catch` → `setError` → `AlertaError`.

---

### P4 · Tests e integración

**Archivos:** 4 archivos nuevos en `src/tests/` · **Rama:** `p4-tests`

#### Cómo funciona un test (lo explicas en el Hito 5)

| Pieza | Qué hace |
|---|---|
| `render(<DestinosPage />)` | Dibuja la página en un navegador simulado (jsdom), sin abrir Chrome. |
| `vi.mock('../api/entidadService', ...)` | Reemplaza los servicios reales por funciones falsas (`vi.fn()`). **El test no necesita el backend.** |
| `mockResolvedValue(datos)` | "Cuando te llamen, responde OK con estos datos." |
| `mockRejectedValueOnce(new Error('...'))` | "La próxima vez, falla con este error." Simula el 400 del backend. |
| `screen.findBy...` / `screen.getBy...` | Buscan elementos como lo haría una persona. `findBy` **espera** a que aparezca; `getBy` exige que ya esté. |
| `userEvent` | Simula al usuario: `type` (escribir), `click`, `selectOptions` (elegir en un select). |
| `expect(...).toBeInTheDocument()` | Comprueba que algo está en pantalla. |

**Paso 1 —** Abre `src/tests/CrudEntidadPage.test.jsx` (ejemplo del profe), léelo con la tabla de arriba y corre `npm test`.

**Paso 2 — Crea los 4 archivos** en `src/tests/` (clic derecho en la carpeta `tests` → *Nuevo archivo*) con este contenido.

`src/tests/DestinosPage.test.jsx`

```jsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { destinoService } from '../api/entidadService';
import DestinosPage from '../pages/DestinosPage';

// Reemplaza el servicio real por funciones falsas: el test no necesita backend.
vi.mock('../api/entidadService', () => ({
  destinoService: { listar: vi.fn(), crear: vi.fn(), eliminar: vi.fn() },
}));

describe('DestinosPage (CU-01)', () => {
  it('muestra los destinos que entrega el backend', async () => {
    destinoService.listar.mockResolvedValueOnce([
      { id: 1, ciudad: 'Puerto Natales', pais: 'Chile', descripcion: 'Torres del Paine' },
    ]);

    render(<DestinosPage />);

    expect(await screen.findByText('Puerto Natales')).toBeInTheDocument();
    expect(screen.getByText('Torres del Paine')).toBeInTheDocument();
  });

  it('envía el formulario y recarga la tabla', async () => {
    const user = userEvent.setup();
    destinoService.listar
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([{ id: 3, ciudad: 'Pucón', pais: 'Chile', descripcion: 'Volcán Villarrica' }]);
    destinoService.crear.mockResolvedValueOnce({ id: 3 });

    render(<DestinosPage />);

    await user.type(screen.getByLabelText(/Ciudad/i), 'Pucón');
    await user.type(screen.getByLabelText(/País/i), 'Chile');
    await user.type(screen.getByLabelText(/Descripción/i), 'Volcán Villarrica');
    await user.click(screen.getByRole('button', { name: /Guardar Registro/i }));

    await waitFor(() => expect(destinoService.crear).toHaveBeenCalledTimes(1));
    expect(await screen.findByText('Pucón')).toBeInTheDocument();
  });

  it('muestra la alerta cuando el backend rechaza los datos', async () => {
    const user = userEvent.setup();
    destinoService.listar.mockResolvedValueOnce([]);
    destinoService.crear.mockRejectedValueOnce(new Error('ciudad: El nombre de la ciudad es obligatorio'));

    render(<DestinosPage />);
    await user.click(screen.getByRole('button', { name: /Guardar Registro/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('El nombre de la ciudad es obligatorio');
  });
});
```

`src/tests/ClientesPage.test.jsx`

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { clienteService } from '../api/entidadService';
import ClientesPage from '../pages/ClientesPage';

vi.mock('../api/entidadService', () => ({
  clienteService: { listar: vi.fn(), crear: vi.fn(), eliminar: vi.fn() },
}));

describe('ClientesPage (CU-02)', () => {
  it('muestra los pasajeros que entrega el backend', async () => {
    clienteService.listar.mockResolvedValueOnce([
      { id: 1, nombreCompleto: 'Matías Rojas', email: 'matias@email.cl', telefono: '+56911223344', documentoIdentidad: '19.234.567-8' },
    ]);

    render(<ClientesPage />);

    expect(await screen.findByText('Matías Rojas')).toBeInTheDocument();
    expect(screen.getByText('matias@email.cl')).toBeInTheDocument();
  });

  it('muestra la alerta si el email no es válido', async () => {
    const user = userEvent.setup();
    clienteService.listar.mockResolvedValueOnce([]);
    clienteService.crear.mockRejectedValueOnce(new Error('email: Formato de correo electrónico inválido'));

    render(<ClientesPage />);
    await user.type(screen.getByLabelText(/Email/i), 'correo-malo');
    await user.click(screen.getByRole('button', { name: /Guardar Registro/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Formato de correo electrónico inválido');
  });
});
```

`src/tests/PaquetesPage.test.jsx`

```jsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { destinoService, paqueteService } from '../api/entidadService';
import PaquetesPage from '../pages/PaquetesPage';

// Esta página usa DOS servicios, así que se mockean los dos.
vi.mock('../api/entidadService', () => ({
  paqueteService: { listar: vi.fn(), crear: vi.fn(), eliminar: vi.fn() },
  destinoService: { listar: vi.fn() },
}));

describe('PaquetesPage (CU-03)', () => {
  it('muestra los paquetes con su destino', async () => {
    paqueteService.listar.mockResolvedValue([
      { id: 1, titulo: 'Circuito W', dias: 5, precioPorPersona: 520000, cuposDisponibles: 10, destino: { id: 1, ciudad: 'Puerto Natales', pais: 'Chile' } },
    ]);
    destinoService.listar.mockResolvedValue([]);

    render(<PaquetesPage />);

    expect(await screen.findByText('Circuito W')).toBeInTheDocument();
    expect(screen.getByText('Puerto Natales')).toBeInTheDocument();
  });

  it('envía los números con Number() y el destino como objeto { id }', async () => {
    const user = userEvent.setup();
    paqueteService.listar.mockResolvedValue([]);
    destinoService.listar.mockResolvedValue([{ id: 1, ciudad: 'Puerto Natales', pais: 'Chile' }]);
    paqueteService.crear.mockResolvedValueOnce({ id: 3 });

    render(<PaquetesPage />);

    await screen.findByRole('option', { name: 'Puerto Natales, Chile' });
    await user.type(screen.getByLabelText(/Título/i), 'Ruta Austral');
    await user.type(screen.getByLabelText(/Días/i), '6');
    await user.type(screen.getByLabelText(/Precio/i), '450000');
    await user.type(screen.getByLabelText(/Cupos/i), '12');
    await user.selectOptions(screen.getByLabelText(/Destino/i), '1');
    await user.click(screen.getByRole('button', { name: /Guardar Registro/i }));

    await waitFor(() =>
      expect(paqueteService.crear).toHaveBeenCalledWith({
        titulo: 'Ruta Austral',
        dias: 6,
        precioPorPersona: 450000,
        cuposDisponibles: 12,
        destino: { id: 1 },
      })
    );
  });

  it('muestra la alerta cuando el backend rechaza el paquete', async () => {
    const user = userEvent.setup();
    paqueteService.listar.mockResolvedValue([]);
    destinoService.listar.mockResolvedValue([]);
    paqueteService.crear.mockRejectedValueOnce(new Error('precioPorPersona: El precio mínimo es 1000'));

    render(<PaquetesPage />);
    await user.click(screen.getByRole('button', { name: /Guardar Registro/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('El precio mínimo es 1000');
  });
});
```

`src/tests/ReservasPage.test.jsx`

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { clienteService, paqueteService, reservaService } from '../api/entidadService';
import ReservasPage from '../pages/ReservasPage';

// Esta página usa TRES servicios: se mockean los tres.
vi.mock('../api/entidadService', () => ({
  reservaService: { listar: vi.fn(), crear: vi.fn(), cancelar: vi.fn() },
  clienteService: { listar: vi.fn() },
  paqueteService: { listar: vi.fn() },
}));

describe('ReservasPage (CU-04)', () => {
  it('lista las reservas con su estado', async () => {
    reservaService.listar.mockResolvedValue([
      {
        id: 1, fechaViaje: '2026-12-20', cantidadPasajeros: 2, totalPagar: 1040000, estado: 'CONFIRMADA',
        cliente: { id: 1, nombreCompleto: 'Matías Rojas' },
        paqueteTuristico: { id: 1, titulo: 'Circuito W', cuposDisponibles: 8 },
      },
    ]);
    clienteService.listar.mockResolvedValue([]);
    paqueteService.listar.mockResolvedValue([]);

    render(<ReservasPage />);

    expect(await screen.findByText('Matías Rojas')).toBeInTheDocument();
    expect(screen.getByText('CONFIRMADA')).toBeInTheDocument();
  });

  it('muestra la alerta 400 cuando no hay cupos', async () => {
    const user = userEvent.setup();
    reservaService.listar.mockResolvedValue([]);
    clienteService.listar.mockResolvedValue([{ id: 1, nombreCompleto: 'Matías Rojas' }]);
    paqueteService.listar.mockResolvedValue([{ id: 1, titulo: 'Circuito W', cuposDisponibles: 2 }]);
    reservaService.crear.mockRejectedValueOnce(new Error('Cupos insuficientes. Disponibles: 2'));

    render(<ReservasPage />);

    await screen.findByRole('option', { name: 'Matías Rojas' });
    await user.selectOptions(screen.getByLabelText(/Cliente/i), '1');
    await user.selectOptions(screen.getByLabelText(/Paquete/i), '1');
    await user.type(screen.getByLabelText(/pasajeros/i), '5');
    await user.click(screen.getByRole('button', { name: /Reservar/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Cupos insuficientes');
  });

  it('cancela una reserva con PATCH y recarga', async () => {
    const user = userEvent.setup();
    reservaService.listar.mockResolvedValue([
      {
        id: 7, fechaViaje: '2026-12-20', cantidadPasajeros: 3, totalPagar: 1560000, estado: 'CONFIRMADA',
        cliente: { id: 1, nombreCompleto: 'Valentina Soto' },
        paqueteTuristico: { id: 1, titulo: 'Circuito W' },
      },
    ]);
    clienteService.listar.mockResolvedValue([]);
    paqueteService.listar.mockResolvedValue([]);
    reservaService.cancelar.mockResolvedValueOnce({ id: 7, estado: 'CANCELADA' });

    render(<ReservasPage />);
    await user.click(await screen.findByRole('button', { name: /Cancelar/i }));

    expect(reservaService.cancelar).toHaveBeenCalledWith(7);
  });
});
```

**Paso 3 — Ojo con el orden.** Un test pasa cuando **su página está terminada**. Mientras P2 y P3 trabajan, en tu rama las páginas siguen siendo esqueletos y tus tests saldrán en **rojo**: es normal. Cuando el dueño acepte el Pull Request de P2 o de P3, trae esos cambios a tu rama y vuelve a correr los tests:

```powershell
git pull --no-edit origin main
npm test
```

**Paso 4 — Si un test falla, lee el mensaje:**

| Mensaje | Qué significa |
|---|---|
| `Unable to find a label with the text of: /Ciudad/i` | El label de la página no coincide con esta guía. Avísale al dueño de la página. |
| `Unable to find role="button" and name /Guardar Registro/i` | El botón tiene otro texto. |
| `Unable to find role="alert"` | La página no muestra `<AlertaError />` en el `catch`. |
| `... is not a function` | Al `vi.mock` le falta esa función (por ejemplo `cancelar`). |

**Qué estudiar para el Hito 5:** la tabla de *Cómo funciona un test*, y por qué se mockea: así se prueba la pantalla con datos controlados, sin depender de que el backend esté prendido ni de sus datos.

---

## 7. Guardar y subir tu parte a GitHub

Hazlo **cada vez que algo funcione**, no esperes al final.

**7.1 Ver qué cambió:**

```powershell
git status
```

Los archivos modificados aparecen en rojo. Deberían ser **solo los tuyos**.

**7.2 Agregar SOLO tus archivos:**

```powershell
git add src/pages/DestinosPage.jsx src/pages/ClientesPage.jsx
```

P3: `git add src/pages/PaquetesPage.jsx src/pages/ReservasPage.jsx` · P4: `git add src/tests`

No uses `git add .`: podrías subir sin querer cambios de otros archivos (por ejemplo `package-lock.json`) y provocar conflictos.

**7.3 Commit (guardar la foto con un mensaje que diga qué hiciste):**

```powershell
git commit -m "P2: CU-01 Destinos funcionando"
```

**7.4 Subir tu rama.** La primera vez:

```powershell
git push -u origin p2-mantenedores
```

Las siguientes veces basta con `git push`. La primera vez se abre el navegador para iniciar sesión: **entra con TU cuenta de GitHub**.

**7.5 Pedir que tu trabajo entre a `main` (Pull Request).** En la página del repositorio aparece un aviso amarillo *"p2-mantenedores had recent pushes"* → **Compare & pull request** → título (ej. *P2: Destinos y Pasajeros*) → **Create pull request**.

**7.6 El dueño acepta:** abre el Pull Request → pestaña *Files changed* para revisar → **Merge pull request** → **Confirm merge**. Como cada uno toca archivos distintos, no hay conflictos. No borres la rama después del merge: el integrante puede seguir subiendo cambios en ella y abrir otro Pull Request.

**7.7 Traer a tu rama lo que ya entró a `main`** (por ejemplo, P4 necesita las páginas de P2 y P3):

```powershell
git pull --no-edit origin main
```

---

## 8. Integración final y entrega

Lo hacen **P4 y P1** cuando estén aceptados los Pull Requests de P2, P3 y P4. **El ZIP debe estar subido a las 2 h 15 de clase** (el cierre es a las 2 h 30; esos 15 minutos son colchón).

**8.1 Probar todo junto** (en la carpeta del integrador):

```powershell
git checkout main
git pull --no-edit origin main
npm install
npm test
npm run dev
```

- [ ] `npm test`: las 4 suites del equipo en verde (más la del ejemplo, que se borra en el paso 8.2).
- [ ] Las 5 vistas navegan sin recargar y sin errores en la consola del navegador (F12 → *Consola*).
- [ ] En Reservas se ve la alerta del error 400.

**8.2 Borrar el ejemplo del profe** (no es parte de Nómada Austral):

```powershell
git checkout -b limpieza-final
git rm src/pages/CrudEntidadPage.jsx src/tests/CrudEntidadPage.test.jsx
```

Luego abre `src/api/entidadService.js` y borra el bloque final, desde el comentario `// ── SOLO PARA EL EJEMPLO DEL PROFE` hasta la línea `export const sucursalService = crearServicioCrud('sucursales');`. Guarda y comprueba:

```powershell
npm test
npm run build
```

Debe decir `4 passed` y la compilación sin errores. Sube la limpieza:

```powershell
git add src/api/entidadService.js
git commit -m "Limpieza: quitar el ejemplo del profe"
git push -u origin limpieza-final
```

Pull Request → Merge (igual que en 7.5 y 7.6).

**8.3 Crear el ZIP** (sin `node_modules`, sin `dist` y sin `.git`):

```powershell
git checkout main
git pull --no-edit origin main
Get-ChildItem -Path . -Exclude node_modules,dist,.git | Compress-Archive -DestinationPath ..\NomadaAustral-entrega.zip -Force
```

Queda `NomadaAustral-entrega.zip` en la carpeta de arriba (el Escritorio). Revisa que el `README.md` tenga los nombres y **súbelo a la plataforma**.

**8.4 Antes de grabar el video:** deja los datos como nuevos. Apaga el backend (`Ctrl + C`), borra el archivo `nomada_austral.db` de la carpeta `spring-nomada-austral` y vuelve a levantarlo con `.\mvnw.cmd spring-boot:run`: se cargan otra vez los datos de ejemplo. Es la base de datos, no el código.

---

## 9. Problemas comunes

| Síntoma | Causa | Solución |
|---|---|---|
| `Cannot start maven from wrapper` | Falta la carpeta `.mvn` del backend | Paso 3.3, paso 2. |
| Alerta *"Error de conexión con el servidor."* | El backend está apagado | Levántalo (paso 3.3) y recarga la página. |
| 400 *"paqueteTuristico: Debe especificar el paquete turístico"* | Se envió `paquete` en vez de `paqueteTuristico` | Bloque 3 de Reservas. |
| *"Destino no encontrado con ID: 0"* o *"Cliente no encontrado con ID: 0"* | No se eligió una opción en el select | Elegir una opción antes de guardar. |
| Los cupos no cambian después de reservar | No se recargan los paquetes | `cargarDatos()` debe pedir también `paqueteService.listar()`. |
| Los listados de Paquetes o Reservas fallan | Se borró un destino o pasajero que tenía paquetes o reservas | Reiniciar los datos (paso 8.4). |
| `fatal: not a git repository` | No estás en la carpeta del proyecto | `cd $HOME\Desktop\Evaluacion3` |
| `fatal: Need to specify how to reconcile divergent branches` | Falta configurar `pull` | `git config --global pull.rebase false` |
| `git push` rechazado: *Updates were rejected* | En GitHub hay cambios que no tienes | `git pull --no-edit origin <tu-rama>` y luego `git push`. |
| `Permission denied` o error 403 al hacer `push` | No aceptaste la invitación, o Windows guardó otra cuenta | Acepta la invitación. Si sigue: *Panel de control → Administrador de credenciales → Credenciales de Windows* → borra la de `github.com` y vuelve a hacer `push`. |
| Después de `git pull` aparece una pantalla negra rara (Vim) | Git pide un mensaje para el merge | Escribe `:wq` y Enter. Para evitarlo usa `git pull --no-edit`. |
| `No test suite found in file` | Hay un archivo de test vacío | Escribe al menos un `it(...)` o bórralo. |
| `npm run dev` abre en el puerto 5174 | Ya hay otra ventana con `npm run dev` | Cierra la otra o usa la URL que muestra. |
