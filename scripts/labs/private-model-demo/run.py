"""
Zaiphr Labs demo: a small private model fine-tuned on a bank's own support data,
compared with the same model used off-the-shelf.

Dataset: Banking77 (PolyAI, CC BY 4.0) - 13,083 real-style customer queries, 77 intents.
Base model: sentence-transformers/all-MiniLM-L6-v2 (22.7M parameters, Apache-2.0).

  A. Off-the-shelf: the base model, no training. Each query is matched to the nearest
     intent description by embedding similarity (zero-shot).
  B. Private model: the same base model fine-tuned on the training split.
  C. Data efficiency: the same fine-tune with only 10 examples per intent.

Everything runs on 4 CPU cores. Results are written to results.json.
"""
import json, time, os, random
import numpy as np, torch
from datasets import load_dataset
from sklearn.metrics import accuracy_score, f1_score
from transformers import AutoTokenizer, AutoModel, AutoModelForSequenceClassification, Trainer, TrainingArguments, DataCollatorWithPadding

torch.manual_seed(0); random.seed(0); np.random.seed(0)
torch.set_num_threads(4)
BASE = "sentence-transformers/all-MiniLM-L6-v2"
OUT = os.path.dirname(os.path.abspath(__file__))

ds = load_dataset("PolyAI/banking77", revision="refs/convert/parquet")
names = ds["train"].features["label"].names
test = ds["test"]
y_true = np.array(test["label"])
tok = AutoTokenizer.from_pretrained(BASE)
res = {"dataset": {"train": len(ds["train"]), "test": len(test), "intents": len(names)}}

# ---- A. Off-the-shelf zero-shot (mean-pooled embeddings + cosine to intent descriptions)
enc = AutoModel.from_pretrained(BASE).eval()
def embed(texts, bs=128):
    out = []
    with torch.no_grad():
        for i in range(0, len(texts), bs):
            b = tok(texts[i:i+bs], padding=True, truncation=True, max_length=64, return_tensors="pt")
            h = enc(**b).last_hidden_state
            m = b["attention_mask"].unsqueeze(-1).float()
            e = (h * m).sum(1) / m.sum(1)
            out.append(torch.nn.functional.normalize(e, dim=-1))
    return torch.cat(out)
label_texts = [n.replace("_", " ") for n in names]
t0 = time.time()
q = embed(test["text"]); L = embed(label_texts)
pred_a = (q @ L.T).argmax(1).numpy()
res["A_offtheshelf"] = {"accuracy": float(accuracy_score(y_true, pred_a)), "macro_f1": float(f1_score(y_true, pred_a, average="macro")), "seconds": round(time.time() - t0, 1)}
print("A", res["A_offtheshelf"], flush=True)

# ---- fine-tune helper
def finetune(train_split, epochs, tag):
    model = AutoModelForSequenceClassification.from_pretrained(BASE, num_labels=len(names))
    def tk(b): return tok(b["text"], truncation=True, max_length=64)
    tr = train_split.map(tk, batched=True); te = test.map(tk, batched=True)
    args = TrainingArguments(output_dir=os.path.join(OUT, "ckpt-" + tag), per_device_train_batch_size=32, per_device_eval_batch_size=128,
                             learning_rate=1e-4 if tag == "full" else 2e-4, num_train_epochs=epochs, weight_decay=0.01, warmup_steps=30,
                             logging_steps=50, save_strategy="no", report_to=[], seed=0, use_cpu=True)
    t = Trainer(model=model, args=args, train_dataset=tr, data_collator=DataCollatorWithPadding(tok))
    t0 = time.time(); t.train(); train_s = time.time() - t0
    p = t.predict(te).predictions.argmax(1)
    return model, {"accuracy": float(accuracy_score(y_true, p)), "macro_f1": float(f1_score(y_true, p, average="macro")), "train_minutes": round(train_s / 60, 1), "examples": len(train_split), "epochs": epochs}, p

# ---- C. 10 examples per intent
by = {}
for i, l in enumerate(ds["train"]["label"]): by.setdefault(l, []).append(i)
few_idx = [i for l in sorted(by) for i in random.sample(by[l], 10)]
_, res["C_fewshot_10_per_intent"], _ = finetune(ds["train"].select(few_idx), 12, "few")
print("C", res["C_fewshot_10_per_intent"], flush=True)

# ---- B. Full fine-tune
model, res["B_private_model"], pred_b = finetune(ds["train"], 4, "full")
print("B", res["B_private_model"], flush=True)

# ---- Deployment profile: size and single-query CPU latency
model.eval()
n_params = sum(p.numel() for p in model.parameters())
res["deploy"] = {"parameters_millions": round(n_params / 1e6, 1), "size_mb_fp32": round(n_params * 4 / 1e6)}
lat = []
with torch.no_grad():
    for s in test["text"][:200]:
        b = tok(s, return_tensors="pt", truncation=True, max_length=64)
        t0 = time.perf_counter(); model(**b); lat.append((time.perf_counter() - t0) * 1000)
lat = sorted(lat)
res["deploy"]["latency_ms_p50"] = round(lat[len(lat) // 2], 1); res["deploy"]["latency_ms_p95"] = round(lat[int(len(lat) * 0.95)], 1)

# a few examples where the private model fixed the off-the-shelf answer
ex = []
for i in range(len(test)):
    if pred_a[i] != y_true[i] and pred_b[i] == y_true[i]:
        ex.append({"query": test["text"][i], "offtheshelf": names[pred_a[i]], "private": names[pred_b[i]]})
    if len(ex) >= 6: break
res["examples_fixed"] = ex
json.dump(res, open(os.path.join(OUT, "results.json"), "w"), indent=1)
print(json.dumps(res, indent=1))
