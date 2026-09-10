---
id: ENT-T-009
tipo_documento: avaliacao.parecer
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-009
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-009 — o artefato de `C-020` existe, e o claim não o cita

## Resultado: passo 1 teve sucesso, e o passo 2 fica sem uso

O parecer `RC-C-020` registrou que a evidência de `C-020` é a frase "3 frentes unificadas",
sem artefato. A busca encontrou o artefato:

**`obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`**

O cabeçalho do fonte nomeia as frentes e a lei, literalmente:

```
// np_cm_transition.cpp — Oportunidade 3: Transição NP × Ressonador CM (C×B)
//   Frente C: K_crit ≈ 0.43·π(B)² no Jacobsthal boundary (SAT→UNSAT)
//   Frente B: q | N_p com excesso ⟺ (-3/q) = +1 (Lei do Ressonador)
//   4. Identifica K_crit: o k onde a fração SAT colapsa
//   5. Compara transição para primos RESSONANTES vs NÃO-RESSONANTES
```

É exatamente o objeto do claim: a transição SAT→UNSAT, a Lei do Ressonador, e a comparação
entre primos ressonantes e não-ressonantes. Artefatos irmãos na mesma pasta:
`conjectura_ressonador.js` e `ressonador_h_maior.js`.

## Correção de uma conclusão minha

Ao investigar, cheguei a concluir que "Lei Ressonador" não aparecia fora do `REGISTRY.md` —
uma busca insuficientemente ampla. **Aparece em dez arquivos**, incluindo três de código. A
conclusão de que o conceito não estava documentado estava errada, e a busca mais ampla a
desfez antes de virar entrega.

## O que isto resolve, e o que não resolve

**Resolve:** a evidência deixa de ser uma frase. Existe artefato executável, nomeado, que
mede o objeto do claim.

**Não resolve, e o parecer segue bloqueante:**

1. **o artefato não foi executado nesta tarefa** — nomear não é verificar. O que o script
   mede e se o que ele mede sustenta "governa" continua por conferir;
2. **duas das três frentes estão nomeadas, e "3 frentes unificadas" implica três.** O
   cabeçalho declara Frente B e Frente C. A Frente A não aparece;
3. **o achado 3 do parecer permanece intocado.** "Governa" afirma causalidade; medir
   coincidência de transição não a sustenta, com artefato ou sem.

## Menor conserto revisado

Trocar a célula de evidência de `3 frentes unificadas` por
`np_cm_transition.cpp` **não fecha** o parecer sozinho, mas o rebaixa de `bloqueante` para
`maior`: o claim passaria a ter um meio de verificação, e o que restaria seria a força do
verbo — que é problema de redação, não de ausência de evidência.

Fechar exige rodar o script e declarar o que ele mede.

## Critério de aceitação, conferido

- ✅ artefato nomeado e localizado no repositório;
- ⚠️ **não** verificado por execução — declarado aqui como pendência, não omitido.
