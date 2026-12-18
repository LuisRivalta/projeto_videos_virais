# Onoda: 29 anos na selva

História real: Hiroo Onoda, soldado japonês que ficou na selva da ilha de Lubang (Filipinas) de 1944 a 1974,
achando que a guerra continuava, até o antigo comandante (que tinha virado vendedor de livros) ir até lá
e ler a ordem de rendição.

## Vídeo final
`videos\Onoda - 29 anos na selva.mp4`: versão atual (v3). 68,4 s (mínimo de 61 s para monetizar), 1080x1920,
low poly estilo PS1, narrador Antonio, padrão viral (gancho "29 ANOS", cortes rápidos, 113 efeitos sonoros,
pergunta no fim). A v2 de 50 s está guardada em `arquivos\v2\Onoda (v2, 50s).mp4`.

A v3 acrescentou 7 falas: 1972, a polícia mata o último companheiro ("BANG!") e ele fica "SOZINHO"; o Norio
Suzuki saiu atrás de três coisas: o tenente Onoda, um panda e o abominável homem das neves (cortes rápidos
com "1. ONODA", "2. UM PANDA", "3. O YETI"); e "Era nove de março de 1974" ("9/3/74") na hora da ordem.

## Capas
- `videos\Onoda - capa A.png` (**escolhida para postar**; a B foi apagada): "HISTÓRIA REAL / ELE LUTOU / 29 ANOS / numa guerra que já tinha ACABADO".
Onoda de cara fechada, luz de pôr do sol, seta no rosto. Fontes: `arquivos\v2\capa.html`, `capa_A.lowpoly.json`.

## Versões
| Versão | Pasta | Como é |
|---|---|---|
| v1 | `arquivos\v1` | 48 s, calma, legendas pequenas, sem efeitos. Guardada para comparação (`Onoda v1.mp4`). |
| v2 | `arquivos\v2` | 50 s, primeira no padrão viral. Base das capas (que continuam valendo). |
| v3 | `arquivos\v3` | Atual, 68,4 s. Cena `onoda_v3.html`, spec `onoda_v3.lowpoly.json`; áudio pela ferramenta `ferramentas\audio_reels__Claude_Code_MS125_luisgfr.py` (`audio.json`). A cena usa a numeração da v2 pela tabela `MV`; as falas novas usam `SN`, `EN`, `WTN`. |

## Arquivos da v2
- `falas.txt`, `falas\`: texto e narração de cada fala.
- `timeline.json`: tempo de cada palavra. `vo.wav`: narração montada.
- `cues.json`: efeitos sonoros e trilha. `mix.wav`: som final.
- `onoda_v2.html`: a cena (selva, ilha, personagens, legendas, números, impactos).
- `onoda_v2.lowpoly.json`: spec para o `build.py` da skill low-poly.
- `onoda_v2_mudo.mp4`: vídeo sem som, para trocar só o áudio sem gerar tudo de novo.
- `audio_onoda__Claude_Code_MS125_luisgfr.py`: monta a narração (`narracao`) e mixa o som (`mix`).

## Fatos (conferidos)
Chegou à ilha em dez/1944; panfletos a partir de 1945; cartas, jornais e fotos da família deixados na
selva; encontrado pelo jovem Norio Suzuki em fev/1974; rendeu-se em mar/1974 depois que o ex-major
Yoshimi Taniguchi leu a ordem (9/3/1974). Kinshichi Kozuka, o último companheiro, foi morto pela polícia
filipina em outubro de 1972. Suzuki dizia procurar "o tenente Onoda, um panda e o abominável homem das neves,
nessa ordem". O roteiro deixa de fora que o grupo dele matou cerca de 30 moradores da ilha.
