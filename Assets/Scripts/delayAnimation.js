document.addEventListener("DOMContentLoaded", function() {
  const itensAnimados = document.querySelectorAll("main .galeria .wrapper_galeria")

  const delayIncrement = 0.1

  itensAnimados.forEach((item, index) => {
    const delay = index * delayIncrement

    item.style.animationDelay = delay + 's'
  })
})