const buttons = document.querySelectorAll(".btn"),
toasts = document.querySelector(".toasts")

const removeToast = (toast) => {
    toast.classList.add("hide")
    if(toast.timeoutId) clearTimeout(toast.timeoutId)
    setTimeout(() => toast.remove(), 500)
}

const toastInfo = {
    success : {
        icon: "fa-circle-check",
        text: "Process successful"
    },
    warning: {
        icon: "fa-triangle-exclamation",
        text: "Cannot be undone",
    },
    error: {
        icon: "fa-circle-exclamation",
        text: "There was an error"
    },
    info: {
        icon: "fa-circle-info",
        text: "See more info"
    }
}

const createToast = (id) => {
    const { icon, text } = toastInfo[id]
    const toast = document.createElement("li")
    toast.classList = `toast ${id}`
    toast.innerHTML = `<div>
                        <i class="fa-solid ${icon}"></i>
                        <span>${text}</span>
                      </div>
                    <i class="fa-solid fa-xmark" onclick="removeToast(this.parentElement)"></i>`
    toasts.appendChild(toast)
    toast.timeoutId  = setTimeout(() => removeToast(toast), 5000)
}

buttons.forEach(btn => {
    btn.addEventListener("click", (e) => createToast(btn.id))
})