---
id: O-01
title: Geração de Primos
status: madura
tags: [objetivo, motor, spokebit, crivo]
fronteiras: [F-01]
pasta_legado: legado2/objetivos/obj_1_geracao_primos/
---

# O-01: Geração de Primos

> Como gerar primos de forma eficiente usando a estrutura fractal dos domínios primoriais, sem recorrer às técnicas do primesieve?

## Realizações
- **Motor Binário SpokeBit V8**: Crivo de Eratóstenes com roda primorial
- **Benchmark**: 4.78s em 10¹¹ (1.60× do primesieve)
- **Regra Anti-Clone**: Se envolve mod 30, Duff's device → estamos clonando primesieve
- **Diferencial**: 3 engrenagens binárias (Roda Domínio + Fixa + Quadrática)

## Pesquisas Relacionadas
- [[F-01]] Uniformidade Tensorial
- Concluída: `concluidas/motor_binario.md`
