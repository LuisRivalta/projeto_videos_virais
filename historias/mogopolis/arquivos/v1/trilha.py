import os
"""Trilha phonk/funk e efeitos próprios de Mogópolis (numpy), presos ao timeline.json. Gera trilha.wav, efeitos.wav, cues.json e cues_sem_musica.json.
Tudo é composição original no gênero das edits de looksmaxxing: cowbell distorcido, 808, batida de funk e voz picotada ("mogado", da própria narração)."""
import json, subprocess, wave
import numpy as np
SR = 48000
tl = json.load(open('timeline.json', encoding='utf-8')); L = tl['linhas']; TOT = tl['total']
S = lambda n: L[n-1]['s']
E = lambda n: L[n-1]['e']
def W(n, w): return next(x['t'] for x in L[n-1]['w'] if x['w'].lower().strip('.,!?:…') == w)
B = 45 / 130; BR = 60 / 130; P = B / 4; DROP = E(21) + 0.8; MOG1 = W(13, 'mogado'); MOG2 = W(25, 'mogado'); FIM = E(29) + 1.25
N = int((TOT + 1) * SR); mus = np.zeros(N); efx = np.zeros(N); rng = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
f = lambda m: 440 * 2 ** ((m - 69) / 12)
def put(x, t, g=1.0, out=None):
    out = mus if out is None else out; i = int(max(0, t) * SR); x = x[:max(0, N - i)]; out[i:i+len(x)] += g * x
fx = lambda x, t, g=1.0: put(x, t, g, efx)
def lp(x, fc):   # passa-baixa por FFT (suave)
    X = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1/SR); return np.fft.irfft(X / (1 + (q / fc) ** 4), len(x))
def hp(x, fc): X = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1/SR); return np.fft.irfft(X * (q / fc) ** 4 / (1 + (q / fc) ** 4), len(x))
cache = {}
def memo(k, fn):
    if k not in cache: cache[k] = fn()
    return cache[k]
sq = lambda w, t: np.sign(np.sin(2*np.pi*w*t))
def bell(m, d=.3):
    def mk(): t = T(d); w = f(m); x = sq(w, t) + .8*sq(w*1.4826, t); x = np.tanh(hp(lp(x, 5200), 420) * 1.6) * (np.exp(-9*t) * .8 + np.exp(-40*t) * .6); return x * np.minimum(1, t*900) * np.clip((d-t)*60, 0, 1)
    return memo(('b', m, d), mk)
def g808(m, d, desl=0):
    def mk(): t = T(d); w = f(m) * 2 ** (desl/12 * np.clip(t/d, 0, 1)); ph = 2*np.pi*np.cumsum(w)/SR + 5*(1-np.exp(-45*t)); return np.tanh(3.6*np.sin(ph)) * np.exp(-1.6*t) * np.clip((d-t)*30, 0, 1) * np.minimum(1, t*400)
    return memo(('8', m, d, desl), mk)
def kick():
    def mk(): t = T(.28); return np.tanh(4*np.sin(2*np.pi*(48*t + 3.6*(1-np.exp(-38*t))))*np.exp(-10*t)) + rng.normal(0, .3, len(t))*np.exp(-260*t)
    return memo('k', mk)
def palma():
    def mk(): t = T(.22); e = sum(np.where(t >= o, np.exp(-(t-o)*q), 0) for o, q in ((0, 160), (.011, 160), (.023, 22))); return hp(rng.normal(0, .5, len(t)), 900) * e
    return memo('p', mk)
def caixa():
    def mk(): t = T(.16); return (np.sin(2*np.pi*(240*t - 300*t*t))*np.exp(-24*t) + hp(rng.normal(0, .6, len(t)), 1800)*np.exp(-26*t)) * .8
    return memo('c', mk)
def tom(m): 
    def mk(): t = T(.2); return np.tanh(2*np.sin(2*np.pi*(f(m)*t + 1.2*(1-np.exp(-40*t))))) * np.exp(-14*t)
    return memo(('t', m), mk)
