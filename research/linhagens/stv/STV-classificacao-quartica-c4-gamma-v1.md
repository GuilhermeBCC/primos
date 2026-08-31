---
id: STV-classificacao-quartica-c4-gamma-v1
tipo_documento: formal.derivacao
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md`
> - **digest da origem:** `4bba288f484ae443…`
> - **o original declara:** *"Status: Resultado experimental estrutural."* · *"Nivel de Rigor: R1/R2 computacional local."* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_classificacao_quartica_c4_gamma.py

---
# Classificacao quartica de `M4` para `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental estrutural.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota registra a primeira classificacao dos termos quarticos da expansao de
`M4 = 24*2^14*c_4(Gamma_e)`. O objetivo e reduzir os `binom(14,4)=1001` termos
sem repeticao a orbitas sob a simetria `S4` das quatro variaveis e a troca
global dos fatores ancora `0<->1`.

## Problema

Apos fechar os graus `0`, `1`, `2` e `3` como blocos polinomiais, o residuo
`R_ge4` ainda nao apresenta fator de borda universal alem do gcd constante
`48`. Antes de buscar `X_k`, formas modulares ou `W_3`, e necessario separar o
grau quartico em classes orbitais auditaveis.

## Hipotese

Se a acao de `S4 x C2` captura as simetrias naturais dos fatores de
`c_4(Gamma_e)`, entao os 1001 termos quarticos devem se particionar em orbitas
com valores constantes por orbita em somas diretas sobre o dominio `D4`.

## Predicao

Ao executar a auditoria em primos pequenos `p == 1 mod 4`, cada representante
orbital deve ter o mesmo valor que todos os seus transformados.

## Criterio de Sucesso

- total de termos igual a `1001`;
- soma dos tamanhos das classes igual a `1001`;
- cada classe coincide com a orbita gerada do representante;
- cada classe tem valor unico em `p=5,13,17`.

## Criterio de Fracasso

Abandonar esta classificacao se alguma orbita calculada sair da classe
canonizada, se algum termo for perdido/duplicado, ou se dois membros da mesma
orbita tiverem valores diferentes em algum primo de teste.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_quartica_c4_gamma.py`
- Comando: `python validacoes/auditoria_classificacao_quartica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_quartica_c4_gamma.txt`
- CSV: `resultados/classificacao_quartica_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `1001` termos quarticos particionados em `40` orbitas.
- Histograma de tamanhos: `{2: 1, 3: 1, 6: 2, 8: 3, 12: 6, 24: 17, 48: 10}`.
- Limite da validacao: a classificacao nao fornece formulas fechadas para as
  orbitas, nao consolida o bloco quartico e nao valida `X_k` ou `W_3`.

## Red Team

- Contraexemplo simples: um termo fora da contagem `1001`, uma orbita incompleta
  ou valores diferentes dentro da mesma orbita.
- Risco de artefato: erro na acao da troca global `0<->1` sobre fatores
  ancora; mitigado por reusar `transform_factor` da auditoria quadratica.
- Explicacao alternativa: constancia em primos pequenos pode ser apenas
  consequencia da simetria implementada, nao formula fechada.
- Conclusao: manter como classificacao estrutural ate derivar formulas por
  classe.

## Originalidade

Nao foi feita busca de precedencia nesta sessao. A classificacao e um artefato
interno de decomposicao da expansao de `M4`; nao deve ser descrita como
resultado original sem auditoria historica separada.

## Limitacoes

A auditoria usa apenas primos pequenos e verifica constancia orbital, nao
deriva expressoes em `p`, `u`, `T_5`, `X_k` ou `W_3`.

## Proximos Testes

1. Escolher classes quarticas de maior tamanho ou maior valor absoluto.
2. Derivar formulas por fibras para os representantes selecionados.
3. Consolidar subtotais quarticos antes de qualquer comparacao modular.
