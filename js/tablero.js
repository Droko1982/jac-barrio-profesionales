/* ==========================================================================
   Tablero «Así vamos» — JAC Barrio Los Profesionales
   Dibuja las actuaciones (ya se hizo · en trámite · esperando respuesta),
   la línea de tiempo, los contadores, la ficha de la Asamblea, y los
   botones Escuchar, Compartir y Copiar. Los datos vienen de js/actuaciones.js.
   ========================================================================== */

(function () {
    'use strict';

    var D = window.JAC_DATOS;
    if (!D || !D.actuaciones) return;

    /* ---------- Fechas ---------- */
    var MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    var MESES_L = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto',
        'septiembre', 'octubre', 'noviembre', 'diciembre'];
    var DIAS_L = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

    // Festivos de Colombia (Ley 51 de 1983). Agregar el año siguiente cuando se acerque.
    var FESTIVOS = {};
    [
        '2026-01-01', '2026-01-12', '2026-03-23', '2026-04-02', '2026-04-03', '2026-05-01',
        '2026-05-18', '2026-06-08', '2026-06-15', '2026-06-29', '2026-07-20', '2026-08-07',
        '2026-08-17', '2026-10-12', '2026-11-02', '2026-11-16', '2026-12-08', '2026-12-25',
        '2027-01-01', '2027-01-11', '2027-03-22', '2027-03-25', '2027-03-26', '2027-05-01',
        '2027-05-10', '2027-05-31', '2027-06-07', '2027-07-05', '2027-07-20', '2027-08-07',
        '2027-08-16', '2027-10-18', '2027-11-01', '2027-11-15', '2027-12-08', '2027-12-25'
    ].forEach(function (f) { FESTIVOS[f] = true; });

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function aFecha(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
    function aIso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
    function corta(iso) { var d = aFecha(iso); return d.getDate() + ' ' + MESES[d.getMonth()] + ' ' + d.getFullYear(); }
    function larga(iso) { var d = aFecha(iso); return d.getDate() + ' de ' + MESES_L[d.getMonth()] + ' de ' + d.getFullYear(); }
    function esHabil(d) { var w = d.getDay(); return w !== 0 && w !== 6 && !FESTIVOS[aIso(d)]; }

    function sumarHabiles(iso, n) {
        var d = aFecha(iso), c = 0;
        while (c < n) {
            d.setDate(d.getDate() + 1);
            if (esHabil(d)) c++;
        }
        return d;
    }

    var HOY = new Date();
    HOY.setHours(0, 0, 0, 0);
    function diasEntre(a, b) { return Math.round((b - a) / 86400000); }
    function plural(n, uno, varios) { return n + ' ' + (n === 1 ? uno : varios); }

    /* ---------- Utilidades DOM ---------- */
    function el(tag, cls, texto) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (texto != null) e.textContent = texto;
        return e;
    }
    function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
    function ultima(it) { return it.novedades[it.novedades.length - 1]; }

    /* ---------- Cálculo del plazo legal (Ley 1755 de 2015) ---------- */
    function plazoDe(it) {
        if (it.estado !== 'espera' || !it.plazo) return null;
        var vence = sumarHabiles(it.fecha, it.plazo);
        return { vence: vence, vencido: HOY > vence };
    }

    var items = D.actuaciones.slice();
    /* Próximo paso cuando una petición no tiene respuesta y el plazo legal ya venció.
       Una actuación puede traer su propio texto en el campo «siguiente». */
    function siguientePaso(it) {
        var s = it.siguiente;
        if (s && s.length === 3 && s[2]) {
            // Si la fecha anunciada ya pasó y nadie actualizó el dato, no se sigue diciendo «presentará».
            if (s[0] && s[0] < aIso(HOY)) {
                var que = { tutela: 'la acción de tutela', 'accion-popular': 'la acción popular', audiencia: 'la audiencia', revision: 'la revisión', fallo: 'el fallo' }[s[1]] || 'este paso';
                return { fecha: s[0], tipo: s[1], pasada: true,
                    texto: 'Fecha cumplida para ' + que + ' (prevista para el ' + corta(s[0]) + '). Aquí se publicará el resultado o el número de radicado en cuanto la Junta lo confirme.' };
            }
            return { fecha: s[0] || '', tipo: s[1], texto: s[2] };
        }
        var p = plazoDe(it);
        if (it.estado !== 'espera' || !p || !p.vencido) return null;
        return { fecha: '', tipo: 'tutela', texto: 'Si no llega respuesta, la Junta presentará una acción de tutela ante un juez para proteger el derecho de petición (artículo 23 de la Constitución).' };
    }
    var TIPO_SIG = { tutela: 'Tutela', 'accion-popular': 'Acción popular', audiencia: 'Audiencia', revision: 'Revisión', fallo: 'Fallo' };

    var conteo = { hecho: 0, tramite: 0, espera: 0, total: items.length, vencidas: 0, enviados: 0 };
    items.forEach(function (it) {
        conteo[it.estado] = (conteo[it.estado] || 0) + 1;
        conteo.enviados += Number(it.enviados || 0);  // oficios, peticiones y escritos enviados por la Junta
        var p = plazoDe(it);
        if (p && p.vencido) conteo.vencidas++;
    });

    /* Resultados logrados: el campo «logros» de cada actuación, [fecha, texto] o [fecha, texto, 'juez']
       (decisión de un juez a favor). Se muestran en la tarjeta, en «Acciones ante los jueces»
       y en el bloque #resultados, del más reciente al más antiguo. */
    function esJuez(lg) { return lg[2] === 'juez'; }
    var logros = [];
    items.forEach(function (it) {
        (it.logros || []).forEach(function (lg) { logros.push({ fecha: lg[0], texto: lg[1], juez: esJuez(lg), it: it }); });
    });
    logros.sort(function (a, b) { return b.fecha.localeCompare(a.fecha) || a.it.titulo.localeCompare(b.it.titulo); });
    conteo.logros = logros.length;
    conteo.jueces = logros.filter(function (l) { return l.juez; }).length;
    function idTarjeta(it) { return 'act-' + D.actuaciones.indexOf(it); }

    /* ---------- Contadores y fecha de actualización ---------- */
    $all('[data-act-count]').forEach(function (e) {
        var v = conteo[e.getAttribute('data-act-count')];
        if (v != null) e.textContent = v;
    });
    $all('[data-act-count-attr]').forEach(function (e) {
        var v = conteo[e.getAttribute('data-act-count-attr')];
        if (v != null) e.setAttribute('data-count', v);
    });
    $all('[data-act-updated]').forEach(function (e) {
        e.textContent = larga(D.actualizado);
        if (e.tagName === 'TIME') e.dateTime = D.actualizado;
    });

    /* ---------- Íconos de entidades (ayudan a reconocer a quién se dirigió) ---------- */
    var ICONOS = [
        [/EDEQ/, '⚡'],
        [/\bEPA\b/, '🗑️'],
        [/Personer/, '⚖️'],
        [/Polic[ií]a/, '👮'],
        [/EDUA/, '🏢'],
        [/Juzgado|Tribunal/, '⚖️'],
        [/Federaci|ASOCOMUNAL/, '🤝'],
        [/Alcald|Planeaci|Hacienda|Catastro|Bienes|Participaci|Riesgo|Infraestructura|Desarrollo Social|Secretar[ií]a de/, '🏛️'],
        [/Junta Directiva|saliente|Vecinos/, '🏡']
    ];
    function iconosEntidad(texto) {
        // En el orden en que aparecen las entidades en el texto (la principal primero)
        var hallados = [];
        ICONOS.forEach(function (par) {
            var m = texto.match(par[0]);
            if (m) hallados.push({ pos: m.index, icono: par[1] });
        });
        hallados.sort(function (a, b) { return a.pos - b.pos; });
        var vistos = [];
        hallados.forEach(function (h) { if (vistos.indexOf(h.icono) < 0) vistos.push(h.icono); });
        return vistos.slice(0, 3).join(' ');
    }

    /* ---------- Fotos: miniaturas y visor ampliado ---------- */
    var RUTA_FOTOS = 'img/actuaciones/';
    var visor = null, visorFotos = [], visorI = 0;

    function mostrarFoto(i) {
        var n = visorFotos.length;
        visorI = (i + n) % n;
        var f = visorFotos[visorI];
        var img = visor.querySelector('.visor__img');
        img.src = RUTA_FOTOS + f[0];
        img.alt = f[1];
        visor.querySelector('.visor__cap').textContent = f[1];
        visor.querySelector('.visor__nav').hidden = n < 2;
        visor.querySelector('.visor__count').textContent = 'Foto ' + (visorI + 1) + ' de ' + n;
    }

    function abrirFoto(fotos, i) {
        if (!window.HTMLDialogElement) return false;  // navegador viejo: abre la foto sola
        if (!visor) {
            visor = el('dialog', 'visor');
            visor.setAttribute('aria-label', 'Foto ampliada');
            visor.innerHTML =
                '<button type="button" class="visor__close">✕ Cerrar</button>' +
                '<figure class="visor__fig"><img class="visor__img" alt=""><figcaption class="visor__cap"></figcaption></figure>' +
                '<div class="visor__nav"><button type="button" class="visor__btn" data-v="-1">← Anterior</button>' +
                '<span class="visor__count"></span><button type="button" class="visor__btn" data-v="1">Siguiente →</button></div>';
            document.body.appendChild(visor);
            visor.querySelector('.visor__close').addEventListener('click', function () { visor.close(); });
            visor.addEventListener('click', function (e) { if (e.target === visor) visor.close(); });
            Array.prototype.forEach.call(visor.querySelectorAll('[data-v]'), function (b) {
                b.addEventListener('click', function () { mostrarFoto(visorI + Number(b.getAttribute('data-v'))); });
            });
            visor.addEventListener('keydown', function (e) {
                if (e.key === 'ArrowRight') mostrarFoto(visorI + 1);
                if (e.key === 'ArrowLeft') mostrarFoto(visorI - 1);
            });
        }
        visorFotos = fotos;
        mostrarFoto(i);
        visor.showModal();
        return true;
    }

    function galeria(it) {
        var cont = el('div', 'act-card__gallery');
        var fila = el('div', 'act-card__photos act-card__photos--' + Math.min(it.fotos.length, 3));
        var extra = it.fotos.length - 3;  // con más de 3 fotos, la tercera dice «+N» y el visor muestra todas
        it.fotos.slice(0, 3).forEach(function (f, i) {
            var a = el('a', 'act-photo');
            a.href = RUTA_FOTOS + f[0];
            a.setAttribute('aria-label', 'Ampliar foto: ' + f[1]);
            var img = el('img');
            img.src = RUTA_FOTOS + f[0].replace(/\.jpg$/, '-sm.jpg');
            img.alt = f[1];
            img.loading = 'lazy';
            img.decoding = 'async';
            a.appendChild(img);
            if (i === 2 && extra > 0) {
                var mas = el('span', 'act-photo__mas', '+' + extra);
                mas.setAttribute('aria-hidden', 'true');
                a.appendChild(mas);
                a.setAttribute('aria-label', 'Ver las ' + it.fotos.length + ' fotos');
            }
            a.addEventListener('click', function (e) {
                if (abrirFoto(it.fotos, i)) e.preventDefault();
            });
            fila.appendChild(a);
        });
        cont.appendChild(fila);
        cont.appendChild(el('p', 'act-card__photos-cap',
            it.fotos.length > 1 ? '📷 ' + it.fotos.length + ' fotos reales · toca una para ampliarla' : '📷 Foto real · tócala para ampliarla'));
        return cont;
    }

    /* ---------- Documentos (PDF ya tachados: sin cédulas, teléfonos ni firmas) ---------- */
    var RUTA_DOCS = 'documentos/';

    function enlaceDoc(d) {
        var a = el('a', 'act-doc');
        a.href = RUTA_DOCS + d[0];
        a.target = '_blank';
        a.rel = 'noopener';
        a.appendChild(el('span', 'act-doc__icon', '📄'));
        a.firstChild.setAttribute('aria-hidden', 'true');
        a.appendChild(el('span', 'act-doc__name', d[1]));
        a.appendChild(el('span', 'act-doc__type', 'PDF'));
        return a;
    }

    function documentos(it) {
        var docs = it.documentos;
        if (docs.length === 1) {
            var uno = el('div', 'act-card__docs');
            uno.appendChild(enlaceDoc(docs[0]));
            return uno;
        }
        var det = el('details', 'act-card__docs');
        det.appendChild(el('summary', null, '📄 Ver los ' + docs.length + ' documentos'));
        var ul = el('ul', 'act-docs');
        docs.forEach(function (d) {
            var item = el('li');
            item.appendChild(enlaceDoc(d));
            ul.appendChild(item);
        });
        det.appendChild(ul);
        return det;
    }

    /* ---------- Tarjetas ---------- */
    function tarjeta(it) {
        var li = el('li', 'act-card act-card--' + it.estado);
        li.id = idTarjeta(it);

        var top = el('div', 'act-card__top');
        var t = el('time', 'act-card__date', corta(it.fecha));
        t.dateTime = it.fecha;
        top.appendChild(t);
        if (it.numero) top.appendChild(el('span', 'act-card__num', it.numero));
        li.appendChild(top);

        li.appendChild(el('h4', 'act-card__title', it.titulo));

        if (it.entidad) {
            var ent = el('p', 'act-card__entity');
            var ics = iconosEntidad(it.entidad);
            if (ics) {
                var spanIc = el('span', 'act-card__icons', ics);
                spanIc.setAttribute('aria-hidden', 'true');
                ent.appendChild(spanIc);
            }
            if (it.estado !== 'hecho') ent.appendChild(el('span', 'act-card__label', 'Dirigido a: '));
            ent.appendChild(document.createTextNode(it.entidad));
            li.appendChild(ent);
        }
        if (it.fotos && it.fotos.length) li.appendChild(galeria(it));

        if (it.logros && it.logros.length) {
            var caja = el('div', 'act-card__logros');
            it.logros.forEach(function (lg) {
                var pl = el('p', 'act-card__logro' + (esJuez(lg) ? ' act-card__logro--juez' : ''));
                var ic = el('span', 'act-card__logro-icon', esJuez(lg) ? '⚖️' : '🏆');
                ic.setAttribute('aria-hidden', 'true');
                pl.appendChild(ic);
                pl.appendChild(el('strong', null, ' Resultado, ' + corta(lg[0]) + ': '));
                pl.appendChild(document.createTextNode(lg[1]));
                caja.appendChild(pl);
            });
            li.appendChild(caja);
        }

        if (it.estado === 'espera') {
            var dias = diasEntre(aFecha(it.fecha), HOY);
            var p = plazoDe(it);
            var reloj = el('p', 'act-card__clock' + (p && p.vencido ? ' is-late' : ''));
            var txt = plural(dias, 'día', 'días') + ' esperando respuesta';
            if (p) {
                txt += p.vencido
                    ? ' · el plazo legal venció el ' + corta(aIso(p.vence))
                    : ' · plazo legal hasta el ' + corta(aIso(p.vence));
            }
            reloj.appendChild(el('span', 'act-card__clock-icon', p && p.vencido ? '⚠️' : '⏱️'));
            reloj.appendChild(document.createTextNode(' ' + txt));
            li.appendChild(reloj);
        }
        var sig = siguientePaso(it);
        if (sig) {
            var nx = el('p', 'act-card__next');
            nx.appendChild(el('span', 'act-card__next-icon', sig.tipo === 'revision' ? '📅' : '⚖️'));
            nx.appendChild(el('strong', null, ' Próximo paso' + (sig.fecha ? ' (' + corta(sig.fecha) + ')' : '') + ': '));
            nx.appendChild(document.createTextNode(sig.texto));
            li.appendChild(nx);
        }

        var u = ultima(it);
        if (it.novedades.length > 1 || it.estado !== 'espera') {
            var last = el('p', 'act-card__last');
            last.appendChild(el('strong', null, (it.novedades.length > 1 ? 'Última novedad, ' : '') + corta(u[0]) + ': '));
            last.appendChild(document.createTextNode(u[1]));
            li.appendChild(last);
        }

        if (it.pendiente) {
            var pen = el('p', 'act-card__pending');
            pen.appendChild(el('strong', null, 'Falta: '));
            pen.appendChild(document.createTextNode(it.pendiente));
            li.appendChild(pen);
        }

        if (it.documentos && it.documentos.length) li.appendChild(documentos(it));

        if (it.novedades.length > 1) {
            var det = el('details', 'act-card__history');
            det.appendChild(el('summary', null, 'Ver historial (' + it.novedades.length + ' pasos)'));
            var ol = el('ol');
            it.novedades.forEach(function (n) {
                var item = el('li');
                var tt = el('time', null, corta(n[0]));
                tt.dateTime = n[0];
                item.appendChild(tt);
                item.appendChild(el('span', null, n[1]));
                ol.appendChild(item);
            });
            det.appendChild(ol);
            li.appendChild(det);
        }
        return li;
    }

    $all('[data-act-list]').forEach(function (lista) {
        var estado = lista.getAttribute('data-act-list');
        var propios = items.filter(function (it) { return it.estado === estado; });
        if (estado === 'espera') {
            // Lo que más lleva esperando, primero
            propios.sort(function (a, b) { return a.fecha.localeCompare(b.fecha); });
        } else {
            // Lo más reciente, primero (según la fecha que se muestra en la tarjeta)
            propios.sort(function (a, b) { return b.fecha.localeCompare(a.fecha); });
        }
        lista.textContent = '';
        if (!propios.length) {
            lista.appendChild(el('li', 'act-empty', 'Nada por ahora.'));
            return;
        }
        propios.forEach(function (it) { lista.appendChild(tarjeta(it)); });
    });

    /* ---------- Acciones ante los jueces (#acciones-judiciales) ----------
       En curso: actuaciones cuyo número empieza por «Acción popular» o «Tutela».
       Próximas: peticiones sin respuesta con el plazo legal vencido. */
    var jud = document.querySelector('[data-judicial]');
    if (jud) {
        jud.textContent = '';
        // En curso: las que ya están ante un juez (por su número, o porque su próximo paso es el fallo).
        function esperaFallo(it) { return it.siguiente && it.siguiente[1] === 'fallo'; }
        var enCurso = items.filter(function (it) { return /^(acci[oó]n popular|tutela)/i.test(it.numero || '') || esperaFallo(it); });
        // Primero las que ya tienen una decisión a favor (la más reciente arriba); luego las demás, en su orden.
        function ultimoJuez(it) { var j = (it.logros || []).filter(esJuez); return j.length ? j[j.length - 1][0] : ''; }
        enCurso = enCurso.map(function (it, i) { return { it: it, i: i, j: ultimoJuez(it) }; })
            .sort(function (a, b) { return b.j.localeCompare(a.j) || a.i - b.i; })
            .map(function (x) { return x.it; });
        enCurso.forEach(function (it) {
            var caja = el('article', 'jud__caso jud__caso--curso');
            var conNumero = /^(acci[oó]n popular|tutela)/i.test(it.numero || '');
            caja.appendChild(el('p', 'jud__tag', '⚖️ En curso · ' + (conNumero ? it.numero : 'Tutela presentada' + (it.numero ? ' · ' + it.numero : ''))));
            caja.appendChild(el('h4', 'jud__titulo', it.titulo));
            (it.logros || []).filter(esJuez).forEach(function (lg) {
                var pl = el('p', 'jud__logro');
                pl.appendChild(el('strong', null, '✅ A favor, ' + corta(lg[0]) + ': '));
                pl.appendChild(document.createTextNode(lg[1]));
                caja.appendChild(pl);
            });
            var ol = el('ol', 'act-tl jud__tl');
            it.novedades.forEach(function (n) {
                var li = el('li', 'act-tl__item act-tl__item--' + (n[2] === 'antecedente' ? 'hecho' : 'tramite'));
                var tt = el('time', 'act-tl__date', corta(n[0]));
                tt.dateTime = n[0];
                li.appendChild(tt);
                li.appendChild(el('span', 'act-tl__body', n[1]));
                ol.appendChild(li);
            });
            var sgC = siguientePaso(it);
            if (sgC || it.pendiente) {
                var liS = el('li', 'act-tl__item act-tl__item--espera');
                liS.appendChild(el('span', 'act-tl__date', sgC && sgC.fecha ? corta(sgC.fecha) : 'Sigue'));
                liS.appendChild(el('span', 'act-tl__body', sgC ? sgC.texto : it.pendiente));
                ol.appendChild(liS);
            }
            caja.appendChild(ol);
            jud.appendChild(caja);
        });

        var proximas = items.filter(function (it) {
            var s = siguientePaso(it);
            return s && (s.tipo === 'tutela' || s.tipo === 'accion-popular') && enCurso.indexOf(it) < 0;
        }).sort(function (a, b) {
            var fa = siguientePaso(a).fecha || '9999', fb = siguientePaso(b).fecha || '9999';
            return fa.localeCompare(fb) || a.fecha.localeCompare(b.fecha);
        });
        // Varias peticiones pueden ir en una misma acción (mismo tipo, fecha y texto): se cuentan una vez.
        var acciones = {}, grupos = [];
        proximas.forEach(function (it) {
            var s = siguientePaso(it), k = s.tipo + '|' + s.fecha + '|' + s.texto;
            if (!acciones[k]) { acciones[k] = { sg: s, items: [] }; grupos.push(acciones[k]); }
            acciones[k].items.push(it);
        });
        var nAcciones = grupos.length;
        function lineaPeticion(it) {
            return (it.numero ? it.numero + '. ' : '') + 'Primera solicitud: ' + corta(it.fecha) + ' (' +
                plural(diasEntre(aFecha(it.fecha), HOY), 'día', 'días') + ').';
        }
        if (proximas.length) {
            var cajaT = el('article', 'jud__caso jud__caso--proxima');
            cajaT.appendChild(el('p', 'jud__tag', '⏳ Próximas a presentarse · ' + plural(nAcciones, 'acción', 'acciones') +
                (proximas.length > nAcciones ? ' (' + plural(proximas.length, 'petición', 'peticiones') + ')' : '')));
            cajaT.appendChild(el('h4', 'jud__titulo', 'Tutelas y acciones populares que vienen, con su fecha'));
            cajaT.appendChild(el('p', 'jud__intro', 'Cuando una entidad no responde de fondo o no cumple, la Junta acude a un juez. Si antes de la fecha llega una respuesta suficiente, la acción ya no se presenta. Se avisará aquí cuando se radique cada una.'));
            var olT = el('ol', 'act-tl jud__tl');
            grupos.forEach(function (g) {
                var sg = g.sg, it = g.items[0];
                var li = el('li', 'act-tl__item act-tl__item--espera');
                var tt = el('time', 'act-tl__date', sg.fecha ? corta(sg.fecha) : 'Por fijar');
                if (sg.fecha) tt.dateTime = sg.fecha;
                li.appendChild(tt);
                var cuerpo = el('span', 'act-tl__body');
                if (g.items.length === 1) {
                    cuerpo.appendChild(el('strong', null, (TIPO_SIG[sg.tipo] || 'Acción') + ': ' + it.titulo + '. '));
                    cuerpo.appendChild(document.createTextNode(lineaPeticion(it) + ' ' + sg.texto));
                } else {
                    cuerpo.appendChild(el('strong', null, (TIPO_SIG[sg.tipo] || 'Acción') + ': una sola acción por ' +
                        plural(g.items.length, 'petición', 'peticiones') + '. '));
                    cuerpo.appendChild(document.createTextNode(sg.texto));
                    var ul = el('ul', 'jud__peticiones');
                    g.items.forEach(function (x) {
                        var lp = el('li');
                        lp.appendChild(el('strong', null, x.titulo + '. '));
                        lp.appendChild(document.createTextNode(lineaPeticion(x)));
                        ul.appendChild(lp);
                    });
                    cuerpo.appendChild(ul);
                }
                li.appendChild(cuerpo);
                olT.appendChild(li);
            });
            cajaT.appendChild(olT);
            jud.appendChild(cajaT);
        }
        $all('[data-jud-count]').forEach(function (e) { e.textContent = nAcciones; });
    }

    /* ---------- Resultados logrados (#resultados) ---------- */
    var resBox = document.querySelector('[data-resultados]');
    if (resBox && logros.length) {
        resBox.textContent = '';
        var olR = el('ol', 'res__lista');
        logros.forEach(function (lg) {
            var li = el('li', 'res__item' + (lg.juez ? ' res__item--juez' : ''));
            var ic = el('span', 'res__icono no-leer', lg.juez ? '⚖️' : '✅');
            ic.setAttribute('aria-hidden', 'true');
            li.appendChild(ic);
            var cuerpo = el('div', 'res__cuerpo');
            var tm = el('time', 'res__fecha', corta(lg.fecha) + (lg.juez ? ' · Decisión de un juez a favor' : ''));
            tm.dateTime = lg.fecha;
            cuerpo.appendChild(tm);
            cuerpo.appendChild(el('p', 'res__texto', lg.texto));
            var a = el('a', 'res__ver no-leer', 'Ver la actuación y sus documentos →');
            a.href = '#' + idTarjeta(lg.it);
            a.setAttribute('aria-label', 'Ver la actuación: ' + lg.it.titulo);
            cuerpo.appendChild(a);
            li.appendChild(cuerpo);
            olR.appendChild(li);
        });
        resBox.appendChild(olR);
    }

    /* ---------- La gestión mes a mes (#gestion) ----------
       Cada novedad es [fecha, texto, tipo, cantidad]: tipo enviado | respuesta | visita | avance | antecedente;
       cantidad solo en «enviado» cuando en ese paso salieron varios escritos. */
    var gMeses = document.getElementById('gestion-meses');
    if (gMeses) {
        var TIPOS_G = ['enviado', 'respuesta', 'visita', 'avance'];
        var TIPO_INFO = {
            enviado: { icono: '📤', texto: 'Enviado por la Junta' },
            respuesta: { icono: '📨', texto: 'Respuesta o actuación de una entidad' },
            visita: { icono: '🤝', texto: 'Visita, reunión o asamblea' },
            avance: { icono: '📌', texto: 'Avance' },
            antecedente: { icono: '🗂️', texto: 'Antecedente, de antes de esta Junta' }
        };
        var ESTADO_PASO = { hecho: 'ya se hizo', tramite: 'en trámite', espera: 'esperando respuesta' };
        var nombreMes = function (m) {
            var d = aFecha(m + '-01');
            var n = MESES_L[d.getMonth()];
            return n.charAt(0).toUpperCase() + n.slice(1) + ' de ' + d.getFullYear();
        };
        var PALABRA = {
            enviado: ['enviado', 'enviados'], respuesta: ['respuesta', 'respuestas'], visita: ['visita', 'visitas'],
            avance: ['avance', 'avances'], antecedente: ['antecedente', 'antecedentes']
        };
        var vacio = function () { return { enviado: 0, respuesta: 0, visita: 0, avance: 0, antecedente: 0 }; };

        var porMes = {}, meses = [], tot = vacio();
        items.forEach(function (it) {
            it.novedades.forEach(function (n) {
                var tipo = TIPO_INFO[n[2]] ? n[2] : 'avance';
                var paso = { fecha: n[0], texto: n[1], tipo: tipo, cantidad: tipo === 'enviado' ? (n[3] || 1) : 1, it: it };
                var m = paso.fecha.slice(0, 7);
                if (!porMes[m]) { porMes[m] = { pasos: [], c: vacio() }; meses.push(m); }
                porMes[m].pasos.push(paso);
                porMes[m].c[tipo] += paso.cantidad;
                tot[tipo] += paso.cantidad;
            });
        });
        meses.sort();
        var totalMes = function (m) { return TIPOS_G.reduce(function (s, t) { return s + porMes[m].c[t]; }, 0); };

        // Cifras grandes
        $all('[data-gestion-count]').forEach(function (e) { e.textContent = tot[e.getAttribute('data-gestion-count')]; });

        // Resumen en palabras (también lo lee el botón «Escuchar»)
        var conGestion = meses.filter(function (m) { return totalMes(m) > 0; });
        var pico = conGestion.slice().sort(function (a, b) { return totalMes(b) - totalMes(a) || b.localeCompare(a); })[0];
        var resumenG = document.getElementById('gestion-resumen-texto');
        if (resumenG && conGestion.length) {
            resumenG.textContent = 'Desde ' + nombreMes(conGestion[0]).toLowerCase() + ', la Junta ha enviado ' + tot.enviado +
                ' oficios, peticiones y escritos; las entidades han dado ' + tot.respuesta + ' respuestas o actuaciones; hubo ' +
                tot.visita + ' visitas técnicas, reuniones y asambleas, y ' + tot.avance + ' avances más, en ' + items.length +
                ' actuaciones. El mes con más movimiento fue ' + nombreMes(pico).toLowerCase() + ', con ' + totalMes(pico) + '.' +
                (conteo.logros ? ' Resultados logrados: ' + conteo.logros + (conteo.jueces ? ', entre ellos ' +
                    plural(conteo.jueces, 'decisión de un juez', 'decisiones de jueces') + ' a favor' : '') + '.' : '');
        }

        // Tabla por mes (siempre del más antiguo al más reciente)
        var cuerpoTabla = document.querySelector('#gestion-tabla tbody');
        if (cuerpoTabla) {
            cuerpoTabla.textContent = '';
            conGestion.forEach(function (m) {
                var tr = el('tr');
                var th = el('th');
                th.scope = 'row';
                var a = el('a', 'gestion__mes-link');
                a.href = '#gestion-' + m;
                a.appendChild(el('span', 'gestion__mes-largo', nombreMes(m)));
                var dm = aFecha(m + '-01');
                a.appendChild(el('span', 'gestion__mes-corto', MESES[dm.getMonth()] + ' ' + dm.getFullYear()));
                th.appendChild(a);
                tr.appendChild(th);
                TIPOS_G.forEach(function (t) {
                    var v = porMes[m].c[t];
                    tr.appendChild(el('td', v ? 'gestion__n gestion__n--' + t : 'gestion__n gestion__n--cero', String(v)));
                });
                tr.appendChild(el('td', 'gestion__n gestion__n--total', String(totalMes(m))));
                cuerpoTabla.appendChild(tr);
            });
            var pie = el('tfoot');
            var trT = el('tr');
            var thT = el('th', '', 'Total');
            thT.scope = 'row';
            trT.appendChild(thT);
            TIPOS_G.forEach(function (t) { trT.appendChild(el('td', 'gestion__n', String(tot[t]))); });
            trT.appendChild(el('td', 'gestion__n gestion__n--total', String(TIPOS_G.reduce(function (s, t) { return s + tot[t]; }, 0))));
            pie.appendChild(trT);
            var viejo = document.querySelector('#gestion-tabla tfoot');
            if (viejo) viejo.remove();
            document.getElementById('gestion-tabla').appendChild(pie);
        }

        // Lista paso a paso, un bloque por mes
        var ordenG = 'antiguo';
        var dibujarMeses = function () {
            var abiertos = {};
            $all('#gestion-meses .gmes').forEach(function (d) { abiertos[d.id] = d.open; });
            gMeses.textContent = '';
            var lista = ordenG === 'antiguo' ? meses : meses.slice().reverse();
            var ultimo = meses[meses.length - 1];
            lista.forEach(function (m) {
                var det = el('details', 'gmes');
                det.id = 'gestion-' + m;
                det.open = abiertos.hasOwnProperty(det.id) ? abiertos[det.id] : m === ultimo;
                var sum = el('summary', 'gmes__cab');
                sum.appendChild(el('span', 'gmes__nombre', nombreMes(m)));
                var chips = el('span', 'gmes__chips');
                TIPOS_G.concat('antecedente').forEach(function (t) {
                    var v = porMes[m].c[t];
                    if (!v) return;
                    var c = el('span', 'gmes__chip gmes__chip--' + t, TIPO_INFO[t].icono + ' ' + v + ' ' + PALABRA[t][v === 1 ? 0 : 1]);
                    c.title = TIPO_INFO[t].texto;
                    chips.appendChild(c);
                });
                sum.appendChild(chips);
                det.appendChild(sum);

                var ol = el('ol', 'act-tl gmes__lista');
                var pasos = porMes[m].pasos.slice().sort(function (a, b) {
                    return ordenG === 'antiguo' ? a.fecha.localeCompare(b.fecha) : b.fecha.localeCompare(a.fecha);
                });
                pasos.forEach(function (p) {
                    // El color (punto y franja) es el del estado ACTUAL de la actuación: verde, amarillo o rojo.
                    var est = ESTADO_PASO[p.it.estado] ? p.it.estado : 'tramite';
                    var li = el('li', 'act-tl__item act-tl__item--' + est + ' gpaso gpaso--' + p.tipo);
                    var tm = el('time', 'act-tl__date', corta(p.fecha));
                    tm.dateTime = p.fecha;
                    li.appendChild(tm);
                    var cuerpo = el('div', 'act-tl__body');
                    cuerpo.appendChild(el('span', 'gpaso__tipo', TIPO_INFO[p.tipo].icono + ' ' + TIPO_INFO[p.tipo].texto +
                        (p.cantidad > 1 ? ' · ' + p.cantidad + ' escritos' : '')));
                    cuerpo.appendChild(el('span', 'gpaso__estado gpaso__estado--' + est, 'Hoy: ' + ESTADO_PASO[est]));
                    cuerpo.appendChild(el('strong', 'act-tl__title', p.it.titulo));
                    cuerpo.appendChild(el('span', 'act-tl__text', p.texto));
                    li.appendChild(cuerpo);
                    ol.appendChild(li);
                });
                det.appendChild(ol);
                gMeses.appendChild(det);
            });
            actualizarBotonAbrir();
        };

        var btnAbrir = document.getElementById('gestion-abrir');
        var actualizarBotonAbrir = function () {
            if (!btnAbrir) return;
            var todos = $all('#gestion-meses .gmes').every(function (d) { return d.open; });
            btnAbrir.textContent = todos ? 'Cerrar todos los meses' : 'Abrir todos los meses';
        };
        if (btnAbrir) {
            btnAbrir.addEventListener('click', function () {
                var abrir = !$all('#gestion-meses .gmes').every(function (d) { return d.open; });
                $all('#gestion-meses .gmes').forEach(function (d) { d.open = abrir; });
                actualizarBotonAbrir();
            });
        }
        gMeses.addEventListener('toggle', actualizarBotonAbrir, true);

        $all('.gestion__orden-btn').forEach(function (b) {
            b.addEventListener('click', function () {
                ordenG = b.getAttribute('data-orden');
                $all('.gestion__orden-btn').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
                dibujarMeses();
            });
        });

        // Desde la tabla: abrir el mes y llevar la vista hasta él
        document.addEventListener('click', function (e) {
            var a = e.target.closest && e.target.closest('a[href^="#gestion-"]');
            if (!a) return;
            var det = document.getElementById(a.getAttribute('href').slice(1));
            if (det && det.tagName === 'DETAILS') { det.open = true; actualizarBotonAbrir(); }
        });

        dibujarMeses();
    }

    /* ---------- Toast (mensajes cortos) ---------- */
    var toastTimer = null;
    function aviso(msg) {
        var t = document.getElementById('toast');
        if (!t) {
            t = el('div', 'toast');
            t.id = 'toast';
            t.setAttribute('role', 'status');
            t.setAttribute('aria-live', 'polite');
            document.body.appendChild(t);
        }
        t.textContent = msg;
        t.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.classList.remove('is-visible'); }, 3500);
    }
    window.JAC_AVISO = aviso;

    function copiar(texto, msg) {
        function ok() { aviso(msg || 'Copiado.'); }
        function respaldo() {
            var ta = el('textarea');
            ta.value = texto;
            ta.setAttribute('readonly', '');
            ta.style.cssText = 'position:fixed;top:-1000px;opacity:0;';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); ok(); } catch (e) { aviso('No se pudo copiar: ' + texto); }
            document.body.removeChild(ta);
        }
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(texto).then(ok, respaldo);
        } else {
            respaldo();
        }
    }
    window.JAC_COPIAR = copiar;

    $all('[data-copy]').forEach(function (b) {
        b.addEventListener('click', function () {
            copiar(b.getAttribute('data-copy'), b.getAttribute('data-copy-msg') || 'Copiado.');
        });
    });

    /* ---------- Compartir ---------- */
    $all('[data-share]').forEach(function (b) {
        b.addEventListener('click', function () {
            var url = location.origin + location.pathname + (b.getAttribute('data-share') || '');
            var datos = {
                title: b.getAttribute('data-share-title') || document.title,
                text: b.getAttribute('data-share-text') || '',
                url: url
            };
            if (navigator.share) {
                navigator.share(datos).catch(function () { /* el usuario canceló */ });
            } else {
                copiar(url, 'Enlace copiado. Pégalo en el mensaje que quieras enviar.');
            }
        });
    });

    /* ---------- Lectura en voz alta (resumen del tablero y secciones con data-listen) ---------- */
    var puedeHablar = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    var botonActivo = null;
    var colaLectura = [];  // Chrome deja de hablar si las frases pierden su referencia: se guardan aquí

    function elegirVoz() {
        var voces = puedeHablar ? window.speechSynthesis.getVoices() : [];
        var es = voces.filter(function (v) { return /^es([-_]|$)/i.test(v.lang); });
        var pref = ['es-CO', 'es-419', 'es-MX', 'es-US', 'es-ES'];
        for (var k = 0; k < pref.length; k++) {
            var v = es.filter(function (x) { return x.lang.replace('_', '-').toLowerCase() === pref[k].toLowerCase(); })[0];
            if (v) return v;
        }
        return es[0] || null;
    }

    function restaurarBoton() {
        if (botonActivo) {
            botonActivo.innerHTML = botonActivo.getAttribute('data-etiqueta');
            botonActivo.setAttribute('aria-pressed', 'false');
            botonActivo = null;
        }
    }

    function detenerLectura() {
        if (puedeHablar) {
            var s = window.speechSynthesis;
            if (s.speaking || s.pending) s.cancel();
        }
        colaLectura = [];
        restaurarBoton();
    }

    function leer(frases, btn) {
        var synth = window.speechSynthesis;
        var mismo = botonActivo === btn;
        var estabaHablando = synth.speaking || synth.pending;
        detenerLectura();
        if (mismo) return;  // segundo toque = detener
        frases = frases.map(function (f) {
            return String(f).replace(/\s·\s/g, ', ').replace(/N\.\s?°\s?/g, 'número ').trim();
        }).filter(Boolean);
        // Chrome corta las frases que duran más de unos 15 segundos: las largas se parten en las comas
        frases = frases.reduce(function (acc, f) {
            while (f.length > 170) {
                var corte = Math.max(f.lastIndexOf('; ', 170), f.lastIndexOf(', ', 170), f.lastIndexOf(': ', 170));
                if (corte < 60) corte = f.lastIndexOf(' ', 170);
                if (corte < 60) break;
                acc.push(f.slice(0, corte + 1).trim());
                f = f.slice(corte + 1).trim();
            }
            if (f) acc.push(f);
            return acc;
        }, []);
        if (!frases.length) return;
        botonActivo = btn;
        btn.innerHTML = '<span aria-hidden="true">⏹️</span> Detener';
        btn.setAttribute('aria-pressed', 'true');

        function empezar() {
            if (botonActivo !== btn) return;
            var voz = elegirVoz();
            frases.forEach(function (f, i) {
                var u = new SpeechSynthesisUtterance(f);
                u.lang = voz ? voz.lang : 'es-CO';
                if (voz) u.voice = voz;
                u.rate = 0.92;
                if (i === frases.length - 1) {
                    u.onend = function () { if (botonActivo === btn) { colaLectura = []; restaurarBoton(); } };
                }
                u.onerror = function (e) {
                    if (e && (e.error === 'interrupted' || e.error === 'canceled')) return;
                    if (botonActivo === btn) {
                        detenerLectura();
                        aviso('Este equipo no pudo leer en voz alta. Revisa que el volumen esté activo.');
                    }
                };
                colaLectura.push(u);
                synth.speak(u);
            });
            if (synth.paused) synth.resume();
        }
        // Si se acababa de cancelar otra lectura, Chrome ignora un speak() inmediato: se espera un instante.
        // En Android las voces llegan tarde: si todavía no hay ninguna, se esperan (máximo 1,5 s)
        // para no leer con una voz en otro idioma.
        var demora = estabaHablando ? 180 : 0;
        if (!synth.getVoices().length) {
            var listo = false;
            var arrancar = function () { if (listo) return; listo = true; empezar(); };
            if (synth.addEventListener) synth.addEventListener('voiceschanged', function () { setTimeout(arrancar, demora); }, { once: true });
            setTimeout(arrancar, 1500);
        } else if (demora) {
            setTimeout(empezar, demora);
        } else {
            empezar();
        }
    }

    function frasesDe(nodo) {
        var copia = nodo.cloneNode(true);
        Array.prototype.forEach.call(copia.querySelectorAll('button, .no-leer, script, style'), function (n) { n.remove(); });
        var texto = (copia.innerText || copia.textContent || '').replace(/\s+/g, ' ');
        return texto.match(/[^.!?]+[.!?]*/g) || [];
    }

    if (puedeHablar) {
        // Cargar las voces desde el inicio (en Chrome llegan después de abrir la página).
        window.speechSynthesis.getVoices();
        if (window.speechSynthesis.addEventListener) {
            window.speechSynthesis.addEventListener('voiceschanged', function () { window.speechSynthesis.getVoices(); });
        }
        window.addEventListener('pagehide', detenerLectura);
        $all('[data-listen], #act-listen, #hero-listen').forEach(function (b) {
            b.hidden = false;
            b.setAttribute('data-etiqueta', b.innerHTML);
            b.setAttribute('aria-pressed', 'false');
        });
        $all('[data-listen]').forEach(function (b) {
            b.addEventListener('click', function () {
                var destino = document.querySelector(b.getAttribute('data-listen'));
                if (destino) leer(frasesDe(destino), b);
            });
        });
    }

    var btnEscuchar = document.getElementById('act-listen');
    if (btnEscuchar && puedeHablar) {
        var resumen = function () {
            var partes = [
                'Actuaciones de la Junta de Acción Comunal del barrio Los Profesionales, actualizadas al ' + larga(D.actualizado) + '.',
                'La Junta ha enviado ' + conteo.enviados + ' oficios, peticiones y escritos a las entidades.',
                'De las ' + conteo.total + ' actuaciones, ya se hicieron ' + conteo.hecho + '. Hay ' + conteo.tramite +
                    ' en trámite y ' + conteo.espera + ' esperando respuesta.'
            ];
            var jueces = logros.filter(function (l) { return l.juez; });
            if (jueces.length) {
                partes.push('Decisiones de jueces a favor:');
                jueces.forEach(function (l) { partes.push(l.texto); });
            }
            var esp = items.filter(function (i) { return i.estado === 'espera'; })
                .sort(function (a, b) { return a.fecha.localeCompare(b.fecha); });
            if (esp.length) {
                partes.push('Esperando respuesta.');
                esp.forEach(function (it) {
                    var p = plazoDe(it);
                    partes.push(it.titulo + '. Radicado el ' + larga(it.fecha) +
                        (p && p.vencido ? '; el plazo legal ya venció.' : '.') + (siguientePaso(it) ? ' ' + siguientePaso(it).texto : ''));
                });
            }
            var tra = items.filter(function (i) { return i.estado === 'tramite'; });
            if (tra.length) {
                partes.push('En trámite.');
                tra.forEach(function (it) {
                    partes.push(it.titulo + '. Última novedad: ' + ultima(it)[1] + (it.pendiente ? ' Falta: ' + it.pendiente : ''));
                });
            }
            var hec = items.filter(function (i) { return i.estado === 'hecho'; });
            if (hec.length) {
                partes.push('Ya se hizo.');
                hec.forEach(function (it) { partes.push(it.titulo + '.'); });
            }
            partes.push('Para hacer una solicitud, escriba al correo de la Junta o use el formulario del portal.');
            return partes;
        };
        btnEscuchar.addEventListener('click', function () { leer(resumen(), btnEscuchar); });
    }

    /* Botón de la portada: resumen corto de toda la página, para quien no lee bien la pantalla */
    var btnPortada = document.getElementById('hero-listen');
    if (btnPortada && puedeHablar) {
        btnPortada.parentNode.hidden = false;
        var resumenPagina = function () {
            var partes = [
                'Te damos la bienvenida a la página de la Junta de Acción Comunal del barrio Los Profesionales, en la comuna 10 de Armenia.',
                'Aquí te contamos, en palabras sencillas, lo que ya se hizo, lo que hemos pedido y lo que sigue esperando respuesta.',
                'La Junta ha enviado ' + conteo.enviados + ' oficios, peticiones y escritos a las entidades.',
                'De las ' + conteo.total + ' actuaciones, ya se hicieron ' + conteo.hecho + ', hay ' + conteo.tramite +
                    ' en trámite y ' + conteo.espera + ' esperando respuesta.'
            ];
            if (conteo.logros) {
                partes.push('Resultados logrados: ' + conteo.logros + (conteo.jueces ? ', entre ellos ' +
                    plural(conteo.jueces, 'decisión de un juez', 'decisiones de jueces') + ' a favor de la Junta y de la comunidad.' : '.'));
            }
            var esp = items.filter(function (i) { return i.estado === 'espera'; })
                .sort(function (a, b) { return a.fecha.localeCompare(b.fecha); });
            if (esp.length) {
                partes.push('Esperando respuesta:');
                esp.forEach(function (it) { partes.push(it.titulo + '.'); });
            }
            var tra = items.filter(function (i) { return i.estado === 'tramite'; });
            if (tra.length) {
                partes.push('En trámite:');
                tra.forEach(function (it) { partes.push(it.titulo + '.'); });
            }
            var A = D.asamblea;
            if (A && A.estado === 'convocada' && A.fecha) {
                partes.push('La próxima Asamblea es el ' + larga(A.fecha) + (A.lugar ? ', en ' + A.lugar : '') + '. Lleva tu documento de identidad.');
            } else {
                partes.push('La próxima Asamblea todavía no tiene fecha: primero se termina de depurar el libro de afiliados.');
            }
            partes.push('Para pedir algo a la Junta, toca el botón Haz una solicitud, o escribe al correo de la Junta.');
            partes.push('En cada sección hay un botón Escuchar para oír más detalles. Y si quieres ver la letra más grande, usa el botón Letra grande, arriba.');
            return partes;
        };
        btnPortada.addEventListener('click', function () { leer(resumenPagina(), btnPortada); });
    }

    /* ---------- Próxima Asamblea ---------- */
    var A = D.asamblea;
    if (A && A.estado === 'convocada' && A.fecha) {
        var dA = aFecha(A.fecha);
        var hora12 = function (h) {
            if (!h) return '';
            var p = h.split(':'), hh = +p[0], mm = p[1] || '00';
            var suf = hh >= 12 ? 'p. m.' : 'a. m.';
            hh = hh % 12 || 12;
            return hh + ':' + mm + ' ' + suf;
        };
        var fechaTexto = DIAS_L[dA.getDay()].charAt(0).toUpperCase() + DIAS_L[dA.getDay()].slice(1) +
            ' ' + larga(A.fecha) + (A.hora ? ' · ' + hora12(A.hora) : '');

        $all('[data-asamblea-badge]').forEach(function (e) {
            e.textContent = 'Convocada';
            e.className = 'status-badge status-badge--good';
        });
        $all('[data-asamblea-fecha]').forEach(function (e) { e.textContent = fechaTexto; });
        $all('[data-asamblea-detalle]').forEach(function (e) {
            e.textContent = (A.lugar ? 'Lugar: ' + A.lugar + '. ' : '') + (A.modalidad ? A.modalidad + '. ' : '') +
                'Lleva tu documento de identidad.';
        });
        var faltan = diasEntre(HOY, dA);

        // La Asamblea convocada, como evento para los buscadores (schema.org Event)
        try {
            var ev = document.createElement('script');
            ev.type = 'application/ld+json';
            ev.textContent = JSON.stringify({
                '@context': 'https://schema.org', '@type': 'Event',
                name: 'Asamblea General de la Junta de Acción Comunal Los Profesionales',
                startDate: A.fecha + (A.hora ? 'T' + A.hora + ':00-05:00' : ''),
                eventStatus: 'https://schema.org/EventScheduled',
                eventAttendanceMode: /virtual/i.test(A.modalidad || '') ? 'https://schema.org/MixedEventAttendanceMode' : 'https://schema.org/OfflineEventAttendanceMode',
                location: { '@type': 'Place', name: A.lugar || 'Barrio Los Profesionales', address: { '@type': 'PostalAddress', addressLocality: 'Armenia', addressRegion: 'Quindío', addressCountry: 'CO' } },
                organizer: { '@type': 'Organization', name: 'Junta de Acción Comunal del Barrio Los Profesionales', url: 'https://jaclosprofesionales.com/' },
                description: 'Asamblea General de afiliados. Lleva tu documento de identidad.'
            });
            document.head.appendChild(ev);
        } catch (e) { /* no afecta a la página */ }
        $all('[data-asamblea-cuenta]').forEach(function (e) {
            e.hidden = false;
            e.textContent = faltan > 1 ? 'Faltan ' + faltan + ' días' : faltan === 1 ? 'Es mañana' :
                faltan === 0 ? '¡Es hoy!' : 'Ya se realizó';
        });

        $all('[data-asamblea-ics]').forEach(function (b) {
            if (faltan < 0) return;
            b.hidden = false;
            b.addEventListener('click', function () {
                var p = A.fecha.split('-'), h = (A.hora || '18:00').split(':');
                // Armenia: UTC-5 todo el año
                var ini = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], +h[0] + 5, +(h[1] || 0)));
                var fin = new Date(ini.getTime() + 3 * 3600000);
                var f = function (d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
                var esc = function (s) { return String(s || '').replace(/\\/g, '\\\\').replace(/[;,]/g, '\\$&').replace(/\n/g, '\\n'); };
                var url = location.origin + location.pathname;
                var ics = [
                    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//JAC Los Profesionales//Portal//ES',
                    'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
                    'UID:asamblea-' + A.fecha + '@jac-los-profesionales',
                    'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(ini), 'DTEND:' + f(fin),
                    'SUMMARY:' + esc('Asamblea General · JAC Barrio Los Profesionales'),
                    'LOCATION:' + esc(A.lugar),
                    'DESCRIPTION:' + esc('Lleva tu documento de identidad. Información: ' + url + '#asamblea'),
                    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY',
                    'DESCRIPTION:' + esc('Mañana es la Asamblea General de la Junta'), 'END:VALARM',
                    'END:VEVENT', 'END:VCALENDAR'
                ].join('\r\n');
                var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
                var a = el('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'asamblea-jac-los-profesionales.ics';
                document.body.appendChild(a);
                a.click();
                setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
            });
        });
    }

    // Para otras páginas (cartelera) y pruebas
    window.JAC_FECHAS = { corta: corta, larga: larga, plazoDe: plazoDe, siguientePaso: siguientePaso, TIPO_SIG: TIPO_SIG, diasEntre: diasEntre, aFecha: aFecha, aIso: aIso, HOY: HOY };
    window.JAC_CONTEO = conteo;
})();
