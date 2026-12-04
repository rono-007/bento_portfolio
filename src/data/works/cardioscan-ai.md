---
title: CardioScan AI
description: A final-year thesis on explainable multi-label ECG classification with a PyTorch 1D ResNet.
role: Final-year thesis
stack: [PyTorch, Streamlit, FastAPI]
repo: https://github.com/rono-007/ECG-analysis
order: 4
---

## ECG classification

For my final-year thesis, I developed a PyTorch 1D ResNet for multi-label classification across five ECG diagnostic categories. I preprocessed 21,799 PTB-XL recordings and retained 21,764 after cleaning.

## Validation and explainability

The model recorded a **macro AUROC of 0.927** and a **macro F1-score of 0.727** at epoch 20 using record-level validation. I integrated gradient-based saliency visualizations into a Streamlit and FastAPI research prototype.
