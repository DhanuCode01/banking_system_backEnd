import express from "express";
import { getMainForm, getOnlyM, getSubGroup } from "../Controller/GroupController.js";

const GroupRouter=express.Router();

GroupRouter.get("/:key",getSubGroup);
GroupRouter.get("/main",getOnlyM);
GroupRouter.get("/",getMainForm);


export default GroupRouter;
