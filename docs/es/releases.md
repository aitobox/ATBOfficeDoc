# Notas de la versión

ATBOffice evoluciona continuamente con lanzamientos frecuentes y enfocados en **Quire**, **Ledger** y **Lectern**, mejorando la fidelidad de archivos Office, el editor y la estabilidad multiplataforma. Todas las versiones publicadas aparecen de la más reciente a la más antigua; haz clic en cualquier versión anterior para desplegar sus notas.

<div id="atb-releases-summary" class="atb-releases-summary" data-releases-api="https://api.github.com/repos/aitobox/ATBOffice/releases?per_page=10" data-releases-prefix="https://github.com/aitobox/ATBOffice/releases/" data-latest-static-tag="v1.9.0" data-static-count="18" data-lang="es">
  <div class="atb-releases-metrics">
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="total">18</span>
      <span class="atb-releases-metric-label">Versiones publicadas</span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="latest">v1.9.0</span>
      <span class="atb-releases-metric-label">Última versión · <span data-metric="latest-date">2027-01-01</span></span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="recent">13 versiones</span>
      <span class="atb-releases-metric-label">Últimos 30 días</span>
    </div>
  </div>
  <a class="atb-releases-cta" href="https://github.com/aitobox/ATBOffice/releases" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a>
</div>

<div id="atb-releases-live-slot" class="atb-releases-live-slot" aria-live="polite"></div>

## Última versión

<a id="release-v1-9-0"></a>

???+ info "v1.9.0 · 2027-01-01 · Última · 3 añadidos · 4 corregidos"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.9.0)

    **Añadido**

    - **Integración (embedding)**: Otras aplicaciones PySide6 pueden mostrar y editar archivos de Word, Excel y PowerPoint en sus propias ventanas mediante `atboffice.embed`, y omitir de su compilación el shell, los cuadros de diálogo, el servidor MCP y las carpetas de recursos grandes. Consulta `docs/guide/embedding.md`.
    - **Todos los editores**: Las vistas de documento incluyen un modo de solo lectura en el que es posible seleccionar, copiar, desplazarse y hacer zoom sin modificar nada.
    - **Empaquetado**: Se añadió el empaquetado del instalador EXE de Windows con Inno Setup.

    **Corregido**

    - **Ledger (hojas de cálculo)**: Sobrescribir una celda, pegar, cambiar una fuente, redimensionar columnas y ocultar filas en un libro `.xlsx` abierto ahora se guarda correctamente; antes ese cambio se perdía cuando era el único tipo de edición realizada.
    - **Ledger (hojas de cálculo)**: Un valor elegido en la lista de entradas de una columna (Alt+Abajo) ahora se puede deshacer.
    - **Lectern (presentaciones)**: Deshacer justo después de abrir una celda de tabla para escribir ya no vacía la celda.
    - **Pruebas multiplataforma**: Se corrigieron las pruebas para que pasen en Windows y macOS.

## Historial de versiones

<a id="release-v1-8-0"></a>

