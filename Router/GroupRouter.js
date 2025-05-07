import express from "express";
import { getMainForm, getOnlyM, getSubGroup } from "../Controller/GroupController.js";

const GroupRouter=express.Router();

GroupRouter.get("/",getMainForm);
GroupRouter.get("/main",getOnlyM);
GroupRouter.get("/:key",getSubGroup);


export default GroupRouter;
