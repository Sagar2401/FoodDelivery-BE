import express from 'express';
import MenuItem from '../models/MenuItem.js';

const router = express.Router();

// Get distinct categories (must be before /:id)
router.get('/categories', async (req, res) => {
  try {
    const categories = await MenuItem.distinct('category', { available: true });
    res.json(categories.sort());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all menu items (with optional category filter and search)
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = { available: true };

    if (category && category.trim()) {
      filter.category = category.trim();
    }

    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: searchRegex },
        { description: searchRegex },
      ];
    }

    const menuItems = await MenuItem.find(filter);
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get a single menu item by ID
router.get('/:id', async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }
    res.json(menuItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
