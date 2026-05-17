const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const User = require('./models/User');
const Job = require('./models/Job');
const Application = require('./models/Application');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/jobportal';

const seedDatabase = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to Database...');

        // Clear existing data
        await User.deleteMany();
        await Job.deleteMany();
        await Application.deleteMany();
        console.log('Cleared existing data...');

        // Create Users
        const salt = await bcrypt.genSalt(10);
        const password = await bcrypt.hash('password123', salt);

        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@test.com',
            password: 'password123', // plain text here because pre-save hook will hash it if we don't bypass it, wait, we are creating via model, pre-save will run!
            role: 'admin'
        });

        const employer = await User.create({
            name: 'Tech Corp Admin',
            email: 'employer@test.com',
            password: 'password123',
            role: 'employer',
            companyName: 'Tech Innovators Inc.',
            companyDescription: 'Leading tech solutions provider.'
        });

        const jobSeeker = await User.create({
            name: 'John Doe',
            email: 'john@test.com',
            password: 'password123',
            role: 'job_seeker',
            skills: ['React', 'Node.js', 'MongoDB'],
            experience: 3
        });

        // Create Jobs
        const job1 = await Job.create({
            title: 'Senior React Developer',
            company: employer.companyName,
            location: 'Remote',
            type: 'Full-time',
            salary: '$100k - $150k',
            experienceLevel: 'Senior',
            description: 'Looking for an experienced React developer to join our team.',
            requirements: ['5+ years React', 'Redux', 'REST APIs'],
            employer: employer._id
        });

        const job2 = await Job.create({
            title: 'Backend Node.js Engineer',
            company: employer.companyName,
            location: 'New York, NY',
            type: 'Contract',
            salary: '$80/hr',
            experienceLevel: 'Mid Level',
            description: 'Contract role for a backend engineer.',
            requirements: ['Node.js', 'Express', 'MongoDB'],
            employer: employer._id
        });

        // Create Application
        await Application.create({
            job: job1._id,
            applicant: jobSeeker._id,
            employer: employer._id,
            status: 'Pending',
            coverLetter: 'I am very interested in this role.'
        });

        console.log('Dummy data seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedDatabase();
