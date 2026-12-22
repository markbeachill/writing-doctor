(() => {
  const ui = ProductLabels.select(window.PRODUCT_CATALOGUE,
    window.draftDeskDesktop?.isDesktop ? "writing-doctor-desktop" : "writing-doctor-web");
  ui.bind(document);
  document.title = ui.label("app-name")+" | "+ui.label("library-name");
  const pack = window.DRAFT_DESK_PROMPTS;
  if (pack) pack.tools = ui.choices(pack.tools);
})();
