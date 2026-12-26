# Projeto vídeos virais

Histórias curtas (reais e de ficção) para Instagram e TikTok, em vídeo vertical de 61 s ou mais, feitas inteiras
em código com o Claude Code: roteiro, narração, cena 3D, efeitos sonoros e capas.

## Começar num PC novo
1. Instale o [Claude Code](https://claude.com/claude-code) e clone este repositório.
2. Abra o Claude Code na pasta do repositório. O `CLAUDE.md` manda ele conferir o ambiente e instalar o que
   faltar seguindo `documentacao\INSTALACAO.md` (Git, Python, Node, ffmpeg, Chrome, edge-tts e as skills de
   animação `artemnovitckii/claude-animation-skills`).
3. Peça o que quiser: "faz um roteiro de terror em 6 partes", "produz a parte 1", "capa A".

## O que tem aqui
| Pasta | O quê |
|---|---|
| `CLAUDE.md` | as regras que o Claude Code segue neste projeto |
| `documentacao\` | padrão viral (`PADRAO-VIDEOS-VIRAIS.md`), receitas de produção (`COMO-GERAR-VIDEOS.md`) e instalação |
| `.claude\agents\roteirista.md` | o agente que escreve roteiros e capas (Sonnet); vídeo fica no Opus |
| `.claude\skills\anime-3d\` | skill do anime 3D: personagens, movimentos, luta, armas, magia, criaturas, cenários e som (`CRIACAO.md`: padrão para criar coisa nova) |
| `ferramentas\` | `audio_reels` (falas, narração, mixagem), `narracao` (edge-tts), `ps2_longo` (vídeo PS2 longo) e `anime_3d` (teste antigo do anime 3D, trocado pela skill) |
| `roteiros\` | roteiros ainda não produzidos |
| `historias\<nome>\` | cada história: `roteiro.md`, `LEIA-ME.md`, `videos\` (finais e capas) e `arquivos\` (fontes por versão) |

## Skills e estilos usados
| Estilo | Skill | Histórias |
|---|---|---|
| PS2 (jogo de 2001 a 2005, rua à noite) | `ps2` + `ferramentas\ps2_longo` | Desaparecida |
| Low poly (PS1/N64) | `low-poly` | Onoda |
| Anime 3D (contorno, luz de fogo, cenário denso) | `anime-3d` (deste projeto, em `.claude\skills`) | Interrogação (série); exemplos na pasta `exemplo` da skill |
| 3D cartoon "what if" | `zach-d-films` (engine copiada para a pasta da história) | Melado, Rabicópolis e Mogópolis (bonequinhos próprios) |

Vozes: só `pt-BR-AntonioNeural` (narrador) e `pt-BR-FranciscaNeural`, pelo edge-tts (sem chave de API).
Os vídeos sem som, os `.wav` e as pastas temporárias não vão para o repositório: o gerador recria.
