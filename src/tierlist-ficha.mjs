import { catalogoArmas, catalogoEscalasPecas, catalogoSigilos, curvasReferenciaPecas, dadosClasses, nomesClasses, nomesPecasConjunto, nomesSlots } from "./dados.mjs";
import { escaparHtml, formatadorDecimal1, formatadorDecimal2, formatadorInteiro } from "./formato.mjs";
import { construirEditorEngastes } from "./simulador/engastes.mjs";

const retratosExportados = {
  set_berserker: "warrior/berserker_furia_do_berserker.png",
  set_lunar: "cleric/lunar_ordem_lunar.png",
  set_wind: "archer/wind_arqueiro_do_vento.png",
};

function listaAtributos(atributos) {
  return `<dl class="tl-ficha-atributos">${atributos.map(([rotulo, valor]) => `
    <div><dt>${rotulo}</dt><dd>${valor}</dd></div>
  `).join("")}</dl>`;
}

function resumirGemas(gemas) {
  const quantidades = new Map();
  for (const { name } of gemas) quantidades.set(name, (quantidades.get(name) ?? 0) + 1);
  return Array.from(quantidades, ([nome, total]) => `${total}× ${nome}`).join(" · ");
}

function descricaoArma({ slot, kind }) {
  if (slot !== "weapon") return "";
  const original = window.RiftSprites?.catalogoKindsOficial?.[kind]?.effect
    ?.replace(/^(?:Celestial \([^)]*\)\.\s*)?(?:Conjunto [^.]+\.\s*)?/u, "").trim();
  const arma = catalogoArmas[kind];
  const descricao = original || arma?.efeito?.texto || arma?.notaSkill;
  if (!descricao) return "";
  return `<p class="small tl-peca-habilidade"><strong>${original ? "Descrição original da arma." : "Habilidade."}</strong> ${escaparHtml(descricao)}</p>`;
}

function notaCurvaPeca(kind) {
  const escala = catalogoEscalasPecas[kind];
  const referencia = nomesPecasConjunto.get(curvasReferenciaPecas.get(kind));
  if (!escala && referencia) {
    return `<p class="note small tl-peca-curva-provisoria"><strong>Faltam dados desta peça.</strong> Estimativa pela curva de ${escaparHtml(referencia)}.</p>`;
  }
  if (escala?.nivelAmostra) {
    return `<p class="note small tl-peca-curva-provisoria">Curva provisória baseada em 1 peça observada no Nv. ${escala.nivelAmostra}.</p>`;
  }
  if (escala?.amostrasCurva) {
    const provisoria = escala.amostrasCurva < 3;
    const fonte = provisoria ? "Curva provisória" : "Curva";
    return `<p class="note small${provisoria ? " tl-peca-curva-provisoria" : ""}">${fonte} baseada em ${escala.amostrasCurva} peças observadas.</p>`;
  }
  return "";
}

function construirBlocoSigilo(pecaAtiva, classe, sigiloId) {
  if (pecaAtiva.slot !== "weapon" || pecaAtiva.rarity !== 8) return "";
  const compativeis = catalogoSigilos.filter((sigilo) => !sigilo.classe || sigilo.classe === classe);
  const escolhido = compativeis.find((sigilo) => sigilo.id === sigiloId);
  return `
    <h3 class="tl-ficha-atributos-titulo">Engaste de passiva (Sigilo Celestial)</h3>
    <label class="tl-sigilo-campo">
      <span class="note small">Só armas Celestiais têm esse engaste. O sigilo não altera o FC exibido.</span>
      <select data-tl-sigilo>
        <option value="0">— Sem sigilo engastado —</option>
        ${compativeis.map((sigilo) => `<option value="${sigilo.id}" ${escolhido?.id === sigilo.id ? "selected" : ""}>${escaparHtml(sigilo.nome)}${sigilo.classe ? ` (${nomesClasses[sigilo.classe]})` : ""}</option>`).join("")}
      </select>
    </label>
    ${escolhido
      ? `<p class="note small tl-sigilo-ativo"><strong>Sigilo: ${escaparHtml(escolhido.nome)}</strong> — ${escaparHtml(escolhido.descricao)}</p>`
      : `<p class="note small">${compativeis.length} sigilos compatíveis com ${nomesClasses[classe]}.</p>`}
  `;
}

