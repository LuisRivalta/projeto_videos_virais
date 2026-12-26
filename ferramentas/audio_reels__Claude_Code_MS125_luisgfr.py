# [CLAUDE-CODE-AUDIT]
# ID                 : 20261218-171502-a796
# Tipo de item       : Script Python
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Audio dos videos do perfil (generico)
# Assunto            : Gera as falas com edge-tts, monta a narracao com pausas e a linha do tempo das palavras, e mixa efeitos sonoros e trilha com ffmpeg, para qualquer video
# Origem             : solicitacao do usuario
# Motivo             : A parte 5 tem um coro de criancas dizendo Diz e faltava um filtro de voz para isso
# Criado em          : 2026-12-18 11:23:40
# Ultima modificacao : 2026-12-18 17:15:02
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
"""Audio dos videos do perfil (so biblioteca padrao + ffmpeg no PATH). Vale para qualquer video.

    python audio_reels__Claude_Code_MS125_luisgfr.py falas    <pasta>   # falas.txt -> falas/fNN.mp3+json (edge-tts)
    python audio_reels__Claude_Code_MS125_luisgfr.py narracao <pasta>   # -> vo.wav, timeline.json e timeline.js
    python audio_reels__Claude_Code_MS125_luisgfr.py mix      <pasta>   # vo.wav + cues.json -> mix.wav

Configuracao opcional em <pasta>/audio.json:
    {"voz": "pt-BR-AntonioNeural", "rapido": 1.12, "gap": 0.12, "gaps": {"2": 0.35}, "inicio": 0.25, "cauda": 4.2}
("gaps": pausa depois da fala N; "cauda": segundos depois da ultima fala, para o final e a pergunta;
 "vozes": {"12": "pt-BR-FranciscaNeural"} troca a voz de uma fala; "filtros": {"12": "telefone"} aplica um filtro.)
"""
import json
import os
import subprocess
import sys
from pathlib import Path

NARRADOR = Path(__file__).with_name('narracao__Claude_Code_MS125_luisgfr.py')   # edge-tts + tempo de cada palavra
PADRAO = {'voz': 'pt-BR-AntonioNeural', 'rapido': 1.12, 'gap': 0.12, 'gaps': {}, 'inicio': 0.25, 'cauda': 4.2}
FILTROS = {# comédia: bonequinho em pânico (17% mais agudo), alto-falante de estação e voz que vem do céu
           'prefeito': ',asetrate=28080,aresample=48000,atempo=0.8547,acompressor=threshold=0.12:ratio=4,volume=1.5',
           'estacao': ',highpass=f=500,lowpass=f=3400,acompressor=threshold=0.1:ratio=6,aecho=0.8:0.6:110|220:0.35|0.2,volume=3.4,alimiter=limit=0.8',
           'ceu': ',asetrate=21120,aresample=48000,atempo=1.1364,lowpass=f=2600,aecho=0.8:0.7:120|260:0.4|0.25,volume=1.5',
           # valentão de queixo quadrado: 22% mais grave, comprimido e com sala
           'chad': ',asetrate=18700,aresample=48000,atempo=1.2834,bass=g=5:f=110,acompressor=threshold=0.12:ratio=5,aecho=0.8:0.55:55|130:0.3|0.18,volume=1.7',
           # gigante do tamanho de uma montanha: 32% mais grave, com eco de vale
           'gigante': ',asetrate=16320,aresample=48000,atempo=1.4706,bass=g=7:f=90,acompressor=threshold=0.1:ratio=6,aecho=0.8:0.75:180|390|620:0.45|0.3|0.18,volume=1.9,alimiter=limit=0.85',
           'telefone': ',highpass=f=420,lowpass=f=3000,acompressor=threshold=0.1:ratio=6,volume=1.6',   # voz saindo do celular
           # voz "do outro lado": 8% mais grave sem mudar a duração (fala do edge-tts em 24 kHz) + eco curto
           'outra': ',asetrate=22080,aresample=48000,atempo=1.0870,aecho=0.8:0.5:70:0.22',
           # criança: 22% mais aguda sem mudar a duração + eco leve; "_tel" sai pelo celular
           'crianca': ',asetrate=29280,aresample=48000,atempo=0.8197,aecho=0.8:0.4:45:0.18',
           'crianca_tel': ',asetrate=29280,aresample=48000,atempo=0.8197,highpass=f=420,lowpass=f=3000,acompressor=threshold=0.1:ratio=6,volume=1.6',
           # mulher de voz mais grave (8%) e velhinho trêmulo
           'madura': ',asetrate=22080,aresample=48000,atempo=1.0870,bass=g=2:f=180',
           'velho': ',asetrate=25400,aresample=48000,atempo=0.9449,vibrato=f=6.5:d=0.45,highpass=f=180',
           # velha: 15% mais grave
           'grave': ',asetrate=20400,aresample=48000,atempo=1.1765',
           # coisa que fala pela boca de alguém: bem grave, tremida e com eco duplo
           'zeladora': ',asetrate=18000,aresample=48000,atempo=1.3333,vibrato=f=7:d=0.35,aecho=0.8:0.6:40|95:0.45|0.3,volume=1.4',
           # coro de crianças: voz de criança dobrada em várias camadas defasadas
           'coro': ',asetrate=29280,aresample=48000,atempo=0.8197,chorus=0.6:0.9:45|70|95|120:0.5|0.45|0.4|0.35:0.3|0.5|0.4|0.6:2|3|2.5|3.5,aecho=0.8:0.6:80|160:0.4|0.25,volume=1.6'}


