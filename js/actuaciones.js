/* ==========================================================================
   ACTUACIONES DE LA JUNTA — fuente única de datos del portal
   --------------------------------------------------------------------------
   Este archivo alimenta: la lista de procesos «Así vamos», la línea de tiempo, los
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
   clave      nombre fijo del proceso, en minúsculas y con guiones. Con él se
              arma el enlace directo: jaclosprofesionales.com/#proceso-<clave>
   nombre     nombre corto y sencillo, como lo diría un vecino
   hoy        cómo va el proceso hoy, en una o dos frases sencillas
   correos    [enviados, recibidos]: correos de este proceso en el archivo de
              la Junta (sin reenvíos internos ni avisos automáticos)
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
    actualizado: '2026-12-24',

    /* Correo de la Junta: cuántos mensajes hay archivados y hasta qué día se contó.
       Lo calcula herramientas/contar_correos.py sobre el «Índice de correos» del Drive. */
    correo: { corte: '2026-12-23', total: 514, enviados: 166, recibidos: 348 },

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
        "clave": "humo-de-buses",
        "nombre": "Humo de los buses que pasan por el sector",
        "estado": "espera",
        "fecha": "2026-12-08",
        "numero": "20265341353182",
        "titulo": "Emisiones de humo de buses de transporte público que circulan por el sector: control ambiental y de tránsito",
        "entidad": "CRQ · Secretaría de Tránsito · Superintendencia de Transporte · Policía de Tránsito · Alcaldía de Calarcá",
        "plazo": 15,
        "enviados": 3,
        "correos": [1, 6],
        "hoy": "Las autoridades recibieron la queja y la Policía de Tránsito trasladó un caso concreto. Falta la respuesta de fondo.",
        "novedades": [
            ["2026-12-08", "La Junta presentó una denuncia ambiental y una petición de interés general, con fotos y video, para que se controlen las emisiones de humo de los buses de transporte público que pasan por el sector.", "enviado"],
            ["2026-12-09", "La Policía de Tránsito trasladó el caso concreto a la oficina de movilidad de Calarcá, por competencia. La CRQ radicó la petición.", "respuesta"],
            ["2026-12-09", "La Junta radicó la misma queja en la Superintendencia de Transporte (radicado 20265341353182).", "enviado"],
            ["2026-12-24", "La Junta le precisó a la Policía de Tránsito que la petición es general, para los buses que circulan por Armenia, y no solo por un caso.", "enviado"]
        ],
        "pendiente": "Respuesta de las autoridades ambientales y de tránsito, con los controles que harán.",
        "siguiente": [],
        "logros": [],
        "fotos": [],
        "documentos": []
    },
    {
        "clave": "basuras-comercios",
        "nombre": "Basuras de los comercios en la calle",
        "estado": "tramite",
        "fecha": "2026-05-22",
        "numero": "2026PQR22886",
        "titulo": "Basuras dejadas en la vía pública por establecimientos comerciales del sector",
        "entidad": "Secretaría de Gobierno · Inspección de Policía Comuna 10",
        "plazo": 0,
        "enviados": 1,
        "correos": [1, 16],
        "hoy": "Las entidades respondieron en junio y la EPA anunció una jornada de socialización. La Junta sigue pidiendo control en los puntos donde el problema se repite.",
        "novedades": [
            ["2026-05-22", "Derecho de petición radicado.", "enviado"],
            ["2026-06-10", "La Alcaldía respondió la petición (oficio 4981).", "respuesta"],
            ["2026-06-12", "La EPA respondió (oficio GA-926) y anunció una jornada de socialización en el sector para el 9 de julio.", "respuesta"],
            ["2026-06-16", "La Personería informó el seguimiento que hizo a la petición (oficio 2026EE-2575).", "respuesta"]
        ],
        "pendiente": "Control permanente de las autoridades. En diciembre la Junta pidió nuevas medidas para otros dos puntos del barrio (ver «Basuras: dos puntos críticos»).",
        "siguiente": [],
        "logros": [],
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
        "clave": "cables-sueltos",
        "nombre": "Cables sueltos y a baja altura",
        "estado": "tramite",
        "fecha": "2026-05-22",
        "numero": "Tutela 2026-00381 · 2026PQR22891 · JAC-017-2026",
        "titulo": "Cables aéreos sueltos y a baja altura en la Calle 5 Norte (entre carreras 14 y 15) y en la Calle 7 con Carrera 12",
        "entidad": "Juzgado 2.º Penal Municipal para Adolescentes de Armenia · Claro · Tigo-UNE · Movistar · EDEQ · Alcaldía (Planeación y Gobierno) · Personería",
        "plazo": 15,
        "enviados": 9,
        "correos": [11, 42],
        "hoy": "Las empresas de telecomunicaciones no dieron una respuesta completa. La Junta presentó una tutela, que ya fue admitida. Falta el fallo del juez.",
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
            ["2026-11-26", "La Junta le pidió a Tigo-UNE fijar la fecha de la visita técnica que anunció.", "enviado"],
            ["2026-12-02", "Bienes y Suministros respondió (oficio DB-PGA-3707) que el tema no es de su competencia, porque los cables son de los operadores de telecomunicaciones y están en postes de EDEQ, y que el 19 de noviembre les trasladó la petición (oficio DB-PGA-3664).", "respuesta"],
            ["2026-12-07", "La Junta pidió a Tigo-UNE, Claro, Movistar y a otros dos operadores locales, con copia a la Alcaldía y a EDEQ, un recorrido técnico por todo el barrio para identificar de quién es cada cable, corregir los riesgos y dar un cronograma.", "enviado"],
            ["2026-12-09", "Claro respondió pidiendo los datos de una cuenta de usuario.", "respuesta"],
            ["2026-12-09", "La Junta le aclaró a Claro que se trata de una petición de interés general del barrio, no de un reclamo de servicio, y le pidió inspección, medidas y cronograma.", "enviado"],
            ["2026-12-10", "Tigo-UNE respondió que hizo jornadas de retiro y adecuación de cables después del 9 de noviembre, pero sin decir en qué puntos ni adjuntar actas o fotos.", "respuesta"],
            ["2026-12-16", "La Junta presentó una acción de tutela contra Claro, Tigo (Colombia Móvil y UNE) y Movistar (Colombia Telecomunicaciones), por no responder de fondo la petición.", "enviado"],
            ["2026-12-18", "El Juzgado 2.º Penal Municipal para Adolescentes de Armenia recibió la tutela (radicado 2026-00381) y pidió corregir un dato del escrito.", "respuesta"],
            ["2026-12-20", "La Junta envió al juzgado la corrección que pidió.", "enviado"],
            ["2026-12-21", "El juzgado admitió la tutela (radicado 2026-00381) y dio un día a las cuatro empresas para responder.", "respuesta"],
            ["2026-12-21", "La Junta le envió a EDEQ la información ampliada sobre los puntos con cables a baja altura.", "enviado"],
            ["2026-12-23", "La Secretaría de Gobierno respondió (oficio SG-PGO-SJC-11760, del 18 de diciembre) que trasladó el caso a Planeación, para que evalúe la situación, y a EDEQ, para que identifique a los operadores que usan sus postes y facilite la inspección técnica.", "respuesta"],
            ["2026-12-23", "Claro y Tigo respondieron la tutela ante el juzgado.", "respuesta"],
            ["2026-12-23", "La Junta le pidió al juez no dar el caso por resuelto, porque las respuestas de las empresas no dicen qué se hizo en cada punto.", "enviado"]
        ],
        "pendiente": "El fallo de la tutela, y que las empresas hagan el recorrido y retiren o suban los cables.",
        "siguiente": ["", "fallo", "La tutela está admitida y las empresas ya respondieron. Falta el fallo del juez."],
        "logros": [],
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
            ["JAC-017-2026-cableado-telecomunicaciones.pdf", "Oficio JAC-017-2026 a las empresas de telecomunicaciones (22 oct 2026)"],
            ["gobierno-11760-cables.pdf", "Respuesta de la Secretaría de Gobierno, SG-PGO-SJC-11760 (18 dic 2026)"]
        ]
    },
    {
        "clave": "predio-cancha",
        "nombre": "El predio de la cancha (Calle 5 Norte con Carrera 16)",
        "estado": "tramite",
        "fecha": "2026-05-22",
        "numero": "2026PQR22936",
        "titulo": "Predio de la cancha (Calle 5 Norte con Carrera 16): limpieza, mantenimiento y comodato para la comunidad",
        "entidad": "Desarrollo Social · Planeación · Infraestructura · Catastro · Hacienda · Bienes · EDUA · EPA · Personería",
        "plazo": 15,
        "enviados": 3,
        "correos": [1, 17],
        "hoy": "Las entidades dicen que el predio no es del Municipio y no han podido establecer de quién es. Catastro cerró una solicitud de información y la Junta presentó un recurso.",
        "novedades": [
            ["2026-05-22", "Petición radicada.", "enviado"],
            ["2026-06-09", "Desarrollo Social repartió la petición entre las dependencias competentes (oficio SO-PSP-2491).", "respuesta"],
            ["2026-06-12", "La Personería hizo seguimiento a la petición (oficio 2026EE-2535).", "respuesta"],
            ["2026-06-16", "EPA: la limpieza no procede porque el predio está cerrado; trasladó el caso a Planeación e Infraestructura (oficio GA-939).", "respuesta"],
            ["2026-06-17", "La Personería informó a la Junta el seguimiento que hizo (oficio 2026EE-2600).", "respuesta"],
            ["2026-06-19", "Planeación: el predio no es del Municipio; es de propiedad privada (oficio 2026EE-9573).", "respuesta"],
            ["2026-06-24", "Infraestructura informó que el Municipio construyó el cerramiento en 2023 (contrato de mantenimiento de parques), que tiene tres puertas de malla y que no encontró un convenio formal sobre él (oficio SI-POI-1714).", "respuesta"],
            ["2026-07-02", "Bienes y Suministros: no encontró documento que formalice el cerramiento y, sin matrícula inmobiliaria, no puede determinar con certeza la titularidad del lote; queda atento a la mesa de trabajo (oficio DB-PGA-1849).", "respuesta"],
            ["2026-11-28", "La Junta le pidió a Infraestructura, con copia a Planeación y a Bienes, identificar las puertas del cerramiento y el documento de entrega de sus llaves, y definir una forma legal y segura de entrar a la cancha (radicado 2026RE63734). La acción popular del árbol y el guadual también pide abrir ese acceso.", "enviado"],
            ["2026-12-16", "Catastro dio por desistida (cerrada) una solicitud de información de la Junta sobre el predio (oficio SH-PGC-49418).", "respuesta"],
            ["2026-12-17", "La Junta presentó un recurso de reposición contra esa decisión de Catastro (radicado 2026RE67833).", "enviado"]
        ],
        "pendiente": "Que el Municipio cumpla el fallo 266 (mantenimiento y mesa de trabajo) y que Catastro resuelva el recurso de la Junta.",
        "siguiente": [],
        "logros": [],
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
        "clave": "arbol-carrera-16",
        "nombre": "El árbol en riesgo de la Carrera 16",
        "estado": "tramite",
        "fecha": "2026-06-11",
        "numero": "Acción popular 2026-00283 · JAC-002-2026 · JAC-016-2026 · JAC-020-2026",
        "titulo": "Tala controlada de un árbol en riesgo de caída y manejo de un guadual en la Carrera 16 N.° 4N-39, frente al Restaurante Omedeto",
        "entidad": "Juzgados del circuito de Armenia (tutela, en reparto) · Tribunal Administrativo del Quindío · Planeación · Gestión del Riesgo (OMGERD) · Secretaría de Gobierno · CRQ · Personería · Defensoría del Pueblo",
        "plazo": 15,
        "enviados": 9,
        "correos": [6, 19],
        "hoy": "El árbol sigue en pie y el 23 de diciembre se le cayó una parte. La Junta le pidió a un juez, por tutela, una orden urgente para aislar la zona y talarlo.",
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
            ["2026-11-30", "La Oficina Judicial repartió la acción popular al Juzgado 1.º Administrativo Oral de Armenia.", "respuesta"],
            ["2026-12-01", "El Juzgado 1.º Administrativo Oral de Armenia (radicado 2026-00283) vinculó a la Corporación Autónoma Regional del Quindío (CRQ) y envió el expediente al Tribunal Administrativo del Quindío, que es el competente para decidir esta acción. No es un rechazo: la acción conserva su fecha de presentación.", "respuesta"],
            ["2026-12-11", "La Alcaldía respondió el oficio JAC-020-2026 (oficio 2026EE-19393). La Junta está revisando la respuesta.", "respuesta"],
            ["2026-12-17", "La Alcaldía respondió las dos solicitudes de seguimiento de noviembre (oficios 2026EE-20054 y 2026EE-20055). La Junta está revisando las respuestas.", "respuesta"],
            ["2026-12-23", "En la mañana cayó una parte del árbol sobre la malla del cerramiento. Un peatón que pasaba resultó ileso (informe de la Presidencia).", "avance"],
            ["2026-12-24", "La Junta reportó la emergencia a Gestión del Riesgo, Planeación, Gobierno, la CRQ y los organismos de control, y después envió tres fotos. La Personería (radicado 2026RE7967) y la Defensoría del Pueblo acusaron recibo.", "enviado", 2],
            ["2026-12-24", "La Junta presentó una acción de tutela, con medida provisional urgente, contra el Municipio de Armenia y la CRQ, para que se aísle la zona, se retire la rama que quedó colgando y se haga la tala de emergencia. La Oficina Judicial la recibió y la envió a reparto entre los juzgados del circuito.", "enviado"]
        ],
        "pendiente": "La tala del árbol, que sigue en pie. Que un juez decida la medida urgente de la tutela, y que el Tribunal Administrativo del Quindío reciba el expediente de la acción popular y decida la medida cautelar.",
        "siguiente": ["2027-01-12", "revision", "Los juzgados están en vacancia hasta el 11 de enero, salvo para las tutelas. El 12 de enero la Junta le informará al Tribunal la caída de parte del árbol y le pedirá decidir la medida cautelar de la acción popular."],
        "logros": [],
        "fotos": [
            ["arbol-caida-anden.jpg", "Ramas caídas sobre el andén, junto a la malla (diciembre de 2026)"],
            ["arbol-tronco-roto.jpg", "El tronco que quedó partido en la copa del árbol (diciembre de 2026)"],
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
        "clave": "camaras-y-caseta",
        "nombre": "Cámaras de seguridad y caseta comunal",
        "estado": "tramite",
        "fecha": "2026-07-02",
        "numero": "JAC-003-2026 · JAC-014-2026 · JAC-021-2026",
        "titulo": "Presupuesto participativo: dos proyectos de la Junta para el barrio, cámaras de seguridad y caseta comunal",
        "entidad": "Unidad de Participación Ciudadana · Secretaría de Desarrollo Social · Planeación Municipal · Secretaría TIC",
        "plazo": 0,
        "enviados": 5,
        "correos": [6, 22],
        "hoy": "Los dos proyectos ($82,5 millones) están recibidos por la Alcaldía, pero todavía no están aprobados ni tienen dinero asignado. Falta la votación de la fase decisoria, que aún no tiene fecha.",
        "novedades": [
            ["2026-07-02", "Petición radicada.", "enviado"],
            ["2026-07-16", "La Unidad de Participación Ciudadana respondió (oficio SO-PSP-2979): las iniciativas de cámaras y caseta deben llevarse a las asambleas deliberativas del presupuesto participativo.", "respuesta"],
            ["2026-10-22", "La Junta pidió aclarar el estado real del presupuesto participativo 2026 de la Comuna 10 y la ruta para las cámaras y la sede comunal (oficio JAC-014-2026).", "enviado"],
            ["2026-11-12", "Participación Ciudadana respondió punto por punto (oficio SO-PSP-4889): para 2026 la Comuna 10 ya tiene priorizados el Salón Comunal Fundadores Bajo y la placa huella de la vereda Mesopotamia; las iniciativas del barrio deben inscribirse en las próximas jornadas deliberativas.", "respuesta"],
            ["2026-11-20", "La Secretaría de Desarrollo Social convocó la fase deliberativa del presupuesto participativo; la jornada de la Comuna 10 se programó para el 27 de noviembre en el CAM.", "respuesta"],
            ["2026-11-30", "La Junta presentó dos proyectos para el presupuesto participativo 2027: cámaras de videovigilancia comunitaria, fase 1 (cuatro puntos; valor estimado $56,1 millones), y salón comunal, fase 1: estudios, diseños y licencia (valor estimado $26,4 millones) (oficio JAC-021-2026).", "enviado"],
            ["2026-11-30", "En un segundo correo, la Junta pidió el número de radicado, el acta y los resultados de la jornada del 27 de noviembre y el calendario de las fases siguientes.", "enviado"],
            ["2026-12-02", "La Unidad de Participación Ciudadana respondió (oficio SO-PSP-5179): recibió las dos propuestas de la Junta, por $82,5 millones en total, y las tramitará para el presupuesto participativo 2027. Aclaró que recibirlas no significa que estén aprobadas ni financiadas: eso se define en la fase decisoria. La jornada deliberativa de la Comuna 10 fue el 27 de noviembre y ofreció copia del acta.", "respuesta"],
            ["2026-12-04", "La Junta confirmó los valores de las dos propuestas ($82,5 millones en total) y pidió el acta de la jornada del 27 de noviembre, el cronograma de las fases siguientes, la confirmación de los radicados, el techo de la Comuna 10 para 2027 y los requisitos para continuar.", "enviado"],
            ["2026-12-17", "La Unidad de Participación Ciudadana respondió (oficios SO-PSP-5320 y SO-PSP-5322, del 16 de diciembre): dejó constancia de las dos propuestas ($82,5 millones en total), envió copia del acta de la jornada del 27 de noviembre y explicó que falta la fase decisoria, en la que los representantes de la comunidad votan qué proyectos se financian; su cronograma todavía no está aprobado. Si los proyectos quedan priorizados, la Asamblea General de la Junta debe ratificarlos en un acta, con lista de asistencia, antes de radicarlos formalmente.", "respuesta"]
        ],
        "pendiente": "Que la Alcaldía fije el cronograma de la fase decisoria. Los dos proyectos todavía no están aprobados ni financiados. Si quedan priorizados, la Asamblea General de la Junta debe ratificarlos.",
        "siguiente": [],
        "logros": [],
        "fotos": [],
        "documentos": [
            ["JAC-003-2026-presupuesto-participativo.pdf", "Petición JAC-003-2026 (2 jul 2026)"],
            ["JAC-014-2026-presupuesto-seguimiento.pdf", "Oficio JAC-014-2026 (22 oct 2026)"],
            ["presupuesto-SO-PSP-5179-respuesta.pdf", "Respuesta de la Alcaldía sobre los dos proyectos, SO-PSP-5179 (2 dic 2026)"],
            ["presupuesto-SO-PSP-5320.pdf", "Respuesta punto por punto de la Alcaldía, SO-PSP-5320 (16 dic 2026)"],
            ["presupuesto-SO-PSP-5322.pdf", "Respuesta de la Alcaldía, SO-PSP-5322 (16 dic 2026)"]
        ]
    },
    {
        "clave": "predios-sede-comunal",
        "nombre": "Predios del barrio y sede comunal",
        "estado": "tramite",
        "fecha": "2026-07-02",
        "numero": "Tutela 2026-00308 · JAC-006-2026 · JAC-015-2026",
        "titulo": "Titularidad de dos predios del barrio y comodato de uno de ellos para una sede comunal",
        "entidad": "Juzgado 2.º Penal del Circuito para Adolescentes de Armenia (segunda instancia) · Juzgado 3.º Penal Municipal para Adolescentes · Bienes y Suministros · Planeación · Secretaría de Gobierno · Participación Ciudadana · Catastro",
        "plazo": 0,
        "enviados": 9,
        "correos": [8, 25],
        "hoy": "La Junta ganó la tutela. El Municipio respondió una parte y se reunió con la Junta el 18 de diciembre, pero impugnó el fallo. Falta la decisión del juez de segunda instancia.",
        "novedades": [
            ["2026-07-02", "Petición radicada.", "enviado"],
            ["2026-10-02", "Bienes y Suministros visitó los predios (oficio DB-PGA-2962): ninguno tiene matrícula inmobiliaria registrada y, con los registros disponibles, no se puede establecer si son del Municipio.", "respuesta"],
            ["2026-10-22", "La Junta pidió definir qué autoridad atiende el uso del sector de la Carrera 18 y cuál es la ruta para un comodato o una sede comunal (oficio JAC-015-2026; radicado por la Alcaldía el 23 de octubre).", "enviado"],
            ["2026-11-17", "Bienes y Suministros informó (oficio DB-PGA-3531, del 11 de noviembre) que visitó los predios el 30 de octubre, que no tienen matrícula inmobiliaria y que no pudo identificar al propietario; pidió a Catastro el certificado catastral y responderá cuando lo reciba.", "respuesta"],
            ["2026-11-17", "Participación Ciudadana trasladó la petición a Bienes y Suministros y a la Secretaría de Gobierno (oficio SO-PSP-4958 y traslado 2026-OF-11047), sin responder de fondo.", "respuesta"],
            ["2026-11-20", "La Junta presentó una acción de tutela contra el Municipio de Armenia por el derecho de petición (Tutela en Línea, recibo 4499947).", "enviado"],
            ["2026-11-20", "El Juzgado 3.º Penal Municipal para Adolescentes con Función de Control de Garantías de Armenia admitió la tutela (radicado 2026-00308), vinculó a Catastro y dio a las dependencias del Municipio un día para responder.", "respuesta"],
            ["2026-11-23", "La Junta pidió al juzgado corregir en su registro el nombre de quien presenta la tutela, porque el auto y la notificación mencionaban por error a otras personas.", "enviado"],
            ["2026-11-24", "El juzgado aclaró que quien presenta la tutela es la Junta de Acción Comunal, por medio de su presidente.", "respuesta"],
            ["2026-12-03", "El juez falló a favor de la Junta (fallo de tutela 266): amparó el derecho de petición y ordenó al Municipio de Armenia responder en 48 horas, de fondo y una por una, las diez solicitudes del oficio JAC-015-2026. La respuesta puede ser positiva o negativa, pero debe estar sustentada.", "respuesta"],
            ["2026-12-07", "La Junta le pidió al juzgado verificar si el Municipio cumplió el fallo.", "enviado"],
            ["2026-12-09", "El Municipio envió su respuesta al oficio JAC-015-2026 (26 folios), después de las 48 horas que dio el juez, y propuso una mesa de trabajo para el 18 de diciembre.", "respuesta"],
            ["2026-12-09", "La Junta le respondió al Municipio que cinco de las diez solicitudes siguen sin respuesta de fondo y confirmó que iría a la mesa de trabajo; también le informó al juzgado que el cumplimiento es parcial.", "enviado", 2],
            ["2026-12-14", "El Municipio impugnó el fallo. El Juzgado 2.º Penal del Circuito para Adolescentes de Armenia recibió el caso para decidirlo en segunda instancia.", "respuesta"],
            ["2026-12-17", "La Junta confirmó por escrito su asistencia a la mesa de trabajo y pidió que se levantara un acta con compromisos.", "enviado"],
            ["2026-12-18", "Mesa de trabajo en la oficina de Bienes Inmuebles de la Alcaldía, con Bienes y Suministros, Planeación y Gobierno. Se levantó un acta; la Junta está reuniendo la copia completa.", "visita"],
            ["2026-12-24", "La Junta envió al Municipio, con copia al juzgado, un escrito de seguimiento a la mesa de trabajo.", "enviado"]
        ],
        "pendiente": "La decisión de segunda instancia, la respuesta de fondo a las cinco solicitudes que faltan y que se cumpla lo acordado en la mesa de trabajo.",
        "siguiente": ["", "fallo", "El Municipio impugnó el fallo. Falta la decisión del Juzgado 2.º Penal del Circuito para Adolescentes, que tiene 20 días hábiles para decidir."],
        "logros": [
            ["2026-12-03", "Fallo de tutela a favor de la Junta (tutela 2026-00308): el juez ordenó al Municipio responder en 48 horas, una por una, las diez solicitudes sobre los predios del barrio y la sede comunal.", "juez"]
        ],
        "fotos": [],
        "documentos": [
            ["JAC-006-2026-predios-comodato.pdf", "Petición JAC-006-2026 (2 jul 2026)"],
            ["JAC-015-2026-predios-seguimiento.pdf", "Oficio JAC-015-2026 (22 oct 2026)"],
            ["tutela-JAC-015-2026-11-20-derecho-de-peticion.pdf", "Acción de tutela por el derecho de petición (20 nov 2026)"],
            ["tutela-2026-00308-fallo-a-favor.pdf", "Fallo de tutela 266 a favor de la Junta, Juzgado 3.º Penal Municipal para Adolescentes (3 dic 2026)"],
            ["tutela-2026-00308-segunda-instancia.pdf", "Auto que recibe la impugnación en segunda instancia (14 dic 2026)"]
        ]
    },
    {
        "clave": "calle-6-norte",
        "nombre": "Reparación de la Calle 6 Norte",
        "estado": "tramite",
        "fecha": "2026-07-07",
        "numero": "Acción popular 2026-00180",
        "titulo": "Calle 6 Norte entre carreras 16 y 17: reparación completa de la vía, el andén y el alcantarillado",
        "entidad": "Juzgado 3.º Administrativo de Armenia · Secretaría de Infraestructura · Secretaría de Tránsito · EPA",
        "plazo": 0,
        "enviados": 4,
        "correos": [4, 23],
        "hoy": "Un juez ya ordenó medidas provisionales. El 4 de marzo de 2027 es la audiencia para acordar la reparación completa. La Alcaldía dice que el tramo está en la lista de vías por rehabilitar, pero sin fecha.",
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
            ["2026-11-30", "Mientras llega la audiencia, la Junta pidió a Tránsito y a Infraestructura evaluar reductores de velocidad, revisar el deterioro de los andenes y tomar medidas preventivas en el tramo entre las carreras 16 y 17 y junto al parque.", "enviado"],
            ["2026-12-21", "La Secretaría de Infraestructura respondió (oficio SIPOI-4524, del 16 de diciembre): visitó el tramo el 14 de diciembre, no encontró daños nuevos en la calzada y señaló que los andenes se están rompiendo porque carros y motos se suben a ellos. Informó que el tramo está en la lista de vías por rehabilitar, todavía sin fecha, cuando haya presupuesto y la EPA reponga las redes. Pidió a Tránsito y a Gobierno controlar el parqueo sobre los andenes.", "respuesta"],
            ["2026-12-21", "La Secretaría de Tránsito respondió (oficio ST-PTM-FV-021946, del 18 de diciembre) que no es viable instalar reductores de velocidad en el tramo, por la pendiente y la visibilidad de la vía.", "respuesta"]
        ],
        "pendiente": "Audiencia de pacto de cumplimiento el 4 de marzo de 2027 para acordar la reparación completa, con fechas.",
        "siguiente": ["2027-03-04", "audiencia", "Audiencia de pacto de cumplimiento en el Juzgado 3.º Administrativo de Armenia, a las 8:30 a. m., por videollamada."],
        "logros": [
            ["2026-07-30", "El juez decretó una medida cautelar sobre el tramo de la Calle 6 Norte mientras decide la acción popular (2026-00180).", "juez"]
        ],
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
        "clave": "asamblea-general",
        "nombre": "Asamblea General de la Junta",
        "estado": "tramite",
        "fecha": "2026-09-18",
        "numero": "",
        "titulo": "Asamblea General: volver a convocarla con el libro de afiliados al día",
        "entidad": "Junta Directiva · Secretaría",
        "plazo": 0,
        "enviados": 0,
        "correos": [0, 0],
        "hoy": "La Asamblea del 18 de septiembre no tuvo quórum. Se convocará de nuevo cuando el libro de afiliados esté al día; todavía no hay fecha.",
        "novedades": [
            ["2026-09-18", "Asamblea General convocada, presencial y virtual: no se alcanzó el quórum. Se adelantó la depuración del libro de afiliados.", "visita"],
            ["2026-11-11", "La Junta invita a quienes ya no puedan participar a pedir su retiro voluntario del libro de afiliados.", "avance"]
        ],
        "pendiente": "Terminar la depuración del libro de afiliados (en espera) y convocar de nuevo la Asamblea (fecha por definir).",
        "siguiente": [],
        "logros": [],
        "fotos": [],
        "documentos": [
            ["asamblea-2026-09-18-convocatoria.pdf", "Convocatoria a la Asamblea del 18 de septiembre de 2026"]
        ]
    },
    {
        "clave": "asocomunal",
        "nombre": "Elección de ASOCOMUNAL Comuna 10",
        "estado": "tramite",
        "fecha": "2026-10-02",
        "numero": "Tutela 2026-00891 · JAC-012-2026 · JAC-013-2026",
        "titulo": "Elección de dignatarios de ASOCOMUNAL Comuna 10: la Junta la impugnó y pide que se decida",
        "entidad": "Juzgado 9.º Civil Municipal de Armenia · Unidad de Participación Ciudadana · Federación Comunal · Gobernación del Quindío",
        "plazo": 0,
        "enviados": 14,
        "correos": [17, 73],
        "hoy": "La Junta ganó la tutela, pero la federación comunal no ha respondido de fondo. La Junta ya se lo informó al juez y espera su decisión.",
        "novedades": [
            ["2026-07-22", "La Junta pidió a la Unidad de Participación Ciudadana intervenir en el proceso electoral de ASOCOMUNAL Comuna 10 antes de la elección, por posibles irregularidades.", "enviado"],
            ["2026-07-25", "La Junta pidió información y copias a ASOCOMUNAL y a su Tribunal de Garantías (JAC-007-2026) y acompañamiento urgente a la Unidad (JAC-008-2026).", "enviado", 2],
            ["2026-07-26", "ASOCOMUNAL Comuna 10 realizó la elección de sus dignatarios 2026–2030.", "avance"],
            ["2026-07-26", "Ese mismo día, la Junta dejó constancia por escrito de las irregularidades que observó en la jornada electoral y reiteró a la Alcaldía la solicitud de intervención, que seguía sin respuesta (JAC-007-2026).", "enviado"],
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
            ["2026-11-30", "La Junta pidió a la federación comunal confirmar si recibió la demanda de impugnación, qué comisión la conoce y en qué estado está.", "enviado"],
            ["2026-12-02", "El juez falló a favor de la Junta (sentencia 294, notificada el 3 de diciembre): tuteló el derecho de petición y ordenó a la Federación Municipal de Acción Comunal del Quindío responder de fondo, en 48 horas, la solicitud de la Junta del 2 de octubre. El fallo no decide sobre la elección impugnada.", "respuesta"],
            ["2026-12-07", "La Junta pidió al Ministerio del Interior y a la Alcaldía información oficial sobre la federación comunal competente, sus estatutos y sus reglas (radicado 2026RE65442 de la Alcaldía).", "enviado"],
            ["2026-12-09", "La Junta le pidió al juzgado verificar el cumplimiento del fallo, porque la federación no había respondido.", "enviado"],
            ["2026-12-11", "El juzgado decidió no abrir todavía el incidente de desacato (auto 2497), porque la federación seguía dentro del plazo, e indicó que la Junta puede pedirlo de nuevo desde el 16 de diciembre si el incumplimiento continúa. Adjuntó dos respuestas de la federación.", "respuesta"],
            ["2026-12-17", "La Junta le informó al juzgado que las dos respuestas de la federación no contestan los puntos de la solicitud del 2 de octubre y que el incumplimiento continúa.", "enviado"]
        ],
        "pendiente": "Que el juzgado decida sobre el cumplimiento del fallo y que la federación competente tramite y decida la impugnación.",
        "siguiente": ["2027-01-12", "revision", "Los juzgados vuelven de la vacancia el 12 de enero. Ese día la Junta revisará si el juzgado o la federación respondieron; si no, insistirá en que se haga cumplir el fallo."],
        "logros": [
            ["2026-12-02", "Fallo de tutela a favor de la Junta (tutela 2026-00891): el juez ordenó a la Federación Municipal de Acción Comunal del Quindío responder de fondo, en 48 horas, la solicitud de la Junta sobre la impugnación de la elección de ASOCOMUNAL.", "juez"]
        ],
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
        "clave": "correo-oficial",
        "nombre": "Correo oficial de la Junta",
        "estado": "tramite",
        "fecha": "2026-10-02",
        "numero": "JAC-011-2026",
        "titulo": "Registrar el correo jaclosprofesionales@gmail.com como canal oficial de la Junta para comunicaciones y notificaciones",
        "entidad": "Unidad de Participación Ciudadana · Secretaría de Desarrollo Social · Personería",
        "plazo": 15,
        "enviados": 2,
        "correos": [2, 12],
        "hoy": "El correo de la Junta ya está registrado como canal oficial. Falta confirmar que todas las dependencias le escriban directamente.",
        "novedades": [
            ["2026-10-02", "Oficio radicado.", "enviado"],
            ["2026-10-27", "Participación Ciudadana confirmó que registró jaclosprofesionales@gmail.com como medio formal de notificaciones y respuestas (oficio SO-PSP-4707).", "respuesta"],
            ["2026-11-30", "La Junta pidió a Participación Ciudadana, con copia a la Personería, que las comunicaciones del Municipio para la Junta le lleguen directamente y que le envíe las que no recibió desde octubre.", "enviado"],
            ["2026-12-02", "La Personería radicó la solicitud (2026PQR3908) y la asignó a su área de Derechos Humanos; la Alcaldía también la radicó (2026RE64008).", "respuesta"],
            ["2026-12-22", "La Personería respondió la solicitud (oficio 2026EE-5969). La Junta está revisando la respuesta.", "respuesta"]
        ],
        "pendiente": "Revisar la respuesta de la Personería y confirmar que las comunicaciones del Municipio lleguen directamente al correo de la Junta.",
        "siguiente": [],
        "logros": [
            ["2026-10-27", "La Alcaldía registró el correo de la Junta como canal oficial para notificaciones y respuestas (oficio SO-PSP-4707)."]
        ],
        "fotos": [],
        "documentos": [
            ["JAC-011-2026-canal-oficial.pdf", "Oficio JAC-011-2026 (2 oct 2026)"]
        ]
    },
    {
        "clave": "alumbrado-carrera-18a",
        "nombre": "Alumbrado de la Carrera 18A",
        "estado": "tramite",
        "fecha": "2026-10-23",
        "numero": "JAC-018-2026 · 2026RE55734",
        "titulo": "Alumbrado público de la Carrera 18A: visita técnica nocturna y revisión, reposición o nuevos puntos de luz",
        "entidad": "Secretaría de Infraestructura · I.S.M. S.A.S. (operador del alumbrado público)",
        "plazo": 0,
        "enviados": 3,
        "correos": [3, 6],
        "hoy": "El operador del alumbrado ya visitó el sector y anunció un poste nuevo con luz LED para enero de 2027. La Junta verificará que lo instale.",
        "novedades": [
            ["2026-10-23", "Petición enviada el 22 de octubre y radicada por la Alcaldía el 23 de octubre.", "enviado"],
            ["2026-11-17", "La Secretaría de Infraestructura respondió (oficio SI-POI-3621, del 9 de noviembre) que trasladó la petición al operador del alumbrado público, I.S.M. S.A.S. (oficio SI-POI-3620).", "respuesta"],
            ["2026-12-07", "La Junta le pidió a Infraestructura la constancia del traslado al operador y una respuesta de fondo (radicado 2026RE65422).", "enviado"],
            ["2026-12-09", "El operador del alumbrado, I.S.M. S.A.S., respondió (oficio ISMA-414-26): visitó el sector de día y de noche el 3 de diciembre, confirmó que hay poca luz en la Calle 5 Norte con Carrera 18A y anunció que en enero de 2027 instalará un poste metálico con luminaria LED. Sobre la vía de acceso al sector de Los Balsos, dijo que el Municipio debe definir primero si es espacio público.", "respuesta"],
            ["2026-12-09", "La Junta le pidió a Infraestructura definir si esa vía de acceso es espacio público, incluir la Carrera 18A en el programa de modernización del alumbrado y hacer seguimiento a la instalación de enero.", "enviado"]
        ],
        "pendiente": "Que el operador instale en enero el poste con luminaria LED y que Infraestructura responda si la vía de acceso es espacio público.",
        "siguiente": ["2027-01-29", "revision", "A finales de enero de 2027 la Junta verificará si el operador instaló el poste con luminaria LED que anunció. La tutela quedó suspendida, porque el operador ya respondió."],
        "logros": [],
        "fotos": [],
        "documentos": [
            ["JAC-018-2026-alumbrado-carrera-18a.pdf", "Petición JAC-018-2026 (22 oct 2026)"],
            ["alumbrado-ISMA-414-26.pdf", "Respuesta del operador del alumbrado, ISMA-414-26 (9 dic 2026)"]
        ]
    },
    {
        "clave": "calle-5-norte",
        "nombre": "Seguridad vial en la Calle 5 Norte",
        "estado": "tramite",
        "fecha": "2026-10-23",
        "numero": "JAC-019-2026 · INT-7781",
        "titulo": "Calle 5 Norte: seguridad vial por los desvíos y el paso de buses junto al parque, y estado del pavimento",
        "entidad": "Secretaría de Tránsito y Transporte · Secretaría de Infraestructura",
        "plazo": 0,
        "enviados": 1,
        "correos": [2, 3],
        "hoy": "Tránsito respondió una parte. Infraestructura pidió más plazo, que venció el 9 de diciembre, y todavía no ha respondido de fondo.",
        "novedades": [
            ["2026-10-23", "Derecho de petición enviado a la Alcaldía.", "enviado"],
            ["2026-11-17", "La Secretaría de Infraestructura informó (oficio SI-POI-3748, del 13 de noviembre) que, por la extensión de las nueve peticiones, usa la prórroga de la Ley 1755 de 2015: la respuesta de fondo vence alrededor del 9 de diciembre.", "respuesta"],
            ["2026-11-30", "La Secretaría de Tránsito respondió en parte (oficio ST-PTM-FV-019974, del 26 de noviembre): el Decreto 202 de 2026 incorporó la Calle 5 Norte como corredor de buses por las restricciones viales alrededor del Coliseo del Café, y Tránsito hará seguimiento a la seguridad vial. Las copias del decreto y del plan de manejo de tránsito se entregan pagando su costo y una estampilla.", "respuesta"],
            ["2026-12-09", "Venció la prórroga que tomó la Secretaría de Infraestructura y no llegó su respuesta de fondo.", "avance"]
        ],
        "pendiente": "Respuesta de fondo de la Secretaría de Infraestructura a las nueve peticiones (la prórroga venció el 9 de diciembre) y respuesta de Tránsito a los demás puntos.",
        "siguiente": [],
        "logros": [],
        "fotos": [],
        "documentos": [
            ["JAC-019-2026-calle-5-norte-seguridad-vial.pdf", "Derecho de petición JAC-019-2026 (23 oct 2026)"]
        ]
    },
    {
        "clave": "parque-carrera-15",
        "nombre": "Ramas y césped sin recoger en el parque de la Carrera 15",
        "estado": "tramite",
        "fecha": "2026-11-30",
        "numero": "2026PQR9237",
        "titulo": "Retiro de ramas y césped cortado en el parque de la Carrera 15, entre las calles 5 y 6 Norte",
        "entidad": "EPA · Alcaldía de Armenia",
        "plazo": 0,
        "enviados": 2,
        "correos": [2, 10],
        "hoy": "La EPA reconoció la demora y se comprometió a recoger los residuos. Falta que lo haga.",
        "novedades": [
            ["2026-11-30", "La Junta envió un derecho de petición con registro fotográfico, y luego un segundo correo que precisa la ubicación, para que se retiren los residuos, se limpie el parque y se informe quién lo hará y en qué fecha.", "enviado", 2],
            ["2026-12-01", "La EPA radicó la petición (radicado 2026RE7939, PQR 2026PQR9237) y la asignó a su Subgerencia de Aseo, con 15 días para responder; la Alcaldía también la radicó (2026RE63969).", "respuesta"],
            ["2026-12-17", "La Alcaldía respondió la petición (oficio 2026EE-20051). La Junta está revisando la respuesta.", "respuesta"],
            ["2026-12-22", "La EPA respondió (oficio GA-2087, del 21 de diciembre): reconoció que la recolección no se hizo a tiempo, visitó el parque el 17 de diciembre y se comprometió a recoger las hojas de palma lo antes posible, porque tiene solicitudes represadas por el sismo. Informó que corta el césped cada 45 días y que volverá al parque hacia el 7 de enero de 2027.", "respuesta"]
        ],
        "pendiente": "Que la EPA recoja las ramas y las hojas del parque, como se comprometió.",
        "siguiente": ["2027-01-07", "revision", "Hacia el 7 de enero de 2027 la EPA tiene programado volver al parque a cortar el césped. La Junta verificará que también recoja los residuos."],
        "logros": [],
        "fotos": [],
        "documentos": [
            ["epa-GA-2087-parque-carrera-15.pdf", "Respuesta de la EPA, GA-2087 (21 dic 2026)"]
        ]
    },
    {
        "clave": "basuras-puntos-criticos",
        "nombre": "Basuras: dos puntos críticos del barrio",
        "estado": "tramite",
        "fecha": "2026-12-07",
        "numero": "2026RE8130 · 2026PQR49884",
        "titulo": "Basuras acumuladas en el parque entre las calles 5 y 6 Norte y en la Calle 2 Norte: avisos, horarios de recolección y visitas pedagógicas",
        "entidad": "EPA · Secretaría de Gobierno · Secretaría de Salud · Alcaldía de Armenia",
        "plazo": 0,
        "enviados": 1,
        "correos": [1, 9],
        "hoy": "La EPA y la Secretaría de Gobierno respondieron con compromisos y fechas: avisos entre diciembre y enero, y jornadas puerta a puerta en febrero y marzo de 2027.",
        "novedades": [
            ["2026-12-07", "La Junta pidió ajustar el lugar donde se dejan las bolsas del barrido en el parque, poner avisos de «prohibido arrojar basura» con los horarios de recolección, y hacer visitas pedagógicas y de seguimiento en los dos puntos.", "enviado"],
            ["2026-12-09", "La EPA (radicado 2026RE8130) y la Alcaldía (PQR 2026PQR49884) radicaron la petición.", "respuesta"],
            ["2026-12-22", "La Secretaría de Gobierno respondió (oficio SG-PGO-SJC-11763, del 18 de diciembre) que pedirá el acompañamiento de la Policía en los dos puntos, para vigilar y controlar que no se saque la basura a deshoras.", "respuesta"],
            ["2026-12-23", "La EPA respondió (oficio GA-2099, del 22 de diciembre): instalará el aviso de «prohibido arrojar basura» entre diciembre y enero, y hará jornadas puerta a puerta en viviendas y locales el 17 y 18 de febrero y el 5 y 6 de marzo de 2027, desde las 9:00 a. m. Recordó que el barrido del barrio es los miércoles y los sábados, y que el camión de la basura pasa los martes, jueves y sábados.", "respuesta"]
        ],
        "pendiente": "Que se instalen los avisos y se hagan las jornadas anunciadas.",
        "siguiente": ["2027-02-17", "revision", "El 17 y 18 de febrero y el 5 y 6 de marzo de 2027, desde las 9:00 a. m., la EPA hará jornadas puerta a puerta en el barrio."],
        "logros": [],
        "fotos": [],
        "documentos": [
            ["epa-GA-2099-basuras-puntos.pdf", "Respuesta de la EPA, GA-2099 (22 dic 2026)"],
            ["gobierno-11763-basuras.pdf", "Respuesta de la Secretaría de Gobierno, SG-PGO-SJC-11763 (18 dic 2026)"]
        ]
    },
    {
        "clave": "parqueo-y-mascotas",
        "nombre": "Parqueo en las calles 5 y 6 Norte y excrementos de mascotas",
        "estado": "tramite",
        "fecha": "2026-12-07",
        "numero": "RI-11064 · 2026RE8131",
        "titulo": "Movilidad y convivencia: control del parqueo en las calles 5 y 6 Norte, señalización y manejo de los excrementos de las mascotas",
        "entidad": "Secretaría de Gobierno · Secretaría de Tránsito · Policía · Secretaría de Salud · EPA",
        "plazo": 0,
        "enviados": 1,
        "correos": [2, 13],
        "hoy": "La EPA pondrá un aviso y hará jornadas pedagógicas. Falta que Tránsito responda sobre el control del parqueo y que se programe la visita conjunta.",
        "novedades": [
            ["2026-12-07", "La Junta pidió controlar el parqueo en las calles 5 y 6 Norte, promover la tenencia responsable de mascotas, hacer una visita conjunta de las entidades, señalizar y hacer seguimiento.", "enviado"],
            ["2026-12-09", "La Alcaldía (radicado 2026RE65428) y la EPA (radicado 2026RE8131) radicaron la petición.", "respuesta"],
            ["2026-12-19", "La Secretaría de Gobierno respondió (oficio SG-PGO-SJC-11773, del 18 de diciembre) que trasladó a la Secretaría de Tránsito lo del parqueo y la señalización; lo demás corresponde a la Policía, a la Secretaría de Salud y a la EPA, que también recibieron la petición.", "respuesta"],
            ["2026-12-23", "La EPA respondió (oficio GA-2105, del 22 de diciembre): instalará un aviso sobre la tenencia responsable de mascotas entre diciembre y enero, asistirá a la visita conjunta cuando se programe y hará jornadas puerta a puerta el 17 y 18 de febrero y el 5 y 6 de marzo de 2027.", "respuesta"]
        ],
        "pendiente": "Respuesta de Tránsito sobre el control del parqueo y la señalización, y la fecha de la visita conjunta de las entidades.",
        "siguiente": [],
        "logros": [],
        "fotos": [],
        "documentos": [
            ["epa-GA-2105-parqueo-mascotas.pdf", "Respuesta de la EPA, GA-2105 (22 dic 2026)"],
            ["gobierno-11773-movilidad.pdf", "Respuesta de la Secretaría de Gobierno, SG-PGO-SJC-11773 (18 dic 2026)"]
        ]
    },
    {
        "clave": "palmas-secas",
        "nombre": "Palmas secas en riesgo de caer",
        "estado": "tramite",
        "fecha": "2026-12-08",
        "numero": "2026PQR49758",
        "titulo": "Tala de tres palmas secas con riesgo de caída: dos en la Avenida Bolívar, entre las calles 4 y 5 Norte, y una en la Calle 5 Norte con Carrera 16",
        "entidad": "Planeación · Gestión del Riesgo (OMGERD) · CRQ",
        "plazo": 0,
        "enviados": 4,
        "correos": [4, 10],
        "hoy": "La Alcaldía ya confirmó que las tres palmas están muertas y que hay que talarlas. Falta que diga cuándo y quién lo hará.",
        "novedades": [
            ["2026-12-08", "La Junta pidió con urgencia inspeccionar dos palmas aparentemente muertas en la Calle 5 Norte y talarlas de forma controlada si hay riesgo (radicado 2026RE65448 de la Alcaldía; la CRQ también la radicó).", "enviado"],
            ["2026-12-16", "Planeación respondió (oficio 2026EE-19858) con dos informes técnicos: hay tres palmas muertas con riesgo de caída, dos en la Avenida Bolívar, entre las calles 4 y 5 Norte, y una en la Calle 5 Norte con Carrera 16, y recomienda talarlas.", "respuesta"],
            ["2026-12-16", "La Junta pidió la fecha de la tala, quién la hará, el acta de Gestión del Riesgo y que se señalice la zona mientras tanto (radicados 2026RE67822 de la Alcaldía y 2026-E-00016796 de la CRQ).", "enviado"],
            ["2026-12-17", "La Junta envió una foto de una de las palmas de la Avenida Bolívar para completar el seguimiento.", "enviado"],
            ["2026-12-21", "La Junta confirmó que las tres palmas siguen sin talar y pidió inspeccionar las demás palmas del sector, tomar medidas preventivas y dar un cronograma (radicados 2026RE68314 de la Alcaldía y 2026-E-00016938 de la CRQ).", "enviado"]
        ],
        "pendiente": "La tala de las tres palmas, con fecha y responsable, y la señalización de la zona mientras tanto.",
        "siguiente": ["2027-01-12", "revision", "Hacia el 12 de enero de 2027 vence el plazo que indicó la CRQ para responder. Ese día la Junta revisará si ya hay fecha para la tala."],
        "logros": [],
        "fotos": [],
        "documentos": []
    },
    {
        "clave": "eleccion-junta",
        "nombre": "Elección de la Junta 2026–2030",
        "estado": "hecho",
        "fecha": "2026-04-26",
        "numero": "SO-PSP-1038",
        "titulo": "Reorganización de la Junta: petición de los vecinos, asamblea y elección de la directiva 2026–2030",
        "entidad": "Vecinos del barrio · Unidad de Participación Ciudadana",
        "plazo": 0,
        "enviados": 1,
        "correos": [0, 0],
        "hoy": "Hecho: los vecinos eligieron la Junta Directiva para el periodo 2026–2030.",
        "novedades": [
            ["2026-02-13", "La Unidad de Participación Ciudadana certificó la renuncia de los dignatarios anteriores y la vacancia de la Junta (oficio SO-PSP-741).", "respuesta"],
            ["2026-02-20", "Vecinos del barrio radicaron un derecho de petición colectivo para reorganizar la Junta (radicado SO-PSP-1038).", "enviado"],
            ["2026-03-16", "Asamblea organizativa, con acompañamiento de la Unidad: se conformó el Tribunal de Garantías.", "visita"],
            ["2026-04-26", "Jornada de elección de los dignatarios para el periodo 2026–2030.", "visita"]
        ],
        "pendiente": "",
        "siguiente": [],
        "logros": [
            ["2026-04-26", "Los vecinos eligieron la Junta Directiva para el periodo 2026–2030."]
        ],
        "fotos": [],
        "documentos": [
            ["reorganizacion-2026-02-20-peticion-colectiva.pdf", "Texto de la petición colectiva (20 feb 2026), sin las firmas de los vecinos"]
        ]
    },
    {
        "clave": "junta-reconocida",
        "nombre": "La Alcaldía reconoció a la Junta",
        "estado": "hecho",
        "fecha": "2026-06-23",
        "numero": "Resolución N° 282",
        "titulo": "Junta Directiva reconocida e inscrita por la Alcaldía",
        "entidad": "Secretaría de Desarrollo Social de Armenia",
        "plazo": 0,
        "enviados": 0,
        "correos": [0, 0],
        "hoy": "Hecho: la Alcaldía reconoció e inscribió a la Junta Directiva (Resolución 282).",
        "novedades": [
            ["2026-06-23", "La Secretaría reconoció e inscribió a los dignatarios elegidos.", "respuesta"],
            ["2026-07-01", "Empezó el periodo 2026–2030.", "avance"]
        ],
        "pendiente": "",
        "siguiente": [],
        "logros": [
            ["2026-06-23", "La Alcaldía reconoció e inscribió a la Junta Directiva elegida (Resolución 282)."]
        ],
        "fotos": [],
        "documentos": []
    },
    {
        "clave": "empalme",
        "nombre": "Empalme con la Junta anterior",
        "estado": "hecho",
        "fecha": "2026-06-30",
        "numero": "JAC-LP-2026-001",
        "titulo": "Empalme con la administración saliente",
        "entidad": "Administración saliente",
        "plazo": 0,
        "enviados": 1,
        "correos": [1, 3],
        "hoy": "Hecho: se recibieron los libros y documentos. El detalle se presentará a la Asamblea.",
        "novedades": [
            ["2026-06-30", "Se pidió por escrito la entrega de libros, bienes, recursos y documentos de la Junta.", "enviado"],
            ["2026-10-07", "El Informe de Gestión reportó el empalme como realizado; la Junta depura los libros recibidos.", "avance"]
        ],
        "pendiente": "Presentar a la Asamblea el detalle de lo recibido.",
        "siguiente": [],
        "logros": [
            ["2026-10-07", "Quedó hecho el empalme con la administración saliente."]
        ],
        "fotos": [],
        "documentos": []
    },
    {
        "clave": "reforma-estatutos",
        "nombre": "Reforma de los estatutos",
        "estado": "hecho",
        "fecha": "2026-09-20",
        "numero": "Versión 4.0",
        "titulo": "Reforma de estatutos consolidada y publicada para que todos opinen",
        "entidad": "Junta Directiva",
        "plazo": 0,
        "enviados": 0,
        "correos": [0, 0],
        "hoy": "Hecho: la versión 4.0 está publicada para que todos opinen. Falta votarla en la Asamblea General.",
        "novedades": [
            ["2026-09-20", "Se consolidó la versión 4.0: 93 artículos en 23 capítulos.", "avance"],
            ["2026-10-07", "Publicada en este portal, con un botón para opinar en cada artículo.", "avance"]
        ],
        "pendiente": "Votarla en la Asamblea General.",
        "siguiente": [],
        "logros": [
            ["2026-10-07", "La reforma de estatutos (versión 4.0) quedó publicada en el portal para que todos los vecinos opinen."]
        ],
        "fotos": [],
        "documentos": []
    },
    {
        "clave": "escombros-sismo",
        "nombre": "Escombros del sismo y basuras acumuladas",
        "estado": "hecho",
        "fecha": "2026-09-21",
        "numero": "JAC-010-2026",
        "titulo": "Retiro de los escombros que dejó el sismo y de las basuras acumuladas en cuatro puntos del barrio",
        "entidad": "Alcaldía (Despacho, Planeación, Gestión del Riesgo y Gobierno) · EPA",
        "plazo": 15,
        "enviados": 1,
        "correos": [1, 5],
        "hoy": "Hecho: los escombros fueron retirados.",
        "novedades": [
            ["2026-09-21", "Oficio radicado, con registro fotográfico.", "enviado"],
            ["2026-10-15", "La Secretaría de Infraestructura respondió sobre el retiro de los escombros (oficio SIPOI 3115).", "respuesta"],
            ["2026-11-11", "Los escombros ya fueron retirados (verificado por la Junta).", "avance"]
        ],
        "pendiente": "",
        "siguiente": [],
        "logros": [
            ["2026-11-11", "Se retiraron los escombros que dejó el sismo (verificado por la Junta)."]
        ],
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
        "clave": "informe-gestion",
        "nombre": "Informe de gestión de la Junta",
        "estado": "hecho",
        "fecha": "2026-10-07",
        "numero": "",
        "titulo": "Informe General de Gestión publicado en este portal",
        "entidad": "Junta Directiva",
        "plazo": 0,
        "enviados": 0,
        "correos": [0, 0],
        "hoy": "Hecho: el informe está publicado en esta página.",
        "novedades": [
            ["2026-10-07", "Publicado: lo cumplido, lo que sigue en curso y los próximos pasos.", "avance"]
        ],
        "pendiente": "",
        "siguiente": [],
        "logros": [],
        "fotos": [],
        "documentos": []
    }
]
/* FIN-ACTUACIONES */
};
