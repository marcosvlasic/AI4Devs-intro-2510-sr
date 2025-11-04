// Referencias a elementos del DOM
const inputText = document.getElementById('inputText')
const reversedText = document.getElementById('reversedText')

// Escucha el evento input en tiempo real
inputText.addEventListener('input', () => {
  const text = inputText.value
  // Invierte la cadena
  const reversed = text.split('').reverse().join('')
  // Actualiza el texto mostrado
  reversedText.textContent = reversed || '—'
})
