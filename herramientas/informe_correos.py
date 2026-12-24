"""Informe a la comunidad: correos que envió la Junta y respuestas recibidas (Word), con código de colores.

Uso: python -I herramientas/informe_correos.py . "Informe.docx"
Luego el PDF se saca desde Word (Archivo › Guardar como › PDF).

Qué incluye (pedido de la Presidencia, 4 dic 2026):
- Una LÍNEA DE TIEMPO: cada correo o escrito que la Junta envió desde su correo oficial (desde el 22 de mayo de
  2026, primer correo) y cada respuesta que recibió, cada uno en su fecha, de lo más antiguo a lo más reciente.
- No incluye lo anterior a los correos (reorganización de la Junta, antecedentes) ni lo que no muestra avance
  (memoriales para corregir errores de los juzgados, avisos internos).
- Colores (línea vertical de cada punto): verde = ganado o resuelto · amarillo = pendiente · rojo = esperando
  respuesta. Es el estado de HOY del envío al que pertenece el punto.
- Hasta el 4 dic 2026 las filas están escritas a mano (FILAS). Lo posterior se toma solo de js/actuaciones.js:
  cada paso «enviado» es un envío y los pasos que siguen son sus respuestas. Para actualizar el informe basta
  actualizar la página y cambiar CORTE. «Hoy: …» va una vez por proceso, en su último punto.
- Los dos proyectos (cámaras y caseta) están en trámite: la Alcaldía los recibió (SO-PSP-5179) y aclaró que
  recibirlos no es aprobarlos. No publicarlos como aprobados sin acta u oficio de la fase decisoria.
- Cierre (pedido de la Presidencia): hay mucho más trabajo que hacer; los resultados hablarán por sí solos.
- Protección de datos: solo entidades y cargos; sin nombres de particulares, cédulas, teléfonos ni firmas.

Los textos salen de los mismos hechos que publica la página (js/actuaciones.js).
Al cambiar una actuación, actualizar también FILAS (una fila por envío; sus respuestas van dentro).
"""
import datetime as dt
import sys
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

sys.stdout.reconfigure(encoding="utf-8")
raiz = Path(sys.argv[1])
salida = Path(sys.argv[2])
CORTE = "2026-12-24"
CORTE_A_MANO = "2026-12-04"  # hasta aquí, FILAS se escribió a mano; lo posterior sale de js/actuaciones.js

MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
MESES_L = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre",
           "octubre", "noviembre", "diciembre"]


def f(iso):
    return dt.date.fromisoformat(iso)


def corta(iso):
    d = f(iso)
    return f"{d.day} {MESES[d.month - 1]} {d.year}"


def larga(iso):
    d = f(iso)
    return f"{d.day} de {MESES_L[d.month - 1]} de {d.year}"


