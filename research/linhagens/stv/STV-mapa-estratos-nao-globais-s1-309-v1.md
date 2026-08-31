---
id: STV-mapa-estratos-nao-globais-s1-309-v1
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md`
> - **digest da origem:** `8a6e6d33f0b25418…`
> - **o original declara:** *"Status: Resultado experimental negativo"* · *"Nivel de Rigor: R1/R2 operacional"* · *"Status: `PASSOU_NEGATIVO`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: mapa_estratos_nao_globais_s1_309.py

---
# Mapa de estratos nao globais apos pivot dos agregados triviais

## Autor

Guilherme Farias Lima

## Status

Resultado experimental negativo

## Nivel de Rigor

R1/R2 operacional

## Resumo

Depois da auditoria S1-308, os agregados globais derivados de
`sum_positive` foram classificados como refutados ou tautologicos. Esta nota
testa a proxima alternativa: procurar candidatos por estrato de sinais, sem
colapsar para `|D4|` ou massa all-positive.

O resultado inicial era bloqueado por falta de `p=97` granular. Apos S1-310,
o mapa foi reexecutado com `p=61,73,89,97`. O resultado final e negativo:
os cinco agrupamentos simples por `(zeros, negs)` falham em `29/29` linhas.
Portanto a rota por contagem simples de negativos nao produz candidato.

## Hipotese

Se existir sinal residual nao global depois da remocao das partes triviais,
entao algum agrupamento por estrato deve fechar em `p=61,73,89` e sobreviver a
`p=97` sem ser identidade de dominio.

## Predicao

Agrupamentos simples como estrato individual `negs=n`, paridade, metades,
pares complementares `n <-> 15-n` ou faixa central podem sugerir candidatos,
mas qualquer candidato deve ser bloqueado se faltar decomposicao granular em
`p=97`.

## Validacao Computacional

- Arquivo: `validacoes/mapa_estratos_nao_globais_s1_309.py`
- Resultado: `resultados/mapa_estratos_nao_globais_s1_309.txt`
- Tabela: `resultados/mapa_estratos_nao_globais_s1_309.csv`
- Entrada: CSVs auditados de padroes para `p=61,73,89,97`
- Status: `PASSOU_NEGATIVO`

## Resultado

O script consolida agrupamentos simples de `e7+e8` por:

- estrato individual `negs=n`;
- paridade de `negs`;
- metade `n<=7` versus `n>=8`;
- par complementar `n` com `15-n`;
- faixa central `6<=n<=9` versus borda.

Nenhum agrupamento simples fecha no gate completo. O novo estrato `negs=0`
aparece apenas em `p=97` e ja falha individualmente, com residuo `64 mod 92`
para `e7+e8`.

## Red Team

**Possivel contraexemplo:** `p=97` refuta qualquer fechamento por contagem
simples de negativos nesta bateria.

**Risco de artefato:** alto se o candidato for escolhido apenas porque fecha
em `61,73,89`.

**Metrica mede avanco real?** Sim para rejeitar esta familia simples. Nao
mede caudas, graus individuais ou orbitas.

**Conclusao:** abandonar agrupamentos simples por `negs` como rota ativa.

## Limitacoes

Esta nota testa apenas agrupamentos simples de `e7+e8`; nao cobre caudas
`8..14`, graus individuais como familia independente, nem orbitas.

## Proximo Passo

Testar graus/caudas no gate completo. Se falharem, pivotar para orbitas ou
outra decomposicao estrutural. `X_k/W_3` continuam bloqueados.
