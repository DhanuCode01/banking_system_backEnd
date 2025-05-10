import pool from "../db.js";
import { isToken } from "../Validation/TokenValidation.js";

export async function getForm(req, res) {
    
    try {
        isToken(req, res); // Validate token

        const key = req.params.key;
        /* const groupQuery = `SELECT * FROM holcemlk_nanosoft_banker_mobile.customergroup WHERE RelatedGroupCode = ?`;
        const [groupRows] = await pool.execute(groupQuery, [key]);

        if (groupRows.length > 0) {
            const loadQuery = "CALL SYS_INS_SOC_DEDUCTION_LOAD(?)";
            const [loadRows] = await pool.execute(loadQuery, [key]);
            const rows = loadRows[0];
            res.status(200).json({ rows });
            return;
        }

        res.status(400).json({ error: "Customergroup Not Found‼️" });
        return; */
                            const loadQuery = "CALL SYS_INS_SOC_DEDUCTION_LOAD_P2(?,'S')";
                            const [loadRows] = await pool.execute(loadQuery, [key]);
                            const rows = loadRows[0];
                            res.status(200).json({ rows })

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database connection unsuccessful ❓" });
    }
}
