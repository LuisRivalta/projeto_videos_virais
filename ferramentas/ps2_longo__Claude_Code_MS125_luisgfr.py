# [CLAUDE-CODE-AUDIT]
# ID                 : 20261218-155251-11a7
# Tipo de item       : Script Python
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Cena PS2 com a duracao da narracao
# Assunto            : Monta a pagina com o kit da skill ps2 e a cena da pasta, e gera quadros de revisao, capas ou o video mudo
# Origem             : iniciativa do Claude
# Motivo             : Caminho das skills vem da pasta do usuario ou da variavel ANIMATION_SKILLS, para funcionar em outro PC
# Criado em          : 2026-12-18 13:50:35
# Ultima modificacao : 2026-12-18 15:52:51
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
"""Cena da skill /ps2 com a duração da narração (o build.py da skill só faz 4,4 s).

    python ps2_longo__Claude_Code_MS125_luisgfr.py <pasta> --snap 1.5,6,12   # quadros de revisão em <pasta>/stills
    python ps2_longo__Claude_Code_MS125_luisgfr.py <pasta> --capa A           # capa A em <pasta>/capas/A
    python ps2_longo__Claude_Code_MS125_luisgfr.py <pasta>                    # vídeo mudo <pasta>/mudo.mp4

A <pasta> tem:
  cena.css, cena.html (camada HTML por cima do jogo), cena*.js (a cena, escrita depois do STYLE KIT da skill)
  timeline.json (do audio_reels).
A página é montada com o kit da skill (template.html até "END OF THE STYLE KIT") e recebe
SPEC = {"tl": timeline, "capa": "A" | "B" | null}.
"""
import json
import os
import shutil
import sys
from pathlib import Path

SKILLS = Path(os.environ.get('ANIMATION_SKILLS', Path.home() / 'claude-animation-skills'))   # clone do claude-animation-skills
sys.path.insert(0, str(SKILLS / 'kit'))
import anim  # noqa: E402

TEMPLATE = SKILLS / 'skills' / 'ps2' / 'template.html'


def montar(pasta, destino):
    kit = TEMPLATE.read_text(encoding='utf-8')
    fim = kit.index('\n', kit.index('END OF THE STYLE KIT'))
    js = next(pasta.glob('cena*.js')).read_text(encoding='utf-8')
    html = kit[:fim] + '\n' + js + '\n</script>\n</div>\n</body></html>\n'
    html = html.replace('</style>', (pasta / 'cena.css').read_text(encoding='utf-8') + '\n</style>', 1)
    html = html.replace('<div id="lines"></div>', '<div id="lines"></div>\n' + (pasta / 'cena.html').read_text(encoding='utf-8'), 1)
    destino.write_text(html, encoding='utf-8')


pasta = Path(sys.argv[1]).resolve()
args = sys.argv[2:]
tl = json.loads((pasta / 'timeline.json').read_text(encoding='utf-8'))
capa = args[args.index('--capa') + 1] if '--capa' in args else None
work = pasta / '.work' / (f'capa{capa}' if capa else 'cena')
pagina = pasta / '.work' / 'pagina.html'
pagina.parent.mkdir(exist_ok=True)
montar(pasta, pagina)
anim.check_setup(True)
anim.prepare(pagina, {'tl': tl, 'capa': capa}, 1.0 if capa else tl['total'], work, three=True)

if capa:
    anim.snapshots(work, [0.5], pasta / 'capas' / capa)
elif '--snap' in args:
    anim.snapshots(work, [float(x) for x in args[args.index('--snap') + 1].split(',')], pasta / 'stills')
else:
    anim.render(work, pasta / 'mudo.mp4')
    shutil.rmtree(work, ignore_errors=True)
