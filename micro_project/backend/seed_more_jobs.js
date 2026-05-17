require('dotenv').config();
const mongoose = require('mongoose');
const Job = require('./models/Job');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jobportal';

const seedJobs = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to Database...');

        const employer = await User.findOne({ role: 'employer' });
        if (!employer) {
            console.log('No employer found. Please run seed.js first.');
            process.exit(1);
        }

        const jobs = [
            {
                title: 'Software Developer',
                company: 'Tech Solutions Inc.',
                location: 'San Francisco, CA',
                type: 'Full-time',
                salary: '$100,000 - $130,000',
                description: 'We are looking for a skilled Software Developer to build and maintain scalable applications.',
                requirements: ['JavaScript', 'Node.js', 'React', 'MongoDB'],
                employer: employer._id
            },
            {
                title: 'Web Developer',
                company: 'Creative Web Agency',
                location: 'New York, NY (Remote)',
                type: 'Contract',
                salary: '$80,000 - $100,000',
                description: 'Join our creative team to build stunning responsive websites for our clients.',
                requirements: ['HTML', 'CSS', 'JavaScript', 'Vue.js'],
                employer: employer._id
            },
            {
                title: 'Python Developer',
                company: 'DataCorp',
                location: 'Austin, TX',
                type: 'Full-time',
                salary: '$110,000 - $140,000',
                description: 'Develop robust backend services and data processing pipelines using Python.',
                requirements: ['Python', 'Django', 'SQL', 'REST APIs'],
                employer: employer._id
            },
            {
                title: 'Java Developer',
                company: 'Enterprise Systems Ltd.',
                location: 'Chicago, IL',
                type: 'Full-time',
                salary: '$105,000 - $135,000',
                description: 'Maintain and scale enterprise-level Java applications for financial services.',
                requirements: ['Java', 'Spring Boot', 'Hibernate', 'Microservices'],
                employer: employer._id
            },
            {
                title: 'Data Analyst',
                company: 'Market Insights',
                location: 'Boston, MA',
                type: 'Part-time',
                salary: '$60,000 - $80,000',
                description: 'Analyze complex data sets to help our business make data-driven decisions.',
                requirements: ['SQL', 'Excel', 'Tableau', 'Python'],
                employer: employer._id
            },
            {
                title: 'Machine Learning Engineer',
                company: 'AI Innovations',
                location: 'Seattle, WA',
                type: 'Full-time',
                salary: '$130,000 - $160,000',
                description: 'Design and implement advanced machine learning models for natural language processing.',
                requirements: ['Python', 'TensorFlow', 'PyTorch', 'NLP'],
                employer: employer._id
            },
            {
                title: 'AI Engineer',
                company: 'NextGen AI',
                location: 'Remote',
                type: 'Full-time',
                salary: '$140,000 - $170,000',
                description: 'Build cutting-edge AI agents and integrate LLMs into our core products.',
                requirements: ['Python', 'LLMs', 'Prompt Engineering', 'LangChain'],
                employer: employer._id
            },
            {
                title: 'Frontend Developer',
                company: 'UI/UX Studios',
                location: 'Los Angeles, CA',
                type: 'Full-time',
                salary: '$90,000 - $120,000',
                description: 'Create beautiful, interactive, and highly responsive user interfaces.',
                requirements: ['React', 'TypeScript', 'Tailwind CSS', 'Redux'],
                employer: employer._id
            },
            {
                title: 'Backend Developer',
                company: 'CloudCore',
                location: 'Denver, CO',
                type: 'Full-time',
                salary: '$115,000 - $145,000',
                description: 'Develop and scale high-performance backend APIs and microservices.',
                requirements: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
                employer: employer._id
            },
            {
                title: 'Full Stack Developer',
                company: 'Startup Hub',
                location: 'Austin, TX',
                type: 'Full-time',
                salary: '$120,000 - $150,000',
                description: 'Take ownership of both frontend and backend development for our new platform.',
                requirements: ['React', 'Node.js', 'MongoDB', 'AWS'],
                employer: employer._id
            },
            {
                title: 'UI/UX Designer',
                company: 'DesignWorks',
                location: 'Miami, FL',
                type: 'Contract',
                salary: '$75,000 - $95,000',
                description: 'Design intuitive user experiences and create high-fidelity prototypes.',
                requirements: ['Figma', 'Sketch', 'Adobe XD', 'Prototyping'],
                employer: employer._id
            },
            {
                title: 'DevOps Engineer',
                company: 'SysAdmin Pro',
                location: 'Remote',
                type: 'Full-time',
                salary: '$125,000 - $155,000',
                description: 'Automate deployment pipelines and manage cloud infrastructure.',
                requirements: ['Docker', 'Kubernetes', 'CI/CD', 'AWS'],
                employer: employer._id
            },
            {
                title: 'Cloud Engineer',
                company: 'CloudNet Systems',
                location: 'Dallas, TX',
                type: 'Full-time',
                salary: '$120,000 - $150,000',
                description: 'Architect, deploy, and manage scalable cloud solutions on Azure and AWS.',
                requirements: ['AWS', 'Azure', 'Terraform', 'Linux'],
                employer: employer._id
            },
            {
                title: 'Cybersecurity Analyst',
                company: 'SecureNet',
                location: 'Washington, D.C.',
                type: 'Full-time',
                salary: '$110,000 - $140,000',
                description: 'Monitor networks for security breaches and investigate security incidents.',
                requirements: ['Network Security', 'SIEM', 'Penetration Testing', 'Firewalls'],
                employer: employer._id
            },
            {
                title: 'Database Administrator',
                company: 'Data Vault Inc.',
                location: 'Atlanta, GA',
                type: 'Full-time',
                salary: '$100,000 - $130,000',
                description: 'Manage and optimize large-scale relational and NoSQL databases.',
                requirements: ['MySQL', 'MongoDB', 'Performance Tuning', 'Backup & Recovery'],
                employer: employer._id
            }
        ];

        await Job.insertMany(jobs);
        console.log('Sample jobs inserted successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedJobs();