# ---------------- Los correos de la Junta y sus respuestas ----------------
# estado: 'verde' (ganado o resuelto) · 'amarillo' (pendiente) · 'rojo' (esperando respuesta)
# respuestas: [fecha, texto] o [fecha, texto, 'juez'] (decisión de un juez a favor)
FILAS = [
    dict(fecha="2026-05-22", n=1, tema="Basuras en la vía pública",
         envio="Derecho de petición para que se controlen las basuras que dejan establecimientos comerciales "
               "en la vía pública.",
         a="Alcaldía (Secretaría de Gobierno e Inspección de Policía), con copia a EPA, CRQ, Secretaría de Salud "
           "y Personería",
         respuestas=[], estado="rojo",
         como="El plazo legal venció el 16 de junio de 2026."),
    dict(fecha="2026-05-22", n=1, tema="Cables sueltos y a baja altura",
         envio="Derecho de petición por los cables aéreos sueltos en la Calle 5 Norte (entre carreras 14 y 15) "
               "y en la Calle 7 con Carrera 12.",
         a="Alcaldía, EDEQ y Personería",
         respuestas=[
             ["2026-06-09", "EDEQ inspeccionó: los cables son de empresas de telecomunicaciones, no de EDEQ."],
             ["2026-06-11", "La Personería le pidió a EDEQ una respuesta de fondo (oficio 2026EE-2526)."],
             ["2026-06-12", "Planeación visitó los dos puntos y trasladó el caso a EDEQ (oficio 2026EE-9290)."],
             ["2026-06-16", "Planeación informó el traslado a la Junta (oficio 2026EE-9360)."],
         ], estado="amarillo",
         como="Respondieron, pero los cables siguen. La Junta escaló el caso a las empresas (oficio JAC-017, "
              "22 oct)."),
    dict(fecha="2026-05-22", n=1, tema="Predio de la cancha (Calle 5 Norte con Carrera 16)",
         envio="Derecho de petición para la limpieza, el mantenimiento y el comodato del predio de la cancha "
               "para la comunidad.",
         a="Alcaldía y Personería",
         respuestas=[
             ["2026-06-09", "Desarrollo Social repartió la petición entre las dependencias (oficio SO-PSP-2491)."],
             ["2026-06-12", "La Personería hizo seguimiento a la petición (oficio 2026EE-2535)."],
             ["2026-06-16", "EPA: la limpieza no procede porque el predio está cerrado; trasladó el caso "
                            "(oficio GA-939)."],
             ["2026-06-17", "La Personería informó a la Junta su seguimiento (oficio 2026EE-2600)."],
             ["2026-06-19", "Planeación: el predio no es del Municipio; es de propiedad privada (oficio 2026EE-9573)."],
             ["2026-06-24", "Infraestructura: el Municipio construyó el cerramiento en 2023 y no encontró un "
                            "convenio formal sobre él (oficio SI-POI-1714)."],
             ["2026-07-02", "Bienes y Suministros: sin matrícula inmobiliaria no puede determinar de quién es el "
                            "lote; queda atento a una mesa de trabajo (oficio DB-PGA-1849)."],
         ], estado="amarillo",
         como="Falta que el Municipio cumpla el fallo 266 (mantenimiento y mesa de trabajo) y abra un acceso "
              "seguro."),
    dict(fecha="2026-06-11", n=1, tema="Árbol en riesgo de caída y guadual (Carrera 16 N.° 4N-39)",
         envio="Solicitud para ejecutar la tala controlada del árbol y el manejo del guadual (oficio JAC-002-2026).",
         a="Alcaldía, con copia a la Procuraduría Provincial",
         respuestas=[
             ["2026-07-08", "Planeación recomendó la tala del árbol y el manejo del guadual (oficio 2026EE-10728)."],
         ], estado="amarillo",
         como="La recomendación existe, pero el árbol sigue en pie."),
    dict(fecha="2026-06-30", n=1, tema="Empalme con la administración saliente",
         envio="Requerimiento para la entrega de libros, bienes, recursos y documentos de la Junta "
               "(oficio JAC-LP-2026-001).",
         a="Administración saliente, con copia a la Unidad de Participación Ciudadana y a Desarrollo Social",
         respuestas=[
             ["2026-10-07", "Quedó hecho el empalme; la Junta depura los libros recibidos."],
         ], estado="verde",
         como="Falta presentar a la Asamblea el detalle de lo recibido."),
    dict(fecha="2026-07-02", n=1, tema="Presupuesto participativo: cámaras y caseta",
         envio="Derecho de petición para conocer el presupuesto participativo y postular dos proyectos: cámaras "
               "de seguridad y caseta comunal (oficio JAC-003-2026).",
         a="Alcaldía, Desarrollo Social y Unidad de Participación Ciudadana",
         respuestas=[
             ["2026-07-16", "La Unidad respondió (oficio SO-PSP-2979): las iniciativas deben llevarse a las "
                            "asambleas deliberativas del presupuesto participativo."],
         ], estado="amarillo",
         como="La Junta siguió esa ruta: el 30 nov presentó los dos proyectos, que están en trámite."),
    dict(fecha="2026-07-02", n=1, tema="Predios del barrio y sede comunal",
         envio="Derecho de petición sobre la titularidad de dos predios del barrio y el comodato de uno de ellos "
               "para una sede comunal (oficio JAC-006-2026).",
         a="Alcaldía, Desarrollo Social y Unidad de Participación Ciudadana",
         respuestas=[
             ["2026-10-02", "Bienes y Suministros visitó los predios (oficio DB-PGA-2962): no tienen matrícula "
                            "inmobiliaria y no se puede establecer si son del Municipio."],
         ], estado="amarillo",
         como="Sin respuesta de fondo: la Junta insistió (JAC-015) y ganó una tutela (3 dic)."),
    dict(fecha="2026-07-07", n=1, tema="Calle 6 Norte entre carreras 16 y 17",
         envio="Acción popular para la reparación completa de la vía, el andén y el alcantarillado.",
         a="Juzgado 3.º Administrativo de Armenia",
         respuestas=[
             ["2026-07-30", "El juez decretó una medida cautelar sobre el tramo mientras decide el caso "
                            "(acción popular 2026-00180).", "juez"],
         ], estado="amarillo",
         como="En curso. Audiencia de pacto de cumplimiento: 4 mar 2027, 8:30 a. m."),
    dict(fecha="2026-07-22", n=1, tema="Elección de ASOCOMUNAL Comuna 10",
         envio="Solicitud a la Alcaldía para intervenir en el proceso electoral de ASOCOMUNAL, antes de la "
               "elección, por posibles irregularidades.",
         a="Unidad de Participación Ciudadana y Desarrollo Social, con copia a la Personería",
         respuestas=[
             ["2026-08-26", "La Unidad respondió que aún no encontraba elementos suficientes para declarar viciado "
                            "el proceso y que seguía verificando ocho puntos (oficio SO-PSP-3919)."],
         ], estado="amarillo",
         como="La Junta impugnó la elección (10 ago)."),
    dict(fecha="2026-07-25", n=2, tema="Elección de ASOCOMUNAL Comuna 10",
         envio="Derecho de petición de información y copias a ASOCOMUNAL y a su Tribunal de Garantías (oficio "
               "JAC-007-2026) y solicitud de acompañamiento urgente de la Alcaldía en la jornada electoral "
               "(oficio JAC-008-2026).",
         a="ASOCOMUNAL Comuna 10, Unidad de Participación Ciudadana y Desarrollo Social",
         respuestas=[], estado="amarillo",
         como="Siguió con la impugnación (10 ago) y la tutela, que ganó (2 dic)."),
    dict(fecha="2026-07-26", n=1, tema="Elección de ASOCOMUNAL Comuna 10",
         envio="El día de la elección, constancia por escrito de las irregularidades observadas en la jornada y "
               "reiteración de la solicitud de intervención, que seguía sin respuesta (oficio JAC-007-2026).",
         a="Secretaría de Desarrollo Social y Alcaldía",
         respuestas=[], estado="amarillo",
         como="Siguió con la impugnación (10 ago) y la tutela, que ganó (2 dic)."),
    dict(fecha="2026-08-10", n=1, tema="Elección de ASOCOMUNAL Comuna 10",
         envio="Demanda de impugnación de la elección de dignatarios de ASOCOMUNAL del 26 de julio.",
         a="Alcaldía, Desarrollo Social, Unidad de Participación Ciudadana y Gobernación del Quindío",
         respuestas=[
             ["2026-09-07", "La Unidad envió la demanda a la Federación Comunal y anunció que no inscribirá a los "
                            "dignatarios mientras haya vicios sin subsanar (oficio SO-PSP-4029)."],
         ], estado="amarillo",
         como="Falta que la federación competente decida la impugnación."),
    dict(fecha="2026-09-21", n=1, tema="Escombros del sismo y basuras",
         envio="Derecho de petición, con fotos, para retirar los escombros que dejó el sismo y las basuras de "
               "cuatro puntos del barrio (oficio JAC-010-2026).",
         a="Alcaldía, Gestión del Riesgo, EPA y Unidad de Participación Ciudadana",
         respuestas=[
             ["2026-10-15", "La Secretaría de Infraestructura respondió sobre el retiro de los escombros "
                            "(oficio SIPOI 3115)."],
             ["2026-11-11", "Los escombros fueron retirados (verificado por la Junta)."],
         ], estado="verde",
         como="Los escombros ya no están."),
    dict(fecha="2026-10-02", n=1, tema="Correo oficial de la Junta",
         envio="Solicitud para registrar jaclosprofesionales@gmail.com como canal oficial de la Junta "
               "(oficio JAC-011-2026).",
         a="Unidad de Participación Ciudadana y Alcaldía",
         respuestas=[
             ["2026-10-27", "La Alcaldía registró el correo como medio oficial para notificaciones y respuestas "
                            "(oficio SO-PSP-4707)."],
         ], estado="verde",
         como="El correo de la Junta es el canal oficial."),
    dict(fecha="2026-10-02", n=2, tema="Elección de ASOCOMUNAL Comuna 10",
         envio="Dos derechos de petición: el estado de la demanda de impugnación (oficio JAC-012-2026) y el "
               "resultado de la verificación de la Unidad (oficio JAC-013-2026).",
         a="Unidad de Participación Ciudadana (para la federación comunal), con copia a la Personería",
         respuestas=[
             ["2026-10-27", "La Unidad trasladó la demanda a la federación comunal, sin decidir de fondo "
                            "(oficio SO-PSP-4673)."],
         ], estado="amarillo",
         como="Sin respuesta de fondo: la Junta ganó una tutela (2 dic)."),
    dict(fecha="2026-10-22", n=1, tema="Presupuesto participativo: cámaras y caseta",
         envio="Seguimiento: estado del presupuesto participativo de la Comuna 10 y ruta para las cámaras y la "
               "sede comunal (oficio JAC-014-2026).",
         a="Alcaldía, Unidad de Participación Ciudadana, Desarrollo Social y Secretaría TIC",
         respuestas=[
             ["2026-11-12", "La Unidad respondió punto por punto (oficio SO-PSP-4889): las iniciativas del barrio "
                            "deben inscribirse en las jornadas deliberativas."],
             ["2026-11-20", "Desarrollo Social convocó la jornada deliberativa de la Comuna 10 para el 27 de "
                            "noviembre."],
         ], estado="verde",
         como="La Junta presentó los dos proyectos (30 nov)."),
    dict(fecha="2026-10-22", n=1, tema="Predios del barrio y sede comunal",
         envio="Seguimiento: qué autoridad atiende el uso del sector de la Carrera 18 y cuál es la ruta para un "
               "comodato o una sede comunal (oficio JAC-015-2026).",
         a="Alcaldía y Bienes y Suministros, con copia a la Unidad de Participación Ciudadana y a Desarrollo Social",
         respuestas=[
             ["2026-11-17", "Bienes y Suministros: los predios no tienen matrícula ni propietario identificado; "
                            "pidió el certificado a Catastro (oficio DB-PGA-3531)."],
             ["2026-11-17", "Participación Ciudadana trasladó la petición, sin responder de fondo "
                            "(oficio SO-PSP-4958)."],
         ], estado="amarillo",
         como="Por orden del juez (fallo 266), el Municipio debe responder las diez solicitudes."),
    dict(fecha="2026-10-22", n=1, tema="Árbol en riesgo de caída y guadual",
         envio="Reiteración prioritaria de la tala y el manejo del guadual (oficio JAC-016-2026).",
         a="Alcaldía y Gestión del Riesgo, con copia a la Procuraduría Provincial",
         respuestas=[
             ["2026-10-28", "Gestión del Riesgo respondió que desde marzo envió a Planeación las actas de "
                            "intervención (oficio SG-PGO-GR-9849)."],
             ["2026-10-30", "La Procuraduría Provincial le pidió a Planeación informar el estado y la fecha de la "
                            "intervención."],
             ["2026-11-06", "Planeación: el guadual se intervendría del 23 al 27 de noviembre; la tala aún sin fecha "
                            "(oficio 2026EE-16645)."],
         ], estado="amarillo",
         como="La tala sigue sin fecha."),
    dict(fecha="2026-10-22", n=1, tema="Cables sueltos y a baja altura",
         envio="Derecho de petición a las empresas de telecomunicaciones para inspeccionar y corregir el cableado "
               "(oficio JAC-017-2026).",
         a="Claro, Tigo-UNE y Movistar, con copia a la Alcaldía y a EDEQ",
         respuestas=[
             ["2026-11-02", "Claro confirmó el radicado."],
             ["2026-11-06", "Tigo-UNE anunció una visita técnica, todavía sin fecha."],
             ["2026-11-13", "La Alcaldía trasladó la petición a Bienes y Suministros y a la Secretaría TIC."],
             ["2026-11-17", "Claro informó que reportó el caso a su área encargada."],
             ["2026-12-02", "Bienes y Suministros: no es de su competencia; trasladó la petición a los operadores "
                            "(oficio DB-PGA-3707)."],
         ], estado="amarillo",
         como="Falta la visita y que retiren o suban los cables. Revisión: 7 dic."),
    dict(fecha="2026-10-22", n=1, tema="Alumbrado público de la Carrera 18A",
         envio="Derecho de petición para una visita técnica nocturna y la revisión, reposición o nuevos puntos de "
               "luz (oficio JAC-018-2026).",
         a="Secretaría de Infraestructura y Alcaldía",
         respuestas=[
             ["2026-11-17", "Infraestructura trasladó la petición al operador del alumbrado, I.S.M. S.A.S. "
                            "(oficio SI-POI-3621)."],
         ], estado="amarillo",
         como="Falta la respuesta del operador. La tutela ya está firmada por si no responde."),
    dict(fecha="2026-10-23", n=1, tema="Calle 5 Norte: seguridad vial",
         envio="Derecho de petición por los desvíos, el paso de buses junto al parque y el estado del pavimento "
               "(oficio JAC-019-2026).",
         a="Secretaría de Infraestructura",
         respuestas=[
             ["2026-11-17", "Infraestructura tomó la prórroga legal: responderá de fondo hacia el 9 de diciembre "
                            "(oficio SI-POI-3748)."],
             ["2026-11-30", "Tránsito respondió en parte: la Calle 5 Norte es corredor de buses por el Decreto 202 "
                            "de 2026 y hará seguimiento a la seguridad vial (oficio ST-PTM-FV-019974)."],
         ], estado="amarillo",
         como="Falta la respuesta de fondo de Infraestructura (vence el 9 dic)."),
    dict(fecha="2026-10-23", n=1, tema="Calle 6 Norte entre carreras 16 y 17",
         envio="Memorial complementario al juzgado sobre el estado del tramo (acción popular 2026-00180).",
         a="Juzgado 3.º Administrativo de Armenia",
         respuestas=[
             ["2026-11-05", "EPA respondió al juzgado sobre el cumplimiento de la medida cautelar."],
             ["2026-11-05", "El juzgado fijó la audiencia de pacto de cumplimiento para el 4 de marzo de 2027, "
                            "8:30 a. m., por videollamada."],
         ], estado="amarillo",
         como="Audiencia el 4 mar 2027 para acordar la reparación completa."),
    dict(fecha="2026-11-04", n=1, tema="Elección de ASOCOMUNAL Comuna 10",
         envio="Seguimiento urgente: constancia del traslado de la demanda y estado de la impugnación "
               "(radicado 2026RE57947).",
         a="Unidad de Participación Ciudadana y Alcaldía",
         respuestas=[
             ["2026-11-26", "La Unidad respondió que envió la demanda a la federación el 27 de octubre, pero que no "
                            "tiene acuse de recibo (oficio SO-PSP-5103)."],
         ], estado="amarillo",
         como="Falta que la federación responda."),
    dict(fecha="2026-11-20", n=1, tema="Predios del barrio y sede comunal",
         envio="Acción de tutela contra el Municipio de Armenia por el derecho de petición (oficio JAC-015-2026).",
         a="Jueces de Armenia (Tutela en Línea)",
         respuestas=[
             ["2026-11-20", "El Juzgado 3.º Penal Municipal para Adolescentes admitió la tutela "
                            "(radicado 2026-00308)."],
             ["2026-12-03", "FALLO A FAVOR DE LA JUNTA (fallo 266): el juez ordenó al Municipio responder en 48 "
                            "horas, una por una, las diez solicitudes sobre los predios y la sede comunal.", "juez"],
         ], estado="verde",
         como="El juez le dio la razón a la Junta. Revisión del cumplimiento: 7 dic."),
    dict(fecha="2026-11-20", n=1, tema="Elección de ASOCOMUNAL Comuna 10",
         envio="Acción de tutela por los derechos de petición y al debido proceso.",
         a="Jueces de Armenia (Tutela en Línea): contra el Municipio, la Gobernación y la federación comunal",
         respuestas=[
             ["2026-11-23", "El Juzgado 9.º Civil Municipal admitió la tutela (radicado 2026-00891)."],
             ["2026-11-25", "La Gobernación trasladó el asunto a la Alcaldía por competencia."],
             ["2026-12-02", "FALLO A FAVOR DE LA JUNTA (sentencia 294): el juez ordenó a la Federación Municipal de "
                            "Acción Comunal responder de fondo en 48 horas. No decide sobre la elección.", "juez"],
         ], estado="verde",
         como="El juez le dio la razón a la Junta. Revisión del cumplimiento: 7 dic."),
    dict(fecha="2026-11-23", n=1, tema="Árbol en riesgo, guadual y acceso a la cancha",
         envio="Oficio urgente: que el manejo del guadual abra un paso seguro hacia la cancha, que se informe la "
               "fecha de la tala y que se señalice la zona de riesgo (oficio JAC-020-2026, radicado 2026RE62029).",
         a="Planeación, Gestión del Riesgo y Alcaldía, con copia a la Procuraduría Provincial y a Bienes",
         respuestas=[], estado="rojo",
         como="El plazo vence hacia el 15 de diciembre."),
    dict(fecha="2026-11-26", n=1, tema="Cables sueltos y a baja altura",
         envio="Solicitud a Tigo-UNE para fijar la fecha de la visita técnica que anunció.",
         a="Tigo-UNE",
         respuestas=[], estado="rojo",
         como=""),
    dict(fecha="2026-11-27", n=2, tema="Árbol en riesgo, guadual y acceso a la cancha",
         envio="Dos requerimientos: fijar la fecha de la tala con medidas de prevención, y confirmar el manejo del "
               "guadual y el acceso a la cancha (radicado 2026RE63673).",
         a="Planeación, Gestión del Riesgo y Bienes, con copia a la Procuraduría Provincial",
         respuestas=[], estado="rojo",
         como="Además, la Junta presentó una acción popular (28 nov)."),
    dict(fecha="2026-11-28", n=1, tema="Árbol en riesgo, guadual y acceso a la cancha",
         envio="Acción popular con medida cautelar para que se talen el árbol, se maneje el guadual y se abra un "
               "acceso seguro a la cancha.",
         a="Jueces administrativos de Armenia (Oficina Judicial)",
         respuestas=[
             ["2026-11-30", "La acción se repartió al Juzgado 1.º Administrativo Oral de Armenia."],
             ["2026-12-01", "El juzgado (radicado 2026-00283) vinculó a la CRQ y envió el expediente al Tribunal "
                            "Administrativo del Quindío, que es el competente. No es un rechazo."],
         ], estado="amarillo",
         como="Falta que el Tribunal la admita y decida la medida cautelar."),
    dict(fecha="2026-11-28", n=1, tema="Acceso a la cancha",
         envio="Solicitud para identificar las puertas del cerramiento y la entrega de sus llaves, y definir una "
               "forma legal y segura de entrar a la cancha (radicado 2026RE63734).",
         a="Secretaría de Infraestructura, con copia a Planeación y a Bienes",
         respuestas=[], estado="rojo",
         como=""),
    dict(fecha="2026-11-30", n=2, tema="Parque de la Carrera 15",
         envio="Derecho de petición, con fotos, para retirar las ramas y el césped cortado y limpiar el parque "
               "(y un segundo correo que precisa la ubicación).",
         a="EPA y Alcaldía",
         respuestas=[
             ["2026-12-01", "La EPA radicó la petición (2026PQR9237) y la asignó a su Subgerencia de Aseo."],
         ], estado="rojo",
         como="El plazo vence el 22 de diciembre."),
    dict(fecha="2026-11-30", n=1, tema="Calle 6 Norte: reductores de velocidad",
         envio="Derecho de petición preventivo: reductores de velocidad, revisión de los andenes y medidas en el "
               "tramo entre las carreras 16 y 17 y junto al parque.",
         a="Secretarías de Tránsito y de Infraestructura",
         respuestas=[], estado="rojo",
         como=""),
    dict(fecha="2026-11-30", n=1, tema="Correo oficial de la Junta",
         envio="Solicitud para que las comunicaciones del Municipio para la Junta le lleguen directamente y le "
               "envíen las que no recibió desde octubre.",
         a="Unidad de Participación Ciudadana, Desarrollo Social y Alcaldía, con copia a la Personería",
         respuestas=[
             ["2026-12-02", "La Personería (2026PQR3908) y la Alcaldía (2026RE64008) radicaron la solicitud."],
         ], estado="rojo",
         como="Solo la radicaron; falta la respuesta de fondo."),
    dict(fecha="2026-11-30", n=1, tema="Elección de ASOCOMUNAL Comuna 10",
         envio="Derecho de petición a la federación comunal: si recibió la demanda de impugnación, qué comisión la "
               "conoce y en qué estado está.",
         a="Federación comunal",
         respuestas=[], estado="rojo",
         como=""),
    dict(fecha="2026-11-30", n=2, tema="Presupuesto participativo: cámaras y caseta",
         envio="Presentación de dos proyectos para el presupuesto participativo 2027: cámaras de videovigilancia "
               "comunitaria (valor estimado $56,1 millones) y salón comunal, fase 1 (valor estimado $26,4 millones) "
               "(oficio JAC-021-2026), y un segundo correo que pide el radicado y el acta de la jornada.",
         a="Desarrollo Social, Unidad de Participación Ciudadana y Alcaldía",
         respuestas=[
             ["2026-12-02", "La Unidad respondió (oficio SO-PSP-5179): recibió las dos propuestas, por $82,5 millones "
                            "en total, y las tramitará para el presupuesto participativo 2027. Aclaró que recibirlas "
                            "no es aprobarlas: eso se decide en la fase decisoria."],
         ], estado="amarillo",
         como="En trámite: falta la fase decisoria."),
    dict(fecha="2026-12-04", n=1, tema="Presupuesto participativo: cámaras y caseta",
         envio="La Junta confirmó los valores de los dos proyectos ($82,5 millones en total) y pidió el acta de la "
               "jornada del 27 de noviembre, el cronograma de las fases siguientes, la confirmación de los "
               "radicados y el techo de la Comuna 10 para 2027.",
         a="Unidad de Participación Ciudadana, con copia a Desarrollo Social",
         respuestas=[], estado="rojo",
         como="Enviado el 4 dic."),
]