??? note "v1.8.0 · 2026-12-31 · 1 añadidos · 106 corregidos"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.8.0)

    **Añadido**

    - **Quire (procesador de texto)**: El WordArt creado en Word 2010 o posterior se curva según su ajuste preestablecido de Transformación: ondas, arcos, círculos y los demás estilos que muestra Lectern.

    **Corregido**

    - **Ledger (hojas de cálculo)**: Una hoja de gráfico sigue siendo una hoja de gráfico al guardar el libro; antes Excel la perdía. Se muestra sin encabezados de celda ni líneas de cuadrícula y rechaza ediciones de celda.
    - **Ledger (hojas de cálculo)**: Los libros cuyas partes tienen nombres con distintas mayúsculas o minúsculas respecto a sus relaciones se abren con todos sus gráficos y textos, y los gráficos que no almacenan números los leen desde las celdas.
    - **Gráficos (todos los editores)**: Las series usan los colores automáticos de Office sin importar su orden en el archivo, y los ejes de valores muestran sus números con el formato del gráfico, como grados, porcentaje o moneda.
    - **Ledger (hojas de cálculo)**: Las filas con números ajustados a varias líneas tienen la altura que necesita el número mostrado, y no hasta el triple.
    - **Ledger (hojas de cálculo)**: Los encabezados y pies de página muestran e imprimen sus fuentes, tamaños, negrita, cursiva, subrayado y tachado. La vista Diseño de página oculta las reglas y los márgenes de página cuando así lo indica el archivo.
    - **Quire (procesador de texto)**: Las líneas y polígonos de archivos antiguos de Word (VML) se ubican donde los coloca el archivo, con el texto alrededor, y permanecen allí al guardar. Los polígonos muestran su relleno.
    - **Quire (procesador de texto)**: El margen de encuadernación de una sección de derecha a izquierda está en el lado derecho.
    - **Quire (procesador de texto)**: El texto distribuido reparte sus letras en todas las líneas, incluida la última.
    - **Quire (procesador de texto)**: El texto automático cambia a blanco únicamente sobre sombreados tan oscuros como exige Word; permanece negro sobre colores medios.
    - **Lectern (presentaciones)**: Una diapositiva con su propia asignación de colores, como una diapositiva negra en una presentación blanca, la conserva al guardar. Los fondos con degradado usan los colores que asigna el patrón de diapositivas.
    - **Lectern (presentaciones)**: Las viñetas tienen el color que indica el archivo, y un párrafo vacío no muestra viñeta.
    - **Lectern (presentaciones)**: El texto girado dentro de su forma se muestra y se guarda de ese modo, y el texto dentro de un triángulo rectángulo permanece dentro de él.
    - **Lectern (presentaciones)**: Las formas dentro de un grupo conservan su posición y tamaño exactos al guardar, también en grupos con coordenadas internas muy pequeñas.
    - **Lectern (presentaciones)**: Las formas 3D con material de estructura alámbrica muestran únicamente sus bordes.
    - **Lectern (presentaciones)**: Las sombras conservan su inclinación, alineación y demás ajustes al guardar la diapositiva.
    - **Lectern (presentaciones)**: El texto que se está editando ya no muestra un segundo marco discontinuo alrededor de sus líneas.
    - **Quire (procesador de texto)**: Una fila de tabla añadida o eliminada con Control de cambios conserva su marca al guardar. Una fila eliminada tiene un tinte rosado, y aceptar o rechazar el cambio elimina o conserva toda la fila.
    - **Quire (procesador de texto)**: Las formas en grupos de archivos antiguos de Word (VML) que omiten una coordenada vuelven a aparecer en la página.
    - **Quire (procesador de texto)**: Varias tabulaciones seguidas hasta una tabulación en el margen derecho ya no llenan línea tras línea de guiones bajos.
    - **Quire (procesador de texto)**: Una tabla flotante en un encabezado o pie de página aparece donde la coloca el archivo, ya no empuja hacia abajo el texto de la página y el texto se ajusta a su alrededor.
    - **Quire (procesador de texto)**: El texto comienza junto a una tabla flotante que otra tabla empujó hacia abajo, y no encima de ella.
    - **Lectern (presentaciones)**: El texto conserva y muestra degradados circulares y rectangulares, colores de degradado semitransparentes y contornos semitransparentes o punteados, y el texto definido sin contorno sigue sin tenerlo.
    - **Lectern (presentaciones)**: Una forma cuyo resplandor no tiene radio ya no recibe un halo al mostrarse o guardarse.
    - **Lectern (presentaciones)**: Las etiquetas en las partes giradas de una matriz SmartArt se muestran derechas.
    - **Lectern (presentaciones)**: El texto centrado en un cuadro demasiado bajo sobresale por arriba y por abajo por igual, no solo por abajo.
    - **Lectern (presentaciones)**: Los párrafos vacíos tienen la altura del tamaño que indica el archivo.
    - **Lectern (presentaciones)**: Una tabla cuyo estilo no describe el archivo muestra líneas simples en lugar de los rellenos del estilo predeterminado, y Estilo medio 1 se ve como en PowerPoint. La línea exterior de una tabla continúa más allá de las celdas combinadas en su borde.
    - **Lectern (presentaciones)**: El texto de pirámides y otros SmartArt que separan una forma y su texto tiene el color que le da PowerPoint, no blanco.
    - **Lectern (presentaciones)**: Los gráficos muestran la imagen o textura detrás de ellos y el contorno a su alrededor con su propio grosor, y conservan ambos al editar el gráfico.
    - **Lectern (presentaciones)**: El texto girado y apilado en las celdas de tabla se muestra de ese modo.
    - **Dibujo (todos los editores)**: La forma de embudo es una copa con borde hueco, como en Office.
    - **Lectern (presentaciones)**: Las columnas de texto se llenan una tras otra, como en PowerPoint, en lugar de repartirse de forma pareja.
    - **Quire (procesador de texto)**: Los gráficos y SmartArt dentro de un grupo de formas se muestran junto con él y se conservan al desagruparlo.
    - **Quire (procesador de texto)**: Un tipo de forma que un archivo solo declara ya no aparece como un cuadro gris "Picture" que desplaza el texto.
    - **Imágenes (todos los editores)**: Los iconos en imágenes WMF y EMF, como los botones de opción de un formulario, son transparentes alrededor de su forma en lugar de tener esquinas negras.
    - **Quire (procesador de texto)**: El texto de SmartArt muestra sus viñetas y números.
    - **Quire (procesador de texto)**: El texto en las fórmulas conserva su color, y una fórmula con un espacio junto a ella permanece en línea en lugar de centrarse.
    - **Quire (procesador de texto)**: Los acentos agudo, grave, anillo y punto en las fórmulas se ubican tan cerca de la letra como los demás acentos.
    - **Ledger (hojas de cálculo)**: Las barras de datos de rangos con números negativos parten de una línea cero discontinua: las barras negativas van hacia la izquierda en sus propios colores y el 0 no tiene barra.
    - **Gráficos (todos los editores)**: Un gráfico de anillos con varias series muestra un anillo para cada una con sus etiquetas, y el tamaño del agujero coincide con el indicado en el archivo.
    - **Gráficos (todos los editores)**: Los cuadros que los archivos colocan detrás de los títulos y leyendas de gráficos se pintan y se guardan para que el texto blanco sobre ellos pueda leerse.
    - **Ledger (hojas de cálculo)**: Las etiquetas de casillas de verificación y botones de opción se ubican a la derecha, en el centro, arriba o abajo según lo indique el archivo.
    - **Gráficos (todos los editores)**: Los cuadros de texto y flechas dibujados sobre un gráfico se muestran y se conservan al editar el gráfico.
    - **Gráficos (todos los editores)**: Las barras y columnas tienen el contorno indicado por el archivo, con su color, grosor y guiones, también en la leyenda. Los gráficos en Quire toman sus colores del tema del documento.
    - **Quire (procesador de texto)**: La sombra de una forma ya no oscurece un relleno semitransparente; es tan tenue como el relleno.
    - **Quire (procesador de texto)**: Los arcos de bloque con contorno grueso ya no muestran un pico en la esquina, y el resplandor alrededor de una forma tiene la intensidad y anchura de Word.
    - **Quire (procesador de texto)**: Los cuadros de texto con texto vertical que crecen para ajustarse a él muestran todas sus líneas.
    - **Quire (procesador de texto)**: El texto de SmartArt usa la fuente del tema del documento y ya no se recorta.
    - **Quire (procesador de texto)**: Los delimitadores como ∥ y 〈 〉 en las fórmulas no se superponen con lo que encierran.
    - **Lectern (presentaciones)**: Las formas rellenas con una imagen conservan y muestran su cambio de color (como escala de grises o blanco y negro) y su recorte.
    - **Lectern (presentaciones)**: Los gráficos de Office 2016, como los de cascada, siguen siendo gráficos después de guardar la diapositiva; antes solo quedaba su imagen de vista previa.
    - **Lectern (presentaciones)**: Una matriz cíclica SmartArt sin dibujo almacenado se distribuye como en PowerPoint, con cuatro cuadrantes y una tarjeta de viñetas para cada uno.
    - **Lectern y Quire**: Cada párrafo de WordArt alrededor de un círculo tiene su propio círculo.
    - **Lectern (presentaciones)**: Un párrafo definido sin viñeta ya no hereda una, tampoco después de editar su texto.
    - **Lectern (presentaciones)**: Un borde suave desvanece también las líneas y sus puntas de flecha; una línea fina con un borde suave ancho deja de verse, como en PowerPoint.
    - **Ledger (hojas de cálculo)**: Las barras de datos con degradado terminan en un tono pálido de su color, como en Excel, y ya no en blanco.
    - **Ledger (hojas de cálculo)**: El texto de un encabezado termina en su botón de filtro en lugar de extenderse detrás de él. Las celdas en Tw Cen MT o Futura Lt BT reciben una fuente estrecha cuando faltan esas fuentes, para que el texto quepa en su columna.
    - **Gráficos (todos los editores)**: Un título o leyenda movido manualmente se muestra en esa posición y permanece allí al guardar.
    - **Ledger (hojas de cálculo)**: En una hoja con datos, la vista Diseño de página solicita datos solo en la página vacía bajo el puntero o con la celda activa.
    - **Gráficos (todos los editores)**: Los gráficos con esquinas redondeadas las muestran, y los cuadros de títulos y leyendas muestran sus sombras; ambos se conservan al guardar.
    - **Quire (procesador de texto)**: Los cuadros de texto con texto mongol vertical lo muestran de arriba abajo, en líneas que se suceden de izquierda a derecha.
    - **Quire (procesador de texto)**: El texto y las tablas dentro de triángulos, elipses y rombos permanecen dentro de la forma.
    - **Quire (procesador de texto)**: Una tabulación de un estilo que un párrafo elimina ya no desplaza su texto.
    - **Quire (procesador de texto)**: Las formas con rotación 3D, profundidad, contorno, bisel o estructura alámbrica se ven como sólidos.
    - **Quire (procesador de texto)**: El WordArt de archivos antiguos de Word (VML) relleno con una imagen la muestra en lugar de verse blanco sobre blanco.
    - **Gráficos (todos los editores)**: Los contornos del área del gráfico y del área de trazado tienen el grosor, color y guiones que indica el archivo. Las etiquetas de datos muestran los cuadros rellenos y con sombra detrás de ellas.
    - **SmartArt (todos los editores)**: Los diagramas Equation y Diverging Radial guardados sin dibujo tienen sus propias formas en lugar de una lista de barras; en Quire y Ledger también ocurre con los diagramas Vertical Block List.
    - **Quire (procesador de texto)**: El texto con formato 3D muestra su contorno y bisel.
    - **Quire (procesador de texto)**: El texto que un documento coloca en su separador de notas al pie se muestra entre la página y sus notas al pie.
    - **Ledger (hojas de cálculo)**: Los cuadros de texto y formas muestran los subrayados de su texto (doble, grueso, discontinuo, ondulado y demás) en el color que indica el archivo y los conservan al guardar.
    - **Ledger (hojas de cálculo)**: Las letras de cuadros de texto y formas se acercan o se separan según lo indique el archivo.
    - **Ledger (hojas de cálculo)**: Una tabla dinámica en forma compacta con el estilo Claro 22 tiene encabezados y etiquetas de fila en negrita dentro de una cuadrícula gris, como en Excel.
    - **Ledger (hojas de cálculo)**: Los encabezados de tabla dinámica muestran un embudo cuando su campo está filtrado y una flecha cuando está ordenado. El botón [-] de un número o fecha aparece a su lado, y dicho elemento se alinea al borde derecho de su celda.
    - **Gráficos (todos los editores)**: Las etiquetas de datos de los gráficos de líneas movidas manualmente se mantienen alejadas del marco del gráfico, y las anchas se dividen en varias líneas, como en Excel.
    - **Quire (procesador de texto)**: Un fondo de página con un patrón de dos colores usa los colores del archivo y se repite a su propio tamaño, en lugar de estirarse como una imagen en blanco y negro por toda la página.
    - **Gráficos (todos los editores)**: Los gráficos de área muestran sus etiquetas de datos, y el eje de valores de los gráficos apilados al 100% termina en 100%.
    - **Quire (procesador de texto)**: Se muestran el resplandor y la sombra de un grupo de formas, y se guarda la sombra asignada a un grupo.
    - **Quire (procesador de texto)**: Los bordes que define una tabla se dibujan cuando el lado de una celda es "none" sin grosor, como hace Word.
    - **Quire (procesador de texto)**: Las líneas horizontales de archivos antiguos de Word (VML) tienen el ancho del texto o la proporción de este que solicita el archivo.
    - **Quire (procesador de texto)**: Los corchetes altos en las fórmulas ya no tocan lo que sigue, y los límites de las sumatorias se mantienen separados de las líneas superior e inferior.
    - **Lectern (presentaciones)**: Los contornos con degradado se muestran y guardan con él, y el texto semitransparente sigue siendo semitransparente.
    - **Lectern (presentaciones)**: El texto que debe permanecer derecho se mantiene nivelado en una forma girada, también mientras se edita, y el texto de las llamadas de flecha permanece dentro de su cuadro.
    - **Lectern (presentaciones)**: Las formas 3D bajo una cámara isométrica se inclinan e iluminan como en PowerPoint, y los lados de una forma 3D tienen el color de su contorno.
    - **Lectern (presentaciones)**: Los diseños SmartArt Accent Process y Continuous Block Process se ven como en PowerPoint.
    - **Gráficos (todos los editores)**: La leyenda junto a columnas apiladas enumera las series de arriba abajo, y los títulos de gráficos conservan sus saltos de línea.
    - **Ledger (hojas de cálculo)**: Cuando el punto medio de una escala de tres colores coincide con su valor mínimo o máximo, las celdas toman el color de ese extremo, como en Excel.
    - **Gráficos (todos los editores)**: Las barras y columnas 3D en un eje de fechas se ubican donde están sus fechas, con espacio para los meses intermedios, y los puntos en blanco ya no dejan un recuadro plano.
    - **Gráficos (todos los editores)**: Las barras individuales de un gráfico de barras 3D girado conservan su propio color, y los colores semitransparentes de barras y columnas individuales se muestran y se conservan.
    - **Quire (procesador de texto)**: Los documentos Strict Open XML permanecen en formato Strict en todas sus partes al guardarse; antes Word los rechazaba por considerarlos dañados. Los archivos guardados así anteriormente se reparan al volver a guardarlos.
    - **Quire (procesador de texto)**: Los fondos de página con patrón tienen sus dos colores en el orden correcto.
    - **Quire (procesador de texto)**: Las formas y cuadros de texto de archivos antiguos de Word (VML) muestran sus degradados y sus sombras inclinadas, dobles y en relieve.
    - **Quire (procesador de texto)**: Un cuadro de texto vacío que se ajusta a su texto ya no oculta lo que está detrás.
    - **Gráficos (todos los editores)**: Los gráficos de área 3D apilados se muestran en perspectiva y siguen siendo 3D, y la leyenda junto a las áreas apiladas enumera las series de arriba abajo.
    - **Quire (procesador de texto)**: El ancho de una columna de tabla es suficiente para alojar una tabla anidada en su interior.
    - **Lectern (presentaciones)**: Las viñetas de imagen se muestran y se conservan al guardar; antes se convertían en puntos.
    - **Lectern (presentaciones)**: Los diseños SmartArt Picture Accent Blocks y Table List se ven como en PowerPoint.
    - **Dibujo (todos los editores)**: Las formas 3D bajo una cámara isométrica fuera de eje se inclinan y muestran los lados correctos, también a través de una abertura.
    - **Lectern (presentaciones)**: Las formas 3D tienen la iluminación de PowerPoint bajo una luz dura girada y en perspectiva orientada a la izquierda.
    - **Lectern (presentaciones)**: El WordArt se guarda sin ajustes que el archivo no tenía, los espacios posteriores ocupan sitio como en PowerPoint y el texto en Arial Black ausente mantiene el ancho esperado.
    - **Gráficos (todos los editores)**: Las barras contiguas en un gráfico de barras horizontal, y la leyenda a su lado, se ordenan de abajo arriba como en Excel. Las etiquetas grandes o en negrita se sitúan más allá del extremo de su barra, no encima de ella.
    - **Gráficos (todos los editores)**: Una leyenda con un tamaño propio junta más sus líneas antes de omitir entradas.
    - **Ledger (hojas de cálculo)**: Un encabezado de tabla cuya celda está vacía muestra el nombre de su columna.
    - **Ledger (hojas de cálculo)**: Los números con formato Texto se alinean a la izquierda de su celda.
    - **Todos los editores**: Al abrir un archivo en una ventana abierta, esta pasa a estar activa y entrega el teclado al documento, de modo que el cursor parpadeante reaparece incluso si antes estaba en un cuadro de la barra de herramientas o en otra ventana. Quire muestra el inicio del documento abierto en lugar de la posición de desplazamiento del anterior.
    - **macOS**: Se restauró el parpadeo del cursor de texto después de abrir archivos en macOS.
    - **Herramientas y documentación**: Se añadieron enlaces de recursos CDN, comprobaciones interactivas de CRUD en la interfaz gráfica y la skill `atb-office-anything-diff`, y se actualizaron la guía de descarga e instalación multiplataforma y la documentación.

