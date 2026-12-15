import express from "express";
import { getForm, getForm1 } from "../Controller/FormController.js";


const FormRouter=express.Router();

FormRouter.get("/form/:key",getForm1);
/* FormRouter.get("/MSform/:key",getMainFormSubGroups); */
FormRouter.get("/:key",getForm);




export default FormRouter;