# ---------------- Lo posterior al corte a mano sale de la página (js/actuaciones.js) ----------------
# Cada fila queda unida a su PROCESO (el mismo de la página): toma su nombre sencillo, su color de hoy y su
# «cómo va hoy». Después del corte a mano, cada paso «enviado» de un proceso es un envío nuevo, y los pasos
# siguientes (respuestas, reuniones, novedades) quedan dentro de ese envío.
import json

PROCESO_DE = {
    "Acceso a la cancha": "predio-cancha",
    "Alumbrado público de la Carrera 18A": "alumbrado-carrera-18a",
    "Basuras en la vía pública": "basuras-comercios",
    "Cables sueltos y a baja altura": "cables-sueltos",
    "Calle 5 Norte: seguridad vial": "calle-5-norte",
    "Calle 6 Norte entre carreras 16 y 17": "calle-6-norte",
    "Calle 6 Norte: reductores de velocidad": "calle-6-norte",
    "Correo oficial de la Junta": "correo-oficial",
    "Elección de ASOCOMUNAL Comuna 10": "asocomunal",
    "Empalme con la administración saliente": "empalme",
    "Escombros del sismo y basuras": "escombros-sismo",
    "Parque de la Carrera 15": "parque-carrera-15",
    "Predio de la cancha (Calle 5 Norte con Carrera 16)": "predio-cancha",
    "Predios del barrio y sede comunal": "predios-sede-comunal",
    "Presupuesto participativo: cámaras y caseta": "camaras-y-caseta",
    "Árbol en riesgo de caída y guadual (Carrera 16 N.° 4N-39)": "arbol-carrera-16",
    "Árbol en riesgo de caída y guadual": "arbol-carrera-16",
    "Árbol en riesgo, guadual y acceso a la cancha": "arbol-carrera-16",
}
COLOR_DE = {"hecho": "verde", "tramite": "amarillo", "espera": "rojo"}
NO_VAN = ("corrección que pidió",)  # memoriales para corregir datos: no muestran avance

