import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Logger middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// GET /api/listings with search, filter, and sort
app.get('/api/listings', async (req, res) => {
  try {
    const {
      search,
      category,
      condition,
      type,
      minPrice,
      maxPrice,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const where = {};

    // Search filter: matches title or description
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } }
      ];
    }

    // Exact filters
    if (category) {
      where.category = category;
    }
    if (condition) {
      where.condition = condition;
    }
    if (type) {
      where.type = type;
    }

    // Price range filter
    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) {
        where.price.gte = parseFloat(minPrice);
      }
      if (maxPrice !== undefined) {
        where.price.lte = parseFloat(maxPrice);
      }
    }

    // Validate and build sorting
    const allowedSortFields = ['price', 'createdAt', 'title'];
    const actualSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const actualSortOrder = sortOrder.toLowerCase() === 'asc' ? 'asc' : 'desc';

    const listings = await prisma.listing.findMany({
      where,
      orderBy: {
        [actualSortBy]: actualSortOrder
      }
    });

    res.json(listings);
  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).json({ error: 'Failed to fetch listings' });
  }
});

// GET /api/listings/:id
app.get('/api/listings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const listing = await prisma.listing.findUnique({
      where: { id: parseInt(id) }
    });

    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    res.json(listing);
  } catch (error) {
    console.error('Error fetching listing:', error);
    res.status(500).json({ error: 'Failed to fetch listing' });
  }
});

// POST /api/listings
app.post('/api/listings', async (req, res) => {
  try {
    const { title, description, price, category, condition, type, image, sellerContact } = req.body;

    // Basic Validation
    if (!title || !description || price === undefined || !category || !condition || !type || !sellerContact) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const listing = await prisma.listing.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        category,
        condition,
        type,
        image: image || null,
        sellerContact
      }
    });

    res.status(201).json(listing);
  } catch (error) {
    console.error('Error creating listing:', error);
    res.status(500).json({ error: 'Failed to create listing' });
  }
});

// PUT /api/listings/:id
app.put('/api/listings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, category, condition, type, image, sellerContact } = req.body;

    const existingListing = await prisma.listing.findUnique({
      where: { id: parseInt(id) }
    });

    if (!existingListing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    const updatedListing = await prisma.listing.update({
      where: { id: parseInt(id) },
      data: {
        title: title !== undefined ? title : existingListing.title,
        description: description !== undefined ? description : existingListing.description,
        price: price !== undefined ? parseFloat(price) : existingListing.price,
        category: category !== undefined ? category : existingListing.category,
        condition: condition !== undefined ? condition : existingListing.condition,
        type: type !== undefined ? type : existingListing.type,
        image: image !== undefined ? image : existingListing.image,
        sellerContact: sellerContact !== undefined ? sellerContact : existingListing.sellerContact
      }
    });

    res.json(updatedListing);
  } catch (error) {
    console.error('Error updating listing:', error);
    res.status(500).json({ error: 'Failed to update listing' });
  }
});

// DELETE /api/listings/:id
app.delete('/api/listings/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const existingListing = await prisma.listing.findUnique({
      where: { id: parseInt(id) }
    });

    if (!existingListing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    await prisma.listing.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: 'Listing deleted successfully' });
  } catch (error) {
    console.error('Error deleting listing:', error);
    res.status(500).json({ error: 'Failed to delete listing' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
