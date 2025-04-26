import express from "express";
import { getInstituteData } from "../Controller/InstituteController.js";

const InstituteRouter=express.Router();

InstituteRouter.get("/:key",getInstituteData);

export default InstituteRouter;