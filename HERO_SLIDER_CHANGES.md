# Hero Slider v4.1 - Enhanced Version
## Cambios y Mejoras Realizadas

### ✅ 1. TAMAÑOS DE FUENTE SIN LÍMITES

#### Título
- **Antes:** 20-120px (desktop), 20-100px (tablet), 16-80px (mobile)
- **Ahora:** 10-300px (desktop), 10-250px (tablet), 10-200px (mobile)
- **Beneficio:** Control total sobre el tamaño del título para crear impacto visual

#### Descripción
- **Antes:** 12-48px (desktop), 12-40px (tablet), 12-32px (mobile)
- **Ahora:** 8-150px (desktop), 8-120px (tablet), 8-100px (mobile)
- **Beneficio:** Flexibilidad completa para ajustar el tamaño según tus necesidades de diseño

#### Botón
- **Antes:** 12-32px (desktop), 12-28px (tablet), 12-24px (mobile)
- **Ahora:** 8-100px (desktop), 8-80px (tablet), 8-60px (mobile)
- **Beneficio:** Botones más grandes y llamativos según tu estrategia de conversión

---

### ✅ 2. ALINEACIÓN PERSONALIZABLE DEL BOTÓN

#### Nuevos Controles
- **Desktop:** Alineación izquierda / centro / derecha
- **Móvil:** Alineación izquierda / centro / derecha independiente
- **Implementación:** Usando CSS `align-self` para control preciso

#### Ubicación en el Editor de Shopify
Busca la sección: **"🎯 Alineación del Botón"**
- Alineación del botón (Desktop)
- Alineación del botón (Móvil)

**Beneficio:** El botón se posiciona exactamente donde lo necesites, independiente del texto

---

### ✅ 3. POSICIONAMIENTO DE IMAGEN (OBJECT-POSITION)

#### Controles por Dispositivo

**Desktop:**
- Posición Horizontal: izquierda / centro / derecha
- Posición Vertical: arriba / centro / abajo

**Tablet:**
- Posición Horizontal: izquierda / centro / derecha
- Posición Vertical: arriba / centro / abajo

**Móvil:**
- Posición Horizontal: izquierda / centro / derecha
- Posición Vertical: arriba / centro / abajo

#### Ubicación en el Editor de Shopify
Busca las secciones:
- **"📍 Posición de Imagen - Desktop"**
- **"📍 Posición de Imagen - Tablet"**
- **"📍 Posición de Imagen - Móvil"**

**Beneficio:** Controla el punto focal de cada imagen en diferentes dispositivos. Por ejemplo, si tienes una persona en la imagen, puedes asegurarte de que siempre se vea correctamente en todos los tamaños de pantalla.

---

### ✅ 4. IMAGEN SEPARADA PARA MÓVILES

#### Nueva Funcionalidad
- **Campo adicional:** "Imagen para Móvil (Opcional)"
- **Comportamiento:** Si se agrega una imagen móvil, automáticamente reemplaza la imagen principal en pantallas menores a 768px
- **Optimización:** Imágenes optimizadas por dispositivo para mejor rendimiento

#### Ubicación en el Editor de Shopify
Busca en **"🖼️ IMAGEN DE FONDO"**:
1. **Imagen Principal (Desktop/Tablet)** - Para escritorio y tablet
2. **Imagen para Móvil (Opcional)** - Solo se muestra en móviles

#### Casos de Uso
- **Orientación:** Usa imagen horizontal para desktop y vertical para móvil
- **Detalle:** Muestra más detalle o enfoque en móvil
- **Performance:** Usa imágenes más ligeras optimizadas para móvil

**Beneficio:** Experiencia visual perfecta en cada dispositivo

---

## 🎨 MEJORAS EN LA INTERFAZ DE SHOPIFY

### Iconos y Organización
He añadido iconos visuales para facilitar la navegación:
- 🖼️ Imagen de Fondo
- 📍 Posición de Imagen
- ✏️ Contenido - Título
- 📝 Contenido - Descripción
- 🔘 Contenido - Botón
- 🎯 Alineación del Botón
- 📐 Posicionamiento

### Mensajes de Información
Cada control importante tiene un mensaje "info" que explica su función.

---

## 📋 RECOMENDACIONES DE USO

### Tamaños de Imagen Recomendados

**Desktop/Tablet:**
- Resolución: 2400x1000px o superior
- Formato: JPG (fotografías), PNG (gráficos)
- Peso: Optimizar a menos de 500KB

**Móvil:**
- Resolución: 800x1200px (vertical) o 800x600px (cuadrada)
- Formato: JPG optimizado
- Peso: Menos de 300KB

### Posicionamiento de Imagen

**Ejemplo 1 - Retrato/Persona:**
- Desktop: center / center
- Tablet: center / top (para enfocarse en el rostro)
- Móvil: center / top

**Ejemplo 2 - Producto:**
- Desktop: center / center
- Tablet: center / center
- Móvil: center / center (con imagen móvil optimizada)

**Ejemplo 3 - Paisaje:**
- Desktop: center / center
- Tablet: center / bottom
- Móvil: center / top (con imagen móvil vertical)

### Alineación de Botón

**Call-to-Action Principal:**
- Usa botones centrados o a la izquierda
- Tamaño 18-24px desktop, 16-18px móvil

**Botón Secundario:**
- Considera alineación según el texto
- Usa `align-self` para posicionamiento independiente

---

## 🚀 CÓMO USAR EN SHOPIFY

1. **Instalar la Sección:**
   - Copia el archivo `hero-slider-v4.liquid`
   - Pega en: `sections/hero-slider-v4.liquid`

2. **Agregar a tu Tema:**
   - Ve al Editor de Temas
   - Añade la sección "Hero Slider v4.1"

3. **Configurar Slides:**
   - Agrega hasta 5 slides
   - Sube imagen principal
   - (Opcional) Sube imagen móvil
   - Configura posición de imagen
   - Personaliza textos y botón

4. **Ajustar Tamaños:**
   - Experimenta con los nuevos límites
   - Vista previa en diferentes dispositivos
   - Ajusta hasta conseguir el look perfecto

---

## 📱 COMPATIBILIDAD

- ✅ Shopify Theme Trade
- ✅ Responsive (Desktop, Tablet, Mobile)
- ✅ Touch gestures (swipe)
- ✅ Teclado navigation (flechas)
- ✅ Autoplay configurable
- ✅ Lazy loading de imágenes
- ✅ Optimización SEO

---

## 🔄 MIGRACIÓN DESDE v4.0

Si estás actualizando desde la versión 4.0:

1. **Los bloques existentes funcionarán sin cambios**
2. **Nuevas opciones disponibles:**
   - Imagen para móvil (opcional)
   - Posicionamiento de imagen
   - Alineación de botón
   - Mayores límites de tamaño
3. **No requiere cambios en el contenido existente**

---

## 📞 SOPORTE

Si tienes preguntas o necesitas ayuda con la implementación, estos son los cambios principales que debes conocer:

- Tamaños de fuente ahora van mucho más allá
- Puedes usar imágenes diferentes para móvil
- Control total sobre dónde se enfoca cada imagen
- El botón se puede alinear independientemente del texto

**Versión:** 4.1 Enhanced
**Fecha:** 2025-11-13
**Archivo:** `/sections/hero-slider-v4.liquid`
