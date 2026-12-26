"""Troca só alguns trechos do vídeo sem som, sem renderizar tudo de novo. Rodar de dentro de vN.
python ../remendo.py <mudo.mp4> inicio,fim,volta ...   (quadros: renderiza inicio..fim e volta ao vídeo antigo no quadro "volta")"""
import subprocess, sys, os
m, segs = sys.argv[1], [tuple(map(int, a.split(','))) for a in sys.argv[2:]]
os.makedirs('.work', exist_ok=True)
for k in range(0, len(segs), 4):
    ps = [(i, subprocess.Popen(['node', 'render.mjs', 'video', f'.work/r{i}.mp4', '30', str(a/30), str(b/30 + 1e-4)], stdout=open(f'.work/r{i}.log', 'w'), stderr=subprocess.STDOUT)) for i, (a, b, _) in list(enumerate(segs))[k:k+4]]
    for i, p in ps:
        if p.wait(): sys.exit(f'trecho {i} falhou: .work/r{i}.log')
n = lambda f: int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip().strip(','))
for i, (a, b, _) in enumerate(segs): assert n(f'.work/r{i}.mp4') == b - a, (i, n(f'.work/r{i}.mp4'), b - a)
T, fs, ls, pos = n(m), [], [], 0
def velho(a, b):
    if b > a: fs.append(f'[0:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[o{a}]'); ls.append(f'[o{a}]')
desl = 0
for i, (a, b, v) in enumerate(segs): velho(pos, a - desl); ls.append(f'[{i+1}:v]'); pos = v; desl = b - v
velho(pos, T)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', m, *[x for i in range(len(segs)) for x in ('-i', f'.work/r{i}.mp4')], '-filter_complex', ';'.join(fs) + ';' + ''.join(ls) + f'concat=n={len(ls)}:v=1[v]', '-map', '[v]', '-r', '30', '-c:v', 'libx264', '-preset', 'fast', '-crf', '14', '-pix_fmt', 'yuv420p', '.work/novo.mp4'], check=True)
os.replace('.work/novo.mp4', m); print(m, n(m), 'quadros')
