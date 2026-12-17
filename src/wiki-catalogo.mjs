import { RARIDADES_ALQUIMIA } from "./alquimia.mjs";
import { catalogoAneis, catalogoArmas, catalogoConjuntos, catalogoGemas, catalogoSigilos, nomesRaridade, obtencaoEquipamentoCelestial, forjaArmaCelestial, obtencaoCanoneProibido } from "./dados.mjs";

const armasAvulsas = {
  bombbow: "archer",
};
const elmos = {
  warrior: ["horns", "wingedhelm", "crest", "skullhelm", "reindeerhelm", "goldhelm", "pumpkinhelm"],
  cleric: ["halo", "hood", "crown", "wizhat", "santahat", "goldcrown", "witchhat"],
  archer: ["hat", "wolfmask", "bandit", "circlet", "elfcap", "goldvisor", "batmask"],
};
const armaduras = {
  warrior: ["spikeplate", "dragonmail", "paladin", "santaplate", "goldplate", "pumpkinplate"],
  cleric: ["wings", "starrobe", "battlerobe", "elfrobe", "goldrobe", "witchrobe"],
  archer: ["leafcloak", "ranger", "shadowsuit", "snowcloak", "goldvest", "vampcloak"],
};
const equipamentosDeEvento = {
  bomberhead: "helmet",
  zombievest: "armor",
};
const consumiveis = [
  { id: "luckscroll", nome: "Pergaminho de Sorte", kind: "luckscroll", look: 0, detalhe: "Aumenta a chance de sucesso de uma forja." },
  { id: "bigscroll", nome: "Grande Pergaminho de Sorte", kind: "luckscroll", look: 1, rarity: 6, detalhe: "Versão Imortal do Pergaminho de Sorte." },
  { id: "arcanescroll", nome: "Pergaminho Supremo de Sorte", kind: "luckscroll", look: 2, rarity: 7, detalhe: "Versão Arcana do Pergaminho de Sorte." },
  { id: "libraryscroll", nome: "Pergaminho da Biblioteca", kind: "luckscroll", look: 3, rarity: 7, detalhe: "Tira 5% de chance de sucesso da forja, mas, se ela falhar, os itens não se perdem (só o ouro e o pergaminho). Só vale na forja e não pode ser vendido.", obtencao: "Drop raríssimo dos chefes da Biblioteca Proibida." },
  { id: "raidcall", nome: "Casulo de Vexxaris", kind: "raidcall", imagem: "/exports/itens/casulo-de-vexxaris.png", detalhe: "Abre o lobby da Raid do Covil de Vexxaris. Negociável na aba Itens de raid do Mercado." },
  { id: "raidcall_tomb", nome: "Escaravelho de Ouro de Neferkhet", kind: "raidcall_tomb", detalhe: "Abre o lobby da Raid Tumba do Faraó Eterno. Entre com $raid CÓDIGO no chat da live. Negociável na aba Itens de raid do Mercado.", obtencao: "Drop raro de chefes de zona." },
];
const tiersGema = ["Lasca", "Comum", "Lapidada", "Perfeita", "Suprema", "Prismática"];

