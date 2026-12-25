"""Trilha cômica e efeitos próprios de Rabicópolis (numpy), presos ao timeline.json. Gera trilha.wav e cues.json."""
import json, wave
import numpy as np
SR = 48000
tl = json.load(open('timeline.json', encoding='utf-8')); L = tl['linhas']; TOT = tl['total']
S = lambda n: L[n-1]['s']
E = lambda n: L[n-1]['e']
def W(n, w):
    return next(x['t'] for x in L[n-1]['w'] if x['w'].lower().strip('.,!?:…') == w)
out = np.zeros(int((TOT + 1) * SR)); rng = np.random.default_rng(3)
def put(x, t, g=1.0):
    i = int(t * SR); x = x[:max(0, len(out) - i)]; out[i:i+len(x)] += g * x
def T(d): return np.arange(int(d * SR)) / SR
f = lambda m: 440 * 2 ** ((m - 69) / 12)
def pizz(m, d=0.35):
    t = T(d); w = f(m); return (np.sin(2*np.pi*w*t) + .5*np.sin(4*np.pi*w*t)*np.exp(-9*t) + .25*np.sin(6*np.pi*w*t)*np.exp(-16*t)) * np.exp(-11*t) * np.minimum(1, t*400)
def marimba(m, d=0.4):
    t = T(d); w = f(m); return (np.sin(2*np.pi*w*t) + .35*np.sin(2*np.pi*3.93*w*t)*np.exp(-22*t)) * np.exp(-9*t) * np.minimum(1, t*500)
def tuba(m, d=0.3):
    t = T(d); w = f(m); return np.tanh(2*np.sin(2*np.pi*w*t)) * np.minimum(1, t*70) * np.clip((d-t)*18, 0, 1) * .55
def metal(m, d):
    t = T(d); w = f(m); s = sum(np.sin(2*np.pi*w*k*t)/k for k in range(1, 7)); return s * np.minimum(1, t*40) * np.clip((d-t)*14, 0, 1) * .4
def cordas(m, d, vib=5.5):
    t = T(d); w = f(m); ph = 2*np.pi*w*t + .22*w/300*np.sin(2*np.pi*vib*t)*np.minimum(1, t*3); s = sum(np.sin(k*ph)/k**1.3 for k in range(1, 8)); return s * np.minimum(1, t*6) * np.clip((d-t)*7, 0, 1) * .4
def coro(m, d):
    t = T(d); return sum(np.sin(2*np.pi*f(m+x)*t + .6*np.sin(2*np.pi*4.6*t+x*9)) for x in (0, .08, -.08, 12.05)) * np.minimum(1, t*2) * np.clip((d-t)*3, 0, 1) * .25