def hat(d=.045):
    def mk(): t = T(d); return hp(rng.normal(0, .5, len(t)), 7000) * np.exp(-t*3.2/d)
    return memo(('h', d), mk)
def prato():
    def mk(): t = T(1.6); return hp(rng.normal(0, .5, len(t)), 4500) * np.exp(-2.6*t)
    return memo('pr', mk)
def serra(m, d, fc=1800, vib=0, at=8):
    def mk(): t = T(d); x = 0
        # três serras desafinadas
    t = T(d); x = np.zeros(len(t))
    for c in (-.08, 0, .09):
        ph = f(m + c)*t + (vib*.0022*f(m)*np.sin(2*np.pi*5.4*t)*np.minimum(1, t*3) if vib else 0); x += 2*(ph % 1) - 1
    return lp(x, fc) * .3 * np.minimum(1, t*at) * np.clip((d-t)*9, 0, 1)
def coro(m, d):
    t = T(d); return sum(np.sin(2*np.pi*f(m+x)*t + .7*np.sin(2*np.pi*4.7*t+x*9)) + .35*np.sin(4*np.pi*f(m+x)*t) for x in (0, .09, -.09, 12.05)) * np.minimum(1, t*2.4) * np.clip((d-t)*2.5, 0, 1) * .22
def flauta(m, d, torta=0): t = T(d); w = f(m + torta); ph = 2*np.pi*w*t + .5*np.sin(2*np.pi*5*t)*np.minimum(1, t*4); return (np.sin(ph) + .22*np.sin(2*ph) + .1*np.sin(3*ph) + lp(rng.normal(0, .35, len(t)), 3500)*.25) * np.minimum(1, t*30) * np.clip((d-t)*20, 0, 1) * .5
def tuba(m, d=.3): t = T(d); return np.tanh(2*np.sin(2*np.pi*f(m)*t)) * np.minimum(1, t*70) * np.clip((d-t)*18, 0, 1) * .55
def assobio(m, d, desl=0): t = T(d); w = f(m) * 2 ** (desl/12*np.clip(t/d*3, 0, 1)); ph = 2*np.pi*np.cumsum(w)/SR + .35*np.sin(2*np.pi*5.5*t)*np.minimum(1, t*2); return np.sin(ph) * np.minimum(1, t*14) * np.clip((d-t)*8, 0, 1) * .4
def eco(x, d=.23, g=.45, n=4):
    y = np.zeros(len(x) + int(d*n*SR)); 
    for i in range(n+1): k = int(i*d*SR); y[k:k+len(x)] += x * g**i
    return y
# voz picotada: "mogado" da fala 13, mais grave e distorcida
raw = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'falas/f13.mp3', '-ar', str(SR), '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout, dtype='<i2') / 32768
ws = json.load(open('falas/f13.json', encoding='utf-8')); mo = next(w for w in ws if w['w'].lower().startswith('mogado'))
voz = raw[int((mo['t']-.02)*SR):int((mo['t']+mo['d']+.05)*SR)]; voz = voz / np.abs(voz).max()
def chop(tom_=-4, a=0, b=1):
    def mk(): x = voz[int(a*len(voz)):int(b*len(voz))]; r = 2 ** (tom_/12); y = np.interp(np.arange(0, len(x)-1, r), np.arange(len(x)), x); t = np.arange(len(y))/SR; return np.tanh(hp(y, 180)*4) * np.minimum(1, t*300) * np.clip((t[-1]-t)*60, 0, 1) * .6
    return memo(('v', tom_, a, b), mk)

