"""Mixagem com as músicas de ../musicas (rodar de dentro de vN, depois do trilha.py com MUSICA_REAL=1 e da mixagem sem música).
uso: python musicas.py 1|2   -> mix.wav em estéreo = .work/sm/mix.wav (voz e efeitos) + piadas sonoras + músicas abaixando na fala"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np
SR = 48000; PASTA = Path(__file__).resolve().parent.parent / 'musicas'
tl = json.load(open('timeline.json', encoding='utf-8')); L = tl['linhas']; M = json.load(open('marcas.json')); TOT = M['TOT']; N = int(TOT*SR)
S = lambda n: L[n-1]['s']
E = lambda n: L[n-1]['e']
def W(n, p):
    lim = lambda x: ''.join(c for c in x.lower() if c.isalnum())
    return next(w['t'] for w in L[n-1]['w'] if lim(w['w']).startswith(lim(p)))
def abre(f, *flt):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), *flt, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, dtype='<f4').reshape(-1, 2).copy()
# velocidade do ICEWHORE levada à grade dos cortes (60/B bpm); as outras ficam como são
VEL = {'byebye': (60/M['B']) / 174.4}; som = {}
def musica(n):
    if n not in som:
        v = VEL.get(n, 1); x = abre(PASTA / f'{n}.mp3', '-af', f'aresample=48000,asetrate={round(48000*v)}'); x = filtra(x, lambda q: 1 - .38/(1 + (q/120)**4)); c = filtra(x, celular); alto = c[np.abs(x).max(1) > .05]
        som[n] = x * (.16 / np.sqrt(np.mean(alto**2)))
    return som[n]
mus = np.zeros((N, 2))
def filtra(x, curva): return np.fft.irfft(np.fft.rfft(x, axis=0) * curva(np.fft.rfftfreq(len(x), 1/SR))[:, None], len(x), axis=0)
celular = lambda q: (q > 250) & (q < 9000)      # o que o alto-falante do celular toca de verdade: o volume é acertado por aqui
def toca(n, a, b, no, em, g=1., ent=.02, sai=.12, lp=None):
    """toca a música n de a até b do vídeo, com o segundo `no` da música caindo no segundo `em` do vídeo"""
    x = musica(n); ini = no / VEL.get(n, 1) - (em - a); i0 = int(ini*SR); ia = int(max(0, a)*SR); k = min(int((b - max(0, a))*SR), N - ia, len(x) - i0)
    assert ini >= 0 and k > 0, (n, a, b, ini)
    y = x[i0:i0+k].copy(); e, s = int(ent*SR), int(sai*SR); y[:e] *= np.linspace(0, 1, e)[:, None]; y[-s:] *= np.linspace(1, 0, s)[:, None]
    if lp: F = np.fft.rfft(y, axis=0); q = np.fft.rfftfreq(len(y), 1/SR); y = np.fft.irfft(F / (1 + (q/lp)**4)[:, None], len(y), axis=0)
    mus[ia:ia+k] += g*y; print(f'{n:9s} {a:6.2f}-{b:6.2f}  música {ini:6.2f}-{ini+b-a:6.2f}  g {g}')
def derrete(a, d=1.4):
    x = mus[int((a-1)*SR):int(a*SR)].copy(); i = np.cumsum(np.linspace(1, .15, int(d*SR))); i = i[i < len(x)-1]; k = np.arange(len(x)); ia = int(a*SR)
    y = np.stack([np.interp(i, k, x[:, c]) for c in (0, 1)], 1) * np.linspace(1, 0, len(i))[:, None]**.5; mus[ia:ia+len(y)] += .8*y[:N-ia]
BYE1, HIT1, BYE2, HIT2 = 12.82, 13.16, 34.84, 35.18      # "bye bye" cantado e a pancada do grave logo depois (1ª e 2ª vez)
if sys.argv[1] == '1':
    D, m1, m2 = M['DROP'], M['MOG1'], M['MOG2']
    toca('mogged', 0, S(3) - .05, 24.22, 0, .95)
    toca('mogger', S(3) - .02, S(7) - .24, 7.05, W(3, 'clavicular'), 1.05)
    toca('byebye', m1 + .1, E(13) - .1, BYE1, m1 + 1.3, 1.25, ent=.1, sai=.25)
    toca('jealousy', S(15) - .1, S(16) - .1, 16.11, S(15) - .1, .9, sai=.05)
    toca('jealousy', S(17) - .1, W(19, 'só') - .05, 32.15, S(17) - .1, .95, sai=.04)
    toca('byebye', D - .36, S(22) - .12, HIT2, D, 1.45)
    toca('chad', S(22) - .14, S(24) - .3, 15.65, S(22) - .12, 1.2, sai=.3)
    toca('byebye', m2, S(27) - .1, BYE2, m2 + 1.55, 1.35, sai=.02); derrete(S(27) - .1)
    toca('mogged', M['FIM'] + .1, TOT, 24.22, M['FIM'] + .1, .8, ent=.1, sai=.5, lp=2500); pico = (D, D + 5.4)
else:
    D, m1 = M['DROP'], M['MOG']
    toca('mogged', W(1, 'betinho') - .05, W(2, 'falou') - .1, 24.22, W(1, 'betinho') - .05, .95, sai=.02); derrete(W(2, 'falou') - .1)
    toca('mogger', S(4) - .3, S(7) - .15, 7.05, S(4) + .38, 1.05)
    toca('jealousy', W(8, 'e') - .05, W(11, 'perdeu') - .05, 16.11, W(8, 'e') - .05, .9, sai=.04)
    toca('chad', W(13, 'queixo') - .05, S(14) - .1, 15.65, W(13, 'queixo') - .05, 1.05, sai=.3)
    toca('byebye', m1, M['REV'] - .02, BYE1, m1 + .62, 1.3, sai=.04)
    toca('mogger', M['REV'] + .1, S(22) - .62, 24, M['REV'] + .1, .9, ent=.4, sai=.04)      # para seco quando o mestre abre a boca
    toca('mogger', S(23) - .12, E(24) + .05, 48, S(23) - .12, .85, sai=.02)                 # e para de novo depois de "e a preta?"
    toca('jealousy', S(25) - .1, D - .42, 111.6, D - .42, 1.15, ent=.05, sai=.05)          # a parte calma da música vira a subida para o drop
    toca('byebye', D - .36, S(28) - .1, HIT2, D, 1.45, sai=.2)
    toca('chad', S(28) - .15, TOT, 15.65, E(28) + .35, 1.15, ent=.3, sai=.8); pico = (D, D + 4)      # o peso da música entra quando a montanha abre os olhos
# abaixa enquanto alguém fala; pausas curtas dentro da linha (mais de 0,5 s entre palavras) deixam a música subir
def ajusta(x): x = x[:N]; return np.pad(x, ((0, N - len(x)), (0, 0)))
SOBRA = 4.5; db = lambda x: round(float(20*np.log10(np.sqrt(np.mean(x**2)) + 1e-9)), 1)      # quantos dB a voz fica acima da música, no celular
vo = ajusta(abre('vo.wav')) * 1.25 * json.load(open('audio.json', encoding='utf-8')).get('ganho', 1) * .92; cv = filtra(vo, celular)
voz_livre = filtra(mus, lambda q: 1 - .4*np.exp(-(np.log2(np.maximum(q, 1)/2200)/1.0)**2)); cl = filtra(voz_livre, celular); alvo = np.ones(N)   # na fala, abre um vão em 1 a 4 kHz
for l in L:
    a, b = int(l['s']*SR), int(l['e']*SR); FALA = float(np.clip(10**((db(cv[a:b]) - SOBRA - db(cl[a:b]))/20), .25, .8))
    w = l['w']; ini = max(0, l['s'] - .07)
    for i in range(len(w)):
        ult = i == len(w) - 1
        if ult or w[i+1]['t'] - w[i]['t'] > 1.25: fim = l['e'] + .04 if ult else w[i]['t'] + .75; alvo[int(ini*SR):int(fim*SR)] = FALA; ini = None if ult else w[i+1]['t'] - .07
if sys.argv[1] == '2': alvo[int((m1 + .58)*SR):int((m1 + 1.0)*SR)] = 1      # o "bye bye" da parte 2 cai em cima da fala: sobe só nele
k = int(.06*SR); cs = np.cumsum(np.concatenate([np.full(k, alvo[0]), alvo])); env = (cs[k:] - cs[:-k]) / k; m_ = ((1 - env)/.4).clip(0, 1)[:, None]; mus = (mus*(1 - m_) + voz_livre*m_) * env[:, None]
piada = ajusta(abre('trilha.wav')); base = ajusta(abre('.work/sm/mix.wav')); G = float(sys.argv[2]) if len(sys.argv) > 2 else 1.
gp = np.full(N, 1.05)      # piadas sonoras mais altas, menos onde já toca música por cima
if sys.argv[1] == '2': gp[int(M['REV']*SR):int(S(20)*SR)] = .3; gp[int(S(28)*SR):] = .6
piada *= gp[:, None]; musf = np.tanh(mus*1.1)*G
with wave.open('.work/soma.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip((base*.92 + piada + musf)*.5, -1, 1)*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '.work/soma.wav', '-af', 'volume=2,alimiter=limit=0.84:level=false:attack=3:release=60', '-ar', '48000', 'mix.wav'], check=True)
fala = np.concatenate([np.arange(int(l['s']*SR), int(l['e']*SR)) for l in L]); fala = fala[fala < N]
print('voz+efeitos', db(base[fala]), '| música na fala', db(musf[fala]), '| drop', db(musf[int(pico[0]*SR):int(pico[1]*SR)]))
cm = filtra(musf, celular)
print('no celular: voz acima da música, por fala (dB):', [round(db(cv[int(l['s']*SR):int(l['e']*SR)]) - db(cm[int(l['s']*SR):int(l['e']*SR)])) if db(cm[int(l['s']*SR):int(l['e']*SR)]) > -60 else None for l in L], '| drop no celular', db(cm[int(pico[0]*SR):int(pico[1]*SR)]), '| soma antes do limitador, pico', round(float(np.abs(base*.92 + piada + musf).max()), 2))