<a id="release-v1-7-0"></a>

??? note "v1.7.0 · 2026-12-27 · 4 añadidos · 57 corregidos"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.7.0)

    **Añadido**

    - **Asistentes de IA (MCP)**: Las descargas ahora incluyen el servidor MCP, y `atboffice --mcp` es el único comando que necesita un cliente: funciona en la instancia en ejecución de ATBOffice cuando esta lo permite, y sobre archivos en caso contrario; `--headless` opera siempre sobre archivos.
    - **Asistentes de IA (MCP)**: Herramientas > Consola del asistente de IA (MCP) inicia y detiene el servidor, muestra cada llamada que realiza un asistente y permite deshacer su último paso, incluye configuraciones listas para pegar para Claude Desktop, Cursor, Antigravity y Claude Code con prueba de conexión, y enumera los documentos abiertos. Un campo en la barra de estado de cada ventana muestra el estado del servidor y la llamada en curso.
    - **Asistentes de IA (MCP)**: Los asistentes pueden crear documentos, exportarlos como PDF, PNG o cualquier formato que guarde el editor, y leer el esquema y la selección de un documento en una sola llamada. Los documentos de Word y PowerPoint que abre un asistente pueden mostrarse en una ventana, igual que los libros.
    - **Asistentes de IA (MCP)**: Un ajuste restringe a los asistentes a los documentos que están abiertos. Un asistente nunca reemplaza otro archivo sin indicarlo.

    **Corregido**

    - **Lectern (presentaciones)**: Las imágenes que rellenan el fondo de una diapositiva o una forma conservan su transparencia y su mosaico, en la diapositiva y en el archivo guardado; antes se volvían opacas y estiradas.
    - **Lectern (presentaciones)**: El texto relleno con una imagen muestra y conserva la imagen en lugar de un degradado, y el WordArt con efecto "Transformación" rellena su forma como en PowerPoint.
    - **Lectern (presentaciones)**: Las formas giradas dentro de un grupo estirado de forma desigual tienen su tamaño y posición correctos.
    - **Lectern (presentaciones)**: Las filas de tabla tienen la altura suficiente para el texto ajustado, se guarda el relleno propio de la tabla y el texto de encabezado configurado sin negrita permanece así.
    - **Lectern (presentaciones)**: Los párrafos de derecha a izquierda tienen su viñeta a la derecha y siguen siendo de derecha a izquierda al guardar.
    - **Lectern (presentaciones)**: Los conectores curvos con tres o cuatro curvas se dibujan como curvas en lugar de rectángulos.
    - **Lectern (presentaciones)**: El SmartArt Multidirectional Cycle muestra cuadros redondeados y flechas que apuntan en ambos sentidos.
    - **Quire, Ledger y Lectern**: Los gráficos que combinan áreas, columnas y líneas muestran todas sus series, cada una en el eje indicado por el archivo. En Ledger, editar una celda ya no reemplaza dicho gráfico por un gráfico de área al guardar el libro.
    - **Quire, Ledger y Lectern**: Las líneas en un gráfico combinado tienen los marcadores y el grosor del archivo, o ninguno, y el eje derecho etiqueta cada paso.
    - **Ledger (hojas de cálculo)**: Una hoja guardada con una celda muy a la derecha seleccionada se abre en la columna A, como en Excel.
    - **Ledger (hojas de cálculo)**: El esquema no muestra botones para grupos dentro de un grupo contraído.
    - **Ledger (hojas de cálculo)**: Las etiquetas de casillas de verificación, botones y otros controles de formulario tienen la fuente, tamaño, color y estilo del archivo.
    - **Ledger (hojas de cálculo)**: Mientras un Autofiltro está activo, los números de fila visibles se muestran en azul, como en Excel.
    - **Quire (procesador de texto)**: Las tablas de derecha a izquierda muestran su primera columna a la derecha, y la regla, el arrastre de columnas e Insertar columna siguen lo que se muestra.
    - **Quire (procesador de texto)**: Las notas al final se numeran i, ii, iii a menos que el archivo indique lo contrario, y el texto de una nota al pie o al final comienza con su número.
    - **Quire (procesador de texto)**: Las columnas con "Línea entre columnas" muestran la línea en la página, no solo en la vista previa del cuadro de diálogo.
    - **Quire (procesador de texto)**: Los bordes de párrafo con sombra la muestran correctamente.
    - **Quire y Lectern**: Los glifos Wingdings de cara triste, cara neutra y mano alzada se muestran como tales; antes la cara triste aparecía como viñeta.
    - **Quire (procesador de texto)**: Los fondos de página con degradado "desde el centro" se repiten en la página como en Word.
    - **Lectern (presentaciones)**: Las presentaciones con un sonido WAV incrustado vuelven a abrirse en PowerPoint tras guardarlas; antes el sonido se guardaba como una imagen simple.
    - **Lectern (presentaciones)**: Los resplandores y sombras en un color del tema se dibujan con ese color y lo conservan al guardar, en lugar de volverse negros.
    - **Lectern (presentaciones)**: Los gráficos con su propio tema usan los colores de ese tema.
    - **Quire, Ledger y Lectern**: Las fechas y números con formato a lo largo del eje de categorías de un gráfico se muestran como tales en lugar de números de serie, girados cuando no caben, y los gráficos de área son sólidos salvo que el archivo los haga semitransparentes.
    - **Quire, Ledger y Lectern**: Los gráficos radiales etiquetan su eje de valores, mantienen las etiquetas de categoría fuera de la telaraña, tienen anillos sólidos y muestran una línea en la leyenda.
    - **Lectern (presentaciones)**: Deshacer revierte un comando como Nueva diapositiva en un solo paso; antes aparecía primero un paso adicional "Editar".
    - **Asistentes de IA (MCP)**: Guardar un documento protegido con contraseña desde un asistente mantiene la protección, y un documento se localiza en su ventana incluso antes de que se haya ejecutado el primer comando en él.
    - **Quire (procesador de texto)**: Los subrayados con un color propio se dibujan en ese color, y al guardar se conservan tanto el color como su color de tema.
    - **Quire (procesador de texto)**: Los párrafos de derecha a izquierda se ubican en el lado que indica Word cuando la alineación y la dirección proceden de lugares distintos, como un estilo y el párrafo.
    - **Quire (procesador de texto)**: El texto en las celdas de tabla puede ir hacia arriba o hacia abajo en la página, con el cursor, los clics y la selección siguiéndolo, y las filas de celdas vacías tienen la altura reducida de Word.
    - **Quire (procesador de texto)**: Las celdas combinadas verticalmente muestran los bordes de todas las filas que abarcan.
    - **Quire (procesador de texto)**: Un documento que comienza en una página par empieza en la página 2, sin una página en blanco ni encabezados y pies de página intercambiados más adelante.
    - **Quire, Ledger y Lectern**: Los gráficos de archivos Strict OOXML muestran sus propios datos en lugar de un gráfico de ejemplo.
    - **Ledger (hojas de cálculo)**: Las formas e imágenes giradas unos 45 grados o más conservan su tamaño desde el archivo, mientras se giran y en el archivo guardado. Los controladores de un objeto girado están en sus propias esquinas y lados, y también se imprime girado.
    - **Ledger (hojas de cálculo)**: Los colores que algunos programas escriben con un byte alfa de 0 ya no son invisibles, y "Reducir hasta ajustar" hace el texto más pequeño en lugar de recortarlo.
    - **Ledger (hojas de cálculo)**: El texto orientado hacia abajo se ubica en el borde derecho de su celda salvo que se alinee de otro modo, y el texto girado se ajusta y conserva sus saltos de línea.
    - **Ledger (hojas de cálculo)**: La marca roja de un comentario aparece en la esquina de una celda combinada, y cualquier parte de ella muestra el comentario. Las ecuaciones en formas se dibujan y permanecen en el archivo cuando se modifica un dibujo.
    - **Lectern (presentaciones)**: El WordArt dimensionado según su forma conserva ese tamaño al guardar en lugar de encogerse a 18 puntos, y el texto arqueado muestra cada línea en su propio arco con su degradado y contorno. Editar el texto de dicha forma ya no elimina su efecto "Transformación".
    - **Lectern (presentaciones)**: Las imágenes en blanco y negro usan y conservan el umbral del archivo; antes siempre era del 50%.
    - **Lectern (presentaciones)**: Los organigramas SmartArt muestran sus niveles y asistentes como en PowerPoint, y se dibujan las líneas conectoras de los diagramas SmartArt.
    - **Lectern (presentaciones)**: Las formas con bordes suaves se desvanecen hacia sus bordes.
    - **Lectern (presentaciones)**: Los resplandores tienen la anchura de PowerPoint; antes se extendían aproximadamente el triple.
    - **Ledger (hojas de cálculo)**: Los libros que no indican qué programa los calculó se recalculan al abrirse en lugar de mostrar resultados de marcador como 0.00; los resultados de libros vinculados se conservan.
    - **Ledger (hojas de cálculo)**: Al guardar se conservan las ventanas divididas, la primera celda de los paneles inmovilizados y la selección de cada panel.
    - **Quire, Ledger y Lectern**: Los gráficos de líneas 3D cuyas series no tienen contorno muestran sus líneas en lugar de una cuadrícula vacía.
    - **Quire, Ledger y Lectern**: Los títulos de eje vertical con letras apiladas se dibujan así, y los gráficos 3D muestran el título de su eje de profundidad.
    - **Ledger (hojas de cálculo)**: Los formatos condicionales dibujan y conservan sus bordes, y los encabezados y pies de página tienen los colores del archivo en la vista Diseño de página y al imprimir.
    - **Quire (procesador de texto)**: Los documentos con formas agrupadas de versiones anteriores de Word se guardan con una sola copia del grupo; antes cada guardado añadía más copias con tamaños incorrectos.
    - **Quire (procesador de texto)**: Los conectores acodados de versiones anteriores de Word se muestran como líneas con sus puntas de flecha en lugar de cuadros blancos, y las formas adoptan el relleno, contorno y forma que les corresponde según su tipo.
    - **Quire (procesador de texto)**: Los contornos de texto pueden ser degradados, dobles y discontinuos, dejando las letras nítidas.
    - **Quire (procesador de texto)**: Los resplandores permanecen cerca de las letras, se dibujan las sombras inclinadas del texto y los reflejos de texto se desvanecen como en Word. Los resplandores de texto en Ledger también son más ajustados.
    - **Quire (procesador de texto)**: Los bordes dobles, triples, grueso-fino y fino-grueso de tablas, párrafos y páginas se dibujan como líneas separadas.
    - **Lectern (presentaciones)**: El WordArt conserva su aspecto 3D al guardar y se dibuja girado, extruido, contorneado y biselado. Las transformaciones "Curva" usan las curvas de PowerPoint, también en Quire.
    - **Lectern (presentaciones)**: El texto sin tamaño propio adopta el tamaño predeterminado de PowerPoint y se guarda sin especificar uno, por lo que ya no se encoge. El texto vertical con columnas centradas queda en el centro de su forma.
    - **Lectern (presentaciones)**: Las listas de cuadros verticales de SmartArt muestran barras en los marcos, y una lista básica de bloques muestra sus subelementos como viñetas. Los cuadros inferiores de un organigrama cuelgan en columna.
    - **Quire, Ledger y Lectern**: Las formas igual y distinto siguen sus ajustes, y las nubes tienen el contorno de PowerPoint.
    - **Lectern (presentaciones)**: Las tablas muestran su sombra exterior. Las formas con bisel tienen bordes iluminados y el texto en una nube se ajusta dentro de ella.
    - **CI y documentación**: Se limitaron los reintentos de `zypper` y se omitió `publish-release` en trabajos cancelados del CI de publicación, y se añadió/actualizó la documentación de la guía de usuario de MCP.

