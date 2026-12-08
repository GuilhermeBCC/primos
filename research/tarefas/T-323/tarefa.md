---
id: T-323
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-323
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: curvas-elipticas-schoof
classe: pesquisa
prioridade: 3
criterio_de_morte: A tarefa falha se ocorrer qualquer uma destas: (1) o decodificador, reexecutado, nao devolver p em algum grafo medido com 11<=p<=3000; (2) a formula de t1 ou de t2 derivada de F3 divergir de tr M ou tr M^2 medidos em algum primo 11<=p<=3000; (3) a leitura de F1, F2 ou F3 numa fonte mostrar normalizacao diferente da usada (por exemplo outro peso para h(-3), h(-4) ou para H_p(0)) de modo que a algebra do decodificador nao feche; (4) a enumeracao dos 32 vetores achar dois vetores distintos com o mesmo (u,t1).
criado_em: 2026-12-08T15:22:01.726Z
atualizado_em: 2026-12-08T15:32:44.247Z
---

# T-323 — Volta B: o polinomio caracteristico do grafo supersingular de 2-isogenias X_p determina p (proposicao condicional e decodificador explicito)

## Objetivo

Entregar outbox/resultado.md com a proposicao: para todo primo p>=11, (n, tr M, tr M^2) do grafo supersingular de 2-isogenias X_p (M = matriz de Brandt B(2)) determinam p pelo decodificador u=t2-3n, c4=u mod 2, c8=(t1-c4) mod 2, c7=(t1-c4-c8)/2, c3=((u-c4)/2-c7) mod 2, p=12n+1-8c3-6c4; corolario: o polinomio caracteristico de X_p determina p salvo a classe {5,7,13}. A prova e condicional aos fatos F1 (M=B(2)), F2 (B(2)^2=B(4)+2B(1)) e F3 (formula de traco de Gross, Prop. 1.9), com o marcador de leitura de cada fato, e a verificacao numerica regeneravel fica em outbox/codigo/ com saidas e sha256.

## Instrucoes

ORIGEM: exploracao em chat pedida pelo Guilherme (2026-12-03 e 2026-12-07); o integrador de 2026-12-07 nao achou ponto de decisao por falta de tarefa e de RC formal (OP-1072). ENTRADAS (referencie no bundle): research/labs/curvas-elipticas-schoof/xp-volta-b-prova-2026-12-07.md; research/labs/curvas-elipticas-schoof/xp-ida-e-volta-2026-12-07.md; research/labs/curvas-elipticas-schoof/fronteira.md (secoes 6 e 7); research/labs/curvas-elipticas-schoof/experimentos/xp-ida-e-volta.js, xp-volta-b-decodificador.js, xp-colisoes-n-t1.js; research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-ida-e-volta-p5000.txt, xp-volta-b-p3000.txt, xp-colisoes-n-t1-p5000.txt e seus .meta.md. PASSOS: (1) copiar o codigo para outbox/codigo/ e reexecutar xp-volta-b-decodificador.js 3000 1000000, citando comando, saida e sha256; (2) escrever e rodar um script proprio que enumere os 32 vetores (c3,c4,c7,c8,c15) e confira que (u,t1) e injetivo, e que conte quantos dos 32 padroes ocorrem entre os primos 11<=p<=3000 (os dois achados que o critico de 2026-12-07 deixou so no scratchpad); (3) refazer a derivacao de n, t1 e t2 a partir de F3 com cada passo escrito, e conferir F1-F3 na fonte com marcador de leitura (AGENTS.md 2.11): Goren-Love sec. 3.2.2 (math.mcgill.ca/goren/PAPERSpublic/RISAT.pdf), Ghantous arXiv:2101.08761 Teorema 2.4, e Gross 1987 Prop. 1.9 se acessivel; fonte nao aberta e vao de literatura, registre e mantenha a forma condicional; (4) escrever outbox/resultado.md separando definicao, proposicao, prova, evidencia e o que segue condicional. Todo numero cita o comando que o produziu (AGENTS.md 2.4). NAO FACA: nao criar C-NNN nem escrever em research/evidencias/; nao editar os arquivos do lab (so ler); nao afirmar originalidade (e do dono, AGENTS.md 2.12); nao chamar a proposicao de teorema enquanto F1-F3 nao forem lidos na fonte primaria.