export function montarCatalogoWiki(kinds = {}) {
  const equipamentos = new Map();
  const adicionar = (kind, slot, nome, classe, rarity, conjunto, detalhe, obtencao) => {
    equipamentos.set(kind, { id: kind, kind, slot, nome, classe, rarity, conjunto, detalhe, obtencao });
  };

  for (const conjunto of Object.values(catalogoConjuntos)) {
    for (const [slot, chave] of [["weapon", "arma"], ["helmet", "elmo"], ["armor", "armadura"]]) {
      const kind = conjunto[chave + "Kind"];
      const arma = slot === "weapon" ? catalogoArmas[kind] : null;
      adicionar(kind, slot, kinds[kind]?.label || conjunto[chave + "Nome"], conjunto.compartilhado ? undefined : conjunto.classe, conjunto.raridadePadrao,
        conjunto.nome, arma?.efeito?.texto || arma?.notaSkill,
        conjunto.compartilhado
          ? obtencaoCanoneProibido
          : conjunto.raridadePadrao === 8
            ? [obtencaoEquipamentoCelestial, forjaArmaCelestial].join(" ")
            : undefined);
    }
  }
  for (const [kind, arma] of Object.entries(catalogoArmas)) {
    if (!equipamentos.has(kind)) {
      adicionar(kind, "weapon", kinds[kind]?.label || arma.nome, arma.classe, arma.raridade, null, arma.efeito?.texto || arma.notaSkill);
    }
  }
  for (const [kind, classe] of Object.entries(armasAvulsas)) {
    if (!equipamentos.has(kind) && kinds[kind]) adicionar(kind, "weapon", kinds[kind].label, classe);
  }
  for (const [slot, grupos] of [["helmet", elmos], ["armor", armaduras]]) {
    for (const [classe, lista] of Object.entries(grupos)) {
      for (const kind of lista) {
        const info = kinds[kind];
        if (info && !equipamentos.has(kind)) {
          const rarity = /^Item de Evento/i.test(info.effect ?? "") ? 5 : undefined;
          adicionar(kind, slot, info.label, classe, rarity);
        }
      }
    }
  }
  for (const [kind, slot] of Object.entries(equipamentosDeEvento)) {
    if (kinds[kind]) adicionar(kind, slot, kinds[kind].label, undefined, 5);
  }

  const aneis = Object.entries(catalogoAneis).map(([look, anel]) => ({
    id: "anel-" + look,
    slot: "ring",
    nome: anel.nome,
    look: Number(look),
    rarity: anel.raridadeMin,
    detalhe: anel.efeito,
    obtencao: anel.obtencao,
  }));
  const basicos = [
    ...[["warrior", "Espada"], ["cleric", "Cajado"], ["archer", "Arco"]].map(([classe, nome]) => ({
      id: "basico-" + classe, slot: "weapon", nome: nome + " básico", classe,
      buscaExtra: classe === "cleric" ? "Cajado Gasto" : undefined,
    })),
    { id: "basico-elmo", slot: "helmet", nome: "Elmo básico" },
    { id: "basico-armadura", slot: "armor", nome: "Armadura básica" },
    { id: "basico-anel", slot: "ring", nome: "Anel básico" },
  ];
  const sigilos = catalogoSigilos.map((sigilo) => ({
    id: `sigilo-${sigilo.id}`,
    slot: "sigil",
    kind: "sigil",
    look: sigilo.id,
    rarity: 8,
    classe: sigilo.classe || undefined,
    nome: `Sigilo: ${sigilo.nome}`,
    detalhe: `${sigilo.descricao} Encaixe no engaste de passiva de uma arma Celestial (não altera o FC exibido).`,
    obtencao: "Drop dos monstros do Dojo Sakura (chance bem maior nos chefes).",
    buscaExtra: "passiva sigilo celestial dojo",
  }));
  const gemas = Object.entries(catalogoGemas).flatMap(([tipo, gema]) => tiersGema.map((rotulo, indice) => ({
    id: tipo + "-" + (indice + 1),
    slot: "gem",
    tipo,
    gemTier: indice + 1,
    nome: gema.nome + " " + rotulo,
    detalhe: indice >= 4 ? "Concede dois atributos. Os bônus dependem do engaste e da rolagem." : "Concede um atributo. O bônus depende do engaste e da rolagem.",
  })));
  const fragmentos = RARIDADES_ALQUIMIA.map((raridade) => ({
    id: `fragmento-${raridade.id}`,
    slot: "fragment",
    rarity: raridade.id,
    nome: `Fragmento de ${raridade.metal}`,
    detalhe: "Material de Alquimia compartilhado entre os tipos de equipamento da mesma raridade.",
  }));
  const kindsConsumiveis = new Set([...consumiveis.map(({ kind }) => kind), "sigil"]);
  const cosmeticos = Object.entries(kinds)
    .filter(([kind]) => !equipamentos.has(kind) && !kindsConsumiveis.has(kind) && kind !== "sandaura")
    .map(([kind, info]) => {
      const nomeRaridade = info.effect?.split(",")[0]?.trim().toLowerCase();
      const rarity = nomesRaridade.findIndex((nome) =>
        nome.toLowerCase() === (nomeRaridade === "arcana" ? "arcano" : nomeRaridade)
      );
      return {
        id: kind, slot: "cosmetic", kind, nome: info.label,
        rarity: rarity >= 0 ? rarity : undefined,
        detalhe: "Altera a aparência do personagem.",
      };
    });

  return [
    ...equipamentos.values(), ...aneis, ...sigilos, ...basicos, ...cosmeticos,
    { id: "sandaura", slot: "cosmetic", kind: "sandaura", nome: "Aura Areias do Tempo", rarity: 7,
      imagem: "/exports/itens/aura-areias-do-tempo.png",
      detalhe: "Areia dourada gira em volta do herói.", obtencao: "Recompensa cosmética raríssima da Raid Tumba do Faraó Eterno." },
    ...gemas, ...fragmentos, ...consumiveis.map((item) => ({ ...item, slot: "consumable" })),
  ].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}
