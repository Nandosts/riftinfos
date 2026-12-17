# Histórico de Atualizações · RiftInfos (Rift Forjas)

Registro das atualizações de regras do jogo (RiftStream) incorporadas ao motor de cálculo do RiftInfos e das melhorias da própria ferramenta.

---

## v2026.12.17 — Duelos, Biblioteca Proibida renovada e Forja Celestial completa
**Bundle de referência do jogo:** `index-jCL4jqSF.js`

- O ciclo de zonas passou de 10 para 11 temas. A Biblioteca Proibida (zonas 11, 22, 33...) entrou em `src/dados.mjs` com os 11 lacaios, o Arquivista Eterno e o Codex Vorax, conferidos pelos scripts `verificar:patch` e `auditar:monstros`. As notas de repetição das zonas foram corrigidas para o ciclo de 11.
- O Cânone Proibido (Grimório Proibido, Capelo e Hábito do Arquivista) é o primeiro conjunto Celestial compartilhado por todas as classes. O catálogo ganhou a marca `compartilhado` e o helper `servePara`, usados no Simulador, no Radar, na Wiki, no duelo de chefes e na Tier List. As curvas de atributos das peças usam o Onikiri como referência estimada, até haver amostras reais (`npm run calibrar:curvas`).
- O Grimório Proibido lê uma Citação Proibida a cada 11 s: 3,0× no inimigo mais forte com silêncio (3 s; 1,2 s em chefe), 4 ecos de 0,8× e escudo de 6%. O silêncio e o escudo não entram no DPS estimado.
- A forja Celestial vale para arma, elmo e armadura (20% de chance base). O planejador e a matriz de Gelo passaram a incluir esses slots, e o Cânone Proibido aparece como drop exclusivo, sem forja.
- O Pergaminho da Biblioteca entrou no planejador (−5 p.p. e itens protegidos em caso de falha), na Wiki e no glossário.
- O guia do RiftInfos explica Duelos, Biblioteca Proibida e Cânone Proibido. As rotas de Duelos entraram em `API private.md`. Sprites e PNGs da zona e do conjunto foram gerados.
- O Cânone Proibido entrou na Tier List de utilidade como piloto (tier S, a validar) e aparece nas abas de todas as classes. Os contadores de Gelo da forja Celestial de arma, elmo e armadura foram confirmados em perfis públicos (`fz_f_8_0` a `fz_f_8_2`).
- O Rubi passou a render 30% mais em todos os atributos e slots. A conferência foi feita em ~2.000 gemas de perfis públicos (razão média 1,30 sobre a fórmula antiga), e o Simulador e a Tier List aplicam o fator.
- Alquimia: itens de Evento entram como Épicos.
- Pendente: calibrar as curvas das peças do Cânone quando houver perfis públicos com elas (nenhuma amostra nos 1.000 primeiros perfis do ranking).

---

## v2026.11.20 — Cidade Mecânica e rebalanceamento da Raid

- O nível 5 de Alquimia cria itens de nível 111 a 150. A wiki mantém a referência de cinco fragmentos por peça. Os parâmetros de EXP vêm do servidor na aba Alquimia do jogo.
- O rebalanceamento aproximou a dificuldade da Raid entre lives de potenciais diferentes. O servidor fornece o nível. O grupo afeta a vida e a quantidade de inimigos.
- A Presa de Ixtharra ganhou veneno e dano adicional contra inimigos afetados. A Teia Escarlate ganhou escudo pessoal e lentidão. A Aura da Rainha Ixtharra pode cair após uma vitória.
- O Casulo de Vexxaris passou a ser negociável no Mercado a partir de 50 cristais. Itens doados em Aprimorar passaram a render mais EXP.

## v2026.11.14 — Patch "Covil de Vexxaris, nova Alquimia e auras cosméticas"
**Bundle de referência do jogo:** `index-XMmLTBXc.js` (e `index-CXlW0_-D.js`)

### Mudanças no motor do jogo refletidas nos cálculos
- **Novos coeficientes de Força de Combate (`k`) por classe:**
  - **Guerreiro:** `0,40` (anteriormente `0,60`).
  - **Clérigo:** `0,56` (anteriormente `0,84`).
  - **Arqueiro:** `0,56` (anteriormente `0,75`).
- **Correção das passivas de dano de armas Imortais e Arcanas (`imHit` / `rollDamage`):**
  - No motor oficial do jogo, os efeitos periódicos de dano das armas Imortais e Arcanas (*Varinha da Cartola*, *Machado do Trovão*, *Montante de Obsidiana*, *Chicote do Domador*, *Marreta do Homem-Forte*, *Cajado do Eclipse*, *Arco do Dragão Ancestral*, *Arco do Trapézio*, *Arco de Fogos de Artifício*, *Arco da Aurora Boreal* e *Arco Abissal*) passaram a usar `imHit` com `rollDamage`, recebendo **chance/dano crítico** e **bônus de velocidade de ataque acima do cap de 4,6/s**.
  - O cálculo de DPS médio no RiftInfos foi atualizado para refletir o dano real corrigido e o antigo alerta de bug foi removido.
