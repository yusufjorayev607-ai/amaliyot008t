const body = document.querySelector('body')
const darkBtn = document.getElementById('btn-moon')
const lightBtn = document.getElementById('btn-sun')
const clockBtn = document.getElementById('btn-clock')
const timer = document.querySelector('.timer')
const cardAfter = document.querySelector('.card-after')

const modeLocal = localStorage.getItem('mode')

if (modeLocal) {
	body.classList.add('body-moon')
	darkBtn.classList.toggle('hidden')
	lightBtn.classList.toggle('hidden')
}

const toggleModeBtn = () => {
	darkBtn.classList.toggle('hidden')
	lightBtn.classList.toggle('hidden')
	body.classList.toggle('body-moon')
	darkBtn.classList.toggle('icons-after')
	clockBtn.classList.toggle('icons-after')
}

darkBtn.addEventListener('click', () => {
	toggleModeBtn()
	localStorage.setItem('mode', 'body-moon')
})
lightBtn.addEventListener('click', () => {
	toggleModeBtn()
	localStorage.setItem('mode', '')
})
clockBtn.addEventListener('click', () => {
	timer.classList.toggle('hidden')
	cardAfter.classList.toggle('card-after')
})
