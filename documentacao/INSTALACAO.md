# Instalação em outro PC (Windows)

Este guia é para o Claude Code seguir no começo de uma sessão num PC novo: **conferir** o ambiente e, se faltar
algo, **instalar** na ordem abaixo. Tudo foi testado no Windows 11 com PowerShell 7.

## 1. Conferir (rode primeiro; se tudo responder, pule o resto)
```powershell
git --version; python --version; node --version; ffmpeg -version | Select-Object -First 1
python -m pip show edge-tts truststore | Select-String '^Name'
Test-Path "$HOME\claude-animation-skills\skills\ps2\template.html"      # skills clonadas
Test-Path "$HOME\claude-animation-skills\kit\node_modules\three"         # kit instalado
Test-Path "$HOME\claude-animation-skills\kit\vendor\gsap.min.js"
Get-ChildItem "$HOME\.claude\skills" -Name                               # ps2, low-poly, zach-d-films...
[Environment]::GetEnvironmentVariable('HYPERFRAMES_BROWSER_PATH', 'User')
[Environment]::GetEnvironmentVariable('PRODUCER_EXPERIMENTAL_FAST_CAPTURE', 'User')
```

## 2. Programas
| Programa | Para quê | Instalar |
|---|---|---|
| Git | clonar as skills e este repositório | `winget install Git.Git` |
| Python 3.10+ | ferramentas de áudio e montagem | `winget install Python.Python.3.12` (chame `python`, nunca `python3`, que abre a Microsoft Store) |
| Node.js 18+ | o kit de render (three.js, Playwright) | `winget install OpenJS.NodeJS.LTS` |
| ffmpeg + ffprobe | áudio, junção e conferência dos vídeos | `winget install Gyan.FFmpeg` (feche e abra o terminal depois) |
| Google Chrome | o render usa o Chrome instalado | `winget install Google.Chrome` |
| edge-tts + truststore | a voz do narrador (Antonio e Francisca) e os certificados do Windows | `python -m pip install edge-tts truststore` |

Em PC da empresa com restrição de instalação, peça ao usuário para rodar o `winget` com `!` na sessão.

## 3. Skills de animação (claude-animation-skills)
As cenas usam o kit das skills `ps2` (Desaparecida), `low-poly` (Onoda) e `zach-d-films` (Melado), do repositório
público `artemnovitckii/claude-animation-skills` (testado no commit `e225238`, 14/12/2026).
```powershell
git clone https://github.com/artemnovitckii/claude-animation-skills.git "$HOME\claude-animation-skills"
cd "$HOME\claude-animation-skills\kit"
pwsh -NoProfile -File .\setup.ps1          # npm install (three.js, Playwright) e o GSAP; sem -Voice (a voz é o edge-tts)
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
foreach ($s in Get-ChildItem "$HOME\claude-animation-skills\skills" -Directory) {
  $l = "$HOME\.claude\skills\$($s.Name)"
  if (-not (Test-Path $l)) { New-Item -ItemType Junction -Path $l -Target $s.FullName | Out-Null }
}
```
Se as skills ficarem em outra pasta, grave o caminho na variável `ANIMATION_SKILLS` (o `ps2_longo` lê dela).

## 4. Variáveis de ambiente do usuário
```powershell
$chrome = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
[Environment]::SetEnvironmentVariable('HYPERFRAMES_BROWSER_PATH', $chrome, 'User')        # o download do Chrome próprio falha em rede com inspeção SSL
[Environment]::SetEnvironmentVariable('PRODUCER_EXPERIMENTAL_FAST_CAPTURE', 'false', 'User') # sem isso: erro de drawElementImage
```
Feche e abra o terminal (e o Claude Code) depois.

## 5. O que o repositório não traz (o gerador recria)
- `mudo.mp4`, `*_mudo.mp4`, `*.wav`, `.work\`, `stills\`, `revisao\`, `tmp\`, `*.snaps\`: temporários e vídeos sem som,
  refeitos pelos passos de cada história (ver o `LEIA-ME.md` dela). Os vídeos finais e as capas estão em `videos\`.
- A skill `anime-3d` já vem no repositório (`.claude\skills`) e acha o kit da seção 3 sozinha: não precisa de junção.
  Só o teste antigo `ferramentas\anime_3d` precisa da junção `node_modules` abaixo, trocando o caminho.
- `node_modules` do Melado: crie a junção para o kit em cada versão antes de renderizar:
  `New-Item -ItemType Junction -Path historias\melado\arquivos\v2\node_modules -Target "$HOME\claude-animation-skills\kit\node_modules"`

## 6. Teste rápido
Da pasta `historias\desaparecida\arquivos\parte3\v1`:
`python ..\..\..\..\..\ferramentas\ps2_longo__Claude_Code_MS125_luisgfr.py . --snap 10` deve gravar
`stills\frame-00-at-10s.png` (a outra Bia sorrindo).