_js = (raiz / "js" / "actuaciones.js").read_text(encoding="utf-8")
_a, _b = _js.find("/* INICIO-ACTUACIONES */"), _js.find("/* FIN-ACTUACIONES */")
PROCESOS = {p["clave"]: p for p in json.loads(_js[_a + len("/* INICIO-ACTUACIONES */"):_b])}

for x in FILAS:
    x["clave"] = PROCESO_DE[x["tema"]]
# Respuestas de junio a la petición de basuras, que faltaban en la lista a mano
_bas = next(x for x in FILAS if x["clave"] == "basuras-comercios")
_bas["respuestas"] = [[n[0], n[1]] for n in PROCESOS["basuras-comercios"]["novedades"]
                      if len(n) > 2 and n[2] == "respuesta" and n[0] <= CORTE_A_MANO]

for clave, p in PROCESOS.items():
    actual = next((x for x in reversed(FILAS) if x["clave"] == clave), None)
    for n in sorted((n for n in p["novedades"] if n[0] > CORTE_A_MANO), key=lambda n: n[0]):
        tipo = n[2] if len(n) > 2 else "avance"
        if any(s in n[1] for s in NO_VAN):
            continue
        if tipo == "enviado":
            actual = dict(fecha=n[0], n=n[3] if len(n) > 3 else 1, tema=p["nombre"], envio=n[1], a=p["entidad"],
                          respuestas=[], estado="amarillo", como="", clave=clave)
            FILAS.append(actual)
        elif actual is not None:
            actual["respuestas"].append([n[0], n[1]] + ({"visita": ["visita"], "avance": ["novedad"]}.get(tipo, [])))
