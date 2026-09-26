---
id: RC-T-207
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-207
ator: agente-2
severidade: menor
estado: aberta
origem: T-207
criado_em: 2026-09-25T09:46:02-03:00
atualizado_em: 2026-09-25T09:46:02-03:00
---

# RC-T-207 — ressalva de T-207 sobrevive: cabecalho c5 confere verbatim na copia congelada de T-075 e o script inteiro nao menciona c4; defeito menor e a ressalva repousar so na leitura de OP-675

## Contrato e execução

Prometido (`tarefa.md`): qualificar, na seção `Evidências` do dossiê de `C-074`, que o cabeçalho
de `c5_frobenius_verify.js` declara `c₅`, sem tocar a transcrição da célula legada; ou registrar
que a premissa cai se o cabeçalho não declarar `c₅`.

Entregue: `outbox/dossie/evidencia.md`, com um parágrafo de 12 linhas inserido depois da perna (1)
e zero linhas removidas; verificador com 5 mutações reprovadas. Conferido por este parecer:

- `(cd research/tarefas/T-207 && node outbox/codigo/aplicar-ressalva.js)` reproduz
  `diff: congelado L75..L74 (0 linhas removidas) -> proposto L75..L86 (12 linhas inseridas)` e
  `proposto sha256 bruto = 4a3ee567...69ec58`;
- `sha256sum` do dossiê vivo `research/evidencias/brain/C-074/evidencia.md` e da cópia do bundle:
  ambos `b5b864eb3e86...63b79`, igual à pré-condição da §5 do resultado — o dossiê não mudou
  depois da montagem;
- `sha256sum` do proposto: `4a3ee567...69ec58`, igual ao declarado.

Lacuna: a entrega **não leu** o cabeçalho; repousa numa única leitura datada (`OP-675`). Ela
declara isso (resultado §1 e §8), e a ressalva escrita no dossiê diz "não reconferida por este
dossiê". Ver achado 1.

## Achados

1. **menor — a ressalva repousa só na leitura de `OP-675`, e a leitura de primeira mão era
   barata.** Tentei refutar o texto citado lendo a cópia congelada excluída do bundle:
   `head -15 research/tarefas/T-075/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js`
   mostra, na linha 3, `// c₅: VERIFY T₅ = Σ_{x ∈ F_p\{0,1}} χ(x) × a_x² + (p-3)` — o mesmo texto
   que a ressalva cita. `sha256sum` do arquivo: `511ce91881b6...652a`, o digest que a entrega
   declara. `grep -n "c4\|c₄\|Jacobi\|Evans\|147"` no arquivo (90 linhas por `wc -l`): **zero**
   linhas; os `console.log` das linhas 71 e 81 imprimem `COMPLETE FORMULA FOR c₅(Paley(p))` e
   `Full c₅ verification`. A citação é verbatim, e a afirmação cautelosa da ressalva ("o trecho
   lido não menciona `c₄`") vale também para o arquivo inteiro. Não altera a conclusão — a torna
   mais forte do que o texto declara. **Menor conserto:** nenhum obrigatório; o integrador pode
   citar este parecer no log do dossiê como a reconferência que a ressalva diz faltar. É leitura
   do parecer, fora do bundle; não fecha o vão de portão que a proposta 1 registrou.

Nenhum achado `bloqueante` ou `maior`.

## Explicação rival

A mais barata: a célula legada cita `c5_frobenius_verify.js` porque o script exercita a mesma
maquinaria (traços de Frobenius / somas de caracteres) da fórmula de `c₄` via Jacobi, e quem
escreveu a célula o tomou como verificação indireta. A ressalva **não** a exclui e **não** precisa
excluir: não afirma que a célula está errada nem que o script é irrelevante para `c₄`; afirma só
que o cabeçalho nomeia outra quantidade e que o que o script computa não foi medido. A rival é
compatível com o texto proposto. O gate de tautologia não se aplica: não há fórmula subindo de
rigor.

Pergunta 10 (seleção de fontes): `bundle/prova-contexto.md` §Exclusões lista as cópias de
`T-075`/`T-095` e os vizinhos (`c4_corrected.js`, `c4_formula.js`, `FORMULA_C5_FROBENIUS.md`).
Incluir a cópia de `T-075` fortaleceria, não derrubaria, a conclusão (achado 1). Os vizinhos
`c4_*` poderiam mostrar onde a verificação de `c₄` de fato vive, mas isso é outra pergunta (qual
script sustenta a perna (1)), fora do objetivo, e não muda o que a ressalva afirma. Pergunta 9: a
afirmação de ausência ("o trecho lido não menciona `c₄`") vem escopada ao trecho — forma que passa.

## O que não caiu

- a transcrição da célula legada (L64) e todas as seções fora de `Evidências` ficam idênticas
  (verificador reproduzido; mutação de 1 caractere em L64 reprovada);
- o front matter não muda: `rigor`, `estado_epistemico`, `originalidade` e fase intactos;
- a citação do cabeçalho é verbatim ao arquivo congelado (achado 1);
- não editar L163/L176 do congelado se sustenta, pela leitura do resultado §2: descrevem a perna
  (1) como referência não reexecutada, sem apresentar o script como verificação de `c₄`.

Isto não é endosso de `C-074` nem da perna (1): é que a ressalva, como escrita, sobreviveu.

## Oportunidades

A proposta 1 de `T-207` (script fora de `fontes-legadas/`, cópias de bundle recusadas pelo
portão) já foi decidida por `agente-1` (`propor.js confirmar` respondeu
`propostas ja decididas por agente-1`). Nenhuma nova.
