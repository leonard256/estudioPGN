# Tutor por voz (proyecto de claude.ai)

Tutor para estudiar la prueba de la PGN solo escuchando y hablando, en el modo de voz de la app de Claude. Sigue la estructura del proyecto de estudio de la DIAN que le gustó al usuario (rol, reglas de voz, formato de preguntas, retroalimentación, ejes, comandos y cierre), con el contenido de esta plataforma y el diagnóstico del Observatorio del Mérito.

## Archivos

| Archivo | Qué es | ¿Se versiona? |
|---|---|---|
| `instrucciones_proyecto.md` | Texto para pegar en las instrucciones del proyecto. | Sí |
| `conocimiento_pgn.md` | 36 lecciones con marco normativo, errores típicos, casos, resúmenes y las 66 preguntas orales. Lo genera `exportar.js`. | Sí |
| `mi_diagnostico.md` | Cómo rinde el usuario y en qué insistir (solo cifras agregadas). Lo genera `exportar.js` desde el perfil del script 28. | No (datos personales) |
| `exportar.js` | Regenera los dos anteriores desde `academia/data/`. | Sí |

## Cómo montarlo

1. Regenera los archivos (después de agregar lecciones o de volver a correr el script 28):
   `node tutor_voz/exportar.js`
2. En claude.ai, crea un proyecto, por ejemplo «Tutor por voz PGN».
3. Pega todo `instrucciones_proyecto.md` en las instrucciones del proyecto.
4. Sube como conocimiento del proyecto:
   - `conocimiento_pgn.md` y `mi_diagnostico.md`;
   - de la raíz: `cargo 51.pdf` (convocatoria) y `res 076.pdf`;
   - de `Recursos estudio/`: `Decreto_Ley_262_de_2000.pdf`, `DICCIONARIO DE COMPETENCIAS COMPORTAMENTALES 5-JUL-12.pdf`, `3639_17 TI-PO-15 POLITICA TECNOLOGIA DE LA INFORMACIÓN.pdf`, `PETI PGN 2026 v3.pdf`, `PEI PGN 2025-2028.pdf`, `Ley_1952_de_2019 Código General Disciplinario.pdf`, `3664_DO-PR-01 PROGRAMA DE GESTIÓN DOCUMENTAL - PGD.pdf` y `Protocolo de Atención.pdf`.
5. En el celular, abre un chat dentro del proyecto, activa el modo de voz **antes de arrancar** y di «Mezcla» o «Eje uno».
6. Al terminar, di «Resumen». Los fallos que menciona puedes practicarlos después en la plataforma.

## Lo que falta para que quede completo

- Los módulos 2, 3, 4, 5, 7, 8 y 10 aún no tienen lecciones: en el eje 11 y en partes de los ejes 7 y 8 el tutor usa conocimiento general marcado como complemento; conviene subir la Constitución, la Ley 489, la Ley 87 y el Decreto 1078 cuando se estudien.
- La Universidad de Antioquia no ha publicado los ejes temáticos de la prueba escrita: cuando salgan, hay que ajustar los ejes y la proporción de «Mezcla».
- Siguen por verificar en el texto vigente los artículos de la Ley 1755, el año de la Resolución 444, el umbral de mipymes, los plazos del proyecto de pliego y el artículo 11 de la Ley 1150; la Resolución 133 de 2026 no está entre los archivos aportados.
