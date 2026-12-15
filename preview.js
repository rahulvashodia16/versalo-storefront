(() => {
  const translations = {
    en: ["Sunset runners", "Tangerine", "Add to cart", "Added to cart ✓"],
    fr: ["Baskets Sunset", "Mandarine", "Ajouter au panier", "Ajouté au panier ✓"],
    es: ["Zapatillas Sunset", "Mandarina", "Añadir al carrito", "En el carrito ✓"],
    ja: ["サンセットランナー", "タンジェリン", "カートに追加", "カートに追加済み ✓"],
  };

  const product = document.querySelector("#product");
  const buttons = document.querySelectorAll("button[data-lang]");
  const cartButton = document.querySelector("#cart-label");
  let inCart = false;

  function render(language) {
    if (!Object.hasOwn(translations, language)) return;
    const [name, color, add, added] = translations[language];
    product.lang = language;
    product.querySelector("#product-name").textContent = name;
    product.querySelector("#color").textContent = color;
    cartButton.textContent = inCart ? added : add;
    cartButton.setAttribute("aria-pressed", String(inCart));
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.dataset.lang !== product.lang) render(button.dataset.lang);
    });
  }
  cartButton.addEventListener("click", () => {
    inCart = !inCart;
    render(product.lang);
  });
  render("en");
})();
