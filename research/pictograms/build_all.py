# RSSB pictogram family: one shared scene (materials, lights, camera, render) and one function per object.
# Run: Blender -b --factory-startup --python build_all.py -- <name> <size> <samples> <out.png> [save.blend]
# Names: pension medical mutuelle maternity-leave occupational-hazards ejoheza individuals employers health-facilities
#        salary calendar family shield briefcase house book
import bpy, bmesh, math, sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
NAME = argv[0] if len(argv) > 0 else "pension"
SIZE = int(argv[1]) if len(argv) > 1 else 500
SAMPLES = int(argv[2]) if len(argv) > 2 else 48
OUT = argv[3] if len(argv) > 3 else "/tmp/draft.png"
BLEND = argv[4] if len(argv) > 4 else None

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def srgb(hexs):
    h = hexs.lstrip("#"); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1.0]


# ---------- materials (identical to the approved pension render) ----------
def principled(name):
    mat = bpy.data.materials.new(name); mat.use_nodes = True
    return mat, next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")


def setin(node, names, value):
    for n in names:
        if n in node.inputs:
            node.inputs[n].default_value = value; return True
    return False


GLASS, g = principled("FrostedGlass")
setin(g, ["Base Color"], srgb("#f4f5ff")); setin(g, ["Transmission Weight", "Transmission"], 1.0)
setin(g, ["Roughness"], 0.26); setin(g, ["IOR"], 1.46)
INDIGO, n = principled("Indigo")
setin(n, ["Base Color"], srgb("#3520ee")); setin(n, ["Roughness"], 0.38)
setin(n, ["Coat Weight", "Clearcoat"], 0.25); setin(n, ["Coat Roughness", "Clearcoat Roughness"], 0.2)
PALE, n2 = principled("Pale")
setin(n2, ["Base Color"], srgb("#a59cee")); setin(n2, ["Roughness"], 0.45)
SAND, n3 = principled("Sand")
setin(n3, ["Base Color"], srgb("#4023ff")); setin(n3, ["Roughness"], 0.55)
GLOW, n4 = principled("Glow")
setin(n4, ["Base Color"], srgb("#8fd0ff")); setin(n4, ["Emission Color", "Emission"], srgb("#7fc4ff"))
setin(n4, ["Emission Strength"], 6.0)


# ---------- shared primitives ----------
def smooth(ob):
    for p in ob.data.polygons: p.use_smooth = True


def weighted(ob):
    try:
        m = ob.modifiers.new("wn", "WEIGHTED_NORMAL"); m.keep_sharp = True
    except Exception as e: print("no weighted normal:", e)


def link(name, me):
    ob = bpy.data.objects.new(name, me); scene.collection.objects.link(ob); return ob


