const grid = document.querySelector('.grid')
const modal = document.getElementById('modal')
const imagens = [
  '🎃','👻','🕷️','🕸️','😈','💀',
  '🍬','🍭','🧛','🧟','🧙','🦇'
]
let cartas = []
let escolhidas = []
let travado = false

function criarCartas() {
  cartas = [...imagens, ...imagens].sort(() => 0.5 - Math.random())
  grid.innerHTML = ''
  cartas.forEach(emoji => {
    const card = document.createElement('div')
    card.classList.add('card')
    card.dataset.emoji = emoji
    card.innerHTML = `<span>${emoji}</span>`
    card.addEventListener('click', () => virarCarta(card))
    grid.appendChild(card)
  })
}

function virarCarta(card) {
  if (travado || card.classList.contains('flipped') || card.classList.contains('matched')) return
  card.classList.add('flipped')
  escolhidas.push(card)
  if (escolhidas.length === 2) {
    travado = true
    setTimeout(() => verificar(), 800)
  }
}

function verificar() {
  const [c1, c2] = escolhidas
  if (c1.dataset.emoji === c2.dataset.emoji) {
    c1.classList.add('matched')
    c2.classList.add('matched')
  } else {
    c1.classList.remove('flipped')
    c2.classList.remove('flipped')
  }
  escolhidas = []
  travado = false
  if (document.querySelectorAll('.matched').length === cartas.length) {
    modal.style.display = 'flex'
  }
}

function startGame() {
  modal.style.display = 'none'
  criarCartas()
}

startGame()
