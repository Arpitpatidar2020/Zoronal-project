const Company = require('../models/Company');

const createCompany = async (req, res) => {
  try {
    console.log('Request Body:', req.body);
    console.log('Request File:', req.file);
    
    if (!req.body) {
      return res.status(400).json({ message: 'Request body is missing' });
    }

    const { name, location, city, foundedOn } = req.body;
    const logo = req.file ? req.file.path : ''; // Cloudinary URL from multer-storage-cloudinary

    const company = new Company({
      name,
      location,
      city,
      foundedOn,
      logo
    });

    await company.save();
    res.status(201).json(company);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getCompanies = async (req, res) => {
  try {
    const { city, search, sort } = req.query;
    console.log('Get Companies Query:', { city, search, sort });
    let query = {};

    if (city) {
      query.city = { $regex: city, $options: 'i' };
    }

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    let sortOptions = {};
    if (sort === 'name') {
      sortOptions.name = 1;
    } else if (sort === 'average' || sort === 'rating') {
      sortOptions.averageRating = -1;
      sortOptions.totalReviews = -1;
    } else if (sort === 'location') {
      sortOptions.city = 1;
    } else {
      sortOptions.createdAt = -1;
    }

    const companies = await Company.find(query).sort(sortOptions);
    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: 'Company not found' });
    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createCompany, getCompanies, getCompanyById };