def fold(name, mat, alpha_deg=38, R=0.20, arm=1.25, W=0.72, RC=0.22, flip=False, thickness=0.07, N=96, M=14):
    """A sheet folded along Y: a V (flip=False) or a Λ (flip=True). Returns (object, tip height, half span, fold bottom z)."""
    alpha = math.radians(alpha_deg); phi_a = math.pi / 2 - alpha; s_a = R * phi_a; L = s_a + arm; C = R / math.sin(alpha)

    def profile(s):
        a = abs(s); sign = 1 if s >= 0 else -1
        if a <= s_a:
            phi = a / R; x, z = R * math.sin(phi), C - R * math.cos(phi)
        else:
            tx, tz = R * math.sin(phi_a), C - R * math.cos(phi_a)
            x, z = tx + (a - s_a) * math.sin(alpha), tz + (a - s_a) * math.cos(alpha)
        return sign * x, z

    bm = bmesh.new(); cols = []
    for i in range(N + 1):
        s = -L + 2 * L * i / N
        dx = abs(s) - (L - RC)
        ymax = W - (RC - math.sqrt(max(RC * RC - dx * dx, 0.0))) if dx > 0 else W
        x, z = profile(s)
        if flip: z = -z
        cols.append([bm.verts.new((x, -ymax + 2 * ymax * j / M, z)) for j in range(M + 1)])
    for i in range(N):
        for j in range(M):
            bm.faces.new((cols[i][j], cols[i + 1][j], cols[i + 1][j + 1], cols[i][j + 1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = link(name, me); smooth(ob)
    m = ob.modifiers.new("solid", "SOLIDIFY"); m.thickness = thickness; m.offset = 0
    b = ob.modifiers.new("bevel", "BEVEL"); b.width = thickness * 0.42; b.segments = 5; b.limit_method = "ANGLE"; b.angle_limit = math.radians(50)
    ob.data.materials.append(mat)
    return ob, profile(L)[1], profile(L)[0], C - R


def box(name, size, loc, mat, bevel=0.07, seg=8):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    ob = bpy.context.active_object; ob.name = name; ob.scale = size
    bpy.ops.object.transform_apply(scale=True)
    b = ob.modifiers.new("bevel", "BEVEL"); b.width = bevel; b.segments = seg
    smooth(ob); ob.data.materials.append(mat); return ob


def cyl(name, r, h, loc, mat, bevel=0.05, verts=96):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=verts, location=loc)
    ob = bpy.context.active_object; ob.name = name
    b = ob.modifiers.new("bevel", "BEVEL"); b.width = bevel; b.segments = 6; b.limit_method = "ANGLE"; b.angle_limit = math.radians(50)
    smooth(ob); weighted(ob); ob.data.materials.append(mat); return ob


def ball(name, r, loc, mat, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=64, ring_count=32, location=loc)
    ob = bpy.context.active_object; ob.name = name; ob.scale = scale
    smooth(ob); ob.data.materials.append(mat); return ob


def outline(name, pts, depth, loc, mat, bevel=0.06, seg=6):
    """Extrude a 2D outline (x, z) drawn in the XZ plane to a solid of the given depth along Y."""
    bm = bmesh.new(); vs = [bm.verts.new((x, 0, z)) for x, z in pts]; bm.faces.new(vs)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = link(name, me); ob.location = loc
    m = ob.modifiers.new("solid", "SOLIDIFY"); m.thickness = depth; m.offset = 0
    b = ob.modifiers.new("bevel", "BEVEL"); b.width = bevel; b.segments = seg; b.limit_method = "ANGLE"; b.angle_limit = math.radians(40)
    smooth(ob); weighted(ob); ob.data.materials.append(mat); return ob


def cross(name, arm, half, depth, loc, mat, bevel=0.06, seg=6):
    """A plus sign in the XZ plane, built from five quads that share vertices, then given depth along Y."""
    g = [-arm, -half, half, arm]; bm = bmesh.new(); v = {}
    for i, x in enumerate(g):
        for j, z in enumerate(g):
            if (i in (0, 3)) and (j in (0, 3)): continue
            v[(i, j)] = bm.verts.new((x, 0, z))
    for i, j in ((1, 1), (1, 2), (1, 0), (0, 1), (2, 1)):
        bm.faces.new((v[(i, j)], v[(i + 1, j)], v[(i + 1, j + 1)], v[(i, j + 1)]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = link(name, me); ob.location = loc
    m = ob.modifiers.new("solid", "SOLIDIFY"); m.thickness = depth; m.offset = 0
    b = ob.modifiers.new("bevel", "BEVEL"); b.width = bevel; b.segments = seg; b.limit_method = "ANGLE"; b.angle_limit = math.radians(40)
    smooth(ob); weighted(ob); ob.data.materials.append(mat); return ob


def cross_pts(arm, half):
    a, h = arm, half
    return [(-h, a), (h, a), (h, h), (a, h), (a, -h), (h, -h), (h, -a), (-h, -a), (-h, -h), (-a, -h), (-a, h), (-h, h)]


def heart_pts(scale, n=72):
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        x = 16 * math.sin(t) ** 3
        z = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        pts.append((x * scale / 17, (z + 2.5) * scale / 17))
    return pts


def rounded_rect_pts(w, h, r, n=10):
    pts = []
    for cx, cz, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n); pts.append((cx + r * math.cos(a), cz + r * math.sin(a)))
    return pts


# ---------- objects ----------
def pension():
    top, tip, span, c_r = fold("TopGlass", GLASS)
    bot, _, _, _ = fold("BottomIndigo", INDIGO, flip=True)
    gap = -c_r + 0.035 + 0.004
    top.location.z = gap; bot.location.z = -gap
    top_z = tip + gap
    box("CapTop", (span * 2 + 0.2, 0.72 * 2 + 0.12, 0.15), (0, 0, top_z + 0.11), PALE)
    box("CapBottom", (span * 2 + 0.2, 0.72 * 2 + 0.12, 0.15), (0, 0, -(top_z + 0.11)), PALE)
    ball("SandBottom", 0.6, (0, 0, -(top_z + 0.03)), SAND, (1, 1, 0.6))
    ball("SandTop", 0.27, (0, 0, 0.30), SAND, (1, 1, 0.85))
    ball("Bead", 0.06, (0, 0, 0), GLOW)


def medical():
    # an indigo cross standing in front of a frosted glass tile, on a pale base
    outline("Tile", rounded_rect_pts(2.25, 2.25, 0.42), 0.16, (0.0, 0.40, 0.12), GLASS, bevel=0.06)
    cross("Cross", 0.86, 0.30, 0.30, (0.0, -0.02, 0.12), INDIGO, bevel=0.08)
    box("Base", (2.5, 1.4, 0.15), (0, 0.12, -1.16), PALE)


def mutuelle():
    # a house: indigo body, frosted glass roof folded over it, a pale heart on the front, a pale base
    box("Body", (1.7, 1.25, 1.25), (0, 0, -0.45), INDIGO, bevel=0.09)
    roof, tip, span, c_r = fold("Roof", GLASS, alpha_deg=52, R=0.18, arm=1.32, W=0.78, RC=0.2, flip=True, thickness=0.08)
    roof.location.z = 0.2 + c_r + 0.72
    outline("Heart", heart_pts(0.5), 0.2, (0, -0.64, -0.52), PALE, bevel=0.05)
    box("Base", (2.4, 1.6, 0.15), (0, 0, -1.16), PALE)


def maternity_leave():
    # a cradle seen from its long side: indigo basket, frosted glass hood at the head, a pale blanket, two pale rockers
    box("Basket", (2.0, 1.05, 0.78), (0, 0, -0.30), INDIGO, bevel=0.3, seg=12)
    ball("Blanket", 0.5, (0.28, 0, 0.07), PALE, (1.5, 0.85, 0.42))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.62, segments=96, ring_count=48)
    hood = bpy.context.active_object; hood.name = "Hood"
    bm = bmesh.new(); bm.from_mesh(hood.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -0.001 or v.co.x > 0.001], context="VERTS")
    bm.to_mesh(hood.data); bm.free()
    hood.scale = (1.05, 0.84, 1.12); hood.location = (-0.36, 0, 0.06); smooth(hood)
    m = hood.modifiers.new("solid", "SOLIDIFY"); m.thickness = 0.08; m.offset = 0
    b = hood.modifiers.new("bevel", "BEVEL"); b.width = 0.03; b.segments = 4; b.limit_method = "ANGLE"; b.angle_limit = math.radians(50)
    hood.data.materials.append(GLASS)
    for sy in (-0.40, 0.40):
        r, _, _, rc = fold("Rocker", PALE, alpha_deg=60.7, R=2.35, arm=0.05, W=0.075, RC=0.03, thickness=0.14)
        r.name = "Rocker%+.0f" % (sy * 10); r.location = (0, sy, -0.76 - rc)


def occupational_hazards():
    # a hard hat: indigo dome, pale brim that is also its base, a frosted glass ridge running front to back
    from mathutils import Matrix
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, segments=96, ring_count=48)
    dome = bpy.context.active_object; dome.name = "Dome"
    bm = bmesh.new(); bm.from_mesh(dome.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -0.001], context="VERTS")
    bm.to_mesh(dome.data); bm.free()
    dome.scale = (1.0, 1.12, 1.0); dome.location.z = -0.42; smooth(dome); dome.data.materials.append(INDIGO)
    brim = cyl("Brim", 1.0, 0.15, (0, -0.2, -0.47), PALE, bevel=0.07); brim.scale = (1.24, 1.5, 1.0)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, segments=96, ring_count=48)
    ridge = bpy.context.active_object; ridge.name = "Ridge"
    bm = bmesh.new(); bm.from_mesh(ridge.data)
    bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi / 2, 3, "Y"))  # poles on X: clean band edges
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -0.001 or abs(v.co.x) > 0.2], context="VERTS")
    bm.to_mesh(ridge.data); bm.free()
    ridge.scale = (1.0, 1.13, 1.01); ridge.location.z = -0.42; smooth(ridge)
    m = ridge.modifiers.new("solid", "SOLIDIFY"); m.thickness = 0.13; m.offset = 1
    b = ridge.modifiers.new("bevel", "BEVEL"); b.width = 0.045; b.segments = 5; b.limit_method = "ANGLE"; b.angle_limit = math.radians(50)
    ridge.data.materials.append(GLASS)