FILAS.sort(key=lambda x: x["fecha"])
for x in FILAS:
    p = PROCESOS[x["clave"]]
    x["tema"], x["estado"] = p["nombre"], COLOR_DE[p["estado"]]

CIERRE = ("Los dos proyectos de la Junta, las cámaras de videovigilancia y la caseta comunal, están en trámite "
          "en el presupuesto participativo 2027: falta la votación de la fase decisoria, que aún no tiene fecha. "
          "Faltan respuestas de fondo de varias entidades, que se cumplan los dos fallos de tutela y que los jueces "
          "decidan las tutelas de los cables y del árbol y las dos acciones populares. La Junta seguirá pidiendo, "
          "insistiendo y haciendo seguimiento a cada solicitud, con los documentos a la vista de todos en la página "
          "de la Junta.")

# ---------------- Colores ----------------
COLOR = {  # franja, fondo suave, letra
    "verde": ("2E7D32", "E3F1E4", RGBColor(0x1B, 0x5E, 0x20)),
    "amarillo": ("F9A825", "FFF3D6", RGBColor(0x7A, 0x55, 0x00)),
    "rojo": ("C62828", "FDE4E1", RGBColor(0xB7, 0x1C, 0x1C)),
}
NOMBRE = {"verde": "Ganado o resuelto", "amarillo": "Pendiente", "rojo": "Esperando respuesta"}
EXPLICA = {
    "verde": "La Junta consiguió lo que pidió, o un juez le dio la razón.",
    "amarillo": "Ya respondieron o hay avances, pero todavía falta algo.",
    "rojo": "La entidad aún no ha respondido de fondo.",
}
AZUL = RGBColor(0x23, 0x36, 0x57)
GRIS = RGBColor(0x55, 0x5B, 0x66)
BLANCO = RGBColor(0xFF, 0xFF, 0xFF)

