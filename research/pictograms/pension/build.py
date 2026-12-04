# Pension hourglass pictogram: two folded sheets (frosted glass V over indigo Λ) between two caps.
# Run: Blender -b --factory-startup --python build.py -- <size> <samples> <out.png> [save.blend]
import bpy, bmesh, math, sys
from mathutils import Vector
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
SIZE = int(argv[0]) if len(argv) > 0 else 500
SAMPLES = int(argv[1]) if len(argv) > 1 else 48
OUT = argv[2] if len(argv) > 2 else "/tmp/draft.png"
BLEND = argv[3] if len(argv) > 3 else None

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def srgb(hexs):
    h = hexs.lstrip("#"); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1.0]

ALPHA = math.radians(38)   # half-angle of the fold, from vertical
R = 0.20                   # fold radius
ARM = 1.25                 # arm length past the fold
W = 0.72                   # half depth of a sheet
RC = 0.22                  # corner radius of a sheet
PHI_A = math.pi / 2 - ALPHA
S_A = R * PHI_A
L = S_A + ARM
C = R / math.sin(ALPHA)

def profile(s):
    a = abs(s); sign = 1 if s >= 0 else -1
    if a <= S_A:
        phi = a / R
        x, z = R * math.sin(phi), C - R * math.cos(phi)
    else:
        tx, tz = R * math.sin(PHI_A), C - R * math.cos(PHI_A)
        x, z = tx + (a - S_A) * math.sin(ALPHA), tz + (a - S_A) * math.cos(ALPHA)
    return sign * x, z

def sheet(name, flip, thickness=0.07, N=96, M=14):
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
    ob = bpy.data.objects.new(name, me); scene.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = True
    m = ob.modifiers.new("solid", "SOLIDIFY"); m.thickness = thickness; m.offset = 0
    b = ob.modifiers.new("bevel", "BEVEL"); b.width = thickness * 0.42; b.segments = 5; b.limit_method = "ANGLE"; b.angle_limit = math.radians(50)
    return ob

def principled(name):
    mat = bpy.data.materials.new(name); mat.use_nodes = True
    return mat, next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")

def setin(node, names, value):
    for n in names:
        if n in node.inputs:
            node.inputs[n].default_value = value; return True
    return False

glass, g = principled("FrostedGlass")
setin(g, ["Base Color"], srgb("#f4f5ff"))
setin(g, ["Transmission Weight", "Transmission"], 1.0)
setin(g, ["Roughness"], 0.26)
setin(g, ["IOR"], 1.46)

indigo, n = principled("Indigo")
setin(n, ["Base Color"], srgb("#3520ee"))
setin(n, ["Roughness"], 0.38)
setin(n, ["Coat Weight", "Clearcoat"], 0.25)
setin(n, ["Coat Roughness", "Clearcoat Roughness"], 0.2)

pale, n2 = principled("Pale")
setin(n2, ["Base Color"], srgb("#a59cee"))
setin(n2, ["Roughness"], 0.45)

sand, n3 = principled("Sand")
setin(n3, ["Base Color"], srgb("#4023ff"))
setin(n3, ["Roughness"], 0.55)

glow, n4 = principled("Glow")
setin(n4, ["Base Color"], srgb("#8fd0ff"))
setin(n4, ["Emission Color", "Emission"], srgb("#7fc4ff"))
setin(n4, ["Emission Strength"], 6.0)

top = sheet("TopGlass", False); top.data.materials.append(glass)
bot = sheet("BottomIndigo", True); bot.data.materials.append(indigo)
GAP = -(C - R) + 0.035 + 0.004
top.location.z = GAP; bot.location.z = -GAP

top_z = profile(L)[1] + GAP
span = profile(L)[0]

def slab(name, z, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, z))
    ob = bpy.context.active_object; ob.name = name
    ob.scale = (span * 2 + 0.2, W * 2 + 0.12, 0.15)
    bpy.ops.object.transform_apply(scale=True)
    b = ob.modifiers.new("bevel", "BEVEL"); b.width = 0.07; b.segments = 8
    for p in ob.data.polygons: p.use_smooth = True
    ob.data.materials.append(mat); return ob

slab("CapTop", top_z + 0.11, pale)
slab("CapBottom", -(top_z + 0.11), pale)

def dome(name, loc, r, squash, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=48, ring_count=24, location=loc)
    ob = bpy.context.active_object; ob.name = name; ob.scale.z = squash
    for p in ob.data.polygons: p.use_smooth = True
    ob.data.materials.append(mat); return ob

dome("SandBottom", (0, 0, -(top_z + 0.03)), 0.6, 0.6, sand)   # the saved pile, under the indigo fold
dome("SandTop", (0, 0, 0.30), 0.27, 0.85, sand)     # what is left, seen through the glass
dome("Bead", (0, -0.0, 0), 0.06, 1.0, glow)                           # the grain at the neck

# group and turn for a three-quarter view
root = bpy.data.objects.new("Hourglass", None); scene.collection.objects.link(root)
for ob in list(scene.collection.objects):
    if ob is not root and ob.type == "MESH": ob.parent = root
root.rotation_euler = (math.radians(-6), math.radians(8), math.radians(38))

cam_data = bpy.data.cameras.new("Cam"); cam_data.lens = 90
cam = bpy.data.objects.new("Cam", cam_data); scene.collection.objects.link(cam); scene.camera = cam
target = Vector((0, 0, 0.0)); dist = 10.2; elev = math.radians(20)
cam.location = target + Vector((0, -dist * math.cos(elev), dist * math.sin(elev)))
cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()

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
# glass sees a brighter sky than the solid parts do, so the frosted sheet reads luminous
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
scene.render.resolution_x = SIZE; scene.render.resolution_y = SIZE; scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"; scene.render.image_settings.color_mode = "RGBA"
try: scene.view_settings.view_transform = "Standard"
except TypeError as e: print(e)
try: scene.view_settings.look = "None"
except TypeError: pass
scene.render.filepath = OUT
if BLEND: bpy.ops.wm.save_as_mainfile(filepath=BLEND)
bpy.ops.render.render(write_still=True)
print("RENDERED", OUT)
