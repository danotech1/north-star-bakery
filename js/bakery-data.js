/* =============================================
   North Star Bakery — Shared Product Data
   Loaded on products.html and contact.html
   ============================================= */

const bakeryProducts = [
    { id: 'sourdough',      name: 'Signature Sourdough Loaf',    price: 7.00,  category: 'Breads'   },
    { id: 'wheat',          name: 'Whole Wheat Sandwich Bread',  price: 6.00,  category: 'Breads'   },
    { id: 'rosemary',       name: 'Rosemary Olive Oil Boule',    price: 8.00,  category: 'Breads'   },
    { id: 'multigrain',     name: 'Seeded Multigrain Loaf',      price: 7.50,  category: 'Breads'   },
    { id: 'croissant',      name: 'Butter Croissant',            price: 4.00,  category: 'Pastries' },
    { id: 'cinnamon-roll',  name: 'Cinnamon Roll',               price: 4.50,  category: 'Pastries' },
    { id: 'fruit-tart',     name: 'Seasonal Fruit Tart',         price: 5.00,  category: 'Pastries' },
    { id: 'cookie',         name: 'Chocolate Chip Cookie',       price: 3.00,  category: 'Pastries' },
    { id: 'vanilla-cake',   name: 'Classic Vanilla Layer Cake',  price: 35.00, category: 'Cakes'    },
    { id: 'chocolate-cake', name: 'Chocolate Fudge Cake',        price: 38.00, category: 'Cakes'    },
    { id: 'fruit-cake',     name: 'Seasonal Fruit Cake',         price: 40.00, category: 'Cakes'    },
    { id: 'custom-cake',    name: 'Custom Celebration Cake',     price: 55.00, category: 'Cakes'    }
];

// Utility: find a product object by its id
function findProductById(id) {
    return bakeryProducts.find(function (product) {
        return product.id === id;
    });
}
