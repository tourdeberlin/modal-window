function noop() {}

function _createModalFooter(buttons = []) {
  if (buttons.length === 0) {
    return document.createElement("div");
  }

  const footer = document.createElement("div");
  footer.classList.add("modal-footer");

  buttons.forEach((btn) => {
    const $btn = document.createElement("button");
    $btn.textContent = btn.text;
    $btn.classList.add("btn");
    $btn.classList.add(`btn-${btn.type || "secondary"}`);
    $btn.onclick = btn.handler || noop;

    footer.append($btn);
  });

  return footer;
}

function _createModal(options) {
  const modal = document.createElement("div");
  modal.classList.add("my-modal");
  modal.insertAdjacentHTML(
    "afterbegin",
    `
      <div class="modal-overlay" data-close='true'>
        <div class="modal-window" style="width: ${options.width}">
          <div class="modal-header">
            <h2 class="modal-title">${options.title || "Modal"}</h2>
            ${options.closable ? `<span class="modal-close" data-close="true">&times;</span>` : ""}

          </div>
          <div class="modal-body">${options.content || ""}
          </div>

        </div>
      </div>
    `,
  );

  const footer = _createModalFooter(options.footerButtons);

  modal.querySelector(".modal-body").after(footer);

  document.body.append(modal);

  return modal;
}

$.modal = function (options) {
  const animation_speed = 200;
  let closing = false;
  let destroyed = false;

  const $modal = _createModal(options);

  const modal = {
    open() {
      if (destroyed) {
        return;
      }
      !closing && $modal.classList.add("open");
      if (typeof options.onOpen === "function") {
        options.onOpen();
      }
    },
    close() {
      if (typeof options.beforeClose === 'function') {
        options.beforeClose();
      }
      closing = true;
      $modal.classList.remove("open");
      $modal.classList.add("hide");
      setTimeout(() => {
        $modal.classList.remove("hide");
        closing = false;
        if (typeof options.onClose === "function") {
          options.onClose();
        }
      }, animation_speed);
    },
    destroy() {
      $modal.remove();
      $modal.removeEventListener("click", clickHandler);
      destroyed = true;
    },
    setContent(html) {
      $modal.querySelector(".modal-body").innerHTML = html;
    },
  };

  function clickHandler(event) {
    if (event.target.dataset.close) {
      modal.close();
    }
  }

  $modal.addEventListener("click", clickHandler);

  return modal;
};
