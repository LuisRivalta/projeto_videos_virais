# [CLAUDE-CODE-AUDIT]
# ID                 : 20261218-111245-3f1c
# Tipo de item       : Script Python
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Audio do video Onoda v2
# Assunto            : Monta a narracao com pausas controladas, gera a linha do tempo das palavras e mixa efeitos sonoros, trilha e ambiente com ffmpeg
# Origem             : solicitacao do usuario
# Motivo             : Arquivo movido de onoda\v2 para onoda\arquivos\v2 na reorganizacao de pastas pedida pelo usuario; conteudo sem mudanca
# Criado em          : 2026-12-18 10:46:22
# Ultima modificacao : 2026-12-18 11:12:45
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
"""Audio do video do Onoda v2 (so biblioteca padrao + ffmpeg no PATH).

    python audio_onoda__Claude_Code_MS125_luisgfr.py narracao   # falas/fNN.mp3+json -> vo.wav e timeline.json
    python audio_onoda__Claude_Code_MS125_luisgfr.py mix         # vo.wav + cues.json -> mix.wav (efeitos, trilha, ambiente)
"""
import json
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAPIDO = 1.12                      # narracao de Reels: 12% mais rapida, sem mudar o tom
GAP = 0.12                         # pausa padrao entre falas
GAPS = {2: 0.35, 8: 0.3, 9: 0.25, 10: 0.25, 11: 0.35, 13: 0.3, 16: 1.4, 17: 1.0, 18: 0.7}   # pausa depois da fala N
INICIO, CAUDA = 0.25, 4.2          # respiro antes da 1a fala; final (queda, grave, pergunta)


def ff(*args):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, args)], check=True)


def narracao():
    falas = [l.strip() for l in (AQUI / 'falas.txt').read_text(encoding='utf-8').splitlines() if l.strip()]
    tmp = AQUI / 'tmp'; tmp.mkdir(exist_ok=True)
    t, linhas, partes = INICIO, [], []
    for i, texto in enumerate(falas, 1):
        ws = json.loads((AQUI / 'falas' / f'f{i:02d}.json').read_text(encoding='utf-8'))
        a = max(0.0, ws[0]['t'] - 0.04)
        b = ws[-1]['t'] + ws[-1]['d'] + 0.08
        wav = tmp / f'f{i:02d}.wav'
        ff('-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', AQUI / 'falas' / f'f{i:02d}.mp3', '-af', f'atempo={RAPIDO}', '-ar', 48000, '-ac', 1, wav)
        dur = (b - a) / RAPIDO
        linhas.append({'n': i, 'texto': texto, 's': round(t, 3), 'e': round(t + dur, 3),
                       'w': [{'w': w['w'], 't': round(t + (w['t'] - a) / RAPIDO, 3)} for w in ws]})
        partes.append((wav, t))
        t += dur + GAPS.get(i, GAP)
    total = round(linhas[-1]['e'] + CAUDA, 2)
    entradas, cadeia = [], []
    for k, (wav, ini) in enumerate(partes):
        entradas += ['-i', wav]
        ms = int(ini * 1000)
        cadeia.append(f'[{k}]adelay={ms}|{ms}[p{k}]')
    rotulos = ''.join(f'[p{k}]' for k in range(len(partes)))
    grafo = ';'.join(cadeia) + f';{rotulos}amix=inputs={len(partes)}:normalize=0,apad=whole_dur={total}[a]'
    ff(*entradas, '-filter_complex', grafo, '-map', '[a]', '-ar', 48000, '-ac', 1, AQUI / 'vo.wav')
    (AQUI / 'timeline.json').write_text(json.dumps({'total': total, 'linhas': linhas}, ensure_ascii=False, indent=1), encoding='utf-8')
    for l in linhas:
        print(f"{l['n']:02d} {l['s']:6.2f}-{l['e']:6.2f}  {l['texto']}")
    print('total', total)