<a id="release-v1-6-0"></a>

??? note "v1.6.0 · 2026-12-26 · 3 añadidos · 8 cambiados · 30 corregidos"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.6.0)

    **Añadido**

    - **Quire (procesador de texto)**: Las fórmulas muestran acentos, barras, llaves, límites y matrices de ecuaciones, que antes permanecían invisibles.
    - **Lectern (presentaciones)**: Se muestran los reflejos y resplandores de formas, imágenes y texto; antes solo se conservaban en el archivo.
    - **Quire (procesador de texto)**: El WordArt de documentos antiguos de Word se dibuja con su forma (como un arco, una onda o un triángulo) en lugar de texto plano.

    **Cambiado**

    - **Quire (procesador de texto)**: Los documentos largos con muchas secciones se abren mucho más rápido; un libro de 338 páginas tarda 4 segundos en lugar de 30.
    - **Quire (procesador de texto)**: Los globos de comentarios aparecen sobre una franja clara junto a la página. Los comentarios largos se acortan para que quepan todos, mostrando "..." donde se omite texto.
    - **Quire, Ledger y Lectern**: Los gráficos planos de barras y columnas conservan el ancho del intervalo y la superposición del archivo.
    - **Ledger (hojas de cálculo)**: Los libros grandes llenos de fórmulas responden al instante. La primera edición tras abrir un archivo, deshacer, rehacer, pegar y rellenar recalculan solo lo que depende de las celdas cambiadas. En un libro con 118 000 fórmulas, una edición tarda menos de 0,1 segundos; antes tardaba minutos. Los resultados guardados en el archivo se muestran hasta que cambia algo de lo que dependen, salvo que el archivo pida un cálculo completo.
    - **Ledger (hojas de cálculo)**: Los comandos que no permite una hoja protegida aparecen atenuados según los permisos con los que se protegió la hoja.
    - **Quire, Ledger y Lectern**: Los títulos y leyendas de gráficos sin color propio son negros, y los gráficos de barras 3D en perspectiva llenan su área de gráfico como en Excel.
    - **Quire, Ledger y Lectern**: Los grupos de la Ribbon se compactan antes de contraerse. En Ledger, los botones Insertar, Autosuma, Rellenar y Borrar de la pestaña Inicio muestran sus nombres.
    - **Lectern (presentaciones)**: Las presentaciones con fuentes incrustadas grandes se abren varias veces más rápido; las fuentes se desempaquetan una vez que las diapositivas están en pantalla.

    **Corregido**

    - **Actualizaciones**: La ventana de actualización ya no cierra inesperadamente la aplicación cuando falla o se cancela una actualización, ni al pulsar Esc durante una descarga; Esc cancela la descarga. Cerrar la ventana durante una descarga ya no la congela durante cinco segundos.
    - **Ledger (hojas de cálculo)**: Las fórmulas que usan un nombre definido, una columna de tabla o un nombre de hoja con distintas mayúsculas o minúsculas se actualizan en cada edición, no solo en la primera.
    - **Ledger (hojas de cálculo)**: Escribir en una celda protegida muestra la advertencia una sola vez en lugar de una vez por tecla, y en la Ribbon la advertencia señala Revisar > Desproteger hoja.
    - **Ledger (hojas de cálculo)**: La regla vertical de la vista Diseño de página ya no queda en blanco cuando la celda seleccionada está en una página fuera de vista.
    - **Ledger (hojas de cálculo)**: El texto en una fuente china no instalada se muestra con una fuente serif, como en Excel.
    - **Quire (procesador de texto)**: Tab y Mayús+Tab vuelven a mover el foco entre celdas de tabla en lugar de salir del documento, también en tablas anidadas.
    - **Quire y Lectern**: El texto SmartArt sobre formas tumbadas de lado se lee horizontalmente y permanece dentro de ellas.
    - **Quire (procesador de texto)**: Se muestra el espacio entre caracteres chinos y texto latino o dígitos, las guías de puntos se alinean, los bordes finos de caracteres son grises y las etiquetas de Configurar página ya no muestran "&".
    - **Quire, Ledger y Lectern**: Las nubes, llamadas de nube, biseles, soles, símbolos de multidocumento y llamadas de flecha doble tienen relleno sólido en lugar de mostrar huecos blancos.
    - **Lectern (presentaciones)**: Las comillas tipográficas en texto chino vertical quedan de lado y ocupan medio carácter, de modo que las columnas saltan donde las corta PowerPoint.
    - **Lectern (presentaciones)**: Una nueva diapositiva muestra los textos de ayuda de su diseño con el propio estilo del diseño para poder leerlos sobre fondos oscuros, y se empieza a escribir con ese estilo. Un objeto que solo toca el texto de ayuda de un marcador vacío ya no lo oculta.
    - **Lectern (presentaciones)**: La barra de estado muestra el nombre del tema en lugar de "Master slideMaster1".
    - **Lectern (presentaciones)**: Las presentaciones con video o sonido vuelven a abrirse en PowerPoint tras guardarlas. Se conservan el recorte de la miniatura y las acciones de reproducción y pausa.
    - **Lectern (presentaciones)**: Las imágenes en un marcador de posición toman su ubicación, tamaño y forma del diseño y permanecen en el marcador al guardar.
    - **Lectern (presentaciones)**: Al guardar se conservan los bordes diagonales, los detalles de línea y los colores de tema de las celdas de tabla. Cambiar un borde o el sombreado deja el resto como estaba.
    - **Lectern (presentaciones)**: Las listas numeradas continúan después de un párrafo con sangría sin número. Guardar ya no escribe la fuente del tema en el texto que sigue al tema y conserva las fuentes de las viñetas.
    - **Lectern (presentaciones)**: Una viñeta permanece en la línea de su texto cuando la primera palabra es más ancha que la línea, y los campos de fecha con formato propio muestran el texto del archivo.
    - **Quire, Ledger y Lectern**: Los gráficos de columnas 3D con eje de profundidad se dibujan en perspectiva como en PowerPoint: columnas más delgadas que dejan ver las series traseras, nombres de series en el eje de profundidad y menos pasos en el eje de valores.
    - **Quire (procesador de texto)**: Los bordes de página con sombra la muestran y la conservan al guardar el documento.
    - **Quire (procesador de texto)**: Las letras capitales tienen el ancho de sus caracteres y se sitúan junto al texto o en el margen en lugar de superponerse sobre el texto.
    - **Quire (procesador de texto)**: Las guías fonéticas que Word guardó como campo se muestran junto con su texto, que antes faltaba. También se respeta el desplazamiento de la guía sobre su texto.
    - **Quire (procesador de texto)**: Las marcas de agua de texto de Word rellenan su forma en una sola línea; en una marca de agua china antes solo se mostraba el primer carácter.
    - **Ledger (hojas de cálculo)**: Los libros con fórmulas de matriz vuelven a abrirse en Excel tras editarlos; Ledger ya no confunde los resultados de dichas fórmulas con otros datos ni muestra #SPILL!.
    - **Ledger (hojas de cálculo)**: El SmartArt en una hoja se muestra en lugar de un gráfico de ejemplo y sigue siendo SmartArt al moverlo.
    - **Ledger (hojas de cálculo)**: Se muestran los rellenos de celda con degradado y trama y los bordes diagonales, y se conservan al editar la celda. Excel conserva el formato del texto enriquecido guardado por Ledger y los códigos de color ya no aparecen en los encabezados de página.
    - **Quire, Ledger y Lectern**: Los gráficos circulares 3D se dibujan en 3D con sus sectores separados y muestran las etiquetas escritas o movidas manualmente. Los sectores estrechos tienen sus etiquetas junto al círculo.
    - **Ledger (hojas de cálculo)**: Las barras de datos con extremos automáticos parten de cero para que el valor más pequeño también tenga barra. Los libros cuyo formato condicional se modificó vuelven a guardarse correctamente.
    - **Ledger (hojas de cálculo)**: Los comentarios que permanecen abiertos se sitúan donde los colocó Excel en lugar de cubrir las celdas vecinas.
    - **Quire, Ledger y Lectern**: Los gráficos de dispersión y burbujas muestran líneas de cuadrícula verticales.
    - **Actualizador y empaquetado**
      - Se asignó un único propietario al hilo del cuadro de diálogo de actualización.
      - Se garantizó que las fuentes incluidas y los archivos del paquete sean legibles por todos para la validación de macOS App Store (`ITMS-90255`), y se incluyeron archivos ocultos de artefactos al tiempo que se protegieron las cargas opcionales de la versión en CI.

