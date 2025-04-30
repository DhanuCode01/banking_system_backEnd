import express from "express";
import { getMainForm } from "../Controller/GroupController.js";

const GroupRouter=express.Router();

GroupRouter.get("/",getMainForm);

export default GroupRouter;