# efeitos sintetizados (fonte do ffmpeg); D = duracao
SFX = {
    'whoosh':  (0.5, "anoisesrc=c=pink:a=0.9:d=0.5,highpass=f=500,lowpass=f=4000,afade=t=in:d=0.32:curve=exp,afade=t=out:st=0.32:d=0.18"),
    'boom':    (1.6, "aevalsrc='0.9*sin(2*PI*(58-30*t)*t)*exp(-2.6*t)+0.25*sin(2*PI*29*t)*exp(-2*t)':d=1.6"),
    'hit':     (0.35, "aevalsrc='0.8*sin(2*PI*(140-80*t)*t)*exp(-11*t)':d=0.35"),
    'tick':    (0.06, "aevalsrc='0.6*sin(2*PI*2400*t)*exp(-110*t)':d=0.06"),
    'beat':    (0.7, "aevalsrc='0.9*sin(2*PI*48*t)*exp(-16*t)+0.7*sin(2*PI*48*(t-0.24))*exp(-16*(t-0.24))*gte(t,0.24)':d=0.7"),
    'riser':   (2.5, "aevalsrc='0.35*sin(2*PI*(180*t+260*t*t))*(t/2.5)^2':d=2.5"),
    'drop':    (3.5, "aevalsrc='0.95*sin(2*PI*(70-34*t/3.5)*t)*exp(-0.9*t)+0.3*sin(2*PI*35*t)*exp(-1.1*t)':d=3.5"),
    'plane':   (3.4, "anoisesrc=c=pink:a=0.8:d=3.4,bandpass=f=150:width_type=h:w=140,volume='1.8*sin(PI*t/3.4)':eval=frame"),
    'crackle': (2.2, "anoisesrc=c=velvet:a=0.7:d=2.2,highpass=f=900,afade=t=in:d=0.3,afade=t=out:st=1.6:d=0.6"),
    'thud':    (0.6, "aevalsrc='0.9*sin(2*PI*(90-50*t)*t)*exp(-9*t)':d=0.6,lowpass=f=600"),
    'ring':    (3.0, "aevalsrc='0.06*sin(2*PI*3100*t)':d=3,afade=t=in:d=0.4,afade=t=out:st=1.8:d=1.2"),
    'flash':   (0.25, "anoisesrc=c=white:a=0.5:d=0.25,highpass=f=3000,afade=t=out:d=0.25"),
}


def mix():
    tl = json.loads((AQUI / 'timeline.json').read_text(encoding='utf-8'))
    cues = json.loads((AQUI / 'cues.json').read_text(encoding='utf-8'))
    total = tl['total']
    partes = ['[0]volume=1.25[vo]', f"anoisesrc=c=brown:a=0.5:d={total},lowpass=f=650,volume=0.07[amb]"]
    rot = ['[vo]', '[amb]']
    for k, c in enumerate(cues):
        tipo, t, g = c['tipo'], c['t'], c.get('g', 1.0)
        ms = int(max(0, t) * 1000)
        if tipo == 'pulso':                      # trilha tensa: pulso grave em 110 bpm + nota aguda a cada compasso
            d = c['d']
            src = (f"aevalsrc='0.5*sin(2*PI*55*t)*exp(-7*mod(t,0.545))+0.12*sin(2*PI*220*t)*exp(-5*mod(t,2.18))"
                   f"*gte(mod(t,2.18),0)':d={d},afade=t=in:d=0.8,afade=t=out:st={d - 0.25}:d=0.25")
        elif tipo == 'pad':                      # acorde menor suave para o final
            d = c['d']
            src = (f"aevalsrc='0.22*(sin(2*PI*110*t)+sin(2*PI*130.81*t)+sin(2*PI*164.81*t)+0.5*sin(2*PI*220*t))':d={d},"
                   f"tremolo=f=0.3:d=0.3,afade=t=in:d=1.5,afade=t=out:st={d - 2}:d=2")
        else:
            src = SFX[tipo][1]
        partes.append(f"{src},volume={g},adelay={ms}|{ms}[c{k}]")
        rot.append(f'[c{k}]')
    grafo = ';'.join(partes) + f";{''.join(rot)}amix=inputs={len(rot)}:normalize=0,atrim=0:{total},loudnorm=I=-14:TP=-1.0:LRA=9[a]"
    ff('-i', AQUI / 'vo.wav', '-filter_complex', grafo, '-map', '[a]', '-ar', 48000, '-ac', 2, AQUI / 'mix.wav')
    print('mix.wav', total, 's,', len(cues), 'efeitos')


if __name__ == '__main__':
    {'narracao': narracao, 'mix': mix}[sys.argv[1]]()
