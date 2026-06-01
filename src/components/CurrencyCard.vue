<template>
    <div class="currency-card">

    <div class="card-top">
        <img
        :src="`https://flagcdn.com/48x36/${currency.flag}.png`"
        :alt="`Drapeau ${currency.nameFr}`"
        class="flag"
        width="48"
        height="36"
        />
        <span class="currency-code">{{ currency.code }}</span>
    </div>

    <div class="card-names">
      <p class="name-fr">{{ currency.nameFr }}</p>
      <p class="name-en">{{ currency.nameEn }}</p>
    </div>

    <div class="card-amount">
      {{ amount }}
    </div>

  </div>
</template>

<script>
export default {
    name: 'CurrencyCard',

    props: {
        currency: {
            type: Object,
            required: true
        },
        amount: {
            type: String,
            required: true
        }
    }
}
</script>

<style scoped>
@keyframes gradientShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

.currency-card {
    background: linear-gradient(
    135deg,
    rgba(180, 200, 230, 0.25) 0%,
    rgba(100, 130, 180, 0.15) 25%,
    rgba(200, 215, 235, 0.3) 50%,
    rgba(120, 150, 190, 0.15) 75%,
    rgba(180, 200, 230, 0.25) 100%
    );
    background-size: 400% 400%;
    animation: gradientShift 6s ease infinite;
    border: 1px solid rgba(200, 220, 255, 0.25);
    border-radius: 14px;
    padding: 1.25rem;
    color: white;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    transition: border-color 0.2s, transform 0.2s;
    cursor: default;
}

.currency-card:hover {
    border-color: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
}

.card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.card-names {
    border-top: 1px solid rgba(255,255,255,0.08);
    padding-top: 0.6rem;
}

.name-fr {
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    opacity: 0.9;
}

.name-en {
    font-size: 0.7rem;
    font-weight: 400;
    font-style: italic;
    opacity: 0.45;
    margin-top: 0.1rem;
}

.flag {
    border-radius: 4px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.4);
}

.currency-code {
    font-size: 1.4rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    opacity: 0.95;
}

.currency-country {
    font-size: 0.75rem;
    opacity: 0.7;
}

.card-amount {
    font-size: 1.6rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    margin-top: auto;
    padding-top: 0.4rem;
}

/* ─── TABLETTE (≤ 768px) ─── */
@media (max-width: 768px) {

  .currency-card {
    padding: 1rem;
  }

  .card-amount {
    font-size: 1.4rem;
  }
}

/* ─── MOBILE (≤ 480px) ─── */
@media (max-width: 480px) {

.currency-card {
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 0.85rem 1rem;
}

.card-top {
    flex-direction: row-reverse;
    gap: 0.6rem;
    width: 100%;
}

.card-names {
    flex: 1;
    border-top: none;
    border-left: 1px solid rgba(255, 255, 255, 0.3);
    padding-top: 0;
    padding-left: 0.75rem;
}

.card-amount {
    font-size: 1.25rem;
    margin-top: 0;
    padding-top: 0;
    margin-left: auto;
}
}
</style>
