let fruits = [
  {
    id: 1,
    title: "Яблоки",
    price: 20,
    img: "https://e1.edimdoma.ru/data/ingredients/0000/2374/2374-ed4_wide.jpg?1487746348",
  },
  {
    id: 2,
    title: "Апельсины",
    price: 30,
    img: "https://fashion-stil.ru/wp-content/uploads/2019/04/apelsin-ispaniya-kg-92383155888981_small6.jpg",
  },
  {
    id: 3,
    title: "Манго",
    price: 40,
    img: "https://funburg.ru/upload/iblock/a7c/mango_1_sht.webp",
  },
];

const priceModal = $.modal({
  title: "Цена на товар",
  closable: true,
  width: "600px",
  footerButtons: [
    {
      text: "Закрыть",
      type: "primary",
      handler() {
        priceModal.close();
      },
    },
  ],
});

function renderCards() {
  const $row = document.querySelector(".row");
  $row.innerHTML = '';

  fruits.forEach((fruit) => {
    const $col = document.createElement("div");
    $col.classList.add("col");
    $row.append($col);

    const $card = document.createElement("div");
    $card.id = `fruit-${fruit.id}`;
    $card.classList.add("card");
    $col.append($card);

    const $img = document.createElement("img");
    $img.classList.add("card-img-top");
    $img.src = fruit.img;
    $card.append($img);

    const $cardBody = document.createElement("div");
    $cardBody.classList.add("card-body");
    $card.append($cardBody);

    const $cardTitle = document.createElement("h5");
    $cardTitle.classList.add("card-title");
    $cardTitle.textContent = fruit.title;
    $cardBody.append($cardTitle);

    const $priceBtn = document.createElement("a");
    $priceBtn.classList.add("btn", "btn-primary");
    $priceBtn.textContent = "Посмотреть цену";
    $priceBtn.dataset.id = fruit.id;
    $priceBtn.href = "#";
    $priceBtn.dataset.btn = "price";
    $cardBody.append($priceBtn);

    const $deleteBtn = document.createElement("a");
    $deleteBtn.classList.add("btn", "btn-danger");
    $deleteBtn.textContent = "Удалить";
    $deleteBtn.dataset.id = fruit.id;

    $deleteBtn.href = "#";
    $deleteBtn.dataset.btn = "delete";
    $cardBody.append($deleteBtn);
  });
}

renderCards();

document.addEventListener("click", (event) => {
  event.preventDefault();
  const btnType = event.target.dataset.btn;
  const id = +event.target.dataset.id;
  const fruit = fruits.find((fruit) => fruit.id === id);

  if (btnType === "price") {
    priceModal.setContent(
      `<p>Цена на ${fruit.title}: <strong>${fruit.price}$</strong></p>`,
    );
    priceModal.open();
  } else if (btnType === "delete") {
    $.confirm({
      content: `<p>Вы удаляете: <strong>${fruit.title}</strong></p>`,
    })
      .then(() => {
        fruits = fruits.filter((fruit) => fruit.id !== id);
        renderCards();
      })
      .catch(() => console.log("cancel"));
  }
});
