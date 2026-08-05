---
id: research.migracao.criterios-aceitacao.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Criterios de Aceitacao da Migracao

**Autor intelectual:** Guilherme Farias Lima

## Identidade e historia

- [ ] nenhum ID historico foi renumerado;
- [ ] todo ID local esta qualificado por namespace;
- [ ] caminhos historicos continuam rastreaveis;
- [ ] documentos antigos nao foram reescritos para parecer atuais.

## Semantica

- [ ] tipo de artefato e tipo de afirmacao estao separados;
- [ ] R0-R4 nao codificam originalidade/publicacao;
- [ ] `passou`, `apoiado`, claim ativo e veredito confirmado nao sao intercambiaveis;
- [ ] retratacao parcial nomeia clausulas preservadas;
- [ ] prova formal e verificacao computacional sao distinguiveis.

## Proveniencia

- [ ] toda evidencia tem localizador e digest;
- [ ] toda execucao nomeia protocolo, inputs, outputs e ambiente;
- [ ] referencia ambigua permanece marcada como ambigua;
- [ ] claim/retratacao aponta para proposta e evidencia;
- [ ] artigo cita claims sustentadores.

## Fluxo e papeis

- [ ] agente cientifico recebeu somente bundle + allowlist;
- [ ] montador nao produziu conclusao;
- [ ] agente cientifico nao integrou a propria entrega;
- [ ] revisor registrou decisao explicita;
- [ ] autorizacoes do dono foram preservadas.

## Escrita

- [ ] uma unica superficie recebeu a transicao canonica;
- [ ] nenhuma projecao foi editada como fonte;
- [ ] retry nao duplicou evento;
- [ ] divergencia foi resolvida por regeneracao, nao dual-write;
- [ ] rollback foi demonstrado documentalmente.

## Condicao de aprovacao

Falha em identidade, proveniencia, autorizacao ou escritor unico bloqueia a migracao.
Demais falhas exigem registro de conflito e plano antes de ampliar o piloto.
