# Usar ATBOffice con asistentes de IA (MCP)

ATBOffice incluye un puente local integrado llamado **MCP** (*Model Context Protocol*). Una vez que lo activas, las apps de IA que ya utilizas — como **Claude Desktop**, **Cursor**, **Antigravity** o **Claude Code** — pueden leer, escribir, dar formato y exportar tus archivos de Word (`.docx`), Excel (`.xlsx`) y PowerPoint (`.pptx`) directamente en tu computadora, como un compañero útil sentado a tu lado.

- **Desactivado hasta que lo enciendes**: nada se ejecuta en segundo plano salvo que hagas clic en **Iniciar**.
- **Observa cada cambio en vivo y deshazlo cuando quieras**: las ediciones aparecen directamente en pantalla en **Quire**, **Ledger** o **Lectern**, y al pulsar `Ctrl+Z` (`Cmd+Z` en macOS) se deshacen igual que si las hubieras escrito tú.
- **Sin nada extra que instalar**: ya viene integrado en las descargas estándar de **macOS (DMG)**, **Windows** y **Linux**.

> [!NOTE]
> La versión de **Mac App Store** se ejecuta dentro del App Sandbox de Apple y no puede incluir MCP local. En macOS, descarga la versión DMG directa notarizada desde [Descarga e instalación](download.md) para usar esta función. *(Si ejecutas ATBOffice desde el código fuente de Python, instala una sola vez el extra opcional con `python -m pip install -e ".[mcp]"`.)*

---

## Dos formas cotidianas de usarlo

| Modalidad | Ideal para | Qué ves |
| :--- | :--- | :--- |
| **1. Editar juntos en vivo** *(Recomendado para principiantes)* | Pulir un documento, añadir una tabla o estilizar diapositivas mientras miras | Cada cambio aparece directamente dentro de tu ventana abierta de ATBOffice; pulsa `Ctrl+Z` / `Cmd+Z` si no te convence. |
| **2. Trabajo por lotes en segundo plano** | Convertir toda una carpeta a PDF o resumir varias hojas de cálculo a la vez | Trabaja discretamente en segundo plano sin abrir ventanas y luego guarda los archivos terminados. |

Solo necesitas configurarlo **una vez** usando el **modo inteligente (Smart mode)**: ATBOffice elige automáticamente la opción adecuada (edita tus ventanas abiertas cuando ATBOffice está en marcha con MCP activado, o procesa archivos directamente cuando no lo está).

---

## Configuración paso a paso (3 pasos sencillos)

No necesitas memorizar comandos ni editar archivos complicados desde cero: la **Consola MCP** integrada de ATBOffice genera el texto exacto para copiar y pegar.

### Paso 1: Activa el servidor MCP en ATBOffice

1. Abre ATBOffice y haz clic en **Herramientas → Consola de Asistente de IA (MCP)…** (o haz clic en el pequeño indicador **MCP** en la esquina inferior derecha de cualquier ventana).
2. Haz clic en **Iniciar servidor MCP** en la esquina superior derecha.
3. Revisa la línea de estado superior izquierda: en cuanto veas el punto azul y `Listening on http://127.0.0.1:7345/mcp`, el servidor está listo.

*(Consejo: hay dos casillas opcionales justo debajo de la línea de estado.)*

- **Iniciar automáticamente con ATBOffice**: márcala si usas asistentes de IA a menudo y no quieres hacer clic en **Iniciar** cada vez que abres la app.
- **Restringir solo a los documentos abiertos actualmente**: márcala para mayor tranquilidad. Tu app de IA solo podrá tocar los documentos que ya tengas abiertos en pantalla, y no podrá abrir, crear ni sobrescribir otros archivos de tu computadora.

---

### Paso 2: Conecta tu app de IA (elige el Método 1 o el Método 2)

La mayoría de las personas deberían usar el **Método 1**. Usa el **Método 2** únicamente si tu app de IA pide de forma específica una URL web local.

#### Método 1: Configuración estándar de aplicación *(Recomendado — funciona con Claude Desktop, Cursor, Antigravity y Claude Code)*

