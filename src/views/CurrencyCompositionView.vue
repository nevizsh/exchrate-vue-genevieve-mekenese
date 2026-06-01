<template>
    <div class="app">

        <header class="app-header">
            <div class="header-left">
                <h1>TONTOUTA</h1>
            </div>
            <div class="header-right">
                <h1>Bureau de change</h1>
                <h2><i>Exchange Office</i></h2>
            </div>
        </header>

        <div class="input-section">
            <label for="xpf-input">Montant en Franc Pacifique (XPF)</label>
            <div class="input-wrapper">
                <span class="input-prefix">XPF</span>
                <input
                id="xpf-input"
                v-model.number="xpfAmount"
                type="number"
                min="1"
                placeholder="10 000"
                />
            </div>
        </div>

        <div class="currency-grid">
            <CurrencyCard
                v-for="currency in CURRENCIES"
                :key="currency.code"
                :currency="currency"
                :amount="convertedAmount(currency.code)"
            />
        </div>

    </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'
import CurrencyCard from '../components/CurrencyCard.vue'
import { CURRENCIES } from '../data/currencies.js'
import ratesData from '../data/rates.json'

export default {
    name: 'CurrencyCompositionView',

    components: { CurrencyCard },

    setup() {
        const xpfAmount = ref(100)
        const rates = ref({})

        function fetchRates() {
            rates.value = ratesData.conversion_rates
        }

        function convertedAmount(code) {
            if (!rates.value[code]) return '-'
            return (xpfAmount.value * rates.value[code]).toFixed(2)
        }

        let intervalId = null

        onMounted(() => {
            fetchRates()
            intervalId = setInterval(fetchRates, 3600000)
        })

        onUnmounted(() => {
            clearInterval(intervalId)
        })

        return {
            xpfAmount,
            rates,
            CURRENCIES,
            convertedAmount
        }
    }
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: linear-gradient(180deg, #04112b 0%, #0a1f4e 50%, #071838 100%);
  padding: 2rem 1.5rem;
  font-family: system-ui, sans-serif;
}

/* -- HEADER -- */

.app-header {
    margin-bottom: 2rem;
    color: white;
    display: flex;
    justify-content: center;
    align-items: top;
    gap: 80px;
}

.header-right {
    text-align: left;
    border-left: 2px solid rgba(255, 255, 255, 0.3);
    padding-left: 75px;
}

.app-header h1 {
    font-size: 4rem;
    margin-bottom: 0.5rem;
}

/* -- INPUT SECTION -- */
.input-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 2rem;
}

.input-section label {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.input-wrapper {
    display: flex;
    align-items: center;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 10px;
    overflow: hidden;
}

.input-wrapper input {
    background: transparent;
    border: none;
    outline: none;
    color: white;
    font-size: 1.25rem;
    font-weight: 600;
    padding: 0.75rem 1rem;
    width: 180px;
    text-align: center;
}

.input-wrapper input::placeholder {
    color: rgba(255, 255, 255, 0.25);
}

.input-prefix {
    padding: 0.75rem 1rem;
    color: rgba(255, 255, 255, 0.5);
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    border-right: 1px solid rgba(255, 255, 255, 0.15);
}

/* -- GRILLE DES DEVISES-- */
.currency-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1rem;
    max-width: 1200px;
    margin: 0 auto;
}

/* ─── TABLETTE (≤ 768px) ─── */
@media (max-width: 768px) {

.app {
    padding: 1.5rem 1rem;
}

.app-header {
    gap: 1.5rem;
}

.app-header h1 {
    font-size: 2.5rem;
}

.header-right {
    padding-left: 1.5rem;
}

.currency-grid {
    grid-template-columns: repeat(2, 1fr);
}
}

/* ─── MOBILE (≤ 480px) ─── */
@media (max-width: 480px) {

.app {
    padding: 1.25rem 0.75rem;
}

.app-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1rem;
}

.header-right {
    border-left: none;
    border-top: 1px solid rgba(255, 255, 255, 0.3);
    padding-left: 0;
    padding-top: 1rem;
    text-align: center;
}

.app-header h1 {
    font-size: 1.75rem;
}

.input-wrapper input {
    width: 130px;
}

.currency-grid {
    grid-template-columns: 1fr;
}
}
</style>