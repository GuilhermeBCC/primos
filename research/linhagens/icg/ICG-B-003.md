---
id: ICG-B-003
tipo_documento: investigacao.pre_registro
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md`
> - **digest da origem:** `17dca15ae7625a37…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: b003_e6_original_y_sweep.py

---
# B-003. E6 — varredura de `y` no pipeline original de `mask8`

Emitido em: 2026-08-02
Executor: Sonnet
Entregavel: nota `N-003-e6-varredura-y-pipeline-original.md` em `pesquisa/lab/notas/`

## Declaração de consulta ao brain

Foram consultados antes deste briefing:

- `obsidian/brain/.research/STATE.md`;
- `obsidian/brain/REGISTRY.md`, em especial `C-050` e `C-051`;
- `obsidian/brain/.research/RETRACTIONS.md`, incluindo `R-04`, `R-05`, `R-07` e `R-08`;
- `obsidian/labs/informacao_crivo_gaps/LOG_PESQUISA.md`;
- `_governanca/LICOES-TRANSFERIVEIS.md`, especialmente `LT-001`, `LT-002`, `LT-009`, `LT-010` e `LT-017`.

Nenhum claim confirmado será re-pesquisado. O alvo é a dependência em `y` de uma
quantidade experimental do antigo `C61`, ausente do `REGISTRY`. O `C61` é apenas
um consolidador; o cálculo original está em `C26/C33/C41/C50/C53`.

## Hipótese testável

Se a dependência em `y` observada na reconstrução de 02/ago pertence também ao
pipeline original, então, mantendo `N=300.000.000`, amostra, folds, suavização e
controles do `C50`, o `B_excesso` variará por mais de `2x` quando o corte direto
`y=q_cut` variar de `47` até o entorno original (`11691/12124`).

## Predição

Nos dois horizontes (`5` e `10`), esperamos:

1. `max(B_excesso)/min(B_excesso) > 2` no grid completo;
2. crescimento predominantemente monotônico em `y`;
3. o ponto histórico `y=11691` reproduzindo o `C50` dentro do erro de execução
   (`B_excesso` histórico `1.563403`/`1.565478`, conforme o horizonte).

## Critério de decisão e de morte

- **Morte de H-A (constante estrutural):** razão `max/min > 2` em qualquer dos
  horizontes, desde que ground truth e reprodução do ponto histórico passem.
- **Apoio à estabilidade restrita:** razão `max/min <= 1.25` nos dois horizontes.
- **Inconclusivo:** região intermediária, falha de reprodução do ponto histórico
  ou sinal cruzando zero.
- **Máximo de tentativas:** 2; a segunda é permitida apenas para corrigir bug
  identificado por ground truth, checkpoint ou reprodução histórica, sem mudar
  grid nem critérios.

## Faixas e parâmetros autorizados

- `N = 300_000_000`;
- `y = {47, 211, 1009, 2311, 10007, 11691, 12124}`;
- `SAMPLE_PER_WINDOW = 30_000`;
- janelas de teste `20..29`, folds de treino `5` e `10`;
- suavização e classes exatamente como no `C50`;
- controles `shuffle_global` e `shuffle_by_spoke`;
- no mínimo 20 seeds, exatamente os seeds históricos `1..20`.

Toda esta faixa fica contaminada para eventual confirmação futura.

## Implementação autorizada

Criar somente um wrapper descartável em
`pesquisa/lab/scratch/b003_e6_original_y_sweep.py`. O wrapper deve importar e
reutilizar as funções arquivadas de `C26/C33/C41/C50`; é proibido editar qualquer
arquivo em `obsidian/brain/`.

O programa deve:

1. começar verificando `pi(10^6)`, `pi(10^7)`, `pi(10^8)` e `pi(10^9)`;
2. verificar `pi(300M)=16.252.325` no crivo realmente usado;
3. construir crivo, gaps, janelas e amostra uma única vez;
4. adicionar os `q` incrementalmente, do menor para o maior `y`;
5. gravar checkpoint após cada `y`;
6. emitir entradas, parâmetros, ambiente, tempo e pico de memória;
7. calcular `B_raw`, `B_ctrl`, `B_excesso` e `B_excesso/q` com as funções
   originais;
8. comparar explicitamente `y=11691` com os números históricos.

Saída bruta final:
`pesquisa/relatorios/e6_original_y_sweep_2026-08-02.json`.

## Orçamento

- teto de parede: 60 minutos;
- teto de memória: 4 GiB;
- ordem barata → cara e checkpoint obrigatório;
- interromper se qualquer ground truth falhar.

## Red Team obrigatório

- confirmar que `y` é o `q_cut` real, não `alpha` renomeado;
- confirmar que nenhum controle, fold ou amostra varia entre células;
- reportar média, desvio, mínimo e máximo dos 20 controles;
- procurar anomalias: não monotonicidade, mudança de sinal, convergência rápida,
  célula dominada por estado raro e divergência do ponto histórico;
- distinguir claramente wrapper do lab, funções originais reutilizadas e
  reconstrução anterior em JavaScript.

## Achado não previsto

Registrar qualquer resultado material fora das bifurcações acima. Ele não muda
os critérios deste ciclo, mas deve ser endereçado pelo diretor.

## Formato da nota

A nota deve trazer conclusão + tabela compacta, caminhos exatos, comandos,
ambiente, faixas contaminadas, Red Team, limitações, recomendação e `## Desfecho`.
