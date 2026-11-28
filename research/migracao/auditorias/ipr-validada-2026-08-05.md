---
id: AUD-MIG-2026-08-05-003
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Auditoria de fidelidade — linhagem `inevitabilidade_estrutural_primos_ramsey` → `validada`

Segunda linhagem do piloto, e primeira executada por ferramenta. Certifica **fidelidade** e
sustenta a transição de 28 entidades de `preparada` para `validada`, sob a norma corrigida
em [[research/governanca/FLUXO.md]] §11 (antes `protocolos/migracao-entidade.md`, commit 348f3182).

## 1. Escopo

A linhagem tem 54 documentos. Migram **28** (`migrar: sim` no inventário); 8 briefings
ficaram `talvez` e 18 são andaime do loop descontinuado ou índices.

| `tipo_documento` | n |
|---|--:|
| `avaliacao.relatorio_validacao` | 9 |
| `estudo.registro_execucao` | 7 |
| `investigacao.hipoteses` | 7 |
| `avaliacao.veredito` | 1 |
| `avaliacao.revisao_adversarial` | 1 |
| `sintese.revisao_narrativa` | 1 |
| `investigacao.tese_argumentativa` | 1 |
| `operacao.log` | 1 |

536 KB, 8519 linhas.

## 2. Executado por ferramenta, não à mão

Criada [[research/ferramentas/preparar-linhagem.js]]. O piloto anterior (`CTB`, 5
documentos) foi feito com script descartável; repetir isso em 28 seria confiar a invariante
à disciplina de quem digita.

A ferramenta **falha em vez de gravar** se o corpo não terminar exatamente igual ao
original, e não tem caminho de código que escreva campo epistemológico no front matter. A
invariante deixa de depender de lembrança.

## 3. Verificações

| verificação | método | resultado |
|---|---|---|
| corpo idêntico ao original | `dest.endsWith(orig)`, conferido contra `propriedade.md` | **28/28** |
| digest da origem | SHA-256 recomputado | **28/28 conferem** |
| fase registrada | leitura da tabela | 28/28 em `preparada` antes desta transição |
| IDs históricos | `N-001`…`N-008`, `PP-001`, `exp02`…`exp09` preservados sob namespace `IPR-` | **nenhum renumerado** |
| campo epistemológico no destino | inspeção do front matter gerado | **nenhum atribuído** |
| escrita em `obsidian/` | nenhuma | **conforme** |

## 4. Transcrição: o que ela pega e o que não pega

17 dos 28 tiveram declaração de estado transcrita; 11 não declaram nada. Exemplos literais:

- `IPR-exp04`: *"status: REFUTADO"*
- `IPR-N-008`: *"Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)"*

**Limitação declarada:** a transcrição captura **rótulos** de estado (`Status:`,
`Nível de Rigor:`, `Validade:`, `Classe de refutação:`), não conclusões em prosa. A
`N-008`, por exemplo, conclui no corpo que se trata de *"refutação pré-registrada"* e
recomenda *"ARQUIVAR a linha δ_k como GANHO"* — e nada disso aparece no cabeçalho, porque
não está numa linha rotulada.

Nada se perde: o corpo verbatim contém tudo. Mas quem for classificar **não pode se apoiar
só no cabeçalho** — precisa ler o documento. A transcrição é um índice, não um resumo.

## 5. O que esta auditoria NÃO certifica

- não atribui `tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade` nem
  `modo_sustentacao`;
- não julga se as conclusões se sustentam — inclusive a da `N-008`, que é a mais
  consequente da linhagem;
- não move claim algum;
- não transfere autoridade: `obsidian/` segue autoritativo para as 28.

## 6. Nota sobre o valor desta linhagem

A `N-008` fecha a linha `δ_k` aplicando a tabela de desfechos **pré-registrada** no `B-009`
§8, escrita antes de qualquer medida, e dá desfecho C. É o fechamento mais disciplinado do
corpus: não expirou por prazo, não travou por falta de ideia, não foi abandonado.

Isso corrige uma premissa da autoavaliação do loop, que leu "7 ciclos, 0 propostas" como
possível sinal de portão intransponível: a proposta `IPR-P-002` só abriria no desfecho B, e
a medida deu C. **Não foi escrita por desenho, não por falha de processo.**

Preservar essa cadeia inteira — `N-001`→`N-008` mais as 9 validações — é o principal ganho
de migrar esta linhagem.

## 7. Transição registrada

As 28 entidades passam de `preparada` para `validada` numa única alteração, em 2026-08-05.

## 8. Rollback

Completo: apagar `research/linhagens/ipr/`, remover as 28 linhas de `propriedade.md` e este
arquivo. Nada em `obsidian/` foi tocado.
