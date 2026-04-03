const Job = require("../models/Job");

// Create Job
exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      postedBy: req.user.id
    });

    res.json(job);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get Jobs (with filters)
exports.getJobs = async (req, res) => {
  try {
    const { location, skill } = req.query;

    let query = {};

    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    if (skill) {
      query.skills = { $in: [skill] };
    }

    const jobs = await Job.find(query).populate("postedBy", "name");

    res.json(jobs);
  } catch (err) {
    res.status(500).json(err);
  }
};