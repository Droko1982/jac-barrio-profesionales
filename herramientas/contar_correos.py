"""Cuenta los correos de la Junta por proceso, a partir del «00 ÍNDICE DE CORREOS» del Drive.

Uso:
    1. En el Drive de la Junta, abrir «00 ÍNDICE DE CORREOS (buscar aquí)» y descargar la hoja «Índice» como CSV.
    2. python -I herramientas/contar_correos.py indice.csv
    3. Copiar las cifras a la columna «correos» de la hoja de actuaciones (o al campo "correos" de
       js/actuaciones.js) y actualizar el bloque «correo» (total, enviados, recibidos y fecha de corte).

Qué cuenta: los correos enviados y recibidos de cada proceso, con sus acuses de recibo y avisos de trámite.
No cuenta los reenvíos internos ni los avisos automáticos (clases INTERNO y AVISO del índice).
Cada correo se asigna a un proceso por palabras del asunto o por su radicado; lo que no se reconoce hereda el
proceso del correo al que responde o de su mismo hilo. El CSV del índice NO se guarda en el repositorio:
trae direcciones de correo y nombres de personas.
"""
import collections
import csv
import re
import sys
import unicodedata

sys.stdout.reconfigure(encoding="utf-8")
rows = list(csv.DictReader(open(sys.argv[1], encoding="utf-8-sig", newline="")))


