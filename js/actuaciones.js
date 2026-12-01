/* ==========================================================================
   ACTUACIONES DE LA JUNTA — fuente única de datos del portal
   --------------------------------------------------------------------------
   Este archivo alimenta: el tablero «Así vamos», la línea de tiempo, los
   contadores del informe, la cartelera imprimible y la ficha de la Asamblea.

   Se genera desde la hoja de Google Drive «Registro de actuaciones» con:
       python herramientas/actualizar_actuaciones.py registro.csv
   (ver herramientas/LEEME.md). También se puede editar a mano con cuidado.

   REGLAS
   - Solo se publica lo que tiene soporte (oficio, radicado o respuesta).
   - Nada de datos personales: ni cédulas, ni teléfonos, ni direcciones
     de vecinos, ni nombres de particulares.
   - Fechas en formato AAAA-MM-DD.

   CAMPOS DE CADA ACTUACIÓN
   estado     'hecho'   → ya se hizo (cumplido o respondido de fondo)
              'tramite' → solicitado, con avance o respuesta parcial
              'espera'  → solicitado, sin respuesta todavía
   fecha      día en que se radicó o se realizó
   numero     oficio o radicado ('' si no tiene)
   titulo     qué se hizo o qué se pidió, en palabras sencillas
   entidad    a quién se dirigió o quién lo hizo
   plazo      días hábiles que da la ley para responder (Ley 1755 de 2015:
              15 en general, 10 para documentos o información). 0 = no aplica
   novedades  lista de [fecha, texto], de la más antigua a la más reciente
   pendiente  lo que falta (texto corto; '' si nada)
   fotos      lista de [archivo.jpg, descripción] en img/actuaciones/
              (con su versión archivo-sm.jpg; placas difuminadas, sin rostros)
   documentos lista de [archivo.pdf, descripción] en documentos/. Solo PDF
              tachados con herramientas/publicar_documento.py: sin cédulas,
              teléfonos, correos personales, direcciones particulares ni firmas.
   ========================================================================== */

