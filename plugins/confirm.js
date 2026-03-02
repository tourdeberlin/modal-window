$.confirm = function (options) {
  return new Promise((resolve, reject) => {
    const modal = $.modal({
      title: "Вы уверены?",
      closable: false,
      content: options.content,
      onClose() {
        modal.destroy();
      },
      width: "600px",
      footerButtons: [
        {
          text: "Отменить",
          type: "secondary",
          handler() {
            modal.close();
            reject();
          },
        },
        {
          text: "Да, удалить",
          type: "primary",
          handler() {
            modal.close();
            resolve();
          },
        },
      ],
    });
    setTimeout(() => modal.open(), 100)
  });
};
