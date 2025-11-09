const { readData, writeData } = require('../jsonDB');
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/campaigns.json');

// Get all campaigns
exports.getAllCampaigns = (req, res) => {
  const campaigns = readData();
  res.json(campaigns);
};

// Add a new campaign
exports.addCampaign = (req, res) => {
  const campaigns = readData();
  const newCampaign = {
    id: campaigns.length ? campaigns[campaigns.length - 1].id + 1 : 1,
    name: req.body.name,
    status: req.body.status || 'Pending',
    start_date: req.body.start_date,
    end_date: req.body.end_date,
  };

  campaigns.push(newCampaign);
  writeData(campaigns);

  res.status(201).json({ message: 'Campaign added successfully!', campaign: newCampaign });
};

// Update a campaign's status
exports.updateStatus = (req, res) => {
  const campaigns = readData();
  const campaignId = parseInt(req.params.id);

  const index = campaigns.findIndex(c => c.id === campaignId);
  if (index === -1) {
    return res.status(404).json({ message: 'Campaign not found!' });
  }

  campaigns[index].status = req.body.status || campaigns[index].status;
  writeData(campaigns);

  res.json({ message: 'Campaign status updated successfully!', campaign: campaigns[index] });
};

// Delete a campaign
exports.deleteCampaign = (req, res) => {
  const campaigns = readData();
  const campaignId = parseInt(req.params.id);

  const updatedCampaigns = campaigns.filter(c => c.id !== campaignId);

  if (campaigns.length === updatedCampaigns.length) {
    return res.status(404).json({ message: 'Campaign not found!' });
  }

  writeData(updatedCampaigns);
  res.json({ message: 'Campaign deleted successfully!' });
};
