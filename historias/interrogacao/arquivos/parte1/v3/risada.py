# Gera tmp/risada.wav (plateia rindo) e tmp/risada1.wav (uma risada so) com varias vozes sintetizadas do edge-tts sobrepostas.
import asyncio, subprocess, os, edge_tts
os.chdir(os.path.dirname(os.path.abspath(__file__))); os.makedirs('tmp/ris', exist_ok=True)
V = ['pt-BR-AntonioNeural', 'pt-BR-FranciscaNeural', 'pt-BR-ThalitaMultilingualNeural', 'pt-PT-DuarteNeural', 'pt-PT-RaquelNeural', 'es-MX-JorgeNeural', 'es-MX-DaliaNeural', 'es-ES-AlvaroNeural']
T = ['Hahahahaha! Hahahaha!', 'Ha ha ha ha! Ahahahaha!', 'Ahahaha! Hahahaha! Ai ai!']
async def um(i, v, t):
    await edge_tts.Communicate(t, v, rate=['+10%', '+25%', '+0%'][i % 3], pitch=['+30Hz', '+55Hz', '+10Hz', '+70Hz'][i % 4]).save(f'tmp/ris/{i}.mp3')
async def main():
    r = await asyncio.gather(*[um(i, V[i % 8], T[i % 3]) for i in range(9)], return_exceptions=True)
    print([type(x).__name__ for x in r if x])
asyncio.run(main())
ok = [i for i in range(9) if os.path.exists(f'tmp/ris/{i}.mp3') and os.path.getsize(f'tmp/ris/{i}.mp3') > 1000]
ent = sum([['-stream_loop', '4', '-i', f'tmp/ris/{i}.mp3'] for i in ok], [])
f = ''.join(f'[{n}:a]silenceremove=stop_periods=-1:stop_duration=0.12:stop_threshold=-38dB,atempo={1 + (n % 5) * .05:.2f},adelay={n * 90}|{n * 90},pan=stereo|c0={.35 + .3 * (n % 3)}*c0|c1={.95 - .3 * (n % 3)}*c0[a{n}];' for n in range(len(ok)))
f += ''.join(f'[a{n}]' for n in range(len(ok))) + f'amix=inputs={len(ok)}:normalize=0,aecho=0.8:0.5:60|140:0.25|0.15,loudnorm=I=-20:TP=-3,atrim=0:12,aresample=48000[o]'
subprocess.run(['ffmpeg', '-y', '-v', 'error', *ent, '-filter_complex', f, '-map', '[o]', 'tmp/risada.wav'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'tmp/ris/{ok[3]}.mp3', '-af', 'silenceremove=start_periods=1:start_threshold=-40dB,loudnorm=I=-20:TP=-3,aresample=48000,atrim=0:1.4,afade=t=out:st=1.1:d=0.3', '-ac', '2', 'tmp/risada1.wav'], check=True)
