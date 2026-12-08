import { test, expect } from "@playwright/test";
import { prepararPagina, verificarSemOverflowHorizontal } from "./helpers/ambiente.mjs";

test.describe("Página de Alquimia (alquimia.html)", () => {
  test("abre na calculadora e mantém regras e faixas até o nível 7 sob demanda", async ({ page }) => {
    const { erros, controleApi } = await prepararPagina(page, "/alquimia.html");

    await expect(page.locator("h1")).toHaveText("Alquimia");
    await expect(page.locator("#form-calculadora-alquimia")).toBeVisible();
    const guia = page.locator("#secao-guia-alquimia");
    const comparacao = page.locator("#secao-comparacao-destinos");
    await expect(guia).not.toHaveAttribute("open", "");
    await expect(comparacao).not.toHaveAttribute("open", "");
    await guia.locator("summary").click();

    // Seis raridades de fragmentos.
    const cardsFragmentos = page.locator("#galeria-fragmentos .card-fragmento");
    await expect(cardsFragmentos).toHaveCount(6);
    await expect(page.locator("#galeria-fragmentos svg.svg-fragmento")).toHaveCount(6);
    await expect(page.locator("#galeria-fragmentos")).toContainText("Ferro");
    await expect(page.locator("#galeria-fragmentos")).toContainText("Mithril");
    await expect(page.locator("#galeria-fragmentos")).toContainText("Ouro Rúnico");

    // Alternar o emblema de peça na galeria
    await page.click('[data-galeria-peca="ring"]');
    await expect(page.locator('[data-galeria-peca="ring"]')).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#galeria-fragmentos")).toContainText("Anel");

    // Proteções e itens fora da Alquimia
    await expect(page.locator(".bloco-regra-protecao")).toContainText("equipados");
    await expect(page.locator(".bloco-regra-protecao")).toContainText("favoritos");
    await expect(page.locator(".bloco-regra-protecao")).toContainText("gemas engastadas");
    await expect(page.locator(".bloco-regra-protecao")).toContainText("Evento");

    const linhasFaixas = page.locator("#corpo-tabela-faixas tr");
    await expect(linhasFaixas).toHaveCount(7);
    await expect(linhasFaixas.nth(0)).toContainText("Nv. 25–49");
    await expect(linhasFaixas.nth(6)).toContainText("Nv. 250–330");
    await expect(page.locator("#galeria-fragmentos")).toContainText("Rubi Infernal");
    await page.click('label[for="radio-raridade-6"]');
    await page.click('label[for="radio-nivel-1"]');
    await expect(page.locator('[data-valor="faixa-gerada"]')).toHaveText("Nv. 100");
    await page.click('label[for="radio-nivel-7"]');
    await expect(page.locator('[data-valor="faixa-gerada"]')).toHaveText("Nv. 250–330");

    expect(controleApi.rotasInesperadas).toEqual([]);
    expect(erros).toEqual([]);
  });

  test("mostra o resultado direto e valida a média na comparação", async ({ page }) => {
    const { erros, controleApi } = await prepararPagina(page, "/alquimia.html");
    const forja = page.locator('[data-caminho="forja"]');

    await expect(page.locator('[data-valor="criacoes-guardando"]')).toHaveText("1 criação");
    await expect(page.locator('[data-valor="sobra-guardando"]')).toHaveText("4");
    await expect(page.locator('[data-valor="criacoes-reciclando"]')).toHaveText("2 criações");
    await expect(page.locator('[data-valor="faixa-gerada"]')).toHaveText("Nv. 111–150");

    await page.locator("#secao-comparacao-destinos > summary").click();
    const media = page.locator("#input-alquimia-nivel-medio");
    await expect(media).toHaveValue("");
    await page.click('label[for="radio-nivel-3"]');
    await media.fill("150");
    await expect(page.locator("#resultado-calculadora-alquimia")).toContainText("abaixo da média informada");
    await expect(forja).toContainText("Nv. 172–195");

    await media.fill("1500");
    await expect(media).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#erro-alquimia-nivel-medio")).toContainText("1 e 999");
    await expect(forja).toContainText("Corrija o nível médio");

    await media.fill("150");
    await expect(media).not.toHaveAttribute("aria-invalid");
    await expect(forja).toContainText("Nv. 172–195");
    expect(controleApi.rotasInesperadas).toEqual([]);
    expect(erros).toEqual([]);
  });

  test("comparação aceita média decimal (81,75 -> teto 106), explica saldo guardado vs equipamentos e não recomenda automaticamente", async ({ page }) => {
    const { erros, controleApi } = await prepararPagina(page, "/alquimia.html");

    await page.locator("#secao-comparacao-destinos > summary").click();

    // 1. Teste de 0 equipamentos + 10 fragmentos guardados: explica saldo guardado na Alquimia vs só equipamentos em Forja/Aprimorar
    await page.fill("#input-alquimia-quantidade", "0");
    await page.fill("#input-alquimia-guardados", "10");

    const cardAlquimia = page.locator('[data-caminho="alquimia"]');
    const cardForja = page.locator('[data-caminho="forja"]');
    const cardAprimorar = page.locator('[data-caminho="aprimorar"]');

    await expect(cardAlquimia).toContainText("10 frag.");
    await expect(cardAlquimia).toContainText("Guardando: 2");
    await expect(cardForja).toContainText("só equipamentos");
    await expect(cardForja).toContainText("não entram na Forja");
    await expect(cardAprimorar).toContainText("só equipamentos");
    await expect(cardAprimorar).toContainText("não entram no Aprimorar");

    // 2. Média decimal 81,75 em Épico (Forja -> Lendário): floor(81.75*1.15)=94, floor(81.75*1.3)=106
    await page.click('label[for="radio-raridade-3"]');
    await page.fill("#input-alquimia-quantidade", "20");
    await page.fill("#input-alquimia-guardados", "0");
    await page.fill("#input-alquimia-nivel-medio", "81,75");

    await expect(cardForja).toContainText("5 tentativa(s) de 4 itens");
    await expect(cardForja).toContainText("Nv. 94–106");
    await expect(cardForja).toContainText("50%");
    await expect(cardAprimorar).toContainText("20 doador(es) em 1 lote(s) de até 30 peças");

    // Sem recomendação automática de "melhor opção"
    const textoComp = await page.locator("#conteudo-comparacao-destinos").innerText();
    expect(textoComp.toLowerCase()).not.toContain("melhor opção");
    expect(textoComp.toLowerCase()).not.toContain("recomendado");

    expect(controleApi.rotasInesperadas).toEqual([]);
    expect(erros).toEqual([]);
  });

  test("celular exibe resumo por caminho com tabela completa expansível abaixo e zero overflow em 320px", async ({ page }, testInfo) => {
    const { erros, controleApi } = await prepararPagina(page, "/alquimia.html");

    if (testInfo.project.name === "chromium-mobile") {
      await page.locator("#secao-comparacao-destinos > summary").click();
      await expect(page.locator(".grade-resumo-caminhos .card-caminho")).toHaveCount(3);
      const detalhes = page.locator("#detalhes-tabela-comparacao");
      await expect(detalhes).not.toHaveAttribute("open", "");
      await detalhes.locator("summary").click();
      await expect(detalhes).toHaveAttribute("open", "");
      await expect(detalhes.locator(".tabela-comparacao-destinos")).toBeVisible();
      await verificarSemOverflowHorizontal(page, "alquimia-mobile-390px");
    } else {
      for (const largura of [320, 420, 640, 1280]) {
        await page.setViewportSize({ width: largura, height: 800 });
        await verificarSemOverflowHorizontal(page, `alquimia-${largura}px`);
      }
    }

    expect(controleApi.rotasInesperadas).toEqual([]);
    expect(erros).toEqual([]);
  });

  test("atalho na aba Forjas de index.html abre alquimia.html corretamente", async ({ page }) => {
    const { erros } = await prepararPagina(page, "/index.html?aba=forjas");

    const atalho = page.locator("#btn-atalho-alquimia");
    await expect(atalho).toBeVisible();
    await atalho.click();
    await page.waitForLoadState("networkidle");

    await expect(page).toHaveURL(/alquimia\.html/);
    await expect(page.locator("h1")).toContainText("Alquimia");
    expect(erros).toEqual([]);
  });
});
