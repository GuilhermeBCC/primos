---
id: STV-auditoria-beta-rota-dixon-greene-v1
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md`
> - **digest da origem:** `38a9c64f4f85680e…`
> - **o original declara:** *"Status: Resultado experimental / auditoria simbolica"* · *"Nivel de Rigor: R2-beta"* · *"Status: `PASSOU` para a auditoria; a hipotese de aplicabilidade pela orbita foi refutada."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `refutado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validacao_rota_dixon_3f2_U.py

---
# Auditoria beta da rota Dixon de Greene para o sublema U

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / auditoria simbolica

## Nivel de Rigor

R2-beta

## Hipotese

Se a orbita de transformacoes `T1..T8` do quintuplo principal

`(chi,chi,chi;epsilon,rho^-1) = (2,2,2;0,3)`

contiver um representante que, apos permutar os tres parametros superiores e os dois inferiores, tenha a forma

`(A,B,C;C*bar(A),C*bar(B))`,

entao o Teorema 4.37 de Greene pode avaliar esse representante pela formula finita de Dixon.

## Predicao

O teste simbolico em expoentes modulo 4 deve encontrar pelo menos uma parametrizacao Dixon na orbita de tamanho 30.

## Criterio de Sucesso

Encontrar um representante e registrar explicitamente `A`, `B`, `C`, `C*bar(A)` e `C*bar(B)`.

## Criterio de Fracasso

Se nenhum dos 30 representantes satisfizer o padrao, abandonar a alegacao de que o Teorema 4.37 fecha o sublema por aplicacao direta apos `T1..T8`.

## Criterio de Morte da Hipotese

**Hipotese:** a orbita conhecida leva o termo principal a um caso Dixon de Greene 4.37.

**Criterio de morte:** zero parametrizacoes Dixon apos testar todas as permutacoes superiores e inferiores dos 30 representantes.

**Numero maximo de tentativas antes de pivotar:** uma enumeracao exaustiva.

**Sinal minimo para continuar:** um representante compativel.

**Custo estimado de continuar:** baixo.

## Fonte Primaria Auditada

Greene, John. "Hypergeometric Functions over Finite Fields", Transactions of the American Mathematical Society 301 (1987), Teorema 4.37, p. 97.

A leitura visual da pagina confirma a forma dos denominadores `C*bar(A)` e `C*bar(B)`. O teorema inclui termos delta e, quando `C=D^2`, dois produtos de coeficientes binomiais finitos.

## Validacao Computacional

- Arquivo: `validacoes/validacao_rota_dixon_3f2_U.py`
- Resultado: `resultados/validacao_rota_dixon_3f2_U.txt`
- Escopo: aritmetica exata em `Z/4Z`; nenhuma amostragem aleatoria.
- Resultado obtido: a orbita tem 30 representantes e contem zero parametrizacoes Dixon, mesmo apos todas as `3! * 2!` ordenacoes.
- Status: `PASSOU` para a auditoria; a hipotese de aplicabilidade pela orbita foi refutada.
- Limite: o teste decide apenas compatibilidade de parametros com o Teorema 4.37 dentro da orbita `T1..T8`; nao decide se existe outra transformacao excepcional.

## Red Team

- Contraexemplo simples: o quintuplo principal nao tem a forma Dixon, pois `C*bar(A)=epsilon`, mas `C*bar(B)=epsilon`, enquanto o segundo denominador e `rho^-1`.
- Risco de artefato: omitir permutacoes de parametros. O teste deve enumerar todas as `3! * 2!` ordenacoes de cada representante.
- Explicacao alternativa: a igualdade com o representante degenerado pode vir de uma transformacao com termos excepcionais fora de `X_4` ou de uma derivacao direta por ortogonalidade.
- Conclusao: pivotar. O Teorema 4.37 nao fecha o sublema por aplicacao direta ao principal, ao degenerado ou a um representante da orbita `T1..T8`.

## Limitacoes

Mesmo que exista um representante Dixon, ainda sera necessario auditar os fatores de normalizacao das transformacoes e os termos delta de Greene. Ausencia de representante refuta apenas esta rota, nao a identidade numericamente validada.

## Evidencia Visual

- Render local da pagina 97: `referencias/greene_1987_p97_theorem_4_37.png`.
- Formula auditada: parametros superiores `A,B,C`; inferiores `C*bar(A),C*bar(B)`.

## Proximo Passo

Derivar `H_main=H_deg` diretamente da definicao por coeficientes binomiais/Jacobi, mantendo os termos delta de caracteres triviais. Como alternativa secundaria, auditar transformacoes degeneradas do Teorema 3.15, que ficam fora do dominio `X_4`.
