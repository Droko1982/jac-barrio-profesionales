"""Informe de gestión a la comunidad (Word) a partir de js/actuaciones.js.

Uso: python -I herramientas/reporte_comunidad.py . "Informe.docx"
Luego se abre en Word y se guarda también como PDF (Archivo › Guardar como › PDF).
Usa los mismos datos que publica el portal (solo información con soporte y sin datos personales).
"""
import datetime as dt
import importlib.util
import sys
from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

sys.stdout.reconfigure(encoding="utf-8")
raiz = Path(sys.argv[1])
salida = Path(sys.argv[2])

spec = importlib.util.spec_from_file_location("aa", raiz / "herramientas" / "actualizar_actuaciones.py")
aa = importlib.util.module_from_spec(spec)
spec.loader.exec_module(aa)
items = aa.leer_js()


def en_papel(txt):
    """En la página web «este portal» se entiende; impreso, se nombra la página de la Junta."""
    if not isinstance(txt, str):
        return txt
    for a, b in (("en este portal", "en la página de la Junta"), ("En este portal", "En la página de la Junta"),
                 ("en el portal", "en la página de la Junta")):
        txt = txt.replace(a, b)
    return txt


def recorrer(x):
    if isinstance(x, list):
        return [recorrer(v) for v in x]
    if isinstance(x, dict):
        return {k: recorrer(v) for k, v in x.items()}
    return en_papel(x)


items = recorrer(items)
texto_js = (raiz / "js" / "actuaciones.js").read_text(encoding="utf-8")
import re
corte = re.search(r"actualizado:\s*'(\d{4}-\d{2}-\d{2})'", texto_js).group(1)

# ---------------- Fechas y plazos (igual que js/tablero.js) ----------------
MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
MESES_L = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre",
           "octubre", "noviembre", "diciembre"]
FESTIVOS = set("""2026-01-01 2026-01-12 2026-03-23 2026-04-02 2026-04-03 2026-05-01 2026-05-18 2026-06-08
2026-06-15 2026-06-29 2026-07-20 2026-08-07 2026-08-17 2026-10-12 2026-11-02 2026-11-16 2026-12-08 2026-12-25
2027-01-01 2027-01-11 2027-03-22 2027-03-25 2027-03-26 2027-05-01 2027-05-10 2027-05-31 2027-06-07 2027-07-05
2027-07-20 2027-08-07 2027-08-16 2027-10-18 2027-11-01 2027-11-15 2027-12-08 2027-12-25""".split())
HOY = dt.date.fromisoformat(corte)


def f(iso):
    return dt.date.fromisoformat(iso)


def corta(iso):
    d = f(iso)
    return f"{d.day} {MESES[d.month - 1]} {d.year}"


def larga(iso):
    d = f(iso)
    return f"{d.day} de {MESES_L[d.month - 1]} de {d.year}"


def sumar_habiles(iso, n):
    d, c = f(iso), 0
    while c < n:
        d += dt.timedelta(days=1)
        if d.weekday() < 5 and d.isoformat() not in FESTIVOS:
            c += 1
    return d


def plazo_de(it):
    if it["estado"] != "espera" or not it.get("plazo"):
        return None
    vence = sumar_habiles(it["fecha"], it["plazo"])
    return vence, HOY > vence


QUE_SIG = {"tutela": "la acción de tutela", "accion-popular": "la acción popular", "audiencia": "la audiencia",
           "revision": "la revisión", "fallo": "el fallo"}
TIPO_SIG = {"tutela": "Tutela", "accion-popular": "Acción popular", "audiencia": "Audiencia",
            "revision": "Revisión", "fallo": "Fallo"}


def siguiente_paso(it):
    s = it.get("siguiente") or []
    if len(s) == 3 and s[2]:
        if s[0] and s[0] < corte:
            return {"fecha": s[0], "tipo": s[1],
                    "texto": f"Fecha cumplida para {QUE_SIG.get(s[1], 'este paso')} (prevista para el {corta(s[0])}); "
                             "falta confirmar el resultado."}
        return {"fecha": s[0], "tipo": s[1], "texto": s[2]}
    p = plazo_de(it)
    if it["estado"] == "espera" and p and p[1]:
        return {"fecha": "", "tipo": "tutela",
                "texto": "Si no llega respuesta, la Junta presentará una acción de tutela ante un juez para proteger "
                         "el derecho de petición (artículo 23 de la Constitución)."}
    return None