export function renderizarFichaFc(item, nivel, atributos, slotAtivo, engasteAtivo, sigiloId = 0, modo = "fc") {
  const { classe, itens, status, fc, fcBase, dps } = item.referenciaFc;
  const inteiro = (n) => formatadorInteiro.format(n);
  const decimal = (n) => formatadorDecimal1.format(n);
  const anelEquipado = itens.find((peca) => peca.slot === "ring");
  const rotuloEquipamento = item.categoria === "ring" ? "Apenas o anel equipado"
    : anelEquipado ? "Conjunto 3/3 equipado · Com anel" : "Conjunto 3/3 equipado · Sem anel";
  const slots = ["weapon", "helmet", "armor", "ring"];
  const pecaAtiva = itens.find((peca) => peca.slot === slotAtivo);
  const retrato = retratosExportados[item.id];
  const otimizado = modo === "fc-otimizado";
  return `
    <div class="tl-ficha-fc">
      <h3 class="tl-detalhe-titulo">${escaparHtml(item.nome)}</h3>
      <div class="rs-sheet tl-ficha-visual">
        <section class="rs-panel rs-hero" aria-label="Personagem e equipamento">
          <div class="rs-stage-box big">
            ${retrato
              ? `<img class="tl-retrato-exportado" data-tl-heroi src="exports/herois/${retrato}" alt="Visual do conjunto ${escaparHtml(item.nome)}" width="192" height="192">`
              : `<canvas data-tl-sprite="${item.id}" data-tl-heroi width="192" height="192" aria-hidden="true"></canvas>`}
          </div>
          ${item.visualGenerico ? '<p class="note small">Prévia genérica. O visual deste conjunto ainda não está disponível no RiftInfos.</p>' : ""}
          <div class="rs-hero-head">
            <h2 style="color:${dadosClasses[classe].cor}">${nomesClasses[classe]}</h2>
            <span class="rs-lvl">NÍVEL <strong>${nivel}</strong></span>
          </div>
          <p class="note small">${rotuloEquipamento}</p>
          <div class="rs-htile fc tl-ficha-total">
            <span>${modo === "dps" ? "DPS ESTIMADO" : otimizado ? 'FC COM "MELHORES" GEMAS' : "FC SIMULADO"}</span>
            <strong>${modo === "dps" ? `${inteiro(dps)} /s` : `${inteiro(fc)} FC`}</strong>
            ${modo === "dps" ? '<small>Alvo único sem defesa</small>' : `<small class="rs-fc-delta pos">+${inteiro(fc - fcBase)} sobre o personagem sem equipamento (${inteiro(fcBase)} FC)</small>`}
          </div>
          ${item.bonusConjunto ? `<div class="rs-set-box">${item.bonusConjunto.map(bonus => `<div class="small on">${escaparHtml(bonus)}</div>`).join("")}</div>` : ""}
          <h3 class="rs-equipado-title">Equipado</h3>
          <div class="rs-slots4">
            ${slots.map((slot) => {
              const index = itens.findIndex((peca) => peca.slot === slot);
              const peca = itens[index];
              if (!peca) return `<span class="rs-ibox tl-slot-vazio" title="${nomesSlots[slot]} vazio">—</span>`;
              return `<button type="button" class="rs-ibox rs-rbg-${peca.rarity} ${slot === slotAtivo ? "sel" : ""}" data-tl-selecionar-peca="${slot}" aria-pressed="${slot === slotAtivo}" aria-label="${escaparHtml(peca.name)}">
                <canvas data-tl-sprite="${item.id}" data-tl-peca="${index}" aria-hidden="true"></canvas>
                <span class="rs-gem-mark">${peca.gems.filter(Boolean).length}</span>
                <span class="rs-lv">${peca.itemLevel}</span>
              </button>`;
            }).join("")}
          </div>
        </section>
        <section class="rs-panel rs-attrs" aria-label="Atributos do personagem">
          <h2>Atributos</h2>
          <div class="rs-tiles">
            ${[
              ["Vida", inteiro(status.maxHp)], ["Ataque", decimal(status.atk)], ["Defesa", decimal(status.def)],
              ["ASPD bruta", formatadorDecimal2.format(status.aspd)], ["Crítico", `${decimal(status.crit)}%`],
              ["Dano crítico extra", `+${decimal(status.critDmg * 100)}%`],
            ].map(([rotulo, valor]) => `<div class="rs-tile"><span>${rotulo}</span><b>${valor}</b></div>`).join("")}
          </div>
          <h3 class="tl-ficha-atributos-titulo">Investidos</h3>
          ${listaAtributos([
            ["Força", atributos.str], ["Agilidade", atributos.agi], ["Vitalidade", atributos.vit],
            ["Defesa", atributos.def], ["Sorte", atributos.luk],
          ])}
          <h3 class="tl-ficha-atributos-titulo">Equipamento</h3>
          <div class="tl-ficha-equipamentos">
            ${itens.map((peca, index) => `
              <article class="tl-ficha-peca" data-tl-slot="${peca.slot}">
                <div class="tl-ficha-peca-topo">
                  <canvas data-tl-sprite="${item.id}" data-tl-peca="${index}" data-tl-escala="2" aria-hidden="true"></canvas>
                  <div>
                    <p class="note small">${nomesSlots[peca.slot]} · Nv. ${peca.itemLevel}</p>
                    <strong>${escaparHtml(peca.name)}</strong>
                  </div>
                </div>
                ${descricaoArma(peca)}
                ${notaCurvaPeca(peca.kind)}
                ${otimizado ? `<p class="small"><strong>Gemas.</strong> ${escaparHtml(resumirGemas(peca.gems))}</p>` : ""}
                ${listaAtributos([
                  ["ATK", peca.atk], ["HP", peca.hp], ["DEF", peca.def], ["Crítico", `+${peca.crit} p.p.`], ["VEL", `+${peca.spd}%`],
                ])}
              </article>
            `).join("")}
          </div>
          ${construirBlocoSigilo(pecaAtiva, classe, sigiloId)}
          ${otimizado ? "" : `<h3 class="tl-ficha-atributos-titulo">Gemas de ${escaparHtml(pecaAtiva.name)}</h3>
          <p class="note small">Alterar a gema ou o tier atualiza esse mesmo engaste em todos os itens do ranking.</p>
          ${construirEditorEngastes({
            item: pecaAtiva, chavePeca: slotAtivo, engaste: engasteAtivo, prefixo: "tl", rolagem: 1,
          })}`}
          ${item.curvaEstimada && item.categoria === "ring" ? '<p class="note small tl-peca-curva-provisoria">Atributos do anel estimados para o nível de referência.</p>' : ""}
        </section>
      </div>
    </div>
  `;
}