def ff(*args):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, args)], check=True)


def conf(p):
    c = dict(PADRAO)
    f = p / 'audio.json'
    if f.exists():
        c.update(json.loads(f.read_text(encoding='utf-8')))
    return c


def linhas_de(p):
    return [l.strip() for l in (p / 'falas.txt').read_text(encoding='utf-8').splitlines() if l.strip()]


def falas(p):
    c = conf(p)
    (p / 'falas').mkdir(exist_ok=True)
    for i, texto in enumerate(linhas_de(p), 1):
        saida = p / 'falas' / f'f{i:02d}'
        env = dict(os.environ, NARRACAO_VOZ=c.get('vozes', {}).get(str(i), c['voz']))   # "vozes": {"12": outra voz}
        subprocess.run([sys.executable, str(NARRADOR), texto, str(saida)], check=True, env=env, stdout=subprocess.DEVNULL)
        print(f'{i:02d} {texto}')


def narracao(p):
    c = conf(p)
    tmp = p / 'tmp'
    tmp.mkdir(exist_ok=True)
    t, linhas, partes = c['inicio'], [], []
    for i, texto in enumerate(linhas_de(p), 1):
        ws = json.loads((p / 'falas' / f'f{i:02d}.json').read_text(encoding='utf-8'))
        a = max(0.0, ws[0]['t'] - 0.04)
        b = ws[-1]['t'] + ws[-1]['d'] + 0.08
        wav = tmp / f'f{i:02d}.wav'
        af = f"atempo={c['rapido']}" + FILTROS.get(c.get('filtros', {}).get(str(i)), '')   # "filtros": {"12": "telefone"}
        ff('-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', p / 'falas' / f'f{i:02d}.mp3', '-af', af, '-ar', 48000, '-ac', 1, wav)
        dur = (b - a) / c['rapido']
        linhas.append({'n': i, 'texto': texto, 's': round(t, 3), 'e': round(t + dur, 3),
                       'w': [{'w': w['w'], 't': round(t + (w['t'] - a) / c['rapido'], 3)} for w in ws]})
        partes.append((wav, t))
        t += dur + float(c['gaps'].get(str(i), c['gap']))
    total = round(linhas[-1]['e'] + c['cauda'], 2)
    entradas, cadeia = [], []
    for k, (wav, ini) in enumerate(partes):
        entradas += ['-i', wav]
        ms = int(ini * 1000)
        cadeia.append(f'[{k}]adelay={ms}|{ms}[p{k}]')
    rot = ''.join(f'[p{k}]' for k in range(len(partes)))
    grafo = ';'.join(cadeia) + f';{rot}amix=inputs={len(partes)}:normalize=0,apad=whole_dur={total}[a]'
    ff(*entradas, '-filter_complex', grafo, '-map', '[a]', '-ar', 48000, '-ac', 1, p / 'vo.wav')
    tl = {'total': total, 'linhas': linhas}
    (p / 'timeline.json').write_text(json.dumps(tl, ensure_ascii=False, indent=1), encoding='utf-8')
    (p / 'timeline.js').write_text('export default ' + json.dumps(tl, ensure_ascii=False) + ';\n', encoding='utf-8')
    for l in linhas:
        print(f"{l['n']:02d} {l['s']:6.2f}-{l['e']:6.2f}  " + ' '.join(f"{w['w']}@{w['t']:.2f}" for w in l['w']))
    print('total', total)


