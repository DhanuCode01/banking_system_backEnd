import { isToken } from "../Validation/TokenValidation.js";
import pool from "../db.js";

export async  function getInstituteData(req,res){

    try {
        isToken(req, res); // Validate token

        const key = req.params.key;
        
        const groupQuery = `SELECT * FROM holcemlk_nanosoft_banker_mobile.instituteinformation WHERE InstituteID = ?`;
        const [groupRows] = await pool.execute(groupQuery, [key]);        
        

        if (groupRows.length > 0) {
            res.status(200).json({ groupRows });
            return;
        }

        res.status(400).json({ error: "Institute Not Found‼️" });
        return
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database connection unsuccessful ❓" });
    }
}