ESTADO = {"hecho": "Ya se hizo", "tramite": "En trámite", "espera": "Esperando respuesta"}
COLOR_ESTADO = {"hecho": "E3F1E4", "tramite": "FFF3D6", "espera": "FDE4E1"}
TEXTO_ESTADO = {"hecho": RGBColor(0x1B, 0x5E, 0x20), "tramite": RGBColor(0x8D, 0x5B, 0x00),
                "espera": RGBColor(0xB7, 0x1C, 0x1C)}
TIPO_NOV = {"enviado": "La Junta envió", "respuesta": "Respuesta", "visita": "Visita o reunión",
            "avance": "Avance", "antecedente": "Antecedente"}
AZUL = RGBColor(0x23, 0x36, 0x57)
GRIS = RGBColor(0x55, 0x5B, 0x66)
VERDE = RGBColor(0x1B, 0x5E, 0x20)


def n_de(nov):
    return nov[3] if len(nov) > 3 and nov[3] else 1


def es_juez(lg):
    return len(lg) > 2 and lg[2] == "juez"


# ---------------- Cifras ----------------
orden = sorted(items, key=lambda it: (it["fecha"], it["titulo"]))
cuenta = {k: sum(1 for it in items if it["estado"] == k) for k in ESTADO}
por_tipo = {k: sum(n_de(n) for it in items for n in it["novedades"] if n[2] == k) for k in TIPO_NOV}
enviados = sum(it["enviados"] for it in items)
logros = sorted(((lg, i) for i, it in enumerate(orden, 1) for lg in (it.get("logros") or [])),
                key=lambda x: x[0][0], reverse=True)
jueces = sum(1 for lg, _ in logros if es_juez(lg))

# ---------------- Documento ----------------
doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21.59), Cm(27.94)  # carta
sec.left_margin = sec.right_margin = Cm(2)
sec.top_margin, sec.bottom_margin = Cm(1.8), Cm(1.8)
ANCHO = 21.59 - 4  # cm útiles

st = doc.styles["Normal"]
st.font.name = "Arial"
st.font.size = Pt(12)
st.element.rPr.rFonts.set(qn("w:eastAsia"), "Arial")
st.paragraph_format.space_after = Pt(4)
st.paragraph_format.line_spacing = 1.1
for nombre, tam, antes, despues in (("Heading 1", 18, 16, 6), ("Heading 2", 14, 12, 4)):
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


def margenes_celda(tabla, arriba=60, lado=90):
    tblPr = tabla._tbl.tblPr
    mar = OxmlElement("w:tblCellMar")
    for lado_n, v in (("top", arriba), ("bottom", arriba), ("left", lado), ("right", lado)):
        e = OxmlElement(f"w:{lado_n}")
        e.set(qn("w:w"), str(v))
        e.set(qn("w:type"), "dxa")
        mar.append(e)
    tblPr.append(mar)


def bordes(tabla, color="C9CED6"):
    tblPr = tabla._tbl.tblPr
    b = OxmlElement("w:tblBorders")
    for lado in ("top", "left", "bottom", "right", "insideH", "insideV"):
        e = OxmlElement(f"w:{lado}")
        e.set(qn("w:val"), "single")
        e.set(qn("w:sz"), "4")
        e.set(qn("w:space"), "0")
        e.set(qn("w:color"), color)
        b.append(e)
    tblPr.append(b)


def fila_sin_corte(fila, encabezado=False):
    trPr = fila._tr.get_or_add_trPr()
    e = OxmlElement("w:cantSplit")
    trPr.append(e)
    if encabezado:
        e2 = OxmlElement("w:tblHeader")
        trPr.append(e2)


def tabla(cols_cm, encabezados=None, color_enc="233657"):
    t = doc.add_table(rows=0, cols=len(cols_cm))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    bordes(t)
    margenes_celda(t)
    # anchos fijos
    tblPr = t._tbl.tblPr
    lay = OxmlElement("w:tblLayout")
    lay.set(qn("w:type"), "fixed")
    tblPr.append(lay)
    grid = t._tbl.tblGrid
    for gc, w in zip(grid.findall(qn("w:gridCol")), cols_cm):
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
            r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    return t


def nueva_fila(t, cols_cm):
    fila = t.add_row()
    fila_sin_corte(fila)
    for c, w in zip(fila.cells, cols_cm):
        c.width = Cm(w)
        c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
        c.paragraphs[0].paragraph_format.space_after = Pt(0)
    return fila


