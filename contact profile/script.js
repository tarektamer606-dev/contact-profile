(() => {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");
  const copyButtons = document.querySelectorAll(".copy-btn");
  const instapayBtn = document.getElementById("instapay-btn");
  const vodafoneBtn = document.getElementById("vodafone-btn");

  let toastTimer = null;

  function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);

    if (!copied) {
      throw new Error("Copy command failed");
    }
  }

  function setButtonCopiedState(button) {
    const labelSpan = button.querySelector("span");
    if (!labelSpan) return;

    if (!button.dataset.originalLabel) {
      button.dataset.originalLabel = labelSpan.textContent;
    }

    clearTimeout(Number(button.dataset.resetTimerId));
    button.classList.add("is-copied");
    labelSpan.textContent = "تم النسخ!";

    const timerId = setTimeout(() => {
      button.classList.remove("is-copied");
      labelSpan.textContent = button.dataset.originalLabel;
    }, 2000);

    button.dataset.resetTimerId = String(timerId);
  }

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.dataset.copy;
      const label = button.dataset.label || "الرقم";
      if (!value) return;

      try {
        await copyText(value);
        setButtonCopiedState(button);
        showToast(`تم نسخ ${label}: ${value}`);
      } catch {
        showToast(`تعذر النسخ تلقائياً. الرقم: ${value}`);
      }
    });
  });

  if (instapayBtn) {
    instapayBtn.addEventListener("click", async () => {
      const recipient = instapayBtn.dataset.recipient;
      if (!recipient) return;

      try {
        await copyText(recipient);
        showToast(`تم نسخ رقم إنستا باي ${recipient}. الصقه في تطبيق إنستا باي للمراجعة والتأكيد.`);
      } catch {
        showToast(`افتح تطبيق إنستا باي وأدخل الرقم ${recipient} للمراجعة والتأكيد.`);
      }
    });
  }

  if (vodafoneBtn) {
    vodafoneBtn.addEventListener("click", async () => {
      const recipient = vodafoneBtn.dataset.recipient;
      if (!recipient) return;

      try {
        await copyText(recipient);
      } catch {
        // Ignore clipboard errors when tel: handler triggers
      }
      showToast(`اطلب *9*7*${recipient}# أو الصق ${recipient} في تطبيق أنا فودافون للتأكيد.`);
    });
  }
})();
