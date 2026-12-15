import type { TILEntry } from "../index"

const _isolation_forest_short_paths: TILEntry = {
    id: "isolation-forest-short-paths",
    title: "Isolation Forest finds anomalies because they take fewer random splits to isolate",
    date: "2026-12-15",
    category: "AI/ML",
    published: true,
    body: "Each tree in an [Isolation Forest](https://doi.org/10.1109/ICDM.2008.17) picks a random feature and a random split value between that feature's minimum and maximum, then repeats until every point sits alone. A rare, distant point tends to end up alone after a few cuts, while a point deep inside a dense cluster needs many. The average path length across all the trees is the score: short paths mean anomalies. No distances or densities are computed, which keeps it fast on large data. That is why PHAEMOS can score every sensor reading as it arrives.",
    detail: [
      {
        type: "p",
        text: "A one-dimensional worked example with the values 1, 2, 3, 4 and 100. The first split is drawn uniformly between 1 and 100. Any cut above 4 isolates 100 straight away. That covers (100 - 4) / (100 - 1), about 97% of the range. Isolating 2 takes at least two cuts and usually more.",
      },
      {
        type: "code",
        lang: "python",
        code: `from sklearn.ensemble import IsolationForest
import numpy as np

X = np.array([[1], [2], [3], [4], [100]])
model = IsolationForest(random_state=0).fit(X)
print(model.predict(X))   # [ 1  1  1  1 -1]: only 100 is an outlier`,
        caption: "The outlier is found without any notion of distance",
      },
      {
        type: "note",
        text: "The original paper by Liu, Ting and Zhou (2008) normalises the path length by the average for a random binary search tree of the same size, so scores are comparable across sample sizes.",
      },
    ],
    tags: ["machine learning", "anomaly detection", "algorithms"],
    source: { label: "scikit-learn user guide: Isolation Forest", url: "https://scikit-learn.org/stable/modules/outlier_detection.html#isolation-forest" },
    project: { name: "PHAEMOS", url: "https://phaemos.com", slug: "phaemos" },
    series: "Isolation Forest",
    seriesPart: 2,
  }

export default _isolation_forest_short_paths
