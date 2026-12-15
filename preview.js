(() => {
  const translations = {
    en: ["Sunset runners", "Tangerine", "Add to cart"],
    fr: ["Baskets Sunset", "Mandarine", "Ajouter au panier"],
    es: ["Zapatillas Sunset", "Mandarina", "Añadir al carrito"],
    ja: ["サンセットランナー", "タンジェリン", "カートに追加"],
  };

  const product = document.querySelector("#product");
  const buttons = document.querySelectorAll("button[data-lang]");
  let activeLanguage;

  function translate(language) {
    if (language === activeLanguage || !Object.hasOwn(translations, language)) return;
    activeLanguage = language;
    const [name, color, cart] = translations[language];
    product.lang = language;
    product.querySelector("#product-name").textContent = name;
    product.querySelector("#color").textContent = color;
    product.querySelector("#cart-label").textContent = cart;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => translate(button.dataset.lang));
  }
  translate("en");
})();