- **Novos anéis Arcanos exclusivos da Raid (*Covil de Vexxaris*):**
  - Adicionados ao catálogo (`src/dados.mjs`), às curvas individuais do Simulador (`src/simulador/estado.mjs`) e ao gerador de sprites pixel-art (`sprites.js`):
    - **Anel da Presa de Ixtharra (`look: 18`):** exclusivo do Covil de Vexxaris. Sem proc periódico (`ir`), concentra o orçamento em **muito Ataque e Crítico brutos** (com Vida e Defesa de brinde, perfil `~4,05 ATK/nv`, `~0,64 CRÍT/nv`, `~1,35 DEF/nv`, `~6,50 HP/nv`, `+16% VEL`).
    - **Anel da Teia Escarlate (`look: 19`):** exclusivo do Covil de Vexxaris. Sem proc periódico (`ir`), concentra o orçamento em **muita Vida, Defesa e Velocidade** (com Ataque de brinde, perfil `~16,20 HP/nv`, `~2,95 DEF/nv`, `~2,65 ATK/nv`, `~0,25 CRÍT/nv`, `+18% VEL`).
  - Curvas reais medidas na API para todos os demais anéis (`#2` a `#17`) aplicadas automaticamente ao trocar de anel no Simulador:
    - *Eclipse Arcano (#14)*: `3,684 ATK/nv · 0,566 CRÍT/nv · 1,222 DEF/nv · 5,930 HP/nv · 16% VEL` + Eco 60% / duplo 20%.
    - *Ceifador Cósmico (#16)*: `3,415 ATK/nv · 0,433 CRÍT/nv · 1,461 DEF/nv · 6,854 HP/nv · 18% VEL` + até +40% ATK por almas.
    - *Coração do Vazio (#15)*: `2,458 ATK/nv · 0,279 CRÍT/nv · 2,714 DEF/nv · 14,873 HP/nv · 12% VEL` + Revive 70% HP + 40% escudo.
    - *Prisma Estelar (#17)*: `2,210 ATK/nv · 0,222 CRÍT/nv · 2,210 DEF/nv · 12,871 HP/nv · 14% VEL` + Pulso a cada 10s (limpa controles + 12% escudo + 8% cura).
- **Documentação completa da Raid *Covil de Vexxaris*, *Casulo de Vexxaris* e *Alquimia*:**
  - Adicionados guias detalhados na aba **Equipamentos**, na aba **Chefes**, no **Glossário Global** (`explicacoes.js`) e no rodapé explicando:
    - Como dropar o **Casulo de Vexxaris** (chefes de zona e drop da própria Raid; bloqueado no Mercado e na Alquimia).
    - Como abrir a Raid (`Meu personagem -> Usar: romper o Casulo`) e entrar pelo chat (`$raid CÓDIGO`).
    - Por que a marcha normal da live pausa e quem não digitou `$raid CÓDIGO` fica oculto durante as 4 ondas (voltando automaticamente ao final na mesma Zona e Onda).
    - Regra de morte sem revive por tempo dentro da Raid (exigindo auto-revive ou revive de Clérigo).
- **Separação das Auras Cosméticas (`slot: "cosmetic"`):**
  - O brilho visual que antes vinha embutido nos anéis e conjuntos Arcanos agora é um item cosmético separado no jogo.
  - O palco animado do herói no Simulador preserva a aura cosmética do personagem importado e suporta os novos identificadores (`ringgold`..`ringweb` e `asetamer`..`aseabyss`).

### Melhorias no Simulador e na Interface
- **Ficha visual no modelo oficial (`/character`):**
  - Seletor compacto de peças com busca por nome/conjunto e filtro (`Da Classe` / `Todos`).
  - Detalhes do conjunto (`2 peças` / `3 peças`), botão `⚡ Equipar Set 3/3` e passivas exibidos diretamente no card da peça selecionada.
  - Edição direta dos **6 engastes de gema** lado a lado com seletor único das 5 pedras, `⚡ Repetir nos 6 engastes` e `✕ Esvaziar`.
  - Controles secundários (modo de rolagem de gemas, presets e conjuntos rápidos) agrupados em `⚙️ Opções avançadas`.
  - Cache de animação de sprites do herói para trocas instantâneas sem travar o navegador.

---

## v2026.11.1 — Patch "Novos conjuntos Arcanos, Aprimorar e sequência da Forja"
**Bundle de referência do jogo:** `index-Bw4Xm9JJ.js`

- **6 novos conjuntos Arcanos clássicos (2 por classe):**
  - **Guerreiro:** *Titã de Obsidiana* e *Senhor do Trovão*.
  - **Clérigo:** *Serafim Dourado* e *Sacerdote do Eclipse*.
  - **Arqueiro:** *Aurora Boreal* e *Caçador Abissal*.
- **Sistema de Gelo (Pity) na Forja:**
  - Cada falha consecutiva no mesmo slot e raridade adiciona **+2 p.p.** de chance na próxima tentativa (até **+10 p.p.** no Gelo Nv.5). Um sucesso zera a contagem daquela peça/raridade.
- **Links de lives (Twitch / Kick):**
  - Exibição condicional dos botões da Twitch e da Kick apenas quando o canal está efetivamente disponível/online na respectiva plataforma.

