# Private model demo (Zaiphr Labs)

A small, reproducible benchmark behind the case study at `/work/private-model-demo`.

**Question:** how much does a small model improve when it's trained on a company's own
support data, compared with the same model used off-the-shelf?

- **Data:** [Banking77](https://huggingface.co/datasets/PolyAI/banking77) (PolyAI, CC BY 4.0):
  13,083 customer queries labelled with 77 banking intents. Official train / test split.
- **Base model:** [`sentence-transformers/all-MiniLM-L6-v2`](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
  (Apache-2.0), 22.7M parameters.
- **Hardware:** 4 CPU cores, no GPU.

| Run | What it is |
|---|---|
| A. Off-the-shelf | Base model, no training. Each query is matched to the nearest intent name by embedding similarity (zero-shot). |
| C. 10 per intent | Base model fine-tuned on 10 labelled examples per intent (770 total). |
| B. Private model | Base model fine-tuned on the full training split. |

All runs are scored on the same held-out test set. `results.json` holds the measured output,
including CPU latency and example queries the private model corrected.

```bash
python -m venv venv && ./venv/bin/pip install --index-url https://download.pytorch.org/whl/cpu torch
./venv/bin/pip install transformers datasets scikit-learn accelerate
./venv/bin/python run.py
```

Then render the case-study images: `node scripts/work/render.mjs private-model-demo`.

Results vary slightly between hardware and library versions; seeds are fixed.