window.JAC_DATOS = {
    actualizado: '2026-11-30',

    /* Próxima Asamblea General.
       Al convocarla: estado 'convocada' y completa fecha (AAAA-MM-DD),
       hora ('18:30') y lugar. El portal mostrará la cuenta regresiva y el
       botón «Agregar a mi calendario». */
    asamblea: {
        estado: 'por-convocar',
        fecha: '',
        hora: '',
        lugar: '',
        modalidad: ''
    },

    /* Lista generada por herramientas/actualizar_actuaciones.py — se puede editar a mano
       respetando el formato JSON (comillas dobles, sin coma al final). */
    actuaciones: /* INICIO-ACTUACIONES */
[
    {
        "estado": "espera",
        "fecha": "2026-05-22",
        "numero": "",
        "titulo": "Basuras dejadas en la vía pública por establecimientos comerciales del sector",
        "entidad": "Secretaría de Gobierno · Inspección de Policía Comuna 10",
        "plazo": 15,
        "enviados": 1,
        "novedades": [
            ["2026-05-22", "Derecho de petición radicado.", "enviado"]
        ],
        "pendiente": "Respuesta y medidas de las autoridades.",
        "siguiente": [],
        "fotos": [
            ["basuras-comercio-1.jpg", "Basuras regadas junto a un árbol, sobre la vía pública (22 may 2026)"],
            ["basuras-comercio-2.jpg", "Bolsas y residuos acumulados al pie de un árbol (22 may 2026)"],
            ["basuras-comercio-3.jpg", "Empaques, bandejas y bolsas tirados en el andén (22 may 2026)"],
            ["basuras-comercio-4.jpg", "Basuras junto a un poste del barrio (22 may 2026)"]
        ],
        "documentos": [
            ["basuras-2026-05-22-derecho-de-peticion.pdf", "Derecho de petición de la Junta (22 may 2026)"]
        ]
    },
    {
        "estado": "espera",
        "fecha": "2026-11-30",
        "numero": "",
        "titulo": "Retiro de ramas y césped cortado en el parque de la Carrera 15, entre las calles 5 y 6 Norte",
        "entidad": "EPA · Alcaldía de Armenia",
        "plazo": 15,
        "enviados": 2,
        "novedades": [
            ["2026-11-30", "La Junta envió un derecho de petición con registro fotográfico, y luego un segundo correo que precisa la ubicación, para que se retiren los residuos, se limpie el parque y se informe quién lo hará y en qué fecha.", "enviado", 2]
        ],
        "pendiente": "Radicado, respuesta y limpieza del parque.",
        "siguiente": [],
        "fotos": [],
        "documentos": []
    },
    {
        "estado": "tramite",
        "fecha": "2026-05-22",
        "numero": "2026PQR22891 · JAC-017-2026",
        "titulo": "Cables aéreos sueltos y a baja altura en la Calle 5 Norte (entre carreras 14 y 15) y en la Calle 7 con Carrera 12",
        "entidad": "Alcaldía (Planeación) · EDEQ · Personería · Claro · Tigo-UNE · Movistar",
        "plazo": 15,
        "enviados": 3,
        "novedades": [
            ["2026-05-22", "Petición radicada ante la Alcaldía y EDEQ.", "enviado"],
            ["2026-06-09", "EDEQ inspeccionó: los cables son de empresas de telecomunicaciones, no de EDEQ.", "visita"],
            ["2026-06-11", "La Personería le pidió a EDEQ una respuesta de fondo (oficio 2026EE-2526).", "respuesta"],
            ["2026-06-12", "Planeación visitó los dos puntos y trasladó el caso a EDEQ (oficio 2026EE-9290).", "visita"],
            ["2026-06-16", "Planeación informó el traslado a la Junta (oficio 2026EE-9360).", "respuesta"],
            ["2026-10-22", "La Junta pidió a Claro, Tigo-UNE y Movistar inspeccionar y corregir el cableado a baja altura, con copia a la Alcaldía y a EDEQ (oficio JAC-017-2026).", "enviado"],
            ["2026-11-02", "Claro confirmó el radicado de la petición.", "respuesta"],
            ["2026-11-06", "Tigo-UNE anunció una visita técnica a los dos puntos, todavía sin fecha.", "respuesta"],
            ["2026-11-13", "La Alcaldía trasladó la petición a Bienes y Suministros y a la Secretaría TIC.", "respuesta"],
            ["2026-11-17", "Claro respondió que reportó el caso a su área encargada, sin informar el resultado de una inspección ni la fecha de la visita.", "respuesta"],
            ["2026-11-26", "La Junta le pidió a Tigo-UNE fijar la fecha de la visita técnica que anunció.", "enviado"]
        ],
        "pendiente": "Que las empresas de telecomunicaciones hagan la visita y retiren o suban los cables.",
        "siguiente": ["2026-12-07", "revision", "El 7 de diciembre la Junta revisará las respuestas; si el riesgo sigue, preparará una acción de tutela."],
        "fotos": [
            ["cables-poste.jpg", "Cables sueltos y enredados en un poste del barrio (22 may 2026)"],
            ["cables-anden.jpg", "Cable suelto a baja altura sobre un andén (22 may 2026)"]
        ],
        "documentos": [
            ["cables-2026-05-22-derecho-de-peticion.pdf", "Derecho de petición de la Junta (22 may 2026)"],
            ["cables-EDEQ-respuesta-2026-06-09.pdf", "Respuesta de EDEQ (9 jun 2026)"],
            ["cables-Personeria-2026EE-2526.pdf", "Seguimiento de la Personería, 2026EE-2526 (11 jun 2026)"],
            ["cables-2026EE-9290-traslado-EDEQ.pdf", "Traslado de Planeación a EDEQ, 2026EE-9290 (12 jun 2026)"],
            ["cables-2026EE-9360-respuesta-planeacion.pdf", "Respuesta de Planeación a la Junta, 2026EE-9360 (16 jun 2026)"],
            ["JAC-017-2026-cableado-telecomunicaciones.pdf", "Oficio JAC-017-2026 a las empresas de telecomunicaciones (22 oct 2026)"]
        ]
    },
    {
        "estado": "tramite",
        "fecha": "2026-05-22",
        "numero": "2026PQR22936",
        "titulo": "Predio de la cancha (Calle 5 Norte con Carrera 16): limpieza, mantenimiento y comodato para la comunidad",
        "entidad": "Desarrollo Social · Planeación · Infraestructura · Catastro · Hacienda · Bienes · EDUA · EPA · Personería",
        "plazo": 15,
        "enviados": 2,
        "novedades": [
            ["2026-05-22", "Petición radicada.", "enviado"],
            ["2026-06-09", "Desarrollo Social repartió la petición entre las dependencias competentes (oficio SO-PSP-2491).", "respuesta"],
            ["2026-06-12", "La Personería hizo seguimiento a la petición (oficio 2026EE-2535).", "respuesta"],
            ["2026-06-16", "EPA: la limpieza no procede porque el predio está cerrado; trasladó el caso a Planeación e Infraestructura (oficio GA-939).", "respuesta"],
            ["2026-06-17", "La Personería informó a la Junta el seguimiento que hizo (oficio 2026EE-2600).", "respuesta"],
            ["2026-06-19", "Planeación: el predio no es del Municipio; es de propiedad privada (oficio 2026EE-9573).", "respuesta"],
            ["2026-06-24", "Infraestructura informó que el Municipio construyó el cerramiento en 2023 (contrato de mantenimiento de parques), que tiene tres puertas de malla y que no encontró un convenio formal sobre él (oficio SI-POI-1714).", "respuesta"],
            ["2026-07-02", "Bienes y Suministros: no encontró documento que formalice el cerramiento y, sin matrícula inmobiliaria, no puede determinar con certeza la titularidad del lote; queda atento a la mesa de trabajo (oficio DB-PGA-1849).", "respuesta"],
            ["2026-11-28", "La Junta le pidió a Infraestructura, con copia a Planeación y a Bienes, identificar las puertas del cerramiento y el documento de entrega de sus llaves, y definir una forma legal y segura de entrar a la cancha (radicado 2026RE63734). La acción popular del árbol y el guadual también pide abrir ese acceso.", "enviado"]
        ],
        "pendiente": "Acceso seguro a la cancha y la mesa de trabajo con Desarrollo Social (aún sin fecha).",
        "siguiente": [],
        "fotos": [
            ["cancha-malla.jpg", "Malla dañada del predio de la cancha (enero de 2026)"],
            ["cancha-cerramiento.jpg", "Cerramiento del predio de la cancha visto desde el andén (22 may 2026)"],
            ["cancha-puesto.jpg", "Puesto comercial dentro del predio de la cancha (22 may 2026)"],
            ["cancha-maleza-1.jpg", "Maleza y basura dentro del predio (22 may 2026)"],
            ["cancha-maleza-2.jpg", "Vegetación crecida dentro del predio (22 may 2026)"]
        ],
        "documentos": [
            ["cancha-2026-05-22-derecho-de-peticion.pdf", "Derecho de petición de la Junta (22 may 2026)"],
            ["cancha-SO-PSP-2491-desarrollo-social.pdf", "Respuesta de Desarrollo Social, SO-PSP-2491 (9 jun 2026)"],
            ["cancha-GA-939-EPA.pdf", "Respuesta de EPA, GA-939 (16 jun 2026)"],
            ["cancha-Personeria-2026EE-2600.pdf", "Comunicación de la Personería, 2026EE-2600 (17 jun 2026)"],
            ["cancha-2026EE-9573-planeacion.pdf", "Respuesta de Planeación, 2026EE-9573 (19 jun 2026)"]
        ]
    },
    {
        "estado": "tramite",
        "fecha": "2026-06-11",
        "numero": "Acción popular · JAC-002-2026 · JAC-016-2026 · JAC-020-2026",
        "titulo": "Tala controlada de un árbol en riesgo de caída y manejo de un guadual en la Carrera 16 N.° 4N-39, frente al Restaurante Omedeto",
        "entidad": "Juzgado 1.º Administrativo Oral de Armenia · Planeación · Gestión del Riesgo (OMGERD) · Secretaría de Gobierno · Procuraduría Provincial",
        "plazo": 15,
        "enviados": 6,
        "novedades": [
            ["2026-03-09", "Planeación visitó el sitio y su informe técnico recomendó la tala controlada. La comunidad lo venía pidiendo desde 2022.", "visita"],
            ["2026-06-11", "La Junta pidió ejecutar la tala y el manejo del guadual (oficio JAC-002-2026).", "enviado"],
            ["2026-07-08", "Planeación respondió y recomendó la tala del árbol y el manejo del guadual (oficio 2026EE-10728).", "respuesta"],
            ["2026-10-22", "La Junta reiteró la solicitud a Gestión del Riesgo, Planeación y Gobierno, con copia a la Procuraduría Provincial (oficio JAC-016-2026).", "enviado"],
            ["2026-10-28", "Gestión del Riesgo (OMGERD) respondió que desde marzo envió a Planeación las actas de intervención del sitio (oficio SG-PGO-GR-9849).", "respuesta"],
            ["2026-10-30", "La Procuraduría Provincial le pidió a Planeación informar en cinco días hábiles el estado y la fecha de la intervención.", "respuesta"],
            ["2026-11-06", "Planeación respondió (oficio 2026EE-16645): el manejo del guadual está programado para la semana del 23 al 27 de noviembre; la tala del árbol aún no tiene fecha.", "respuesta"],
            ["2026-11-23", "La Junta pidió con urgencia que el manejo del guadual abra un paso peatonal seguro hacia la cancha de la Calle 5 Norte, que se informe la fecha de la tala y que, mientras tanto, se señalice y aísle la zona de riesgo (oficio JAC-020-2026, radicado 2026RE62029).", "enviado"],
            ["2026-11-27", "La Junta pidió a Planeación y a Gestión del Riesgo, con copia a la Procuraduría Provincial, fijar la fecha de la tala y confirmar si se hizo el manejo del guadual (radicado 2026RE63673).", "enviado", 2],
            ["2026-11-28", "La Junta presentó una acción popular, con solicitud de medida cautelar, para que se ejecuten la tala del árbol y el manejo del guadual y se abra un acceso seguro a la cancha.", "enviado"],
            ["2026-11-30", "La Oficina Judicial repartió la acción popular al Juzgado 1.º Administrativo Oral de Armenia.", "respuesta"]
        ],
        "pendiente": "Que el juzgado admita la acción popular y decida la medida cautelar; que se ejecuten la tala del árbol y el manejo del guadual.",
        "siguiente": ["2026-12-15", "revision", "Hacia el 15 de diciembre vence el plazo de la Alcaldía para responder el oficio JAC-020-2026. Mientras tanto, se espera que el juzgado admita la acción popular y decida la medida cautelar."],
        "fotos": [
            ["arbol-casa.jpg", "El árbol inclinado sobre una vivienda y el cableado de la calle (23 jul 2026)"],
            ["arbol-guadual.jpg", "El árbol y el guadual junto a las casas y el alumbrado público (23 jul 2026)"],
            ["arbol-calle.jpg", "Vista desde la calle: la copa del árbol cubre la vía y los cables (23 jul 2026)"]
        ],
        "documentos": [
            ["arbol-JAC-002-2026-solicitud.pdf", "Solicitud de la Junta, JAC-002-2026 (11 jun 2026)"],
            ["arbol-2026EE-10728-respuesta-planeacion.pdf", "Respuesta de Planeación, 2026EE-10728 (8 jul 2026)"],
            ["JAC-016-2026-arbol-reiteracion.pdf", "Oficio JAC-016-2026 (22 oct 2026)"],
            ["JAC-020-2026-guadual-cancha-tala.pdf", "Oficio urgente JAC-020-2026 (23 nov 2026)"]
        ]
    },
    {
        "estado": "tramite",
        "fecha": "2026-07-02",
        "numero": "JAC-003-2026 · JAC-014-2026 · JAC-021-2026",
        "titulo": "Información sobre presupuesto participativo y postulación de dos proyectos: cámaras de seguridad y caseta comunal",
        "entidad": "Unidad de Participación Ciudadana · Secretaría de Desarrollo Social · Planeación Municipal · Secretaría TIC",
        "plazo": 0,
        "enviados": 4,
        "novedades": [
            ["2026-07-02", "Petición radicada.", "enviado"],
            ["2026-07-16", "La Unidad de Participación Ciudadana respondió (oficio SO-PSP-2979): las iniciativas de cámaras y caseta deben llevarse a las asambleas deliberativas del presupuesto participativo.", "respuesta"],
            ["2026-10-22", "La Junta pidió aclarar el estado real del presupuesto participativo 2026 de la Comuna 10 y la ruta para las cámaras y la sede comunal (oficio JAC-014-2026).", "enviado"],
            ["2026-11-12", "Participación Ciudadana respondió punto por punto (oficio SO-PSP-4889): para 2026 la Comuna 10 ya tiene priorizados el Salón Comunal Fundadores Bajo y la placa huella de la vereda Mesopotamia; las iniciativas del barrio deben inscribirse en las próximas jornadas deliberativas.", "respuesta"],
            ["2026-11-20", "La Secretaría de Desarrollo Social convocó la fase deliberativa del presupuesto participativo; la jornada de la Comuna 10 se programó para el 27 de noviembre en el CAM.", "respuesta"],
            ["2026-11-30", "La Junta presentó dos proyectos para el presupuesto participativo 2027: cámaras de videovigilancia comunitaria, fase 1 (cuatro puntos; valor estimado $56,1 millones), y salón comunal, fase 1: estudios, diseños y licencia (valor estimado $26,4 millones) (oficio JAC-021-2026).", "enviado"],
            ["2026-11-30", "En un segundo correo, la Junta pidió el número de radicado, el acta y los resultados de la jornada del 27 de noviembre y el calendario de las fases siguientes.", "enviado"]
        ],
        "pendiente": "Radicado y respuesta de la Alcaldía sobre los dos proyectos para 2027; presentarlos también a la Asamblea General.",
        "siguiente": [],
        "fotos": [],
        "documentos": [
            ["JAC-003-2026-presupuesto-participativo.pdf", "Petición JAC-003-2026 (2 jul 2026)"],
            ["JAC-014-2026-presupuesto-seguimiento.pdf", "Oficio JAC-014-2026 (22 oct 2026)"]
        ]
    },
    {
        "estado": "tramite",
        "fecha": "2026-07-02",
        "numero": "Tutela 2026-00308 · JAC-006-2026 · JAC-015-2026",
        "titulo": "Titularidad de dos predios del barrio y comodato de uno de ellos para una sede comunal",
        "entidad": "Juzgado 3.º Penal Municipal para Adolescentes con Función de Control de Garantías de Armenia · Bienes y Suministros · Planeación · Secretaría de Gobierno · Participación Ciudadana · Catastro",
        "plazo": 0,
        "enviados": 4,
        "novedades": [
            ["2026-07-02", "Petición radicada.", "enviado"],
            ["2026-10-02", "Bienes y Suministros visitó los predios (oficio DB-PGA-2962): ninguno tiene matrícula inmobiliaria registrada y, con los registros disponibles, no se puede establecer si son del Municipio.", "respuesta"],
            ["2026-10-22", "La Junta pidió definir qué autoridad atiende el uso del sector de la Carrera 18 y cuál es la ruta para un comodato o una sede comunal (oficio JAC-015-2026; radicado por la Alcaldía el 23 de octubre).", "enviado"],
            ["2026-11-17", "Bienes y Suministros informó (oficio DB-PGA-3531, del 11 de noviembre) que visitó los predios el 30 de octubre, que no tienen matrícula inmobiliaria y que no pudo identificar al propietario; pidió a Catastro el certificado catastral y responderá cuando lo reciba.", "respuesta"],
            ["2026-11-17", "Participación Ciudadana trasladó la petición a Bienes y Suministros y a la Secretaría de Gobierno (oficio SO-PSP-4958 y traslado 2026-OF-11047), sin responder de fondo.", "respuesta"],
            ["2026-11-20", "La Junta presentó una acción de tutela contra el Municipio de Armenia por el derecho de petición (Tutela en Línea, recibo 4499947).", "enviado"],
            ["2026-11-20", "El Juzgado 3.º Penal Municipal para Adolescentes con Función de Control de Garantías de Armenia admitió la tutela (radicado 2026-00308), vinculó a Catastro y dio a las dependencias del Municipio un día para responder.", "respuesta"],
            ["2026-11-23", "La Junta pidió al juzgado corregir en su registro el nombre de quien presenta la tutela, porque el auto y la notificación mencionaban por error a otras personas.", "enviado"],
            ["2026-11-24", "El juzgado aclaró que quien presenta la tutela es la Junta de Acción Comunal, por medio de su presidente.", "respuesta"]
        ],
        "pendiente": "Fallo del juez de tutela y respuesta de fondo de la Alcaldía a las diez solicitudes del oficio JAC-015-2026.",
        "siguiente": ["2026-12-04", "fallo", "El juez debe decidir la tutela dentro de los diez días hábiles siguientes a su presentación: alrededor del 4 de diciembre de 2026."],
        "fotos": [],
        "documentos": [
            ["JAC-006-2026-predios-comodato.pdf", "Petición JAC-006-2026 (2 jul 2026)"],
            ["JAC-015-2026-predios-seguimiento.pdf", "Oficio JAC-015-2026 (22 oct 2026)"],
            ["tutela-JAC-015-2026-11-20-derecho-de-peticion.pdf", "Acción de tutela por el derecho de petición (20 nov 2026)"]
        ]
    },
    {
        "estado": "tramite",
        "fecha": "2026-07-07",
        "numero": "Acción popular 2026-00180",
        "titulo": "Calle 6 Norte entre carreras 16 y 17: reparación completa de la vía, el andén y el alcantarillado",
        "entidad": "Juzgado 3.º Administrativo de Armenia · Secretaría de Infraestructura · Secretaría de Tránsito · EPA",
        "plazo": 0,
        "enviados": 4,
        "novedades": [
            ["2025-11-13", "Antecedente: un residente del sector, hoy presidente de la Junta, pidió a Infraestructura y a EPA visita técnica y reparación de la vía.", "antecedente"],
            ["2026-02-11", "Un juez de tutela (Juzgado 3.º Penal del Circuito) ordenó a Infraestructura y a EPA responder de fondo esa solicitud.", "antecedente"],
            ["2026-02-13", "EPA e Infraestructura visitaron el tramo y reportaron deterioro significativo del pavimento (informe GRTAR-135).", "antecedente"],
            ["2026-07-03", "Infraestructura y EPA hicieron una nueva visita técnica conjunta al tramo.", "visita"],
            ["2026-07-07", "La Junta y el residente presentaron una acción popular ante el Juzgado 3.º Administrativo de Armenia.", "enviado"],
            ["2026-07-30", "El juzgado decretó una medida cautelar sobre el tramo mientras decide el caso.", "respuesta"],
            ["2026-09-18", "La Junta informó al juzgado que la medida cautelar se cumplió solo en parte y pidió fijar la audiencia de pacto de cumplimiento.", "enviado"],
            ["2026-10-23", "La Junta envió al juzgado un memorial complementario sobre el estado del tramo.", "enviado"],
            ["2026-11-05", "EPA respondió al juzgado sobre el cumplimiento de la medida cautelar.", "respuesta"],
            ["2026-11-05", "El juzgado fijó la audiencia de pacto de cumplimiento para el 4 de marzo de 2027, a las 8:30 a. m., por Microsoft Teams.", "respuesta"],
            ["2026-11-30", "Mientras llega la audiencia, la Junta pidió a Tránsito y a Infraestructura evaluar reductores de velocidad, revisar el deterioro de los andenes y tomar medidas preventivas en el tramo entre las carreras 16 y 17 y junto al parque.", "enviado"]
        ],
        "pendiente": "Audiencia de pacto de cumplimiento el 4 de marzo de 2027 para acordar la reparación completa, con fechas.",
        "siguiente": ["2027-03-04", "audiencia", "Audiencia de pacto de cumplimiento en el Juzgado 3.º Administrativo de Armenia, a las 8:30 a. m., por videollamada."],
        "fotos": [
            ["calle6-hueco.jpg", "Hueco acordonado en la vía (22 dic 2025)"],
            ["calle6-tapa-1.jpg", "Pavimento hundido y roto alrededor de una tapa de alcantarillado (22 dic 2025)"],
            ["calle6-socavon.jpg", "Socavón bajo el pavimento (22 dic 2025)"],
            ["calle6-tapa-2.jpg", "Tapa de alcantarillado con el pavimento roto (22 dic 2025)"],
            ["calle6-tapa-3.jpg", "Grietas alrededor de una tapa de alcantarillado (22 dic 2025)"],
            ["calle6-via.jpg", "Placas de concreto agrietadas en la Calle 6 Norte (22 dic 2025)"],
            ["calle6-anden.jpg", "Andén levantado y roto en la Calle 6 Norte (2026)"]
        ],
        "documentos": [
            ["calle6-2026-02-11-fallo-tutela.pdf", "Fallo de tutela de segunda instancia (11 feb 2026)"],
            ["calle6-GRTAR-135-informe-EPA.pdf", "Informe de la visita de EPA, GRTAR-135 (13 feb 2026)"],
            ["calle6-2026-07-07-accion-popular.pdf", "Demanda de acción popular (7 jul 2026)"],
            ["calle6-2026-09-18-pronunciamiento.pdf", "Escrito de la Junta al juzgado (18 sep 2026)"],
            ["calle6-2026-11-05-auto-audiencia-pacto.pdf", "Auto que fija la audiencia de pacto de cumplimiento (5 nov 2026)"]
        ]
    },
    {
        "estado": "tramite",
        "fecha": "2026-09-18",
        "numero": "",
        "titulo": "Asamblea General: volver a convocarla con el libro de afiliados al día",
        "entidad": "Junta Directiva · Secretaría",
        "plazo": 0,
        "enviados": 0,
        "novedades": [
            ["2026-09-18", "Asamblea General convocada, presencial y virtual: no se alcanzó el quórum. Se adelantó la depuración del libro de afiliados.", "visita"],
            ["2026-11-11", "La Junta invita a quienes ya no puedan participar a pedir su retiro voluntario del libro de afiliados.", "avance"]
        ],
        "pendiente": "Terminar la depuración del libro de afiliados (en espera) y convocar de nuevo la Asamblea (fecha por definir).",
        "siguiente": [],
        "fotos": [],
        "documentos": [
            ["asamblea-2026-09-18-convocatoria.pdf", "Convocatoria a la Asamblea del 18 de septiembre de 2026"]
        ]
    },
    {
        "estado": "tramite",
        "fecha": "2026-10-02",
        "numero": "Tutela 2026-00891 · JAC-012-2026 · JAC-013-2026",
        "titulo": "Elección de dignatarios de ASOCOMUNAL Comuna 10: la Junta la impugnó y pide que se decida",
        "entidad": "Juzgado 9.º Civil Municipal de Armenia · Unidad de Participación Ciudadana · Federación Comunal · Gobernación del Quindío",
        "plazo": 0,
        "enviados": 10,
        "novedades": [
            ["2026-07-22", "La Junta pidió a la Unidad de Participación Ciudadana intervenir en el proceso electoral de ASOCOMUNAL Comuna 10 antes de la elección, por posibles irregularidades.", "enviado"],
            ["2026-07-25", "La Junta pidió información y copias a ASOCOMUNAL y a su Tribunal de Garantías (JAC-007-2026) y acompañamiento urgente a la Unidad (JAC-008-2026).", "enviado", 2],
            ["2026-07-26", "ASOCOMUNAL Comuna 10 realizó la elección de sus dignatarios 2026–2030.", "avance"],
            ["2026-08-10", "La Junta presentó una demanda de impugnación contra esa elección.", "enviado"],
            ["2026-08-26", "La Unidad respondió que aún no encontraba elementos suficientes para declarar viciado el proceso y que seguía verificando ocho puntos (oficio SO-PSP-3919).", "respuesta"],
            ["2026-09-07", "La Unidad envió la demanda a la Federación Comunal del Quindío y anunció que no inscribirá a los dignatarios mientras haya vicios sin subsanar (oficio SO-PSP-4029).", "respuesta"],
            ["2026-10-02", "La Junta pidió a las federaciones el estado de la demanda (JAC-012-2026) y a la Unidad, el resultado de su verificación (JAC-013-2026).", "enviado", 2],
            ["2026-10-27", "La Unidad de Participación Ciudadana respondió trasladando la demanda a la federación comunal, sin decidir de fondo (oficio SO-PSP-4673).", "respuesta"],
            ["2026-11-04", "La Junta pidió a la Unidad la constancia del traslado y el estado de la impugnación (radicado 2026RE57947).", "enviado"],
            ["2026-11-20", "La Junta presentó una acción de tutela contra el Municipio de Armenia (Unidad de Participación Ciudadana), la Gobernación del Quindío y la federación comunal, por los derechos de petición y al debido proceso (Tutela en Línea, recibo 4500549).", "enviado"],
            ["2026-11-23", "El Juzgado 9.º Civil Municipal de Armenia admitió la tutela (radicado 2026-00891), dio dos días a las entidades para responder y vinculó a ASOCOMUNAL Comuna 10, a la Personería y al Ministerio del Interior.", "respuesta"],
            ["2026-11-23", "La Junta envió al juzgado un memorial para corregir un dato de identificación del representante legal y explicar que no existe otra tutela igual; el juzgado hizo la corrección ese mismo día.", "enviado"],
            ["2026-11-25", "La Gobernación del Quindío informó que trasladó el asunto a la Alcaldía de Armenia por competencia y que no le corresponde decidir la impugnación.", "respuesta"],
            ["2026-11-26", "La Unidad de Participación Ciudadana respondió (oficio SO-PSP-5103) que envió la demanda a la federación comunal el 27 de octubre, pero que no tiene acuse de recibo ni noticia de su trámite; sugirió pedir al Ministerio del Interior que certifique cuál federación es la competente.", "respuesta"],
            ["2026-11-30", "La Junta pidió a la federación comunal confirmar si recibió la demanda de impugnación, qué comisión la conoce y en qué estado está.", "enviado"]
        ],
        "pendiente": "Fallo del juez de tutela; que la federación competente decida la impugnación y que la Unidad entregue el resultado de su verificación.",
        "siguiente": ["2026-12-04", "fallo", "El juez debe decidir la tutela dentro de los diez días hábiles siguientes a su presentación: alrededor del 4 de diciembre de 2026."],
        "fotos": [],
        "documentos": [
            ["asocomunal-2026-07-22-solicitud-intervencion.pdf", "Solicitud de intervención (22 jul 2026)"],
            ["JAC-007-2026-asocomunal-informacion.pdf", "Oficio JAC-007-2026 a ASOCOMUNAL (25 jul 2026)"],
            ["JAC-008-2026-asocomunal-acompanamiento.pdf", "Oficio JAC-008-2026 a la Unidad (25 jul 2026)"],
            ["JAC-012-2026-asocomunal-federacion.pdf", "Oficio JAC-012-2026 a las federaciones (2 oct 2026)"],
            ["JAC-013-2026-asocomunal-seguimiento.pdf", "Oficio JAC-013-2026 a la Unidad (2 oct 2026)"]
        ]
    },
    {
        "estado": "tramite",
        "fecha": "2026-10-02",
        "numero": "JAC-011-2026",
        "titulo": "Registrar el correo jaclosprofesionales@gmail.com como canal oficial de la Junta para comunicaciones y notificaciones",
        "entidad": "Unidad de Participación Ciudadana · Secretaría de Desarrollo Social · Personería",
        "plazo": 15,
        "enviados": 2,
        "novedades": [
            ["2026-10-02", "Oficio radicado.", "enviado"],
            ["2026-10-27", "Participación Ciudadana confirmó que registró jaclosprofesionales@gmail.com como medio formal de notificaciones y respuestas (oficio SO-PSP-4707).", "respuesta"],
            ["2026-11-30", "La Junta pidió a Participación Ciudadana, con copia a la Personería, que las comunicaciones del Municipio para la Junta le lleguen directamente y que le envíe las que no recibió desde octubre.", "enviado"]
        ],
        "pendiente": "Respuesta a la solicitud del 30 de noviembre.",
        "siguiente": [],
        "fotos": [],
        "documentos": [
            ["JAC-011-2026-canal-oficial.pdf", "Oficio JAC-011-2026 (2 oct 2026)"]
        ]
    },
    {
        "estado": "tramite",
        "fecha": "2026-10-23",
        "numero": "JAC-018-2026 · 2026RE55734",
        "titulo": "Alumbrado público de la Carrera 18A: visita técnica nocturna y revisión, reposición o nuevos puntos de luz",
        "entidad": "Secretaría de Infraestructura · I.S.M. S.A.S. (operador del alumbrado público)",
        "plazo": 0,
        "enviados": 1,
        "novedades": [
            ["2026-10-23", "Petición enviada el 22 de octubre y radicada por la Alcaldía el 23 de octubre.", "enviado"],
            ["2026-11-17", "La Secretaría de Infraestructura respondió (oficio SI-POI-3621, del 9 de noviembre) que trasladó la petición al operador del alumbrado público, I.S.M. S.A.S. (oficio SI-POI-3620).", "respuesta"]
        ],
        "pendiente": "Respuesta del operador del alumbrado público y visita técnica nocturna.",
        "siguiente": ["2026-12-02", "tutela", "El 1 de diciembre vence el plazo del operador del alumbrado. La tutela ya está firmada: si no responde, la Junta la presentará desde el 2 de diciembre contra el Municipio y el operador."],
        "fotos": [],
        "documentos": [
            ["JAC-018-2026-alumbrado-carrera-18a.pdf", "Petición JAC-018-2026 (22 oct 2026)"]
        ]
    },
    {
        "estado": "tramite",
        "fecha": "2026-10-23",
        "numero": "JAC-019-2026 · INT-7781",
        "titulo": "Calle 5 Norte: seguridad vial por los desvíos y el paso de buses junto al parque, y estado del pavimento",
        "entidad": "Secretaría de Tránsito y Transporte · Secretaría de Infraestructura",
        "plazo": 0,
        "enviados": 1,
        "novedades": [
            ["2026-10-23", "Derecho de petición enviado a la Alcaldía.", "enviado"],
            ["2026-11-17", "La Secretaría de Infraestructura informó (oficio SI-POI-3748, del 13 de noviembre) que, por la extensión de las nueve peticiones, usa la prórroga de la Ley 1755 de 2015: la respuesta de fondo vence alrededor del 9 de diciembre.", "respuesta"],
            ["2026-11-30", "La Secretaría de Tránsito respondió en parte (oficio ST-PTM-FV-019974, del 26 de noviembre): el Decreto 202 de 2026 incorporó la Calle 5 Norte como corredor de buses por las restricciones viales alrededor del Coliseo del Café, y Tránsito hará seguimiento a la seguridad vial. Las copias del decreto y del plan de manejo de tránsito se entregan pagando su costo y una estampilla.", "respuesta"]
        ],
        "pendiente": "Respuesta de fondo de la Secretaría de Infraestructura a las nueve peticiones y respuesta de Tránsito a los demás puntos.",
        "siguiente": ["2026-12-09", "revision", "El 9 de diciembre vence la prórroga que tomó la Secretaría de Infraestructura; ese día la Junta revisará si hay respuesta de fondo."],
        "fotos": [],
        "documentos": [
            ["JAC-019-2026-calle-5-norte-seguridad-vial.pdf", "Derecho de petición JAC-019-2026 (23 oct 2026)"]
        ]
    },
    {
        "estado": "hecho",
        "fecha": "2026-04-26",
        "numero": "SO-PSP-1038",
        "titulo": "Reorganización de la Junta: petición de los vecinos, asamblea y elección de la directiva 2026–2030",
        "entidad": "Vecinos del barrio · Unidad de Participación Ciudadana",
        "plazo": 0,
        "enviados": 1,
        "novedades": [
            ["2026-02-13", "La Unidad de Participación Ciudadana certificó la renuncia de los dignatarios anteriores y la vacancia de la Junta (oficio SO-PSP-741).", "respuesta"],
            ["2026-02-20", "Vecinos del barrio radicaron un derecho de petición colectivo para reorganizar la Junta (radicado SO-PSP-1038).", "enviado"],
            ["2026-03-16", "Asamblea organizativa, con acompañamiento de la Unidad: se conformó el Tribunal de Garantías.", "visita"],
            ["2026-04-26", "Jornada de elección de los dignatarios para el periodo 2026–2030.", "visita"]
        ],
        "pendiente": "",
        "siguiente": [],
        "fotos": [],
        "documentos": [
            ["reorganizacion-2026-02-20-peticion-colectiva.pdf", "Texto de la petición colectiva (20 feb 2026), sin las firmas de los vecinos"]
        ]
    },
    {
        "estado": "hecho",
        "fecha": "2026-06-23",
        "numero": "Resolución N° 282",
        "titulo": "Junta Directiva reconocida e inscrita por la Alcaldía",
        "entidad": "Secretaría de Desarrollo Social de Armenia",
        "plazo": 0,
        "enviados": 0,
        "novedades": [
            ["2026-06-23", "La Secretaría reconoció e inscribió a los dignatarios elegidos.", "respuesta"],
            ["2026-07-01", "Empezó el periodo 2026–2030.", "avance"]
        ],
        "pendiente": "",
        "siguiente": [],
        "fotos": [],
        "documentos": []
    },
    {
        "estado": "hecho",
        "fecha": "2026-06-30",
        "numero": "JAC-LP-2026-001",
        "titulo": "Empalme con la administración saliente",
        "entidad": "Administración saliente",
        "plazo": 0,
        "enviados": 1,
        "novedades": [
            ["2026-06-30", "Se pidió por escrito la entrega de libros, bienes, recursos y documentos de la Junta.", "enviado"],
            ["2026-10-07", "El Informe de Gestión reportó el empalme como realizado; la Junta depura los libros recibidos.", "avance"]
        ],
        "pendiente": "Presentar a la Asamblea el detalle de lo recibido.",
        "siguiente": [],
        "fotos": [],
        "documentos": []
    },
    {
        "estado": "hecho",
        "fecha": "2026-09-20",
        "numero": "Versión 4.0",
        "titulo": "Reforma de estatutos consolidada y publicada para que todos opinen",
        "entidad": "Junta Directiva",
        "plazo": 0,
        "enviados": 0,
        "novedades": [
            ["2026-09-20", "Se consolidó la versión 4.0: 93 artículos en 23 capítulos.", "avance"],
            ["2026-10-07", "Publicada en este portal, con un botón para opinar en cada artículo.", "avance"]
        ],
        "pendiente": "Votarla en la Asamblea General.",
        "siguiente": [],
        "fotos": [],
        "documentos": []
    },
    {
        "estado": "hecho",
        "fecha": "2026-09-21",
        "numero": "JAC-010-2026",
        "titulo": "Retiro de los escombros que dejó el sismo y de las basuras acumuladas en cuatro puntos del barrio",
        "entidad": "Alcaldía (Despacho, Planeación, Gestión del Riesgo y Gobierno) · EPA",
        "plazo": 15,
        "enviados": 1,
        "novedades": [
            ["2026-09-21", "Oficio radicado, con registro fotográfico.", "enviado"],
            ["2026-10-15", "La Secretaría de Infraestructura respondió sobre el retiro de los escombros (oficio SIPOI 3115).", "respuesta"],
            ["2026-11-11", "Los escombros ya fueron retirados (verificado por la Junta).", "avance"]
        ],
        "pendiente": "",
        "siguiente": [],
        "fotos": [
            ["jac010-basuras-1.jpg", "Antes: basuras acumuladas sobre un andén del barrio (21 sep 2026)"],
            ["jac010-basuras-2.jpg", "Antes: basuras y escombros junto a un lote del barrio (21 sep 2026)"],
            ["jac010-escombros.jpg", "Antes: escombros entre los árboles de un separador (21 sep 2026)"],
            ["jac010-esquina.jpg", "Antes: bolsas y cajas abandonadas en una esquina del barrio (21 sep 2026)"],
            ["jac010-ramas.jpg", "Antes: ramas y escombros sobre el andén (21 sep 2026)"],
            ["jac010-costales.jpg", "Antes: costales y cajas en una esquina (21 sep 2026)"],
            ["jac010-anden.jpg", "Antes: costales con escombros sobre un andén (21 sep 2026)"]
        ],
        "documentos": [
            ["JAC-010-2026-escombros-basuras.pdf", "Oficio JAC-010-2026 (21 sep 2026)"]
        ]
    },
    {
        "estado": "hecho",
        "fecha": "2026-10-07",
        "numero": "",
        "titulo": "Informe General de Gestión publicado en este portal",
        "entidad": "Junta Directiva",
        "plazo": 0,
        "enviados": 0,
        "novedades": [
            ["2026-10-07", "Publicado: lo cumplido, lo que sigue en curso y los próximos pasos.", "avance"]
        ],
        "pendiente": "",
        "siguiente": [],
        "fotos": [],
        "documentos": []
    }
]
/* FIN-ACTUACIONES */
};