def ejoheza():
    # a seedling growing out of a stack of coins: indigo and pale coins, a pale stem, two frosted glass leaves
    for i, (mat, dx) in enumerate(((INDIGO, 0.0), (PALE, 0.07), (INDIGO, -0.05))):
        cyl("Coin%d" % i, 0.92, 0.24, (dx, 0, -1.05 + i * 0.27), mat, bevel=0.07)
    cyl("Stem", 0.075, 1.0, (-0.02, 0, 0.02), PALE, bevel=0.03, verts=32)
    leaves, tip, span, c_r = fold("Leaves", GLASS, alpha_deg=46, R=0.16, arm=0.95, W=0.42, RC=0.4, thickness=0.07)
    leaves.location.z = 0.42 - c_r
    ball("Bead", 0.075, (-0.02, 0, 0.47), GLOW)
    ball("Seed", 0.2, (-0.02, 0, -0.36), SAND, (1, 1, 0.55))


def individuals():
    # a person: indigo head and shoulders in front of a frosted glass card, on a pale base
    outline("Card", rounded_rect_pts(2.0, 2.35, 0.42), 0.14, (0.0, 0.42, 0.02), GLASS, bevel=0.05)
    ball("Head", 0.46, (0, -0.05, 0.52), SAND)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, segments=96, ring_count=48)
    sh = bpy.context.active_object; sh.name = "Shoulders"
    bm = bmesh.new(); bm.from_mesh(sh.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -0.001], context="VERTS")
    bm.to_mesh(sh.data); bm.free()
    sh.scale = (0.86, 0.5, 0.92); sh.location = (0, -0.05, -1.12); smooth(sh); sh.data.materials.append(INDIGO)
    box("Base", (2.4, 1.45, 0.15), (0, 0.1, -1.2), PALE)