<a id="release-v1-5-0"></a>

??? note "v1.5.0 · 2026-12-25 · 8 añadidos · 19 corregidos"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.5.0)

    **Añadido**

    - **Ledger (hojas de cálculo)**: Los libros de Excel 97–2003 (`.xls`) se abren con mucho más de su contenido
      - Fórmulas, todos los nombres definidos y protección de hoja. Los resultados guardados siguen visibles hasta que cambia algo de lo que dependen. Las fórmulas que hacen referencia a otros libros, los vínculos DDE y las tablas de datos se conservan como valores.
      - Formatos condicionales, validación de datos y Autofiltro.
      - Imágenes, formas básicas, cuadros de texto, grupos, gráficos y hojas de gráfico. Las tablas dinámicas se mantienen como valores y se omiten las formas libres.
    - **Auditoría de corpus**: `scripts/run_corpus_audit.py --compare-libreoffice` informa qué conserva LibreOffice de cada archivo y qué descarta ATBOffice.
    - **Quire (procesador de texto)**: Paridad con Word, ronda 7
      - Referencias: Insertar cita, Administrar fuentes y Bibliografía en estilo APA. Las fuentes se guardan donde las almacena Word. Los documentos con otro estilo de cita conservan el texto de sus citas.
      - Referencias: Marcar entrada (Alt+Mayús+X) con subentradas, referencias cruzadas y Marcar todas, y Actualizar índice. Insertar > Índice ahora rellena las entradas y sus páginas.
      - Correspondencia: un cuadro Registro para ir a un destinatario, Actualizar etiquetas y Comprobar errores.
      - Archivo > Personalizar barra de herramientas: elige los comandos de la Barra de herramientas de acceso rápido y su orden.
    - **Lectern (presentaciones)**: Las fuentes incrustadas en una presentación se utilizan mientras está abierta, incluidas las comprimidas por PowerPoint. Si hay una fuente instalada con el mismo nombre, se prefiere esta.
    - **Ledger (hojas de cálculo)**: Paridad con Excel, ronda 6
      - Insertar > Minigráficos: gráficos de líneas, columnas y ganancias/pérdidas dentro de celdas. Los minigráficos de los archivos abiertos ahora se muestran e imprimen, y se mueven con sus celdas.
      - Revisar: Chino tradicional a simplificado, simplificado a tradicional y Conversión china para las celdas seleccionadas o toda la hoja. Las fórmulas no se modifican.
      - Formato de efectos de texto (contorno, sombra, resplandor y reflejo) para el texto de formas y títulos de gráficos.
      - Archivo > Personalizar barra de herramientas: elige los comandos de la Barra de herramientas de acceso rápido y su orden.
    - **Quire (procesador de texto)**: Paridad con Word, ronda 6
      - Archivo > Proteger documento: Marcar como final, Cifrar con contraseña y Restringir edición a solo lectura. Un documento protegido rechaza ediciones de usuarios y agentes hasta que se retira la protección. Una restricción con contraseña se conserva en el archivo pero no bloquea el documento.
      - Insertar: Portada con tres diseños, Elementos rápidos (propiedades del documento y texto guardado) y Línea de firma para firmar a mano.
      - Revisar: Traducir abre la selección o el documento completo en el sitio web de Google Translate, tras avisar, y coloca la traducción pegada en el texto.
      - Correspondencia: Resaltar campos de combinación, Reglas (Si...Entonces...Sino, Próximo registro, Preguntar), Asignar campos y Buscar destinatario.
    - **Quire (procesador de texto)**: Tablas y ajuste de texto como en Word 2010
      - Modificar puntos de ajuste: arrastra, añade y elimina los puntos alrededor de los que se ajusta el texto. El ajuste Transparente permite que el texto entre en las áreas abiertas de una imagen.
      - Propiedades de tabla: Ajuste de texto y cuadro de diálogo de Posición para tablas rodeadas de texto.
      - Formato de objeto: Mover objeto con el texto, Bloquear ancla, Permitir superposición y Diseño en celda de tabla. Opciones de diseño incluye Mover con el texto, Fijar posición en la página y Ver más.
      - Inicio: Guía fonética, Enmarcar caracteres y Diseño asiático con Combinar caracteres, Dos líneas en una y Ajustar texto. Los archivos que ya los contienen ahora los muestran.
      - Revisar: Chino tradicional a simplificado, simplificado a tradicional y Conversión china para la selección o el documento completo.
      - Revisar: Comparar muestra las diferencias entre dos archivos como cambios controlados en un documento nuevo. Se comparan el texto y las celdas de tabla; no se comparan el formato, los encabezados, los pies de página ni las notas.
      - Herramientas de dibujo: Relleno de texto, Contorno de texto y Formato de efectos de texto (sombra, resplandor y reflejo) para el texto dentro de formas.
    - **Ledger (hojas de cálculo)**: Relleno de texto, Contorno de texto y Efectos de texto para formas y cuadros de texto. Compartir libro explica que un libro tiene un solo editor a la vez y ofrece Control de cambios en su lugar.

    **Corregido**

    - **Quire (procesador de texto)**: Los archivos de Word conservan más contenido al guardarse
      - Las referencias de página y tablas de contenido conservan los números de página del archivo hasta que actualizas los campos. Antes, un marcador ausente los convertía en texto de error. Los números de página `\* roman` se muestran en minúsculas.
      - Tablas de derecha a izquierda, texto vertical en celdas, marcas de énfasis, contorno, sombra, relieve y formatos de carácter similares, y ajustes que desactivan el formato de un estilo.
      - Las imágenes dentro de cuadros de texto permanecen en línea con el texto y conservan su tamaño.
      - El formato de párrafo con control de cambios puede aceptarse o rechazarse, se conservan los rangos editables de un documento protegido y ya no se pierde una tabla dentro de un párrafo.
    - **Ledger (hojas de cálculo)**: Los formatos condicionales para columnas enteras ya no ralentizan una hoja, y los archivos `.xls` grandes se abren unas tres veces más rápido. Las fechas de los archivos `.xls` son números con su propio formato. Un área de impresión de varios rangos y la opción "omitir blancos" desactivada en validación de datos sobreviven al guardado.
    - **Ledger (hojas de cálculo)**: El espacio entre dos rangos devuelve las celdas que comparten, como en Excel (`B:B 3:3`); antes, columnas y filas completas bloqueaban Ledger. Las funciones de bonos sin fecha de liquidación ya no calculan indefinidamente, y una fórmula que ahora produce texto vacío ya no muestra el resultado anterior del archivo.
    - Los archivos con extensión incorrecta se abren según su contenido (por ejemplo, un libro `.xlsx` llamado `.xls`) y Guardar como sugiere el nombre correcto. Los archivos OpenDocument muestran un mensaje que indica qué son. Los libros con un objeto de Word en su interior ya no se rechazan como documentos de Word.
    - La auditoría semanal de corpus vuelve a comprobar sus archivos; antes no encontraba ninguno y pasaba sin revisar.
    - **Ledger (hojas de cálculo)**: Paridad con Excel, ronda 7
      - Después de ir a otra hoja y guardar, solo queda seleccionada la pestaña de esa hoja. Antes, Excel podía abrir el archivo con ambas hojas agrupadas y editarlas juntas.
      - En pantallas al 200%, las filas en 宋体, 新細明體, 微软雅黑 y Times New Roman y los encabezados de fila tienen el tamaño que les da Excel. Las alturas declaradas en el archivo se guardan sin cambios.
      - Una celda ajustada cuyo texto cabe en una sola línea ya no recibe una fila de dos líneas de altura.
      - La vista Diseño de página tiene una regla vertical, y ambas reglas siguen la página de la celda activa y marcan las celdas seleccionadas. Las páginas sin datos muestran "Haga clic para agregar datos".
      - Una configuración de página sin tamaño de papel declarado usa papel Carta (Letter), como en Excel, y ya no A4.
      - Los niveles de una tabla dinámica compacta se sangran a la derecha junto con sus botones [-].
      - Los gráficos de barras 3D horizontales en perspectiva usan el ancho del intervalo del archivo y tienen caras laterales claras.
    - **Quire (procesador de texto)**: El espacio antes de un párrafo al inicio de página se conserva donde lo mantiene Word: al principio del documento, tras un salto de sección a página siguiente y, en documentos de Word 2010 y anteriores, con Salto de página anterior. Tras estos dos últimos, se resta el espacio posterior del párrafo previo.
    - **Quire (procesador de texto)**: Paridad con Word, ronda 7
      - Al guardar se conservan la numeración de páginas, el tipo de salto de sección, la protección de formulario, la dirección del texto, la alineación vertical y el código de papel de una sección.
      - Al guardar se conservan las fuentes y colores del tema, "no revisar ortografía", negrita y cursiva de escrituras complejas, marcas de derecha a izquierda y una alineación a la izquierda que sobrescribe el estilo. Ya no se escribe un idioma en cada fragmento ni márgenes de celda en cada tabla.
      - Las líneas sobre las notas al pie y al final conservan su formato.
      - Las líneas ajustadas de las listas se alinean con la primera palabra cuando el archivo cancela una sangría de primera línea en caracteres.
      - Los globos de cambios de formato tienen el color de los demás cambios del autor, y las marcas en el margen no se superponen a un encabezado con borde.
      - Combinar en documento nuevo y Combinar en impresora generaban un documento vacío. Las cartas combinadas ahora conservan sus tablas, imágenes y notas.
      - Ahora se usa y se guarda el formato de número de página elegido en Insertar > Números de página.
      - Los estilos que Quire añade a un archivo abierto, como los de una tabla de ilustraciones, se guardan con él.
    - **Lectern (presentaciones)**: Paridad con PowerPoint, ronda 7
      - Los archivos incrustados y vinculados (objetos OLE) permanecen en la presentación al editar su diapositiva y muestran su imagen de vista previa.
      - Los reflejos, sombras interiores, bordes suaves, desenfoques y resplandores de texto se conservan al editar una diapositiva. Aún no se dibujan.
      - Los conectores rectos y personalizados siguen siendo conectores al editar una diapositiva y conservan su efecto de tema.
      - Las imágenes EMF con un borde formado por líneas y curvas ya no quedan cubiertas por él, y la parte superior de las letras altas ya no se recorta.
    - **Ledger (hojas de cálculo)**: Paridad con Excel, ronda 6
      - Al guardar se conservan un elemento vacío de protección del libro, el zoom de cada vista, las hojas de derecha a izquierda y el color de las líneas de cuadrícula. Una hoja recién protegida indica solo lo que difiere de los valores predeterminados, y una hoja protegida que no menciona objetos permite editarlos, como hace Excel.
      - En pantallas al 200%, las columnas de libros en DengXian y las filas automáticas en Microsoft YaHei y Trebuchet MS tienen el tamaño de Excel.
      - Los iconos circulares de los conjuntos de iconos tienen sombreado, las etiquetas de los gráficos de barras 3D mantienen la distancia de Excel y un gráfico editado conserva el color y la sombra de su título.
    - **Quire (procesador de texto)**: Paridad con Word, ronda 6
      - Al guardar se conservan los anchos automáticos de tabla, No ajustar texto y Ocultar marca de fin de celda, y el sombreado de celda que solo retira el sombreado del estilo.
      - Al guardar se conservan las fuentes exactas de un fragmento. Ya no añade SimSun ni Times New Roman a fragmentos que no las nombraban. También se conservan el texto oculto para web y los marcadores entre párrafos, filas y celdas.
      - Las notas al pie y al final conservan el número delante de su texto cuando el archivo se abre en Word.
      - El sombreado de comentario cubre exactamente el texto comentado, sin huecos entre palabras, y omite los números de lista.
      - No aparece ningún trozo de marca de margen entre las líneas de un encabezado.
      - Los documentos grandes se abren y guardan aproximadamente en la mitad de tiempo.
      - Una combinación de correspondencia con destinatarios omitidos ya no usa los datos de otros destinatarios, y un campo IF conserva el campo de combinación que compara.
    - **Lectern (presentaciones)**: Paridad con PowerPoint, ronda 6
      - Los controles ActiveX siguen siendo controles activos al editar su diapositiva, también al moverlos, redimensionarlos o renombrarlos. Antes se guardaban como imágenes.
      - Las imágenes, el video y el audio que nadie modificó ya no se escriben por segunda vez en cada guardado.
      - Los rellenos con degradado se invierten junto con las formas volteadas.
      - Los caracteres del texto vertical distribuido ya no se recortan, y una línea que empieza con texto pequeño tiene la altura de su texto más grande.
      - Tw Cen MT se muestra en Arial cuando no está instalada, también en Windows.
    - **Quire (procesador de texto)**: Cursor bajo tablas, tablas flotantes y ajuste en celdas
      - Una tabla insertada antes de un salto de página o al final de una sección tiene un párrafo debajo en la misma página. Haz doble clic debajo de una tabla que termina su página para iniciar uno allí.
      - Los clics junto a una tabla rodeada de texto y debajo de ella van al texto, no dentro de la tabla.
      - Arriba y Abajo recorren tablas en encabezados, pies de página, notas al pie y cuadros de texto, y tablas de tres o más páginas, fila por fila. Las tablas en notas al pie ahora se muestran.
      - El texto de una celda se ajusta alrededor de una imagen situada en ella respecto al margen, y una imagen en una celda permanece en su lugar cuando recibe ajuste de texto.
      - El texto encima de una tabla flotante, o de una tabla con una imagen que sobresale por arriba, se ajusta alrededor de ella.
      - Los objetos que no pueden superponerse se mantienen separados también delante y detrás del texto, incluso cuando solo uno de los dos lo prohíbe y según el área que cubren una vez girados.
    - **Quire (procesador de texto)**: Tablas y ajuste de texto como en Word 2010
      - Una tabla siempre tiene un párrafo después para poder seguir escribiendo debajo. Una tabla insertada en mitad del texto lo divide, y una insertada en una celda se anida en ella.
      - Arriba y Abajo recorren celdas altas y centradas línea por línea y salen de la tabla. Ya no se detienen al inicio de una línea ajustada.
      - Intro al principio de una tabla que inicia el documento abre espacio encima, y Ctrl+Mayús+Intro divide la tabla.
      - Los clics en tablas anidadas y a la derecha de una imagen con texto a ambos lados caen donde corresponde.
      - El texto encima del ancla de una imagen también se ajusta a su alrededor, y un párrafo que pasa a la página siguiente se ajusta a su imagen allí.
      - El texto en las celdas de tabla se ajusta alrededor de las imágenes en la celda. Las imágenes que no pueden superponerse se mantienen separadas, y se respetan las posiciones relativas a un carácter, una línea o el margen interior.
      - Las columnas de una tabla automática sin anchos declarados tienen el ancho de su contenido.
    - **Quire (procesador de texto)**: Paridad con Word, ronda 5
      - Al guardar se conserva la cuadrícula del documento, por lo que el interlineado y las filas de tabla ya no se encogen cuando Word abre el archivo.
      - El espaciado de párrafo fijado en 0 permanece en 0 en lugar de volver al estilo.
      - Las filas de tabla que empiezan más adentro o terminan antes conservan su desplazamiento, y se mantienen los anchos automáticos de celda.
      - Los bordes de carácter se dibujan como un único cuadro completo, también alrededor de texto sin otro formato.
      - Las celdas de tabla y el texto sombreado ya no muestran tenues líneas claras.
      - Los efectos de texto de Word 2010 sobreviven al guardado.
      - Una guía fonética más ancha que su texto ya no se superpone al texto de al lado.
      - Rechazar un párrafo insertado ya no aplica su formato al siguiente.
    - **Ledger (hojas de cálculo)**: Paridad con Excel, ronda 5
      - Excel 2010 vuelve a abrir los libros que venían sin tema después de que Ledger los guarde, y los libros nuevos tienen un tema válido.
      - Las columnas que nadie redimensionó conservan su ancho exacto en el archivo, y las columnas ocultas recuperan el ancho con el que se muestran.
      - Las alturas de fila en pantallas de alta resolución y la altura de los encabezados de columna coinciden con Excel, por lo que las hojas ya no se desplazan hacia arriba o abajo.
      - Las líneas de cuadrícula y el sombreado sobre las celdas seleccionadas tienen los colores de Excel. Las líneas de cuadrícula impresas no cambian.
      - Tablas dinámicas: los filtros de informe tienen su sombreado y botón, las columnas de total general no están en negrita en los estilos claros 15–21 y el texto de encabezado ya no se recorta junto a una celda vacía.
      - Los permisos almacenados para una hoja no protegida se conservan al editar la hoja.
    - **Lectern (presentaciones)**: Paridad con PowerPoint, ronda 5
      - Los gráficos y SmartArt que nadie editó conservan sus partes sin cambios cuando se edita otro objeto de la diapositiva. Las copias en la misma u otra diapositiva también conservan todo su contenido.
      - Los gráficos de dispersión y burbujas editados conservan un color por serie, un eje X numérico y límites de eje fijos.
      - Las imágenes mostradas mucho más pequeñas que su tamaño real, como las vistas previas de controles ActiveX, ya no pierden trazos finos.
      - Un marcador de posición vacío con el texto de ayuda del diseño tiene un marco sólido fino, y el texto en Tw Cen MT se muestra en Arial si falta la fuente, como en PowerPoint.
    - **Fuentes CJK incluidas**: Se incluyeron fuentes CJK de código abierto bajo licencia SIL OFL mediante un manifiesto de descarga verificado.
    - **Compilación, empaquetado y documentación**
      - Se añadieron empaquetado Linux para múltiples distribuciones, pruebas de humo y publicación de repositorios al flujo de lanzamiento; se actualizaron los correos de contacto y del mantenedor de Linux/AUR, y se añadió una guía de descarga e instalación multiplataforma.
      - Se añadieron reglas de bajo riesgo, uso compartido entre editores y diseño en `AGENTS.md`, y se restringieron los permisos de token del flujo de auditoría de corpus.

