const { favourites } = require('../db/database');

// Get user's favourites
const getFavourites = (req, res) => {
  try {
    const userId = req.user.id;
    const userFavourites = favourites.filter(fav => fav.userId === userId);
    
    res.status(200).json({
      success: true,
      count: userFavourites.length,
      data: userFavourites
    });
  } catch (error) {
    console.error('Error fetching favourites:', error);
    res.status(500).json({ 
      success: false,
      message: 'An error occurred while fetching favourites.' 
    });
  }
};

// Add a property to favourites
const addFavourite = (req, res) => {
  try {
    const userId = req.user.id;
    const { propertyId } = req.body;

    // Validate propertyId
    if (!propertyId) {
      return res.status(400).json({ 
        success: false,
        message: 'Property ID is required.' 
      });
    }

    if (typeof propertyId !== 'number' || propertyId <= 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Property ID must be a positive number.' 
      });
    }

    // Check if already favourited
    const existingFavourite = favourites.find(
      fav => fav.userId === userId && fav.propertyId === propertyId
    );

    if (existingFavourite) {
      return res.status(409).json({ 
        success: false,
        message: 'This property is already in your favourites.' 
      });
    }

    // Add to favourites
    const newFavourite = { 
      userId, 
      propertyId,
      addedAt: new Date().toISOString()
    };
    favourites.push(newFavourite);

    res.status(201).json({ 
      success: true,
      message: 'Property added to favourites successfully.',
      data: newFavourite
    });
  } catch (error) {
    console.error('Error adding favourite:', error);
    res.status(500).json({ 
      success: false,
      message: 'An error occurred while adding the property to favourites.' 
    });
  }
};

// Remove a property from favourites
const removeFavourite = (req, res) => {
  try {
    const userId = req.user.id;
    const propertyId = parseInt(req.params.propertyId, 10);

    if (isNaN(propertyId) || propertyId <= 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Invalid property ID.' 
      });
    }

    const index = favourites.findIndex(
      fav => fav.userId === userId && fav.propertyId === propertyId
    );

    if (index === -1) {
      return res.status(404).json({ 
        success: false,
        message: 'Property not found in your favourites.' 
      });
    }

    const removedFavourite = favourites[index];
    favourites.splice(index, 1);

    res.status(200).json({ 
      success: true,
      message: 'Property removed from favourites successfully.',
      data: removedFavourite
    });
  } catch (error) {
    console.error('Error removing favourite:', error);
    res.status(500).json({ 
      success: false,
      message: 'An error occurred while removing the property from favourites.' 
    });
  }
};

module.exports = { getFavourites, addFavourite, removeFavourite };