1. En la **Consola de Asistente de IA (MCP)**, haz clic en la pestaña **Configuración de cliente**.
2. En el menú desplegable **Cliente**, elige tu app de IA (por ejemplo, **Claude Desktop**).
3. Mantén seleccionada la primera opción: **Smart mode: edit the documents open on screen, or work on files directly when ATBOffice is not running**.
4. Haz clic en **Probar conexión** abajo y confirma que muestre **`Connected. Tools available: 15`**.
5. Haz clic en **Copiar** en la esquina inferior izquierda.
6. Mira la línea que aparece justo encima del cuadro de texto: te indica exactamente qué archivo debes abrir (consulta la pestaña de tu sistema operativo abajo). Abre ese archivo en cualquier editor de texto, pega el texto copiado y guárdalo.

![Consola del Asistente de IA (MCP) de ATBOffice mostrando la configuración del cliente stdio Claude Desktop](/guide/assets/images/mcp-console-client-claude.png)
*Sigue la consola de arriba abajo: confirma el punto azul `Listening on...` (1), selecciona **Claude Desktop** y **Smart mode** (2), comprueba **`Connected. Tools available: 15`** con **Probar conexión** (3) y luego haz clic en **Copiar** (4). (La distribución y los botones son idénticos en Windows y Linux; al hacer clic en **Copiar** se inserta automáticamente la ruta correcta de tu equipo.)*

Elige tu sistema operativo abajo para revisar las rutas de configuración, el JSON de ejemplo y los consejos de cada plataforma (al cambiar una vez se actualizan todas las pestañas de esta página):

=== "macOS"

    **Ubicaciones de los archivos de configuración**

    - **Claude Desktop**: `~/Library/Application Support/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **Configuración JSON de ejemplo**

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Comando de una sola línea para Claude Code**

    ```bash
    claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp
    ```

    !!! important "Notas para macOS"

        Al hacer clic en **Copiar** en la consola siempre se rellena automáticamente la ruta correcta. Si alguna vez la escribes a mano, usa siempre `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (el `CFBundleExecutable` real de la app). **No** uses `.../Contents/MacOS/ATBOffice`: en sistemas APFS que no distinguen mayúsculas de minúsculas, apunta al enlace simbólico del directorio de datos `../Resources/atboffice` y falla con `PermissionError: [Errno 13] Permission denied`. Ten en cuenta también que la compilación de **Mac App Store** se ejecuta en el App Sandbox de Apple sin MCP local; usa el DMG notarizado desde [Descarga e instalación](download.md).

=== "Windows"

    **Ubicaciones de los archivos de configuración**

    - **Claude Desktop**: `%APPDATA%\Claude\claude_desktop_config.json` (normalmente `C:\Users\<YourName>\AppData\Roaming\Claude\claude_desktop_config.json` — escribe `%APPDATA%\Claude` en la barra de direcciones del Explorador de archivos para abrirlo)
    - **Cursor**: `%USERPROFILE%\.cursor\mcp.json`
    - **Antigravity**: `%USERPROFILE%\.gemini\antigravity\mcp_config.json`

    **Configuración JSON de ejemplo** (sustituye por la carpeta donde extrajiste el ZIP portátil, como `%LOCALAPPDATA%\ATBOffice` o `D:\Apps\ATBOffice`)

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "C:\\Users\\<YourName>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Comando de una sola línea para Claude Code** (PowerShell / Símbolo del sistema)

    ```powershell
    claude mcp add --scope user atboffice -- "C:\Users\<YourName>\AppData\Local\ATBOffice\atboffice.exe" --mcp
    ```

    !!! note "Notas para Windows"

        - Las barras invertidas dentro de JSON deben ir duplicadas (`\\`). Al hacer clic en **Copiar** en la Consola MCP se escapan automáticamente.
        - Si usas la edición portátil `.zip` y alguna vez mueves la carpeta extraída, vuelve a abrir la Consola MCP y haz clic en **Copiar** de nuevo para actualizar la ruta; el instalador `.exe` usa una carpeta de instalación fija.
        - Si Windows SmartScreen muestra *"Windows protegió su PC"* en el primer inicio, verifica el hash SHA-256 como se indica en [Descarga e instalación](download.md) y haz clic en **Más información → Ejecutar de todas formas**.