def escribir(celda, txt, bold=False, size=11, color=None, italic=False, nuevo=False):
    p = celda.add_paragraph() if nuevo else celda.paragraphs[0]
    p.paragraph_format.space_after = Pt(0)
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
    if align:
        p.alignment = align
    if txt:
        r = p.add_run(txt)
        r.bold = bold
        r.italic = italic
        r.font.size = Pt(size)
        if color is not None:
            r.font.color.rgb = color
    return p


def etiqueta_valor(etq, valor, size=12, color_valor=None, bold_valor=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(2)
    r = p.add_run(etq + " ")
    r.bold = True
    r.font.size = Pt(size)
    r.font.color.rgb = AZUL
    r2 = p.add_run(valor)
    r2.font.size = Pt(size)
    r2.bold = bold_valor
    if color_valor is not None:
        r2.font.color.rgb = color_valor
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


# Pie de página
pie = sec.footer.paragraphs[0]
pie.alignment = WD_ALIGN_PARAGRAPH.CENTER
for txt, fld in ((f"JAC Barrio Los Profesionales · Informe de gestión a la comunidad · Corte: {corta(corte)} · Página ", None),
                 (None, "PAGE"), (" de ", None), (None, "NUMPAGES")):
    r = pie.add_run()
    r.font.size = Pt(9)
    r.font.color.rgb = GRIS
    if fld:
        campo(r, fld)
    else:
        r.text = txt

# ---------------- Portada / encabezado ----------------
enc = doc.add_table(rows=1, cols=2)
enc.autofit = False
grid = enc._tbl.tblGrid
for gc, w in zip(grid.findall(qn("w:gridCol")), (3.0, ANCHO - 3.0)):
    gc.set(qn("w:w"), str(int(w * 567)))
c0, c1 = enc.rows[0].cells
c0.width, c1.width = Cm(3.0), Cm(ANCHO - 3.0)
c0.paragraphs[0].add_run().add_picture(str(raiz / "img" / "icon-512.png"), width=Cm(2.6))
c1.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
escribir(c1, "Informe de gestión a la comunidad", bold=True, size=22, color=AZUL)
escribir(c1, "Junta de Acción Comunal Barrio Los Profesionales", bold=True, size=13, nuevo=True)
escribir(c1, "Comuna 10 · Armenia, Quindío · Junta Directiva 2026–2030", size=11, color=GRIS, nuevo=True)
linea_divisoria()

p = parrafo(after=8)
r = p.add_run(f"Todas las actuaciones de la Junta, con fecha, estado actual y resultado. Corte: {larga(corte)}.")
r.font.size = Pt(12)
r.bold = True

parrafo("Este informe recoge, en palabras sencillas, lo que la Junta Directiva ha pedido, hecho y conseguido para el "
        "barrio. Cada dato tiene soporte: un oficio, un radicado o una respuesta escrita. Los documentos se pueden "
        "consultar en la página de la Junta: jaclosprofesionales.com.", after=6)
parrafo("Cómo leerlo: primero va el resumen, luego los resultados logrados y la lista de todas las actuaciones. "
        "Después viene el detalle de cada una, fecha por fecha, y al final las próximas fechas.", size=11,
        color=GRIS, after=6)

# ---------------- 1. En resumen ----------------
doc.add_heading("1. En resumen", level=1)
cifras = [
    (len(items), "actuaciones en total"),
    (cuenta["hecho"], "ya se hicieron"),
    (cuenta["tramite"], "en trámite"),
    (cuenta["espera"], "esperando respuesta"),
    (enviados, "oficios, peticiones y escritos enviados por la Junta"),
    (por_tipo["respuesta"], "respuestas y actuaciones de las entidades"),
    (len(logros), "resultados logrados"),
    (jueces, "decisiones de jueces a favor"),
]
anchos_c = [ANCHO / 4] * 4
tc = tabla(anchos_c)
for fila_i in range(2):
    fila = nueva_fila(tc, anchos_c)
    for c, (num, txt) in zip(fila.cells, cifras[fila_i * 4:(fila_i + 1) * 4]):
        sombrear(c, "F3F5F9")
        p = escribir(c, str(num), bold=True, size=24, color=AZUL)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p2 = escribir(c, txt, size=10, color=GRIS, nuevo=True)
        p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
parrafo(after=2)
parrafo(f"Además, la Junta registró {por_tipo['visita']} visitas técnicas, reuniones o asambleas, y "
        f"{por_tipo['avance']} avances publicados.", size=11, color=GRIS)

# ---------------- 2. Resultados logrados ----------------
doc.add_heading("2. Resultados logrados", level=1)
parrafo("Lo que ya se consiguió, con soporte. Primero lo más reciente.", size=11, color=GRIS)
cols = [2.6, ANCHO - 2.6 - 1.6, 1.6]
t = tabla(cols, ["Fecha", "Resultado", "Ver n.º"])
for lg, num in logros:
    fila = nueva_fila(t, cols)
    escribir(fila.cells[0], corta(lg[0]), bold=True)
    if es_juez(lg):
        sombrear(fila.cells[1], "E3F1E4")
        escribir(fila.cells[1], "Decisión de un juez a favor", bold=True, size=10, color=VERDE)
        escribir(fila.cells[1], lg[1], nuevo=True)
    else:
        escribir(fila.cells[1], lg[1])
    escribir(fila.cells[2], str(num), size=11, color=GRIS).alignment = WD_ALIGN_PARAGRAPH.CENTER


# ---------------- 3. Lista de todas las actuaciones ----------------
def resultado_corto(it):
    lgs = it.get("logros") or []
    if lgs:
        return [(("Juez a favor: " if es_juez(lg) else "Logrado: ") + lg[1], True) for lg in lgs]
    if it["estado"] == "hecho":
        u = it["novedades"][-1]
        return [(u[1], True)]
    pend = it.get("pendiente") or ""
    return [("Aún sin resultado final." + (f" Falta: {pend}" if pend else ""), False)]


doc.add_heading("3. Lista de todas las actuaciones", level=1)
parrafo("En orden de fecha. El número de la izquierda es el mismo del detalle (sección 4).", size=11, color=GRIS)
cols = [1.0, 2.5, 6.3, 2.5, ANCHO - 1.0 - 2.5 - 6.3 - 2.5]
t = tabla(cols, ["N.º", "Desde", "Actuación", "Estado", "Resultado o situación"])
for i, it in enumerate(orden, 1):
    fila = nueva_fila(t, cols)
    escribir(fila.cells[0], str(i), bold=True).alignment = WD_ALIGN_PARAGRAPH.CENTER
    escribir(fila.cells[1], corta(it["fecha"]), size=10)
    escribir(fila.cells[2], it["titulo"], bold=True, size=10)
    if it.get("numero"):
        escribir(fila.cells[2], it["numero"], size=9, color=GRIS, nuevo=True)
    sombrear(fila.cells[3], COLOR_ESTADO[it["estado"]])
    escribir(fila.cells[3], ESTADO[it["estado"]], bold=True, size=10, color=TEXTO_ESTADO[it["estado"]])
    for j, (txt, logrado) in enumerate(resultado_corto(it)):
        escribir(fila.cells[4], txt, size=10, color=VERDE if logrado and (it.get("logros")) else None,
                 nuevo=j > 0)

# ---------------- 4. Detalle ----------------
salto = doc.add_paragraph().add_run()
salto.add_break(WD_BREAK.PAGE)
doc.add_heading("4. Detalle de cada actuación, fecha por fecha", level=1)
parrafo("«La Junta envió» son los oficios, peticiones y escritos de la Junta. «Respuesta» es lo que respondió o hizo "
        "la entidad o el juzgado.", size=11, color=GRIS)

for i, it in enumerate(orden, 1):
    doc.add_heading(f"{i}. {it['titulo']}", level=2)
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.keep_with_next = True
    r = p.add_run("Estado actual: ")
    r.bold = True
    r.font.color.rgb = AZUL
    r = p.add_run(ESTADO[it["estado"]])
    r.bold = True
    r.font.color.rgb = TEXTO_ESTADO[it["estado"]]
    r = p.add_run(f"   ·   Desde: {corta(it['fecha'])}")
    if it.get("numero"):
        etiqueta_valor("Radicados:", it["numero"], size=11).paragraph_format.keep_with_next = True
    etiqueta_valor("Ante:", it["entidad"], size=11).paragraph_format.keep_with_next = True
    pl = plazo_de(it)
    if pl:
        txt = (f"venció el {corta(pl[0].isoformat())} (15 días hábiles)" if pl[1]
               else f"hasta el {corta(pl[0].isoformat())}")
        etiqueta_valor("Plazo legal para responder:", txt, size=11,
                       color_valor=TEXTO_ESTADO["espera"] if pl[1] else None).paragraph_format.keep_with_next = True

    cols = [2.5, 3.1, ANCHO - 2.5 - 3.1]
    t = tabla(cols, ["Fecha", "Qué fue", "Qué pasó"], color_enc="4A5D80")
    for nov in sorted(it["novedades"], key=lambda n: n[0]):
        fila = nueva_fila(t, cols)
        escribir(fila.cells[0], corta(nov[0]), size=10, bold=True)
        etq = TIPO_NOV.get(nov[2], nov[2])
        if nov[2] == "enviado" and n_de(nov) > 1:
            etq += f" ({n_de(nov)})"
        escribir(fila.cells[1], etq, size=10, color=AZUL if nov[2] == "enviado" else GRIS, bold=nov[2] == "enviado")
        escribir(fila.cells[2], nov[1], size=10)

    parrafo(after=2)
    for lg in it.get("logros") or []:
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(2)
        r = p.add_run(("Resultado — decisión de un juez a favor" if es_juez(lg) else "Resultado logrado")
                      + f" ({corta(lg[0])}): ")
        r.bold = True
        r.font.color.rgb = VERDE
        r.font.size = Pt(11)
        r2 = p.add_run(lg[1])
        r2.font.size = Pt(11)
    if it.get("pendiente"):
        etiqueta_valor("Lo que falta:", it["pendiente"], size=11)
    sg = siguiente_paso(it)
    if sg:
        cuando = corta(sg["fecha"]) if sg["fecha"] else "fecha por fijar"
        etiqueta_valor(f"Próximo paso ({TIPO_SIG.get(sg['tipo'], sg['tipo'])}, {cuando}):", sg["texto"], size=11)
    docs = it.get("documentos") or []
    if docs:
        etiqueta_valor("Soportes publicados en jaclosprofesionales.com:", "; ".join(d[1] for d in docs) + ".",
                       size=10, color_valor=GRIS)

# ---------------- 5. Próximas fechas ----------------
doc.add_heading("5. Próximas fechas", level=1)
proximos = []
for i, it in enumerate(orden, 1):
    sg = siguiente_paso(it)
    if sg:
        proximos.append((sg["fecha"] or "9999", i, it, sg))
proximos.sort(key=lambda x: (x[0], x[1]))
cols = [2.6, 2.8, ANCHO - 2.6 - 2.8 - 1.6, 1.6]
t = tabla(cols, ["Fecha", "Qué", "Detalle", "Ver n.º"])
for fecha, i, it, sg in proximos:
    fila = nueva_fila(t, cols)
    escribir(fila.cells[0], corta(sg["fecha"]) if sg["fecha"] else "Por fijar", bold=True, size=10)
    escribir(fila.cells[1], TIPO_SIG.get(sg["tipo"], sg["tipo"]), size=10, bold=True, color=AZUL)
    escribir(fila.cells[2], it["titulo"], size=10, bold=True)
    escribir(fila.cells[2], sg["texto"], size=10, nuevo=True)
    escribir(fila.cells[3], str(i), size=11, color=GRIS).alignment = WD_ALIGN_PARAGRAPH.CENTER

parrafo(after=6)
linea_divisoria()
parrafo("Para consultar los documentos, ver las fotos o hacer una solicitud: jaclosprofesionales.com · "
        "jaclosprofesionales@gmail.com", size=11, after=2)
parrafo("Este informe usa la misma información que publica la página de la Junta. No incluye datos personales de "
        "vecinos (cédulas, teléfonos, direcciones ni nombres de particulares).", size=10, color=GRIS, after=2)
parrafo("Junta Directiva — Junta de Acción Comunal Barrio Los Profesionales", bold=True, size=11, after=0)

doc.core_properties.title = f"Informe de gestión a la comunidad — JAC Barrio Los Profesionales — corte {corte}"
doc.core_properties.author = "Junta de Acción Comunal Barrio Los Profesionales"
doc.core_properties.comments = ""
doc.save(salida)
print("ok", salida, "| actuaciones", len(items), "| logros", len(logros), "| jueces", jueces, "| enviados", enviados,
      "| respuestas", por_tipo["respuesta"], "| proximos", len(proximos))
