let currentPage = 1
const totalPages = 7

// Função para mostrar uma página específica
function showPage(pageNumber) {
  // Esconder todas as páginas
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active")
  })

  // Mostrar a página selecionada
  document.getElementById(`page${pageNumber}`).classList.add("active")

  // Atualizar indicadores de página
  updatePageIndicators(pageNumber)

  // Atualizar botões de navegação
  updateNavigationButtons(pageNumber)

  // Atualizar página atual
  currentPage = pageNumber

  // Scroll para o topo
  window.scrollTo({ top: 0, behavior: "smooth" })
}

// Função para ir para a próxima página
function nextPage() {
  if (currentPage < totalPages) {
    showPage(currentPage + 1)
  }
}

// Função para voltar para a página anterior
function previousPage() {
  if (currentPage > 1) {
    showPage(currentPage - 1)
  }
}

// Função para ir diretamente para uma página
function goToPage(pageNumber) {
  if (pageNumber >= 1 && pageNumber <= totalPages && pageNumber !== currentPage) {
    showPage(pageNumber)
  }
}

// Função para atualizar os indicadores de página
function updatePageIndicators(currentPageNumber) {
  // Remove todas as classes especiais
  document.querySelectorAll(".page-btn").forEach((btn) => {
    btn.classList.remove("active", "current", "highlight-orange")
  })

  // Adiciona a classe current na página atual
  const currentBtn = document.getElementById(`pageBtn${currentPageNumber}`)
  if (currentBtn) {
    currentBtn.classList.add("current")
  }

  // Adiciona a classe active nas outras páginas
  document.querySelectorAll(".page-btn").forEach((btn, index) => {
    const pageNumber = index + 1
    if (pageNumber !== currentPageNumber) {
      btn.classList.add("active")
    }
  })

  // Adiciona destaque laranja no botão da página atual
  const pageBtn = document.getElementById(`pageBtn${currentPageNumber}`)
  if (pageBtn) {
    pageBtn.classList.add("highlight-orange")
  }

  // Mantém o botão 1 sempre na cor normal
  const btn1 = document.getElementById("pageBtn1")
  if (btn1 && currentPageNumber !== 1) {
    btn1.classList.remove("highlight-orange")
  }
}

// Função para atualizar os botões de navegação
function updateNavigationButtons(currentPageNumber) {
  const prevBtn = document.getElementById("prevButton")
  const nextBtn = document.getElementById("nextButton")
  const navigation = document.getElementById("mainNavigation")

  // Remove todas as classes de posicionamento
  navigation.classList.remove("extreme-buttons", "only-prev", "only-next")

  // Página 1: Apenas botão Próxima no extremo direito
  if (currentPageNumber === 1) {
    prevBtn.style.display = "none"
    nextBtn.style.display = "flex"
    navigation.classList.add("only-next")
  }
  // Página 7: Apenas botão Voltar no extremo esquerdo
  else if (currentPageNumber === 7) {
    prevBtn.style.display = "flex"
    nextBtn.style.display = "none"
    navigation.classList.add("only-prev")
  }
  // Páginas 2-6: Ambos os botões nos extremos
  else {
    prevBtn.style.display = "flex"
    nextBtn.style.display = "flex"
    navigation.classList.add("extreme-buttons")
  }
}

// Navegação por teclado
document.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "ArrowLeft":
      previousPage()
      break
    case "ArrowRight":
      nextPage()
      break
    case "Home":
      goToPage(1)
      break
    case "End":
      goToPage(totalPages)
      break
  }
})

// Inicializar a primeira página
document.addEventListener("DOMContentLoaded", () => {
  showPage(1)

  // Adicionar animações suaves aos elementos
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observar elementos para animação
  document
    .querySelectorAll(".content-section, .subsidiary-card, .assessor-card, .subsidiary-card-new")
    .forEach((el) => {
      el.style.opacity = "0"
      el.style.transform = "translateY(20px)"
      el.style.transition = "all 0.6s ease"
      observer.observe(el)
    })
})

// Função para melhorar a experiência em dispositivos touch
let touchStartX = 0
let touchEndX = 0

document.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX
})

document.addEventListener("touchend", (event) => {
  touchEndX = event.changedTouches[0].screenX
  handleSwipe()
})

function handleSwipe() {
  const swipeThreshold = 50
  const swipeDistance = touchEndX - touchStartX

  if (Math.abs(swipeDistance) > swipeThreshold) {
    if (swipeDistance > 0) {
      // Swipe para a direita - página anterior
      previousPage()
    } else {
      // Swipe para a esquerda - próxima página
      nextPage()
    }
  }
}
