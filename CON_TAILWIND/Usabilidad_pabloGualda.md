# Reglas de usabilidad

## Instrucción general

Aplica al proyecto de esta carpeta las pautas de diseño y usabilidad descritas en este documento, utilizando la última versión estable de Tailwind CSS que sea compatible con las dependencias actuales del proyecto.

El objetivo es mejorar la presentación visual y la experiencia de usuario, manteniendo el funcionamiento y la estructura técnica existentes. Este documento define la identidad visual y las reglas que deben guiar el diseño.

## 1. Identidad visual

La referencia visual principal es el logotipo de **HEAD Buke** 

Aplica estas pautas:

- Utiliza una estética limpia, moderna, tecnológica y profesional.
- Mantén como colores principales el azul marino, el azul intenso y el blanco.
- Utiliza esta paleta orientativa:
  - Azul marino: `#080D35`, para títulos, texto destacado y superficies corporativas.
  - Azul corporativo: `#192CA5`, para elementos principales de marca.
  - Azul de interacción: `#3155E8`, para botones, enlaces y estados activos.
  - Blanco: `#FFFFFF`, para tarjetas y superficies principales.
  - Gris azulado claro: `#F1F4FA`, para fondos secundarios.
  - Gris neutro: `#64748B`, para texto secundario y elementos auxiliares.
- Mantén un contraste suficiente entre texto y fondo.
- Conserva las proporciones del logotipo y evita deformarlo.

## 2. Estructura general y navegación

- Utiliza una cabecera ordenada, con fondo blanco o azul marino según encaje con el logotipo y el diseño general.
- Mantén las opciones de navegación visibles y fáciles de reconocer.
- Destaca de forma clara la sección activa.
- Utiliza contenedores centrados y anchos adecuados para facilitar la lectura.
- Mantén una separación uniforme entre secciones.

## 3. Catálogo de videojuegos

- Presenta los videojuegos de forma ordenada y fácil de explorar.
- Organiza los demás datos existentes —por ejemplo, género, plataforma, precio o desarrolladora— con una jerarquía visual secundaria.
- Destaca el precio con el azul corporativo cuando ese campo exista.
- Utiliza etiquetas o badges para géneros y categorías cuando ayuden a identificar la información.
- Aplica un efecto hover discreto para indicar interactividad.

## 4. Operaciones CRUD y acciones

- Haz que las acciones de crear, consultar, editar y eliminar sean fáciles de localizar y distinguir.
- Destaca la acción principal de añadir un videojuego mediante el azul corporativo.
- Utiliza estilos secundarios para acciones auxiliares.
- Identifica la edición con un estilo reconocible y coherente con la marca.
- Identifica la eliminación con un color de advertencia, preferiblemente rojo, para comunicar que es una acción destructiva.
- Mantén tamaños, formas y espaciados coherentes entre botones.
- Mantén el comportamiento actual de las operaciones CRUD.

## 5. Formularios

- Diseña los formularios con una distribución limpia y fácil de seguir.
- Utiliza etiquetas descriptivas asociadas correctamente a cada campo.
- Agrupa los campos relacionados cuando resulte útil.
- Mantén una separación uniforme entre etiquetas, campos y mensajes de ayuda.
- Utiliza bordes discretos y un estado de foco visible en los campos.
- Usa el azul corporativo para indicar el campo activo.
- Muestra los errores de validación junto al campo correspondiente y con un texto comprensible.
- Diferencia claramente las acciones de guardar y cancelar.
- Conserva los valores introducidos cuando se produzca un error de validación.
- Mantén una presentación coherente entre los formularios de creación y edición.

## 6. Feedback y estados de la interfaz

- Proporciona una respuesta visual comprensible después de cada acción del usuario.
- Muestra mensajes de éxito después de crear, editar o eliminar un videojuego.
- Muestra mensajes de error claros cuando una operación falle.
- Incorpora indicadores de carga durante las operaciones asíncronas.
- Deshabilita temporalmente las acciones que no deban repetirse mientras se procesa una operación.
- Diferencia visualmente los estados normal, hover, foco, deshabilitado y carga.
- Utiliza transiciones suaves y breves cuando mejoren la comprensión de la interacción.
- Presenta estados vacíos y mensajes informativos cuando sean necesarios.

## 7. Ventanas modales

- Utiliza ventanas modales para formularios o confirmaciones cuando encajen con el funcionamiento actual.
- Diferencia el panel modal del fondo mediante una capa superpuesta discreta.
- Mantén el contenido del modal ordenado y fácil de leer.
- Incluye acciones claramente identificadas para confirmar y cancelar.
- Permite cerrar el modal mediante controles visibles y mecanismos coherentes con la aplicación, asi como hacer click fuera del modal.

## 8. Accesibilidad

- Mantén contraste suficiente entre textos, fondos, bordes y controles.
- Utiliza tamaños de texto legibles y una jerarquía tipográfica clara.
- Permite realizar las acciones principales mediante teclado.
- Mantén indicadores de foco visibles, especialmente al navegar con teclado.
- Utiliza elementos HTML semánticos como `header`, `nav`, `main`, `section` y `footer` cuando corresponda.
- Asocia cada `label` con su campo mediante `htmlFor` e `id`.
- Añade textos alternativos descriptivos a las imágenes informativas de videojuegos.
- Utiliza atributos ARIA cuando aporten información necesaria que no esté expresada por el HTML semántico.
- Identifica los diálogos con `role="dialog"` y `aria-modal="true"` cuando corresponda.
- Utiliza `role="alert"` para errores importantes y mecanismos de anuncio accesibles para estados de carga o éxito.


## 9. Tipografía, iconos y detalles visuales

- Utiliza una tipografía moderna y legible, coherente en toda la aplicación.
- Mantén una jerarquía consistente entre títulos, subtítulos, etiquetas y texto secundario.
- Utiliza el azul marino para los títulos principales y el azul corporativo para destacar información y acciones.
- Mantén tamaños y estilos de iconos coherentes.
- Utiliza iconos sencillos y reconocibles.
- Aplica radios de borde y sombras de forma consistente.
- Evita animaciones llamativas, efectos excesivos o elementos que distraigan del contenido.