=== "Linux"

    **Ubicaciones de los archivos de configuración**

    - **Claude Desktop**: `~/.config/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **Ruta del ejecutable según el método de instalación**

    - Gestor de paquetes (`apt` / `dnf` / `zypper` / AUR — `.deb`, `.rpm`, `atboffice-bin`): `/usr/bin/atboffice`
    - **AppImage** portátil: `/path/to/ATBOffice-<version>-linux-x86_64.AppImage` (la consola registra la ruta del propio archivo `.AppImage`, no el directorio temporal de montaje)
    - **`.tar.gz`** portátil: `/path/to/ATBOffice-<version>-linux-x86_64/bin/atboffice`

    **Configuración JSON de ejemplo** (ejemplo de gestor de paquetes; sustituye la ruta anterior para AppImage o `.tar.gz`)

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "/usr/bin/atboffice",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Comando de una sola línea para Claude Code** (sustituye por tu ruta absoluta para AppImage o `.tar.gz`)

    ```bash
    claude mcp add --scope user atboffice -- /usr/bin/atboffice --mcp
    ```

    !!! note "Notas para Linux"

        Cuando uses un **AppImage**, asegúrate de que sea ejecutable (`chmod +x`). Si actualizas a una versión nueva con un nombre de archivo diferente o mueves el archivo, vuelve a abrir la Consola MCP y haz clic en **Copiar**. Si tu sistema no tiene FUSE 2 (`libfuse2` / `libfuse2t64`), prefiere el repositorio oficial de paquetes (`.deb` / `.rpm`) o el archivo portátil `.tar.gz`.

> [!TIP]
> **¿Ya tienes otros elementos en tu archivo de configuración?** No borres tus otras herramientas: simplemente pega el bloque `"atboffice": { ... }` dentro de la sección `"mcpServers": { ... }` existente (recuerda poner una coma `,` entre entradas).

---

#### Método 2: Configuración por URL local (`Streamable HTTP`)

Usa esta opción **solo** si tu app de IA solicita una URL HTTP y un token en lugar de un comando de aplicación de escritorio.

1. Mantén en marcha el servidor MCP (del Paso 1).
2. En la pestaña **Configuración de cliente**, cambia el menú desplegable **Cliente** a **Streamable HTTP**.
3. Haz clic en **Copiar** y pega los ajustes en la configuración MCP HTTP de tu app de IA.
4. Haz clic en **Probar conexión** para verificar que muestre **`Connected. Tools available: 15`**.

![Consola del Asistente de IA (MCP) de ATBOffice mostrando la configuración del cliente Streamable HTTP](/guide/assets/images/mcp-console-client-http.png)
*Al elegir **Streamable HTTP** se genera una dirección local (`http://127.0.0.1:7345/mcp`) y un token de seguridad de un solo uso. Fíjate en el recordatorio justo encima del cuadro: **vuelve a copiar estos ajustes cada vez que reinicies el servidor MCP**.*

Como referencia, la configuración generada tiene este aspecto:

```json
{
  "mcpServers": {
    "atboffice": {
      "type": "http",
      "url": "http://127.0.0.1:7345/mcp",
      "headers": {
        "Authorization": "Bearer <paste-token-from-ATBOffice>"
      }
    }
  }
}
```

Dado que ATBOffice crea un **token de seguridad completamente nuevo cada vez que inicia el servidor MCP** por tu protección, el **Método 1** es mucho más cómodo para el uso diario (nunca tendrás que volver a pegar nada tras reiniciar).

---

### Paso 3: Reinicia tu app de IA y prueba tu primera solicitud

1. **Cierra por completo y vuelve a abrir** tu app de IA (para que lea el nuevo archivo de configuración).
2. Abre cualquier archivo `.docx`, `.xlsx` o `.pptx` en ATBOffice.
3. Envía un mensaje sencillo a tu app de IA para probarlo; prueba alguno de estos:

- **Comprobar la conexión:** *"¿Qué documentos tengo abiertos ahora mismo en ATBOffice?"*
- **Editar un informe en vivo (Quire):** *"En mi informe abierto, pon el 3.er párrafo en rojo y añade una tabla de resumen al final."*
- **Convertir archivos en segundo plano:** *"Convierte todos los archivos `.docx` de `/Users/me/Desktop/reports` a PDF."*

> [!TIP]
> Siempre que pidas a la IA abrir, convertir o guardar un archivo que no esté ya abierto, incluye la **ruta completa de la carpeta** (por ejemplo, `/Users/me/Desktop/reports` en macOS, `C:\Users\me\Desktop\reports` en Windows o `/home/me/Desktop/reports` en Linux), porque tu app de IA puede mirar en una carpeta predeterminada distinta a la de ATBOffice.

---

## Caso real: convertir una presentación festiva de 20 diapositivas en un tema nuevo

Para ver cómo funciona en la práctica, aquí tienes un ejemplo real: ya tienes una presentación de 20 diapositivas sobre el **Festival de Medio Otoño** (`传统节日中秋节民俗介绍PPT模板.pptx`) con diseños y animaciones cuidadas, y quieres reutilizar su estilo para una nueva presentación del **Día Nacional** (`欢度国庆节主题介绍.pptx`), **sin tocar el archivo original**.

Hacerlo a mano (reescribir 20 diapositivas, buscar ilustraciones acordes, quitar fondos blancos y corregir alineaciones) suele llevar horas. Con ATBOffice MCP solo toma un par de mensajes en lenguaje natural:

1. **Abre tu plantilla y comprueba que la IA puede verla**

   Abre el PPT original de Medio Otoño en ATBOffice con el servidor MCP en marcha y envía una comprobación sencilla:

   > *"Conéctate a ATBOffice MCP y dime qué documentos tengo abiertos ahora mismo."*

   La IA informa de inmediato el nombre exacto del archivo y su ubicación, confirmando que la conexión está activa.

2. **Dile a la IA qué cambiar y elige un par de opciones rápidas**

   Envía tu objetivo con palabras normales:

   > *"Usa esto como plantilla para crear un nuevo PPTX cambiando el tema del Festival de Medio Otoño al Día Nacional."*

   En lugar de adivinar a ciegas, la IA primero lee las 20 diapositivas, detecta los gráficos de caligrafía y las ilustraciones de conejos y pasteles de luna, y hace 3 preguntas rápidas de opción múltiple: **hasta qué punto reemplazar las ilustraciones**, **qué estilo de redacción prefieres** (por ejemplo, introducción cultural general) y **dónde guardar la nueva copia**. Solo haz clic en tus respuestas.

3. **Observa cómo construye la nueva presentación, revisa cada diapositiva y guarda**

   La IA crea una copia y abre una **ventana nueva de Lectern** para `欢度国庆节主题介绍.pptx`, dejando intacta tu plantilla original. Ante tus ojos, las 20 diapositivas se transforman:

   - La caligrafía de la portada cambia del título de Medio Otoño a **「欢度国庆」**, sobre nubes dorado-rojizas y una sutil silueta de Tiananmen;
   - Todas las ilustraciones de conejos y pasteles de luna se sustituyen por imágenes del Día Nacional con fondo transparente acordes al estilo (Tiananmen y columna Huabiao, faroles y paloma de la paz, cesta gigante de flores, familias celebrando y fuegos artificiales, Gran Muralla y tren de alta velocidad);
   - Los textos de las 20 diapositivas se reescriben en tres capítulos coherentes (**Origen e historia**, **Hitos y logros** y **Celebraciones por toda China**).

   Lo mejor es que la IA exporta automáticamente una vista previa para inspeccionar cada diapositiva por sí misma, detectando y corrigiendo líneas divisorias que cruzaban el texto, ilustraciones superpuestas a etiquetas y saltos de línea incómodos antes de guardar el archivo final.

