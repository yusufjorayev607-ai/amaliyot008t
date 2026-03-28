const circle = document.getElementById('circle')
const namuna = document.getElementById('namuna')
const display = document.getElementById('sanoq')
const clickBtn = document.getElementById('btn-sanaydi')
const resetBtn = document.getElementById('btn-reset')

const maxStep = 33
let sanoq = 0

// Umumiy funksiya: Aylanani va raqamni yangilash uchun
function updateUI() {
	// 33 lik sikl uchun progressni hisoblash
	let progress = sanoq % maxStep

	// Agar 33, 66, 99 bo'lsa, to'la ko'rsatish (33-qadam)
	if (progress === 0 && sanoq !== 0) {
		progress = maxStep
	}

	let degrees = (progress / maxStep) * 360
	display.innerText = sanoq

	// Halqani chizish (ko'k rang va kulrang fon)
	circle.style.background = `
        radial-gradient(white 60%, transparent 61%), 
        conic-gradient(#0e4123 ${degrees}deg, #e0e0e0 ${degrees}deg)
    `
}

clickBtn.addEventListener('click', () => {
	sanoq++
	display.textContent = sanoq
	if (sanoq == 1) {
		namuna.textContent = 'Subuhon Alloh'
	} else if (sanoq == 33) {
		namuna.textContent = 'Alhamdulillah'
	} else if (sanoq == 66) {
		namuna.textContent = 'Allohu Akbar'
	} else if (sanoq == 99) {
		namuna.textContent = 'Amin'
	}

	if (sanoq < 100) {
		updateUI()
	}
})

// re
resetBtn.addEventListener('click', () => {
	sanoq = 0
	display.textContent = sanoq
	namuna.textContent = 'BISMILLAHU RAXMONU RAXIM'
	updateUI()
})