# efeitos sintetizados (fonte do ffmpeg)
SFX = {
    'whoosh':  "anoisesrc=c=pink:a=0.9:d=0.5,highpass=f=500,lowpass=f=4000,afade=t=in:d=0.32:curve=exp,afade=t=out:st=0.32:d=0.18",
    'boom':    "aevalsrc='0.9*sin(2*PI*(58-30*t)*t)*exp(-2.6*t)+0.25*sin(2*PI*29*t)*exp(-2*t)':d=1.6",
    'hit':     "aevalsrc='0.8*sin(2*PI*(140-80*t)*t)*exp(-11*t)':d=0.35",
    'tick':    "aevalsrc='0.6*sin(2*PI*2400*t)*exp(-110*t)':d=0.06",
    'beat':    "aevalsrc='0.9*sin(2*PI*48*t)*exp(-16*t)+0.7*sin(2*PI*48*(t-0.24))*exp(-16*(t-0.24))*gte(t,0.24)':d=0.7",
    'riser':   "aevalsrc='0.35*sin(2*PI*(180*t+260*t*t))*(t/2.5)^2':d=2.5",
    'drop':    "aevalsrc='0.95*sin(2*PI*(70-34*t/3.5)*t)*exp(-0.9*t)+0.3*sin(2*PI*35*t)*exp(-1.1*t)':d=3.5",
    'plane':   "anoisesrc=c=pink:a=0.8:d=3.4,bandpass=f=150:width_type=h:w=140,volume='1.8*sin(PI*t/3.4)':eval=frame",
    'crackle': "anoisesrc=c=velvet:a=0.7:d=2.2,highpass=f=900,afade=t=in:d=0.3,afade=t=out:st=1.6:d=0.6",
    'thud':    "aevalsrc='0.9*sin(2*PI*(90-50*t)*t)*exp(-9*t)':d=0.6,lowpass=f=600",
    'ring':    "aevalsrc='0.06*sin(2*PI*3100*t)':d=3,afade=t=in:d=0.4,afade=t=out:st=1.8:d=1.2",
    'flash':   "anoisesrc=c=white:a=0.5:d=0.25,highpass=f=3000,afade=t=out:d=0.25",
    'pop':     "aevalsrc='0.7*sin(2*PI*(900-600*t)*t)*exp(-30*t)':d=0.12",                       # rebite estourando
    'creak':   "aevalsrc='0.5*sin(2*PI*(60+25*sin(2*PI*3*t))*t)*(1-exp(-4*t))':d=1.6,afade=t=out:st=1.0:d=0.6",   # metal gemendo
    'rumble':  "anoisesrc=c=brown:a=0.9:d=3.0,lowpass=f=180,afade=t=in:d=0.4,afade=t=out:st=2.2:d=0.8",       # onda grave
    'splash':  "anoisesrc=c=pink:a=0.9:d=1.0,lowpass=f=1400,afade=t=in:d=0.05,afade=t=out:st=0.2:d=0.8",
    'squelch': "anoisesrc=c=brown:a=0.8:d=0.6,bandpass=f=320:width_type=h:w=200,volume='1.6*abs(sin(2*PI*3*t))':eval=frame",
    'wind':    "anoisesrc=c=pink:a=0.5:d=3.0,bandpass=f=700:width_type=h:w=500,afade=t=in:d=0.8,afade=t=out:st=2.0:d=1.0",
    'sniff':   "anoisesrc=c=white:a=0.4:d=0.5,bandpass=f=2500:width_type=h:w=1800,volume='abs(sin(2*PI*4*t))':eval=frame",
    # terror
    'sting':   "aevalsrc='0.45*(sin(2*PI*622*t)+sin(2*PI*659*t)+sin(2*PI*698*t)+0.6*sin(2*PI*1244*t))*exp(-1.4*t)+0.6*sin(2*PI*(80-40*t)*t)*exp(-4*t)':d=2.6",
    'rasga':   "anoisesrc=c=white:a=0.8:d=0.5,bandpass=f=2400:width_type=h:w=2600,volume='0.55+0.45*sin(2*PI*41*t)':eval=frame,afade=t=out:st=0.3:d=0.2",
    'chama':   "aevalsrc='0.22*sin(2*PI*425*t)*lt(mod(t,1.1),0.55)':d=1.6,highpass=f=300,lowpass=f=3000",   # tom de chamada
    'vibra':   "aevalsrc='0.5*sin(2*PI*165*t)*lt(mod(t,0.45),0.28)':d=0.9,lowpass=f=900",
    # cantiga de ninar distante, desafinada e com eco (4 s)
    'ninar':   "aevalsrc='0.16*sin(2*PI*(if(lt(t,0.6),523,if(lt(t,1.2),440,if(lt(t,1.8),494,if(lt(t,2.6),392,if(lt(t,3.2),440,330))))))*(1+0.004*sin(2*PI*5*t))*t)*(0.6+0.4*abs(sin(PI*t/0.6)))':d=4,aecho=0.8:0.7:300|600:0.5|0.35,lowpass=f=2200,afade=t=in:d=0.4,afade=t=out:st=3.2:d=0.8",
    'rosna':   "anoisesrc=c=brown:a=0.9:d=1.4,bandpass=f=170:width_type=h:w=120,volume='2.2*(0.6+0.4*sin(2*PI*23*t))':eval=frame,afade=t=in:d=0.2,afade=t=out:st=1.0:d=0.4",   # cachorro
    'bate':    "aevalsrc='0.9*(sin(2*PI*(110-60*t)*t)*exp(-30*t)+sin(2*PI*(110-60*(t-0.28))*(t-0.28))*exp(-30*(t-0.28))*gte(t,0.28)+sin(2*PI*(110-60*(t-0.56))*(t-0.56))*exp(-30*(t-0.56))*gte(t,0.56))':d=0.9,lowpass=f=800",   # três batidas na porta
}
# efeitos que pedem "d" (duração)
SFXD = {
    'drone': "aevalsrc='0.22*sin(2*PI*55*t)+0.16*sin(2*PI*58.4*t)+0.07*sin(2*PI*110.7*t)+0.04*sin(2*PI*329*t)*sin(2*PI*0.2*t)':d={d},afade=t=in:d=1.5,afade=t=out:st={o}:d=1.5",
    'tv':    "anoisesrc=c=pink:a=0.5:d={d},bandpass=f=900:width_type=h:w=900,volume='0.35+0.3*abs(sin(2*PI*1.7*t))*abs(sin(2*PI*0.6*t))':eval=frame,afade=t=in:d=0.3,afade=t=out:st={o}:d=1.5",
}


