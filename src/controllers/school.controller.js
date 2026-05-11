import db from '../config/database.js';
import { calculateDistance } from '../utils/distance.js';


/**
 * @name addSchoolController
 * @description adds a new school in database
 */

export const addSchoolController = async (req, res, next) => {
    try {
        const { name, address, latitude, longitude } = req.body;

        //Validation: Non-empty check
        if (!name || !address || latitude === undefined || longitude === undefined) {
            return res.status(400).json({ message: "All fields are required and cannot be empty." });
        }

        //Validation: Correct Data Types & Range lat -90 and 90, lon -180 and 180
        if (typeof latitude !== 'number' || typeof longitude !== 'number') {
            return res.status(400).json({ message: "Latitude and Longitude must be valid numbers." });
        }

        if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
            return res.status(400).json({ message: "Invalid coordinate ranges. Lat: -90 to 90, Lon: -180 to 180." });
        }

        const [existingSchools] = await db.query(
            'SELECT id FROM schools WHERE name = ? AND address = ? AND latitude = ? AND longitude = ?',
            [name, address, latitude, longitude]
        );

        if (existingSchools.length > 0) {
            return res.status(409).json({ message: "This school already exists." });
        }

        //Database Insertion
        const query = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
        await db.query(query, [name, address, latitude, longitude]);

        res.status(201).json({ message: "School added successfully!" });
    } catch (err) {
        next(err);
    }
};

/**
 * @name listSchoolsController
 * @description lists all schools in sorted order
 */

export const listSchoolsController = async (req, res, next) => {
    try {
        const { latitude, longitude } = req.query;

        //Validation Ensure user coordinates are provided
        if (latitude === undefined || longitude === undefined) {
            return res.status(400).json({ message: "User latitude and longitude are required as query parameters." });
        }

        const userLat = parseFloat(latitude);
        const userLon = parseFloat(longitude);

        if (isNaN(userLat) || isNaN(userLon)) {
            return res.status(400).json({ message: "Coordinates must be valid numbers." });
        }

        //Fetching all schools from the database
        const [schools] = await db.query('SELECT * FROM schools');

        //Logic: Calculate distance for each school
        const schoolsWithDistance = schools.map((school) => {
            const distance = calculateDistance(userLat, userLon, school.latitude, school.longitude);
            return { ...school, distance };
        });

        //Sorting: Ascending order (closest first)
        schoolsWithDistance.sort((a, b) => a.distance - b.distance);

        res.status(200).json(schoolsWithDistance);
    } catch (err) {
        next(err);
    }
};