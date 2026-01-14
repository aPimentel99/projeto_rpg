// ===============================
// CARREGAR PERSONAGEM
// ===============================
const personagem = JSON.parse(localStorage.getItem('personagem'))

if (!personagem) {
  alert('Nenhum personagem encontrado.')
  window.location.href = 'criacao.html'
}

// segurança
const atributos = personagem.atributos || {}
const pericias = personagem.pericias || {}
const extras = personagem.extras || {}

// ===============================
// ATRIBUTOS
// ===============================
Object.entries(atributos).forEach(([key, value]) => {
  const el = document.getElementById(key)
  if (el) el.textContent = value
})

// ===============================
// CARACTERÍSTICAS (IDEIA / SORTE / SABER)
// ===============================
const ideiaCalc = (atributos.int || 0) * 5
const saberCalc = (atributos.edu || 0) * 5
const sorteCalc = (atributos.pod || 0) * 5

document.getElementById('ideia').textContent =
  extras.ideia !== undefined && extras.ideia !== ''
    ? extras.ideia
    : ideiaCalc

document.getElementById('saber').textContent =
  extras.saber !== undefined && extras.saber !== ''
    ? extras.saber
    : saberCalc

document.getElementById('sorte').textContent =
  extras.sorte !== undefined && extras.sorte !== ''
    ? extras.sorte
    : sorteCalc

// ===============================
// VIDA
// ===============================
const vidaCalc = Math.floor(((atributos.con || 0) + (atributos.tam || 0)) / 2)

document.getElementById('vida').textContent =
  extras.vida !== undefined && extras.vida !== ''
    ? extras.vida
    : vidaCalc

// ===============================
// SANIDADE
// ===============================
const sanidadeCalc = (atributos.pod || 0) * 5

document.getElementById('sanidade').textContent =
  extras.sanidade !== undefined && extras.sanidade !== ''
    ? extras.sanidade
    : sanidadeCalc

// ===============================
// PONTOS DE MAGIA
// ===============================
const magiaCalc = atributos.pod || 0

document.getElementById('magia').textContent =
  extras.magia !== undefined && extras.magia !== ''
    ? extras.magia
    : magiaCalc

// ===============================
// MOVIMENTO (CoC simplificado)
// ===============================
let movimentoCalc = 7
if ((atributos.des || 0) >= (atributos.tam || 0) &&
    (atributos.for || 0) >= (atributos.tam || 0)) {
  movimentoCalc = 9
} else if ((atributos.des || 0) > (atributos.tam || 0) ||
           (atributos.for || 0) > (atributos.tam || 0)) {
  movimentoCalc = 8
}

document.getElementById('movimento').textContent =
  extras.movimento !== undefined && extras.movimento !== ''
    ? extras.movimento
    : movimentoCalc

// ===============================
// BÔNUS DE DANO (BD)
// ===============================
const somaForTam = (atributos.for || 0) + (atributos.tam || 0)
let bdCalc = '0'

if (somaForTam >= 2 && somaForTam <= 12) bdCalc = '-1d6'
else if (somaForTam >= 13 && somaForTam <= 16) bdCalc = '-1d4'
else if (somaForTam >= 17 && somaForTam <= 24) bdCalc = '0'
else if (somaForTam >= 25 && somaForTam <= 32) bdCalc = '+1d4'
else bdCalc = '+1d6'

document.getElementById('bd').textContent =
  extras.bd !== undefined && extras.bd !== ''
    ? extras.bd
    : bdCalc

// ===============================
// PERÍCIAS
// ===============================
Object.entries(pericias).forEach(([key, value]) => {
  const el = document.getElementById(key)
  if (el) el.textContent = value
})

// ===============================
// DEBUG
// ===============================
console.log('Ficha carregada:', {
  atributos,
  pericias,
  extras
})