def employers():
    # an office: a tall indigo tower with a pale roof, a frosted glass wing in front, a low pale block, on a pale base
    box("Tower", (0.95, 0.95, 2.1), (-0.42, 0.22, -0.05), INDIGO, bevel=0.08)
    box("Roof", (1.08, 1.08, 0.13), (-0.42, 0.22, 1.07), PALE, bevel=0.05)
    box("Wing", (0.9, 0.6, 1.35), (0.5, 0.0, -0.43), GLASS, bevel=0.08)
    box("Porch", (0.62, 0.5, 0.5), (-0.2, -0.52, -0.85), PALE, bevel=0.06)
    box("Base", (2.45, 1.75, 0.15), (0, 0, -1.18), PALE)


def health_facilities():
    # a clinic: a wide indigo block with a pale cross on its front, a frosted glass upper storey, on a pale base
    box("Body", (2.0, 1.2, 1.2), (0, 0, -0.5), INDIGO, bevel=0.09)
    box("Roof", (2.14, 1.34, 0.12), (0, 0, 0.16), PALE, bevel=0.05)
    box("Upper", (1.05, 0.9, 0.8), (-0.38, 0.0, 0.62), GLASS, bevel=0.08)
    cross("Cross", 0.38, 0.135, 0.16, (0.42, -0.62, -0.48), PALE, bevel=0.04)
    box("Base", (2.5, 1.65, 0.15), (0, 0, -1.18), PALE)



