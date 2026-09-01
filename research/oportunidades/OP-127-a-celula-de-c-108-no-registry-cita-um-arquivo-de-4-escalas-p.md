---
id: OP-127
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-043 proposta do executor (agente-3), confirmada por agente-2 (revisor-critico)
criado_em: 2026-08-16
medido_em:
  - research/evidencias/externas/MED-C081-omega-exato-ate-1493.md@d180c4cf9838
  - research/evidencias/externas/MED-C108-razao-ate-1e6.md@354f2cfda811
  - research/tarefas/T-043/bundle/arquivos/obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md@62a1e2b20345
atualizado_em: 2026-08-31
---

# OP-127 — a celula de C-108 no REGISTRY cita um arquivo de 4 escalas para uma medicao de 9 escalas que ele nao contem

## Oportunidade

A linha 110 de `obsidian/brain/REGISTRY.md` abre citando
`labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` e em seguida reporta `9 escalas
ate X=10^6 (78.495 primos)`, `0.9976`, `1.107`, `1.082`, `1.1515` e `1.0845` — nenhum dos
quais ocorre no arquivo citado.

## Por que vale

Medido no arquivo citado, congelado no bundle de `T-043` (3.366 bytes): **0** ocorrencias de
cada um dos 8 numeros que a celula lhe atribui, e **4** escalas publicadas, de `2000` a
`20000`. A fonte real e `research/evidencias/externas/MED-C108-razao-ate-1e6.md`, cujas
strings `MED-C108` e `razao-ate-1e6` ocorrem **0** vezes nos 31.434 bytes do `REGISTRY`.

A convencao existe e foi aplicada ao documento-irmao: `MED-C081` e citado com caminho
completo (`research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`) **2** vezes,
linhas 30 e 130. A forma usada para `C-081` nao foi usada para `C-108`.

O que se perde ao nao fazer: quem seguir a citacao do claim mais recente da F-02 chega a um
arquivo de 4 escalas ate `2*10^4` e nao encontra a medicao de 9 escalas ate `10^6` que a
celula anuncia. A evidencia mais forte que o claim tem hoje e a que o registro nao aponta.

## Custo estimado

Trivial em execucao — uma citacao —, mas **a linha vive em `obsidian/`, intocavel pelo
fluxo**. E decisao do dono, nao edicao de agente.

## Critério de morte

Medir as ocorrencias dos 8 numeros no arquivo citado. Se qualquer um deles estiver la, a
atribuicao e parcialmente correta e esta oportunidade encolhe; se as 9 escalas aparecerem no
arquivo citado, ela morre.

## Busca de duplicata

Buscado na fila por `REGISTRY`, `C-108` e `citacao`. `OP-031` trata da **constancia da
razao** e `OP-109` da **ausencia do programa**; nenhuma trata de **onde a celula aponta**.
`OP-129` e outra afirmacao da mesma celula (o credito ao shuffle), e e distinta desta.

## Decisão

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia — ver parágrafo seguinte).
O conserto é uma citação dentro de `fontes-legadas/brain/REGISTRY.md` (ex-`obsidian/`), que a
própria oportunidade classifica como intocável pelo fluxo — não há tarefa executável por um
papel para abrir aqui, só o registro já feito.

**Reclassificada de `recusada` para `aceita` em 2026-08-31.** Confirmado contra
`PAPEIS.md` §7: "escrita em `legacy/`" (hoje `fontes-legadas/`) é decisão reservada
explicitamente ao dono, junto com originalidade final, publicação e veto — não é falta de
vaga, é barreira de governança real e durável. `recusada` corromperia o sentido do campo (a
oportunidade é boa e o achado está correto, só não é executável por nenhum papel do fluxo);
`aceita` registra isso sem inventar um estado novo. O conserto exato já está escrito acima:
trocar a citação da linha 110 de `verify_r09_wall_resultado.md` (4 escalas, 0/8 números
batem) para `research/evidencias/externas/MED-C108-razao-ate-1e6.md` (9 escalas, onde os 8
números realmente aparecem), no mesmo formato de caminho completo já usado para `MED-C081`.
