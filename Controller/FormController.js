import pool from "../db.js";
import { isToken } from "../Validation/TokenValidation.js";

export async function getForm(req,res) {

    try {
        isToken(req,res);//if you have a token

        const key=req.params.key //customer customergroup
        const sql=`SELECT * FROM holcemlk_nanosoft_banker_mobile.customergroup WHERE RelatedGroupCode = ?`;
        const [rows] = await pool.execute(sql, [key]);
        if (rows != 0){
            const sql = "CALL SYS_INS_SOC_DEDUCTION_LOAD(?)";//quary
            const [rows] = await pool.execute(sql, [key]);  // execute promises await function
            res.status(200).json({rows})
            return;
        }
        res.status(400).json({error:"Customergroup Not Found‼️"})
        return;    
    }catch(error){ 
        console.log(error)                                                      //If the lines are not running, it is a connection error.
        res.status(500).json({
           error:"database connection unsuccessfully❓"})
        
    }
    
}