# ---------- story objects (9 Dec 2026): the same family, for chapters inside scheme pages ----------
def dome(name, scale, loc, mat):
    """The top half of a sphere, scaled: shoulders and bodies."""
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, segments=96, ring_count=48)
    ob = bpy.context.active_object; ob.name = name
    bm = bmesh.new(); bm.from_mesh(ob.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -0.001], context="VERTS")
    bm.to_mesh(ob.data); bm.free()
    ob.scale = scale; ob.location = loc; smooth(ob); ob.data.materials.append(mat); return ob


def salary():
    # a payslip: a frosted glass sheet with indigo and pale lines, a stack of coins in front, on a pale base
    outline("Sheet", rounded_rect_pts(1.7, 2.25, 0.28), 0.12, (-0.28, 0.38, 0.04), GLASS, bevel=0.05)
    box("Line1", (1.05, 0.07, 0.17), (-0.36, 0.27, 0.66), INDIGO, bevel=0.05)
    box("Line2", (0.7, 0.07, 0.17), (-0.53, 0.27, 0.3), PALE, bevel=0.05)
    box("Line3", (0.9, 0.07, 0.17), (-0.43, 0.27, -0.06), PALE, bevel=0.05)
    for i, mat in enumerate((INDIGO, PALE, INDIGO, PALE)):
        cyl("Coin%d" % i, 0.5, 0.2, (0.62 + (0.03 if i % 2 else 0), -0.3, -0.98 + i * 0.215), mat, bevel=0.06)
    box("Base", (2.5, 1.6, 0.15), (0, 0, -1.16), PALE)


def calendar():
    # a desk calendar: an indigo header with two pale rings, a frosted glass page with a grid of days, the first one lit
    box("Page", (1.9, 0.42, 1.55), (0, 0.15, -0.31), GLASS, bevel=0.1)
    box("Header", (1.96, 0.5, 0.5), (0, 0.15, 0.71), INDIGO, bevel=0.12, seg=10)
    for x in (-0.48, 0.48):
        cyl("Ring%+.0f" % (x * 10), 0.085, 0.42, (x, 0.15, 1.02), PALE, bevel=0.03, verts=32)
    for r, z in enumerate((0.12, -0.28, -0.68)):
        for c, x in enumerate((-0.55, 0.0, 0.55)):
            mat = GLOW if (r, c) == (0, 0) else (INDIGO if (r + c) % 2 == 0 else PALE)
            box("Day%d%d" % (r, c), (0.36, 0.08, 0.26), (x, -0.08, z), mat, bevel=0.05)
    box("Base", (2.4, 1.4, 0.15), (0, 0.1, -1.16), PALE)


def family():
    # two adults and a child in front of a frosted glass heart, on a pale base
    outline("Heart", heart_pts(1.25), 0.16, (0.0, 0.62, -0.55), GLASS, bevel=0.05)
    ball("HeadA", 0.31, (-0.66, 0.0, 0.2), SAND)
    dome("BodyA", (0.58, 0.42, 0.72), (-0.66, 0.0, -1.09), INDIGO)
    ball("HeadB", 0.3, (0.66, 0.0, 0.16), SAND)
    dome("BodyB", (0.56, 0.42, 0.68), (0.66, 0.0, -1.09), INDIGO)
    ball("HeadC", 0.22, (0.0, -0.5, -0.36), INDIGO)
    dome("BodyC", (0.4, 0.3, 0.46), (0.0, -0.5, -1.09), PALE)
    box("Base", (2.8, 1.7, 0.15), (0, 0.05, -1.16), PALE)