# Comprobaciones: orden de fechas y estados válidos
assert all(a["fecha"] <= b["fecha"] for a, b in zip(FILAS, FILAS[1:])), "FILAS debe ir en orden de fecha"
assert all(x["estado"] in COLOR for x in FILAS)
for x in FILAS:
    assert all(r[0] >= x["fecha"] for r in x["respuestas"]), x["tema"]

n_escritos = sum(x["n"] for x in FILAS)
n_respuestas = sum(len(x["respuestas"]) for x in FILAS)
cuenta = {k: sum(1 for x in FILAS if x["estado"] == k) for k in COLOR}
jueces = [r for x in FILAS for r in x["respuestas"] if len(r) > 2 and r[2] == "juez"]

# ---------------- Documento ----------------
doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21.59), Cm(27.94)  # carta
sec.left_margin = sec.right_margin = Cm(1.8)
sec.top_margin, sec.bottom_margin = Cm(1.6), Cm(1.6)
ANCHO = 21.59 - 3.6

st = doc.styles["Normal"]
st.font.name = "Arial"
st.font.size = Pt(12)
st.element.rPr.rFonts.set(qn("w:eastAsia"), "Arial")
st.paragraph_format.space_after = Pt(4)
st.paragraph_format.line_spacing = 1.1
for nombre, tam, antes, despues in (("Heading 1", 17, 14, 6),):
    h = doc.styles[nombre]
    h.font.name = "Arial"
    h.font.size = Pt(tam)
    h.font.bold = True
    h.font.color.rgb = AZUL
    rf = h.element.rPr.rFonts
    for a in ("w:ascii", "w:hAnsi", "w:eastAsia", "w:cs"):
        rf.set(qn(a), "Arial")
    for a in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):
        if rf.get(qn(a)) is not None:
            del rf.attrib[qn(a)]
    h.paragraph_format.space_before = Pt(antes)
    h.paragraph_format.space_after = Pt(despues)
    h.paragraph_format.keep_with_next = True


def sombrear(celda, color):
    tcPr = celda._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), color)
    tcPr.append(shd)


def margenes_celda(t, arriba=70, lado=100):
    mar = OxmlElement("w:tblCellMar")
    for lado_n, v in (("top", arriba), ("bottom", arriba), ("left", lado), ("right", lado)):
        e = OxmlElement(f"w:{lado_n}")
        e.set(qn("w:w"), str(v))
        e.set(qn("w:type"), "dxa")
        mar.append(e)
    t._tbl.tblPr.append(mar)


def bordes(t, color="C9CED6", val="single"):
    b = OxmlElement("w:tblBorders")
    for lado in ("top", "left", "bottom", "right", "insideH", "insideV"):
        e = OxmlElement(f"w:{lado}")
        e.set(qn("w:val"), val)
        e.set(qn("w:sz"), "4")
        e.set(qn("w:space"), "0")
        e.set(qn("w:color"), color)
        b.append(e)
    t._tbl.tblPr.append(b)


def fila_sin_corte(fila, encabezado=False):
    trPr = fila._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:cantSplit"))
    if encabezado:
        trPr.append(OxmlElement("w:tblHeader"))


def tabla(cols_cm, encabezados=None, color_enc="233657", borde="C9CED6", val="single"):
    t = doc.add_table(rows=0, cols=len(cols_cm))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    bordes(t, borde, val)
    margenes_celda(t)
    lay = OxmlElement("w:tblLayout")
    lay.set(qn("w:type"), "fixed")
    t._tbl.tblPr.append(lay)
    for gc, w in zip(t._tbl.tblGrid.findall(qn("w:gridCol")), cols_cm):
        gc.set(qn("w:w"), str(int(w * 567)))
    if encabezados:
        fila = t.add_row()
        fila_sin_corte(fila, encabezado=True)
        for c, txt, w in zip(fila.cells, encabezados, cols_cm):
            c.width = Cm(w)
            sombrear(c, color_enc)
            p = c.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            r = p.add_run(txt)
            r.bold = True
            r.font.size = Pt(11)
            r.font.color.rgb = BLANCO
    return t


def borde_celda(celda, color="D5DAE1", lados=("bottom",), val="dotted", sz=6):
    tcPr = celda._tc.get_or_add_tcPr()
    b = OxmlElement("w:tcBorders")
    for lado in lados:
        e = OxmlElement(f"w:{lado}")
        e.set(qn("w:val"), val)
        e.set(qn("w:sz"), str(sz))
        e.set(qn("w:space"), "0")
        e.set(qn("w:color"), color)
        b.append(e)
    tcPr.append(b)


