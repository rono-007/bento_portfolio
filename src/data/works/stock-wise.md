---
title: Stock-Wise
description: Retail demand forecasting and inventory planning for a 100-product subset from one store.
stack: [SARIMA, XGBoost, LightGBM, Gradio]
url: https://huggingface.co/spaces/rono2000/Stock-Wise
repo: https://github.com/rono-007/Stock-Wise
order: 3
---

## Forecasting pipeline

I built a forecasting pipeline on a 100-product subset from one store in a 4.5-million-record retail dataset. I engineered lag, rolling, weather, and promotional features to benchmark SARIMA, XGBoost, and LightGBM.

## Evaluation and dashboard

LightGBM recorded a **mean per-product MAE of 0.4365** in a retrospective evaluation using observed lag values. I built a Gradio dashboard for model comparisons and simulated replenishment recommendations.