def shield_pts(w=0.95, top=0.95, bottom=1.15, r=0.22, n=24):
    """A shield in the XZ plane: flat top with rounded corners, sides curving down to a point."""
    right = [(0.0, top)]
    for i in range(n + 1):
        a = math.radians(90 * i / n); right.append((w - r + r * math.sin(a), top - r + r * math.cos(a)))
    p0, c, p1 = (w, top - r), (w, -bottom * 0.55), (0.0, -bottom)
    for i in range(1, n + 1):
        t = i / n
        right.append(((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]))
    return right + [(-x, z) for x, z in reversed(right[1:-1])]


def tick_pts(v=(-0.12, -0.3), short=(-0.5, 0.06), long=(0.56, 0.44), t=0.26):
    """A tick as one outline: two strokes of width t from the corner v, mitred at v, square at the ends."""
    def unit(p, q):
        dx, dz = q[0] - p[0], q[1] - p[1]; l = math.hypot(dx, dz); return dx / l, dz / l
    def off(p, d, s):  # p moved by s along the left normal of direction d
        return p[0] - d[1] * s, p[1] + d[0] * s
    def meet(p1, d1, p2, d2):
        den = d1[0] * d2[1] - d1[1] * d2[0]; u = ((p2[0] - p1[0]) * d2[1] - (p2[1] - p1[1]) * d2[0]) / den
        return p1[0] + d1[0] * u, p1[1] + d1[1] * u
    d1 = unit(short, v); d2 = unit(v, long); h = t / 2
    a1, b1 = off(short, d1, h), off(short, d1, -h)
    a2, b2 = off(long, d2, h), off(long, d2, -h)
    upper = meet(a1, d1, a2, d2); lower = meet(b1, d1, b2, d2)
    return [a1, upper, a2, b2, lower, b1]


def shield():
    # a frosted glass shield with an indigo tick in front, on a pale base
    outline("Shield", shield_pts(), 0.22, (0, 0.25, 0.05), GLASS, bevel=0.07)
    outline("Tick", tick_pts(), 0.2, (0, -0.02, 0.02), INDIGO, bevel=0.07)
    box("Base", (2.3, 1.4, 0.15), (0, 0.1, -1.16), PALE)


def briefcase():
    # a briefcase: an indigo case under a frosted glass lid, a pale handle, a lit clasp
    box("Case", (2.1, 0.8, 1.05), (0, 0, -0.58), INDIGO, bevel=0.15, seg=10)
    box("Lid", (2.12, 0.82, 0.46), (0, 0, 0.12), GLASS, bevel=0.12, seg=8)
    for x in (-0.36, 0.36):
        box("Post%+.0f" % (x * 10), (0.12, 0.2, 0.34), (x, 0, 0.5), PALE, bevel=0.04)
    box("Grip", (0.86, 0.22, 0.13), (0, 0, 0.68), PALE, bevel=0.06)
    box("Clasp", (0.34, 0.1, 0.2), (0, -0.43, -0.08), PALE, bevel=0.04)
    ball("Light", 0.06, (0, -0.49, -0.08), GLOW)
    box("Base", (2.5, 1.4, 0.15), (0, 0, -1.16), PALE)

def house():
    # a plain house (EjoHeza's housing goal, 9 Dec 2026): an indigo body under a frosted glass roof, a pale
    # door and one lit window on its front, a pale base. No heart: that is the Mutuelle object.
    box("Body", (1.7, 1.25, 1.25), (0, 0, -0.45), INDIGO, bevel=0.09)
    roof, tip, span, c_r = fold("Roof", GLASS, alpha_deg=52, R=0.18, arm=1.32, W=0.78, RC=0.2, flip=True, thickness=0.08)
    roof.location.z = 0.2 + c_r + 0.72
    box("Door", (0.42, 0.1, 0.72), (-0.34, -0.62, -0.72), PALE, bevel=0.05)
    box("Window", (0.38, 0.08, 0.34), (0.38, -0.63, -0.42), GLOW, bevel=0.05)
    box("Base", (2.4, 1.6, 0.15), (0, 0, -1.16), PALE)


