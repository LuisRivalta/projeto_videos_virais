import os
"""Trilha phonk/funk e efeitos próprios de Mogópolis, parte 2, (numpy), presos ao timeline.json. Gera trilha.wav, efeitos.wav, cues.json e cues_sem_musica.json.
Tudo é composição original no gênero das edits de looksmaxxing: cowbell distorcido, 808, batida de funk e voz picotada ("mogado", da própria narração)."""
import json, subprocess, wave
import numpy as np
SR = 48000
tl = json.load(open('timeline.json', encoding='utf-8')); L = tl['linhas']; TOT = tl['total']
S = lambda n: L[n-1]['s']
E = lambda n: L[n-1]['e']
def W(n, w): return next(x['t'] for x in L[n-1]['w'] if x['w'].lower().strip('.,!?:…') == w)
B = 45 / 130; BR = 60 / 130; P = B / 4; DROP = E(27) + 0.5; MOG = W(15, 'mogado'); REV = E(15) + 0.12; FIM = E(28) + 1.75; OLHO = E(28) + .35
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
# voz picotada: "mogado" da fala 15, mais grave e distorcida
raw = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'falas/f15.mp3', '-ar', str(SR), '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout, dtype='<i2') / 32768
ws = json.load(open('falas/f15.json', encoding='utf-8')); mo = next(w for w in ws if w['w'].lower().startswith('mogado'))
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

def bram(d=2.6): t = T(d); return np.tanh(3*sum(serra(m, d, 700, at=20) for m in (21, 28, 33, 40, 45)))*np.exp(-1.1*t)
def derrete(a):   # a música perde rotação e morre em a
    x = mus[int((a - 1.0)*SR):int(a*SR)].copy(); v = np.linspace(1, .15, int(1.4*SR)); idx = np.cumsum(v); put(np.interp(idx[idx < len(x)-1], np.arange(len(x)), x), a, .8)
# 1 e 2: resumo no phonk, que trava quando o queixo fala
REAL = os.environ.get('MUSICA_REAL') == '1'   # 1: sai o phonk sintetizado e entram as músicas de musicas/ (ver ../musicas.py)
if REAL:
    phonk = byebye = lambda *a, **k: None
    bye = chop = lambda *a, **k: np.zeros(int(.1*SR))
    prato = lambda *a, **k: np.zeros(int(.1*SR))
put(bram(1.6), 0, .8); put(prato(), W(1, 'betinho') - .05, .5); phonk(W(1, 'betinho') - .05, W(2, 'falou') - .1, 1.0, R2, 2); derrete(W(2, 'falou') - .1)
# 3 a 7: o gigante, coro e metais graves
pad(S(3) - .4, S(8) - .1, (21, 28, 33), .42, 300); put(bram(), S(3) - .1, .9); put(bram(1.8), W(4, 'mandíbulo'), .8)
for i, (x, m) in enumerate(((S(4), 45), (W(4, 'primeiro'), 48), (S(5), 45), (W(5, 'cabe'), 52))): 
    for q in (0, 7, 12): put(coro(m + q, 1.5), x - .05, .24)
x = W(4, 'primeiro') - .1; k = 0
while x < S(5) - .1: put(tom([33, 33, 40, 33, 38][k % 5]), x, .75); x += B/2; k += 1
phonk(S(4) - .1, W(6, 'cobrar') - .05, 1.0, R2, 1, tr=-4, mul=2); phonk(W(6, 'cobrar'), S(7) - .15, 1.0, R1, 2); put(bram(1.8), S(7) - .05, .9)
# 8 a 13: circo da desgraça, phonk com flauta torta
phonk(W(8, 'e') - .05, S(11) - .1, .95, R2, 2); q = P*2; t = S(9); k = 0
while t < S(11) - .15:
    m = R1[k % 32]
    if m is not None: put(flauta(m + 5, q*.95, [-.35, .2, .5, -.2, .1][k % 5]), t, .25)
    t += q; k += 1
