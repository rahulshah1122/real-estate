const express = require('express');
const { getFavourites, addFavourite, removeFavourite } = require('../controllers/favouritesController');
const authenticate = require('../middleware/authenticate');
const router = express.Router();

// Get favourites
router.get('/', authenticate, getFavourites);

// Add to favourites
router.post('/', authenticate, addFavourite);

// Remove from favourites
router.delete('/:propertyId', authenticate, removeFavourite);

module.exports = router;