"""Converte o shapefile geoBoundaries CGAZ ADM0 em GeoJSON simplificado para o mapa do site.
Leitura de .shp/.dbf feita aqui mesmo (sem GDAL). Uso: python shp_para_geojson.py <base sem extensão> <saida.json>"""
import json, struct, sys
import numpy as np

base, saida = sys.argv[1], sys.argv[2]
TOL = 0.08          # graus: tolerância do Douglas-Peucker
MIN_ANEL = 0.2      # graus: anéis menores que isso (ilhotas) são descartados

def ler_dbf(caminho):
    with open(caminho, "rb") as f:
        dados = f.read()
    n, cab, tam = struct.unpack("<IHH", dados[4:12])
    campos, pos = [], 32
    while dados[pos] != 0x0D:
        nome = dados[pos:pos+11].split(b"\0")[0].decode()
        campos.append((nome, dados[pos+16]))
        pos += 32
    regs = []
    for i in range(n):
        r = dados[cab + i*tam + 1: cab + (i+1)*tam]
        p, reg = 0, {}
        for nome, larg in campos:
            reg[nome] = r[p:p+larg].decode("utf-8", "replace").strip(); p += larg
        regs.append(reg)
    return regs

def dp(pts, tol):
    n = len(pts)
    if n < 3: return pts
    manter = np.zeros(n, bool); manter[0] = manter[-1] = True
    pilha = [(0, n - 1)]
    while pilha:
        a, b = pilha.pop()
        if b - a < 2: continue
        seg = pts[a+1:b]; p0, p1 = pts[a], pts[b]
        d = p1 - p0; L = np.hypot(*d)
        if L == 0: dist = np.hypot(*(seg - p0).T)
        else: dist = np.abs(d[0]*(seg[:,1]-p0[1]) - d[1]*(seg[:,0]-p0[0])) / L
        k = int(np.argmax(dist))
        if dist[k] > tol:
            m = a + 1 + k; manter[m] = True; pilha += [(a, m), (m, b)]
    return pts[manter]

def area(r):
    x, y = r[:,0], r[:,1]
    return 0.5 * np.sum(x[:-1]*y[1:] - x[1:]*y[:-1])

regs = ler_dbf(base + ".dbf")
feats = []
with open(base + ".shp", "rb") as f:
    f.seek(100); i = 0
    while True:
        cab = f.read(8)
        if len(cab) < 8: break
        _, tam = struct.unpack(">ii", cab)
        conteudo = f.read(tam * 2)
        reg = regs[i]; i += 1
        tipo = struct.unpack("<i", conteudo[:4])[0]
        if tipo == 0: continue
        npart, npts = struct.unpack("<ii", conteudo[36:44])
        partes = list(struct.unpack(f"<{npart}i", conteudo[44:44+4*npart])) + [npts]
        xy = np.frombuffer(conteudo, "<f8", npts*2, 44+4*npart).reshape(-1, 2)
        iso = reg.get("shapeGroup", "")
        if iso == "ATA": continue
        aneis = []
        for a, b in zip(partes, partes[1:]):
            r = xy[a:b]
            w, h = r.max(0) - r.min(0)
            if max(w, h) < MIN_ANEL: continue
            s = dp(r, TOL)
            if len(s) < 4: continue
            s = np.round(s, 2)
            s = s[np.r_[True, np.any(np.diff(s, axis=0) != 0, axis=1)]]
            if len(s) < 4: continue
            if not np.array_equal(s[0], s[-1]): s = np.vstack([s, s[:1]])
            aneis.append(s)
        if not aneis: continue
        # Shapefile: anel externo no sentido horário, buracos anti-horário (o mesmo que o d3-geo espera).
        poligonos = []
        for r in aneis:
            if area(r) < 0: poligonos.append([r.tolist()])
            elif poligonos: poligonos[-1].append(r.tolist())
        if not poligonos: continue
        feats.append({"type": "Feature", "id": iso, "properties": {"nome": reg.get("shapeName", "")},
                      "geometry": {"type": "MultiPolygon", "coordinates": poligonos}})

with open(saida, "w") as f:
    json.dump({"type": "FeatureCollection",
               "fonte": "geoBoundaries CGAZ ADM0 (www.geoboundaries.org), CC BY 4.0; simplificado para o uminternauta",
               "features": feats}, f, separators=(",", ":"))
print(len(feats), "países;", sum(len(r) for ft in feats for p in ft["geometry"]["coordinates"] for r in p), "pontos")
