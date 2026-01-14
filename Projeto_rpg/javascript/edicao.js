const personagem = JSON.parse(localStorage.getItem('personagem'))

if (!personagem) {
  alert('Nenhum personagem encontrado.')
  window.location.href = 'criacao.html'
}

// ===============================
// PREENCHER ATRIBUTOS
// ===============================
for (const key in personagem.atributos) {
  const el = document.getElementById(key)
  if (el) el.value = personagem.atributos[key]
}

// ===============================
// PREENCHER PERÍCIAS
// ===============================
for (const key in personagem.pericias) {
  const el = document.getElementById(key)
  if (el) el.value = personagem.pericias[key]
}

// ===============================
// PREENCHER CAMPOS LIVRES
// ===============================
const extras = personagem.extras || {}

const camposExtras = [
  'vida', 'sanidade', 'magia',
  'movimento', 'bd',
  'ideia', 'sorte', 'saber'
]

camposExtras.forEach(campo => {
  if (document.getElementById(campo)) {
    document.getElementById(campo).value = extras[campo] ?? ''
  }
})

// ===============================
// SALVAR
// ===============================
document.getElementById('salvar').addEventListener('click', () => {

  const atributos = {}
  const pericias = {}
  const extras = {}

  // atributos
  ;['for','con','tam','int','pod','des','apa','edu'].forEach(id => {
    atributos[id] = Number(document.getElementById(id).value) || 0
  })

  // perícias
  document.querySelectorAll('.pericias input').forEach(input => {
    pericias[input.id] = Number(input.value) || 0
  })

  // extras (override total)
  camposExtras.forEach(id => {
    const el = document.getElementById(id)
    extras[id] = el.value
  })

  const personagemEditado = {
    atributos,
    pericias,
    extras
  }

  localStorage.setItem('personagem', JSON.stringify(personagemEditado))
  alert('Personagem atualizado!')
})
