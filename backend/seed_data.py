"""Seed data for EquipRunner (mirrors frontend mock.js)."""

CATEGORIES = [
    {"id": "power", "name": "Power Tools", "img": "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&q=80"},
    {"id": "hand", "name": "Hand Tools", "img": "https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=400&q=80"},
    {"id": "hardware", "name": "Hardware", "img": "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80"},
    {"id": "building", "name": "Building Materials", "img": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80"},
    {"id": "paint", "name": "Paint & Supplies", "img": "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80"},
    {"id": "plumbing", "name": "Plumbing", "img": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&q=80"},
    {"id": "electrical", "name": "Electrical", "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"},
    {"id": "garden", "name": "Lawn & Garden", "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80"},
    {"id": "storage", "name": "Storage & Organization", "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"},
    {"id": "safety", "name": "Safety & PPE", "img": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=80"},
]

STORES = [
    {"id": "homedepot", "name": "The Home Depot", "color": "#F96302", "deliveryTime": "90 min", "deliveryFee": 0, "minOrder": 45, "rating": 4.8, "reviews": "24k", "tags": ["Hardware", "Building"], "badge": "In-store prices"},
    {"id": "lowes", "name": "Lowe's", "color": "#004990", "deliveryTime": "90 min", "deliveryFee": 3.99, "minOrder": 35, "rating": 4.7, "reviews": "18k", "tags": ["Home", "Improvement"], "badge": "Pro discount"},
    {"id": "ace", "name": "Ace Hardware", "color": "#E4002B", "deliveryTime": "45 min", "deliveryFee": 3.99, "minOrder": 20, "rating": 4.9, "reviews": "9.4k", "tags": ["Local", "Hardware"], "badge": "Helpful place"},
    {"id": "harbor", "name": "Harbor Freight", "color": "#FFCB05", "deliveryTime": "60 min", "deliveryFee": 3.99, "minOrder": 25, "rating": 4.6, "reviews": "7.1k", "tags": ["Value", "Tools"], "badge": "Coupon deals"},
    {"id": "menards", "name": "Menards", "color": "#005EB8", "deliveryTime": "90 min", "deliveryFee": 3.99, "minOrder": 35, "rating": 4.7, "reviews": "5.6k", "tags": ["Home", "Lumber"], "badge": "11% rebate"},
    {"id": "tractor", "name": "Tractor Supply Co.", "color": "#C8102E", "deliveryTime": "90 min", "deliveryFee": 3.99, "minOrder": 35, "rating": 4.8, "reviews": "4.2k", "tags": ["Rural", "Outdoor"], "badge": "Out here"},
    {"id": "truevalue", "name": "True Value", "color": "#0066B3", "deliveryTime": "45 min", "deliveryFee": 3.99, "minOrder": 20, "rating": 4.7, "reviews": "3.0k", "tags": ["Local", "Hardware"], "badge": "Pickup available"},
    {"id": "sherwin", "name": "Sherwin-Williams", "color": "#0033A0", "deliveryTime": "60 min", "deliveryFee": 3.99, "minOrder": 25, "rating": 4.9, "reviews": "6.8k", "tags": ["Paint", "Pro"], "badge": "Color expert"},
    {"id": "northern", "name": "Northern Tool", "color": "#D71920", "deliveryTime": "120 min", "deliveryFee": 3.99, "minOrder": 35, "rating": 4.6, "reviews": "2.4k", "tags": ["Equipment", "Pro"], "badge": "Heavy-duty"},
    {"id": "grainger", "name": "Grainger", "color": "#C8102E", "deliveryTime": "120 min", "deliveryFee": 0, "minOrder": 50, "rating": 4.8, "reviews": "5.1k", "tags": ["Industrial", "MRO"], "badge": "For pros"},
]

# Base Home Depot SKUs - will be replicated across all stores with price variance
BASE_PRODUCTS = [
    # Power Tools
    {"id": "p1", "categoryId": "power", "name": "DEWALT 20V MAX Cordless 1/2 in. Drill/Driver Kit", "price": 99.00, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80", "oldPrice": 159.00, "badge": "PRO"},
    {"id": "p2", "categoryId": "power", "name": "Milwaukee M18 1/4 in. Hex Impact Driver Kit", "price": 149.00, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1620230874645-d2dba1bc1f3a?w=400&q=80"},
    {"id": "p3", "categoryId": "power", "name": "RYOBI ONE+ 18V Circular Saw (Tool Only)", "price": 79.97, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=400&q=80", "oldPrice": 99.00},
    {"id": "p4", "categoryId": "power", "name": "Makita 18V LXT Reciprocating Saw", "price": 189.00, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1581092919434-72b2afba4b3a?w=400&q=80", "badge": "PRO"},
    {"id": "p5", "categoryId": "power", "name": "BOSCH 4.5 Amp Corded 3/8 in. Drill", "price": 59.00, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80"},
    {"id": "p6", "categoryId": "power", "name": "DEWALT 20V Angle Grinder (Tool Only)", "price": 119.00, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&q=80", "oldPrice": 149.00},
    # Hand Tools
    {"id": "p7", "categoryId": "hand", "name": "Stanley 25 ft. PowerLock Tape Measure", "price": 14.97, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=400&q=80"},
    {"id": "p8", "categoryId": "hand", "name": "Husky 16 in. Pro Hand Saw", "price": 19.97, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80"},
    {"id": "p9", "categoryId": "hand", "name": "Husky 16-Piece Screwdriver Set", "price": 19.97, "unit": "16 pc", "img": "https://images.unsplash.com/photo-1581094288338-2244873d4f6f?w=400&q=80", "oldPrice": 29.97},
    {"id": "p10", "categoryId": "hand", "name": "Kobalt 24-Piece SAE/Metric Socket Set", "price": 39.98, "unit": "24 pc", "img": "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&q=80"},
    {"id": "p11", "categoryId": "hand", "name": "Estwing 16 oz. Curved Claw Hammer", "price": 24.97, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80"},
    {"id": "p12", "categoryId": "hand", "name": "Crescent 10 in. Adjustable Wrench", "price": 17.98, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1620230874645-d2dba1bc1f3a?w=400&q=80"},
    # Hardware
    {"id": "p13", "categoryId": "hardware", "name": "Everbilt #8 x 2 in. Wood Screws (1 lb. Pack)", "price": 8.97, "unit": "1 lb", "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"},
    {"id": "p14", "categoryId": "hardware", "name": "Grip-Rite 3 in. 10D Bright Common Nails", "price": 12.97, "unit": "5 lb", "img": "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80"},
    {"id": "p15", "categoryId": "hardware", "name": "Defiant 7-Pin Brass Entry Knob", "price": 26.97, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1581094288338-2244873d4f6f?w=400&q=80", "oldPrice": 34.97},
    {"id": "p16", "categoryId": "hardware", "name": "Master Lock Heavy-Duty Padlock", "price": 13.48, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"},
    # Building Materials
    {"id": "p17", "categoryId": "building", "name": "2 in. x 4 in. x 8 ft. Premium Kiln-Dried Stud", "price": 5.98, "unit": "each", "img": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80"},
    {"id": "p18", "categoryId": "building", "name": "1/2 in. x 4 ft. x 8 ft. Drywall Panel", "price": 14.98, "unit": "each", "img": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80"},
    {"id": "p19", "categoryId": "building", "name": "Quikrete 60 lb. Concrete Mix", "price": 6.47, "unit": "60 lb", "img": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80", "oldPrice": 7.97},
    {"id": "p20", "categoryId": "building", "name": "4 ft. x 8 ft. x 7/16 in. OSB Sheathing", "price": 18.45, "unit": "each", "img": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80"},
    # Paint
    {"id": "p21", "categoryId": "paint", "name": "BEHR Premium Plus Ultra Pure White Eggshell - 1 gal.", "price": 36.98, "unit": "1 gal", "img": "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80"},
    {"id": "p22", "categoryId": "paint", "name": "KILZ Original Multi-Surface Primer - 1 gal.", "price": 25.98, "unit": "1 gal", "img": "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80", "oldPrice": 32.98},
    {"id": "p23", "categoryId": "paint", "name": "Purdy XL Glide 2.5 in. Angle Brush", "price": 14.97, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80"},
    {"id": "p24", "categoryId": "paint", "name": "9 in. Microfiber Roller Cover 3-Pack", "price": 9.97, "unit": "3 pk", "img": "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80"},
    # Plumbing
    {"id": "p25", "categoryId": "plumbing", "name": "Charlotte Pipe 1/2 in. x 10 ft. PVC Sch. 40 Pipe", "price": 7.98, "unit": "10 ft", "img": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&q=80"},
    {"id": "p26", "categoryId": "plumbing", "name": "Oatey 4 oz. PVC Cement", "price": 4.97, "unit": "4 oz", "img": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&q=80"},
    {"id": "p27", "categoryId": "plumbing", "name": "Delta Single-Handle Kitchen Faucet", "price": 89.00, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1620230874645-d2dba1bc1f3a?w=400&q=80", "oldPrice": 119.00},
    {"id": "p28", "categoryId": "plumbing", "name": "Teflon Thread Seal Tape 1/2 in. x 260 in.", "price": 1.27, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&q=80"},
    # Electrical
    {"id": "p29", "categoryId": "electrical", "name": "Philips 60W Equivalent A19 LED Bulb (4-Pack)", "price": 9.97, "unit": "4 pk", "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"},
    {"id": "p30", "categoryId": "electrical", "name": "Klein Tools 11-in-1 Wire Stripper/Cutter", "price": 13.97, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1581094288338-2244873d4f6f?w=400&q=80"},
    {"id": "p31", "categoryId": "electrical", "name": "Romex 12/2 NM-B Wire (50 ft.)", "price": 49.97, "unit": "50 ft", "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", "oldPrice": 59.97},
    {"id": "p32", "categoryId": "electrical", "name": "Leviton 15-Amp Decora Outlet (White)", "price": 2.47, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"},
    # Garden
    {"id": "p33", "categoryId": "garden", "name": "Roundup 1 Gal. Ready-to-Use Weed Killer", "price": 19.98, "unit": "1 gal", "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80"},
    {"id": "p34", "categoryId": "garden", "name": "Scotts Turf Builder Lawn Food (15,000 sq ft)", "price": 54.97, "unit": "37.5 lb", "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80", "oldPrice": 64.97},
    {"id": "p35", "categoryId": "garden", "name": "Flexzilla 50 ft. Heavy-Duty Garden Hose", "price": 39.97, "unit": "50 ft", "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80"},
    {"id": "p36", "categoryId": "garden", "name": "Miracle-Gro 2 cu. ft. Garden Soil", "price": 5.97, "unit": "2 cu ft", "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80"},
    # Safety
    {"id": "p37", "categoryId": "safety", "name": "3M Tekk Anti-Fog Safety Glasses", "price": 4.98, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=80"},
    {"id": "p38", "categoryId": "safety", "name": "Husky Nitrile-Coated Work Gloves (5-Pack)", "price": 14.97, "unit": "5 pk", "img": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=80", "oldPrice": 19.97},
    {"id": "p39", "categoryId": "safety", "name": "N95 Disposable Respirator (10-Pack)", "price": 24.97, "unit": "10 pk", "img": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=80"},
    # Storage
    {"id": "p40", "categoryId": "storage", "name": "Husky 22 in. Connect Rolling Tool Box", "price": 49.97, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80", "oldPrice": 69.97},
    {"id": "p41", "categoryId": "storage", "name": "HDX 27 Gal. Tough Storage Tote (Black)", "price": 11.98, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80"},
    {"id": "p42", "categoryId": "storage", "name": "Werner 6 ft. Fiberglass Step Ladder", "price": 79.97, "unit": "1 ct", "img": "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80", "oldPrice": 99.97},
]


def expanded_products():
    """Replicate base products across all stores with deterministic price variance."""
    out = []
    for store in STORES:
        sid = store["id"]
        seed = (ord(sid[0]) + ord(sid[1])) % 7
        variance = (seed - 3) * 0.03  # -9% .. +12%
        for p in BASE_PRODUCTS:
            price = round(max(0.49, p["price"] * (1 + variance)), 2)
            item = {
                "id": f"{sid}-{p['id']}",
                "storeId": sid,
                "categoryId": p["categoryId"],
                "name": p["name"],
                "price": price,
                "unit": p["unit"],
                "img": p["img"],
            }
            if "oldPrice" in p:
                item["oldPrice"] = round(p["oldPrice"] * (1 + variance), 2)
            if "badge" in p:
                item["badge"] = p["badge"]
            out.append(item)
    return out


async def seed_if_empty(db) -> dict:
    """Insert seed data only if collections are empty. Returns a count summary."""
    result = {"categories": 0, "stores": 0, "products": 0}
    if await db.categories.count_documents({}) == 0:
        await db.categories.insert_many([dict(c) for c in CATEGORIES])
        result["categories"] = len(CATEGORIES)
    if await db.stores.count_documents({}) == 0:
        await db.stores.insert_many([dict(s) for s in STORES])
        result["stores"] = len(STORES)
    if await db.products.count_documents({}) == 0:
        products = expanded_products()
        await db.products.insert_many(products)
        result["products"] = len(products)
    return result