def shaker(d=.05): t = T(d); return rng.normal(0, .3, len(t)) * np.exp(-70*t)
def oompah(a, b, bpm, prog, mel=None, g=1.0):
    """baixo de tuba no tempo, pizzicato no contratempo e melodia de marimba"""
    q = 60 / bpm; n = 0; t = a
    while t < b - .05:
        r, q3 = prog[(n // 4) % len(prog)]
        if n % 2 == 0: put(tuba(r - 12 + (7 if n % 4 == 2 else 0), q*.8), t, .5*g)
        else:
            for x in (0, q3, 7): put(pizz(r + 12 + x), t, .2*g)
        put(shaker(), t + q/2, .22*g)
        if mel:
            for k in range(2):
                m = mel[(n*2 + k) % len(mel)]
                if m is not None and t + k*q/2 < b: put(marimba(m), t + k*q/2, .33*g)
        t += q; n += 1
MAJ, MIN = 4, 3
fel = [(60, MAJ), (65, MAJ), (67, MAJ), (60, MAJ)]
m1 = [72, None, 76, 79, None, 76, 72, None, 77, None, 81, 84, None, 81, 77, None, 79, 83, 86, None, 83, 79, None, 74, 76, 79, 84, None, 79, None, 72, None]
sorr = [(57, MIN), (57, MIN), (52, MAJ), (57, MIN)]
m2 = [69, None, None, 72, None, 71, None, 68, 69, None, 76, None, 75, None, None, None, 68, None, None, 71, None, 74, None, 71, 72, None, 69, None, 64, None, None, None]
oompah(0.0, S(3) - .05, 176, sorr, m2, .9)                                   # terremoto, correria
oompah(S(3), W(5, 'é') - .05, 138, fel, m1)                                  # cidade e Torresmo
for k in range(int((W(8, 'gelado') - S(6)) / .11)):                          # suspense: tremolo
    put(cordas([45, 46][k % 2], .13), S(6) + k*.11, .16 + .16*k*.11/(W(8, 'gelado')-S(6)))
oompah(W(8, 'virou') - .1, S(12) - .05, 150, fel, m1)                        # estação e turistas
oompah(S(14), S(16) - .02, 112, sorr, m2, 1.05)                              # a pulga malandra
oompah(S(16), S(17) - .05, 184, sorr, m2, .8)                                # coceira
for k in range(int((S(18) - S(17)) / .1)): put(cordas([57, 58, 60, 61][min(3, k // 6)], .12), S(17) + k*.1, .2)
for m, d in ((84, 0), (88, .1), (91, .2), (96, .3), (100, .42)): put(marimba(m, .9), W(19, 'tapete') - .1 + d, .32)   # tapete brilhando
put(sum(cordas(m, 1.9) for m in (72, 76, 79)), W(19, 'tapete') - .1, .1)
oompah(S(21) - .3, S(22) - .1, 208, fel, m1, 1.05)                           # galope do arrastão
oompah(S(23) - .1, W(24, 'rádio') - .1, 126, [(65, MAJ), (60, MAJ)], [77, None, 81, None, 84, None, 81, 79, 76, None, 79, None, 84, None, None, None], .9)
for m in (33, 40, 45): put(coro(m, S(27) - S(25) - .1), S(25) + .05, .22)    # a torre desce
for k, m in enumerate((57, 56, 53, 52)): put(coro(m, .95), S(26) + k*.62, .34)
oompah(S(27) - .05, S(28) - .1, 200, sorr, m2, .9)
t = S(28) - .05                                                               # violino do discurso
for m, d in ((76, .55), (74, .4), (72, .55), (71, .4), (69, .9)): put(cordas(m, d + .12), t, .3); put(cordas(m - 9, d + .1), t, .12); t += d
oompah(S(32) + .1, S(33) - .05, 138, fel, m1, .8)
for k, (m, d) in enumerate(((67, .14), (67, .14), (67, .14), (72, .5))): put(metal(m, d) + metal(m + 4, d) + metal(m + 7, d), S(33) - .05 + k*.15, .17)   # fanfarra
oompah(S(33) + .7, S(34) + .5, 150, fel, m1, 1.05)
oompah(S(35) - .02, W(35, 'só') - .1, 138, fel, m1, .7)
# ---- efeitos próprios ----
def sino(): t = T(1.2); return sum(np.sin(2*np.pi*x*t)*np.exp(-d*t) for x, d in ((1320, 4), (2650, 6), (3960, 9))) * .4
def apito(d=.8): t = T(d); return sum(np.sin(2*np.pi*x*t*(1 + .004*np.sin(30*t))) for x in (622, 740, 932)) * np.minimum(1, t*25) * np.clip((d-t)*8, 0, 1) * .3 + rng.normal(0, .05, len(t)) * np.clip((d-t)*8, 0, 1)
def chuf(): t = T(.16); return np.convolve(rng.normal(0, .6, len(t)), np.ones(9)/9, 'same') * np.exp(-20*t)
def boing(): t = T(.5); return np.sin(2*np.pi*(190*t + 55*np.sin(2*np.pi*9*t)/9 + 160*t*t)) * np.exp(-6*t)
def bipe(d=.13): t = T(d); return np.sign(np.sin(2*np.pi*1980*t)) * np.clip((d-t)*80, 0, 1) * .3
def sirene(d): t = T(d); return np.tanh(2*np.sin(2*np.pi*(700*t - 210*np.cos(2*np.pi*1.9*t)/(2*np.pi*1.9)))) * .25 * np.minimum(1, t*10) * np.clip((d-t)*8, 0, 1)
def risca(): t = T(.45); return np.sin(2*np.pi*(1500*t - 1500*t*t)*(1 + .3*np.sin(60*t))) * .4 * np.exp(-3*t) + rng.normal(0, .25, len(t)) * np.exp(-7*t)
def aspira(d): t = T(d); x = np.diff(rng.normal(0, 1, len(t) + 1)); x = np.convolve(x, np.ones(5)/5, 'same'); return x * (t/d)**1.5 * np.clip((d-t)*12, 0, 1) * (1 + .4*np.sin(2*np.pi*24*t)) * 1.3
def late(): t = T(.2); return np.tanh(4*np.sin(2*np.pi*(430*t - 700*t*t))) * np.exp(-14*t) * np.minimum(1, t*200) * .5
def desce(): t = T(.33); return np.sin(2*np.pi*(1500*t - 1500*t*t)) * .35 * np.minimum(1, t*20)
def pingo(): t = T(.25); return np.sin(2*np.pi*(500*t + 1500*t*t)) * np.exp(-14*t)
put(late(), W(1, 'cachorro'), .5); put(late(), W(1, 'cachorro') + .26, .5)
put(late(), S(4) + .25, .4); put(late(), W(4, 'vira-lata') + .3, .4)
put(boing(), W(8, 'estação') - .1, .45); put(sino(), W(8, 'estação') + .1, .4); put(sino(), W(8, 'estação') + .45, .4); put(sino(), S(9) - .05, .3)
put(apito(), W(9, 'chegando') - .1, .4); put(apito(.35), S(13) - .1, .35)
for k in range(9): put(chuf(), W(9, 'chegando') + .15*k + .01*k*k, .5)
for k in range(12): put(chuf(), S(13) + max(0, .16*k - .004*k*k), .5)
for x in (0, .33): put(pingo(), W(10, 'câmera') + x, .3)
put(aspira(S(13) - W(12, 'fungada') + .4), W(12, 'fungada'), .8)
put(boing(), W(13, 'chapéus') + .3, .4); put(boing(), W(14, 'perdeu'), .4)
for k in range(24): put(shaker(.07), S(16) + .07*k, .5)
put(boing(), W(18, 'sentiu'), .55); put(desce(), W(20, 'sentou') - .15, .5)
put(late(), W(23, 'adotou') + .1, .4); put(late(), W(23, 'adotou') + .4, .4)
put(risca(), W(24, 'rádio') - .1, .55)
put(sirene(S(28) - S(27)), S(27) - .05, .33)
for x in (0, .2, .4): put(bipe(), S(30) + x, .55)
t0, t1 = S(31), W(31, 'meio') + .1
for k in range(12): put(bipe(.035), t0 + (t1 - t0) * (k/12)**.8, .22)
put(bipe(.45), t1, .4); put(sino(), W(32, 'normal'), .35)
put(risca(), S(34) + .48, .3); put(desce(), W(35, 'banho') - .22, .6)
put(pingo(), E(36) + .45, .6); put(pingo(), E(36) + 1.5, .4)
# a trilha abaixa enquanto alguém fala
alvo = np.ones(len(out))
for l in L: alvo[int(max(0, l['s'] - .08)*SR):int((l['e'] + .05)*SR)] = .3 if l['n'] == 9 else .47
k = int(.06*SR); cs = np.cumsum(np.concatenate([np.full(k, alvo[0]), alvo])); out *= ((cs[k:] - cs[:-k]) / k)
x = np.clip(out[:int(TOT*SR)] * .55, -1, 1)
with wave.open('trilha.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
print('pico', round(float(np.abs(out).max()), 2))
c = [{'tipo': 'arquivo', 'src': 'trilha.wav', 't': 0, 'g': 0.62}]
def cue(tipo, t, g=.7, **k): c.append({'tipo': tipo, 't': round(max(0, t), 3), 'g': g, **k})
cenas = json.loads([l for l in open('cenas.txt', encoding='utf-8') if l.startswith('[[')][0])
for a, b, n in cenas[1:-2]:
    if n not in ('visor', 'olho', 'lambe', 'para', 'paralisa', 'focinhoChega'): cue('whoosh', a - .3, .38)
for t, g in ((0, 1.1), (W(1, 'cachorro'), .7), (W(2, 'quase'), .9), (W(5, 'terremoto'), 1.0), (W(6, 'cachorrão'), .9), (W(20, 'sentou') + .2, .9), (W(21, 'arrastão'), .9), (W(25, 'veterinário'), .8), (W(35, 'banho') + .12, 1.3)): cue('boom', t, g)
for n, w in ((2, 'acabou'), (3, 'rabicópolis'), (4, 'torresmo'), (4, 'caramelo'), (8, 'encostou'), (8, 'estação'), (9, 'plataforma'), (10, 'pulgas'), (14, 'perdeu'), (16, 'coçava'), (17, 'acabou'), (19, 'tapete'), (21, 'três'), (22, 'sumiu'), (23, 'adotou'), (27, 'termômetro'), (28, 'honra'), (32, 'normal'), (33, 'ponto')): cue('hit', W(n, w), .6)
cue('rumble', 0, .9); cue('rumble', S(2), .7); cue('rumble', W(5, 'é'), .9); cue('rumble', S(21), .8); cue('rumble', S(26) + .3, .8)
for k in range(4): cue('thud', S(6) + .45 + .42*k, .7 + .1*k)
cue('thud', S(7) + .42, 1.3); cue('creak', W(8, 'gelado') - .1, .5); cue('squelch', W(8, 'encostou'), .5)
cue('beat', S(7) + .8, .7); cue('beat', S(8) - .3, .8); cue('wind', W(12, 'fungada'), .8); cue('wind', S(13), .9)
cue('hit', W(15, 'imobiliária') + .2, 1.0); cue('pop', S(14) + .2, .6)
cue('beat', S(17) + .1, .7); cue('beat', S(17) + .9, .8); cue('beat', S(17) + 1.6, .9)
for k in range(7): cue('tick', S(20) - .5 + .13*k, .5)
cue('squelch', S(21) + .1, .35); cue('crackle', W(21, 'arrastão'), .5); cue('pop', S(22) + .5, .7); cue('whoosh', S(22) + .6, .6)
cue('riser', S(26), .5); cue('beat', S(29) + .1, .8); cue('thud', E(29), 1.5); cue('flash', W(33, 'ponto'), .3)
for x in (.2, .5, .9): cue('flash', W(33, 'ponto') + x, .25)
cue('thud', W(35, 'banho') + .12, 1.4); cue('drop', S(36), .9); cue('splash', E(36) + .35, .7); cue('riser', TOT - 2.5, .3)
json.dump(c, open('cues.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