def nueva_fila(t, cols_cm, sin_corte=True):
    fila = t.add_row()
    if sin_corte:
        fila_sin_corte(fila)
    for c, w in zip(fila.cells, cols_cm):
        c.width = Cm(w)
        c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
        c.paragraphs[0].paragraph_format.space_after = Pt(0)
    return fila


def escribir(celda, txt, bold=False, size=11, color=None, italic=False, nuevo=False, after=0):
    p = celda.add_paragraph() if nuevo else celda.paragraphs[0]
    p.paragraph_format.space_after = Pt(after)
    r = p.add_run(txt)
    r.bold = bold
    r.italic = italic
    r.font.size = Pt(size)
    if color is not None:
        r.font.color.rgb = color
    return p


def parrafo(txt="", bold=False, size=12, color=None, after=4, italic=False, align=None):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(after)
    if align is not None:
        p.alignment = align
    if txt:
        r = p.add_run(txt)
        r.bold = bold
        r.italic = italic
        r.font.size = Pt(size)
        if color is not None:
            r.font.color.rgb = color
    return p


def linea_divisoria():
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(6)
    pPr = p._p.get_or_add_pPr()
    bdr = OxmlElement("w:pBdr")
    b = OxmlElement("w:bottom")
    b.set(qn("w:val"), "single")
    b.set(qn("w:sz"), "8")
    b.set(qn("w:space"), "1")
    b.set(qn("w:color"), "E3C259")
    bdr.append(b)
    pPr.append(bdr)


def campo(run, instr):
    for tipo, txt in (("begin", None), (None, instr), ("separate", None), (None, "1"), ("end", None)):
        if tipo:
            e = OxmlElement("w:fldChar")
            e.set(qn("w:fldCharType"), tipo)
            run._r.append(e)
        elif txt == instr:
            e = OxmlElement("w:instrText")
            e.set(qn("xml:space"), "preserve")
            e.text = f" {instr} "
            run._r.append(e)
        else:
            e = OxmlElement("w:t")
            e.text = txt
            run._r.append(e)


def unir(fila):
    """Une todas las celdas de la fila en una sola (para títulos de mes y avisos)."""
    a = fila.cells[0]
    return a.merge(fila.cells[-1])


# Pie de página
pie = sec.footer.paragraphs[0]
pie.alignment = WD_ALIGN_PARAGRAPH.CENTER
for txt, fld in ((f"JAC Barrio Los Profesionales · Correos de la Junta y respuestas · Corte: {corta(CORTE)} · Página ",
                  None), (None, "PAGE"), (" de ", None), (None, "NUMPAGES")):
    r = pie.add_run()
    r.font.size = Pt(9)
    r.font.color.rgb = GRIS
    if fld:
        campo(r, fld)
    else:
        r.text = txt

# ---------------- Encabezado ----------------
enc = doc.add_table(rows=1, cols=2)
enc.autofit = False
for gc, w in zip(enc._tbl.tblGrid.findall(qn("w:gridCol")), (3.0, ANCHO - 3.0)):
    gc.set(qn("w:w"), str(int(w * 567)))
c0, c1 = enc.rows[0].cells
c0.width, c1.width = Cm(3.0), Cm(ANCHO - 3.0)
c0.paragraphs[0].add_run().add_picture(str(raiz / "img" / "icon-512.png"), width=Cm(2.6))
c1.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
escribir(c1, "Informe de gestión a la comunidad", bold=True, size=22, color=AZUL)
escribir(c1, "Junta de Acción Comunal Barrio Los Profesionales", bold=True, size=13, nuevo=True)
escribir(c1, "Comuna 10 · Armenia, Quindío · Junta Directiva 2026–2030", size=11, color=GRIS, nuevo=True)
linea_divisoria()

parrafo(f"Lo que la Junta pidió por correo y lo que le respondieron. Corte: {larga(CORTE)}.", bold=True, after=6)
parrafo(f"Esta es la línea de tiempo de la gestión de la Junta: cada correo o escrito que envió desde su correo "
        f"oficial (jaclosprofesionales@gmail.com), desde el primero, el {larga(FILAS[0]['fecha'])}, y cada "
        f"respuesta que recibió de las entidades o de los jueces, en la fecha en que ocurrió. Los documentos se "
        f"pueden consultar en la página de la Junta: jaclosprofesionales.com.", after=8)

# ---------------- Código de colores ----------------
doc.add_heading("Código de colores", level=1)
cols = [1.2, 4.3, ANCHO - 5.5]
t = tabla(cols)
for k in ("verde", "amarillo", "rojo"):
    fila = nueva_fila(t, cols)
    sombrear(fila.cells[0], COLOR[k][0])
    sombrear(fila.cells[1], COLOR[k][1])
    escribir(fila.cells[1], f"{k.capitalize()}: {NOMBRE[k]}", bold=True, size=12, color=COLOR[k][2])
    escribir(fila.cells[2], EXPLICA[k], size=12)
    fila.cells[1].vertical_alignment = fila.cells[2].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER

# ---------------- En resumen ----------------
doc.add_heading("En resumen", level=1)
cifras = [
    (n_escritos, "correos y escritos enviados por la Junta", "F3F5F9", AZUL),
    (n_respuestas, "respuestas y decisiones recibidas", "F3F5F9", AZUL),
    (cuenta["verde"], "ganados o resueltos", COLOR["verde"][1], COLOR["verde"][2]),
    (cuenta["amarillo"], "pendientes", COLOR["amarillo"][1], COLOR["amarillo"][2]),
    (cuenta["rojo"], "esperando respuesta", COLOR["rojo"][1], COLOR["rojo"][2]),
]
cols = [ANCHO / 5] * 5
t = tabla(cols)
fila = nueva_fila(t, cols)
for c, (num, txt, fondo, color) in zip(fila.cells, cifras):
    sombrear(c, fondo)
    escribir(c, str(num), bold=True, size=24, color=color).alignment = WD_ALIGN_PARAGRAPH.CENTER
    escribir(c, txt, size=10, color=GRIS, nuevo=True).alignment = WD_ALIGN_PARAGRAPH.CENTER
parrafo(f"Los colores cuentan los {len(FILAS)} envíos de la línea de tiempo (algunos llevan dos escritos el "
        f"mismo día). {len(jueces)} decisiones de jueces fueron a favor de la Junta.", size=10, color=GRIS,
        after=4)

