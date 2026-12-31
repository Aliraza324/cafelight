// Dishes, codes and prices follow the café's current PDF menu.
// img: a photo in /images. rim: the bowl it is drawn in on the table.
const d = (code, name, ko, price, text, img, rim) => ({ code, name, ko, price, text, img, rim })

export const MENU = [
  {
    id: 'stews',
    name: 'Soups & stews',
    cover: 'sundubu',
    items: [
      d('S8', 'Samgyetang', '삼계탕', 24.9, 'Ginseng chicken soup with astragalus, jujubes and medicinal herbs sourced from Korea'),
      d('S4', 'Original Sundubu', '순두부찌개', 17.9, 'Extra soft tofu stew with clam, zucchini and onion. Mild, medium or spicy', 'sundubu', 'stone'),
      d('S5', 'Meat Sundubu', '', 19.9, 'With chicken, beef or pork'),
      d('S6', 'Seafood Sundubu', '', 19.9, 'With squid, clam, scallop and shrimp'),
      d('S7', 'Mandu Sundubu', '', 19.9, 'With Korean dumplings in special chilli broth'),
      d('S2', 'Tofu Kimchi Jjigae', '두부김치찌개', 17.9, 'Aged kimchi, tofu and tender pork belly in a rich, spicy broth', 'kimchi-jjigae', 'brass'),
      d('S3', 'Budae Jjigae', '부대찌개', 19.9, 'Army stew with spam, sausages, tofu, kimchi and noodles', 'budae', 'brass'),
      d('S1', 'Ttukbaegi Bulgogi', '뚝배기불고기', 17.9, 'Beef bulgogi soup with onion, pear and apple, served in a stone bowl', 'ttukbaegi', 'stone'),
      d('S9', 'Gamjatang', '감자탕', 21.9, 'New. Slow-cooked pork backbone stew with potato and napa cabbage', 'gamjatang', 'stone'),
    ],
  },
  {
    id: 'stone',
    name: 'Hot stone & rice',
    cover: 'bibimbap',
    items: [
      d('R6', 'Light House Bibimbap', '돌솥비빔밥', 16.9, 'Eight kinds of vegetables and an egg in a sizzling stone bowl', 'bibimbap', 'stone'),
      d('H1', 'Beef Bulgogi', '소불고기', 17.9, 'Sliced beef in soy garlic, sesame oil and Korean pear, on a sizzling plate'),
      d('H2', 'Spicy Beef Bulgogi', '', 17.9, 'The same plate with chilli heat'),
      d('H3', 'Beef Bulgogi with Kimchi Fried Rice', '', 24.9, 'Swap steamed rice for kimchi fried rice'),
      d('H4', 'Pork Gochujang Plate', '제육볶음', 16.9, 'Pork BBQ in fermented red pepper sauce, on a sizzling plate'),
      d('H5', 'Pork Gochujang with Kimchi Fried Rice', '', 23.9, 'Spicy pork with tangy kimchi fried rice'),
      d('H6', 'Chicken Dakgalbi', '닭갈비', 16.9, 'Chicken in the house bulgogi sauce, with steamed rice'),
      d('H7', 'Chicken Dakgalbi with Kimchi Fried Rice', '', 23.9, 'Paired with tangy kimchi fried rice'),
      d('R5', 'Kimchi Fried Rice', '김치볶음밥', 12.9, 'À la carte, with a sunny-side-up egg'),
    ],
  },
  {
    id: 'gimbap',
    name: 'Gimbap',
    cover: 'gimbap',
    items: [
      d('R1', 'Light House Gimbap', '김밥', 10.9, 'Carrot, egg, fishcake, spinach, ham, pickled radish, crab meat and sesame oil', 'gimbap', 'plate'),
      d('R2', 'Kimchi Tuna Gimbap', '', 13.9, 'Kimchi in wild sesame oil, rolled with tuna', 'tuna-gimbap', 'plate'),
      d('R3', 'Crab Meat & Veggie Gimbap', '', 13.9, 'Fresh vegetables and crab meat in house sauce'),
      d('R4', 'Kko Ma Gimbap', '꼬마김밥', 9.9, 'Kko ma means little kiddo: smaller, thinner rolls'),
    ],
  },
  {
    id: 'noodles',
    name: 'Noodles',
    cover: 'naengmyeon',
    items: [
      d('N4', 'Bibim Naengmyeon', '비빔냉면', 15.9, 'Chilled noodles in spicy-sweet gochujang with Korean pear and cucumber', 'naengmyeon', 'brass'),
      d('N3', 'Janchi Guksu', '잔치국수', 15.9, 'Thin wheat noodles in warm broth with roasted seaweed and mushroom', 'janchi', 'brass'),
      d('N5', 'Jjajangmyeon', '짜장면', 17.9, 'New. Fresh noodles in wok-fried black bean sauce', 'jjajang', 'plate'),
      d('N6', 'Chicken Dakgalbi Japchae', '잡채', 19.9, 'Sizzling glass noodles with vegetables. Also with beef bulgogi or pork gochujang', 'japchae', 'stone'),
      d('N1', 'Light House Ramen', '라면', 12.9, 'With Vienna sausage, green onion, egg and kimchi'),
      d('N2', 'Original K-Ramen', '', 9.9, 'With green onion and egg. Non-spicy on request'),
    ],
  },
  {
    id: 'share',
    name: 'Chicken & sharing',
    cover: 'soy-chicken',
    items: [
      d('C1', 'Korean Fried Chicken, 7 pieces', '치킨', 20, 'Original crispy, soy garlic, red special yangnyum or honey butter garlic', 'soy-chicken', 'plate'),
      d('C2', 'Korean Fried Chicken, 12 pieces', '', 29, 'Same four flavours. Three-piece solo size on request', 'honey-chicken', 'plate'),
      d('C4', 'Padak', '파닭', 29.9, 'Boneless fried chicken under fresh shredded green onion'),
      d('P1', 'Tangsuyuk', '탕수육', 21.9, 'New. Double-fried pork in sweet and sour sauce', 'tangsuyuk', 'plate'),
      d('P2', 'Seafood Pancake', '해물파전', 19.9, 'Crispy savoury jeon with a soy dip', 'seafood-pancake', 'plate'),
      d('P3', 'Kimchi Pancake', '김치전', 19.9, 'Or have kimchi and seafood together, same price', 'kimchi-pancake', 'plate'),
      d('P5', 'Sizzling Stir-Fry Seafood', '', 29.9, 'Squid, scallops and shrimp. Free fried rice on request; add mozzarella for $5.00'),
    ],
  },
  {
    id: 'street',
    name: 'Street food & toast',
    cover: 'tteokbokki',
    items: [
      d('K1', 'Light House Tteokbokki', '떡볶이', 12.9, 'Chewy rice cakes and fishcake simmered in house gochujang', 'tteokbokki', 'stone'),
      d('K2', 'Gimmari', '김말이', 7.9, 'Deep-fried seaweed rolls filled with glass noodles'),
      d('K3', 'Fried Mandu', '군만두', 7.9, 'Golden dumplings with pork and vegetables'),
      d('D1', 'Light House Street Toast', '', 10.9, 'Egg, cabbage, onion, corn, ham, cheese and sweet kiwi sauce'),
      d('D2', 'Ham & Cheese Toast', '', 6.9, 'Emmental and grass-fed New Zealand butter'),
    ],
  },
  {
    id: 'vegan',
    name: 'Vegan & vegetarian',
    cover: 'kimchi-pancake',
    items: [
      d('V1', 'Vegan Light House Gimbap', '', 10.9, 'Vegan. Recommended'),
      d('V2', 'Vegan Kko Ma Gimbap', '', 10.9, 'Vegan'),
      d('V3', 'Vegetarian Light House Gimbap', '', 10.9, 'Contains egg. Recommended'),
      d('V4', 'Vegetarian Kko Ma Gimbap', '', 10.9, 'Contains egg'),
      d('V5', 'Kimchi Pancake', '', 19.9, 'Vegan'),
      d('V6', 'Chive & Vegetable Pancake', '', 19.9, 'Vegan. Recommended'),
      d('V7', 'Tteokbokki', '', 12.9, 'Vegan'),
      d('V8', 'Fried Vegetable Mandu', '', 10.9, 'Vegan'),
      d('V9', 'Fried Kimchi Mandu', '', 10.9, 'Vegan. Recommended'),
      d('V10', 'Vegan Bibimbap', '', 16.9, 'Vegan. Recommended'),
      d('V11', 'Janchi Guksu', '', 15.9, 'Vegan. Recommended'),
      d('V12', 'Vegan K-Ramen', '', 12.9, 'Vegan'),
      d('V13', 'Vegetable Japchae', '', 18.9, 'Vegan'),
    ],
  },
  {
    id: 'sweet',
    name: 'Bingsoo & drinks',
    cover: 'strawberry',
    items: [
      d('D3', 'Strawberry Special Bingsoo', '딸기빙수', 15.9, 'Milk snow, fresh strawberries, homemade red bean, chapssal tteok and injeolmi powder', 'strawberry', 'brass'),
      d('D4', 'Red Bean Bingsoo', '팥빙수', 13.9, 'Milk snowflakes with slow-cooked homemade red bean'),
      d('D5', 'Sapporo Draft, pint', '', 13.9, 'Half pint $10.90'),
      d('D7', 'Cass, Terra or Kelly', '', 18, 'Korean beer, 500ml bottle'),
      d('D12', 'Soju', '소주', 20, 'Jinro Is Back, Chum Churum or Saero. Flavoured soju $21.00'),
      d('D10', 'Makgeolli', '막걸리', 28, 'Kooksoondang or Seoul Jangsoo, 750ml. Banana makgeolli $30.00'),
      d('D17', 'Long Black', '', 5.5, 'Iced $6.00. Lattes from $6.00, matcha latte $7.00'),
      d('D28', 'Citron Yuja Tea', '유자차', 7.5, 'Iced $8.00. Sweet ginseng tea is the same price'),
      d('D31', 'Jeju Green Tea', '녹차', 5.5, 'Iced $6.00'),
    ],
  },
]

export const DISHES = MENU.flatMap((c) => c.items).filter((i) => i.img)
export const dishByCode = Object.fromEntries(DISHES.map((i) => [i.code, i]))

export const SETS = [
  { name: 'Original Gimbap Set', price: 12.9, min: 20, text: 'Gimbap with tofu miso soup' },
  { name: 'Premium Dosirak', price: 17.9, min: 20, text: 'Beef bulgogi, spicy pork, chicken dakgalbi or fried chicken, with rice and tofu miso soup' },
  { name: 'Vegetarian Premium Dosirak', price: 17.9, min: 1, text: 'Crispy tofu and veggie or rolled omelette, with rice and tofu miso soup' },
  { name: 'VIP Executive Dosirak', price: 29.9, min: 10, text: 'Executive bento box with rice and tofu miso soup' },
]

// How many bowls fit on the table.
export const MAX = 9
