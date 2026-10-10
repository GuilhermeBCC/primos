---
id: T-229.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-229
ator: cientifico-T229-s1
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# Como regenerar T-229

Os comandos rodam sem rede, com Node v26.7.0 e g++ 15.2.0 (MinGW-W64 UCRT), medidos em 2026-10-09.

## Bundle (etapa 0)

Comandos rodados na raiz do repositório.

    node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-229 --project-root . --manifest research/tarefas/T-229/manifesto-montagem.md

Resultado: `bundle:a5fe97ae-0ff1-429a-a890-956253c5eeee`, 50 fontes, `totalBytes` 621938 (teto 1000000).
O portão de precedência e a varredura do integral de 003a estão em
`research/tarefas/T-229/fontes-externas/portao-t229.md`. A §5 desse arquivo traz os três scripts
auxiliares transcritos.

## Etapa 1

Comandos rodados com cwd = `research/tarefas/T-229`.

    node outbox/codigo/verifica-trechos.js > outbox/tabelas/verifica-trechos.txt
    node outbox/codigo/tabela.js > outbox/tabelas/tabela-contagem.txt
    node outbox/codigo/a09-cubo-do-nao-residuo.js 1000000 > outbox/tabelas/a09-cubo-do-nao-residuo.txt
    node outbox/codigo/a09-gera-cornacchia-verbatim.js bundle/arquivos/fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp outbox/codigo/a09-cornacchia-verbatim.cpp
    g++ -O2 -std=c++17 -o a09.exe outbox/codigo/a09-cornacchia-verbatim.cpp -lm
    ./a09.exe 1000000 > outbox/tabelas/a09-cornacchia-verbatim.txt

Saída esperada:

- `verifica-trechos.js`: `trechos=32 falhas=0`, sai com 0;
- `tabela.js`: complementada = 7, intocada = 7, as demais classes = 0;
- os dois programas de A-09: `primos_na_faixa = 39231`, 13042 casos com `g` cubo, 33553 com
  `cornacchia` devolvendo false.

O executável `a09.exe` foi gravado fora do repositório, no scratchpad da sessão; não é artefato da
entrega.