def book_at(name, size, loc, yaw_deg, cover, pages):
    """A closed book lying flat: two cover boards and a spine at the back (+Y), the page block between them
    showing at the front and the sides."""
    from mathutils import Matrix
    w, d, t = size; c = 0.07
    parts = [
        box(name + "Lower", (w, d, c), (0, 0, -t / 2 + c / 2), cover, bevel=0.03, seg=4),
        box(name + "Upper", (w, d, c), (0, 0, t / 2 - c / 2), cover, bevel=0.03, seg=4),
        box(name + "Spine", (w, c * 1.6, t), (0, d / 2 - c * 0.8, 0), cover, bevel=0.035, seg=6),
        box(name + "Pages", (w - 0.12, d - 0.12, t - 2 * c + 0.01), (0, -0.02, 0), pages, bevel=0.02, seg=3),
    ]
    rot = Matrix.Rotation(math.radians(yaw_deg), 4, "Z")
    for ob in parts:
        ob.matrix_world = Matrix.Translation(Vector(loc)) @ rot @ ob.matrix_world
    return parts


def book():
    # a stack of three closed books (EjoHeza's education goal, 9 Dec 2026), each turned a little: an indigo
    # one, a frosted glass one, an indigo one on top with a lit ribbon over its front edge, on a pale base
    book_at("BookA", (2.0, 1.35, 0.46), (0, 0, -0.855), 0, INDIGO, PALE)
    book_at("BookB", (1.8, 1.22, 0.42), (0.06, -0.02, -0.41), -12, GLASS, PALE)
    book_at("BookC", (1.7, 1.15, 0.4), (-0.04, 0.0, 0.0), 7, INDIGO, PALE)
    box("Ribbon", (0.13, 0.05, 0.42), (0.36, -0.6, -0.12), GLOW, bevel=0.02)
    box("Base", (2.5, 1.6, 0.15), (0, 0, -1.16), PALE)


BUILDERS = {
    "pension": pension, "medical": medical, "mutuelle": mutuelle, "maternity-leave": maternity_leave,
    "occupational-hazards": occupational_hazards, "ejoheza": ejoheza, "individuals": individuals,
    "employers": employers, "health-facilities": health_facilities,
    "salary": salary, "calendar": calendar, "family": family, "shield": shield, "briefcase": briefcase,
    "house": house, "book": book,
}
# yaw of the three-quarter view per object (pension's 38 is the default)
YAW = {"shield": 24, "calendar": 30, "salary": 30, "maternity-leave": 22, "occupational-hazards": 30, "medical": 26, "health-facilities": 32, "mutuelle": 34, "individuals": 28, "house": 34, "book": 30}

BUILDERS[NAME]()

# ---------- shared staging: group, turn, camera, lights, world, render ----------
root = bpy.data.objects.new("Pictogram", None); scene.collection.objects.link(root)
for ob in list(scene.collection.objects):
    if ob is not root and ob.type == "MESH": ob.parent = root
root.rotation_euler = (math.radians(-6), math.radians(8), math.radians(YAW.get(NAME, 38)))

cam_data = bpy.data.cameras.new("Cam"); cam_data.lens = 90
cam = bpy.data.objects.new("Cam", cam_data); scene.collection.objects.link(cam); scene.camera = cam
target = Vector((0, 0, 0.0)); dist = 10.2; elev = math.radians(20)
cam.location = target + Vector((0, -dist * math.cos(elev), dist * math.sin(elev)))
cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
scene.render.resolution_x = SIZE; scene.render.resolution_y = SIZE; scene.render.resolution_percentage = 100