def mix(p):
    tl = json.loads((p / 'timeline.json').read_text(encoding='utf-8'))
    cues = json.loads((p / 'cues.json').read_text(encoding='utf-8'))
    total = tl['total']
    partes = ['[0]volume=1.25[vo]', f"anoisesrc=c=brown:a=0.5:d={total},lowpass=f=650,volume=0.05[amb]"]
    rot = ['[vo]', '[amb]']
    extras = []
    for k, c in enumerate(cues):
        tipo, t, g = c['tipo'], c['t'], c.get('g', 1.0)
        ms = int(max(0, t) * 1000)
        if tipo == 'pulso':                      # trilha tensa: pulso grave em 110 bpm
            d = c['d']
            src = (f"aevalsrc='0.5*sin(2*PI*55*t)*exp(-7*mod(t,0.545))+0.12*sin(2*PI*220*t)*exp(-5*mod(t,2.18))'"
                   f":d={d},afade=t=in:d=0.8,afade=t=out:st={d - 0.25}:d=0.25")
        elif tipo == 'pad':                      # acorde menor suave
            d = c['d']
            src = (f"aevalsrc='0.22*(sin(2*PI*110*t)+sin(2*PI*130.81*t)+sin(2*PI*164.81*t)+0.5*sin(2*PI*220*t))':d={d},"
                   f"tremolo=f=0.3:d=0.3,afade=t=in:d=1.5,afade=t=out:st={d - 2}:d=2")
        elif tipo == 'arquivo':
            src = ''
        elif tipo in SFXD:
            src = SFXD[tipo].format(d=c['d'], o=max(0.1, c['d'] - 1.5))
        else:
            src = SFX[tipo]
        if tipo == 'arquivo':                    # som pronto da pasta (ex.: trilha.wav): {"tipo":"arquivo","src":"trilha.wav","t":0}
            extras.append(p / c['src'])
            partes.append(f'[{len(extras)}]aformat=channel_layouts=mono,volume={g},adelay={ms}|{ms}[c{k}]')
            rot.append(f'[c{k}]')
            continue
        partes.append(f'{src},volume={g},adelay={ms}|{ms}[c{k}]')
        rot.append(f'[c{k}]')
    # "ganho" no audio.json: volume fixo + limitador, para o drop da música bater mais forte que a fala (o loudnorm achata)
    ganho = conf(p).get('ganho')
    norma = f'volume={ganho},alimiter=limit=0.89:level=false:attack=3:release=60' if ganho else 'loudnorm=I=-14:TP=-1.0:LRA=9'
    grafo = ';'.join(partes) + f";{''.join(rot)}amix=inputs={len(rot)}:normalize=0,atrim=0:{total},{norma}[a]"
    ff('-i', p / 'vo.wav', *[x for e in extras for x in ('-i', e)], '-filter_complex', grafo, '-map', '[a]', '-ar', 48000, '-ac', 2, p / 'mix.wav')
    print('mix.wav', total, 's,', len(cues), 'efeitos')


if __name__ == '__main__':
    {'falas': falas, 'narracao': narracao, 'mix': mix}[sys.argv[1]](Path(sys.argv[2]).resolve())