# "bye bye": voz feminina aguda e distorcida, picotada na batida
bb_ = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'falas/byebye.mp3', '-ar', str(SR), '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout, dtype='<i2') / 32768
bb_ = bb_[int(.07*SR):int(.86*SR)]; bb_ = bb_ / np.abs(bb_).max()
def bye(tom_=4, a=0, b=1):
    def mk(): x = bb_[int(a*len(bb_)):int(b*len(bb_))]; r = 2 ** (tom_/12); y = np.interp(np.arange(0, len(x)-1, r), np.arange(len(x)), x); t = np.arange(len(y))/SR; y = np.tanh(hp(y, 260)*2.6); y = y + .5*np.interp(np.arange(len(y))*1.006, np.arange(len(y)), y); return y * np.minimum(1, t*300) * np.clip((t[-1]-t)*60, 0, 1) * .55
    return memo(('bye', tom_, a, b), mk)
def byebye(t, g=1.0, tom_=4): put(eco(bye(tom_), B, .42, 3), t, g)

# ---- phonk na grade da batida (a grade do vídeo inteiro nasce no drop) ----
R1 = [69, None, 69, 72, None, 69, 67, None, 64, None, 69, None, 74, 72, None, 67,  69, None, 69, 72, None, 69, 76, None, 75, None, 72, None, 69, 67, None, 64]
R2 = [69, None, None, 69, None, None, 72, None, 71, None, None, 67, None, None, 64, None,  69, None, None, 69, None, None, 76, None, 75, None, None, 72, None, 70, 69, None]   # 3+3+2, gruda na cabeça
BX = [(33, 6, 0), (33, 4, 0), (36, 6, -2), (31, 6, 0), (33, 6, 0), (28, 4, 2), (29, 6, 0), (31, 6, 2)]
KK = {0, 7, 8, 10}; CC = {3, 6, 11, 14}
def phonk(a, b, g=1.0, mel=R1, forte=1, bat=1, base=1, sino=1, filtro=None, fase=0, tr=3, mul=1):
    """forte: 0 leve, 1 normal, 2 com tudo; tr: tom; mul=2: versão slowed (metade da velocidade, com eco)"""
    global mus
    dest = np.zeros(N); p = P*mul; n0 = int(np.ceil((a - DROP) / p - .02)); n = n0
    while DROP + n*p < b - .03:
        t = DROP + n*p; i = (n - n0*0 + fase) % 32; j = i % 16
        if bat:
            if j in KK: put(kick(), t, .95, dest)
            if j in CC: put(caixa(), t, .5, dest); put(palma(), t, .55 if forte else .3, dest)
            if j in (3, 6, 11, 14) and forte: put(tom([50, 53, 50, 57][(3, 6, 11, 14).index(j)]), t, .3, dest)
            put(hat(), t, .22 if j % 2 else .62, dest)
            if forte > 1 and j % 4 == 2: put(hat(.16), t, .55, dest)
            if forte > 1 and i >= 28: put(caixa(), t, .3, dest); put(caixa(), t + p/2, .22, dest)
        if base and j in (0, 6, 10):
            k = BX[(i // 16 * 3 + (0, 6, 10).index(j)) % 8]; d = min(k[1]*p, b - t); 
            if d > .05: put(g808(k[0] + (tr if mul == 1 else 0), round(d, 3), k[2]), t, .5, dest)
        if sino and mel[i] is not None:
            put(bell(mel[i] + tr, .3*mul), t, .72, dest)
            if forte > 1: put(bell(mel[i] + 12 + tr, .2), t, .3, dest)
        n += 1
    if mul > 1:
        for q_, g_ in ((.26, .4), (.52, .22), (.78, .12)): k_ = int(q_*SR); dest[k_:] += g_*lp(dest, 2600)[:-k_]
    ia, ib = int(max(0, a)*SR), int(b*SR); seg = dest[ia:ib]
    # a batida empurra o resto para baixo (bombeio) e satura
    seg = np.tanh(seg * 1.15) * .9
    if filtro: seg = lp(seg, filtro)
    q = min(len(seg), int(.02*SR)); seg[-q:] *= np.linspace(1, 0, q); mus[ia:ib] += g * seg
def pad(a, b, ac, g=.2, fc=900):
    for m in ac: put(serra(m, b - a, fc, at=3), a, g)

# 1 a 6: cidade e Clavicular
REAL = os.environ.get('MUSICA_REAL') == '1'   # 1: sai o phonk sintetizado e entram as músicas de musicas/ (ver ../musicas.py)
if REAL:
    phonk = byebye = lambda *a, **k: None
    bye = chop = lambda *a, **k: np.zeros(int(.1*SR))
    prato = lambda *a, **k: np.zeros(int(.1*SR))
put(prato(), 0, .5); phonk(0, S(3) - .12, 1.0, R1, 2)
phonk(S(3) - .02, S(5) - .1, 1.2, R2, 2, tr=-4, mul=2); put(chop(-5), W(3, 'clavicular') + .62, .35)
# mulheres e espelho: sax de motel por cima da batida leve
phonk(S(5) - .08, S(7) - .24, .55, R1, 0, sino=0)
sx = [] if REAL else [(76, 1.5), (74, .5), (72, 1), (69, 1), (72, .75), (74, .75), (76, .5), (79, 2), (76, 1)]; t = S(5) - .05
for m, d in sx:
    if t + d*B > S(7) - .2: d = max(.2, (S(7) - .22 - t) / B)
    put(eco(np.tanh(serra(m, d*B, 2600, 1.4, 14)*2.2)*.5, .2, .3, 3), t, .42); t += d*B
    if t > S(7) - .3: break
# 7 a 10: tema do Betinho, o mesmo riff do phonk numa flauta desafinada com tuba
q = .27; t = S(7) + .0; k = 0
while t < S(11) - .15:
    m = R1[k % 32]
    if m is not None: put(flauta(m + 5, q*.95, [-.35, .2, .5, -.2, .1][k % 5]), t, .3)
    if k % 2 == 0: put(tuba([45, 40][k//2 % 2], q*.9), t, .42)
    t += q; k += 1
# 11 a 13: encontro na faixa
for i, x in enumerate(np.arange(S(11), S(12) - .3, .29)): put(serra([45, 45, 46, 45, 48, 46, 45, 44][i % 8], .27, 700, at=40), x, .55); put(tom(33), x, .4)
pad(S(12) - .3, MOG1 - .3, (33, 40, 45, 46), .32, 500)
for i, (m, d) in enumerate(((58, .22), (57, .22), (56, .22), (55, .7))): put(np.tanh(serra(m, d, 1300, 3, 20)*2)*.6, E(13) - .12 + i*.21, .42)   # trombone triste
byebye(MOG1 + 1.3, 1.25)
# 14: noite, synth escuro
pad(S(14) - .15, S(15) - .1, (45, 52, 57, 60), .22, 1100); t = S(14) - .1; k = 0
while t < S(15) - .15: put(eco(serra([69, 76, 72, 81, 76, 72][k % 6], .2, 2400, at=60), .17, .4, 3), t, .32); put(kick(), t, .5 if k % 4 == 0 else 0); t += .2; k += 1
# 15 a 19: treino, cada fase põe uma camada
phonk(S(15) - .1, S(16) - .1, .8, R1, 0)
phonk(S(17) - .1, S(18) - .1, .85, R1, 1); phonk(S(18) - .1, S(19) - .1, .95, R2, 2); phonk(S(19) - .1, W(19, 'só') - .05, .95, R2, 2)
for i, m in enumerate((64, 69)): put(flauta(m, .5, .3), S(16) + i*.45, .2)
# 20 e 21: nada... crec
for i, x in enumerate(np.arange(W(21, 'até'), W(21, 'crec') - .1, .23)): put(serra(45 + i, .22, 900, at=30), x, .35 + i*.05)
# drop
put(prato(), DROP, .8); phonk(DROP, DROP + 8*B, 1.35, R2, 2); phonk(DROP + 8*B, S(24) - .35, 1.35, R2, 2, tr=5)
for b_, tn, a_, z_ in ((0, -5, 0, 1), (4, -5, 0, .4), (4.5, -5, 0, .4), (5, -3, 0, .4), (8, -5, 0, 1), (12, -3, 0, .4), (12.5, 0, 0, .4), (13, 2, 0, .4)): put(eco(chop(tn, a_, z_), B*.75, .3, 2), DROP + b_*B, .45)
byebye(DROP + 6*B, .7); byebye(DROP + 14*B, .8, 6)
for k_ in range(4): put(bye(4 + k_, 0, .36), DROP + (10 + k_*.5)*B, .55)
# 24: duelo de faroeste em silêncio
pad(S(24) - .3, S(25) + .3, (33, 40), .3, 300)
for m, d, x, dl in ((69, .16, 0, 0), (74, .16, .17, 0), (69, .16, .34, 0), (74, .16, .51, 0), (69, .9, .68, 0), (65, .3, 1.65, 0), (67, .3, 1.95, 0), (62, .8, 2.25, 0)): put(eco(assobio(m + 7, d, dl), .28, .4, 3), S(24) - .15 + x, .4)
for i, x in enumerate(np.arange(S(25), MOG2 - .35, .3)): put(tom(29 + i), x, .5); put(serra(41 + i, .3, 700, at=30), x, .35)
# segundo drop
put(prato(), MOG2, .8); phonk(MOG2, S(27) - .1, 1.35, R2, 2, tr=5); byebye(MOG2 + 1.55, 1.25)
put(eco(chop(-5), B*.75, .3, 2), MOG2 + .75, .38)
# 27: a música derrete, depois o queixo
x = mus[int((S(27) - 1.0)*SR):int((S(27) - .1)*SR)].copy(); v = np.linspace(1, .15, int(1.4*SR)); idx = np.cumsum(v); put(np.interp(idx[idx < len(x)-1], np.arange(len(x)), x), S(27) - .1, .8)
pad(S(27) + .7, TOT, (21, 28, 33), .5, 260)
for m in (45, 52, 57): put(coro(m, S(29) - S(28) + .6), S(28) - .2, .28)
def bram(d=2.6): t = T(d); return np.tanh(3*sum(serra(m, d, 700, at=20) for m in (21, 28, 33, 40, 45)))*np.exp(-1.1*t)
put(bram(), W(29, 'queixo') - .02, .95); put(bram(), S(29) - .1, .5)
for m in (57, 64, 69, 72, 76): put(coro(m, TOT - W(29, 'queixo')), W(29, 'queixo'), .3)
phonk(FIM + .1, TOT, .8, R1, 1, filtro=1500)

# ---- efeitos próprios ----
def risca(d=.42): t = T(d); return (np.sin(2*np.pi*(1500*t - 1650*t*t)*(1+.3*np.sin(58*t)))*.5*np.exp(-3*t) + hp(rng.normal(0, .35, len(t)), 900)*np.exp(-6*t)*(1+np.sin(2*np.pi*27*t)))
def sino(w=1760, d=1.1): t = T(d); return sum(np.sin(2*np.pi*w*q*t)*np.exp(-k*t) for q, k in ((1, 5), (2.01, 7), (3.0, 11), (4.2, 15)))*.35
def pingo(): t = T(.22); return np.sin(2*np.pi*(500*t + 1500*t*t))*np.exp(-14*t)
def fuin(): t = T(.24); w = 900 + 900*np.sin(np.pi*np.clip(t/.13, 0, 1)) - 300*t; return np.tanh(2*np.sin(2*np.pi*np.cumsum(w)/SR))*np.minimum(1, t*120)*np.exp(-9*t)*.6
def cocorico():
    s = []
    for a, b, d in ((520, 780, .13), (0, 0, .03), (720, 800, .11), (0, 0, .03), (760, 1080, .16), (1080, 620, .5)):
        t = T(d); w = a + (b-a)*(t/d)**.7 + 34*np.sin(2*np.pi*21*t); s.append(np.tanh(3*sum(np.sin(2*np.pi*k*np.cumsum(w)/SR)/k**.6 for k in range(1, 7)))*np.minimum(1, t*60)*np.clip((d-t)*30, 0, 1)*(a > 0))
    return np.concatenate(s)*.5
def grilo(): t = T(.32); return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t) > 0)*np.clip((.32-t)*10, 0, 1)*.3
def crec():
    x = np.zeros(int(.5*SR))
    for q in (0, .018, .05, .09, .1, .16, .2, .29): t = T(.05); y = hp(rng.normal(0, 1, len(t)), 700)*np.exp(-95*t) + np.sin(2*np.pi*rng.uniform(300, 900)*t)*np.exp(-70*t); i = int(q*SR); x[i:i+len(y)] += y*rng.uniform(.5, 1)
    return np.tanh(2*x)
def corta(): t = T(.07); return hp(rng.normal(0, .8, len(t)), 1800)*np.exp(-45*t) + np.sin(2*np.pi*900*t)*np.exp(-60*t)*.4
def mosca(d): t = T(d); return np.tanh(3*np.sin(2*np.pi*(190*t + 3*np.sin(2*np.pi*3.1*t))))*.12*(.6+.4*np.sin(2*np.pi*2.3*t))*np.clip((d-t)*8, 0, 1)
def bipe(w=1320, d=.09): t = T(d); return np.sign(np.sin(2*np.pi*w*t))*np.clip((d-t)*80, 0, 1)*.22
def erro(): return np.concatenate([bipe(330, .16), np.zeros(int(.04*SR)), bipe(220, .32)])*1.6
def caixa_reg(): return np.concatenate([bipe(1760, .07), bipe(2640, .12)])*1.2
def trovao(): t = T(1.8); return np.tanh(3*lp(rng.normal(0, 1, len(t)), 240)*np.exp(-2*t))*1.2
def bang(): t = T(1.2); return np.tanh(3.4*np.sin(2*np.pi*(90*t - 38*t*t))*np.exp(-4*t)) + lp(rng.normal(0, 1, len(t)), 3800)*np.exp(-10*t)*1.4
def brr(d): t = T(d); return bell(98, .05)[:0].tolist() and None
def dentes(d): t = T(d); return hp(rng.normal(0, .6, len(t)), 2200)*(np.sin(2*np.pi*17*t) > .75)
def espada(): t = T(.8); return sum(np.sin(2*np.pi*w*t)*np.exp(-6*t) for w in (2310, 3170, 4480, 5930))*.22 + hp(rng.normal(0, .3, len(t)), 5000)*np.exp(-20*t)
def suspiro(d=1.2): t = T(d); x = lp(rng.normal(0, 1, len(t)), 1500); return hp(x, 500)*np.sin(np.pi*t/d)*(1+.4*np.sin(2*np.pi*6*t))*1.5
def beijo(): t = T(.09); return np.sin(2*np.pi*(700*t + 9000*t*t))*np.exp(-30*t)
def shh(): t = T(.55); return hp(rng.normal(0, .5, len(t)), 2600)*np.minimum(1, t*18)*np.clip((.55-t)*5, 0, 1)
fx(espada(), .42, .8); fx(espada(), W(1, 'queixo'), .7); fx(caixa_reg(), W(1, 'vale') + .1, .9)
for i, x in enumerate(np.arange(S(3) - .05, W(3, 'clavicular') - .1, .42)): fx(bang(), x, .32)
fx(sino(), W(4, 'cheiroso'), .4); fx(suspiro(), W(4, 'cheiroso') + .05, .35)
for i in range(9): fx(corta(), W(4, 'com') + .06 + .085*(i+1), .6)
fx(espada(), W(4, 'com') + .1, .4); fx(suspiro(1.5), S(5), .45)
for i in range(4): fx(kick(), S(5) + 1.15 + i*.13, .5)
fx(beijo(), S(6) + 1.05, .9); fx(sino(2100), S(6) + 1.1, .35)
fx(risca(), S(7) - .28, .95); fx(mosca(1.0), W(7, 'betinho'), .8); fx(sino(3100, .7), W(8, 'dente') + .12, .5); fx(corta(), W(8, 'dente') + .16, .8); fx(mosca(1.6), W(8, 'cheiro'), .9)
for i in range(3): fx(kick(), W(8, 'cheiro') + .38 + i*.12, .3)
for i, x in enumerate(np.arange(S(10) - .1, W(10, 'não') - .15, .16)): fx(bipe(1100 + 60*(i % 4)), x, .45)
fx(erro(), W(10, 'não'), .75); fx(espada(), S(12) - .1, .35); fx(bang(), MOG1 - .25, 1.2); fx(corta(), MOG1 + .36, 1); fx(kick(), MOG1 + .36, 1.1)
fx(shh(), MOG1 + 1.0, .6); fx(shh(), MOG2 + 1.2, .6); fx(kick(), W(13, 'sobrou'), .5); fx(pingo(), W(13, 'sobrou') + .56, .8); fx(trovao(), S(14) + .08, .9); fx(trovao(), W(14, 'vingança'), .5)
for i, x in enumerate(np.arange(W(15, 'vinte'), E(15), .13)): fx(corta(), x, .12)
fx(sino(1320, .7), S(16) - .08, .4); fx(risca(.3), E(16) + .05, .6); fx(shh(), E(16) + .2, .55); fx(bell(81, .5), E(16) + .72, .6)
fx(dentes(.9), W(17, 'gelo') + .5, .5); fx(sino(2640, .8), W(17, 'gelo') + .42, .4)
for i, x in enumerate(np.arange(W(18, 'esteira'), W(18, 'arrego'), .12)): fx(kick(), x, .3)
fx(bang(), W(18, 'arrego') + .03, .7)
for x in (W(19, 'boun') + .12, W(19, 'ismáshin'), W(19, 'ismáshin') + .38, W(19, 'ismáshin') + .72): fx(fuin(), x, .75)
fx(pingo(), W(19, 'só') + .1, .6); fx(cocorico(), W(19, 'galo') + .12, .75)
for x in (.05, .4): fx(grilo(), E(20) + x - .1, .6)
fx(crec(), W(21, 'crec') + .02, 1.5); fx(crec(), W(21, 'crec') + .58, 1.0); fx(bang(), DROP, 1.0)
fx(espada(), DROP + 4*B, .7); fx(espada(), DROP + 5*B, .5); fx(espada(), DROP + 9*B, .8)
for i in range(4): fx(pingo(), DROP + (6 + i*.5)*B, .5); fx(bipe(660*2**(i/4), .12), DROP + (10 + i)*B, .5)
fx(trovao(), DROP + 14*B, .6); fx(trovao(), DROP + 15*B, .5); fx(sino(2640), W(22, 'tchéd'), .6); fx(suspiro(), S(23) + .3, .5)
for i in range(4): fx(tom(40), S(23) + .3 + i*.12, .5)
fx(espada(), E(24) + .12, .4); fx(espada(), W(25, 'clavicular') + .35, .6); fx(bang(), MOG2, 1.4); fx(kick(), MOG2 + .74, 1.1); fx(corta(), MOG2 + .74, 1)
for i, x in enumerate(np.arange(S(26), S(26) + .95, .12)): fx(pingo(), x, .22)
fx(beijo(), W(26, 'dono') + .1, .9); fx(trovao(), S(28) + .15, .8); fx(trovao(), W(29, 'queixo') - .05, 1.0)

# a trilha abaixa enquanto alguém fala
alvo = np.ones(N)
for l in L: alvo[int(max(0, l['s'] - .07)*SR):int((l['e'] + .04)*SR)] = .33
k = int(.05*SR); cs = np.cumsum(np.concatenate([np.full(k, alvo[0]), alvo])); mus *= (cs[k:] - cs[:-k]) / k
def grava(x, nome):
    x = np.tanh(x[:int(TOT*SR)] * .62)
    with wave.open(nome, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
json.dump({k: float(globals()[k]) for k in ('DROP', 'MOG', 'MOG1', 'MOG2', 'REV', 'FIM', 'TOT', 'B') if k in globals()}, open('marcas.json', 'w'))
grava(mus, 'trilha.wav'); grava(efx, 'efeitos.wav')
rms = lambda x, a, b: 20*np.log10(np.sqrt(np.mean(x[int(a*SR):int(b*SR)]**2)) + 1e-9)
with wave.open('vo.wav') as w: vo = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2') / 32768
fala = np.concatenate([np.arange(int(l['s']*SR), int(l['e']*SR)) for l in L]); fala = fala[fala < len(vo)]; db = lambda x: 20*np.log10(np.sqrt(np.mean(x**2)) + 1e-9)
print('voz', round(db(vo[fala]*1.25), 1), 'música sob a voz', round(db(np.tanh(mus[fala]*.62)*.62), 1), 'drop', round(db(np.tanh(mus[int(DROP*SR):int((DROP+5)*SR)]*.62)*.62), 1))
c = [{'tipo': 'arquivo', 'src': 'efeitos.wav', 't': 0, 'g': 0.55}]
def cue(tipo, t, g=.7, **k): c.append({'tipo': tipo, 't': round(max(0, t), 3), 'g': g, **k})
cenas = json.loads([l for l in open('cenas.txt', encoding='utf-8') if l.startswith('[[')][0])[:-1]
for a, b, n in cenas[1:]:
    if not (DROP - .1 < a < S(22) - .2) and n not in ('nada', 'crec', 'olhos', 'panqueca', 'onda2', 'gesto', 'byebye'): cue('whoosh', a - .3, .34)
for t, g in ((0, 1.1), (W(3, 'clavicular'), 1.0), (W(7, 'betinho'), .6), (W(12, 'íts'), 1.1), (MOG1 - .25, 1.4), (W(14, 'ele'), .7), (DROP, 1.5), (MOG2, 1.5), (W(27, 'escureceu'), 1.1), (W(29, 'queixo'), 1.5)): cue('boom', t, g)
for n, w in ((1, 'queixo'), (2, 'mogópolis'), (4, 'dois'), (4, 'corta'), (5, 'quer'), (6, 'espelho'), (8, 'um'), (8, 'coxinha'), (9, 'presa'), (15, 'míuin'), (17, 'gelo'), (18, 'academia'), (19, 'boun'), (20, 'nada'), (23, 'praça'), (24, 'encararam'), (25, 'primeira'), (26, 'trocou')): cue('hit', W(n, w), .6)
cue('splash', W(17, 'gelo') - .02, 1.0); cue('riser', MOG1 - 2.75, .4); cue('riser', DROP - 2.55, .7); cue('riser', MOG2 - 2.5, .55); cue('riser', TOT - 2.4, .3)
for i in range(8): cue('tick', S(20) + .03 + i*.09, .7)
for i in range(4): cue('beat', E(24) + .1 + i*.42, 1.0)
cue('wind', S(24) - .3, .8); cue('rumble', S(27) + .9, .9); cue('rumble', S(28), 1.0); cue('rumble', S(29), 1.2); cue('drop', W(29, 'queixo'), .8)
json.dump([{'tipo': 'arquivo', 'src': 'trilha.wav', 't': 0, 'g': 0.62}] + c, open('cues.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
json.dump(c, open('cues_sem_musica.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
