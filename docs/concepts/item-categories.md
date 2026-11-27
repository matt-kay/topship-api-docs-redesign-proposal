---
sidebar_position: 3
description: Reference for the 50 item categories, insurance types, collection modes, and pickup partners in the Topship API.
---
# Item categories and enums
When you request [Shop & Ship rates](/docs/reference/rates-and-quotes/shop-and-ship-rates), [save a shipment](/docs/reference/shipments/save-shipment), or [save a Shop & Ship order](/docs/reference/shipments/save-shop-and-ship), every item in your request must specify a `category` from Topship's fixed list of enum strings.

This page lists all valid item categories and the other enum values used across the API.

## Item categories
Pass the exact PascalCase string in `items[].category`.

### Electronics, computers, and appliances
The following table lists the item categories for electronics, computers, and appliances:

| Category value | What it covers |
| :--- | :--- |
| `Appliance` | Household and kitchen appliances |
| `BatteryLiquidElectrical` | Items containing batteries, liquids, or electrical components |
| `ComputerSupplies` | Computer accessories, peripherals, and components |
| `Drones` | Consumer and commercial drones |
| `Gadgets` | General electronic gadgets |
| `HeadphonesOrEarphonesOrAirPods` | Headphones, earphones, and earbuds |
| `LaptopsAndTablets` | Laptops, notebooks, and portable computing devices |
| `OtherElectronicsOrGadgets` | Electronics and gadgets not listed in a specific category |
| `Phones` | Mobile phones and smartphones |
| `SolarPanelsAndInverter` | Solar panels, inverters, and solar power equipment |
| `TelevisionAndEntertainment` | TVs, monitors, speakers, and home entertainment systems |
| `VideoGames` | Video game consoles, controllers, and physical games |

### Fashion, beauty, and jewelry
The following table lists the item categories for fashion, beauty, and jewelry:

| Category value | What it covers |
| :--- | :--- |
| `BeautyProducts` | Cosmetics, skincare, and hair care products |
| `ClothingAndTextile` | Apparel, fabrics, and textiles |
| `CostumeJewelry` | Fashion and non-precious jewelry |
| `Fashion` | Shoes, bags, belts, and fashion accessories |
| `GoldSilverAndFineJewelry` | Gold, silver, and fine jewelry |
| `PreciousStonesAndJewels` | Loose gemstones and precious jewels |
| `Wristwatches` | Analog, digital, and smart wristwatches |

### Food, meat, fish, and agriculture
The following table lists the item categories for food, meat, fish, and plants:

| Category value | What it covers |
| :--- | :--- |
| `Beef` | Processed or dried beef products |
| `CowSkin` | Ponmo and processed cow skin |
| `Crayfish` | Dried crayfish |
| `Driedfish` | Dried fish. Note the lowercase `f` in `Driedfish` |
| `Drinks` | Bottled, canned, or packaged beverages |
| `Fish` | General fish products |
| `FoodItems` | Packaged food items |
| `FoodstuffAndFoodProducts` | Raw foodstuffs, grains, and ingredients |
| `GoatMeat` | Processed or dried goat meat |
| `Herbs` | Culinary or medicinal dried herbs |
| `HerbsAndPlants` | Botanicals, herbs, and plant products |
| `Otherfish` | Other fish varieties. Note the lowercase `f` in `Otherfish` |
| `OtherMeats` | Meat products other than beef, goat, cow skin, or snail |
| `Prawns` | Dried or processed prawns and shrimp |
| `Snail` | Dried or processed snails |

### Home, art, sports, and general goods
The following table lists the item categories for home goods, art, documents, health, and other items:

| Category value | What it covers |
| :--- | :--- |
| `ArtifactsAndHistoricalMonuments` | Cultural artifacts and historical items |
| `ArtPrints` | Printed artwork and posters |
| `BabySupplies` | Baby clothes, toys, and care supplies |
| `Document` | Printed documents, letters, and paperwork |
| `Education` | Books, stationery, and educational materials |
| `Furniture` | Home and office furniture |
| `GymEquipment` | Weights, machines, and fitness equipment |
| `HomeDecor` | Decorative items, lighting, and soft furnishings |
| `KitchenAccessories` | Cookware, utensils, and kitchen tools |
| `Medication` | Over-the-counter and prescription medicines |
| `OriginalArtwork` | Original sculptures and mixed-media artwork |
| `PaintingsAndDrawings` | Framed or unrolled paintings and drawings |
| `SportAccessories` | Sportswear, balls, rackets, and gear |
| `VehicleParts` | Auto and motorcycle spare parts |
| `Others` | Any item that doesn't fit another category |

## Other API enums
The following table lists the other enum fields used across the Topship API:

| Field | Allowed values | Used in |
| :--- | :--- | :--- |
| `itemCollectionMode` | `DropOff`, `PickUp` | `/get-shipments`, `/save-shipment`, shipment responses |
| `shipmentRoute` | `Import`, `Export`, `Domestic` | `/get-shipments`, `/save-shipment`, shipment responses |
| `insuranceType` | `None`, `Premium`, `Extended` | `/get-shipments`, `/save-shipment`, `/save-shopnship`, shipment responses |
| `pickupPartner` / `partner` | `Fez`, `Standard`, `Dellyman`, `Sendstack`, `Messenger` | `/get-pickup-rates`, `/save-shipment` |
| `pricingTier` for standard shipments | `Budget`, `Express`, `FedEx`, `Premium`, `LastMileBudget` | `/get-shipment-rate`, `/get-shipments`, `/save-shipment` |
| `pricingTier` for Shop & Ship | `Budget`, `Express`, `Standard`, `Premium`, `Regular` | `/get-shopnship-rates`, `/save-shopnship` |

For the 27 `shipmentStatus` values, see [Shipment statuses](/docs/concepts/shipment-lifecycle#shipment-statuses).
