<script setup>
import { ref, onMounted } from 'vue'
import transit from '@transitswap/js-sdk'

const chains = ref([])
const fromChain = ref('ETH')
const toChain = ref('BSC')
const amount = ref('1')
const out = ref('')
const busy = ref(false)
const err = ref('')

// SDK 调用失败时统一格式，方便对照 issue 复现
function fail (e) {
  err.value = (e && (e.message || e.msg)) || String(e)
  out.value = ''
}

onMounted(async () => {
  try {
    chains.value = await transit.swapV1.getSupportChain()
    if (!chains.value.find(c => c.chain === fromChain.value)) {
      fromChain.value = chains.value[0]?.chain
    }
  } catch (e) {
    fail(e)
  }
})

async function queryChains () {
  busy.value = true; err.value = ''
  try {
    out.value = JSON.stringify(await transit.swapV1.getSupportChain(), null, 2)
  } catch (e) { fail(e) } finally { busy.value = false }
}

// 复现用：跨链报价（issue #12 中的调用形态，params 顺序与文档不一致时 SDK 抛 undefined）
async function quote () {
  busy.value = true; err.value = ''
  try {
    const r = await transit.swapV1.getCrossSwapOrder({
      fromChain: fromChain.value,
      toChain: toChain.value,
      fromToken: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
      toToken: '0x55d398326f99059fF775485246999027B3197955',
      amount: amount.value,
      fromAddress: '0x0000000000000000000000000000000000000000',
      toAddress: '0x0000000000000000000000000000000000000000',
      slippage: '1'
    })
    out.value = JSON.stringify(r, null, 2)
  } catch (e) { fail(e) } finally { busy.value = false }
}
</script>

<template>
  <div class="card">
    <h1>TransitSwap SDK · Integration Demo</h1>
    <p class="muted">
      Minimal example for wallet partners: query supported chains, request a cross-chain
      quote, then hand the result to your own signer. Uses
      <code>@transitswap/js-sdk</code> exposed on <code>aggserver.transit.finance</code>.
    </p>
  </div>

  <div class="card">
    <div class="row" style="flex-wrap:wrap">
      <span class="muted">From</span>
      <select v-model="fromChain">
        <option v-for="c in chains" :key="c.chain" :value="c.chain">{{ c.chain }} ({{ c.chainId }})</option>
      </select>
      <span class="muted">To</span>
      <select v-model="toChain">
        <option value="BSC">BSC (56)</option>
        <option value="ETH">ETH (1)</option>
        <option value="POLYGON">POLYGON (137)</option>
        <option value="ARBITRUM">ARBITRUM (42161)</option>
      </select>
      <input v-model="amount" placeholder="amount (human units, e.g. 1)" />
    </div>
    <div class="row" style="margin-top:12px">
      <button :disabled="busy" @click="queryChains">getSupportChain</button>
      <button :disabled="busy" @click="quote">getCrossSwapOrder</button>
      <span class="muted">chains: {{ chains.length }}</span>
    </div>
  </div>

  <div class="card" v-if="err">
    <strong style="color:#b42318">Error</strong>
    <pre>{{ err }}</pre>
    <p class="muted">
      If this reproduces, run <code>npm run doctor</code> and attach the output to the issue —
      most of these come from a mismatched toolchain between local and CI.
    </p>
  </div>

  <div class="card" v-if="out">
    <strong>Response</strong>
    <pre>{{ out }}</pre>
  </div>
</template>

<style scoped>
h1 { margin-top: 0; }
</style>