![Captura lado a lado de Lectern en ATBOffice: nueva presentación del Día Nacional a la izquierda y plantilla original intacta de Medio Otoño a la derecha](/guide/assets/images/mcp-case-ppt-theme-swap.jpg)
*Resultado lado a lado: la nueva presentación del Día Nacional (`欢度国庆节主题介绍.pptx`) aparece a la izquierda, mientras que la plantilla original de Medio Otoño permanece completamente intacta a la derecha. Puedes pulsar `Ctrl+Z` / `Cmd+Z` en cualquier momento o pedirle a la IA que ajuste cualquier diapositiva.*

> [!TIP]
> **3 consejos rápidos que puedes copiar**
>
> - **Pide a la IA que mire primero:** empieza con *"¿Qué documentos tengo abiertos?"* para confirmar que está conectada al archivo correcto antes de editar.
> - **Protege tu archivo original:** di *"usa esto como plantilla y crea un archivo nuevo"* para que la IA trabaje en una copia dentro de una ventana nueva y deje tu original sin cambios.
> - **Pide correcciones por número de diapositiva:** di *"ajusta el salto de línea del título en la diapositiva 6"* o *"reduce las dos imágenes de la diapositiva 18 para que no cubran las etiquetas"*, sin tener que mover píxeles a mano.

---

## Cómo supervisar y deshacer lo que hace la IA

Siempre mantienes el control sobre lo que ocurre en tus documentos:

- **Barra de estado inferior derecha**: echa un vistazo a la esquina de cualquier ventana de ATBOffice en cualquier momento:
  - `MCP is off`: desactivado (haz clic para abrir la consola).
  - En ejecución con puerto (p. ej., `7345`): encendido y esperando a tu app de IA.
  - `AI assistant connected`: tu app de IA está conectada.
  - `AI assistant is editing` / `The AI assistant is running: <command>`: muestra la acción exacta que se está ejecutando ahora mismo.
- **Deshaz como siempre**: ¿no te gustó lo que cambió la IA? Simplemente pulsa **`Ctrl+Z`** (o **`Cmd+Z`** en macOS) dentro del documento.
- **Dentro de la Consola MCP (3 pestañas)**:
  - **Registro de comunicación**: una lista clara de cada acción que realizó tu IA, con hora y resultado. Haz clic en **Cargar historial** para revisar sesiones anteriores (incluso en segundo plano), o en **Deshacer este paso** para revertir la última edición de la IA con un clic.
  - **Configuración de cliente**: vuelve aquí en cualquier momento para copiar fragmentos de configuración o hacer clic en **Probar conexión**.
  - **Documentos abiertos**: consulta todos los documentos a los que puede acceder la IA y salta directamente a su ventana (o abre en pantalla un archivo en segundo plano).

---

## Tu seguridad y privacidad

- **Desactivado por defecto**: nada escucha hasta que haces clic en **Iniciar servidor MCP**.
- **Solo en esta computadora**: el servidor solo acepta conexiones desde tu propio equipo (`127.0.0.1`) con un token de seguridad aleatorio nuevo cada vez que arranca; otras computadoras en tu red Wi-Fi no pueden conectarse.
- **Bloqueo opcional "solo documentos abiertos"**: marca **Restringir solo a los documentos abiertos actualmente** si nunca quieres que la IA abra, cree o escriba otros archivos en disco.
- **Sin sobrescrituras accidentales ni borradores perdidos**: la IA no puede cerrar un documento con cambios sin guardar ni reemplazar un archivo existente salvo que se le indique explícitamente, y los archivos protegidos con contraseña mantienen su cifrado al guardar.
- **Registro local privado**: los registros de actividad permanecen dentro de `~/.atboffice/logs/mcp-history.jsonl` (`%USERPROFILE%\.atboffice\logs\mcp-history.jsonl` en Windows; legible solo por tu cuenta, limitado a ~15 MB). Las contraseñas y los tokens se ocultan automáticamente como `"***"`.
- **Sin nube de ATBOffice**: ATBOffice por sí misma no envía ningún dato a Internet. Ten en cuenta que el texto que lee tu asistente de IA se envía a ese proveedor bajo su propia política de privacidad.

---

