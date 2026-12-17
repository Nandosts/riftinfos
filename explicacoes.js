/**
 * explicacoes.js — Catálogo de termos, explicações e componentes de ajuda acessíveis
 * RiftInfos · RiftStream
 */

(function (raiz, fabrica) {
  if (typeof module !== "undefined" && module.exports) {
    module.exports = fabrica();
  } else {
    raiz.RiftExplicacoes = fabrica();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const CATALOGO_TERMOS = {
    fc: {
      termo: "FC (Força de Combate)",
      curto: "Força de Combate: indicador geral do personagem. Um FC maior não garante mais dano ou sobrevivência em todo cenário.",
      detalhes: "O FC agrega vida, ataque, defesa, crítico, velocidade e coeficientes de classe. Diferenças entre o FC informado e o reconstruído podem envolver inferência, arredondamento ou regras não modeladas; a causa não é determinada apenas pela diferença.",
      categoria: "combate"
    },
    fc_informado: {
      termo: "FC informado pelo jogo",
      curto: "Valor exato de Força de Combate retornado pela API oficial do RiftStream.",
      detalhes: "Representa o total gravado pelo servidor do jogo na última sincronização do personagem.",
      categoria: "origem"
    },
    fc_reconstruido: {
      termo: "FC reconstruído",
      curto: "Força de Combate recalculada matematicamente a partir dos equipamentos, gemas e atributos.",
      detalhes: "Neste modelo: FC = coeficiente de classe × raiz quadrada de (DPS para FC × vida efetiva física). Permite simular mudanças de build sob o mesmo padrão.",
      categoria: "origem"
    },
    dps: {
      termo: "DPS Estimado",
      curto: "Dano médio por segundo contra um alvo sem defesa e sem teto por acerto. Pressupõe condições para usar as habilidades.",
      detalhes: "Combina ataques básicos, habilidades, passivas e sangramento modelados. Habilidades ocupam parte do tempo dos ataques básicos. No placar da run, o dano creditado depende da vida restante do alvo e os ticks de sangramento ficam de fora.",
      categoria: "combate"
    },
    dps_estimado: {
      termo: "DPS estimado",
      curto: "Dano médio por segundo no cenário selecionado. Depende do alvo e das condições consideradas.",
      detalhes: "Em Monstros & Chefes, aplica a defesa e o teto de dano a cada acerto modelado. O cenário solo pressupõe um herói e um inimigo. Movimento, interrupções e efeitos de grupo dependem da luta.",
      categoria: "combate"
    },
    sobrevivencia: {
      termo: "Vida Máxima & Defesa",
      curto: "Capacidade de suportar dano físico com base na sua vida e redução da armadura. Habilidades como Singularidade ignoram defesa.",
      detalhes: "A Vida Efetiva Física (EHP) projeta o dano físico total suportado após mitigação de defesa. Em combate PvE, golpes diretos contra heróis também respeitam o teto de 60% do HP máximo por acerto (mínimo de 2 hits para cair de vida cheia), enquanto sangramento, veneno e dano puro ignoram tanto a defesa quanto esse teto.",
      categoria: "combate"
    },
    cura: {
      termo: "Poder de Cura",
      curto: "Cura estimada da habilidade Luz Divina. Escala com ATK, nível e os multiplicadores considerados no cenário.",
      detalhes: "A fórmula da Luz Divina usa (ATK × 2,4 + Nível × 1,5 + 6) × SpeedBonus × multiplicador de cura do cajado. O crítico não aumenta a cura.",
      categoria: "combate"
    },
    cadencia: {
      termo: "Cadência & Crítico",
      curto: "Velocidade de disparos contínuos e chance de acertos críticos. Sujeito ao cap de 5,06 ataques por segundo.",
      detalhes: "Calcula a cadência real da classe com cap de 5,06/s e a probabilidade de golpes críticos com bônus de conjuntos e equipamentos.",
      categoria: "combate"
    },
    armadura: {
      termo: "Redução de Dano Físico",
      curto: "Percentual de mitigação física derivado da defesa total do personagem. Não protege contra sangramento ou dano puro.",
      detalhes: "Calculado pela fórmula de mitigação usada pelo simulador: (Defesa × 4) / (100 + Defesa × 4). Mitiga exclusivamente golpes físicos convencionais.",
      categoria: "combate"
    },
    crit_chance: {
      termo: "Chance de crítico",
      curto: "Probabilidade de um golpe causar dano crítico. É diferente do dano causado quando o crítico acontece.",
      detalhes: "Neste modelo, a chance de crítico é limitada a 60%. O excesso contribui para o dano crítico.",
      categoria: "combate"
    },
    crit_dano: {
      termo: "Dano crítico",
      curto: "Multiplicador de dano aplicado quando ocorre um golpe crítico.",
      detalhes: "O crítico base causa 175% (1,75×) do dano. Cada ponto percentual de chance acima do limite de 60% contribui com 3 pontos percentuais de dano crítico.",
      categoria: "combate"
    },
    vida_efetiva: {
      termo: "Vida efetiva física (EHP)",
      curto: "Estimativa de quanto dano físico bruto sua vida suporta após a redução de defesa. Não representa proteção contra dano que ignora defesa.",
      detalhes: "Calculada como Vida / (1 - Redução de Dano Físico). Se um ataque inimigo ignorar defesa (ex: sangramento, true damage da Singularidade ou dano puro de chefe), a proteção efetiva é apenas a Vida Máxima pura.",
      categoria: "combate"
    },
    cura_estimada: {
      termo: "Poder de cura estimado",
      curto: "Capacidade de restauração de vida em habilidades sagradas (exclusivo para Clérigo).",
      detalhes: "Neste modelo, usa ATK, nível, bônus de velocidade e multiplicador de cura da arma. Cura por habilidade e cura por pulso são medidas diferentes.",
      categoria: "combate"
    },
    sucesso_historico: {
      termo: "Sucesso no histórico",
      curto: "Sucessos divididos pelas tentativas registradas. Não é a chance da próxima forja.",
      detalhes: "Mostra apenas o percentual retrospectivo de tentativas bem-sucedidas registradas na conta. Como cada tentativa passada pode ter usado pergaminhos, eventos ou bônus de Gelo diferentes, a taxa histórica não reflete a probabilidade de uma forja futura.",
      categoria: "forjas"
    },
    chance_proxima: {
      termo: "Chance da próxima tentativa",
      curto: "Probabilidade calculada para a peça, raridade e bônus selecionados no planejador.",
      detalhes: "Composição transparente: Chance Base + Gelo acumulado (p.p.) + Pergaminho de Sorte (p.p.) + Evento oficial (p.p.).",
      categoria: "forjas"
    },
    pergaminho_biblioteca: {
      termo: "Pergaminho da Biblioteca",
      curto: "Pergaminho Arcano raro: tira 5 p.p. da chance da forja, mas, se ela falhar, os itens não se perdem.",
      detalhes: "Cai só dos chefes da Biblioteca Proibida. É gasto na tentativa, dando certo ou não, e perde só o ouro e o pergaminho quando a forja falha. Não pode ser vendido e não soma com os Pergaminhos de Sorte.",
      categoria: "forjas"
    },
    pontos_percentuais: {
      termo: "Pontos percentuais (p.p.)",
      curto: "Diferença aritmética absoluta entre duas porcentagens. Somar 10 pontos percentuais a 25% resulta em 35%.",
      detalhes: "Diferente de aumento relativo (+10% relativo sobre 25% resultaria em 27,5%). Todos os bônus de pergaminho e Gelo no Rift somam pontos percentuais diretamente na chance base.",
      categoria: "forjas"
    },
    gelo: {
      termo: "Gelo (Pity)",
      curto: "Sequência de falhas usada pelo jogo para determinar o bônus desta peça e raridade. O planejador mostra a regra aplicada.",
      detalhes: "Ao falhar na forja de uma peça, o contador de Gelo correspondente aumenta, concedendo bônus cumulativo de chance na próxima tentativa da mesma peça/raridade até obter sucesso (quando é resetado).",
      categoria: "forjas"
    },
    fogo: {
      termo: "Fogo",
      curto: "Sequência de sucessos consecutivos. Só altera a previsão se houver uma regra confirmada do jogo que use esse contador.",
      detalhes: "Registrado no perfil como contador de sequências vitoriosas. Até a versão atual do patch oficial, o Fogo não adiciona bônus mecânico confirmado na forja.",
      categoria: "forjas"
    },
    parcela_fc: {
      termo: "Parcela atribuída de FC",
      curto: "Distribuição do ganho de FC entre peças e gemas segundo o método de cálculo. Não é o ganho isolado de cada item.",
      detalhes: "Distribui 100% do FC proveniente do inventário entre as peças equipadas proporcionalmente ao seu valor individual ponderado.",
      categoria: "equipamentos"
    },
    ao_remover: {
      termo: "Ao remover (Impacto marginal)",
      curto: "Diferença estimada entre a build atual e a mesma build sem essa peça ou gema, incluindo mudanças de conjunto.",
      detalhes: "Como atributos multiplicam entre si (ataque multiplica crítico e velocidade, vida multiplica defesa no FC), remover uma peça forte causa uma queda maior do que o atributo nominal dela sugere.",
      categoria: "equipamentos"
    },
    dado_cache: {
      termo: "Dado em cache",
      curto: "Resultado de uma consulta anterior, reutilizado temporariamente. Veja quando foi obtido.",
      detalhes: "Para evitar sobrecarga na API pública do servidor e acelerar a navegação, consultas recentes são guardadas em memória. O horário original é preservado.",
      categoria: "origem"
    },
    varredura_parcial: {
      termo: "Varredura parcial",
      curto: "Parte dos personagens não pôde ser analisada. Os totais e percentuais representam apenas os perfis disponíveis.",
      detalhes: "Ocorre quando a sala de transmissão tem muitos espectadores ou quando algumas requisições individuais sofrem rate-limit ou timeout.",
      categoria: "radar"
    },
    origem_jogo: {
      termo: "Informado pelo jogo",
      curto: "Dado oficial recebido diretamente dos servidores da API do RiftStream.",
      detalhes: "Não sofreu nenhuma transformação ou suposição além de formatação visual.",
      categoria: "origem"
    },
    origem_calculado: {
      termo: "Calculado",
      curto: "Transformação matemática direta de dados conhecidos (ex: sucessos ÷ tentativas).",
      detalhes: "Resultado derivado dos dados recebidos. Quando depende de atributos inferidos ou condições hipotéticas, deve ser identificado como estimativa.",
      categoria: "origem"
    },
    origem_estimado: {
      termo: "Estimado",
      curto: "Resultado dependente de premissas, inferência de atributos ou cenário simulado de combate.",
      detalhes: "Qualquer cálculo baseado em atributos não confirmados diretamente ou em condições de alvo (ex: alvo com 0 DEF) é classificado como estimativa.",
      categoria: "origem"
    },
    dot: {
      termo: "DoT (Damage over Time / Dano Contínuo)",
      curto: "Dano contínuo aplicado a cada segundo (ex: Sangramento, Veneno ou Poça Ácida). O sangramento observado no frontend ignora defesa. Não se deve generalizar esse comportamento a todo efeito periódico.",
      detalhes: "Sigla para 'Damage over Time'. Em vez de um impacto único, causa dano cumulativo a cada segundo (ex: Sangramento por 4s). O sangramento é processado sem a redução física, mas ainda passa por verificações de invulnerabilidade e absorção de escudo. Outros efeitos periódicos podem seguir regras diferentes.",
      categoria: "combate"
    },
    true_damage: {
      termo: "Dano Verdadeiro (True Damage)",
      curto: "Tipo de dano que ignora totalmente a armadura e redução de defesa do alvo, subtraindo vida diretamente.",
      detalhes: "Enquanto golpes físicos convencionais são mitigados pela sua defesa em até 99%+, dano que ignora defesa ainda pode ser absorvido por escudos e interagir com outras proteções. Exemplos no Rift: Sangramento de Chefes e lacaios, proc percentual da Singularidade e o efeito do Anel da Sede Escarlate.",
      categoria: "combate"
    },
    ehp: {
      termo: "EHP (Vida Efetiva Física)",
      curto: "Total de dano físico bruto que o personagem aguenta antes de zerar a vida, levando em conta a mitigação da armadura.",
      detalhes: "Sigla para 'Effective Health Points'. Calculada como Vida / (1 - Mitigação de Defesa). Se você tem 100k HP e sua armadura reduz 90% do dano físico, seu EHP físico é de 1 milhão. Importante: Essa vida efetiva física não representa proteção contra dano que ignora defesa; escudos e outras mecânicas são avaliados separadamente.",
      categoria: "combate"
    },
    hps: {
      termo: "HPS (Cura por Segundo)",
      curto: "Média de pontos de vida regenerados por segundo pelo personagem ou equipe.",
      detalhes: "Sigla para 'Heal per Second'. Calculada somando a cura da habilidade sagrada (Luz Divina do Clérigo) dividida pelo seu tempo de recarga real, mais pulsos periódicos de regeneração de armas e anéis.",
      categoria: "combate"
    },
    aspd: {
      termo: "ASPD (Velocidade de Ataque / Cadência)",
      curto: "ASPD é a velocidade de ataque antes dos ajustes da arma. A cadência efetiva também depende do intervalo específico do ataque.",
      detalhes: "Sigla para 'Attack Speed'. Quando a cadência ultrapassa o teto da classe (5,06/s para Arqueiro e 4,6/s para Guerreiro e Clérigo), o motor do jogo converte o excesso de velocidade em um multiplicador direto de dano (SpeedBonus = ASPD / teto da classe), fazendo cada golpe bater mais pesado sem quebrar a animação visual.",
      categoria: "combate"
    },
    speed_bonus: {
      termo: "SpeedBonus (Bônus de Excesso de Velocidade)",
      curto: "Multiplicador de dano gerado quando a cadência (ASPD) ultrapassa o teto da classe.",
      detalhes: "Acima do teto da classe, SpeedBonus = ASPD / teto da classe. Aumenta o dano que usa esse fator e o poder de cura, sem alterar a cadência por VEL ou a recarga das habilidades. A ASPD bruta também entra na fórmula de FC. Curas e escudos em % do HP seguem as regras da própria passiva.",
      categoria: "combate"
    },
    ttk: {
      termo: "TTK (Time to Kill / Tempo para Matar)",
      curto: "Tempo estimado em segundos necessário para derrotar um monstro ou chefe em combate solo.",
      detalhes: "Estimativa estática: vida do inimigo dividida pelo DPS estimado contra sua defesa. Não simula integralmente cura do chefe, movimento, interrupções, aliados nem mudanças ao longo da luta.",
      categoria: "chefes"
    },
    furia: {
      termo: "Fúria do Chefe (Rage)",
      curto: "Mecânica que fortalece o chefe a cada 15s de luta: ganha +10% ATK, +8% ASPD e reduz o tempo de recarga de skills em 8%.",
      detalhes: "A cada 15 segundos sem que o chefe seja derrotado, ele ganha um estágio de Fúria (+10% ATK, +8% ASPD, -7% DEF, -5% HP máx e -8% CD de skill). Em combates prolongados, o DoT de sangramento e as skills tornam-se rapidamente letais.",
      categoria: "chefes"
    },
    proc: {
      termo: "Proc (Ativação Especial)",
      curto: "Disparo automático de um efeito especial de arma ou anel programado por ciclo de tempo ou condição.",
      detalhes: "Ativação de um efeito especial por tempo ou condição. Nem toda ativação é aleatória: a Singularidade, por exemplo, tem um ciclo de 13s.",
      categoria: "equipamentos"
    },
    singularidade: {
      termo: "Singularidade (True Damage em % HP)",
      curto: "Passiva da Lâmina da Singularidade que remove uma porcentagem fixa da vida total do chefe a cada 13s, ignorando defesa.",
      detalhes: "Causa até 25% da vida máxima de monstros comuns e até 4% de chefes, limitada a 30× o ATK por alvo antes dos ajustes do acerto, após um atraso de 1,4s na ativação do ciclo de 13s. Ignora defesa. Com o Guerreiro vivo, Eclipse Arcano pode repetir a implosão e Sanguessuga pode recuperar vida com o dano causado. A proteção do alvo ainda pode interferir.",
      categoria: "equipamentos"
    },
    luz_divina: {
      termo: "Luz Divina (Cura do Clérigo)",
      curto: "Habilidade suprema do Clérigo que cura o personagem e o grupo a cada ciclo de recarga.",
      detalhes: "Fórmula oficial: Cura = (ATK × 2,4 + Nível × 1,5 + 6) × SpeedBonus × Multiplicador do Cajado. Principal sustentáculo da equipe contra sangramento e dano contínuo (DoT).",
      categoria: "combate"
    },
    cap: {
      termo: "Cap (Teto ou Limite Máximo)",
      curto: "Valor máximo que um atributo pode atingir no motor do jogo (por exemplo, 4,6 ataques por segundo para Guerreiro e Clérigo).",
      detalhes: "Mecanismo para evitar que estatísticas quebrem física ou visual do jogo. Quando a velocidade atinge o Cap, o excesso é convertido em SpeedBonus de dano.",
      categoria: "combate"
    },
    rolagem_gema: {
      termo: "Rolagem de Gemas (Roll 85% a 115%)",
      curto: "Variação de sorte nos atributos das gemas ao serem forjadas, oscilando entre 85% e 115% do valor base.",
      detalhes: "Duas gemas do mesmo nível podem conceder atributos diferentes devido ao sorteio aleatório entre 0,85 e 1,15 na criação. As rolagens já presentes no perfil devem ser preservadas na reconstrução. Uma diferença de FC, isoladamente, não permite atribuir sua causa à sorte.",
      categoria: "equipamentos"
    },
    k_classe: {
      termo: "Coeficiente de Classe (k)",
      curto: "Coeficiente de FC observado no patch de 14/11/2026: Clérigo e Arqueiro (0,56), Guerreiro (0,40).",
      detalhes: "Determina o peso relativo dos atributos brutos no FC. O ganho de FC por ponto de atributo também depende das demais estatísticas; o coeficiente isolado não determina esse ganho.",
      categoria: "combate"
    },
    mitigacao_defesa: {
      termo: "Mitigação de Defesa (Armadura)",
      curto: "Percentual do dano de ataques normais bloqueado pela sua armadura: (DEF × 4) / (100 + DEF × 4).",
      detalhes: "Fórmula de mitigação física do jogo. Com alta defesa, o personagem reduz até 99%+ do dano físico direto, mas essa armadura não oferece nenhuma proteção contra DoT (sangramento) ou dano verdadeiro.",
      categoria: "combate"
    },
    build: {
      termo: "Build (Configuração de Itens)",
      curto: "Combinação de equipamentos, bônus de conjunto, gemas e distribuição de atributos escolhida para o personagem.",
      detalhes: "Conjunto de decisões estratégicas para maximizar dano (DPS), sustentação e cura (HPS) ou sobrevivência física (EHP).",
      categoria: "equipamentos"
    },
    raid_vexxaris: {
      termo: "Raid: Covil de Vexxaris (Como abrir, entrar e funcionar)",
      curto: "Raid cooperativa de 4 ondas contra a Rainha Ixtharra. O patch de 20/11 aproximou a dificuldade entre lives de potenciais diferentes. Precisa de 1 Casulo de Vexxaris para abrir e de $raid CÓDIGO no chat para entrar.",
      detalhes: "1) Abrir: só 1 pessoa usa o Casulo na mochila ('Meu personagem' -> 'Usar: romper o Casulo') em uma live aberta. 2) Entrar: aparece uma fogueira e um código na tela. Todo mundo (até quem já estava na live) precisa digitar $raid CÓDIGO no chat antes do tempo acabar; se faltar gente, a Raid cancela e o Casulo volta para quem usou. 3) Quem não digita o código fica oculto na tela só durante as 4 ondas, sem perder a vaga: quando acaba, a live volta na mesma Zona e Onda e todos reaparecem. 4) O servidor envia o nível da Raid. Mais participantes aumentam o HP e podem aumentar a quantidade de inimigos. Entre ondas, os vivos recuperam até 30% da vida máxima. Quem morre só volta com auto-revive ou revive de Clérigo. A vitória pode render a Aura da Rainha Ixtharra, um cosmético Arcano raro.",
      categoria: "chefes"
    },
    casulo_vexxaris: {
      termo: "Casulo de Vexxaris (Chave da Raid)",
      curto: "Item Lendário raro que abre a Raid Covil de Vexxaris na live em que você está jogando.",
      detalhes: "Como conseguir: cai raramente de chefes de zona nas lives (e também na própria Raid). Ter Sorte ajuda no drop até 100 pontos. Também pode ser negociado no Mercado a partir de 50 cristais. Ao usar na mochila ('Meu personagem' -> 'Usar: romper o Casulo'), você já entra na Raid e aparece o código na tela para os outros digitarem $raid CÓDIGO.",
      categoria: "chefes"
    },
    aneis_raid: {
      termo: "Anéis da Raid: Presa de Ixtharra (18) e Teia Escarlate (19)",
      curto: "Anéis Arcanos que só caem no Covil de Vexxaris. A Presa envenena e aumenta o dano contra alvos que sangram. A Teia oferece escudo pessoal e lentidão.",
      detalhes: "Presa de Ixtharra: críticos aplicam veneno por 4s, de 50% do ATK por segundo, ignorando DEF. Contra alvos que já sofrem sangramento ou veneno, os golpes causam 20% a mais de dano. Teia Escarlate: após 3s em combate e depois a cada 8s, dá escudo pessoal de 15% da vida máxima por 4s e desacelera os inimigos visíveis por 3s. As curvas de atributos dos dois anéis no simulador são estimadas.",
      categoria: "equipamentos"
    },
    comparativo_aneis: {
      termo: "Comparativo de Anéis Arcanos e Imortais (Atributos por Nível)",
      curto: "Cada anel tem um ganho diferente de ATK, DEF, HP e CRÍT por nível do item, além de Velocidade fixa.",
      detalhes: "Ganho por nível do item: • Eclipse Arcano (14): 3,68 ATK, 0,57 CRÍT, 1,22 DEF, 5,93 HP, 16% VEL + ricochete de 60% e 20% de chance de ecoar um acerto elegível. • Ceifador Cósmico (16): 3,42 ATK, 0,43 CRÍT, 1,46 DEF, 6,85 HP, 18% VEL + ataque por almas e ceifa na décima. • Coração do Vazio (15): 2,46 ATK, 0,28 CRÍT, 2,71 DEF, 14,87 HP, 12% VEL + Revive 70% HP. • Prisma Estelar (17): 2,21 ATK, 0,22 CRÍT, 2,21 DEF, 12,87 HP, 14% VEL + Limpa controles, escudo (12% do HP do portador) e cura (8%) a cada 10s. • Imortais (10 a 13): Sede Escarlate (1,65 ATK/nv, sangramento de 25% ATK/s por 2,5s), Carrasco (1,83 ATK/nv, +60% dano <=30% HP), Sanguessuga (5,75 HP/nv, 8% de roubo de vida em dano direto) e Fênix Rubra (6,95 HP/nv, revive 40% HP).",
      categoria: "equipamentos"
    },
    alquimia: {
      termo: "Alquimia (5 Fragmentos = 1 Item Novo)",
      curto: "Transforma equipamentos sobrando em fragmentos (1 por item) e junta 5 fragmentos iguais para criar 1 item novo da mesma raridade sem risco de falha.",
      detalhes: "1) Reciclar: cada item destruído (menos equipados, favoritos, com gemas, cosméticos/auras, consumíveis e itens Evento/Imortal/Arcano) vira 1 fragmento daquele tipo e raridade + EXP de Alquimia. 2) Criar: com 5 fragmentos iguais (conforme wiki, sujeito à configuração do servidor), você cria 1 peça nova sem roleta e sem custo em ouro, até Lendário. 3) Níveis: Nv. 1 (0–24), Nv. 2 (25–49), Nv. 3 (50–79), Nv. 4 (80–110) e Nv. 5 (111–150, liberado em 20/11).",
      categoria: "forjas"
    },
    sigilo: {
      termo: "Sigilo Celestial (Passiva de Arma)",
      curto: "Consumível do Dojo Sakura que encaixa no engaste de passiva de uma arma Celestial (14 passivas: 9 universais, 2 de Arqueiro, 1 de Guerreiro e 2 de Clérigo).",
      detalhes: "Só armas Celestiais têm engaste de passiva. Não altera o FC exibido na ficha, mas adiciona efeitos fortes em combate como Salva Celestial (2º projétil de 85% no Arqueiro), Bênção Dupla/Luz Persistente no Clérigo, Onda de Choque no Guerreiro, ou Sede de Sangue (3% roubo de vida), Eco Lunar, Fenda, Executor, Véu Celeste e Barreira do Alvorecer em qualquer classe.",
      categoria: "equipamentos"
    },
    aprimorar: {
      termo: "Aprimorar Item (Gastar Itens para Subir Nível)",
      curto: "Usa até 30 itens sobrando do mesmo tipo para subir o nível e os atributos de um equipamento principal.",
      detalhes: "Escolha o item que quer evoluir e selecione até 30 peças do mesmo tipo (arma, elmo, armadura ou anel) para usar como experiência. O custo em ouro depende da raridade e dos itens usados, e o jogo mostra antes quanto o nível e o FC vão subir. O patch de 20/11 aumentou a EXP dos itens consumidos.",
      categoria: "forjas"
    },
    vender_atributos: {
      termo: "Vender atributos (Redistribuir pontos)",
      curto: "Permite desfazer níveis de atributos e recuperar parte do ouro para gastar em outros pontos.",
      detalhes: "Na tela do personagem, alterne de Comprar para Vender. Os botões −1 e −10 removem níveis comprados e devolvem o ouro gasto, descontando 10%. Confira o valor da devolução na confirmação do jogo.",
      categoria: "equipamentos"
    },
    contador_afk: {
      termo: "Contador de AFK",
      curto: "O relógio na tela do personagem mostra quanto falta para a conta ser considerada AFK.",
      detalhes: "Clique no relógio para abrir a contagem. Ela usa a última atividade e o prazo informados pelo jogo. Qualquer comando no chat reinicia a contagem. Se o jogo ainda não registrou atividade, o relógio informa isso.",
      categoria: "combate"
    },
    transmog_auras: {
      termo: "Transmog e Auras Cosméticas",
      curto: "O Transmog copia o visual de outro item (consumindo o item copiado), e as auras agora são itens separados.",
      detalhes: "Desde 14/11/2026, o brilho que vinha junto nos anéis e sets Arcanos virou um item cosmético separado que você escolhe equipar ou forjar. Já o Transmog passa o visual de um item para outro do mesmo tipo, consumindo o item que foi usado como modelo.",
      categoria: "equipamentos"
    },
    potencial_live: {
      termo: "Potencial da Live (Média das Últimas 5 Runs)",
      curto: "Estimativa de até onde a sala deve ir, calculada pela média de ondas das últimas 5 runs completas (até o grupo inteiro cair).",
      detalhes: "Cada run registrada conta quando todo o grupo cai na live. O valor em ondas totais é convertido para Zona e Onda pela fórmula oficial (ex.: 125 ondas = Z13-W5). Só aparece depois da primeira run fechada após a atualização.",
      categoria: "combate"
    },
    teto_fisico: {
      termo: "Teto Físico de 60% HP (HitCap do Herói)",
      curto: "No PvE (ondas e chefes), nenhum golpe físico ou skill direta arranca mais de 60% da sua vida máxima de uma só vez.",
      detalhes: "Mesmo em zonas muito altas, o motor do jogo aplica Math.ceil(maxHp × 0,60) como limite máximo por acerto não-sangramento em heróis (Guerreiro, Clérigo e Arqueiro). Isso impede hit-kill físico instantâneo de vida cheia (mínimo de 2 golpes sem escudo), mas sangramentos, poças ácidas e auras contínuas ignoram tanto a defesa quanto esse teto.",
      categoria: "chefes"
    }
  };

  const ALIASES_TERMOS = {
    dot: "dot",
    bleed: "dot",
    sangramento: "dot",
    dano_continuo: "dot",
    true_damage: "true_damage",
    dano_verdadeiro: "true_damage",
    ehp: "ehp",
    vida_efetiva: "ehp",
    hps: "hps",
    dps: "dps",
    dps_estimado: "dps",
    aspd: "aspd",
    cadencia: "aspd",
    speed_bonus: "speed_bonus",
    speedbonus: "speed_bonus",
    ttk: "ttk",
    furia: "furia",
    rage: "furia",
    proc: "proc",
    singularidade: "singularidade",
    luz_divina: "luz_divina",
    cap: "cap",
    rolagem: "rolagem_gema",
    roll: "rolagem_gema",
    rolagem_gema: "rolagem_gema",
    k: "k_classe",
    k_classe: "k_classe",
    mitigacao: "mitigacao_defesa",
    mitigacao_defesa: "mitigacao_defesa",
    potencial: "potencial_live",
    potencial_live: "potencial_live",
    teto: "teto_fisico",
    hitcap: "teto_fisico",
    teto_fisico: "teto_fisico",
    armadura: "armadura",
    sobrevivencia: "sobrevivencia",
    cura: "cura",
    cura_estimada: "cura",
    build: "build",
    fc: "fc",
    fc_total: "fc",
    raid: "raid_vexxaris",
    vexxaris: "raid_vexxaris",
    ixtharra: "raid_vexxaris",
    covil: "raid_vexxaris",
    casulo: "casulo_vexxaris",
    raidcall: "casulo_vexxaris",
    aneis: "comparativo_aneis",
    anel: "comparativo_aneis",
    presa_ixtharra: "aneis_raid",
    teia_escarlate: "aneis_raid",
    alquimia: "alquimia",
    aprimorar: "aprimorar",
    transmog: "transmog_auras",
    aura: "transmog_auras",
    auras: "transmog_auras"
  };

  /**
   * Retorna os dados de um termo do catálogo ou um objeto padrão seguro.
   */
  function obterTermo(chave) {
    const chaveNormal = String(chave || "").trim().toLowerCase();
    const chaveDestino = ALIASES_TERMOS[chaveNormal] || chaveNormal;
    if (Object.hasOwn(CATALOGO_TERMOS, chaveDestino)) {
      return CATALOGO_TERMOS[chaveDestino];
    }
    if (Object.hasOwn(CATALOGO_TERMOS, chave)) {
      return CATALOGO_TERMOS[chave];
    }
    return {
      termo: chave,
      curto: "Definição não cadastrada no glossário.",
      detalhes: "",
      categoria: "geral"
    };
  }

  /**
   * Cria HTML de um botão acessível para abrir tooltip/explicação de um termo.
   */
  function criarBotaoAjudaHtml(chave, rotuloCustomizado = "") {
    const info = obterTermo(chave);
    const label = rotuloCustomizado || `O que significa ${info.termo}?`;
    const textoCurto = escaparHtmlTexto(info.curto);
    return `<button type="button" class="btn-ajuda-termo" data-termo-chave="${escaparHtmlTexto(chave)}" aria-label="${escaparHtmlTexto(label)}">?<span class="tooltip-conteudo" role="tooltip">${textoCurto}</span></button>`;
  }

  /**
   * Cria HTML para um badge de origem (Informado pelo jogo / Calculado / Estimado).
   */
  function criarBadgeOrigemHtml(tipo, textoContexto = "") {
    const tipos = {
      jogo: { classe: "badge-origem-jogo", rotulo: "Informado pelo jogo", icone: "✓", chave: "origem_jogo" },
      calculado: { classe: "badge-origem-calc", rotulo: "Calculado", icone: "🧮", chave: "origem_calculado" },
      estimado: { classe: "badge-origem-est", rotulo: "Estimado", icone: "≈", chave: "origem_estimado" }
    };
    const cfg = tipos[tipo] || tipos.estimado;
    const tooltip = cfg.rotulo + (textoContexto ? ` (${textoContexto})` : "");
    return `<span class="badge-origem ${cfg.classe}" title="${escaparHtmlTexto(tooltip)}"><span class="badge-origem-icone" aria-hidden="true">${cfg.icone}</span> <span class="badge-origem-texto">${cfg.rotulo}</span></span>`;
  }

  /**
   * Renderiza a listagem do glossário completo para a seção "Entenda os termos".
   */
  function renderizarGlossarioHtml(filtro = "") {
    const termoFiltro = (filtro || "").trim().toLowerCase();
    const lista = Object.entries(CATALOGO_TERMOS).filter(([_, item]) => {
      if (!termoFiltro) return true;
      return (
        item.termo.toLowerCase().includes(termoFiltro) ||
        item.curto.toLowerCase().includes(termoFiltro) ||
        (item.detalhes && item.detalhes.toLowerCase().includes(termoFiltro))
      );
    });

    if (lista.length === 0) {
      return `<p class="glossario-vazio">Nenhum termo encontrado para "<strong>${escaparHtmlTexto(filtro)}</strong>".</p>`;
    }

    return `
      <div class="grade-glossario">
        ${lista
          .map(([chave, item]) => `
            <article class="card-glossario" data-chave="${escaparHtmlTexto(chave)}">
              <header class="card-glossario-topo">
                <span class="card-glossario-titulo">${escaparHtmlTexto(item.termo)}</span>
                <span class="card-glossario-cat">${escaparHtmlTexto(item.categoria)}</span>
              </header>
              <p class="card-glossario-curto">${escaparHtmlTexto(item.curto)}</p>
              ${item.detalhes ? `<p class="card-glossario-detalhes">${escaparHtmlTexto(item.detalhes)}</p>` : ""}
            </article>
          `)
          .join("")}
      </div>
    `;
  }

  function escaparHtmlTexto(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Inicializa ouvintes acessíveis de tooltip para suportar toque, hover, foco e tecla Escape.
   */
  function inicializarComportamentoTooltips(container = document) {
    if (!container || !container.querySelectorAll) return;

    function fecharTodosTooltips() {
      const ativos = document.querySelectorAll(".btn-ajuda-termo.ativo");
      ativos.forEach((btn) => btn.classList.remove("ativo"));
    }

    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-ajuda-termo");
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        const jaAtivo = btn.classList.contains("ativo");
        fecharTodosTooltips();
        if (!jaAtivo) {
          btn.classList.add("ativo");
        }
        return;
      }
      fecharTodosTooltips();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        fecharTodosTooltips();
      }
    });
  }

  return {
    CATALOGO_TERMOS,
    obterTermo,
    criarBotaoAjudaHtml,
    criarBadgeOrigemHtml,
    renderizarGlossarioHtml,
    inicializarComportamentoTooltips
  };
});

