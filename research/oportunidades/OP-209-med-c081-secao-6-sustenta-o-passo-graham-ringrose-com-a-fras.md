---
id: OP-209
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-052, achado 1 de RC-T-052 (agente-1)
papel_alvo: revisor-integrador
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-052/bundle/arquivos/research/governanca/papeis/revisor-critico.md@d4ce2958c6c5
atualizado_em: 2026-08-31
---

# OP-209 — MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber

## Oportunidade

`MED-C081` secao 6 apoia o passo 2 da cadeia que torna `omega = O(log p)` falso — Graham-Ringrose (1990), `n(p) = Omega(log p . log log log p)` para infinitos `p` — numa unica frase, *"Citacao conferida contra a literatura em 2026-08-16"*, sem marcador de profundidade, sem teorema, sem pagina e sem artefato. A forma que `revisor-critico.md` secao 2 define (`[LIDO - abstract]`, `[LIDO - secao 3, Teorema 4.1]`, `[LIDO - texto completo]`) nao aparece.

## Por que vale

Medido em ato: `RES-T-052` secao 10 declara, honestamente, *"Nao verifiquei a citacao a Graham-Ringrose contra o artigo original (...) Reporto essa cadeia como leitura de MED-C081 secao 6"*. Ou seja, a jusante o executor recusou-se a herdar a verificacao, e a montante ela nunca foi registrada com profundidade. O resultado e que **o unico passo que torna `O(log p)` falso nao tem produtor nomeado em lugar nenhum da cadeia** — e e sobre ele que a retratacao de `C-081` repousa (`RC-T-052`, achado 1, bloqueante).

O ganho concreto e barato e permanente: uma linha com o marcador de profundidade fecha a cadeia inteira e destrava a perna `O(log p)` da retratacao. O que se perde ao nao fazer: `MED-C081` e citada como fonte autoritativa por `C-081`, por `T-052` e por qualquer tarefa futura do lab Paley; cada uma herda uma fonte nao lida **sem sinal de que a esta herdando**, porque a frase afirma que a conferencia aconteceu. E o agravante especifico deste caso: o defeito que `C-081` esta sendo retratado por cometer chama-se, na propria linha de retratacao proposta, *"falso por citacao"*.

## Custo estimado

Baixo em esforco, condicionado a acesso. E ler o enunciado de Graham-Ringrose (1990) e registrar teorema e secao com o marcador. Nao envolve computacao, corpus nem legado. O que a torna cara e a unica coisa que falta: acesso ao artigo — o papel `agente-cientifico` nao tem rede, e o artigo nao esta no repositorio.

## Critério de morte

Abrir `MED-C081` secao 6 e procurar marcador de profundidade no passo 2. Se existir ali (ou em documento que ela cite) uma referencia com teorema/secao ao enunciado `n(p) = Omega(log p . log log log p)` para infinitos `p`, entao a cadeia ja tem produtor nomeado e este registro e leitura errada de quem o abriu. Igualmente morre se a cota for estabelecida por qualquer outra fonte publicada ja lida no projeto.

## Busca de duplicata

Rodado `grep -ril "graham" research/oportunidades/*.md` e `grep -ril "ringrose" research/oportunidades/*.md`: nenhuma outra oportunidade nomeia a citacao. `OP-106` (*omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca toca o criterio de encerramento*) e a mais proxima e **nomeia a mesma cota**, mas mede outra coisa: o efeito da medicao sobre o criterio de encerramento de `LAB-RAMSEY-PALEY-CLIQUE`, e trata a cota como estabelecida. Esta mede a **ausencia de marcador de profundidade** sobre ela. Sao complementares, nao duplicatas — e se `OP-106` for trabalhada antes, herda o mesmo passo nao verificado.

## Decisão

Conferido em 2026-08-31: o defeito ainda existe. `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`
seção 6, linhas 124-136, ainda apoia o passo 2 (Graham–Ringrose 1990) só com a frase
"Citação conferida contra a literatura em 2026-08-16", sem nenhum marcador `[LIDO - ...]` de
`revisor-critico.md` §2, sem teorema, página ou artefato. O conserto exige ler o enunciado
original de Graham–Ringrose (1990) e registrar o marcador de profundidade — e eu, como este
agente, não tenho acesso a rede nem o artigo está no repositório (confirmado: nenhum PDF ou
texto de Graham-Ringrose em `research/` ou `fontes-legadas/`). É exatamente o bloqueio que a
própria OP já identificava em "Custo estimado". Estado: aceita — bloqueio real de acesso a
fonte externa, não falta de tempo.
