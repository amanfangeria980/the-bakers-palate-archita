# Cake Photos

Save Archita's cake photos here using the **exact filenames** below.
The site reads these paths from `src/lib/data.ts`. Drop a file in,
refresh the browser — done. Until you drop a file in, the site
auto-falls-back to a curated stock image so nothing breaks.

## Real bakes (drop these in)

| File                            | Bake                                                                                       |
| ------------------------------- | ------------------------------------------------------------------------------------------ |
| `butterfly-bows.jpg`            | Butterfly & Bows · Cherry Chocolate Truffle · pearls, black bows, gold butterfly           |
| `fifty-fabulous.jpg`            | Fifty & Fabulous · Mix Fruit · black + gold spheres, gold leaf                             |
| `whispers-of-blue.jpg`          | Whispers of Blue · Mix Fruit · blue watercolour, gold spheres                              |
| `chocolate-main-character.jpg`  | Chocolate is the Main Character · Belgian Dark · loaded chocolate drip                     |
| `welcome-home.jpg`              | Welcome Home · Mix Fruit · travel theme, passport + plane                                  |
| `ajay-pooja-anniversary.jpg`    | Ajay ❤️ Pooja · 25th Anniversary · 3-tier, wafer ruffles, red roses                        |
| `labubu-birthday.jpg`           | Labubu Birthday · Chocolate Strawberry · pastel pink, Labubu toppers                       |
| `kesar-pista-thandai.jpg`       | Kesar Pista Thandai · saffron sponge + thandai ganache · "Happy Birthday Dad"              |
| `sofia-the-first.jpg`           | Sofia the First · Chocolate Mousse · lilac drip, glitter stars, Sofia topper               |
| `strawberry-shortcake.jpg`      | Strawberry Shortcake · loaf sponge, fresh strawberries, gold pearls                        |
| `caramel-almond-tier.jpg`       | Caramel Almond Two-Tier · dry cake · caramel drip, almonds, florals                        |
| `filled-donuts.jpg`             | Stuffed Donuts · Cookies & Cream + Choco Hazelnut                                          |
| `chocolate-cupcakes.jpg`        | Cookies & Nutella Cupcakes · Oreo + Nutella, box of 6                                      |
| `buttercream-rosettes.jpg`      | Buttercream Rosettes · Chocolate Mousse · piped mocha + white rosettes, gold pearls        |

## Placeholders (replace when you have a real photo)

| File                              | Cake                                                |
| --------------------------------- | --------------------------------------------------- |
| `rose-pistachio-tier.jpg`         | Rose & Pistachio Tier (Wedding placeholder)         |
| `fudge-brownie-stack.jpg`         | Fudge Brownie Stack (Brownies placeholder)          |

## Tips

- JPG or PNG, square-ish or portrait crops work best — the grid handles
  aspect ratios automatically.
- To **add** a new bake: drop the photo here, then append a new entry in
  `src/lib/data.ts` with a matching `image: "/cakes/your-file.jpg"` path.
- To **remove** a bake: delete the entry from `src/lib/data.ts`. The file
  in this folder can be left or deleted — nothing else references it.
