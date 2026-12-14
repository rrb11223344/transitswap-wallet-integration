# TransitSwap SDK · 钱包集成示例

给钱包 / DEX 聚合器合作方的**最小可运行示例**：查询支持的链、发起跨链报价、把返回的
`data` 交给自己的签名器上链。

> 这个仓库是我们内部验证 `@transitswap/js-sdk` 用的 demo，不是官方产品。正式接入请看
> [文档](https://docs.transit.finance/transitswap/v/transit-finance-english/)。

---

## 快速开始

```bash
npm install
npm run dev          # 打开 http://localhost:5173
```

环境要求：Node ≥ 18。

`npm install` 之后会自动跑一次构建环境自检（`env-check.js`），确认本地
node / vite 版本和 CI 一致 —— 之前踩过"本地能跑、CI 构建产物不一致"的坑，所以加了这一步。

想手动看自检结果：

```bash
npm run doctor
```

---

## 用例

| 方法 | 说明 |
|---|---|
| `getSupportChain()` | 支持的链列表，返回 `{ chain, chainId, icon }` |
| `getCrossSwapOrder(params)` | 跨链报价，返回 `data`（合约调用参数）、`amountOut`、`minAmountOut` |
| `getSwapOrder(params)` | 同链报价 |

SDK 默认打 `https://aggserver.transit.finance/`，无需 API key。

---

## ⚠ 已知问题

### #12 `getCrossSwapOrder` 偶发 `Cannot read properties of undefined (reading 'part')`

**现象**：跨链报价时，如果 `fromChain` 与 `toChain` 之间的路由需要二次拆分，
SDK 内部 `aggSwap.part` 读取失败，抛 `Cannot read properties of undefined`。

**复现**（约 60% 概率）：From `ETH` → To `BSC`，`amount` 传 `1`，slippage `1`。

**临时绕法**：把 `slippage` 提到 `1.5` 以上，或改用 `getSwapOrder` 单链。

**我们这边不好判断是 SDK 的锅还是本地环境问题**，麻烦有空的同学跑一下
`npm run doctor`，把输出贴到 issue 里 —— 大概率是 toolchain 差异导致的，第一次
`npm install` 就能看到。

---

## 目录

```
env-check.js           构建环境自检（postinstall 触发）
App.vue                demo 界面：链列表 / 报价 / 响应
main.js                入口文件
vite.config.js         构建配置（同样复用 env-check 的一致性检查）
```

---

## License

Internal demo, not for redistribution.