<a id="release-v1-4-0"></a>

??? note "v1.4.0 · 2026-12-24 · 3 añadidos · 10 corregidos"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.4.0)

    **Añadido**

    - **Quire, Ledger y Lectern**: Las funciones compartidas entre los editores ahora se ven y funcionan igual en cada uno
      - Insertar tabla: Lectern usa el cuadro de diálogo de Quire, con Autoajuste y tamaño recordado, y abre la primera celda para escribir.
      - Herramientas de tabla: las mismas opciones de estilo, Eliminar, Autoajuste, Dividir celdas y nueve alineaciones de celda en Quire y Lectern.
      - Zoom: un único cuadro de diálogo con ajustes preestablecidos, porcentaje manual y los ajustes propios de cada editor.
      - Formas: una única galería con las mismas formas, conectores y flechas.
      - Herramientas de dibujo y de imagen: los mismos menús para relleno, contorno, guiones, efectos, estilos rápidos, correcciones, rotación, orden y Comprimir imágenes.
      - Panel de selección: un único panel con casillas de verificación, Mostrar todo, Ocultar todo, Cambiar nombre y movimiento simultáneo de varios objetos. Ledger ahora puede ocultar objetos y conserva este estado, además de los nombres y el orden de los objetos en el archivo.
      - Barra de herramientas de dibujo: las mismas opciones de línea, guion, flecha y sombra que la Ribbon, con la opción actual marcada. Las flechas también están en el menú Contorno de forma, y la barra de herramientas de Ledger tiene un botón de color de línea.
      - Hipervínculo: Quire puede editar y quitar un vínculo; Lectern puede vincular a una diapositiva.
      - Lectern: cuadro de diálogo Fuente y menú de interlineado de Quire, Pegado especial, Eliminar todos los comentarios y Rechazar todo.
      - Quire: Eliminar, Anterior y Siguiente para comentarios.
    - **Ledger (hojas de cálculo)**: Paridad con Excel, ronda 4
      - Herramientas de gráfico: Líneas de unión, Líneas de máximos y mínimos, Barras ascendentes y descendentes, y plantillas de gráfico (`.crtx`) para guardar y aplicar.
      - Revisar: Permitir que los usuarios modifiquen rangos, con contraseñas, y Control de cambios para el libro abierto.
      - Datos: Conexiones y Editar vínculos (cambiar origen, romper vínculo).
      - Herramientas de dibujo: Editar forma. Diseño de página: Efectos del tema.
    - **Quire (documentos)**: Paridad con Word, ronda 4
      - Referencias: Agregar texto, Nota al pie siguiente, Mostrar notas, Insertar tabla de ilustraciones y Actualizar tabla.
      - Herramientas de imagen: Correcciones, Efectos artísticos, Quitar fondo y Diseño de imagen.
      - Herramientas de dibujo: Crear vínculo permite que el texto continúe de un cuadro de texto a otro.
      - Menú Alinear en Diseño de página, Herramientas de imagen y Herramientas de dibujo, con Distribuir.

    **Corregido**

    - **Lectern (presentaciones)**: Tab pasa a la siguiente celda de la tabla en lugar de escribir una tabulación; los bordes de tabla permanecen sobre la tabla en pantalla; visitar una celda no deja nada que deshacer.
    - **Quire (documentos)**: Se leen y guardan las sugerencias de pantalla (ScreenTips) de los hipervínculos; los vínculos recién añadidos se dibujan en el color de vínculo.
    - **Quire (documentos)**: Se muestran los guiones y puntas de flecha de las líneas de documentos antiguos de Word (VML), y se guardan las puntas de flecha modificadas.
    - **Quire, Ledger y Lectern**: Cada forma nueva recibe un nombre propio, como "Rectangle 2".
    - **Ledger (hojas de cálculo)**: Las formas recién dibujadas muestran su sombra, resplandor y guiones de contorno antes de volver a abrir el libro.
    - **Ledger (hojas de cálculo)**: Paridad con Excel, ronda 4
      - Los comentarios conservan su posición, tamaño y texto enriquecido al guardar el libro; los nuevos aparecen junto a su celda.
      - Los estilos de tabla dinámica Claro 15–28 se ven como en Excel 2010, y el texto de encabezado no se superpone con el botón de filtro.
      - La vista Diseño de página muestra hojas de papel separadas y atenúa las páginas sin contenido para imprimir.
      - En pantallas con escalado, las columnas tienen el mismo ancho que en Excel, de modo que los gráficos y formas cubren las mismas celdas.
      - Se guardan los cambios en un gráfico proveniente del archivo, como su tipo, leyenda o colores.
      - Los comentarios se guardan correctamente en archivos de otros programas y en hojas con imagen de encabezado o pie de página.
      - Los botones de segmentación de datos usan el formato numérico del campo; formatos como `.0` conservan los dígitos antes del punto.
    - **Quire (documentos)**: Paridad con Word, ronda 4
      - Los comentarios que terminan entre filas, celdas o párrafos de una tabla conservan su rango al guardar.
      - Los documentos con cuadros de texto vinculados vuelven a abrirse y el texto llena cada cuadro.
      - El texto movido con Control de cambios activado se guarda como movimiento, no como eliminación e inserción.
      - El texto que no cabe en un cuadro de texto se recorta en sus márgenes internos; las marcas de recorte permanecen detrás de los encabezados.
      - Las fuentes no instaladas usan una fuente serif alternativa cuando el documento indica que pertenecen a esa familia.
      - Los títulos incluyen un campo de número para que Word pueda crear y actualizar tablas de ilustraciones a partir de ellos.
    - **Lectern (presentaciones)**: Paridad con PowerPoint, ronda 4
      - Los arcos, círculos y botones de WordArt siguen el ángulo definido en el archivo y conservan su tamaño de texto.
      - Se leen, maquetan y guardan las tabulaciones de párrafo; el texto tras una viñeta se alinea con sus líneas ajustadas en cada nivel de esquema.
      - Los diagramas guardados sin dibujo dimensionan su texto según su definición de diseño.
      - Los títulos, ejes y leyendas de gráficos usan el tamaño de texto definido para todo el gráfico, o los valores de Office de 18 pt y 10 pt.
      - Las formas extruidas vistas de forma oblicua se iluminan como en PowerPoint 2010.
    - **Quire y Ledger**: Los gráficos usan los mismos tamaños de texto; los gráficos de Quire miden el texto en puntos.
    - **Correcciones de paridad y guardado en toda la suite R1–R3**
      - **Quire (documentos)**: Rondas 1–3 de paridad con Word que cubren diseño, paginación y correcciones de guardado DOCX.
      - **Ledger (hojas de cálculo)**: Rondas 1–3 de paridad con Excel que cubren renderizado, cálculo y correcciones de guardado XLSX.
      - **Lectern (presentaciones)**: Rondas 1–3 de paridad con PowerPoint que cubren diseños/marcadores de posición personalizados, renderizado y correcciones de guardado PPTX.

