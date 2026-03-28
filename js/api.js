let timings = {}
let nextPrayerTime = null
let nextPrayerName = ''

// toggle loader
const loaderToggle = toggle => {
	if (toggle) {
		overlay.classList.remove('hidden')
	} else {
		overlay.classList.add('hidden')
	}
}

function loadNamozVaqtlari() {
	fetch(
		'https://api.aladhan.com/v1/timingsByCity?city=Tashkent&country=Uzbekistan&method=2',
	)
		.then(res => res.json())
		.then(data => {
			timings = data.data.timings
			updateNextPrayer()
		})
}

function updateNextPrayer() {
	const now = new Date()

	const prayers = [
		{ name: 'Bomdod', time: timings.Fajr },
		{ name: 'Peshin', time: timings.Dhuhr },
		{ name: 'Asr', time: timings.Asr },
		{ name: 'Shom', time: timings.Maghrib },
		{ name: 'Xufton', time: timings.Isha },
	]

	let found = false

	for (let p of prayers) {
		const [h, m] = p.time.split(':')

		let prayerDate = new Date()
		prayerDate.setHours(h, m, 0, 0)

		if (prayerDate > now) {
			nextPrayerTime = prayerDate
			nextPrayerName = p.name
			found = true
			break
		}
	}

	// hammasi o‘tgan bo‘lsa → ertangi bomdod
	if (!found) {
		const [h, m] = timings.Fajr.split(':')
		nextPrayerTime = new Date()
		nextPrayerTime.setDate(nextPrayerTime.getDate() + 1)
		nextPrayerTime.setHours(h, m, 0, 0)
		nextPrayerName = 'Bomdod'
	}

	// 🔥 MUHIM: yuqoriga nomni chiqarish
	document.getElementById('timer-title').innerText = nextPrayerName
}

function startCountdown() {
	setInterval(() => {
		if (!nextPrayerTime) return

		const now = new Date()
		const diff = nextPrayerTime - now

		// namoz vaqti keldi
		if (diff <= 0) {
			updateNextPrayer() // keyingi namozga o‘tadi
			return
		}

		const hours = Math.floor(diff / (1000 * 60 * 60))
		const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
		const seconds = Math.floor((diff % (1000 * 60)) / 1000)

		document.getElementById('qolgan-voht').innerText =
			` ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} `
	}, 1000)
}

loadNamozVaqtlari()
startCountdown()

// ishga tushirish
loadNamozVaqtlari()
startCountdown()
fetch(
	'https://api.aladhan.com/v1/timingsByCity?city=Tashkent&country=Uzbekistan&method=2',
)
	.then(res => res.json())
	.then(data => {
		const t = data.data.timings

		document.getElementById('namoz-bomdod').innerText = t.Fajr
		document.getElementById('namoz-peshin').innerText = t.Dhuhr
		document.getElementById('namoz-asr').innerText = t.Asr
		document.getElementById('namoz-shom').innerText = t.Maghrib
		document.getElementById('namoz-xufton').innerText = t.Isha
	})
	.catch(err => {
		console.log('Xatolik:', err)
	})