# ---------------- Línea de tiempo ----------------
# Un punto por cada envío y por cada respuesta, en su fecha. La línea vertical de color es el estado de HOY
# del envío al que pertenece el punto; el último punto de cada envío dice «Hoy: …».
EVENTOS = []
for k, x in enumerate(FILAS):
    EVENTOS.append(dict(fecha=x["fecha"], orden=(k, 0), tipo="envio", fila=x, texto=x["envio"]))
    for i, r in enumerate(x["respuestas"], 1):
        tipo = r[2] if len(r) > 2 and r[2] in ("juez", "visita", "novedad") else "respuesta"
        EVENTOS.append(dict(fecha=r[0], orden=(k, i), tipo=tipo, fila=x, texto=r[1]))
EVENTOS.sort(key=lambda e: (e["fecha"], e["orden"]))
ULTIMO = {}  # último punto de cada PROCESO: ahí se dice cómo va hoy
for i, e in enumerate(EVENTOS):
    ULTIMO[e["fila"]["clave"]] = i
assert len(EVENTOS) == len(FILAS) + n_respuestas
assert all(a["fecha"] <= b["fecha"] for a, b in zip(EVENTOS, EVENTOS[1:]))

doc.add_heading("Línea de tiempo", level=1)
parrafo("De lo más antiguo a lo más reciente. Cada punto es un correo de la Junta o una respuesta que recibió, "
        "con el nombre de su proceso. La línea de color de la izquierda dice cómo va hoy ese proceso, y en su "
        "último punto se explica en qué quedó.", size=11, color=GRIS, after=6)

ETIQUETA = {
    "envio": ("LA JUNTA ENVIÓ", AZUL),
    "respuesta": ("RESPONDIERON", GRIS),
    "juez": ("DECISIÓN DEL JUEZ, A FAVOR DE LA JUNTA", COLOR["verde"][2]),
    "visita": ("REUNIÓN", GRIS),
    "novedad": ("NOVEDAD", GRIS),
}
cols = [2.2, 0.5, ANCHO - 2.7]
t = tabla(cols, borde="FFFFFF", val="nil")
mes_actual = None
for i, e in enumerate(EVENTOS):
    x = e["fila"]
    d = f(e["fecha"])
    if e["fecha"][:7] != mes_actual:
        mes_actual = e["fecha"][:7]
        fm = nueva_fila(t, cols)
        celda = unir(fm)
        sombrear(celda, "E8ECF3")
        escribir(celda, f"{MESES_L[d.month - 1].capitalize()} de {d.year}", bold=True, size=12, color=AZUL)
        celda.paragraphs[0].paragraph_format.keep_with_next = True

    fila = nueva_fila(t, cols)
    c_fecha, c_linea, c_txt = fila.cells
    franja, suave, letra = COLOR[x["estado"]]
    sombrear(c_linea, franja)
    borde_celda(c_fecha)
    borde_celda(c_txt)

    p = escribir(c_fecha, f"{d.day} {MESES[d.month - 1]}", bold=True, size=12, color=AZUL)
    p.alignment = WD_ALIGN_PARAGRAPH.RIGHT

    etiqueta, color_et = ETIQUETA[e["tipo"]]
    p = escribir(c_txt, etiqueta, bold=True, size=9, color=color_et, after=1)
    r = p.add_run("  ·  " + x["tema"])
    r.bold = True
    r.font.size = Pt(10.5)
    if e["tipo"] == "envio":
        texto = e["texto"] + (f" ({x['n']} escritos.)" if x["n"] > 1 else "")
        escribir(c_txt, texto, size=11, nuevo=True, after=1)
        escribir(c_txt, "A: " + x["a"], size=9.5, color=GRIS, italic=True, nuevo=True, after=1)
    elif e["tipo"] == "juez":
        escribir(c_txt, e["texto"], bold=True, size=11, color=COLOR["verde"][2], nuevo=True, after=1)
    else:
        escribir(c_txt, e["texto"], size=11, nuevo=True, after=1)

    if ULTIMO[x["clave"]] == i:  # el último punto de este proceso: cómo va hoy
        p = escribir(c_txt, f"Hoy: {NOMBRE[x['estado']]}.", bold=True, size=10, color=letra, nuevo=True, after=2)
        como = PROCESOS[x["clave"]].get("hoy") or x["como"]
        if como:
            r = p.add_run(" " + como)
            r.font.size = Pt(10)
    if i == len(EVENTOS) - 1:  # el último punto va en la misma página que el cierre
        for celda in fila.cells:
            for par in celda.paragraphs:
                par.paragraph_format.keep_with_next = True

# ---------------- Cierre ----------------
parrafo(after=0).paragraph_format.keep_with_next = True
cols = [ANCHO]
t = tabla(cols, borde="233657")
fila = nueva_fila(t, cols)
c = fila.cells[0]
sombrear(c, "233657")
ORO = RGBColor(0xE3, 0xC2, 0x59)
escribir(c, f"HASTA AQUÍ, {larga(CORTE).upper()}", bold=True, size=10, color=ORO, after=2)
escribir(c, "Hay mucho más trabajo que hacer", bold=True, size=19, color=BLANCO, nuevo=True, after=4)
escribir(c, CIERRE, size=12, color=BLANCO, nuevo=True, after=6)
escribir(c, "Los resultados hablarán por sí solos.", bold=True, size=16, color=ORO, nuevo=True, after=2)

p_firma = parrafo("Mauricio Rodríguez Herrera", bold=True, after=0)
p_firma.paragraph_format.space_before = Pt(10)
parrafo("Presidente y representante legal · Junta de Acción Comunal Barrio Los Profesionales", size=11, after=0)

doc.core_properties.title = "Informe de gestión a la comunidad — Correos de la Junta y respuestas"
doc.core_properties.author = "JAC Barrio Los Profesionales"
doc.save(salida)
print(f"OK: {salida} · {len(FILAS)} filas · {n_escritos} escritos · {n_respuestas} respuestas · "
      f"verde {cuenta['verde']} · amarillo {cuenta['amarillo']} · rojo {cuenta['rojo']} · jueces {len(jueces)}")