<a id="release-v1-3-0"></a>

??? note "v1.3.0 · 2026-12-22 · 4 corregidos · 1 mantenimiento"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.3.0)

    **Corregido**

    - **Quire (documentos)**: Correcciones de paridad de renderizado y diseño en Word detectadas mediante craft-diff.
    - **Ledger (hojas de cálculo)**: Correcciones de paridad de renderizado y funciones en Excel detectadas mediante craft-diff, junto con pendientes posteriores.
    - **Lectern (presentaciones)**: Correcciones de paridad de renderizado y funciones en PowerPoint detectadas mediante craft-diff, además de subrayados gruesos, dobles y compuestos al editar texto.
    - **CI multiplataforma**: Se corrigieron pruebas que fallaban en macOS y Windows en el CI de publicación.

    **Mantenimiento**

    - Se actualizó `.gitignore`.

<a id="release-v1-2-0"></a>

??? note "v1.2.0 · 2026-12-20 · 1 añadidos · 1 rendimiento · 1 corregidos · 1 docs"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.2.0)

    **Añadido**

    - **Arquitectura MVC y superficie para agentes MCP**
      - Base compartida Modelo/Control, sesión de documento, bus de comandos y superficie de agente MCP por stdio/localhost.
      - Se migraron los comandos de Ledger, Quire y Lectern a la capa de Control.

    **Rendimiento**

    - **Ledger (hojas de cálculo)**: Se aceleró el recálculo de fórmulas y se corrigió el cierre inesperado en totales acumulados largos.

    **Corregido**

    - **Pruebas y CI**: Se corrigieron pruebas intermitentes de widgets y temporización en `main`.

    **Documentación**

    - Se añadió documentación de diseño de la arquitectura MVC.

<a id="release-v1-1-0"></a>

??? note "v1.1.0 · 2026-12-17 · 1 añadidos · 3 corregidos"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.1.0)

    **Añadido**

    - **Paridad de interfaz y barra de herramientas con MS Office 2010**: Se resolvieron las brechas de paridad de interfaz, acciones de barra de herramientas y elementos clave respecto a MS Office 2010.

    **Corregido**

    - **Paridad de renderizado ronda 2 con MS Office 2010**: Se corrigieron problemas de paridad de renderizado de la ronda 2 en Quire, Ledger y Lectern.
    - **Menú de desbordamiento de la barra de herramientas**: Se mostró el menú desplegable de desbordamiento para botones ocultos de la barra de herramientas.
    - **Diseño de la barra de estado**: Se mantuvieron anclados a la derecha el selector de vista y el control de zoom de la barra de estado.

