import express from 'express';
import { addSchoolController, listSchoolsController } from '../controllers/school.controller.js';


const schoolRouter = express.Router();

/**
 * @route POST /addSchool
 * @description Add a new school
 */

schoolRouter.post("/addSchool", addSchoolController);


/**
 * @route GET /listSchools
 * @description Get all schools
 */
schoolRouter.get("/listSchools", listSchoolsController);


export default schoolRouter;