# Hyperplane (2021-2022)

*Machine Learning consultant*

About a year and a half, **spring 2021 through summer 2022**. Almost everything I touched was a **recommender system**: given people and products, score what each person might want next - and the reverse, which people should hear about a given product.

Two real businesses sat behind the code:

- **A bookstore chain** that wanted its own recommender instead of paying for a third-party one. Products are books. Users are web customers and CRM accounts (people who buy off-site).
- **A magazine and newspaper distributor**. The "users" are retail shops (thousands of them). The "items" are magazine titles. The signal is **relative sell-through** - copies sold versus what was actually delivered to that shelf - not raw volume, so a hypermarket does not drown a kiosk.

The bookstore brief had four goals. I worked on recommendations on the shop, personalized newsletter, and seasonal pushes. **Sales forecasting** and a full logistics optimizer stayed out of scope.

## What I actually learned

- **Implicit ratings:** nobody gives stars - you map clicks, carts, purchases, or sell-through and live with that choice.
- **Sparse junk:** iterative filtering of rare users and items; dirty ids and wholesale accounts that are not "a reader."
- **Hybrid:** **[Cornac](https://github.com/PreferredAI/cornac)** with text and numeric modalities; custom **content-based** recommender in the same eval loop.
- **Models in play:** CDL, CVAE, ConvMF, PCRL, SoRec, neighborhood item-item; blends by **rank**, not raw score.
- **Cold start:** new users, books, shops - mean fill, neighbor paths, content + popularity.
- **Ranking metrics** (nDCG, MAP, Precision@K) over RMSE alone; **MLflow** to remember what actually won.
- **Deploy scars:** pickle, id maps, tokenizer patches - a dtype fix on a baseline once beat a fancier net.

## What I did there

End-to-end pipeline for both clients: raw logs → implicit affinity → train/eval → prediction-time blending.

- Bookstore: online behavior vs offline CRM as **different populations**.
- Distributor: shop-level sell-through, title-level aggregation, heterogeneous shop sizes.
- Three query types the business cared about: **user → items**, **item → users** (newsletter / discount), **item → items** (related titles).

## Bookstore vs distributor (flagship)

**Bookstore:** hybrid recommenders on web and CRM slices; CDL + CVAE + custom content + item-neighborhood engine for related products. Exploration on sentence embeddings and cover images; thin category graph was not worth a KG stack.

**Distributor:** ConvMF, PCRL subclass for unknown shops at score time, SoRec-style graphs from shop features. Dynamic K in ranking metrics so kiosks and hypermarkets are not judged on the same list length.

**Bake-off:** many MLflow runs - classical and neural - mostly **nDCG@10** on CRM. Neighborhood baselines and boring data fixes competed with deep models; what we kept was a hybrid stack, not the fanciest diagram.

## Side threads

**Customer segments:** UMAP sweeps and Altair linked views to separate wholesale from readers before recommending. **Honest gaps:** no sales-forecast module, no logistics optimizer; Hyperopt mostly aspirational; distributor long-term ensemble (tabular + time series + rec) not built here.