phonk(S(11) - .1, W(11, 'perdeu') - .05, .9, R1, 1)
for m in (45, 52, 57, 60, 69): put(coro(m, 2.4), W(11, 'perdeu'), .3)
for i, (m, d_) in enumerate(((76, .5), (74, .3), (72, .5), (71, 1.0))): put(eco(serra(m, d_, 2600, 4, 9), .2, .35, 3), S(12) - .1 + (0, .4, .65, 1.05)[i], .5)   # violino de novela
phonk(W(13, 'queixo') - .05, S(14) - .1, .9, R2, 1); put(chop(-5), E(13) + .02, .3)
# 14: duelo
pad(S(14) - .1, MOG, (33, 40), .32, 300)
for m, d_, x in ((69, .16, 0), (74, .16, .17), (69, .16, .34), (74, .16, .51), (69, .9, .68), (65, .3, 1.55), (67, .3, 1.8), (62, .9, 2.05)): put(eco(assobio(m + 7, d_), .28, .4, 3), S(14) + x, .38)
# 15: mogado, e a transformação ao contrário (o phonk desce de tom)
put(prato(), MOG, .8); phonk(MOG, REV - .02, 1.15, R2, 2); byebye(MOG + .62, .95)
for i in range(4):
    n_ = REV + i*BR; put(kick(), n_, 1.0); put(palma(), n_ + BR/2, .6); put(g808(33 - 2*i, BR*.95, -3), n_, .6)
    for j, m in enumerate((69, 72, 69, 67)): put(bell(m - 3*i), n_ + j*BR/4, .8 - .1*i)
    put(eco(chop(-3 - 3*i, 0, .5), .2, .3, 2), n_, .45)