## Preguntas frecuentes y soluciones rápidas

| Problema / Mensaje | Solución sencilla |
| :--- | :--- |
| `PermissionError: [Errno 13] Permission denied` en macOS | Tu configuración apunta a `.../Contents/MacOS/ATBOffice` en lugar del lanzador real. Cambia `command` a `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (o haz clic en **Copiar** en **Configuración de cliente**). |
| Windows: error de sintaxis JSON o no se encuentra `atboffice.exe` | Comprueba que las barras invertidas en JSON estén duplicadas (`\\`) y que no hayas movido la carpeta portátil; volver a hacer clic en **Copiar** en la Consola MCP es la solución más rápida. |
| Linux: el AppImage dejó de conectarse tras actualizar, o error de permisos / FUSE | Vuelve a hacer clic en **Copiar** en la Consola MCP si cambió el nombre con versión; asegúrate de tener `chmod +x`; si falta FUSE 2, prefiere `.deb` / `.rpm` o `.tar.gz`. |
| La IA dice que no puede ver mi ventana abierta | Asegúrate de haber hecho clic en **Iniciar servidor MCP** en ATBOffice *antes* de conectar y luego reinicia o reconecta por completo tu app de IA. |
| Streamable HTTP dejó de funcionar tras reiniciar ATBOffice | El token de seguridad se renueva en cada inicio. Haz clic en **Copiar** otra vez en la pestaña **Configuración de cliente** y actualiza tu app de IA — o cambia al **Método 1** para no tener que volver a copiar. |
| `The ATBOffice desktop MCP server is no longer reachable` | ATBOffice se cerró (o MCP se detuvo) a mitad de la conversación. Por seguridad, la IA se detiene en lugar de editar a tus espaldas. Vuelve a iniciar MCP y reconecta tu app de IA. |
| `MCP did not start` / el puerto `7345` ya está en uso | Otra app está usando el puerto `7345`. Elige otro número en el cuadro **Puerto** (p. ej., `7346`) y vuelve a hacer clic en **Iniciar servidor MCP**. |
| `permission_denied` | La opción **Restringir solo a los documentos abiertos actualmente** está activada. Abre primero el archivo en ATBOffice o desmarca esa casilla. |
| `file_exists` | La IA intentó sobrescribir un archivo existente. Pídele que use un nombre nuevo o confirma explícitamente que deseas sobrescribirlo. |
| `password_required` | El archivo está protegido con contraseña. Ábrelo y desbloquéalo primero en ATBOffice (o proporciona la contraseña a la IA para pasarla a `open_document`). |
| `stale_revision` | Escribiste en el documento al mismo tiempo que la IA. Simplemente pídele que vuelva a leer el documento e inténtalo de nuevo. |
| `no_gui` en `show_document` | La IA está funcionando solo en segundo plano sin ventana. Abre la app de escritorio ATBOffice y activa MCP primero. |
| `The MCP component is not installed` / `McpUnavailableError` | Solo ocurre al ejecutar desde código fuente de Python sin haber instalado el extra. Ejecuta `python -m pip install -e ".[mcp]"`. |
| ¿Sigues atascado? | Ejecuta con `--mcp --log-level DEBUG` en una terminal para ver errores detallados: `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp --log-level DEBUG` en macOS, `atboffice.exe --mcp --log-level DEBUG` en Windows, o `atboffice --mcp --log-level DEBUG` en Linux / código fuente. |

---

## Referencia avanzada *(para usuarios avanzados y desarrolladores)*

Todo lo anterior es suficiente para el uso diario. Esta sección reúne detalles técnicos si construyes scripts, flujos de automatización o clientes MCP personalizados.

### Modo exclusivamente sin interfaz (Headless) y alias CLI

Para garantizar que un cliente de IA nunca se conecte a una ventana abierta del escritorio (ideal para scripts por lotes automatizados), pasa `--headless`:

=== "macOS"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

=== "Windows"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "C:\\Users\\<YourName>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

=== "Linux"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "/usr/bin/atboffice",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

En instalaciones mediante paquetes de Linux o ejecuciones desde código fuente de Python (donde los comandos están en `PATH`), también puedes ejecutar el alias CLI `atboffice-mcp` directamente y preabrir archivos al iniciar:

```bash
atboffice-mcp report.docx financials.xlsx
```

### Herramientas, recursos y descubrimiento de comandos

En lugar de cargar 271 esquemas de herramientas distintos en el contexto del modelo de IA, ATBOffice expone **15 herramientas genéricas** y **2 recursos de solo lectura**. Un asistente descubre los comandos de cada editor bajo demanda:

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

Actualmente hay **271 comandos de la capa de control** registrados en los tres editores (**Quire:** 94 · **Ledger:** 93 · **Lectern:** 84).

| Herramienta | Propósito |
| :--- | :--- |
| `list_sessions` | Lista todos los documentos abiertos (en segundo plano o en ventana) con `session_id`, `kind`, `path`, `revision`, `dirty`, `has_window` y estado de deshacer/rehacer. |
| `open_document` | Abre un documento desde el disco (con `password` y `read_only` opcionales). Devuelve la sesión en vivo si ya está abierto en una ventana. |
| `create_document` | Crea un documento en blanco `writer`, `spreadsheet` o `presentation` (opcionalmente asignando una ruta de guardado o abriendo ventana con `show=true`). |
| `show_document` | Asocia una ventana gráfica a una sesión abierta en segundo plano para visualización y coedición en vivo. |
| `read_document_overview` | Obtiene un resumen estructural (títulos/tablas, hojas/rangos usados o títulos de diapositivas/formas) junto con la selección actual del editor. |
| `save_document` | Guarda un documento en su ruta actual o en una nueva (preservando el cifrado y las partes OOXML no modeladas). |
| `export_document` | Convierte o exporta una sesión abierta a PDF, páginas/diapositivas PNG o cualquier formato compatible (`.docx`, `.rtf`, `.html`, `.md`, `.txt`, `.xlsx`, `.csv`, `.tsv`, `.xml`, `.pptx`) sin modificar el documento abierto. |
| `close_document` | Cierra una sesión sin interfaz (requiere `discard=true` si hay cambios sin guardar; rechaza cerrar documentos con ventana). |
| `list_commands` | Lista los nombres de comandos disponibles, filtrados opcionalmente por `session_id` o `kind` (`writer`, `spreadsheet`, `presentation`). |
| `describe_command` | Devuelve la descripción y el esquema JSON de parámetros de un comando. |
| `execute_command` | Ejecuta cualquier comando de editor registrado (`origin="agent"`), con comprobación optimista de concurrencia `expected_revision` opcional. |
| `undo` | Deshace `steps` acciones en el historial compartido del documento. |
| `redo` | Rehace `steps` acciones en el historial compartido del documento. |
| `history` | Inspecciona las pilas de deshacer/rehacer con el `origin` de cada paso (`"ui"`, `"agent"` o `"script"`). |
| `get_runtime_status` | Informa el modo de ejecución (`live_gui` o `headless`), la versión, el estado del listener redactado y la política activa. |

| URI de recurso de solo lectura | Propósito |
| :--- | :--- |
| `atboffice://sessions` | Lista JSON de solo lectura de las sesiones abiertas. |
| `atboffice://session/{session_id}/overview` | Resumen estructural JSON de solo lectura para una sesión. |

### Detalles internos de seguridad

- **Archivo de descubrimiento en tiempo de ejecución:** `~/.atboffice/mcp-runtime.json` (`%USERPROFILE%\.atboffice\mcp-runtime.json` en Windows; permisos `0600` solo para el propietario, se elimina automáticamente cuando se detiene el servidor MCP de escritorio).
- **Verificación de token:** token bearer criptográficamente aleatorio de 32 bytes nuevo en cada inicio, comparado en tiempo constante mediante `secrets.compare_digest`; las solicitudes no autenticadas reciben `401 Unauthorized`.
- **Redacción de registros:** las claves que coinciden con `password`, `passcode`, `token`, `secret` o `authorization` se sustituyen por `"***"`, y las cargas base64 grandes se resumen por tamaño en bytes.
