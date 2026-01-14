// ===============================
// BOTÃO SALVAR
// ===============================
document.getElementById('salvar').addEventListener('click', () => {

  // ===============================
  // ATRIBUTOS
  // ===============================
  const atributos = {
    for: Number(document.getElementById('forc').value) || 0,
    con: Number(document.getElementById('con').value) || 0,
    tam: Number(document.getElementById('tam').value) || 0,
    int: Number(document.getElementById('int').value) || 0,
    pod: Number(document.getElementById('pod').value) || 0,
    des: Number(document.getElementById('des').value) || 0,
    apa: Number(document.getElementById('apa').value) || 0,
    edu: Number(document.getElementById('edu').value) || 0
  }

  // ===============================
  // VALIDAÇÃO BÁSICA
  // ===============================
  for (const key in atributos) {
    if (atributos[key] <= 0) {
      alert('Preencha todos os atributos corretamente.')
      return
    }
  }

  // ===============================
  // PERÍCIAS
  // ===============================
  const pericias = {}

  document.querySelectorAll('.pericias input').forEach(input => {
    pericias[input.id] = Number(input.value) || 0
  })

  // ===============================
  // OBJETO FINAL
  // ===============================
  const personagem = {
    atributos,
    pericias
  }

  // ===============================
  // SALVAR
  // ===============================
  localStorage.setItem('personagem', JSON.stringify(personagem))

  // ===============================
  // REDIRECIONAR
  // ===============================
  window.location.href = 'ficha.html'
})