for i, (m, d_) in enumerate(((58, .24), (57, .24), (56, .24), (55, 1.0))): put(np.tanh(serra(m, d_, 1300, 3, 20)*2)*.6, REV + 4*BR + .35 + i*.24, .5)   # trombone triste
pad(S(16) - .1, S(17) - .1, (33, 40, 45, 46), .3, 500)
# 17 a 19: noite
pad(S(17) - .1, S(20) - .1, (45, 52, 57, 60), .2, 1000); t = S(17); k = 0
while t < S(20) - .3: put(eco(serra([69, 76, 72, 81, 76, 72][k % 6] - (2 if t > S(18) else 0), .2, 2200, at=60), .17, .4, 3), t, .2); t += .24; k += 1
for m, d_, x in ((76, .6, 0), (74, .3, .6), (72, .9, .9), (71, 1.0, 1.8)): put(eco(serra(m, d_, 2400, 4, 7), .2, .35, 3), W(18, 'sem') + x, .32)
# 20 a 22: a subida, o mestre e o silêncio
def gongo(d=3.2): t = T(d); return np.tanh(1.5*sum(a*np.sin(2*np.pi*w*t*(1 + .002*np.sin(2*np.pi*3*t)))*np.exp(-k*t) for w, a, k in ((98, 1, 1.1), (147, .6, 1.4), (233, .45, 2), (311, .3, 2.6), (466, .2, 4))))*np.minimum(1, t*200)
for i, x in enumerate(np.arange(S(20) - .1, S(21) - .2, .29)): put(tom([45, 45, 52, 45][i % 4]), x, .5); put(flauta([69, 72, 74, 76, 79, 76, 74][i % 7], .26, .1), x, .16)
put(gongo(), S(21) - .08, .8)
for m in (45, 52, 57, 64): put(coro(m, E(21) - S(21)), S(21) - .05, .22)
for i, (m, d_) in enumerate(((58, .22), (57, .22), (56, .22), (55, .8))): put(np.tanh(serra(m, d_, 1300, 3, 20)*2)*.6, W(22, 'míuin') + .1 + i*.2, .4)   # trombone triste
# 23: ninar no azul, corneta no vermelho; 24: silêncio
for i, m in enumerate((76, 72, 74, 69)): put(bell(m, .5), W(23, 'azul') + i*.26, .45)
for i, m in enumerate((69, 69, 69, 76)): put(serra(m, .13, 3200, 6, 8), W(23, 'vermelha') + i*.15, .4)
# 25 a 27: a lenda
pad(S(25) - .1, DROP - .1, (33, 40, 45, 48), .32, 600)
for m in (45, 52, 57, 60, 64): put(coro(m, 2.6), S(25) - .1, .3)
for i, x in enumerate(np.arange(S(26), DROP - .15, B)): put(tom(33 + (i % 2)*3), x, .5 + .02*i); put(serra([45, 45, 48, 46][i % 4] + i // 8, .2, 900, at=36), x + B/2, .3)
# drop: a viagem
put(prato(), DROP, .8); phonk(DROP, S(28) - .1, 1.35, R2, 2); byebye(DROP + 9*B, .7)
# 28: partiu; a montanha abre os olhos
for m in (45, 52, 57, 60, 64, 69): put(coro(m, OLHO - S(28) + .1), S(28) - .1, .26)
put(bram(), OLHO - .02, 1.0); pad(OLHO, TOT, (21, 28, 33), .45, 300); phonk(FIM + .1, TOT, .8, R1, 1, filtro=1500)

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
def rangido(d=1.0): t = T(d); w = 260 + 180*t/d + 60*np.sin(2*np.pi*7*t); ph = 2*np.pi*np.cumsum(w)/SR; return np.tanh(3*lp(2*((ph/6.283) % 1) - 1, 2400))*(.5 + .5*np.sign(np.sin(2*np.pi*(18 + 22*t)*t)))*np.sin(np.pi*t/d)*.45
def toc_(): t = T(.16); return (np.sin(2*np.pi*(170*t))*np.exp(-34*t) + lp(rng.normal(0, .8, len(t)), 1400)*np.exp(-60*t))*1.3
def asas(d, v=9): t = T(d); return lp(rng.normal(0, 1, len(t)), 900)*np.maximum(0, np.sin(2*np.pi*v*t))**2*np.sin(np.pi*np.clip(t/d, 0, 1))**.4*1.3
def suga(d): t = T(d); return hp(lp(rng.normal(0, 1, len(t)), 2600), 300)*(t/d)**1.5*1.6
def pop(): t = T(.09); return np.sin(2*np.pi*(260*t + 4200*t*t))*np.exp(-32*t)
def laser_(): t = T(.3); return np.tanh(2*np.sin(2*np.pi*(1900*t - 2500*t*t)))*np.exp(-7*t)*.5
def arrulho(): t = T(.5); w = 330 + 60*np.sin(2*np.pi*3*t); return np.sin(2*np.pi*np.cumsum(w)/SR)*(1 + .7*np.sin(2*np.pi*24*t))*np.sin(np.pi*t/.5)*.4
fx(bang(), 0, .9); fx(trovao(), W(1, 'queixo'), .8)
for i in range(4): fx(bipe(660*2**(i/4), .12), W(1, 'betinho') - .05 + i*B, .4)
fx(bang(), W(2, 'falou'), .9); fx(trovao(), S(3) - .1, .9); fx(bang(), W(4, 'mandíbulo'), .8); fx(risca(.3), W(4, 'primeiro') - .25, .5)
fx(pingo(), W(5, 'cabe') + .3, .7); fx(sino(3100, .7), W(5, 'furinho') + .2, .5); fx(bang(), W(6, 'cobrar'), 1.2); fx(caixa_reg(), W(6, 'imposto'), .9); fx(trovao(), S(7), .7)
fx(suga(E(8) - S(8)), S(8), .55)
for i in range(3): fx(pop(), W(8, 'e') + .07 + i*.14, .9)
fx(asas(1.9, 13), W(8, 'e'), .5); fx(pop(), W(9, 'batata') - .03, 1.0); fx(fuin(), W(9, 'batata') + .06, .6)
fx(espada(), W(10, 'lisa') - .1, .7); fx(sino(2100), W(10, 'lisa') + .05, .6); fx(arrulho(), W(10, 'lisa') + .15, .5)
fx(pop(), W(11, 'perdeu'), 1.1); fx(asas(1.0, 13), W(11, 'perdeu'), .6); fx(trovao(), S(12), .8)
fx(bipe(990, .1), W(13, 'queixo'), .6); fx(kick(), W(13, 'garantia'), .9); fx(sino(3100, .7), W(13, 'garantia') + .05, .6)
fx(espada(), E(14) + .12, .6); fx(espada(), E(14) + .7, .8); fx(bang(), MOG, 1.4); fx(mosca(1.0), W(15, 'com') + .1, .5)
for i in range(4): fx(pingo()[::-1], W(15, 'voltou') + i*.27, .5); fx(bipe(880*2**(-i/3), .14), REV + i*BR, .5)
fx(asas(1.5, 13), REV + 4*BR, .5); fx(corta(), REV + 4*BR + .75, .7); fx(corta(), S(16) - .13, 1); fx(kick(), S(16) - .13, 1.0)
for i in range(3): fx(toc_(), W(17, 'bateram') + .03 + i*.3, 1.1)
fx(rangido(.5), S(18) - .15, .6); fx(trovao(), S(18) + .2, .9); fx(pingo(), W(18, 'orgulho'), .5); fx(kick(), S(19) - .05, .7)
fx(grilo(), S(20) - .05, .4) if 'grilo' in globals() else None
for i in range(6): fx(kick(), S(20) + i*.3, .28)
fx(arrulho(), W(21, 'míuin') + .2, .5); fx(sino(1320, 1.1), W(21, 'sessenta') - .06, .35); fx(sino(3100, .7), W(21, 'língua'), .4); fx(bipe(990, .09), W(21, 'céu'), .4)
fx(rangido(.5), S(22) - .52, .9); fx(pop(), S(22) - .02, 1.2); fx(asas(.8, 13), S(22), .8); fx(corta(), S(22), .8); fx(corta(), W(22, 'perdi') - .02, .6)
fx(sino(1760, .9), W(23, 'azul'), .5); fx(sino(1320, .9), W(23, 'vermelha'), .5); fx(espada(), W(23, 'vermelha') - .1, .4); fx(arrulho(), W(23, 'dormir') + .1, .6)
for i in range(3): fx(arrulho()[::3], W(23, 'acordar') + i*.16, .7)
fx(corta(), E(24) + .06, 1.1); fx(trovao(), E(24) + .1, 1.1); fx(toc_(), E(24) + .06, .7)
fx(bang(), S(25) - .12, 1.1); fx(trovao(), W(25, 'bléquipil') + .3, .7); fx(trovao(), W(25, 'verdade'), .7); fx(espada(), W(25, 'verdade') + .05, .6)
fx(laser_(), W(25, 'nunca') - .1, .5); fx(bang(), W(25, 'nunca'), .9); fx(sino(2100, 1.0), W(25, 'nunca') + .03, .7); fx(fuin(), W(25, 'mogado') + .2, .6)
fx(fuin(), W(26, 'metade') - .3, .4); fx(corta(), W(26, 'metade') - .02, 1.0); fx(kick(), W(26, 'metade'), 1.0)
for i in range(3): fx(bang(), W(26, 'e') - .04 + i*(W(26, 'daquele') - W(26, 'e') + .38)/3, .6 + .15*i)
fx(shh()[::-1], S(27) - .12, .5); fx(sino(2640), W(27, 'topo'), .6); fx(espada(), W(27, 'topo'), .4); fx(kick(), W(27, 'monte'), .7)
fx(bang(), DROP, 1.0); fx(asas(1.0, 5), DROP + 3*B, .8); fx(suga(1.0), DROP + 6*B, .4); fx(pop(), DROP + 9*B, .7); fx(risca(.3), DROP + 9*B - .05, .6); fx(bang(), DROP + 11*B, .8)
fx(asas(2.4, 4), S(28), .4); fx(espada(), OLHO, .8); fx(trovao(), OLHO, 1.1); fx(rangido(1.0), OLHO - .1, .6)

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
    if not (DROP - .1 < a < S(28) - .2) and n not in ('rankRe', 'olhoB', 'olhoG', 'panqueca', 'gira360', 'encolhe', 'falou', 'epreta'): cue('whoosh', a - .3, .34)
for t, g in ((0, 1.2), (W(2, 'falou'), 1.0), (S(3), 1.2), (W(4, 'mandíbulo'), 1.2), (W(6, 'cobrar'), 1.2), (S(7), 1.3), (W(11, 'perdeu'), .9), (MOG, 1.5), (S(18) - .1, .9), (S(21) - .08, .8), (E(24) + .06, 1.1), (S(25) - .1, 1.4), (W(25, 'nunca'), 1.1), (W(26, 'metade'), 1.0), (W(26, 'daquele') + .3, 1.2), (DROP, 1.5), (OLHO, 1.5), (FIM - .05, .9)): cue('boom', t, g)
for n, w in ((1, 'betinho'), (4, 'primeiro'), (5, 'furinho'), (8, 'queixos'), (9, 'batata'), (10, 'lisa'), (13, 'queixo'), (13, 'garantia'), (15, 'voltou'), (16, 'de'), (18, 'sem'), (21, 'mestre'), (22, 'perdi'), (23, 'dormir'), (23, 'acordar'), (25, 'verdade'), (27, 'topo'), (28, 'partiu')): cue('hit', W(n, w), .6)
cue('riser', MOG - 2.6, .45); cue('riser', DROP - 2.55, .75); cue('riser', OLHO - 2.5, .5); cue('riser', TOT - 2.4, .3)
for i in range(4): cue('beat', E(14) + .1 + i*.3, 1.0)
cue('wind', S(8) - .1, .9); cue('wind', S(14), .6); cue('rumble', S(3) - .3, 1.2); cue('rumble', S(5), .7); cue('rumble', S(7), 1.2); cue('rumble', S(14), .9); cue('rumble', S(25), 1.0); cue('rumble', W(26, 'e'), 1.2); cue('rumble', OLHO, 1.3); cue('wind', DROP + 6*B, 1.0); cue('drop', S(25) - .1, .6); cue('drop', MOG, .8)
json.dump([{'tipo': 'arquivo', 'src': 'trilha.wav', 't': 0, 'g': 0.62}] + c, open('cues.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
json.dump(c, open('cues_sem_musica.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
