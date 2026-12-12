# Distribution KEYES de goose (Sophia)

Ce dossier contient toute la personnalisation KEYES. Le reste du dépôt est le code officiel de
[goose](https://github.com/aaif-goose/goose), non modifié : les mises à jour officielles
s'intègrent donc sans conflit.

La personnalisation est appliquée au moment du packaging par `apply.py`, à partir de
`distribution.json`.

## Contenu

| Élément | Rôle |
| --- | --- |
| `distribution.json` | Les réglages de la distribution, à modifier par l'équipe Workstation |
| `apply.py` | Le script qui applique ces réglages au code avant le build |
| `providers/` | Les fournisseurs d'IA ajoutés à goose (Sophia) |
| `icons/` | Les icônes de l'application (tuile KEYES) |
| `overrides/` | Les composants d'interface remplacés (logo et animation d'attente) |

## Réglages (`distribution.json`)

| Clé | Effet |
| --- | --- |
| `product_name` | Nom de l'application (Dock, menus, fichier `.app`) |
| `brand_name_in_texts` | Nom qui remplace « goose » dans les textes de l'interface |
| `providers.allowed` | Identifiants des seuls fournisseurs affichés |
| `providers.allow_custom_providers` | `false` masque le bouton « ajouter un fournisseur » |
| `providers.default_provider` | Fournisseur choisi au premier démarrage |
| `providers.default_model` | Modèle choisi au premier démarrage |
| `extensions_enabled_by_default` | Extensions actives dès l'installation (ex. `chatrecall`) |
| `voice_features` | `false` masque la dictée et la conversation vocale |
| `telemetry` | `false` désactive l'envoi de statistiques d'usage au projet goose |
| `auto_updates` | `false` désactive les mises à jour automatiques vers goose officiel |

Les réglages par défaut (fournisseur, modèle, extensions) s'appliquent aux nouvelles
installations. Un utilisateur qui a déjà une configuration garde la sienne.

Les textes qui décrivent le projet goose lui-même (statistiques d'usage, mises à jour,
signalement de bugs) gardent volontairement le nom « goose ».

## Construire l'application

Sur GitHub : **Actions**, puis **KEYES - Bundle Sophia (macOS)**, puis **Run workflow**.
Le fichier produit s'appelle `<product_name>-darwin-arm64`.

En local, depuis la racine du dépôt :

```bash
python3 keyes/apply.py --check
python3 keyes/apply.py
```

`--check` signale les problèmes sans rien modifier. Le script peut être relancé sans risque.

## Après une mise à jour du code officiel

Lancer `python3 keyes/apply.py --check`. Si le code officiel a changé à un endroit que le script
modifie, il s'arrête et indique le fichier et le passage concernés : il faut alors adapter
`apply.py` à ce nouveau code. Rien n'est appliqué à moitié.

Le workflow `keyes-bundle-macos.yml` est une copie du workflow officiel `bundle-macos.yml`.
Si ce dernier évolue, reporter ses changements dans la copie.

## Limite

Masquer des fournisseurs dans l'interface ne garantit pas la souveraineté : une personne
technique peut modifier la configuration locale. La garantie vient du filtrage réseau
(proxy ou pare-feu n'autorisant que `ai-gateway.sophia.nrb.be`).

## Licence

goose est distribué sous licence Apache 2.0. Le fichier `LICENSE` et les mentions d'origine
doivent être conservés.