def llano(s):
    s = unicodedata.normalize("NFD", (s or "").lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


# Proceso (grupo interno) → clave del proceso en js/actuaciones.js
CLAVE = {
    "movilidad": "parqueo-y-mascotas", "aseo": "basuras-puntos-criticos", "parque15": "parque-carrera-15",
    "basuras": "basuras-comercios", "escombros": "escombros-sismo", "emisiones": "humo-de-buses",
    "palmas": "palmas-secas", "arbol": "arbol-carrera-16", "alumbrado": "alumbrado-carrera-18a",
    "cables": "cables-sueltos", "calle5": "calle-5-norte", "canal": "correo-oficial",
    "presupuesto": "camaras-y-caseta", "asocomunal": "asocomunal", "predios": "predios-sede-comunal",
    "cancha": "predio-cancha", "calle6": "calle-6-norte", "empalme": "empalme", "junta": "(junta: asamblea y estatutos)",
}

# Reglas en orden: gana la primera que coincide con el asunto, los radicados o los adjuntos (sin tildes).
REGLAS = [
 ('movilidad', r'movilidad, sal|2026pqr9472|2026re8131|2026pqr49740|2026pqr49892|2026pqr49885|ri 11064|2026re65428|2026re65598|2026re65605'),
 ('aseo', r'intervencion por dis|2026pqr9471|2026re8130|2026pqr49884|2026pqr49743|2026re65431|2026re65597'),
 ('parque15', r'recoleccion de|2026pqr9237|2026re7939|2026pqr48619|2026re63969'),
 ('basuras', r'disposicion inadecuada de residuos solidos en via|2026pqr22886|2026pqr1537|2026pqr3344|ga-926'),
 ('escombros', r'jac-010|escombros|sipoi 3115'),
 ('emisiones', r'emisiones de|emisiones transporte|supertrans|super transporte|2026pqr6801'),
 ('palmas', r'palmas|2026pqr49758|2026re65448'),
 ('arbol', r'jac-002|jac-016|jac-020|arbol|guadual|00283|2026pqr47102|2026re62029|2026re63673|16645|10728|omgerd'),
 ('alumbrado', r'jac-018|alumbrado|2026pqr42512|2026re55734|isma'),
 ('cables', r'cables|cableado|jac-017|00381|comcel|claro|tigo|une|edeq|2026pqr22891|movistar'),
 ('calle5', r'jac-019|016063|seguridad vial, desvios|int-7781'),
 ('canal', r'jac-011|canal oficial|2026pqr3908|canal institucional'),
 ('presupuesto', r'presupuesto participativo|jac-003|jac-014|jac-021|deliberat|2026pqr4865|2026pqr48636'),
 ('asocomunal', r'asocomunal|federaci|impugnaci|00891|2026-891|jac-00[78]|jac-01[23]|sentencia 294|garantias|dignatarios|anomalias|mininterior|ivc|2026pqr47755|2026pqr49752'),
 ('predios', r'jac-006|jac-015|00308|comodato de|sentencia 266|sentencia de tutela no. 266|mesa de trabajo|titularidad'),
 ('cancha', r'predio comunitario|2026pqr22936|2026re33195|2026pqr26176|catastro|desistimiento|cancha'),
 ('calle6', r'00180|calle 6|calle sexta|sexta norte|reductor|grtar|016646|sipoi 4524|pacto de cumplimiento|medida cautelar'),
 ('empalme', r'empalme|jac-lp'),
 ('junta', r'estatutos|asamblea|resolucion 282|libro de afiliados|convocatoria'),
]
REGLAS = [(k, re.compile(p)) for k, p in REGLAS]
cl = {}
for r in rows:
    t = llano(" ".join([r["Asunto"], r["Radicados / Oficios"], r["Adjuntos"]]))
    for k, p in REGLAS:
        if p.search(t):
            cl[r["N°"]] = k
            break
# Correcciones a mano, por número de fila del índice (asuntos que no dicen de qué tratan).
MANUAL = {'48': 'cancha', '223': 'cables', '297': 'cables', '298': 'cables', '271': 'cables', '274': 'cables', '340': 'cables',
          '278': 'cables', '284': 'cables', '371': 'cables', '509': 'cables', '292': 'alumbrado', '294': 'predios', '295': 'calle5',
          '499': 'parque15', '502': 'aseo', '306': 'predios', '307': 'predios', '308': 'predios', '310': 'asocomunal',
          '335': 'asocomunal', '439': 'asocomunal', '465': 'asocomunal', '497': 'asocomunal', '495': 'asocomunal', '204': '', '397': '', '317': ''}
cl.update({k: v for k, v in MANUAL.items() if v})
# Heredar el proceso del correo al que se responde («petición N° X» en la columna Seguimiento) o del hilo.
for _ in range(4):
    hilo = {}
    for r in rows:
        if r["N°"] in cl:
            hilo.setdefault(r["Hilo ID"], cl[r["N°"]])
    for r in rows:
        if r["N°"] in cl:
            continue
        nums = [x.strip() for g in re.findall(r"N° ?([\d, ]+)", r["Seguimiento"]) for x in g.split(",") if x.strip()]
        for n in nums:
            if n in cl:
                cl[r["N°"]] = cl[n]
                break
        else:
            if r["Hilo ID"] in hilo:
                cl[r["N°"]] = hilo[r["Hilo ID"]]

cuenta = collections.defaultdict(lambda: [0, 0])
sin = []
tot = [0, 0]
for r in rows:
    tot[0 if r["Tipo"] == "Enviado" else 1] += 1
    if r["Clase"].split("¦")[0] in ("INTERNO", "AVISO"):
        continue
    k = cl.get(r["N°"])
    if not k:
        sin.append(r)
        continue
    cuenta[k][0 if r["Tipo"] == "Enviado" else 1] += 1

print(f"Índice: {len(rows)} correos ({tot[0]} enviados, {tot[1]} recibidos). Último: {max(r['Fecha'] for r in rows)}\n")
for k, v in sorted(cuenta.items(), key=lambda kv: CLAVE[kv[0]]):
    print(f"  {CLAVE[k]:32} {v[0]} enviados / {v[1]} recibidos")
print(f"\nSin proceso reconocido: {len(sin)} (revisar si alguno es de un proceso nuevo)")
for r in sin:
    print("  ", r["N°"], r["Fecha"], r["Tipo"][:3], "|", r["Asunto"][:90])
