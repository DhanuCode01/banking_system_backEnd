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
                            const loadQuery = "CALL SYS_INS_SOC_DEDUCTION_LOAD_GR(?);";
                            const [loadRows] = await pool.execute(loadQuery, [key]);
                            const rows = loadRows[0];
                            res.status(200).json({ rows })

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database connection unsuccessful ❓" });
    }
}

export async function getForm1(req, res) {
    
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
                            const loadQuery = "CALL SYS_INS_SOC_DEDUCTION_LOAD_SGR(?);";
                            const [loadRows] = await pool.execute(loadQuery, [key]);
                            const rows = loadRows[0];
                            res.status(200).json({ rows })

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database connection unsuccessful ❓" });
    }
}


/* export async function getMainFormSubGroups(req, res) {
    try {
        isToken(req, res); // Validate token

        const key = req.params.key;
        const loadQuery = "CALL SYS_INS_SOC_DEDUCTION_LOAD_GR(?);";
        const [loadRows] = await pool.execute(loadQuery, [key]);
        const rawRows = loadRows[0];
        

        // Group rows by GroupName
        const grouped = {};

        rawRows.forEach(row => {
            
            const groupName = row.GroupName || "Unknown Group";
            
            if (!grouped[groupName]) {
                grouped[groupName] = [];
            }
            grouped[groupName].push(row);
        });

        res.status(200).json({ groups: grouped });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database connection unsuccessful ❓" });
    }
}
 */