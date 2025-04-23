import express from "express";
import { getForm } from "../Controller/FormController.js";


const FormRouter=express.Router();

FormRouter.get("/:key",getForm);


export default FormRouter;