def frame_extent():
    """Measured, not assumed: the object's bounds in the camera frame (0..1), from evaluated meshes."""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    xs, ys = [], []
    for ob in scene.collection.objects:
        if ob.type != "MESH": continue
        ev = ob.evaluated_get(dg); me = ev.to_mesh()
        for v in me.vertices:
            co = world_to_camera_view(scene, cam, ev.matrix_world @ v.co); xs.append(co.x); ys.append(co.y)
        ev.to_mesh_clear()
    return min(xs), max(xs), min(ys), max(ys)


# Measured on the approved pension render: 0.645 wide, 0.723 tall, centred at (0.505, 0.468) of the frame.
# Every other object is scaled and centred to the same footprint (largest side 0.72 of the frame).
TARGET = 0.72
if NAME != "pension":
    for _ in range(3):
        x0, x1, y0, y1 = frame_extent()
        k = TARGET / max(x1 - x0, y1 - y0)
        root.scale = root.scale * k
        x0, x1, y0, y1 = frame_extent()
        # move in the camera plane so the bounds are centred
        right = cam.matrix_world.to_quaternion() @ Vector((1, 0, 0)); up = cam.matrix_world.to_quaternion() @ Vector((0, 1, 0))
        view_w = 2 * dist * math.tan(cam_data.angle / 2)
        root.location += right * ((0.5 - (x0 + x1) / 2) * view_w) + up * ((0.47 - (y0 + y1) / 2) * view_w)
x0, x1, y0, y1 = frame_extent()
print("EXTENT %s w=%.3f h=%.3f cx=%.3f cy=%.3f" % (NAME, x1 - x0, y1 - y0, (x0 + x1) / 2, (y0 + y1) / 2))


def area(name, loc, power, size, color=(1, 1, 1)):
    ld = bpy.data.lights.new(name, "AREA"); ld.energy = power; ld.size = size; ld.color = color
    ob = bpy.data.objects.new(name, ld); scene.collection.objects.link(ob); ob.location = loc
    ob.rotation_euler = (target - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return ob


area("Key", (-4.0, -4.5, 6.0), 1000, 5.0)
area("Fill", (5.0, -3.0, 1.5), 200, 4.0, (0.85, 0.9, 1.0))
area("Rim", (2.0, 5.0, 4.0), 1300, 3.0, (0.75, 0.85, 1.0))
area("Under", (0.0, -3.0, -4.0), 200, 4.0, (0.7, 0.75, 1.0))

world = bpy.data.worlds.new("World"); scene.world = world; world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value = (0.86, 0.88, 1.0, 1.0)
nt = world.node_tree; lp = nt.nodes.new("ShaderNodeLightPath"); mx = nt.nodes.new("ShaderNodeMix")
mx.data_type = "FLOAT"; mx.inputs["A"].default_value = 0.62; mx.inputs["B"].default_value = 1.5
nt.links.new(lp.outputs["Is Transmission Ray"], mx.inputs["Factor"]); nt.links.new(mx.outputs["Result"], bg.inputs[1])

scene.render.engine = "CYCLES"
scene.cycles.samples = SAMPLES
try: scene.cycles.use_denoising = True
except Exception: pass
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"; prefs.get_devices()
    for d in prefs.devices: d.use = True
    scene.cycles.device = "GPU"
except Exception as e: print("GPU not set:", e)
scene.cycles.max_bounces = 10; scene.cycles.transmission_bounces = 10; scene.cycles.glossy_bounces = 6
scene.cycles.caustics_refractive = False; scene.cycles.caustics_reflective = False
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"; scene.render.image_settings.color_mode = "RGBA"
try: scene.view_settings.view_transform = "Standard"
except TypeError as e: print(e)
try: scene.view_settings.look = "None"
except TypeError: pass
scene.render.filepath = OUT
if BLEND: bpy.ops.wm.save_as_mainfile(filepath=BLEND)
bpy.ops.render.render(write_still=True)
print("RENDERED", OUT)