<a id="release-v1-0-0"></a>

??? note "v1.0.0 · 2026-12-14 · 3 añadidos · 1 rendimiento · 5 corregidos · 1 mantenimiento"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.0.0)

    Primera versión 1.0.0 de ATBOffice, que completa la Fase 14 de paridad en toda la suite, localización, actualización automática y optimización de rendimiento en Quire, Ledger y Lectern.

    **Añadido**

    - **Actualización automática**: Compatibilidad multiplataforma con actualización automática mediante `latest.json` en GitHub Releases.
    - **Localización (i18n)**
      - Opción predeterminada para seguir el idioma del sistema.
      - Se completaron los catálogos de idioma español (`es`) y ruso (`ru`), además de botones estándar de Qt localizados, etiquetas de acción y cadenas de interfaz sin envolver.
    - **Copiar formato y fuentes**: Hacer doble clic en Copiar formato lo mantiene activo hasta pulsar Esc u otro clic en Quire, Ledger y Lectern; los cuadros de fuente enumeran las fuentes instaladas.

    **Rendimiento**

    - **Quire (procesador de texto)**: Paginación incremental de empalme final y almacenamiento en caché de propiedades de párrafo resueltas.

    **Corregido**

    - **Shell e interfaz**
      - Cuadro de diálogo `Help -> About ATBOffice` unificado en todas las ventanas.
      - Una apertura fallida no deja ventanas vacías y un archivo ya abierto se trae al frente; los borradores de autoguardado se serializan fuera del hilo de interfaz y se renombran en su sitio; cada atajo tiene un único significado por editor y Ledger recibe las teclas de relleno/inserción/mostrar de Excel; toda excepción capturada se registra o se explica; los archivos arrastrados se abren en su editor correspondiente y el diálogo Abrir enumera todos los tipos; los cuadros de diálogo siguen el tema, un cambio de tema alcanza todas las ventanas, cada editor tiene su formato de guardado predeterminado y los errores de apertura están traducidos; las comprobaciones de actualización se ejecutan de una en una, es posible omitir una versión y la ausencia de publicaciones no es un error.
    - **Quire (documentos)**
      - Diseño mixto de texto e imagen e interacción con objetos.
      - Fidelidad de dibujo DOCX y portapapeles enriquecido.
      - Comandos de formato, estado de barra de herramientas y navegación.
    - **Ledger (hojas de cálculo)**
      - Exactitud de datos, deshacer y conservación de archivos de ida y vuelta.
      - Edición, navegación, hojas y comandos.
    - **Lectern (presentaciones)**
      - Seguridad de datos, enrutamiento de vistas y exactitud de comandos.
      - Paridad de edición de diapositivas, formas y texto.
    - **Paridad de renderizado en toda la suite**
      - Paridad de renderizado con MS Office 2010 en Quire, Ledger y Lectern.

    **Documentación y mantenimiento**

    - Se añadió la auditoría de puntos de entrada de interfaz de la Fase 14 y el mapa de épicas de GitHub, y se ignoró la caché `.claude`.

<a id="release-v0-9-0"></a>

??? note "v0.9.0 · 2026-12-09 · 7 cambiados"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.9.0)

    **Cambiado**

    - feat(ui): se añadieron el tema Apple Modern HIG, iconos HiDPI y refactorización de diseño contra desbordamiento
    - Etapa 0: correcciones de cierres inesperados, integridad de datos y endurecimiento del núcleo compartido
    - Quire Etapa 1: edición avanzada, ajuste de texto, tablas, revisión y paridad de diseño
    - Resto de Quire Etapa 1: Autoformato de tabla, notas al final, pegado HTML y bloques de combinación
    - Ledger Etapa 2: integridad de fórmulas, edición, gráficos, objetos, herramientas de datos, protección y deshacer
    - Etapa 3: paridad industrial para Lectern (PowerPoint)
    - Etapa 4: fidelidad DrawingML/EMF, conexión de ajustes globales y transparencia de interfaz

<a id="release-v0-8-0"></a>

??? note "v0.8.0 · 2026-12-06 · 2 añadidos · 1 corregidos · 1 docs · 1 mantenimiento"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.8.0)

    **Añadido**

    - **Ajustes de tema e interfaz**
      - Se unificaron los cuadros de diálogo de tema Luna y Suite en un único cuadro de configuración.
      - Se desacopló la paleta de colores del tema del estilo de diseño de la interfaz.
    - **Herramientas de QA y comparación visual**
      - Se añadieron suites de QA de acciones de edición para DOCX/XLSX/PPTX y se corrigieron las brechas de funciones e ida y vuelta detectadas.
      - Se añadieron el ejecutor de diferencias visuales `big_files` y el script de captura de pantalla de interfaz en inglés con imágenes de vista previa.

    **Corregido**

    - **Renderizado y paridad**
      - Se unificaron las métricas de pintado sin hinting y el respaldo de Helvetica en Windows en Quire.
      - Se alineó la paridad de renderizado para PPTX/DOCX/XLSX.
      - Se pulió el renderizado de la interfaz en inglés para capturas de pantalla y se reforzó el aislamiento de capturas.

    **Documentación**

    - Se dividió el README en inglés predeterminado y chino simplificado, se añadieron `CONTRIBUTING` y `LICENSE-COMMERCIAL` bilingües inglés/chino, y se movieron los documentos bilingües secundarios a `docs/` con enlaces relativos actualizados.

    **Mantenimiento**

    - Se reemplazaron documentos antiguos eliminados por fixtures generados y se sincronizó `expectations.json`, se actualizó la prueba de visibilidad del menú `pageSetup` y se ignoraron fixtures de documentos no válidos.

<a id="release-v0-7-0"></a>

??? note "v0.7.0 · 2026-12-02 · 4 cambiados"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.7.0)

    **Cambiado**

    - Unificación del cursor, DPI de pantalla y geometría visual de línea en Quire
    - Paridad de encabezado/pie de página, herencia de estilos y decoración de párrafo en Quire
    - Fidelidad de renderizado de tablas y paridad de paginación multisección en Quire
    - Paridad de diseño OOXML avanzado y pulido visual en Quire

<a id="release-v0-6-0"></a>

??? note "v0.6.0 · 2026-11-30 · Mantenimiento y mejoras incrementales"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.6.0)

    Mantenimiento y mejoras incrementales. [Ver el diff completo de commits en GitHub](https://github.com/aitobox/ATBOffice/compare/v0.5.0...v0.6.0).

<a id="release-v0-5-0"></a>

??? note "v0.5.0 · 2026-11-29 · Mantenimiento y mejoras incrementales"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.5.0)

    Mantenimiento y mejoras incrementales. [Ver el diff completo de commits en GitHub](https://github.com/aitobox/ATBOffice/compare/v0.4.0...v0.5.0).

<a id="release-v0-4-0"></a>

??? note "v0.4.0 · 2026-11-29 · Mantenimiento y mejoras incrementales"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.4.0)

    Mantenimiento y mejoras incrementales. [Ver el diff completo de commits en GitHub](https://github.com/aitobox/ATBOffice/compare/v0.3.0...v0.4.0).

<a id="release-v0-3-0"></a>

??? note "v0.3.0 · 2026-11-28 · Mantenimiento y mejoras incrementales"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.3.0)

    Mantenimiento y mejoras incrementales. [Ver el diff completo de commits en GitHub](https://github.com/aitobox/ATBOffice/compare/v0.2.0...v0.3.0).

<a id="release-v0-2-0"></a>

??? note "v0.2.0 · 2026-11-26 · Primera versión pública"

    [Ver esta versión en GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0)

    Primera versión pública de ATBOffice: establece la suite ofimática de escritorio multiplataforma en Python 3.12 / PySide6 con **Quire**, **Ledger** y **Lectern**.

    **Destacados**

    - **Base de la suite**: Estructura multiplataforma en PySide6 compatible con Windows, macOS y Linux, con ActionRegistry unificado, despacho nativo de barra de menús en macOS, paleta Office 2003 Luna y vistas previas en el Centro de inicio.
    - **OOXML sin pérdidas y cifrado**: Motor incremental de empaquetado OPC sin pérdidas con ordenamiento estricto de esquemas XML (`lxml`), cifrado/descifrado AES Agile y Standard ECMA-376 (`msoffcrypto-tool`) y guardado atómico reforzado.
    - **Ledger (hojas de cálculo)**: Analizador léxico de fórmulas, analizador sintáctico AST de precedencia Pratt, recálculo topológico DAG con detección de ciclos y cálculo iterativo, biblioteca principal de funciones de hoja de cálculo, matrices dinámicas, referencias estructuradas, vista de cuadrícula virtualizada, esquema, paneles divididos y soporte para `.xls` heredado.
    - **Quire (procesador de texto)**: Motor de diseño y paginación de documentos, modos de vista, Control de cambios, edición de objetos flotantes, renderizado de encabezados/pies de página y cuadros de diálogo de formato conectados.
    - **Lectern (presentaciones)**: Editor de diapositivas, fortalecimiento del ciclo de vida de la escena, vistas previas en vivo, tiempos de ensayo y fidelidad visual en gráficos 3D / SmartArt.
    - **Funciones compartidas de productividad**: Historial acotado de deshacer/rehacer por documento con listas desplegables, Vista previa de impresión unificada (`QPrinter`), inserción compartida de imágenes prediseñadas/WordArt y portapapeles de múltiples elementos con pegado de imágenes.

    Para consultar el historial completo de commits y PR de esta versión inicial, visita la [página de la versión v0.2.0 en GitHub](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0).

---

¿Buscas instaladores o el historial completo de commits? Visita [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) o consulta [Descarga e instalación](download.md) para ver cómo actualizar en tu plataforma.
