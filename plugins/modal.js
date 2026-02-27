function _createModal(options) {
  const modal = document.createElement("div");
  modal.classList.add("modal");
  modal.insertAdjacentHTML(
    "afterbegin",
    `
      <div class="modal-overlay">
        <div class="modal-window" style="width: ${options.width}">
          <div class="modal-header">
            <h2 class="modal-title">${options.title}</h2>
            ${options.closable ? `<span class="modal-close" data-close='true'>&times;</span>` : ""}
          </div>
          <div class="modal-body">${options.content || ""}
          </div>
          <div class="modal-footer">
            <button>Ok</button>
            <button data-close='true'>Cancel</button>
          </div>
        </div>
      </div>
    `,
  );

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
    },
    close() {
      closing = true;
      $modal.classList.remove("open");
      $modal.classList.add("hidden");
      setTimeout(() => {
        $modal.classList.remove("hidden");
        closing = false;
      }, animation_speed);
    },
    destroy() {
      $modal.remove();
      $modal.removeEventListener("click", clickHandler);
      destroyed = true;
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
